import { shouldRetryError } from '@shared/retryPolicy';

import { isPermanentError } from '@/lib/network';
import { createOutbox } from '@/lib/outbox';
import type { KeyValueStorage } from '@/lib/secureStorage';

import {
  LearningSessionHttpError,
  submitLearningSession,
  type AttemptInput,
  type GradedAttemptInput,
} from './api';

/**
 * Bandeja de salida de sesiones terminadas (lecciones y repasos de la ruta vieja).
 *
 * Antes, si la red fallaba al terminar, useSubmitSession reintentaba ~15 s en memoria: al cerrar la app
 * o salir de la pantalla, la lección se perdía (XP, racha, progreso). Ahora el envío se guarda en el
 * dispositivo ANTES de mandarlo y se borra cuando el servidor lo confirma. Lo que quedó pendiente se
 * reenvía al abrir la app o al volver a primer plano.
 *
 * - Seguro de repetir: el servidor es idempotente por session_id (un reenvío devuelve duplicate).
 * - Por cuenta: cada envío guarda su userId y sólo se reenvía con esa misma sesión iniciada.
 * - Rechazo definitivo (lección bloqueada, sin energía, inicio vencido…): se descarta, como antes.
 * - Tope de tamaño y de antigüedad: nunca crece sin límite.
 */

export interface SubmitInput {
  sessionId: string;
  kind: 'lesson' | 'review';
  lessonId: string | null;
  startedAt: Date;
  attempts: AttemptInput[];
  graded?: GradedAttemptInput[];
}

export { MAX_AGE_MS, MAX_ENTRIES, REPLAY_AFTER_MS } from '@/lib/outbox';

/** Errores del servidor que pueden pasar solos: el envío se conserva para reenviarlo. */
const TRANSIENT_CODES = new Set(['server_error', 'unauthorized', 'not_authenticated']);

/** ¿Conservar el envío para reenviarlo? Todo lo que no sea un rechazo definitivo (incluido un envío cancelado). */
export function isTransientSubmitError(err: unknown): boolean {
  if (err instanceof LearningSessionHttpError) return TRANSIENT_CODES.has(err.code);
  return !isPermanentError(err);
}

/**
 * ¿Reintentar ya, en la misma mutación? Más estricto que conservarlo: un envío cancelado no se repite
 * (queda en la bandeja) y ante sobrecarga de la base se intenta una sola vez más (shared/retryPolicy).
 */
export function shouldRetrySubmit(failureCount: number, err: unknown, max = 3): boolean {
  if (err instanceof LearningSessionHttpError)
    return TRANSIENT_CODES.has(err.code) && failureCount < max;
  return shouldRetryError(failureCount, err, { maxTransient: max });
}

type Stored = Omit<SubmitInput, 'startedAt'> & { startedAt: string };

export function createLessonOutbox(storage?: KeyValueStorage, now?: () => number) {
  const box = createOutbox<Stored>('polygo.lesson.outbox', isTransientSubmitError, storage, now);
  return {
    put: (userId: string, input: SubmitInput) =>
      box.put(userId, input.sessionId, { ...input, startedAt: input.startedAt.toISOString() }),
    remove: box.remove,
    pending: box.pending,
    replay: (
      userId: string,
      send: (input: SubmitInput) => Promise<unknown> = submitLearningSession,
    ) => box.replay(userId, (e) => send({ ...e, startedAt: new Date(e.startedAt) })),
  };
}

export const lessonOutbox = createLessonOutbox();
