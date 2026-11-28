import { shouldRetryError } from '@shared/retryPolicy';

import { isPermanentError } from '@/lib/network';
import { deviceStorage, type KeyValueStorage } from '@/lib/secureStorage';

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

interface Entry {
  userId: string;
  savedAt: number;
  input: Omit<SubmitInput, 'startedAt'> & { startedAt: string };
}

const INDEX_KEY = 'polygo.lesson.outbox';
const entryKey = (sessionId: string) => `polygo.lesson.outbox.${sessionId}`;
/** Más que esto pendiente es otra cosa (cuenta rota, servidor caído días): lo más viejo se descarta. */
export const MAX_ENTRIES = 20;
/** El servidor rechaza inicios muy viejos (invalid_started_at): no tiene sentido guardarlos más. */
export const MAX_AGE_MS = 7 * 24 * 3600_000;
/** El envío en vivo reintenta ~1-2 min (3 reintentos × timeout): el reenvío no se le adelanta. */
export const REPLAY_AFTER_MS = 3 * 60_000;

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

type Send = (input: SubmitInput) => Promise<unknown>;

export function createLessonOutbox(
  storage: KeyValueStorage = deviceStorage,
  now: () => number = Date.now,
) {
  // Una operación a la vez sobre el índice (guardar y reenviar pueden cruzarse).
  let chain: Promise<unknown> = Promise.resolve();
  const serial = <T>(fn: () => Promise<T>): Promise<T> => {
    const run = chain.then(fn, fn);
    chain = run.catch(() => {});
    return run;
  };

  const readIndex = async (): Promise<string[]> => {
    try {
      const raw = await storage.getItem(INDEX_KEY);
      const ids: unknown = raw ? JSON.parse(raw) : [];
      return Array.isArray(ids) ? ids.filter((x): x is string => typeof x === 'string') : [];
    } catch {
      return [];
    }
  };
  const writeIndex = (ids: string[]) => storage.setItem(INDEX_KEY, JSON.stringify(ids));

  const readEntry = async (sessionId: string): Promise<Entry | null> => {
    try {
      const raw = await storage.getItem(entryKey(sessionId));
      return raw ? (JSON.parse(raw) as Entry) : null;
    } catch {
      return null;
    }
  };

  const removeUnlocked = async (sessionId: string) => {
    const ids = await readIndex();
    await storage.removeItem(entryKey(sessionId));
    if (ids.includes(sessionId)) await writeIndex(ids.filter((x) => x !== sessionId));
  };

  return {
    /** Guarda el envío antes de mandarlo. Si el dispositivo no puede guardar, el envío sigue igual. */
    put: (userId: string, input: SubmitInput) =>
      serial(async () => {
        try {
          const entry: Entry = {
            userId,
            savedAt: now(),
            input: { ...input, startedAt: input.startedAt.toISOString() },
          };
          await storage.setItem(entryKey(input.sessionId), JSON.stringify(entry));
          const ids = (await readIndex()).filter((x) => x !== input.sessionId);
          ids.push(input.sessionId);
          const drop = ids.splice(0, Math.max(0, ids.length - MAX_ENTRIES));
          await Promise.all(drop.map((id) => storage.removeItem(entryKey(id))));
          await writeIndex(ids);
        } catch {
          // Sin almacenamiento: queda el reintento en memoria de siempre.
        }
      }),

    remove: (sessionId: string) =>
      serial(async () => {
        try {
          await removeUnlocked(sessionId);
        } catch {
          // Peor caso: se reenvía y el servidor responde duplicate.
        }
      }),

    /** Sesiones pendientes (para pruebas y diagnóstico). */
    pending: () => serial(readIndex),

    /**
     * Reenvía lo pendiente de `userId`, en orden. Para en el primer error pasajero (sin red no tiene
     * sentido seguir); descarta los rechazos definitivos y lo vencido. Devuelve cuántos se guardaron.
     */
    replay: (userId: string, send: Send = submitLearningSession) =>
      serial(async () => {
        let sent = 0;
        for (const id of await readIndex()) {
          const entry = await readEntry(id);
          if (!entry || now() - entry.savedAt > MAX_AGE_MS) {
            await removeUnlocked(id);
            continue;
          }
          if (entry.userId !== userId || now() - entry.savedAt < REPLAY_AFTER_MS) continue;
          try {
            await send({ ...entry.input, startedAt: new Date(entry.input.startedAt) });
            await removeUnlocked(id);
            sent++;
          } catch (err) {
            if (isTransientSubmitError(err)) break;
            await removeUnlocked(id);
          }
        }
        return sent;
      }),
  };
}

export const lessonOutbox = createLessonOutbox();
