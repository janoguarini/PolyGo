import type { CoachCounts } from '@shared/coachPlan';

import type { Attempt } from '@/features/learning/player';
import { userTimeZone } from '@/features/learning/api';
import { isPermanentError } from '@/lib/network';
import { createOutbox } from '@/lib/outbox';
import { requireSupabase } from '@/lib/supabase';

/**
 * Terminar una sesión del Coach o un entrenamiento de Ranked (coach_finish_session): el servidor guarda
 * el resultado por tema, marca entrenados los errores de Ranked y suma el día de racha, una sola vez.
 * Se guarda en el teléfono antes de mandarlo: sin conexión, sale solo al volver.
 */
export interface CoachFinish {
  sessionId: string;
  /** Por ejercicio: bien al primer intento, y bien en algún intento. */
  results: {
    id: string;
    first: boolean;
    solved: boolean;
    /** Lo primero que puso mal. */ given?: string;
  }[];
  finishedAt: string;
  timeZone: string;
}

/** Lo que devuelve el servidor (20270421120000): los números de antes y de ahora. */
export interface CoachFinishResult {
  saved: boolean;
  plan_day_done?: boolean;
  counts_before?: CoachCounts | null;
  counts?: CoachCounts | null;
  /** Claves de los errores que quedaron Superados. */
  mastered?: string[];
}

export function coachFinishInput(sessionId: string, attempts: readonly Attempt[]): CoachFinish {
  const results = new Map<string, CoachFinish['results'][number]>();
  for (const a of attempts) {
    const r = results.get(a.exerciseId) ?? { id: a.exerciseId, first: false, solved: false };
    if (a.correct) r.solved = true;
    if (a.correct && a.firstTry) r.first = true;
    if (!a.correct && a.firstTry && a.answer) r.given = a.answer.slice(0, 300);
    results.set(a.exerciseId, r);
  }
  return {
    sessionId,
    results: [...results.values()],
    finishedAt: new Date().toISOString(),
    timeZone: userTimeZone(),
  };
}

export const coachOutbox = createOutbox<CoachFinish>(
  'polygo.coach.outbox',
  (err) => !isPermanentError(err),
);

export async function sendCoachFinish(input: CoachFinish): Promise<CoachFinishResult> {
  // Función nueva (20270420120000): todavía no está en los tipos generados.
  const { data, error } = await requireSupabase().rpc(
    'coach_finish_session' as never,
    {
      p_session_id: input.sessionId,
      p_results: input.results,
      p_finished_at: input.finishedAt,
      p_time_zone: input.timeZone,
    } as never,
  );
  if (error) throw error;
  return data as unknown as CoachFinishResult;
}

/** Guarda y manda. Nunca lanza: si falla por la red (null), queda para el próximo reenvío. */
export async function finishCoachSession(
  userId: string,
  input: CoachFinish,
): Promise<CoachFinishResult | null> {
  let result: CoachFinishResult | null = null;
  await coachOutbox.put(userId, input.sessionId, input);
  try {
    result = await sendCoachFinish(input);
  } catch (err) {
    if (!isPermanentError(err)) return null;
    // El servidor no lo aceptó: no hay nada pendiente que se vaya a sumar después.
    result = { saved: false };
  }
  await coachOutbox.remove(input.sessionId);
  return result;
}
