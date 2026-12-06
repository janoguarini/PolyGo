import type { UnitWithStatus } from './curriculum';
import { shuffle } from './random';

/** Con menos palabras aprendidas que esto en la unidad, se completa con la anterior. */
export const PRACTICE_MIN_WORDS = 8;

/**
 * Unidades de Práctica libre: la que el usuario está estudiando y, si tiene pocas palabras
 * aprendidas, también la anterior.
 *
 * «La que está estudiando» = la última unidad del camino (nivel y posición) con al menos una lección
 * terminada. Si acaba de entrar a una unidad nueva (ninguna lección hecha), esa es todavía la
 * anterior: se practica lo último que estudió. Sin ninguna lección terminada, la primera unidad del
 * camino: se puede practicar la unidad en la que está aunque todavía no haya empezado.
 */
export function practiceUnitIds(
  units: readonly UnitWithStatus[],
  learnedWordsByUnit: ReadonlyMap<string, number>,
): string[] {
  const studied = units.filter((u) => u.completedCount > 0);
  const current = studied.at(-1);
  if (!current) return units[0] ? [units[0].id] : [];
  const previous = studied.at(-2);
  if ((learnedWordsByUnit.get(current.id) ?? 0) >= PRACTICE_MIN_WORDS || !previous) {
    return [current.id];
  }
  return [current.id, previous.id];
}

/**
 * Palabras para Práctica libre (hasta `size`): primero las aprendidas de esas unidades y, si no
 * alcanzan, las demás palabras de esas unidades (del banco), así se puede practicar una unidad aunque
 * no se haya terminado ninguna lección. Si esas unidades no tienen palabras, las aprendidas (como antes).
 */
export function practiceWords<W extends { id: string; unit_id: string | null }>(
  learned: readonly { word: W }[],
  pool: readonly W[],
  units: readonly UnitWithStatus[],
  size: number,
  seed: string,
  /** Una unidad elegida (Repaso por tema de un tema sin empezar): sólo sus palabras. */
  onlyUnit?: string,
): W[] {
  const byUnit = new Map<string, number>();
  for (const e of learned) {
    if (e.word.unit_id) byUnit.set(e.word.unit_id, (byUnit.get(e.word.unit_id) ?? 0) + 1);
  }
  const ids = new Set(onlyUnit ? [onlyUnit] : practiceUnitIds(units, byUnit));
  const inScope = (w: W) => w.unit_id !== null && ids.has(w.unit_id);
  const known = learned.map((e) => e.word).filter(inScope);
  const knownIds = new Set(known.map((w) => w.id));
  const rest = pool.filter((w) => inScope(w) && !knownIds.has(w.id));
  const picked = [...shuffle(known, seed), ...shuffle(rest, `${seed}:unit`)];
  if (picked.length > 0) return picked.slice(0, size);
  return shuffle(
    learned.map((e) => e.word),
    seed,
  ).slice(0, size);
}
