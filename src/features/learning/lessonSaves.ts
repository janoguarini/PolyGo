import { onlineManager, type QueryClient } from '@tanstack/react-query';
import { useSyncExternalStore } from 'react';

import { useAuth } from '@/features/auth/AuthProvider';
import {
  isUnsaved,
  putUnconfirmed,
  setUnconfirmed,
  unconfirmedStore,
  useUnconfirmed,
  type SaveState,
  type Unconfirmed,
} from '@/features/plus/unconfirmed';
import { track } from '@/lib/analytics';

import { LearningSessionHttpError, submitLearningSession } from './api';
import { invalidateLearningProgress } from './invalidate';
import { isTransientSubmitError, lessonOutbox, type SubmitInput } from './lessonOutbox';

/**
 * Qué pasó con el guardado de cada lección terminada. Un solo lugar para el envío en vivo
 * (useSubmitSession) y el reenvío de lo que quedó en el teléfono (resendLessons): el resultado, la
 * lección siguiente, la precarga y la energía miran esto, no cada uno su copia.
 */

export function beginLessonSave(userId: string, input: SubmitInput): void {
  if (input.kind !== 'lesson') return;
  putUnconfirmed({
    id: input.sessionId,
    userId,
    lessonId: input.lessonId,
    startedAt: input.startedAt.getTime(),
    state: 'sending',
  });
}

export async function lessonSaved(qc: QueryClient, sessionId: string): Promise<void> {
  setUnconfirmed(sessionId, 'saved');
  await Promise.all([
    lessonOutbox.remove(sessionId),
    invalidateLearningProgress(qc),
    qc.invalidateQueries({ queryKey: ['profile', 'achievements'] }),
    qc.invalidateQueries({ queryKey: ['profile', 'player'] }),
  ]);
}

/** No se guardó: se queda en el teléfono para reenviarla, o se descarta si no tiene arreglo. */
export function lessonNotSaved(
  qc: QueryClient,
  sessionId: string,
  error: unknown,
  resend: boolean,
): void {
  const code = error instanceof LearningSessionHttpError ? error.code : null;
  const kept = isTransientSubmitError(error);
  const refused = code !== null && (!kept || code === 'no_energy');
  if (refused) track('lesson_save_rejected', { code, resend });
  setUnconfirmed(
    sessionId,
    code === 'no_energy' ? 'no_energy' : !kept ? 'rejected' : code ? 'server' : 'network',
  );
  if (kept) lessonOutbox.release(sessionId);
  else void lessonOutbox.remove(sessionId);
  // Lo que se adelantó en pantalla (energía, Polys) vuelve a lo que dice el servidor.
  if (refused) void invalidateLearningProgress(qc);
}

/**
 * Reenvía, en orden, las lecciones que quedaron en el teléfono. Seguro de repetir: el servidor reconoce
 * la sesión y no la guarda ni la cobra dos veces. Devuelve cuántas se guardaron.
 */
export async function resendLessons(qc: QueryClient, userId: string): Promise<number> {
  for (const { id, input } of await lessonOutbox.entries(userId)) {
    // De antes de cerrar la app: vuelve a contar como gasto sin confirmar.
    if (unconfirmedStore.getState().entries.some((e) => e.id === id)) continue;
    beginLessonSave(userId, input);
    setUnconfirmed(id, 'network');
  }
  const sent = await lessonOutbox.replay(userId, async (input) => {
    beginLessonSave(userId, input);
    try {
      await submitLearningSession(input);
      void lessonSaved(qc, input.sessionId);
    } catch (error) {
      lessonNotSaved(qc, input.sessionId, error, true);
      throw error;
    }
  });
  // Lo que ya no está en el teléfono (vencido) no se va a guardar: deja de descontar energía.
  const left = new Set(await lessonOutbox.pending());
  for (const e of unconfirmedStore.getState().entries) {
    const waiting = isUnsaved(e) && e.state !== 'sending';
    if (e.userId === userId && e.lessonId && waiting && !left.has(e.id)) {
      setUnconfirmed(e.id, 'rejected');
    }
  }
  return sent;
}

const last = <T>(list: readonly T[]): T | undefined => list[list.length - 1];

export function useLessonSave(sessionId: string): SaveState | undefined {
  return useUnconfirmed((all) => all.find((e) => e.id === sessionId)?.state);
}

/** El último guardado de esa lección (undefined: no se terminó en esta sesión de la app). */
export function useLastSaveOf(lessonId: string | undefined): Unconfirmed | undefined {
  const userId = useAuth().session?.user.id;
  return useUnconfirmed((all) =>
    lessonId ? last(all.filter((e) => e.userId === userId && e.lessonId === lessonId)) : undefined,
  );
}

/** ¿Hay alguna lección terminada sin guardar? */
export function useHasUnsavedLesson(): boolean {
  const userId = useAuth().session?.user.id;
  return useUnconfirmed((all) =>
    all.some((e) => e.userId === userId && e.lessonId !== null && isUnsaved(e)),
  );
}

export function useOnline(): boolean {
  return useSyncExternalStore(
    (notify) => onlineManager.subscribe(notify),
    () => onlineManager.isOnline(),
  );
}
