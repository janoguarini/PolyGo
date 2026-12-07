import { HAN } from '../shared/languages';
import { jaReading, jaTokens } from '../shared/japanese';
import type { ExpansionUnitDef } from './a2-expansion';
import { unitId, type PathUnit } from './index';
import { JA_A1_UNITS } from './ja/a1';
import { JA_A2_UNITS } from './ja/a2';
import { JaReadings } from './ja-forms';
import { unitPath } from './path';
import type { ExerciseDef, Level } from './types';

/**
 * Japonés A1 y A2 para hispanohablantes (docs/JA_A1_A2.md). Como el alemán, no tiene piloto.
 *
 * - A1 U1–U16 y A2 U1–U12, en japonés estándar (hiragana, katakana y kanji básicos) escrito con
 *   espacios entre palabras y partículas, con romaji encima (shared/japanese.ts). Traducciones y
 *   consignas en español neutro (tú).
 * - Vive en su propio camino, fuera de COURSES y de CURRICULUM_PATH; el idioma está oculto
 *   (shared/languages.ts) hasta una versión futura de la app.
 * - Camino de siempre (content/path.ts): 10 lecciones por unidad, ids ja-a1-u01-… y ja-a2-u01-…
 * - Lo que el alumno escribe se corrige en japonés, romaji o kana (corrector 1.3.0): a cada respuesta
 *   escrita se le suma su romaji como respuesta aceptada (withRomaji).
 */

export interface JaUnitDef extends ExpansionUnitDef {
  /**
   * Formas de apoyo: aparecen en textos, audios y frases sin ser palabras que se practican (no entran
   * a los repasos). Desde la unidad siguiente cuentan como conocidas. Las formas derivadas de lo
   * enseñado (content/ja-forms.ts: 食べました, たかかった…) no hace falta declararlas.
   */
  support: string[];
  /**
   * Romaji de las palabras con kanji o números que no salen del vocabulario: apoyo con kanji, nombres
   * con kanji y número + contador («3時»: 'sanji', «20さい»: 'nijussai'). El kana suelto se lee solo.
   */
  readings: Record<string, string>;
}

export interface JaLevelDef {
  language: 'ja';
  level: Level;
  first: number;
  units: readonly JaUnitDef[];
}

export const JA_COURSE: readonly JaLevelDef[] = [
  { language: 'ja', level: 'A1', first: 1, units: JA_A1_UNITS },
  { language: 'ja', level: 'A2', first: 1, units: JA_A2_UNITS },
];

/** Diccionario de lecturas de todo el curso: vocabulario (con sus formas), lecturas declaradas. */
export function jaReadings(): JaReadings {
  const r = new JaReadings();
  for (const l of JA_COURSE)
    for (const u of l.units) {
      u.unit.words.forEach((w) => r.addWord(w));
      for (const [t, romaji] of Object.entries(u.readings)) r.add(t, romaji);
    }
  return r;
}

let cached: JaReadings | null = null;
const readings = () => (cached ??= jaReadings());

/** Romaji de un texto en japonés con el diccionario del curso (null si falta alguna lectura). */
export const jaRomaji = (text: string) => jaReading(text, (t) => readings().get(t));

/** Si el texto tiene japonés (kana o kanji). */
const isJa = (s: string) => /[ぁ-ゖァ-ヺ]/.test(s) || HAN.test(s);

/** A una respuesta escrita en japonés le suma su romaji (en minúscula) como respuesta aceptada. */
export function withRomaji(e: ExerciseDef): ExerciseDef {
  if (e.type !== 'translate_write' && e.type !== 'short_answer') return e;
  const answers = [e.answer, ...(e.acceptedAnswers ?? [])].filter(isJa);
  const romaji = answers
    .map((a) => jaRomaji(a)?.toLowerCase())
    .filter((r): r is string => !!r && jaTokens(r).length > 0);
  const accepted = [...new Set([...(e.acceptedAnswers ?? []), ...romaji])].filter(
    (a) => a !== e.answer,
  );
  return accepted.length ? { ...e, acceptedAnswers: accepted } : e;
}

const romajiUnit = (u: JaUnitDef): JaUnitDef => ({
  ...u,
  unit: {
    ...u.unit,
    lessons: u.unit.lessons.map((l) => ({ ...l, exercises: l.exercises.map(withRomaji) })),
  },
});

/** Las unidades con el romaji aceptado en las respuestas escritas (lo que se carga). */
export const JA_LEVELS: readonly JaLevelDef[] = JA_COURSE.map((l) => ({
  ...l,
  units: l.units.map(romajiUnit),
}));

/** Palabras con las que el generador descarta traducciones ambiguas: todo el japonés. */
export function jaKnownWords() {
  return JA_COURSE.flatMap((l) => l.units.flatMap((u) => u.unit.words));
}

/** Mismo tipo, payload y respuesta: el catálogo lo toma como copia del ejercicio escrito. */
const copyKey = (e: ExerciseDef) => JSON.stringify([e.type, e.payload, e.answer]);

export const JA_PATH: PathUnit[] = JA_LEVELS.flatMap(({ language, level, units }) =>
  units.map(({ unit }) => {
    // Un repaso generado igual a un ejercicio escrito (p. ej. «cuatro» → 四) usa el escrito tal cual,
    // con sus respuestas aceptadas: un ítem tiene un solo contenido (content/versions.ts §5).
    const authored = new Map(
      unit.lessons.flatMap((l) => l.exercises).map((e) => [copyKey(e), e] as const),
    );
    return {
      language,
      level,
      unit,
      lessons: unitPath(unit, jaKnownWords(), unitId(language, level, unit), language, {
        unitWordsOnly: true,
      }).map((l) =>
        l.kind === 'lesson'
          ? l
          : {
              ...l,
              exercises: l.exercises.map((e) => authored.get(copyKey(e)) ?? withRomaji(e)),
            },
      ),
    };
  }),
);

/**
 * Lecturas con kanji que no son palabras del banco (nombres, lugares, apoyo), sin números: las usa el
 * teclado japonés de la app (src/features/learning/jaExtraReadings.generated.ts).
 */
export function jaExtraReadings(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const l of JA_COURSE)
    for (const u of l.units)
      for (const [text, romaji] of Object.entries(u.readings))
        if (HAN.test(text) && !/\d/.test(text)) out[text] ??= romaji;
  return Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
}
