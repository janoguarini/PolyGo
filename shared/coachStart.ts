/**
 * Empezar una sesión del Coach en el servidor (Edge Function coach-patterns, action 'start').
 *
 * El servidor arma la sesión, la cuenta y recién después la entrega; así sabe cuántos ejercicios tiene
 * antes de gastar una de las gratis, y los errores de Ranked nunca salen antes de contarla:
 *
 * - 8 ejercicios o más (COACH.chargeMin): Plus o una gratis. Lo decide coach_start_session en la misma
 *   transacción en que guarda el contenido.
 * - menos de 8: corta y gratis. Sin Plus, sólo con errores que la persona ya podía ver (`visible`), para
 *   que no sirva para leer los bloqueados.
 * - diagnóstico exprés: no gasta. Sus respuestas vuelven en otro 'start' con el mismo id.
 * - reintentar (mismo id, o una gratis sin terminar) devuelve la misma sesión sin gastar otra.
 *
 * Lógica pura salvo `db`, que ejecuta las funciones SQL: la Edge Function pasa supabase-js y los tests,
 * una base local.
 */
import {
  buildDiagnostic,
  diagnosticLevel,
  diagnosticPatterns,
  type DiagnosticAnswer,
  type DiagnosticPlan,
} from './coachDiagnostic';
import {
  CLASSIFIER_VERSION,
  classifyError,
  parseAnswer,
  parseTags,
  PATTERN_COURSES,
  type CoachPattern,
  type ErrorTag,
} from './coachPatterns';
import {
  buildCoachSession,
  COACH_PATTERN_SESSION,
  coachItemKey,
  isBankExercise,
  rankedExercises,
  type CoachSessionPlan,
  type RankedMistake,
} from './coachSession';
import { coachText } from './coachText';
import { courseKey, type CoachCourse } from './coachKits';
import { topicKeyOf } from './errorPatterns';
import { COACH } from './plus';

/** Datos de un tema para mostrarlo después en cualquier idioma (nunca el texto ya traducido). */
export type TopicData =
  | {
      pattern: string;
      pair: readonly [string, string] | null;
      /** `said`: la frase entera que puso, si salió de las 6 preguntas. */
      example: { given: string; expected: string; said?: string } | null;
    }
  | { battle_id: string; opponent: string | null };

/**
 * De dónde salió un ejercicio: un error suyo de una lección (o un repaso), uno de Ranked, o una frase del
 * Coach para practicar el mismo tema (su banco o lo que encontró el diagnóstico).
 */
export type ItemOrigin = 'lesson' | 'ranked' | 'coach';

export type CoachStartKind = 'patterns' | 'ranked';

/** Lo que se guarda y se entrega: la sesión y el tema de cada ejercicio. */
export interface CoachStartPayload extends CoachSessionPlan {
  phase: 'session' | 'clean';
  course: CoachCourse;
  /** Ejercicio → clave del tema, y los datos de cada tema (coach_topic_results). */
  topicOf: Record<string, string>;
  topics: Record<string, TopicData>;
  /** Ejercicio → clave estable del ítem y de dónde salió (coach_item_results). */
  items: Record<string, { key: string; origin: ItemOrigin }>;
  /** Entrenamiento de Ranked: los errores que se practican (para el resultado) y cuántas veces los falló. */
  mistakes: (RankedMistake & { times: number })[];
}

export type CoachStartResponse =
  | (CoachStartPayload & { session_id: string; free: boolean; reused: boolean })
  /** Primero las 6 preguntas: la app las responde y vuelve a llamar con `diagnostic`. */
  | { phase: 'diagnostic'; session_id: string; plan: DiagnosticPlan; base: CoachPattern[] }
  /** Ranked: no queda nada por entrenar, o lo que queda está bloqueado sin Plus. */
  | { phase: 'empty' | 'locked' };

/** Clave del tema propio de una partida: «Lo que fallaste contra Lucía». */
export const battleTopicKey = (battleId: string) => `ranked:${battleId}`;

export interface PendingRankedRow {
  id: number;
  kind: RankedMistake['kind'];
  prompt: string;
  expected: string;
  given: string | null;
  /** Swipe, audio y parejas: la única palabra del curso con la traducción que eligió. */
  given_word: string | null;
}

export interface RankedCandidate extends RankedMistake {
  battle_id: string;
  item_id: string;
  created_at: string;
  times: number;
  visible: boolean;
  tags: unknown;
}

/**
 * Las etiquetas de tema de un error de Ranked, con el mismo clasificador que las lecciones. Vacío = no se
 * puede unir a un tema con seguridad: queda como tema propio de esa partida.
 */
export function classifyRanked(row: PendingRankedRow, course: CoachCourse): ErrorTag[] {
  if (!PATTERN_COURSES.includes(courseKey(course)) || !row.given) return [];
  const common = { target: course.target, source: course.source, accepted: [] };
  if (row.kind === 'sentence') {
    return classifyError({
      ...common,
      type: 'order_words',
      stimulus: row.prompt,
      expected: row.expected,
      response: { kind: 'tokens', value: row.given.split(/\s+/).filter(Boolean) },
    }).tags;
  }
  // Las palabras en el idioma que aprende: la que puso y la que iba.
  const [given, expected] =
    row.kind === 'picture' ? [row.given, row.expected] : [row.given_word, row.prompt];
  if (!given || given.trim().toLowerCase() === expected.trim().toLowerCase()) return [];
  return classifyError({
    ...common,
    type: 'image_choice',
    stimulus: null,
    expected,
    response: { kind: 'option', value: given },
  }).tags;
}

/** El tema y el ítem de cada ejercicio. `own`: temas que salen de sus errores guardados. */
function topicsOf(
  plan: CoachSessionPlan,
  ranked: readonly RankedCandidate[],
  own: ReadonlySet<string>,
) {
  const topicOf: Record<string, string> = {};
  const topics: Record<string, TopicData> = {};
  const items: CoachStartPayload['items'] = {};
  const byId = new Map(ranked.map((m) => [m.id, m]));
  for (const exercise of plan.exercises) {
    const { id } = exercise;
    const mistake = plan.rankedOf[id] === undefined ? undefined : byId.get(plan.rankedOf[id]);
    if (mistake) {
      const tag = parseTags(mistake.tags)[0];
      const key = tag ? topicKeyOf(tag) : battleTopicKey(mistake.battle_id);
      topicOf[id] = key;
      items[id] = { key: `${mistake.kind}:${mistake.item_id}`, origin: 'ranked' };
      topics[key] ??= tag
        ? {
            pattern: tag.pattern,
            pair: tag.pair ?? null,
            example: { given: tag.given, expected: tag.expected },
          }
        : { battle_id: mistake.battle_id, opponent: mistake.opponent };
      continue;
    }
    const pattern = plan.patterns.find((p) => p.key === plan.patternOf[id]);
    if (!pattern) continue;
    const example = pattern.examples[0];
    topicOf[id] = pattern.key;
    items[id] = {
      key: coachItemKey(exercise),
      origin: own.has(pattern.key) && !isBankExercise(exercise) ? 'lesson' : 'coach',
    };
    topics[pattern.key] ??= {
      pattern: pattern.pattern,
      pair: pattern.pair,
      example: example ? { given: example.given, expected: example.expected } : null,
    };
  }
  return { topicOf, topics, items };
}

const mistakeOf = ({ id, kind, prompt, expected, given, opponent, times }: RankedCandidate) => ({
  id,
  kind,
  prompt,
  expected,
  given,
  opponent,
  times,
});

/** El entrenamiento de Ranked con el mismo formato que una sesión por patrones. */
function rankedPlan(
  rows: readonly RankedMistake[],
  seed: string,
  course: CoachCourse,
  fill: Fill,
): CoachSessionPlan {
  const text = coachText(course.source);
  const built = rankedExercises(
    rows,
    seed,
    text,
    COACH_PATTERN_SESSION,
    fill,
    false,
    course.target,
  );
  return {
    patterns: [],
    exercises: built.map((b, i) => ({ ...b.exercise, position: i + 1 })),
    patternOf: {},
    badges: Object.fromEntries(
      built.map((b) => [b.exercise.id, { label: b.badge, kind: 'ranked' as const }]),
    ),
    rankedOf: Object.fromEntries(built.map((b) => [b.exercise.id, b.mistakeId])),
    rankedTitle: text.rankedTitle,
  };
}

type Fill = readonly { text: string; translation: string }[];

/** Error que la app reconoce por su código (`{error: código}`). */
export class CoachStartError extends Error {
  constructor(
    readonly code: string,
    readonly status: number,
  ) {
    super(code);
  }
}

/** Ejecuta una función SQL como service_role. Lanza el mensaje de la base si falla. */
export type CoachDb = (fn: string, args: Record<string, unknown>) => Promise<unknown>;

const RANKED_PENDING_LIMIT = 100;
const MAX_DIAGNOSTIC = 10;

export function parseDiagnostic(raw: unknown): DiagnosticAnswer[] | null {
  if (raw === undefined || raw === null) return null;
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > MAX_DIAGNOSTIC) {
    throw new CoachStartError('invalid_request', 400);
  }
  return raw.map((a: Record<string, unknown> | null) => {
    const response = parseAnswer(a?.response);
    if (typeof a?.exerciseId !== 'string' || typeof a.correct !== 'boolean' || !response) {
      throw new CoachStartError('invalid_request', 400);
    }
    return { exerciseId: a.exerciseId, correct: a.correct, response };
  });
}

interface StartContext {
  target_language: string;
  source_language: string;
  plus: boolean;
  trial_remaining: number;
  open: { session_id: string; free: boolean; payload: CoachStartPayload } | null;
}

export async function startCoachSession(
  db: CoachDb,
  userId: string,
  request: { sessionId: string; kind: CoachStartKind; level: string | null; diagnostic?: unknown },
  /** Los patrones del curso activo (lo mismo que recibe el Coach). */
  loadPatterns: () => Promise<{ supported: boolean; patterns: CoachPattern[] }>,
): Promise<CoachStartResponse> {
  const { sessionId, kind } = request;
  const answers = kind === 'patterns' ? parseDiagnostic(request.diagnostic) : null;
  const ctx = (await db('coach_start_context', {
    p_user: userId,
    p_session_id: sessionId,
    p_kind: kind,
  })) as StartContext;
  if (ctx.open) {
    const { session_id, free, payload } = ctx.open;
    return { ...payload, session_id, free, reused: true };
  }
  const course: CoachCourse = { target: ctx.target_language, source: ctx.source_language };
  const exhausted = !ctx.plus && ctx.trial_remaining === 0;

  let patterns: CoachPattern[] = [];
  if (kind === 'patterns') {
    const loaded = await loadPatterns();
    if (!loaded.supported) throw new CoachStartError('course_unsupported', 409);
    patterns = loaded.patterns.slice(0, 3);
  }
  const own = new Set(patterns.map((p) => p.key));
  const { rows, fill } = await rankedOf(db, userId, course);
  if (kind === 'ranked') {
    // Los más repetidos y recientes primero (como ranked_training_mistakes).
    rows.sort(
      (a, b) => b.times - a.times || b.created_at.localeCompare(a.created_at) || a.id - b.id,
    );
  }

  const diagnostic =
    kind === 'patterns' ? buildDiagnostic(course, diagnosticLevel(request.level), sessionId) : null;
  if (diagnostic && answers) {
    // Primero lo que ya traía (sus errores reales), después lo que encontró el diagnóstico.
    const base = patterns;
    const found = diagnosticPatterns(diagnostic, answers);
    patterns = [...base, ...found.filter((f) => !base.some((b) => b.key === f.key))].slice(0, 3);
  }

  const build = (ranked: readonly RankedCandidate[]): CoachStartPayload => {
    // Un mismo ítem fallado varias veces se practica una. Hasta 12: los demás, en la próxima.
    const seen = new Set<string>();
    const mistakes = ranked
      .filter((m) => {
        const key = `${m.kind}:${m.item_id}`;
        return !seen.has(key) && seen.add(key);
      })
      .slice(0, COACH_PATTERN_SESSION)
      .map(mistakeOf);
    const plan =
      kind === 'ranked'
        ? rankedPlan(mistakes, sessionId, course, fill)
        : buildCoachSession(patterns, sessionId, {
            course,
            ranked: mistakes,
            fill,
            exclude: answers && diagnostic ? diagnostic.sentences : [],
          });
    const used = new Set(Object.values(plan.rankedOf));
    return {
      ...plan,
      ...topicsOf(plan, ranked, own),
      phase: 'session',
      course,
      mistakes: kind === 'ranked' ? mistakes.filter((m) => used.has(m.id)) : [],
    };
  };

  let payload = build(rows);
  const charged = payload.exercises.length >= COACH.chargeMin;
  if (kind === 'patterns' && !answers && (!charged || patterns.length === 0)) {
    // Con pocos errores, primero las 6 preguntas. Sin gratis ni Plus no: terminarían en la oferta.
    if (!exhausted && diagnostic) {
      return { phase: 'diagnostic', session_id: sessionId, plan: diagnostic, base: patterns };
    }
  }
  if (!charged && !ctx.plus) payload = build(rows.filter((r) => r.visible));
  if (payload.exercises.length === 0) {
    if (kind === 'ranked') return { phase: rows.length > 0 && !ctx.plus ? 'locked' : 'empty' };
    if (exhausted && !answers) throw new CoachStartError('coach_trial_exhausted', 403);
    // Diagnóstico sin errores: se registra (suma a la racha) y no gasta nada.
    payload = { ...payload, phase: 'clean' };
  }

  const started = (await db('coach_start_session', {
    p_user: userId,
    p_session_id: sessionId,
    p_kind: kind,
    p_lang: course.target,
    p_source: course.source,
    p_diagnostic: answers?.length ?? 0,
    p_payload: payload,
  })) as { session_id: string; free: boolean; reused: boolean; payload: CoachStartPayload };
  return {
    ...started.payload,
    session_id: started.session_id,
    free: started.free,
    reused: started.reused,
  };
}

/** Une a un tema los errores de Ranked nuevos. Si algo falla, la sesión sigue sin ellos. */
export async function classifyPendingRanked(db: CoachDb, userId: string, course: CoachCourse) {
  const where = { p_user: userId, p_source: course.source };
  try {
    const pending = (await db('coach_pending_ranked', {
      ...where,
      p_lang: course.target,
      p_version: CLASSIFIER_VERSION,
      p_limit: RANKED_PENDING_LIMIT,
    })) as PendingRankedRow[];
    if (pending.length > 0) {
      await db('coach_save_ranked_topics', {
        ...where,
        p_version: CLASSIFIER_VERSION,
        // Con la clave del tema: la base la necesita para agrupar (coach_save_items).
        p_rows: pending.map((r) => ({
          id: r.id,
          tags: classifyRanked(r, course).map((t) => ({ ...t, key: topicKeyOf(t) })),
        })),
      });
    }
  } catch (e) {
    console.error('coach-patterns: temas de Ranked:', e instanceof Error ? e.message : e);
  }
}

/** Los errores de Ranked pendientes, clasificados. */
async function rankedOf(db: CoachDb, userId: string, course: CoachCourse) {
  await classifyPendingRanked(db, userId, course);
  const found = (await db('coach_ranked_candidates', {
    p_user: userId,
    p_source: course.source,
    p_lang: course.target,
  })) as {
    rows: RankedCandidate[];
    fill: Fill;
  };
  return found;
}
