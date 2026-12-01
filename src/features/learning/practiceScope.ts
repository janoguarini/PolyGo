import type { UnitWithStatus } from './curriculum';

/** Con menos palabras aprendidas que esto en la unidad, se completa con la anterior. */
export const PRACTICE_MIN_WORDS = 8;

/**
 * Unidades de Práctica libre: la que el usuario está estudiando y, si tiene pocas palabras
 * aprendidas, también la anterior.
 *
 * «La que está estudiando» = la última unidad del camino (nivel y posición) con al menos una lección
 * terminada. Si acaba de entrar a una unidad nueva (ninguna lección hecha), esa es todavía la
 * anterior: se practica lo último que estudió. Vacío si no terminó ninguna lección.
 */
export function practiceUnitIds(
  units: readonly UnitWithStatus[],
  learnedWordsByUnit: ReadonlyMap<string, number>,
): string[] {
  const studied = units.filter((u) => u.completedCount > 0);
  const current = studied.at(-1);
  if (!current) return [];
  const previous = studied.at(-2);
  if ((learnedWordsByUnit.get(current.id) ?? 0) >= PRACTICE_MIN_WORDS || !previous) {
    return [current.id];
  }
  return [current.id, previous.id];
}

/**
 * Palabras para Práctica libre: las aprendidas de esas unidades. Si no hay ninguna (p. ej. palabras de
 * unidades fuera del camino), todas las aprendidas, como antes.
 */
export function practiceWords<T extends { word: { unit_id: string | null } }>(
  entries: readonly T[],
  units: readonly UnitWithStatus[],
): T[] {
  const byUnit = new Map<string, number>();
  for (const e of entries) {
    if (e.word.unit_id) byUnit.set(e.word.unit_id, (byUnit.get(e.word.unit_id) ?? 0) + 1);
  }
  const ids = new Set(practiceUnitIds(units, byUnit));
  const scoped = entries.filter((e) => e.word.unit_id !== null && ids.has(e.word.unit_id));
  return scoped.length > 0 ? scoped : [...entries];
}
