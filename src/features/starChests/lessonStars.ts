import { nextStarChest, starChestAt, starChestsReached, type StarChest } from '@shared/starChests';

import { lessonStars } from '@/features/learning/path';

/** Lo que cambia una lección en las estrellas. */
export interface LessonStarGain {
  before: number;
  after: number;
  /** El cofre que se completó con esta lección (el más grande, si fueron dos). */
  completed: StarChest | null;
}

/**
 * Suma sólo las estrellas nuevas: repetir y sacar lo mismo (o menos) no suma. `previous` es la mejor
 * precisión de antes; null si nunca la había completado.
 */
export function lessonStarGain(
  total: number,
  previous: number | null,
  accuracy: number,
): LessonStarGain {
  const after = total + Math.max(0, lessonStars(accuracy) - lessonStars(previous));
  const reached = starChestsReached(after);
  return {
    before: total,
    after,
    completed: reached > starChestsReached(total) ? starChestAt(reached - 1) : null,
  };
}

/** Desde cuántas estrellas se cuenta la barra que llega a ese cofre: el cofre anterior. */
export function starsBefore(chest: number): number {
  return nextStarChest(chest - 1).from;
}

/** Cuánto de la barra está lleno, de 0 a 1. */
export function starProgress(total: number, chest: number): number {
  const from = starsBefore(chest);
  return Math.min(1, Math.max(0, (total - from) / (chest - from)));
}
