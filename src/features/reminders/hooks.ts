import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as Notifications from 'expo-notifications';
import { router, type Href } from 'expo-router';
import { useEffect } from 'react';

import { track } from '@/lib/analytics';

import { useLearningSummary } from '@/features/learning/hooks';
import { trialNoticeAt, type ActiveTrial } from '@/features/plus/trial';
import { useActiveTrial } from '@/features/plus/useTrial';
import { getStrings, useInterfaceLanguage, useLocale } from '@/i18n';
import { plusTrialStrings } from '@/i18n/screens/plusTrial';

import {
  cancelReminders,
  loadReminderPrefs,
  remindersSupported,
  requestReminderPermission,
  saveReminderPrefs,
  syncReminders,
  type PermissionResult,
  type PushData,
} from './notifications';
import { useSmartInput } from './smartContext';
import type { PlannedReminder, ReminderPrefs } from './schedule';

const prefsKey = ['reminders', 'prefs'] as const;
export const permissionKey = ['reminders', 'permission'] as const;

/** ¿El teléfono deja mandar avisos? (los interruptores se ven apagados sin permiso). */
export function useNotificationsGranted() {
  return useQuery({
    queryKey: permissionKey,
    queryFn: async () => (await Notifications.getPermissionsAsync()).granted,
    enabled: remindersSupported,
  });
}

export function useReminderPrefs() {
  return useQuery({
    queryKey: prefsKey,
    queryFn: loadReminderPrefs,
    enabled: remindersSupported,
    staleTime: Infinity,
  });
}

/**
 * Guarda la preferencia. Al activar pide permiso; si se niega, queda desactivado y se devuelve
 * el motivo para mostrarlo.
 */
export function useSetReminderPrefs() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (prefs: ReminderPrefs): Promise<PermissionResult | null> => {
      const smart = prefs.smart !== false;
      const permission = prefs.enabled || smart ? await requestReminderPermission() : null;
      const granted = permission === 'granted';
      const saved = { ...prefs, enabled: prefs.enabled && granted, smart: smart && granted };
      await saveReminderPrefs(saved);
      qc.setQueryData(prefsKey, saved);
      void qc.invalidateQueries({ queryKey: permissionKey });
      return permission;
    },
  });
}

/** «Tu prueba termina el…», 2 días antes del cobro. null si canceló o ya pasó la hora. */
function trialReminder(trial: ActiveTrial | null, locale: string): PlannedReminder | null {
  const date = trialNoticeAt(trial, new Date());
  if (!trial || !date) return null;
  const t = getStrings(plusTrialStrings);
  const ends = new Date(trial.endsAt).toLocaleDateString(locale, { day: 'numeric', month: 'long' });
  return { date, title: t.pushTitle(ends), body: t.pushBody };
}

/**
 * Mantiene programados los recordatorios según la racha de hoy: se reprograma al abrir la app,
 * al terminar una sesión (el resumen se refresca) y al cambiar la preferencia. Al cerrar sesión
 * (las pestañas se desmontan) se cancelan.
 */
export function useReminderSync() {
  const prefs = useReminderPrefs();
  // Al conceder el permiso se programa enseguida: puede ser lo último que haga antes de cerrar la app.
  const granted = useNotificationsGranted().data;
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
  const trial = useActiveTrial().data ?? null;
  const locale = useLocale();

  useEffect(() => {
    if (!p || streakDays === undefined || activeToday === undefined) return;
    syncReminders(
      p,
      { streakDays, activeToday, streakFreezes, freezePending },
      smart ?? null,
      trialReminder(trial, locale),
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
  ]);

  useEffect(() => () => void cancelReminders().catch(() => {}), []);
}

const opened = new Set<string>();

/** Tocar un recordatorio o un push inteligente: se mide en PostHog y abre la pantalla justa. */
export function usePushOpen() {
  const last = Notifications.useLastNotificationResponse();
  useEffect(() => {
    if (!last) return;
    const id = last.notification.request.identifier;
    const data = last.notification.request.content.data as Partial<PushData> | undefined;
    if (opened.has(id) || !data?.kind || !['daily', 'smart', 'streak', 'trial'].includes(data.kind))
      return;
    opened.add(id);
    track('push_opened', { kind: data.kind, type: data.type, variant: data.variant });
    if (data.route && data.route !== '/') router.navigate(data.route as Href);
  }, [last]);
}
