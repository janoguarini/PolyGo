/**
 * El plan de 7 días del Coach: reglas fijas, sin IA. Lógica pura; la base guarda (20270421120000) y
 * coachPlanService.ts une las dos partes.
 *
 *   1 el tema que más falla · 2 el segundo · 3 ¿se quedó el del día 1? · 4 un tercero
 *   5 ¿se quedó el del día 2? · 6 lo que falle esta semana · 7 antes y ahora
 *
 * Avanza por día hecho, nunca por calendario. Nunca inventa un error: un día sin tema queda sin tema
 * hasta que haya uno real.
 */
import type { CoachPattern } from './coachPatterns';
import { parseAnswer, parseTags } from './coachPatterns';
import type { DiagnosticPlan } from './coachDiagnostic';
import { coachKit, type CoachCourse } from './coachKits';
import {
  COACH_MIN_PATTERN_SESSION,
  coachItemKey,
  isBankExercise,
  isFixExercise,
  norm,
  patternExercises,
  rankedExercises,
  shuffled,
  type RankedMistake,
} from './coachSession';
import type { CoachStartPayload, ItemOrigin, TopicData } from './coachStart';
import { pairDrills, type PairPhrases } from './coachPairs';
import { extraRoundWords, roundWords } from './coachRound';
import { coachText } from './coachText';
import { checkAnswer } from './answers';
import { describePattern } from './errorPatternCatalog';
import { PATTERN_WEIGHT, topicKeyOf, type PatternSummary } from './errorPatterns';
import { EXERCISE_TYPES, type Exercise, type ExercisePayload } from './exercises';
import { soundsAlike } from './homophones';
import type { RushWord } from './wordRush';

/** 0 = Por entrenar · 1 = Te salió · 2 = Superado. */
export type CoachState = 0 | 1 | 2;
export type PlanDayKind = 'topic' | 'check' | 'mistakes' | 'before_after';
export type PatternTopic = Extract<TopicData, { pattern: string }>;

export const PLAN_DAYS = 7;
/** Ejercicios de un día: se completa hasta acá (nunca menos de 8 si hay con qué). */
export const PLAN_SESSION = 10;
/** Los días de comprobar y el día que comprueban: tienen que ser de otra fecha. */
export const CHECK_OF: Readonly<Record<number, number>> = { 3: 1, 5: 2, 7: 6 };
/** Días del plan por fecha: el de hoy y, si quiere, uno adelantado. */
export const daysPerDate = (plus: boolean) => (plus ? 2 : 1);

export interface PlanReason {
  times: number;
  lessons: number;
  ranked: number;
  opponent: string | null;
}

export interface PlanDay {
  day: number;
  kind: PlanDayKind;
  topic_key: string | null;
  topic: PatternTopic | null;
  reason: PlanReason | null;
  charged: boolean;
  done_on: string | null;
  correct: number | null;
  total: number | null;
}

export interface CoachCounts {
  to_train: number;
  got_it: number;
  mastered: number;
  from_ranked: number;
  from_lessons: number;
}

/** Un error guardado (coach_plan_context → items). */
export interface PlanItem {
  key: string;
  unit: string;
  state: CoachState;
  origin: ItemOrigin | 'word';
  practiced: boolean;
  last_ok_on: string | null;
  /** Día local del último fallo (lo calcula el servidor). */
  last_fail_on: string | null;
  topic_key: string | null;
  topic: TopicData | null;
  exercise: Exercise | null;
  kind: string | null;
  prompt: string | null;
  given: string | null;
  expected: string | null;
  word_ids: string[];
  lesson_id: string | null;
  lesson_title: string | null;
  battle_id: string | null;
  opponent: string | null;
  failed_at: string | null;
  /** Sólo la falló practicando con el Coach. */
  by_coach?: boolean;
  fails: number;
  mistake_id: number | null;
  /** Una frase de Ranked: los otros órdenes que también valen. */
  accepted?: string[] | null;
  /** La arregló al terminar una Ranked. */
  fixed: boolean;
  /** Cuándo apareció por primera vez. */
  created_at?: string;
}

export interface PlanWord {
  id: string;
  text: string;
  translation: string;
  emoji: string | null;
  failed: boolean;
  state: CoachState;
  last_at: string | null;
}

export interface PlanContext {
  /** La última vez que vio sus errores presentados. */
  intro_last?: { at: string | null; on: string | null };
  target_language: string;
  source_language: string;
  plus: boolean;
  today: string;
  trial_limit: number;
  trial_remaining: number;
  counts: CoachCounts;
  /** Terminó al menos una lección de este curso. */
  started: boolean;
  done_today: number;
  plan: {
    id: string;
    week: number;
    summary: { errors?: number; lessons?: number; ranked?: number; topics?: number };
    intro_seen: boolean;
    completed: boolean;
    created_at: string;
    /** El mismo momento, como día de la persona. */
    created_on: string;
    /** Ya se le armó alguna sesión de esta semana. */
    started?: boolean;
    days: PlanDay[];
  } | null;
  topics: { key: string; state: CoachState; on: string | null }[];
}

export interface PlanMaterials extends PlanContext {
  items: PlanItem[];
  seen: string[];
  words: PlanWord[];
}

// ---------------------------------------------------------------------------------------------
// Errores de lecciones → coach_items
// ---------------------------------------------------------------------------------------------

/** Una fila de coach_unsynced_errors. */
export interface UnsyncedError {
  attempt_id: number;
  item_id: string;
  graded_at: string;
  ignored: string | null;
  tags: unknown;
  given_text: string;
  expected_text: string;
  response: unknown;
  payload: ExercisePayload;
  prompt: string;
  answer: string;
  accepted_answers: string[] | null;
  explanation: string | null;
  /** Lo que vale hoy en ese ejercicio: una respuesta que se aceptó después deja de ser un error. */
  current_answer: string | null;
  current_accepted: string[] | null;
  lesson_id: string | null;
  lesson_title: string | null;
  word_ids: string[];
}

/** Tipos que se pueden repetir solos. Parejas y comprensión no son UNA frase: las llevan sus palabras. */
const REPEATABLE = new Set<string>(
  EXERCISE_TYPES.filter((t) => t !== 'match_pairs' && t !== 'context_choice'),
);

/** Lo que el ejercicio practica, escrito en el idioma que se aprende. */
export function targetText(e: Exercise): string {
  const p = e.payload;
  if (p.type === 'translation_choice') return p.word;
  if (p.type === 'listen_choice') return p.audioText;
  if (p.type === 'fill_blank') return p.sentence.replace(/_{2,}/, e.answer);
  return e.answer;
}

/** Una palabra sola fallada en dos lugares es un solo error; una frase es la suya. */
export function unitOf(e: Exercise, wordIds: readonly string[]): string {
  const words = norm(targetText(e)).split(' ').filter(Boolean).length;
  return wordIds.length === 1 && words <= 2 && e.type !== 'fill_blank'
    ? `word:${wordIds[0]}`
    : coachItemKey(e);
}

const topicOfTag = (tag: ReturnType<typeof parseTags>[number]): PatternTopic => ({
  pattern: tag.pattern,
  pair: tag.pair ?? null,
  example: { given: tag.given, expected: tag.expected },
});

const unique = <T>(list: readonly T[]) => [...new Set(list)];

/** Los errores nuevos listos para coach_save_items, uno por frase. */
export function lessonItems(rows: readonly UnsyncedError[]) {
  const out = new Map<
    string,
    ReturnType<typeof common> & { failed_at: string | null; fails: number; excused: boolean }
  >();
  // Del más viejo al más nuevo: queda lo último que puso.
  for (const row of [...rows].sort((a, b) => a.attempt_id - b.attempt_id)) {
    const type = row.payload?.type;
    const response = parseAnswer(row.response);
    if (!response || !REPEATABLE.has(type)) continue;
    const accepted = unique([
      ...(row.accepted_answers ?? []),
      ...(row.current_answer ? [row.current_answer] : []),
      ...(row.current_accepted ?? []),
    ]).filter((a) => a && a !== row.answer);
    const exercise: Exercise = {
      id: '',
      lessonId: null,
      position: 0,
      type,
      skill: type === 'listen_choice' ? 'listening' : 'vocabulary',
      prompt: row.prompt,
      payload: row.payload,
      answer: row.answer,
      acceptedAnswers: accepted,
      explanation: row.explanation,
      difficulty: 2,
      recommendedSeconds: 25,
      wordIds: row.word_ids,
    };
    const valid = row.ignored === 'possibly_valid' || checkAnswer(exercise, response).correct;
    // Sin terminar u otra frase: no hay nada claro que mostrar. Sus palabras siguen en el repaso.
    if (!valid && row.ignored) continue;
    const key = coachItemKey(exercise);
    const before = out.get(key);
    if (valid) {
      if (!before) {
        out.set(key, {
          ...common(row, exercise, key),
          failed_at: null,
          fails: 0,
          excused: true,
        });
      }
      continue;
    }
    const tag = parseTags(row.tags)[0];
    out.set(key, {
      ...common(row, exercise, key),
      topic_key: tag ? topicKeyOf(tag) : null,
      topic: tag ? topicOfTag(tag) : null,
      failed_at: row.graded_at,
      fails: (before?.fails ?? 0) + 1,
      excused: false,
    });
  }
  return [...out.values()];
}

function common(row: UnsyncedError, exercise: Exercise, key: string) {
  const response = parseAnswer(row.response);
  const picked = response?.kind === 'option' ? response.value : row.given_text;
  return {
    item_key: key,
    unit_key: unitOf(exercise, row.word_ids),
    topic_key: null as string | null,
    topic: null as PatternTopic | null,
    exercise,
    kind: exercise.type,
    prompt:
      'word' in row.payload
        ? row.payload.word
        : 'audioText' in row.payload
          ? row.payload.audioText
          : row.prompt,
    given: (exercise.type === 'fill_blank' ? row.given_text : picked) || null,
    expected: row.expected_text || row.answer,
    word_ids: row.word_ids,
    lesson_id: row.lesson_id,
    lesson_title: row.lesson_title,
  };
}

// ---------------------------------------------------------------------------------------------
// Temas y semana
// ---------------------------------------------------------------------------------------------

export interface PlanTopic {
  key: string;
  topic: PatternTopic;
  reason: PlanReason;
  score: number;
  items: PlanItem[];
}

const isPattern = (t: TopicData | null): t is PatternTopic => Boolean(t && 'pattern' in t);

/** Sus temas, el que más falla primero. */
export function topicsOfItems(items: readonly PlanItem[]): PlanTopic[] {
  const groups = new Map<string, PlanTopic>();
  for (const item of items) {
    if (!item.topic_key || !isPattern(item.topic) || !item.failed_at) continue;
    // Lo que falló practicando el tema ya cuenta en cómo le va con él: no es un error más de lecciones.
    if (item.state === 2 || item.by_coach) continue;
    const times = Math.max(1, item.fails);
    const g = groups.get(item.topic_key) ?? {
      key: item.topic_key,
      topic: item.topic,
      reason: { times: 0, lessons: 0, ranked: 0, opponent: null },
      score: 0,
      items: [],
    };
    g.reason.times += times;
    if (item.origin === 'ranked') {
      g.reason.ranked += times;
      g.reason.opponent ??= item.opponent;
    } else g.reason.lessons += times;
    // Lo que todavía no le sale pesa el doble que lo que ya le salió una vez.
    g.score += (PATTERN_WEIGHT[item.topic.pattern] ?? 1.2) * times * (item.state === 0 ? 1 : 0.5);
    g.items.push(item);
    groups.set(item.topic_key, g);
  }
  return [...groups.values()].sort(
    (a, b) => b.score - a.score || b.reason.times - a.reason.times || a.key.localeCompare(b.key),
  );
}

type DraftDay = Pick<PlanDay, 'day' | 'kind' | 'topic_key' | 'topic' | 'reason'>;

const KINDS: readonly PlanDayKind[] = [
  'topic',
  'topic',
  'check',
  'topic',
  'check',
  'mistakes',
  'before_after',
];

const draft = (day: number, topic: PlanTopic | null): DraftDay => ({
  day,
  kind: KINDS[day - 1]!,
  topic_key: topic?.key ?? null,
  topic: topic?.topic ?? null,
  reason: topic?.reason ?? null,
});

/** Los temas en el orden de la semana: primero lo que practicó y todavía le cuesta; nunca lo superado. */
export function orderTopics(ctx: PlanMaterials): PlanTopic[] {
  const states = new Map(ctx.topics.map((t) => [t.key, t]));
  const last = new Set((ctx.plan?.days ?? []).map((d) => d.topic_key).filter(Boolean));
  const topics = topicsOfItems(ctx.items).filter((t) => states.get(t.key)?.state !== 2);
  const struggling = (t: PlanTopic) => last.has(t.key) && states.get(t.key)?.state === 0;
  return [...topics.filter(struggling), ...topics.filter((t) => !struggling(t))];
}

export function buildWeek(ctx: PlanMaterials): DraftDay[] {
  const [a = null, b = null, c = null] = orderTopics(ctx);
  return [
    draft(1, a),
    draft(2, b),
    draft(3, a),
    draft(4, c),
    draft(5, b),
    draft(6, null),
    draft(7, null),
  ];
}

/**
 * La semana con los errores nuevos. Lo hecho, hoy y mañana no cambian: sólo se completa un día que no
 * tenía tema, y el día 4 se vuelve a elegir mientras falte. null = nada cambió.
 */
export function refreshWeek(ctx: PlanMaterials): DraftDay[] | null {
  const plan = ctx.plan;
  if (!plan || plan.completed) return null;
  const next = plan.days.find((d) => !d.done_on)?.day ?? PLAN_DAYS + 1;
  const topics = orderTopics(ctx);
  const days: DraftDay[] = plan.days.map(({ day, kind, topic_key, topic, reason }) => ({
    day,
    kind,
    topic_key,
    topic,
    reason,
  }));
  const at = (n: number) => days[n - 1]!;
  const open = (n: number) => !plan.days[n - 1]!.done_on && !plan.days[n - 1]!.charged;
  for (const n of [1, 2, 4]) {
    const movable = n === 4 && next + 1 < 4;
    if (!open(n) || (at(n).topic_key && !movable)) continue;
    const taken = new Set(
      [1, 2, 4]
        .filter((m) => m !== n)
        .map((m) => at(m).topic_key)
        .filter(Boolean),
    );
    const topic = topics.find((t) => !taken.has(t.key)) ?? null;
    if (topic) days[n - 1] = draft(n, topic);
  }
  // Los de comprobar siguen al suyo.
  for (const [check, base] of [
    [3, 1],
    [5, 2],
  ] as const) {
    if (!open(check)) continue;
    const { topic_key, topic, reason } = at(base);
    days[check - 1] = { ...at(check), topic_key, topic, reason };
  }
  return days.some((d, i) => d.topic_key !== plan.days[i]!.topic_key) ? days : null;
}

export type TodayStatus =
  /** Puede empezar el día. */
  | 'ready'
  /** Hizo el de hoy. */
  | 'done'
  /** No le quedan gratis y no tiene Plus. */
  | 'locked';

export interface PlanToday {
  status: TodayStatus;
  /** El día que sigue (1–7); null = terminó la semana. */
  day: number | null;
  /** Hizo el de hoy y puede adelantar el que sigue. */
  canAdvance: boolean;
  /** Hizo el de hoy: con Plus podría seguir ahora mismo con el que viene. */
  plusToday?: boolean;
}

export function planToday(ctx: PlanContext): PlanToday {
  const days = ctx.plan?.days ?? [];
  const next = ctx.plan?.completed ? undefined : days.find((d) => !d.done_on);
  if (!next) return { status: 'done', day: null, canAdvance: false };
  const locked = !ctx.plus && !next.charged && ctx.trial_remaining <= 0;
  const base = CHECK_OF[next.day];
  const waits = base !== undefined && (days[base - 1]?.done_on ?? '') >= ctx.today;
  const allowed = (plus: boolean) => ctx.done_today < daysPerDate(plus) && !waits;
  if (ctx.done_today > 0 || !allowed(ctx.plus)) {
    return {
      status: 'done',
      day: next.day,
      canAdvance: allowed(ctx.plus) && !locked,
      plusToday: !ctx.plus && allowed(true),
    };
  }
  return { status: locked ? 'locked' : 'ready', day: next.day, canAdvance: false };
}

/** Días con candado: los que no entran en las gratis que le quedan. */
export function lockedDays(ctx: PlanContext): Set<number> {
  if (ctx.plus) return new Set();
  let left = ctx.trial_remaining;
  return new Set(
    (ctx.plan?.days ?? []).filter((d) => !d.done_on && !d.charged && left-- <= 0).map((d) => d.day),
  );
}

// ---------------------------------------------------------------------------------------------
// Textos de un tema
// ---------------------------------------------------------------------------------------------

const summaryOf = (key: string, topic: PatternTopic): PatternSummary => ({
  key,
  pattern: topic.pattern,
  count: 1,
  score: 1,
  examples: topic.example
    ? [{ ...topic.example, givenText: topic.example.given, expectedText: topic.example.expected }]
    : [],
  ...(topic.pair ? { pair: topic.pair } : {}),
});

/** Título y regla de un tema en el idioma de la persona. */
export const topicCopy = (key: string, topic: PatternTopic, course: CoachCourse) =>
  describePattern(summaryOf(key, topic), course);

function patternOf(key: string, topic: PatternTopic, course: CoachCourse): CoachPattern {
  const s = summaryOf(key, topic);
  const copy = topicCopy(key, topic, course);
  return {
    key,
    pattern: s.pattern,
    count: s.count,
    title: copy.title,
    explain: copy.explain,
    pair: topic.pair,
    examples: s.examples,
  };
}

// ---------------------------------------------------------------------------------------------
// La sesión de un día
// ---------------------------------------------------------------------------------------------

/** Lo que se sabe de cada ejercicio: para guardarlo y para decir de dónde salió. */
export interface SessionItem {
  key: string;
  origin: ItemOrigin | 'word';
  unit?: string;
  word_ids?: string[];
  prompt?: string | null;
  given?: string | null;
  expected?: string | null;
  lesson_id?: string | null;
  lesson_title?: string | null;
  battle_id?: string | null;
  opponent?: string | null;
  failed_at?: string | null;
  /** Sólo la falló practicando con el Coach. */
  by_coach?: boolean;
  /** La falló recién, en las 6 preguntas. */
  quiz?: boolean;
  fails?: number;
  /** Estado antes de esta sesión y el último día que le salió. */
  state?: CoachState | null;
  last_ok_on?: string | null;
  /** «La arreglaste ayer. ¿Todavía te sale?» */
  review?: boolean;
  /** «Corrige tu error»: la consigna ya muestra lo que puso. */
  fix?: boolean;
  /** Una palabra que el Coach le enseña hoy. Es un error suyo sólo si la falla. */
  new?: boolean;
}

const wasOk = (i: SessionItem, today: string) => Boolean(i.last_ok_on && i.last_ok_on < today);

/** Acertar esto hoy a la primera lo deja Superado: ya le había salido otro día. */
export const masters = (i: SessionItem | undefined, today: string) =>
  Boolean(i && i.state === 1 && wasOk(i, today));

/**
 * Los tres montones después de la sesión, con la misma regla que coach_units: vale el primer intento. Sólo
 * mueve lo que es un error suyo (o se vuelve uno). Al terminar mandan los números del servidor.
 */
export function countsAfter(
  counts: CoachCounts,
  items: Record<string, SessionItem>,
  firstTries: ReadonlyMap<string, boolean>,
  today: string,
): CoachCounts {
  const out = { ...counts };
  // Una palabra nueva tiene dos ejercicios: fallar los dos es un solo error.
  const missedNew = new Set<string>();
  const from = (i: SessionItem, n: number) => {
    out.to_train += n;
    if (i.origin === 'ranked') out.from_ranked += n;
    else out.from_lessons += n;
  };
  for (const [id, ok] of firstTries) {
    const item = items[id];
    if (!item) continue;
    if (item.new) {
      const unit = item.unit ?? item.key;
      if (!ok && !missedNew.has(unit)) from(item, 1);
      if (!ok) missedNew.add(unit);
    } else if (ok && item.state === 0) {
      from(item, -1);
      out.got_it += 1;
    } else if (ok && masters(item, today)) {
      out.got_it -= 1;
      out.mastered += 1;
    } else if (!ok && item.state !== 0) {
      if (item.state === 1) out.got_it -= 1;
      if (item.state === 2) out.mastered -= 1;
      from(item, 1);
    }
  }
  return out;
}

/** La sesión extra: tope de ejercicios, y de palabras nuevas (dos ejercicios cada una). */
export const EXTRA_MAX = 10;
export const EXTRA_NEW_WORDS = 5;

/** Una palabra que todavía no vio, con lo que hace falta para presentarla (columnas de words). */
export interface NewWord {
  id: string;
  text: string;
  translation_es: string;
  emoji: string | null;
  ipa: string | null;
  romanization: string | null;
  example_en: string | null;
  example_es: string | null;
}

/** coach_extra_context: sus errores sin lo que ya practicó hoy, esas unidades y las palabras que siguen. */
export interface ExtraMaterials extends PlanMaterials {
  practiced: string[];
  new_words: NewWord[];
}

export interface PlanPayload extends Omit<CoachStartPayload, 'items'> {
  items: Record<string, SessionItem>;
  plan: { id: string; week: number; day: number; kind: PlanDayKind; title: string | null };
  counts: CoachCounts;
  /** El tema del día (la clave que usa topicOf). */
  topicKey: string | null;
  /** Palabras que ya vio, para la ronda de 30 segundos. Un día empezado antes de esto no las trae. */
  round?: RushWord[];
  /** «Seguir entrenando»: no es un día del plan. */
  extra?: true;
  /** Sus palabras nuevas, para presentarlas antes de la primera pregunta. */
  newWords?: NewWord[];
}

const TEXT_TYPES = new Set(['translate_write', 'short_answer', 'complete_word']);

/** El ejercicio de un error suyo, tal como lo vio, con las opciones en otro orden. */
function repeat(item: PlanItem, seed: string): Exercise | null {
  const e = item.exercise;
  if (!e) return null;
  const p = e.payload;
  const payload: ExercisePayload =
    p.type === 'order_words'
      ? { ...p, tokens: shuffled(p.tokens, `${seed}:${item.key}`) }
      : 'options' in p
        ? { ...p, options: shuffled(p.options, `${seed}:${item.key}`) }
        : p;
  return { ...e, payload };
}

const asMistake = (i: PlanItem): RankedMistake => ({
  id: i.mistake_id ?? 0,
  kind: i.kind as RankedMistake['kind'],
  prompt: i.prompt ?? '',
  expected: i.expected ?? '',
  given: i.given,
  opponent: i.opponent,
  accepted: i.accepted,
});

/** Partes de una traducción («adiós / chau»), para no ofrecer como opción otra que también vale. */
const meanings = (t: string) =>
  t
    .split(/[/,;]/)
    .map((x) => norm(x))
    .filter(Boolean);

/** Una palabra suya: leerla o escucharla y elegir qué significa. */
function wordExercise(
  word: PlanWord,
  pool: readonly PlanWord[],
  seed: string,
  course: CoachCourse,
  listen: boolean,
): Exercise | null {
  const mine = new Set(meanings(word.translation));
  const others = shuffled(pool, `${seed}:${word.id}`).filter(
    (w) =>
      w.id !== word.id &&
      !meanings(w.translation).some((m) => mine.has(m)) &&
      !(listen && soundsAlike(course.target, word.text, w.text)),
  );
  const wrong: string[] = [];
  for (const w of others) {
    if (wrong.length === 3) break;
    if (!wrong.some((x) => meanings(x).some((m) => meanings(w.translation).includes(m)))) {
      wrong.push(w.translation);
    }
  }
  if (wrong.length < 2) return null;
  const text = coachText(course.source);
  const options = shuffled([word.translation, ...wrong], `${seed}:${word.id}:options`);
  return {
    id: '',
    lessonId: null,
    position: 0,
    type: listen ? 'listen_choice' : 'translation_choice',
    skill: listen ? 'listening' : 'vocabulary',
    prompt: listen ? text.hear : text.meaning(word.text),
    payload: listen
      ? { type: 'listen_choice', audioText: word.text, options }
      : { type: 'translation_choice', word: word.text, options },
    answer: word.translation,
    acceptedAnswers: [],
    explanation: null,
    difficulty: 1,
    recommendedSeconds: 15,
    wordIds: [word.id],
  };
}

const byRecent = (a: PlanItem, b: PlanItem) =>
  (b.failed_at ?? '').localeCompare(a.failed_at ?? '') || a.key.localeCompare(b.key);

/**
 * Con qué abre la sesión: algo que se le escapó la última vez que practicó (uno) y después hasta 2 de las que
 * le salieron otro día, para ver si se quedaron. Ahí aparece el primer Superado.
 */
export function reviewParts(ctx: PlanMaterials): { escaped: PlanItem | null; ready: PlanItem[] } {
  const before = ctx.items.filter((i) => i.practiced && i.state < 2);
  const dayOf = (i: PlanItem) => [i.last_ok_on ?? '', i.last_fail_on ?? ''].sort().at(-1)!;
  const lastDay = before
    .map(dayOf)
    .filter((d) => d && d < ctx.today)
    .sort()
    .at(-1);
  const escaped =
    before
      .filter(
        (i) =>
          i.state === 0 &&
          i.last_fail_on === lastDay &&
          dayOf(i) === lastDay &&
          (i.exercise !== null || i.mistake_id !== null),
      )
      .sort(byRecent)[0] ?? null;

  const ok = before
    .filter((i) => i.state === 1 && i.last_ok_on !== null && i.last_ok_on < ctx.today)
    .sort((a, b) => a.last_ok_on!.localeCompare(b.last_ok_on!) || a.key.localeCompare(b.key));
  // Una frase primero (se nota más que una palabra) y, con ella, lo que lleva más días esperando.
  const phrase = ok.find((i) => (i.expected ?? '').trim().includes(' '));
  // Si no hay, la que arregló al terminar una Ranked (aunque no le saliera a la primera).
  const ready =
    ok.length > 0
      ? [...new Set([...(phrase ? [phrase] : []), ...ok])]
      : before.filter((i) => i.fixed && (i.last_fail_on ?? '') < ctx.today).sort(byRecent);
  return { escaped, ready: ready.filter((i) => i !== escaped).slice(0, 2) };
}

export function reviewItems(ctx: PlanMaterials): PlanItem[] {
  const { escaped, ready } = reviewParts(ctx);
  return [...(escaped ? [escaped] : []), ...ready];
}

/** Con menos errores que estos no se arma una semana sobre ellos: primero las 6 preguntas. */
export const MIN_KNOWN_ERRORS = 3;
/** Cada cuántos errores nuevos vuelve a presentarlos (como mucho una vez por día). */
export const NEWS_EVERY = 10;

/** Todavía la conoce poco: la primera semana, sin ninguna sesión todavía, con 0, 1 o 2 errores. */
export const knowsLittle = ({ plan, counts }: PlanContext): boolean =>
  plan?.week === 1 && !plan.started && !plan.days[0]?.done_on && counts.to_train < MIN_KNOWN_ERRORS;

/** Lo que puso mal, para mostrarlo tachado. `word`: la palabra que preguntaban, si no era una frase. */
export interface WrongText {
  text: string;
  word?: string;
}

/** null: no se sabe qué puso. Nunca trae la correcta. */
export function wrongText(i: PlanItem): WrongText | null {
  const given = i.given?.trim();
  if (!given || norm(given) === norm(i.expected ?? '')) return null;
  const p = i.exercise?.payload;
  if (p?.type === 'fill_blank') {
    // De las 6 preguntas se guarda la frase entera, no sólo lo que eligió.
    const words = (t: string) => t.split(/\s+/).length;
    const whole = given.includes(' ') && words(given) >= words(p.sentence) - 1;
    return { text: whole ? given : p.sentence.replace(/_{2,}/, given) };
  }
  if (p && 'options' in p && i.prompt) return { text: given, word: i.prompt };
  if (!given.includes(' ') && i.prompt && !(i.expected ?? '').trim().includes(' '))
    return { text: given, word: i.prompt };
  return { text: given };
}

const ofTopic = (ctx: PlanMaterials, key: string) =>
  ctx.items
    .filter((i) => i.topic_key === key && i.state < 2 && i.failed_at)
    .sort((a, b) => a.state - b.state || byRecent(a, b));

/** Primero las que muestran lo que dice el título: con «Confundes «is» con «am»», una de «is» y «am». */
const likeTitle = (items: readonly PlanItem[], pair: PatternTopic['pair']): PlanItem[] => {
  if (!pair) return [...items];
  const same = ({ topic }: PlanItem) =>
    isPattern(topic) && topic.pair?.[0] === pair[0] && topic.pair[1] === pair[1] ? 0 : 1;
  return [...items].sort((a, b) => same(a) - same(b));
};

/** Lo que falta entrenar, como lo suma la sesión: primero lo de Ranked y después el resto. */
const pending = (ctx: PlanMaterials) => {
  const list = ctx.items.filter((i) => i.state === 0 && i.failed_at).sort(byRecent);
  return [
    ...list.filter((i) => i.origin === 'ranked'),
    ...list.filter((i) => i.origin !== 'ranked'),
  ];
};

export interface CoachFocus extends WrongText {
  /** Se le escapó la última vez, le salió y hoy se comprueba, o es de lo que toca hoy. */
  why: 'escaped' | 'ready' | 'today';
  /** El día en que se le escapó. */
  on: string | null;
}

/** La frase suya de la tarjeta de hoy: siempre una que la sesión de hoy va a traer. */
export function focusOf(ctx: PlanMaterials): CoachFocus | null {
  const day = ctx.plan?.days.find((d) => !d.done_on);
  if (!day) return null;
  const { escaped, ready } = reviewParts(ctx);
  const first = (list: readonly (PlanItem | null)[], why: CoachFocus['why']) => {
    for (const i of list) {
      const wrong = i && wrongText(i);
      if (wrong) return { ...wrong, why, on: why === 'escaped' ? i!.last_fail_on : null };
    }
    return null;
  };
  const topic = day.topic_key
    ? likeTitle(
        ofTopic(ctx, day.topic_key).slice(0, day.kind === 'check' ? 3 : 4),
        day.topic?.pair ?? null,
      )
    : [];
  return (
    first([escaped], 'escaped') ??
    (day.kind === 'topic' ? first(topic, 'today') : null) ??
    first(ready, 'ready') ??
    first(topic, day.kind === 'check' ? 'ready' : 'today') ??
    // Sin tema: lo que falta entrenar, en el orden en que lo trae la sesión.
    (day.topic_key || day.kind === 'before_after' ? null : first(pending(ctx), 'today')) ??
    // La encontraron las 6 preguntas y todavía no la practicó.
    (day.topic?.example?.said ? { text: day.topic.example.said, why: 'today', on: null } : null)
  );
}

/** Las filas de «lo que más se te escapa»: hasta 3 temas con una frase suya y, si no hay, palabras. */
export interface FoundRow {
  title: string;
  wrong: WrongText | null;
  times: number;
  /** El día de la semana al que va (1, 2 o 4). null: una palabra suelta. */
  day: number | null;
}

/**
 * Los errores que aparecieron después de la última vez que los vio presentados. Sólo de lecciones y Ranked: lo que
 * falla con el Coach ya lo vio ahí. Volver a fallar uno conocido no es uno nuevo. null: todavía no toca.
 */
export function newsOf(ctx: PlanMaterials): { errors: number; rows: FoundRow[] } | null {
  if (!ctx.plan) return null;
  // Si empezó la semana sin pasar por la presentación, cuenta desde que se armó.
  const last = ctx.intro_last?.at
    ? ctx.intro_last
    : ctx.plan.days.some((d) => d.done_on)
      ? { at: ctx.plan.created_at, on: ctx.plan.created_on }
      : null;
  if (!last?.at || !last.on || last.on >= ctx.today) return null;
  const since = Date.parse(last.at);
  const fresh = ctx.items.filter(
    (i) =>
      i.state === 0 &&
      (i.origin === 'lesson' || i.origin === 'ranked') &&
      i.created_at !== undefined &&
      Date.parse(i.created_at) > since,
  );
  if (fresh.length < NEWS_EVERY) return null;
  const course = { target: ctx.target_language, source: ctx.source_language };
  // A qué día va: el que tiene ese tema; si no, el de «lo que falles esta semana», mientras falte.
  const left = ctx.plan.days.filter((d) => !d.done_on);
  const rest = left.find((d) => d.kind === 'mistakes')?.day ?? null;
  const topics = topicsOfItems(fresh).flatMap((t): FoundRow[] => {
    const wrong =
      likeTitle([...t.items].sort(byRecent), t.topic.pair)
        .map(wrongText)
        .find(Boolean) ?? null;
    if (!wrong) return [];
    const day = left.find((d) => d.topic_key === t.key)?.day ?? rest;
    return [{ title: topicCopy(t.key, t.topic, course).title, wrong, times: t.reason.times, day }];
  });
  const words = [...fresh].sort(byRecent).flatMap((i): FoundRow[] => {
    const wrong = i.topic_key ? null : wrongText(i);
    return wrong?.word
      ? [{ title: wrong.word, wrong, times: Math.max(1, i.fails), day: rest }]
      : [];
  });
  return { errors: fresh.length, rows: [...topics, ...words].slice(0, 3) };
}

export function foundRows(ctx: PlanMaterials): FoundRow[] {
  const course = { target: ctx.target_language, source: ctx.source_language };
  const rows = [1, 2, 4].flatMap((n): FoundRow[] => {
    const d = ctx.plan?.days[n - 1];
    if (!d?.topic_key || !d.topic) return [];
    const wrong =
      likeTitle(ofTopic(ctx, d.topic_key), d.topic.pair).map(wrongText).find(Boolean) ?? null;
    const times = topicsOfItems(ctx.items).find((t) => t.key === d.topic_key)?.reason.times ?? 1;
    return [{ title: topicCopy(d.topic_key, d.topic, course).title, wrong, times, day: n }];
  });
  if (rows.length > 0) return rows;
  return ctx.items
    .filter((i) => i.state === 0 && i.failed_at)
    .sort(byRecent)
    .flatMap((i): FoundRow[] => {
      const wrong = wrongText(i);
      return wrong?.word
        ? [{ title: wrong.word, wrong, times: Math.max(1, i.fails), day: null }]
        : [];
    })
    .slice(0, 3);
}

/** Lo que falló en las 6 preguntas, como un error más: sirve para armar la semana antes de practicarlo. */
export function withFound(ctx: PlanMaterials, patterns: readonly CoachPattern[]): PlanMaterials {
  const quiz = patterns.map((p): PlanItem => {
    const e = p.examples[0];
    return {
      key: `quiz:${p.key}`,
      unit: `quiz:${p.key}`,
      state: 0,
      origin: 'coach',
      practiced: false,
      last_ok_on: null,
      last_fail_on: ctx.today,
      topic_key: p.key,
      topic: {
        pattern: p.pattern,
        pair: p.pair,
        // La frase entera: la tarjeta la muestra antes de que la practique.
        example: e ? { given: e.given, expected: e.expected, said: e.givenText } : null,
      },
      exercise: null,
      kind: null,
      prompt: null,
      given: e?.givenText ?? null,
      expected: e?.expectedText ?? null,
      word_ids: [],
      lesson_id: null,
      lesson_title: null,
      battle_id: null,
      opponent: null,
      failed_at: `${ctx.today}T00:00:00Z`,
      fails: p.count,
      mistake_id: null,
      fixed: false,
    };
  });
  const items = [...ctx.items, ...quiz];
  const days = refreshWeek({ ...ctx, items });
  if (!days || !ctx.plan) return { ...ctx, items };
  return {
    ...ctx,
    items,
    plan: { ...ctx.plan, days: ctx.plan.days.map((d, i) => ({ ...d, ...days[i]! })) },
  };
}

/** Los de una misma partida, juntos (la revancha), en el lugar del primero. Lo de otro día no se mueve. */
export function byBattle(exercises: readonly Exercise[], items: PlanPayload['items']): Exercise[] {
  const groups = new Map<string, Exercise[]>();
  for (const e of exercises) {
    const battle = revengeOf(items[e.id]);
    const key = battle ?? e.id;
    groups.set(key, [...(groups.get(key) ?? []), e]);
  }
  return [...groups.values()].flat().map((e, i) => ({ ...e, position: i + 1 }));
}

/** La partida de la que es revancha, o null. */
export const revengeOf = (i: SessionItem | undefined): string | null =>
  i?.origin === 'ranked' && !i.review ? (i.battle_id ?? null) : null;

/** El último día que le salió algo que hoy se comprueba. null = hoy no hay nada de otro día. */
export function checkOn(ctx: PlanMaterials): string | null {
  const days = reviewItems(ctx)
    .filter((i) => i.state === 1 || i.fixed)
    .map((i) => i.last_ok_on ?? i.last_fail_on ?? '');
  return days.sort().at(-1) || null;
}

/** Junta los ejercicios de una sesión del servidor sin repetir ninguno: la usan el día del plan y la extra. */
function sessionBuilder(ctx: PlanMaterials, seed: string, max: number) {
  const course: CoachCourse = { target: ctx.target_language, source: ctx.source_language };
  const text = coachText(course.source);
  const exercises: Exercise[] = [];
  const items: PlanPayload['items'] = {};
  const topicOf: Record<string, string> = {};
  const topics: Record<string, TopicData> = {};
  const rankedIds: Record<string, number> = {};
  const usedKeys = new Set<string>();
  const usedUnits = new Set<string>();
  const full = (limit = max) => exercises.length >= limit;

  const push = (
    exercise: Exercise,
    item: SessionItem,
    topicKey: string | null,
    topic: TopicData | null,
    /** El segundo ejercicio de una palabra nueva. */
    second = false,
  ) => {
    const unit = item.unit ?? item.key;
    // La misma palabra o frase, una sola vez por día.
    if (usedKeys.has(item.key) || (usedUnits.has(unit) && !second)) return false;
    usedKeys.add(item.key);
    usedUnits.add(unit);
    const n = exercises.length + 1;
    // «-fix-»: lo suyo se corrige sin perdonar justo lo que está corrigiendo (coachCheckAnswer).
    const own = item.origin === 'lesson' && TEXT_TYPES.has(exercise.type);
    const id = own ? `plan-${n}-fix-0` : `plan-${n}`;
    exercises.push({ ...exercise, id, position: n });
    items[id] = item;
    if (topicKey && topic) {
      topicOf[id] = topicKey;
      topics[topicKey] ??= topic;
    }
    return true;
  };

  // Los de Ranked se arman juntos: comparten opciones entre ellos.
  const fresh = ctx.items.filter(
    (i) => i.origin === 'ranked' && !i.exercise && i.prompt && i.expected,
  );
  const fill = ctx.words.map((w) => ({ text: w.text, translation: w.translation }));
  const rankedById = new Map(
    rankedExercises(fresh.map(asMistake), seed, text, fresh.length, fill, true, course.target).map(
      (b) => [b.mistakeId, b.exercise],
    ),
  );
  const pushItem = (item: PlanItem, review = false) => {
    const exercise =
      repeat(item, seed) ?? (item.mistake_id !== null ? rankedById.get(item.mistake_id) : null);
    if (!exercise) return false;
    const done = push(
      exercise,
      {
        key: item.key,
        unit: item.unit,
        origin: item.origin,
        word_ids: item.word_ids,
        prompt: item.prompt,
        given: item.given,
        expected: item.expected,
        lesson_id: item.lesson_id,
        lesson_title: item.lesson_title,
        battle_id: item.battle_id,
        opponent: item.opponent,
        failed_at: item.failed_at,
        ...(item.by_coach ? { by_coach: true } : {}),
        fails: item.fails,
        state: item.state,
        last_ok_on: item.last_ok_on,
        ...(review ? { review: true } : {}),
      },
      item.topic_key,
      item.topic,
    );
    if (done && item.mistake_id !== null) {
      rankedIds[exercises[exercises.length - 1]!.id] = item.mistake_id;
    }
    return done;
  };
  const pushItems = (list: readonly PlanItem[], limit: number, review = false) => {
    let added = 0;
    for (const item of list) {
      if (full() || added >= limit) break;
      if (pushItem(item, review)) added++;
    }
  };

  /** Palabras sueltas, hasta que la sesión tenga `upTo`. */
  const pushWords = (list: readonly PlanWord[], upTo: number) => {
    for (const word of list) {
      if (full(upTo)) break;
      const e = wordExercise(word, ctx.words, seed, course, exercises.length % 2 === 1);
      if (!e) continue;
      push(
        e,
        {
          key: coachItemKey({ ...e, answer: word.text }),
          unit: `word:${word.id}`,
          origin: 'word',
          word_ids: [word.id],
          prompt: word.text,
          expected: word.translation,
          failed_at: word.failed ? word.last_at : null,
          fails: word.failed ? 1 : 0,
          state: word.failed ? word.state : null,
        },
        null,
        null,
      );
    }
  };

  /**
   * Palabras nuevas, dos ejercicios cada una: primero qué significan y, cuando ya pasaron todas, escucharlas.
   * Devuelve las que entraron.
   */
  const pushNew = (list: readonly NewWord[], upTo: number): NewWord[] => {
    const fresh = list.map((w): PlanWord => ({
      id: w.id,
      text: w.text,
      translation: w.translation_es,
      emoji: w.emoji,
      failed: false,
      state: 0,
      last_at: null,
    }));
    const pool = [...ctx.words, ...fresh];
    const room = Math.min(upTo, Math.floor((max - exercises.length) / 2));
    const taught = fresh
      .filter((w) => !usedUnits.has(`word:${w.id}`))
      .flatMap((word) => {
        const read = wordExercise(word, pool, seed, course, false);
        const listen = wordExercise(word, pool, seed, course, true);
        return read && listen ? [{ word, read, listen }] : [];
      })
      .slice(0, room);
    for (const which of ['read', 'listen'] as const) {
      for (const t of taught) {
        const item: SessionItem = {
          key: `word:${t.word.id}:${which}`,
          unit: `word:${t.word.id}`,
          origin: 'coach',
          word_ids: [t.word.id],
          prompt: t.word.text,
          expected: t.word.translation,
          new: true,
        };
        push(t[which], item, null, null, which === 'listen');
      }
    }
    const ids = new Set(taught.map((t) => t.word.id));
    return list.filter((w) => ids.has(w.id));
  };

  return {
    exercises,
    push,
    pushItem,
    pushItems,
    pushWords,
    pushNew,
    full,
    /** Lo que viaja, igual en las dos. */
    payload: () => ({
      patterns: [],
      exercises: byBattle(exercises, items),
      patternOf: {},
      badges: {},
      rankedOf: rankedIds,
      rankedTitle: text.rankedTitle,
      phase: 'session' as const,
      course,
      topicOf,
      topics,
      items,
      mistakes: [],
      counts: ctx.counts,
      round: roundWords(ctx),
    }),
  };
}

/**
 * Arma el día. `diagnostic`: lo que encontraron las 6 preguntas (día 1 con pocos errores). Devuelve
 * también cuánto salió de errores suyos: con poco, el servicio pide primero el diagnóstico.
 */
export function buildPlanDay(
  ctx: PlanMaterials,
  dayNumber: number,
  seed: string,
  diagnostic: { plan: DiagnosticPlan; patterns: CoachPattern[] } | null = null,
  pairs: PairPhrases | null = null,
  /** Sus próximas palabras, para el día que no tiene errores que practicar. */
  fresh: readonly NewWord[] = [],
): { payload: PlanPayload; own: number } {
  const course: CoachCourse = { target: ctx.target_language, source: ctx.source_language };
  const plan = ctx.plan!;
  const day = plan.days[dayNumber - 1]!;
  const text = coachText(course.source);
  const kit = coachKit(course);

  const built = sessionBuilder(ctx, seed, PLAN_SESSION);
  const { exercises, push, pushItem, pushItems, pushWords, pushNew, full } = built;

  const seen = new Set(ctx.seen);
  /** Frases del Coach para el mismo tema: primero las que no vio. */
  const pushDrills = (key: string, topic: PatternTopic, index: number, max: number) => {
    const pattern =
      diagnostic?.patterns.find((p) => p.key === key) ?? patternOf(key, topic, course);
    const built = patternExercises(
      pattern,
      index,
      seed,
      new Set((diagnostic?.plan.sentences ?? []).map(norm)),
      course,
      kit,
      text,
      pairDrills(topic.pattern, topic.pair, pairs),
    ).map((b) => b.exercise);
    const isNew = (e: Exercise) => !seen.has(coachItemKey(e));
    const known = new Map(ctx.items.map((i) => [i.key, i]));
    let added = 0;
    for (const e of [...built.filter(isNew), ...built.filter((x) => !isNew(x))]) {
      if (full() || added >= max) break;
      const mine = !isBankExercise(e) && diagnostic?.patterns.includes(pattern);
      const example = pattern.examples[0];
      // Una frase del Coach que ya falló otro día es un error suyo: cuenta como tal.
      const before = known.get(coachItemKey(e));
      const ok = push(
        e,
        {
          key: coachItemKey(e),
          origin: 'coach',
          ...(before
            ? {
                state: before.state,
                last_ok_on: before.last_ok_on,
                failed_at: before.failed_at,
                given: before.given,
                ...(before.by_coach ? { by_coach: true } : {}),
              }
            : {}),
          ...(isFixExercise(e) ? { fix: true } : {}),
          // Lo falló recién, en las 6 preguntas.
          ...(mine && example
            ? {
                given: example.givenText,
                expected: example.expectedText,
                failed_at: ctx.today,
                quiz: true,
              }
            : {}),
        },
        key,
        topic,
      );
      if (ok) added++;
    }
  };

  const toTrain = ctx.items.filter((i) => i.state === 0 && i.failed_at).sort(byRecent);

  // 1. Lo de antes.
  // También el día 1, si ayer arregló algo al terminar una Ranked: se le prometió que volvía.
  for (const item of reviewItems(ctx)) pushItem(item, true);
  const reviewed = exercises.length;

  // 2. Lo del día.
  if (day.topic_key && day.topic) {
    pushItems(ofTopic(ctx, day.topic_key), day.kind === 'check' ? 3 : 4);
    pushDrills(day.topic_key, day.topic, 0, PLAN_SESSION - 2 - (exercises.length - reviewed));
  }
  if (diagnostic) {
    diagnostic.patterns.slice(0, 3).forEach((p, i) => {
      const example = p.examples[0];
      pushDrills(
        p.key,
        {
          pattern: p.pattern,
          pair: p.pair,
          example: example ? { given: example.given, expected: example.expected } : null,
        },
        i + 1,
        4,
      );
    });
  }
  if (day.kind === 'mistakes') {
    pushItems(
      toTrain.filter((i) => (i.failed_at ?? '') >= plan.created_at),
      PLAN_SESSION,
    );
  }
  if (day.kind === 'before_after') {
    // Las frases que falló y practicó en la semana: las mismas, para comparar.
    pushItems(
      ctx.items
        .filter(
          (i) =>
            i.practiced && i.given && (i.last_ok_on ?? i.last_fail_on ?? '') >= plan.created_on,
        )
        .sort((a, b) => a.state - b.state || byRecent(a, b)),
      PLAN_SESSION - 2,
    );
  }
  // 3. Si faltan: Ranked, otros errores, palabras que falló y palabras que ya estudió.
  pushItems(
    toTrain.filter((i) => i.origin === 'ranked'),
    PLAN_SESSION,
  );
  pushItems(
    toTrain.filter((i) => i.origin !== 'ranked'),
    PLAN_SESSION,
  );
  const own = exercises.length;
  pushWords(
    ctx.words.filter((w) => w.failed),
    PLAN_SESSION,
  );
  // Sin errores que practicar: palabras nuevas, no las que ya sabe.
  const newWords =
    exercises.length < COACH_MIN_PATTERN_SESSION ? pushNew(fresh, EXTRA_NEW_WORDS) : [];
  pushWords(
    ctx.words.filter((w) => !w.failed),
    COACH_MIN_PATTERN_SESSION,
  );

  const title =
    day.topic_key && day.topic ? topicCopy(day.topic_key, day.topic, course).title : null;
  return {
    own,
    payload: {
      ...built.payload(),
      plan: { id: plan.id, week: plan.week, day: dayNumber, kind: day.kind, title },
      topicKey: day.topic_key,
      ...(newWords.length > 0 ? { newWords } : {}),
    },
  };
}

/**
 * «Seguir entrenando», hasta 10. Primero sus errores por entrenar y después los que le salieron otro día (los de
 * temas que faltan en su semana, al final: son los de los días que vienen). Si sobra lugar, palabras nuevas de su
 * unidad. null: no queda nada.
 */
export function buildExtra(ctx: ExtraMaterials, seed: string): PlanPayload | null {
  const plan = ctx.plan!;
  const built = sessionBuilder(ctx, seed, EXTRA_MAX);
  const today = new Set(ctx.practiced);
  const ahead = new Set(plan.days.filter((d) => !d.done_on).map((d) => d.topic_key));
  const free = ctx.items.filter(
    (i) => !today.has(i.unit) && !today.has(i.key) && i.state < 2 && i.failed_at,
  );
  const later = (i: PlanItem) => i.topic_key !== null && ahead.has(i.topic_key);
  const toTrain = free.filter((i) => i.state === 0).sort(byRecent);
  const gotIt = free
    .filter((i) => i.state === 1)
    .sort(
      (a, b) =>
        (a.last_ok_on ?? '').localeCompare(b.last_ok_on ?? '') || a.key.localeCompare(b.key),
    );
  const words = ctx.words.filter((w) => w.failed && !today.has(`word:${w.id}`));
  const add = (which: (i: PlanItem) => boolean) => {
    built.pushItems(toTrain.filter(which), EXTRA_MAX);
    if (which !== later)
      built.pushWords(
        words.filter((w) => w.state === 0),
        EXTRA_MAX,
      );
    built.pushItems(gotIt.filter(which), EXTRA_MAX, true);
    if (which !== later)
      built.pushWords(
        words.filter((w) => w.state === 1),
        EXTRA_MAX,
      );
  };
  add((i) => !later(i));
  add(later);
  const newWords = built.pushNew(ctx.new_words, EXTRA_NEW_WORDS);
  if (built.exercises.length === 0) return null;
  const last = plan.days.filter((d) => d.done_on).at(-1);
  return {
    ...built.payload(),
    plan: { id: plan.id, week: plan.week, day: last?.day ?? 1, kind: 'mistakes', title: null },
    topicKey: null,
    round: extraRoundWords(ctx, built.exercises),
    extra: true,
    ...(newWords.length > 0 ? { newWords } : {}),
  };
}
