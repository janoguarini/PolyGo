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
  results: { id: string; first: boolean; solved: boolean }[];
  finishedAt: string;
  timeZone: string;
}

export function coachFinishInput(sessionId: string, attempts: readonly Attempt[]): CoachFinish {
  const results = new Map<string, CoachFinish['results'][number]>();
  for (const a of attempts) {
    const r = results.get(a.exerciseId) ?? { id: a.exerciseId, first: false, solved: false };
    if (a.correct) r.solved = true;
    if (a.correct && a.firstTry) r.first = true;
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

export async function sendCoachFinish(input: CoachFinish): Promise<void> {
  // Función nueva (20270420120000): todavía no está en los tipos generados.
  const { error } = await requireSupabase().rpc(
    'coach_finish_session' as never,
    {
      p_session_id: input.sessionId,
      p_results: input.results,
      p_finished_at: input.finishedAt,
      p_time_zone: input.timeZone,
    } as never,
  );
  if (error) throw error;
}

/** Guarda y manda. Nunca lanza: si falla por la red, queda para el próximo reenvío. */
export async function finishCoachSession(userId: string, input: CoachFinish): Promise<void> {
  await coachOutbox.put(userId, input.sessionId, input);
  try {
    await sendCoachFinish(input);
  } catch (err) {
    if (!isPermanentError(err)) return;
  }
  await coachOutbox.remove(input.sessionId);
}
