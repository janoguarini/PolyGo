/**
 * Punto de entrada del detector de patrones del Coach: el clasificador, los paquetes de reglas y los
 * kits de cada curso (se registran al importarse) y el catálogo de textos. Importar siempre desde
 * acá, así nunca se clasifica un error sin las reglas de su curso ni se muestra sin sus textos.
 *
 * También lo que usa la Edge Function coach-patterns (fase 2): pasar las filas de la base a errores
 * clasificables (`errorInputFromRow`), las clasificaciones a filas para guardar (`classificationRow`)
 * y lo guardado a la respuesta del Coach (`buildCoachPatterns`).
 */
import './errorPatternsEnEs';
import './errorPatternsItEs';
import './errorPatternsFrEs';
import './errorPatternsEsEn';
import './errorPatternsPtEs';
import './errorPatternsZhEs';
import './errorPatternsEnIt';
import './errorPatternsEnFr';
import './errorPatternsEnPt';
import './coachKitEnEs';
import './coachKitItEs';
import './coachKitFrEs';
import './coachKitEsEn';
import './coachKitPtEs';
import './coachKitZhEs';
import './coachKitEnIt';
import './coachKitEnFr';
import './coachKitEnPt';

import { kitCourses } from './coachKits';
import { describePattern } from './errorPatternCatalog';
import {
  classifyError,
  hasRulePack,
  summarizePatterns,
  type Classification,
  type ErrorInput,
  type ErrorTag,
  type IgnoreReason,
  type PatternSummary,
} from './errorPatterns';
import { EXERCISE_TYPES, type ExerciseType, type UserAnswer } from './exercises';

export {
  classifyError,
  summarizePatterns,
  type Classification,
  type ErrorInput,
  type ErrorTag,
  type IgnoreReason,
  type PatternSummary,
} from './errorPatterns';
export { describePattern, timesLabel, type PatternCopy } from './errorPatternCatalog';
export { coachKit, courseKey, type CoachCourse } from './coachKits';
export { coachText } from './coachText';

/**
 * Versión del clasificador. Subirla cuando cambien las reglas: coach_pending_errors devuelve otra vez
 * lo clasificado con otra versión y se reclasifica solo.
 */
export const CLASSIFIER_VERSION = 'patterns.1.6.0';

/** Una fila de coach_pending_errors. */
export interface PendingErrorRow {
  attempt_id: number | string;
  item_id: string;
  graded_at: string;
  response: unknown;
  payload: unknown;
  answer: string;
  accepted_answers: string[] | null;
  target_language: string;
  source_language: string;
}

/** Una fila de coach_recent_classifications (rows). */
export interface ClassifiedRow {
  attempt_id: number | string;
  ignored: string | null;
  tags: unknown;
  given_text: string;
  expected_text: string;
  /**
   * Lo que vio en ese ejercicio (coach_recent_classifications lo trae de la versión presentada, desde
   * 20270218120000): tipo, pregunta o frase, y las respuestas válidas. Sin esto no hay contexto y no
   * se arma «Corrige tu error».
   */
  exercise_type?: string | null;
  stimulus?: string | null;
  accepted?: unknown;
}

const isType = (t: unknown): t is ExerciseType =>
  typeof t === 'string' && (EXERCISE_TYPES as readonly string[]).includes(t);

export function parseAnswer(raw: unknown): UserAnswer | null {
  if (!raw || typeof raw !== 'object') return null;
  const { kind, value } = raw as { kind?: unknown; value?: unknown };
  if ((kind === 'text' || kind === 'option') && typeof value === 'string') return { kind, value };
  if (kind === 'tokens' && Array.isArray(value) && value.every((v) => typeof v === 'string')) {
    return { kind, value: value as string[] };
  }
  if (
    kind === 'pairs' &&
    Array.isArray(value) &&
    value.every(
      (p) =>
        p &&
        typeof (p as { left?: unknown }).left === 'string' &&
        typeof (p as { right?: unknown }).right === 'string',
    )
  ) {
    return { kind, value: value as { left: string; right: string }[] };
  }
  return null;
}

/** Lo que vio la persona según el tipo (la frase con ___, el texto a traducir, la palabra…). */
function stimulusOf(p: Record<string, unknown>): string | null {
  for (const key of [
    'sentence',
    'source',
    'word',
    'masked',
    'question',
    'audioText',
    'translation',
  ]) {
    if (typeof p[key] === 'string') return p[key] as string;
  }
  return null;
}

/** Fila de la base → error clasificable. null si la fila no se puede leer (se guarda como ignorada). */
export function errorInputFromRow(row: PendingErrorRow): ErrorInput | null {
  const payload = (row.payload ?? {}) as Record<string, unknown>;
  const type = payload.type;
  const response = parseAnswer(row.response);
  if (!isType(type) || !response) return null;
  const options = Array.isArray(payload.options)
    ? (payload.options as unknown[]).filter((o): o is string => typeof o === 'string')
    : undefined;
  const pairs = Array.isArray(payload.pairs)
    ? (payload.pairs as { left?: unknown; right?: unknown }[])
        .filter((p) => typeof p?.left === 'string' && typeof p?.right === 'string')
        .map((p) => ({ left: p.left as string, right: p.right as string }))
    : undefined;
  return {
    target: row.target_language,
    source: row.source_language,
    type,
    stimulus: stimulusOf(payload),
    expected: row.answer ?? '',
    accepted: row.accepted_answers ?? [],
    options,
    pairs,
    response,
  };
}

/** Clasifica una fila pendiente y la deja lista para coach_save_classifications. */
export function classificationRow(row: PendingErrorRow) {
  const input = errorInputFromRow(row);
  const c: Classification = input
    ? classifyError(input)
    : { tags: [], ignored: 'not_an_answer', givenText: '', expectedText: '' };
  return {
    attempt_id: row.attempt_id,
    target_language: row.target_language,
    source_language: row.source_language,
    ignored: c.ignored ?? null,
    tags: c.tags,
    given_text: c.givenText.slice(0, 600),
    expected_text: c.expectedText.slice(0, 600),
    classifier_version: CLASSIFIER_VERSION,
  };
}

const IGNORE_REASONS = new Set(['not_an_answer', 'off_target', 'possibly_valid']);

export function parseTags(raw: unknown): ErrorTag[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (t): t is ErrorTag =>
      t &&
      typeof t.pattern === 'string' &&
      typeof t.given === 'string' &&
      typeof t.expected === 'string' &&
      (t.confidence === 'high' || t.confidence === 'medium'),
  );
}

/** Fila guardada → clasificación (para el resumen). */
export function classificationFromRow(row: ClassifiedRow): Classification {
  return {
    tags: parseTags(row.tags),
    ignored:
      row.ignored && IGNORE_REASONS.has(row.ignored) ? (row.ignored as IgnoreReason) : undefined,
    givenText: row.given_text ?? '',
    expectedText: row.expected_text ?? '',
    ...(typeof row.exercise_type === 'string'
      ? {
          context: {
            exerciseType: row.exercise_type,
            stimulus: typeof row.stimulus === 'string' ? row.stimulus : null,
            accepted: Array.isArray(row.accepted)
              ? row.accepted.filter((a): a is string => typeof a === 'string')
              : [],
          },
        }
      : {}),
  };
}

/** Un patrón tal como lo recibe la app. */
export interface CoachPattern {
  key: string;
  pattern: string;
  count: number;
  title: string;
  explain: string;
  pair: readonly [string, string] | null;
  examples: PatternSummary['examples'];
}

/**
 * Cursos («aprende<habla») cuyos patrones se muestran: los que tienen reglas propias Y kit (textos,
 * banco, diagnóstico). Los demás se clasifican y se guardan igual (con las reglas genéricas), así
 * tienen historial cuando se sumen; pero sin reglas propias salen patrones engañosos («confundes y
 * con e» cuando en realidad se coló el español), y no se muestran.
 */
export const PATTERN_COURSES: readonly string[] = kitCourses().filter(hasRulePack);

export interface CoachPatternsResponse {
  target_language: string;
  source_language: string;
  /** false: el curso todavía no tiene textos del Coach (no se muestran patrones). */
  supported: boolean;
  /** Errores del curso tenidos en cuenta (clasificados), y cuántos dieron un patrón. */
  errors: number;
  withPattern: number;
  patterns: CoachPattern[];
  classifier_version: string;
}

/** Lo clasificado del curso → los patrones principales, con sus textos. */
export function buildCoachPatterns(
  recent: { target_language: string; source_language: string; rows: readonly ClassifiedRow[] },
  limit = 5,
): CoachPatternsResponse {
  const classifications = recent.rows.map(classificationFromRow);
  const course = { target: recent.target_language, source: recent.source_language };
  const supported = PATTERN_COURSES.includes(`${course.target}<${course.source}`);
  const patterns = (supported ? summarizePatterns(classifications) : [])
    .slice(0, limit)
    .map((s) => {
      const copy = describePattern(s, course);
      return {
        key: s.key,
        pattern: s.pattern,
        count: s.count,
        title: copy.title,
        explain: copy.explain,
        pair: s.pair ?? null,
        examples: s.examples,
      };
    });
  return {
    target_language: recent.target_language,
    source_language: recent.source_language,
    supported,
    errors: classifications.length,
    withPattern: classifications.filter((c) => !c.ignored && c.tags.length > 0).length,
    patterns,
    classifier_version: CLASSIFIER_VERSION,
  };
}
