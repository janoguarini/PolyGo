import type { Attempt } from './player';

/**
 * Lecciones a medias: salir y volver a entrar sigue donde se dejó. Vive en memoria, así que dura lo que la
 * app abierta: al cerrarla por completo, la lección arranca de cero.
 *
 * Se sigue con la misma sesión del servidor (session_id): las presentaciones y el orden de las opciones
 * son los de antes, y al terminar se guarda una sola vez.
 */
export interface LessonInProgress {
  sessionId: string;
  attempts: Attempt[];
  /** Lo jugado hasta la última respuesta: el tiempo que estuvo afuera no cuenta como lección. */
  playedMs: number;
}

const inProgress = new Map<string, LessonInProgress>();
const keyOf = (userId: string, lessonId: string) => `${userId}:${lessonId}`;

export function keepLesson(userId: string, lessonId: string, lesson: LessonInProgress): void {
  inProgress.set(keyOf(userId, lessonId), lesson);
}

export function lessonInProgress(
  userId: string | undefined,
  lessonId: string,
): LessonInProgress | undefined {
  return userId ? inProgress.get(keyOf(userId, lessonId)) : undefined;
}

/** Terminada, o su contenido cambió y ya no se puede seguir. */
export function forgetLesson(userId: string, lessonId: string): void {
  inProgress.delete(keyOf(userId, lessonId));
}

/** Sólo para tests. */
export function __resetLessonsInProgress() {
  inProgress.clear();
}
