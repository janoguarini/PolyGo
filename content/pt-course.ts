import { expansionKnownWords, type ExpansionUnitDef } from './a2-expansion';
import { unitId, type PathUnit } from './index';
import { unitPath } from './path';
import { PT_A1_EXTRA_UNITS } from './pt/a1/extra';
import { PT_A2_UNITS } from './pt/a2';
import { PT_B1_UNITS } from './pt/b1';
import type { Level } from './types';

/**
 * Portugués de Brasil A1 completo y A2 (docs/PT_A1_A2.md).
 *
 * - A1 U13–U16: completan el A1 piloto (U1–U12, cargado y publicado), que no se toca: profesiones y
 *   el plural de los verbos, estar y las descripciones, fechas y clima, transporte y tiempo libre.
 * - A2 U1–U12: el nivel nuevo completo.
 *
 * Como el inglés A2 U13–U17, B1 y B2, viven en su propio camino, fuera de COURSES y de CURRICULUM_PATH:
 * no cambian la consolidación de lo cargado, sus ids, los totales que comparan la base con content/ ni
 * lo que ve la app hoy.
 *
 * - Cada unidad tiene el camino de siempre (content/path.ts): L1 · L2 · Repaso · L3 · L4 · Repaso ·
 *   L5 · Escucha · Palabras · Repaso final, con ids pt-a1-u13-… y pt-a2-u01-…
 * - Los repasos sólo generan ejercicios de las palabras de la unidad (`unitWordsOnly`).
 * - Se cargan sin publicar y con los ítems en `draft` (scripts/build-pt-sql.ts).
 */

export interface PtUnitDef extends ExpansionUnitDef {
  /**
   * Vocabulario de apoyo: formas que aparecen en textos, audios y frases sin ser palabras que se
   * practican (no entran a los repasos). Desde la unidad siguiente cuentan como conocidas. El
   * validador (content/pt-checks.ts) exige que se usen y que no estén ya enseñadas.
   */
  support: string[];
}

export interface PtLevelDef {
  language: 'pt';
  level: Level;
  /** Primera posición: el A1 sigue a las 12 unidades piloto. */
  first: number;
  units: readonly PtUnitDef[];
}

export const PT_COURSE: readonly PtLevelDef[] = [
  { language: 'pt', level: 'A1', first: 13, units: PT_A1_EXTRA_UNITS },
  { language: 'pt', level: 'A2', first: 1, units: PT_A2_UNITS },
];

/** Palabras con las que el generador descarta traducciones ambiguas: todo el portugués. */
export function ptKnownWords() {
  return [
    ...expansionKnownWords('pt'),
    ...PT_COURSE.flatMap((l) => l.units.flatMap((u) => u.unit.words)),
  ];
}

export const PT_PATH: PathUnit[] = PT_COURSE.flatMap(({ language, level, units }) =>
  units.map(({ unit }) => ({
    language,
    level,
    unit,
    lessons: unitPath(unit, ptKnownWords(), unitId(language, level, unit), language, {
      unitWordsOnly: true,
    }),
  })),
);

/**
 * Portugués de Brasil B1 U1–U12 (docs/PT_B1.md). Como el español B1, vive en su propio camino
 * (`PT_B1_PATH`), fuera de `PT_PATH`: la carga y la publicación del A1/A2, la nivelación y Ranked no
 * cambian.
 */
export const PT_B1: PtLevelDef = { language: 'pt', level: 'B1', first: 1, units: PT_B1_UNITS };

/** Niveles nuevos en orden (A1 U13–U16, A2, B1): el validador cuenta lo enseñado en este orden. */
export const PT_LEVELS: readonly PtLevelDef[] = [...PT_COURSE, PT_B1];

/** Palabras con las que el generador del B1 descarta traducciones ambiguas: todo el portugués con B1. */
export function ptB1KnownWords() {
  return [...ptKnownWords(), ...PT_B1.units.flatMap((u) => u.unit.words)];
}

export const PT_B1_PATH: PathUnit[] = PT_B1.units.map(({ unit }) => ({
  language: PT_B1.language,
  level: PT_B1.level,
  unit,
  lessons: unitPath(unit, ptB1KnownWords(), unitId(PT_B1.language, PT_B1.level, unit), 'pt', {
    unitWordsOnly: true,
  }),
}));
