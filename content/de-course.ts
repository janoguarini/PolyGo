import type { ExpansionUnitDef } from './a2-expansion';
import { DE_A1_UNITS } from './de/a1';
import { DE_A2_UNITS } from './de/a2';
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

/** Niveles del curso en orden: el validador cuenta lo enseñado en este orden. */
export const DE_LEVELS: readonly DeLevelDef[] = DE_COURSE;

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
