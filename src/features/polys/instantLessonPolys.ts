import type { QueryClient } from '@tanstack/react-query';

import { POLYS_DAILY } from '@shared/polysDaily';

import { polysKeys, type PolysState } from './api';
import { announcePolys } from './PolysToast';

/** Día local 'YYYY-MM-DD' (el mismo formato que daily.day). */
function localDay(now = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/**
 * Polys de una lección nueva, al instante (al terminarla, sin esperar a guardar ni a sync_polys):
 * misma regla que la base (poly_earnings_v2: 10 la primera vez, dentro del presupuesto de lecciones
 * y del tope de 150). Muestra el aviso y suma al saldo en pantalla. Cuando sync_polys acredita esa
 * misma ganancia (reason 'lesson', ref = id de la lección) el aviso no se repite, y el saldo queda el
 * real.
 *
 * Devuelve los Polys acreditados (0 si no corresponde o no se sabe): los resultados los muestran.
 *
 * Sólo con la economía v2 (daily presente) y presupuestos de hoy: si no, no adivina y espera al
 * servidor como antes.
 */
export function grantLessonPolysInstantly(
  qc: QueryClient,
  userId: string,
  lessonId: string,
): number {
  const key = polysKeys.wallet(userId);
  const state = qc.getQueryData<PolysState>(key);
  const daily = state?.daily;
  if (!state || !daily || daily.day !== localDay()) return 0;
  const amount = Math.min(
    POLYS_DAILY.lessons.newLesson,
    Math.max(0, daily.lessons.cap - daily.lessons.earned),
    Math.max(0, daily.total.cap - daily.total.earned),
  );
  if (amount <= 0) return 0;
  // Saldo y presupuestos del día ya con la ganancia (si completa el tope, el aviso lo dice).
  qc.setQueryData<PolysState>(key, {
    ...state,
    balance: state.balance + amount,
    granted: [],
    daily: {
      ...daily,
      lessons: { ...daily.lessons, earned: daily.lessons.earned + amount },
      total: { ...daily.total, earned: daily.total.earned + amount },
    },
  });
  announcePolys([{ reason: 'lesson', ref: lessonId, amount }]);
  return amount;
}
