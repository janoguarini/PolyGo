import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

import { localDateString } from '@/features/learning/api';
import { useMyWords, useWordOfTheDay, useWordPool, useWordWeek } from '@/features/learning/hooks';
import { usePlus } from '@/features/plus/api';
import { useInterfaceLanguage } from '@/i18n';

import { getHourlyPlan, saveHourlyPlan, useHourlyPlanLoaded } from './hourlyPlan';
import { useWidgetContentPref } from './preferences';

import { syncWidgets, widgetsSupported } from './sync';

/**
 * Mantiene los widgets al día mientras la app está abierta: al cargar los datos, cuando cambian
 * (p. ej. tras una lección) y cada vez que la app vuelve a primer plano. Donde no hay widgets (web,
 * Expo Go) no hace nada: antes igual bajaba el banco de palabras entero y todas tus palabras al abrir.
 * La elección es fija por plataforma (constante de módulo), así que el orden de hooks nunca cambia.
 */
export const useWidgetSync: () => void = widgetsSupported ? useWidgetSyncNative : () => {};

function useWidgetSyncNative(): void {
  const myWords = useMyWords();
  const pool = useWordPool();
  const wordOfDay = useWordOfTheDay();
  const week = useWordWeek().data;
  const [foregroundAt, setForegroundAt] = useState(() => Date.now());
  // Elegir el contenido es de Plus: sin Plus (o si venció) el widget vuelve a «Variado».
  const plus = usePlus();
  const pref = useWidgetContentPref().data;
  const content = plus && pref ? pref : 'mixed';
  // Los textos del widget viajan en sus props: al cambiar el idioma se vuelven a publicar.
  const language = useInterfaceLanguage();
  // Plus: el plan por hora guardado se lee antes de sincronizar (si no, la agenda arrancaría de cero).
  const planLoaded = useHourlyPlanLoaded();

  useEffect(() => {
    if (!widgetsSupported) return;
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') setForegroundAt(Date.now());
    });
    return () => sub.remove();
  }, []);

  useEffect(() => {
    if (!widgetsSupported || !myWords.data || !pool.data || wordOfDay.isPending || !planLoaded)
      return;
    try {
      syncWidgets({
        myWords: myWords.data,
        pool: pool.data,
        wordOfDay: wordOfDay.data ?? null,
        week,
        localDate: localDateString(new Date(foregroundAt)),
        now: new Date(foregroundAt),
        content,
        // Gratis: una palabra nueva por día. PolyGo Plus: una por hora.
        cadence: plus ? 'hourly' : 'daily',
        hourlyPlan: getHourlyPlan(),
        onHourlyPlan: saveHourlyPlan,
      });
    } catch {
      // Un widget que no se pudo actualizar nunca debe romper la app; queda el contenido anterior.
    }
  }, [
    myWords.data,
    pool.data,
    wordOfDay.data,
    wordOfDay.isPending,
    week,
    foregroundAt,
    content,
    plus,
    language,
    planLoaded,
  ]);
}
