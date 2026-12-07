import type { ExpansionUnitDef } from './a2-expansion';
import { DE_A1_UNITS } from './de/a1';
import { DE_A2_UNITS } from './de/a2';
import { DE_B1_UNITS } from './de/b1';
import { unitId, type PathUnit } from './index';
import { unitPath } from './path';
import type { Level } from './types';

/**
 * Alemán A1 y A2 (docs/DE_A1_A2.md). Como el francés, no tiene piloto: todo el curso es nuevo.
 *
 * - A1 U1–U17 y A2 U1–U13, en alemán estándar de Alemania, con traducciones y consignas en español
 *   neutro (tú), como los demás cursos.
 * - Vive en su propio camino, fuera de COURSES y de CURRICULUM_PATH: no cambia la consolidación de lo
 *   cargado, sus ids ni lo que ve la app hoy (el idioma está oculto: shared/languages.ts). Sale con
 *   una versión futura de la app.
 * - Cada unidad tiene el camino de siempre (content/path.ts): L1 · L2 · Repaso · L3 · L4 · Repaso ·
 *   L5 · Escucha · Palabras · Repaso final, con ids de-a1-u01-… y de-a2-u01-…
 * - Los repasos sólo generan ejercicios de las palabras de la unidad (`unitWordsOnly`).
 */

export interface DeUnitDef extends ExpansionUnitDef {
  /**
   * Vocabulario de apoyo: formas que aparecen en textos, audios y frases sin ser palabras que se
   * practican (no entran a los repasos). Desde la unidad siguiente cuentan como conocidas. El
   * validador (content/de-checks.ts) exige que se usen y que no estén ya enseñadas.
   */
  support: string[];
}

export interface DeLevelDef {
  language: 'de';
  level: Level;
  first: number;
  units: readonly DeUnitDef[];
}

export const DE_COURSE: readonly DeLevelDef[] = [
  { language: 'de', level: 'A1', first: 1, units: DE_A1_UNITS },
  { language: 'de', level: 'A2', first: 1, units: DE_A2_UNITS },
];

/**
 * Alemán B1 U1–U12 (docs/DE_B1.md). Como el B1 del francés, vive en su propio camino (`DE_B1_PATH`),
 * fuera de `DE_PATH`: la carga del A1/A2 no cambia.
 */
export const DE_B1: DeLevelDef = { language: 'de', level: 'B1', first: 1, units: DE_B1_UNITS };

/** Niveles del curso en orden (A1, A2, B1): el validador cuenta lo enseñado en este orden. */
export const DE_LEVELS: readonly DeLevelDef[] = [...DE_COURSE, DE_B1];

/** Palabras con las que el generador descarta traducciones ambiguas: todo el alemán. */
export function deKnownWords() {
  return DE_COURSE.flatMap((l) => l.units.flatMap((u) => u.unit.words));
}

export const DE_PATH: PathUnit[] = DE_COURSE.flatMap(({ language, level, units }) =>
  units.map(({ unit }) => ({
    language,
    level,
    unit,
    lessons: unitPath(unit, deKnownWords(), unitId(language, level, unit), language, {
      unitWordsOnly: true,
    }),
  })),
);

/** Palabras con las que el generador del B1 descarta traducciones ambiguas: todo el alemán con B1. */
export function deB1KnownWords() {
  return [...deKnownWords(), ...DE_B1.units.flatMap((u) => u.unit.words)];
}

export const DE_B1_PATH: PathUnit[] = DE_B1.units.map(({ unit }) => ({
  language: DE_B1.language,
  level: DE_B1.level,
  unit,
  lessons: unitPath(unit, deB1KnownWords(), unitId(DE_B1.language, DE_B1.level, unit), 'de', {
    unitWordsOnly: true,
  }),
}));
