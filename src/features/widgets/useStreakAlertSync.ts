import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

import { useAuth } from '@/features/auth/AuthProvider';
import { localDateString, userTimeZone } from '@/features/learning/api';
import { useLearningSummary } from '@/features/learning/hooks';
import { getStrings, useInterfaceLanguage } from '@/i18n';

import { alertWindow } from './streakAlert';
import { ensureStreakAlertFiles, type StreakAlertFiles } from './streakAlertAssets';
import { streakAlertStrings } from './streakAlertStrings';
import {
  loadStreakAlertActivity,
  streakAlertSupported,
  syncStreakAlertActivity,
  syncStreakAlertWidget,
  watchPushToStartToken,
} from './streakAlertSync';
import { widgetsDirectory } from './sync';

/**
 * Alerta de racha en la pantalla de bloqueo (iOS): widget de bloqueo + Live Activity a color. Usa el
 * MISMO resumen del servidor que el inicio y el widget «Racha» (useLearningSummary, invalidado al
 * terminar una lección): en cuanto la lección se registra, el resumen dice active_today y la alerta se
 * apaga (widget discreto, actividad cerrada). No agrega consultas. Fuera de iOS no hace nada.
 */
export const useStreakAlertSync: () => void = streakAlertSupported
  ? useStreakAlertSyncNative
  : () => {};

function useStreakAlertSyncNative(): void {
  const userId = useAuth().session?.user.id ?? null;
  const summary = useLearningSummary();
  const language = useInterfaceLanguage();
  const [files, setFiles] = useState<StreakAlertFiles | null | undefined>(undefined);
  // Cambia al volver a primer plano y al empezar la ventana de alerta: fuerza otra pasada.
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let alive = true;
    // Registra el diseño de la actividad (sirve también para que el servidor la arranque por push).
    loadStreakAlertActivity();
    watchPushToStartToken(userTimeZone());
    void ensureStreakAlertFiles(widgetsDirectory()).then((f) => {
      if (alive) setFiles(f);
    });
    return () => {
      alive = false;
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

  const dataDay = summary.dataUpdatedAt ? localDateString(new Date(summary.dataUpdatedAt)) : null;

  useEffect(() => {
    // Sólo con datos de hoy (el widget «Racha» ya pide releerlos al cambiar de día).
    if (!userId || !summary.data || files === undefined || dataDay !== localDateString()) return;
    try {
      const texts = getStrings(streakAlertStrings);
      const now = new Date();
      syncStreakAlertWidget({ summary: summary.data, now, texts }, language);
      void syncStreakAlertActivity(summary.data, now, texts, files).catch(() => {});
    } catch {
      // La alerta nunca debe romper la app; queda lo anterior.
    }
  }, [userId, summary.data, files, dataDay, language, tick]);
}
