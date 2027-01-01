import { getIosPushNotificationServiceEnvironmentAsync } from 'expo-application';
import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

import { useAuth } from '@/features/auth/AuthProvider';
import { localDateString, userTimeZone } from '@/features/learning/api';
import { useLearningSummary } from '@/features/learning/hooks';
import { useReminderPrefs } from '@/features/reminders/hooks';
import { getStrings, useInterfaceLanguage } from '@/i18n';

import { alertWindow } from './streakAlert';
import { ensureStreakAlertFiles, type StreakAlertFiles } from './streakAlertAssets';
import {
  finishForgetting,
  forgetStreakAlertDevice,
  registerStreakAlertDevice,
  streakAlertSupported,
  streakAlertUnavailable,
  useStreakAlertOn,
} from './streakAlertDevice';
import { streakAlertStrings } from './streakAlertStrings';
import {
  captureActivityTokens,
  endOldStreakAlert,
  onStartToken,
  syncStreakAlertActivity,
  syncStreakAlertWidget,
  watchStartToken,
} from './streakAlertSync';
import { widgetsDirectory } from './sync';

/** iOS entrega el token enseguida: si en este rato no llegó, este iPhone no puede recibirlo. */
const TOKEN_WAIT_MS = 10_000;
/** Mientras el servidor puede arrancar una actividad (22:00 a 22:45, con margen), cada cuánto se la busca. */
const LOOK_EVERY_MS = 5_000;
const LOOK_FOR_MS = 50 * 60_000;

const never = () => {};

/**
 * En la raíz de la app, sin depender de la sesión ni de la pantalla: cuando el servidor arranca la actividad,
 * iOS despierta la app unos segundos y hay que aprovecharlos para registrar su token de cierre. Con la app
 * suspendida, el reloj de abajo ya venció y corre apenas despierta.
 */
export const useStreakAlertWatcher: () => void = streakAlertSupported
  ? useStreakAlertWatcherNative
  : never;

function useStreakAlertWatcherNative(): void {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const look = () => {
      captureActivityTokens();
      const now = Date.now();
      const { from } = alertWindow(new Date(now));
      const wait = now < from ? from - now : now < from + LOOK_FOR_MS ? LOOK_EVERY_MS : 3_600_000;
      timer = setTimeout(look, wait);
    };
    const open = () => {
      watchStartToken();
      void finishForgetting();
    };
    open();
    look();
    const sub = AppState.addEventListener('change', (state) => {
      if (state !== 'active') return;
      open();
      clearTimeout(timer);
      look();
      void endOldStreakAlert(new Date());
    });
    if (AppState.currentState === 'active') void endOldStreakAlert(new Date());
    return () => {
      clearTimeout(timer);
      sub.remove();
    };
  }, []);
}

/**
 * Alerta de racha en la pantalla de bloqueo (iOS): widget de bloqueo + Live Activity a color. Usa el
 * MISMO resumen del servidor que el inicio y el widget «Racha» (useLearningSummary, invalidado al
 * terminar una lección): en cuanto la lección se registra, el resumen dice active_today y la alerta se
 * apaga (widget discreto, actividad cerrada). Además registra este teléfono para que el servidor la
 * arranque con la app cerrada. Fuera de iOS no hace nada.
 */
export const useStreakAlertSync: () => void = streakAlertSupported
  ? useStreakAlertSyncNative
  : never;

function useStreakAlertSyncNative(): void {
  const userId = useAuth().session?.user.id ?? null;
  const summary = useLearningSummary();
  const language = useInterfaceLanguage();
  const remindersOn = useReminderPrefs().data?.enabled;
  const serverOn = useStreakAlertOn(userId);
  const [files, setFiles] = useState<StreakAlertFiles | null | undefined>(undefined);
  const [token, setToken] = useState<string | null>(null);
  // Cambia al volver a primer plano y al empezar la ventana de alerta: fuerza otra pasada.
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let alive = true;
    void ensureStreakAlertFiles(widgetsDirectory()).then((f) => {
      if (alive) setFiles(f);
    });
    const stop = onStartToken(setToken);
    return () => {
      alive = false;
      stop();
    };
  }, []);

  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') setTick((n) => n + 1);
    });
    return () => sub.remove();
  }, []);

  // Con la app abierta al empezar las últimas 2 h: otra pasada justo a esa hora (arranca la actividad).
  useEffect(() => {
    const wait = alertWindow(new Date()).from - Date.now();
    if (wait <= 0) return;
    const timer = setTimeout(() => setTick((n) => n + 1), wait + 1000);
    return () => clearTimeout(timer);
  }, [tick]);

  // El teléfono en el servidor: al abrir y si cambian la cuenta, el token, la zona o los recordatorios.
  useEffect(() => {
    if (!userId || remindersOn === undefined || files === undefined) return;
    if (!remindersOn) {
      void forgetStreakAlertDevice();
      return;
    }
    if (!token) {
      const timer = setTimeout(() => void streakAlertUnavailable(userId), TOKEN_WAIT_MS);
      return () => clearTimeout(timer);
    }
    void (async () => {
      // Sin perfil de desarrollo (App Store y TestFlight) no dice nada: es producción.
      const environment = await getIosPushNotificationServiceEnvironmentAsync().catch(() => null);
      await registerStreakAlertDevice({
        account: userId,
        token,
        timeZone: userTimeZone(),
        environment: environment === 'development' ? 'development' : 'production',
        images: { ...files },
      });
    })().catch(() => {
      // Sin red: se vuelve a probar al volver a la app.
    });
  }, [userId, remindersOn, files, token, tick]);

  const dataDay = summary.dataUpdatedAt ? localDateString(new Date(summary.dataUpdatedAt)) : null;

  useEffect(() => {
    // Sólo con datos de hoy (el widget «Racha» ya pide releerlos al cambiar de día).
    if (!userId || !summary.data || files === undefined || dataDay !== localDateString()) return;
    try {
      const texts = getStrings(streakAlertStrings);
      const now = new Date();
      syncStreakAlertWidget({ summary: summary.data, now, texts }, language);
      if (remindersOn === undefined) return;
      void syncStreakAlertActivity(
        { summary: summary.data, now, texts, files },
        { remindersOn, serverOn },
      ).catch(() => {});
    } catch {
      // La alerta nunca debe romper la app; queda lo anterior.
    }
  }, [userId, summary.data, files, dataDay, language, remindersOn, serverOn, tick]);
}
