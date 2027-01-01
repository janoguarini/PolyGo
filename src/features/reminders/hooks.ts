import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as Notifications from 'expo-notifications';
import { router, type Href } from 'expo-router';
import { useEffect } from 'react';

import { track } from '@/lib/analytics';

import { useAuth } from '@/features/auth/AuthProvider';
import { EXPERIMENTS, useBackgroundExperiment } from '@/features/experiments';
import { useLearningSummary } from '@/features/learning/hooks';
import { trialNoticeAt, type ActiveTrial } from '@/features/plus/trial';
import { useTrialState } from '@/features/plus/useTrial';
import type { PushAskSource } from '@/features/push/ask';
import { usePhonePermission, type PermissionResult } from '@/features/push/permission';
import { getStrings, useInterfaceLanguage, useLocale } from '@/i18n';
import { useStreakAlertOn } from '@/features/widgets/streakAlertDevice';
import { plusTrialStrings } from '@/i18n/screens/plusTrial';

import {
  loadReminderPrefs,
  remindersSupported,
  requestReminderPermission,
  saveReminderPrefs,
  syncReminders,
  type PushData,
} from './notifications';
import { lastMomentEligible } from './plan';
import { useDayKey, usePlanContext } from './planContext';
import { EMPTY_TRACK, markPushOpened } from './pushTrack';
import { useSmartInput } from './smartContext';
import type { ReminderPrefs, TrialReminder } from './schedule';

const prefsKey = ['reminders', 'prefs'] as const;

/** ¿El teléfono deja mandar avisos? (los interruptores se ven apagados sin permiso). */
export function useNotificationsGranted(): boolean {
  return usePhonePermission()?.granted === true;
}

export function useReminderPrefs() {
  return useQuery({
    queryKey: prefsKey,
    queryFn: loadReminderPrefs,
    enabled: remindersSupported,
    staleTime: Infinity,
  });
}

/** Sólo guarda, sin pedir nada. */
export function useSaveReminderPrefs() {
  const qc = useQueryClient();
  return async (prefs: ReminderPrefs) => {
    await saveReminderPrefs({ ...prefs, chosen: prefs.chosen ?? false });
    qc.setQueryData(prefsKey, prefs);
  };
}

/**
 * Guarda la preferencia y, si hay algo activado, pide el permiso; devuelve qué pasó para mostrarlo. Si
 * dice que no, lo elegido queda guardado igual: el interruptor se ve apagado porque falta el permiso.
 */
export function useSetReminderPrefs(source: PushAskSource | 'settings' = 'settings') {
  const save = useSaveReminderPrefs();
  return useMutation({
    mutationFn: async (prefs: ReminderPrefs): Promise<PermissionResult | null> => {
      await save(prefs);
      return prefs.enabled ? await requestReminderPermission(source) : null;
    },
  });
}

/** «Tu prueba termina el…», 2 días antes del cobro (puede haber pasado la hora). null si canceló. */
export function trialReminder(trial: ActiveTrial | null, locale: string): TrialReminder | null {
  const date = trialNoticeAt(trial);
  if (!trial || !date) return null;
  const t = getStrings(plusTrialStrings);
  const ends = new Date(trial.endsAt).toLocaleDateString(locale, { day: 'numeric', month: 'long' });
  return { date, title: t.pushTitle(ends), body: t.pushBody, endsAt: trial.endsAt };
}

/**
 * Mantiene programados los recordatorios según la racha de hoy: se reprograma al abrir la app,
 * al terminar una sesión (el resumen se refresca) y al cambiar la preferencia. Se cancelan sólo al
 * cerrar sesión o cambiar de cuenta (notifications.ts): que las pestañas se desmonten no dice nada,
 * Android lo hace al cerrar la app.
 */
export function useReminderSync() {
  const prefs = useReminderPrefs();
  // Al conceder el permiso se programa enseguida: puede ser lo último que haga antes de cerrar la app.
  const granted = useNotificationsGranted();
  const summary = useLearningSummary();
  const p = prefs.data;
  const streakDays = summary.data?.streak_days;
  const activeToday = summary.data?.active_today;
  const streakFreezes = summary.data?.streak_freezes ?? 0;
  const freezePending = summary.data?.freeze_pending ?? 0;
  // Los textos se arman al programar: al cambiar el idioma de la interfaz se reprograman.
  const language = useInterfaceLanguage();
  // Push inteligente: horario de oro + el mensaje más fuerte del día (smart.ts).
  const smart = useSmartInput(streakDays, activeToday);
  const trial = useTrialState();
  const locale = useLocale();
  const day = useDayKey();
  // Calendario nuevo: sólo quien puede recibir avisos entra en la prueba.
  const inNew =
    useBackgroundExperiment(EXPERIMENTS.newPushes, granted && smart !== undefined) === 'test';
  const ctx = usePlanContext(inNew, smart);
  // Quien tiene «Salva tu racha» del servidor ya recibe ese cartel a las 22: ni el de las 23:20 ni la prueba.
  // Mientras no se sabe (null), tampoco entra.
  const lockAlert = useStreakAlertOn(useAuth().session?.user.id ?? null);
  const lastMomentVariant = useBackgroundExperiment(
    EXPERIMENTS.lastMoment,
    Boolean(
      lockAlert === false &&
      ctx &&
      p &&
      lastMomentEligible({
        prefs: p,
        track: EMPTY_TRACK,
        streakDays: ctx.streakDays,
        activeToday: ctx.activeToday,
        streakFreezes,
        freezePending,
      }),
    ),
  );
  const lastMoment = lockAlert !== true && lastMomentVariant === 'test';

  useEffect(() => {
    if (!p || streakDays === undefined || activeToday === undefined) return;
    syncReminders(
      p,
      { streakDays, activeToday, streakFreezes, freezePending },
      smart ?? null,
      // undefined: no se sabe. Entonces el aviso del cobro ya programado no se toca.
      trial && trialReminder(trial, locale),
      // Mientras faltan sus datos, el de siempre: nunca queda sin avisos.
      ctx ? { ctx, lastMoment } : null,
    ).catch(() => {
      // Un recordatorio que no se programa nunca debe romper la app.
    });
  }, [
    p,
    streakDays,
    activeToday,
    streakFreezes,
    freezePending,
    language,
    smart,
    granted,
    trial,
    locale,
    day,
    ctx,
    lastMoment,
  ]);
}

const opened = new Set<string>();

/** Tocar un recordatorio o un push inteligente: se mide en PostHog y abre la pantalla justa. */
export function usePushOpen() {
  const last = Notifications.useLastNotificationResponse();
  useEffect(() => {
    if (!last) return;
    // El identificador se repite de un día al otro; con la fecha, no.
    const id = `${last.notification.request.identifier}:${last.notification.date}`;
    const data = last.notification.request.content.data as Partial<PushData> | undefined;
    if (opened.has(id) || !data?.kind || !['daily', 'smart', 'streak', 'trial'].includes(data.kind))
      return;
    opened.add(id);
    const { kind, type = '', variant = '', at = 0 } = data;
    track('push_opened', { kind, type, variant });
    void markPushOpened({ kind, type, variant, due: at });
    if (data.route && data.route !== '/') router.navigate(data.route as Href);
  }, [last]);
}
