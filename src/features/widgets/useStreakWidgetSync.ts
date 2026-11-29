import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

import { useAuth } from '@/features/auth/AuthProvider';
import { localDateString } from '@/features/learning/api';
import { useLearningSummary } from '@/features/learning/hooks';
import { getStrings, useInterfaceLanguage } from '@/i18n';

import { ALL_STREAK_BACKGROUNDS } from './streak';
import { ensureStreakFiles, type StreakFiles } from './streakAssets';
import { widgetStrings } from './strings';
import { syncStreakWidget, widgetsDirectory, widgetsSupported } from './sync';

/** Sin archivos (no se pudieron copiar): el widget igual muestra número y estado sobre el violeta. */
const NO_FILES = Object.fromEntries(
  [...ALL_STREAK_BACKGROUNDS, 'flame', 'flame-off'].map((name) => [name, '']),
) as unknown as StreakFiles;

/**
 * Mantiene el widget «Racha» al día con la MISMA fuente que la pantalla de inicio: el resumen del
 * servidor (useLearningSummary → get_learning_summary, en la zona horaria del teléfono). No agrega
 * consultas: comparte la caché de React Query, que se invalida al terminar una lección
 * (invalidateLearningProgress). Sólo pide el resumen otra vez cuando la app vuelve a primer plano en
 * un día local distinto al de los datos (el estado de ayer no sirve para hoy). Donde no hay widgets
 * (web, Expo Go) no hace nada; la elección es fija por plataforma, así que el orden de hooks no cambia.
 */
export const useStreakWidgetSync: () => void = widgetsSupported
  ? useStreakWidgetSyncNative
  : () => {};

function useStreakWidgetSyncNative(): void {
  const userId = useAuth().session?.user.id ?? null;
  const summary = useLearningSummary();
  const language = useInterfaceLanguage();
  const [today, setToday] = useState(() => localDateString());
  // undefined: copiando; null: no se pudo (se publica igual, sin imágenes).
  const [files, setFiles] = useState<StreakFiles | null | undefined>(undefined);

  useEffect(() => {
    let alive = true;
    void ensureStreakFiles(widgetsDirectory()).then((f) => {
      if (alive) setFiles(f);
    });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') setToday(localDateString());
    });
    return () => sub.remove();
  }, []);

  const dataDay = summary.dataUpdatedAt ? localDateString(new Date(summary.dataUpdatedAt)) : null;
  const { refetch, isFetching } = summary;
  useEffect(() => {
    // Datos de otro día (la app quedó abierta o en segundo plano desde ayer): una sola relectura.
    if (dataDay && dataDay !== today && !isFetching) void refetch();
  }, [dataDay, today, isFetching, refetch]);

  useEffect(() => {
    if (!userId || !summary.data || files === undefined || dataDay !== today) return;
    try {
      const strings = getStrings(widgetStrings);
      syncStreakWidget(
        {
          userId,
          summary: summary.data,
          now: new Date(),
          files: files ?? NO_FILES,
          label: strings.streakDays,
        },
        language,
      );
    } catch {
      // Un widget que no se pudo actualizar nunca debe romper la app; queda lo anterior.
    }
  }, [userId, summary.data, files, dataDay, today, language]);
}
