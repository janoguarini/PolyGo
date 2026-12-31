/** El servidor no guarda lecciones empezadas hace más de 3 horas (submit_learning_session). */
const SAVE_WINDOW_MS = 3 * 3600_000;

/** Hasta qué hora (la del teléfono) se puede guardar una lección que empezó en `startedAt`. */
export function saveDeadline(startedAt: number, locale: string): string {
  return new Date(startedAt + SAVE_WINDOW_MS).toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit',
  });
}
