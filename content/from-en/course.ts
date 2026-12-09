import { createHash } from 'node:crypto';

import type { WritingTaskDef } from '../../shared/writing';
import { supportId } from '../en-src/strings';
import { mapWritingSupport } from '../en-src/writing';
import type { PathUnit } from '../index';
import { withAuthoredCopies } from '../ja-course';
import { shortLessons, unitPath } from '../path';
import type { ExerciseDef, UnitDef, WordDef } from '../types';
import { localizeFromEn, readFromEnTranslation } from './localize';
import { courseSpec, type CourseKey } from './namespaces';
import { targetSource } from './sources';

/**
 * Curso «desde inglés» (docs/FROM_EN.md) como PathUnit, listo para el SQL (scripts/build-from-en-sql.ts).
 *
 * - `language` de cada PathUnit = el espacio de ids del curso (fre, ite…): unidades fre-a1-u01,
 *   lecciones fre-a1-u01-l01, palabras fre-bonjour, ítems fre.ex.… y fre.gen.…, estímulos fre.stim.….
 *   La carga lo convierte en el language_code del destino y la base asigna el curso por el prefijo.
 * - Ítems escritos: id determinista sacado del id del curso desde español, sin registro aparte.
 * - Camino: el de siempre (content/path.ts) con consignas en inglés; B1 ya en lecciones cortas
 *   (2 partes, como el B1 publicado desde 2026-12-05: scripts/build-short-lessons-sql.ts).
 */

const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyz';

/** 14 caracteres [0-9a-z] estables para un ítem. */
function itemSuffix(seed: string): string {
  const bytes = createHash('sha256').update(seed, 'utf8').digest();
  return Array.from(bytes.subarray(0, 14), (b) => ALPHABET[b % ALPHABET.length]).join('');
}

const copyKey = (e: ExerciseDef) => JSON.stringify([e.type, e.payload, e.answer]);

/** Como withAuthoredCopies (content/ja-course.ts) sin el romaji. */
function sameAsAuthored(unit: UnitDef, lessons: PathUnit['lessons']): PathUnit['lessons'] {
  const authored = new Map(
    unit.lessons.flatMap((l) => l.exercises).map((e) => [copyKey(e), e] as const),
  );
  return lessons.map((l) =>
    l.kind === 'lesson'
      ? l
      : { ...l, exercises: l.exercises.map((e) => authored.get(copyKey(e)) ?? e) },
  );
}

/** Partes por lección escrita (como SHORT_LESSON_PARTS de scripts/build-short-lessons-sql.ts). */
const SHORT_PARTS: Partial<Record<string, number>> = { B1: 2, B2: 3 };

export function fromEnCourse(key: CourseKey) {
  const spec = courseSpec(key);
  const ns = spec.namespace;
  /** fr-bonjour → fre-bonjour; es.stim.x → esf.stim.x. Sólo ids, nunca texto. */
  const rename = (id: string) => id.replace(new RegExp(`^${spec.target}(?=[.-])`), ns);

  const exercise = (e: ExerciseDef, location: string): ExerciseDef => ({
    ...e,
    id: `${ns}.ex.${itemSuffix(`${ns}:${e.id ?? location}`)}`,
    payload:
      e.payload.type === 'context_choice'
        ? { ...e.payload, stimulus: { ...e.payload.stimulus, id: rename(e.payload.stimulus.id) } }
        : e.payload,
    words: e.words.map(rename),
    ...(e.concepts ? { concepts: e.concepts.map(rename) } : {}),
    // Las personas ficticias del catálogo son del curso desde español: el ítem queda sin persona,
    // como en los cursos de inglés localizados (content/en-src/course.ts).
    personalData: undefined,
  });

  const renameUnit = (key: string, u: UnitDef): UnitDef => ({
    ...u,
    words: u.words.map((w: WordDef) => ({ ...w, id: rename(w.id) })),
    lessons: u.lessons.map((l, i) => ({
      ...l,
      exercises: l.exercises.map((e, j) => exercise(e, `${key}-l${i + 1}-e${j + 1}`)),
    })),
  });

  const { units, problems, missing } = localizeFromEn(key);
  const renamed = units.map((u) => ({
    level: u.level,
    unit: renameUnit(`${ns}-${u.source}`, u.unit),
  }));
  // Como el curso desde español: A1/A2 descartan traducciones ambiguas con las palabras de A1–A2;
  // B1, con todo el curso.
  const known = (level: string) =>
    renamed.filter((u) => level === 'B1' || u.level !== 'B1').flatMap((u) => u.unit.words);
  // Un conjunto de parejas generado es un solo ítem (catalog.ts, generatedSetItemId): si el inglés hace
  // que dos repasos elijan las mismas palabras en otro orden, se repite el orden de la primera vez.
  const pairSets = new Map<string, ExerciseDef>();
  const samePairs = (e: ExerciseDef): ExerciseDef => {
    if (e.type !== 'match_pairs' || e.id !== undefined) return e;
    const key = [...e.words].sort().join('+');
    const first = pairSets.get(key);
    if (!first) {
      pairSets.set(key, e);
      return e;
    }
    return { ...e, payload: first.payload, words: first.words };
  };
  const path: PathUnit[] = renamed.map(({ level, unit }) => {
    const generated = unitPath(
      unit,
      known(level),
      `${ns}-${level.toLowerCase()}-u${String(unit.position).padStart(2, '0')}`,
      ns,
      { unitWordsOnly: true },
    );
    // Japonés: un repaso igual a un ejercicio escrito usa el escrito, y los generados suman el romaji
    // (content/ja-course.ts), como el curso desde español.
    // Los demás: un repaso generado igual a un escrito (mismo tipo, payload y respuesta) usa el escrito
    // con sus respuestas aceptadas; si no, el ítem tendría dos contenidos (content/versions.ts §5).
    // Pasa en zh-fr: «Chine» → Zhōngguó escrito (acepta «Zhōng guó») y generado de la palabra.
    const lessons = (
      spec.target === 'ja' ? withAuthoredCopies(unit, generated) : sameAsAuthored(unit, generated)
    ).map((l) => ({
      ...l,
      exercises: l.exercises.map(samePairs),
    }));
    const parts = SHORT_PARTS[level];
    return { language: ns, level, unit, lessons: parts ? shortLessons(lessons, parts) : lessons };
  });
  return { key, target: spec.target, namespace: ns, code: spec.code, path, problems, missing };
}

export type FromEnCourse = ReturnType<typeof fromEnCourse>;

/**
 * Tareas de escritura del curso: las del curso desde español con la capa de apoyo traducida, la
 * lección del curso (fr-a1-u02-l05 → fre-a1-u02-l05) y el id en su espacio (fr.a1.wt.x → fre.a1.wt.x).
 */
export function fromEnWritingTasks(key: CourseKey): WritingTaskDef[] {
  const { target, namespace: ns } = courseSpec(key);
  const rename = (id: string) => id.replace(new RegExp(`^${target}(?=[.-])`), ns);
  const { units, writing } = targetSource(key);
  const all: Record<string, string> = {};
  for (const u of units) Object.assign(all, readFromEnTranslation(key, u.source)?.strings ?? {});
  const lookup = (text: string) => {
    const v = all[supportId(text)];
    if (v === undefined) throw new Error(`${target}: falta la traducción de «${text}»`);
    return v;
  };
  return writing.map(({ task }) => ({
    ...mapWritingSupport(task, lookup),
    id: rename(task.id),
    lesson: task.lesson && rename(task.lesson),
  }));
}
