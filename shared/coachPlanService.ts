/**
 * El plan de la semana en el servidor (coach-patterns, actions 'home' y 'start' con kind 'plan'). Une las
 * reglas (coachPlan.ts) con la base (20270421120000_coach_plan). Lógica pura salvo `db`.
 */
import { buildDiagnostic, diagnosticLevel, diagnosticPatterns } from './coachDiagnostic';
import { courseKey, type CoachCourse } from './coachKits';
import { PAIR_PATTERNS, type PairPhrases } from './coachPairs';
import {
  buildCoachPatterns,
  classificationRow,
  CLASSIFIER_VERSION,
  PATTERN_COURSES,
} from './coachPatterns';
import {
  buildExtra,
  buildPlanDay,
  buildWeek,
  checkOn,
  focusOf,
  foundRows,
  knowsLittle,
  withFound,
  newsOf,
  MIN_KNOWN_ERRORS,
  lessonItems,
  lockedDays,
  planToday,
  refreshWeek,
  topicCopy,
  type CoachCounts,
  type CoachState,
  type CoachFocus,
  type FoundRow,
  type NewWord,
  type ExtraMaterials,
  type PlanContext,
  type PlanDayKind,
  type PlanMaterials,
  type PlanPayload,
  type PlanReason,
  type PlanToday,
  type UnsyncedError,
} from './coachPlan';
import { COACH_MIN_PATTERN_SESSION } from './coachSession';
import {
  classifyPendingRanked,
  CoachStartError,
  parseDiagnostic,
  type CoachDb,
  type TopicData,
} from './coachStart';
import type { CoachPattern } from './coachPatterns';
import type { DiagnosticPlan } from './coachDiagnostic';

/** Cuántos errores pendientes se clasifican por llamada y cuántos recientes se resumen. */
const PENDING_LIMIT = 300;
const RECENT_LIMIT = 300;
const TOP_PATTERNS = 5;
/** Lo que entra en coach_items.exercise (8 KB). */
const MAX_EXERCISE = 7500;

export interface CoachHomeDay {
  day: number;
  kind: PlanDayKind;
  topic_key: string | null;
  title: string | null;
  explain: string | null;
  reason: PlanReason | null;
  state: CoachState;
  done_on: string | null;
  correct: number | null;
  total: number | null;
  locked: boolean;
  /** Ya se contó (la empezó y salió): seguirla no gasta otra gratis. */
  charged?: boolean;
}

/** Qué trae el cofre número `chest` de la persona (coach_chest_reward). */
export interface ChestReward {
  chest: number;
  polys: number;
  item: string | null;
}

export interface CoachChest {
  /** Los del próximo cofre. */
  polys: number;
  /** El próximo trae un marco. */
  frame: boolean;
  pending: { plan: string; week: number } | null;
  /** El próximo que abra, y los cuatro de su mes (20270504120000; ausentes con una base anterior). */
  next?: ChestReward;
  month?: ChestReward[];
}

export type CoachHome =
  | { enabled: false }
  | {
      enabled: true;
      /** El curso tiene plan. Si no, la tarjeta de hoy es la sesión de siempre. */
      supported: boolean;
      plus: boolean;
      trial_limit: number;
      trial_remaining: number;
      started: boolean;
      counts: CoachCounts;
      today: PlanToday;
      /** Hoy se comprueba algo que le salió ese día (AAAA-MM-DD). */
      check_on?: string | null;
      /** La frase suya de la tarjeta de hoy, sin la correcta. */
      focus?: CoachFocus | null;
      /** No tiene errores que practicar: lo de hoy son palabras nuevas. */
      fresh?: boolean;
      /** Errores nuevos desde la última vez: se presentan igual que la primera. */
      news?: { errors: number; rows: FoundRow[] } | null;
      /** Hoy empieza con las 6 preguntas: todavía la conoce poco. */
      ask_first?: boolean;
      /**
       * Con Plus y el día de hoy hecho: con qué abriría «Seguir entrenando». null: no queda nada para hoy, ni
       * errores ni palabras nuevas.
       */
      extra?: 'errors' | 'words' | null;
      /** La frase para el aviso «¿Todavía te sale?». Nula con su interruptor apagado. */
      push_item?: { text: string; on: string } | null;
      /** El cofre: qué trae el próximo y el que quedó sin abrir (coach_chest). */
      chest?: CoachChest | null;
      plan: {
        id: string;
        week: number;
        /** «Miré tus 33 errores»: una sola vez, al armar la primera semana. */
        intro: {
          errors: number;
          lessons: number;
          ranked: number;
          topics: number;
          rows?: FoundRow[];
        } | null;
        days: CoachHomeDay[];
      } | null;
    };

/** Frases de antes y de ahora, y los temas de la semana (coach_week_review). */
export interface WeekReview {
  phrases: { key: string; given: string; now: string }[];
  topics: {
    key: string;
    topic: TopicData;
    title?: string;
    state: CoachState;
    correct: number;
    total: number;
    /** De sus errores de este tema: cuántos eran esta semana y cuántos siguen por entrenar. */
    were?: number;
    left?: number;
  }[];
  week?: number;
  /** Los que quedaron Superados esta semana. */
  beaten?: number;
  /** Lo que le queda por entrenar en el curso. */
  to_train?: number;
}

export type PlanSession = PlanPayload & { review: WeekReview | null };

/** Lo que se encontró en las 6 preguntas, para presentar la semana antes de practicar. */
export interface QuizFound {
  /** Los que ya tenía más los de las preguntas. */
  errors: number;
  right: number;
  of: number;
  rows: FoundRow[];
}

export type PlanStartResponse =
  | (PlanSession & { session_id: string; reused: boolean; found?: QuizFound })
  | { phase: 'diagnostic'; session_id: string; plan: DiagnosticPlan; base: CoachPattern[] };

/** Clasifica los errores de lecciones nuevos. Si falla, se sigue con lo que ya estaba. */
export async function classifyPendingErrors(db: CoachDb, userId: string): Promise<void> {
  try {
    const pending = (await db('coach_pending_errors', {
      p_user: userId,
      p_version: CLASSIFIER_VERSION,
      p_limit: PENDING_LIMIT,
    })) as Parameters<typeof classificationRow>[0][] | null;
    if (!pending?.length) return;
    await db('coach_save_classifications', {
      p_user: userId,
      p_rows: pending.map((row) => classificationRow(row)),
    });
  } catch (e) {
    console.error('coach-patterns: clasificar:', e instanceof Error ? e.message : e);
  }
}

/** Los patrones principales del curso activo (lo que recibe el Coach desde 1.0.0). */
export async function loadCoachPatterns(db: CoachDb, userId: string) {
  await classifyPendingErrors(db, userId);
  const recent = await db('coach_recent_classifications', {
    p_user: userId,
    p_limit: RECENT_LIMIT,
  });
  return buildCoachPatterns(recent as Parameters<typeof buildCoachPatterns>[0], TOP_PATTERNS);
}

const courseOf = (ctx: PlanContext): CoachCourse => ({
  target: ctx.target_language,
  source: ctx.source_language,
});
const hasPlan = (ctx: PlanContext) => PATTERN_COURSES.includes(courseKey(courseOf(ctx)));

const context = (db: CoachDb, userId: string, timeZone: string | null) =>
  db('coach_plan_context', {
    p_user: userId,
    p_tz: timeZone,
    p_materials: true,
  }) as Promise<PlanMaterials>;

/** Pone al día sus errores y su semana. */
async function syncPlan(
  db: CoachDb,
  userId: string,
  timeZone: string | null,
): Promise<PlanMaterials> {
  await classifyPendingErrors(db, userId);
  const where = { p_user: userId, p_version: CLASSIFIER_VERSION };
  type Course = { target: string; source: string };
  const [rows, course] = (await Promise.all([
    db('coach_unsynced_errors', { ...where, p_limit: PENDING_LIMIT }),
    db('coach_course', { p_user: userId }),
  ])) as [UnsyncedError[], Course | Course[]];
  // Primero el tema de los de Ranked: coach_save_items los pasa ya con su tema.
  const active = Array.isArray(course) ? course[0]! : course;
  await classifyPendingRanked(db, userId, active);
  await db('coach_save_items', {
    ...where,
    p_last: Math.max(0, ...rows.map((r) => r.attempt_id)),
    p_items: lessonItems(rows).filter(
      (i) => i.item_key.length <= 400 && JSON.stringify(i.exercise).length <= MAX_EXERCISE,
    ),
    p_tz: timeZone,
  });

  const ctx = await context(db, userId, timeZone);
  if (!hasPlan(ctx) || !ctx.started) return ctx;
  const fresh = !ctx.plan || ctx.plan.completed;
  const days = fresh ? buildWeek(ctx) : refreshWeek(ctx);
  if (!days) return ctx;
  await db('coach_save_plan', {
    p_user: userId,
    p_week: fresh ? (ctx.plan?.week ?? 0) + 1 : ctx.plan!.week,
    p_summary: {
      errors: ctx.counts.to_train,
      lessons: ctx.counts.from_lessons,
      ranked: ctx.counts.from_ranked,
      // Los de esta semana: los que más le cuestan.
      topics: new Set(days.map((d) => d.topic_key).filter(Boolean)).size,
    },
    p_days: days,
  });
  return context(db, userId, timeZone);
}

export async function coachHome(
  db: CoachDb,
  userId: string,
  timeZone: string | null,
): Promise<CoachHome> {
  if ((await db('coach_plan_enabled', { p_user: userId })) !== true) return { enabled: false };
  const ctx = await syncPlan(db, userId, timeZone);
  const supported = hasPlan(ctx);
  const course = courseOf(ctx);
  const focus = supported && ctx.started ? focusOf(ctx) : null;
  const more = supported && ctx.plus && ctx.plan !== null && ctx.done_today > 0;
  // Sólo leen, y ninguna depende de otra: juntas. Cada viaje a la base cuenta.
  const [pushItem, chest, fresh, extra] = await Promise.all([
    supported
      ? (db('coach_push_item', { p_user: userId, p_tz: timeZone }) as Promise<{
          text: string;
          on: string;
        } | null>)
      : null,
    supported
      ? (db('coach_chest', {
          p_user: userId,
          p_target: course.target,
          p_source: course.source,
        }) as Promise<CoachChest>)
      : null,
    supported && ctx.started && !focus && onlyNew(db, userId, ctx),
    more ? extraLeft(db, userId, timeZone) : null,
  ]);
  const states = new Map(ctx.topics.map((t) => [t.key, t.state]));
  const locked = lockedDays(ctx);
  const { plan } = ctx;
  // Los de ahora: pudo abrir el Coach con 1 error y volver después de otras lecciones.
  const errors = ctx.counts.to_train;
  return {
    enabled: true,
    supported,
    plus: ctx.plus,
    trial_limit: ctx.trial_limit,
    trial_remaining: ctx.trial_remaining,
    started: ctx.started,
    counts: ctx.counts,
    today: planToday(ctx),
    check_on: supported ? checkOn(ctx) : null,
    focus,
    fresh,
    news: supported && ctx.started ? newsOf(ctx) : null,
    ask_first: supported && ctx.started && knowsLittle(ctx),
    ...(more ? { extra } : {}),
    push_item: pushItem,
    chest,
    plan:
      plan && supported
        ? {
            id: plan.id,
            week: plan.week,
            intro:
              plan.week === 1 &&
              !plan.intro_seen &&
              errors >= MIN_KNOWN_ERRORS &&
              !plan.days.some((d) => d.done_on)
                ? {
                    errors,
                    lessons: ctx.counts.from_lessons,
                    ranked: ctx.counts.from_ranked,
                    topics: new Set(plan.days.map((d) => d.topic_key).filter(Boolean)).size,
                    rows: foundRows(ctx),
                  }
                : null,
            days: plan.days.map((d) => {
              const copy = d.topic_key && d.topic ? topicCopy(d.topic_key, d.topic, course) : null;
              return {
                day: d.day,
                kind: d.kind,
                topic_key: d.topic_key,
                title: copy?.title ?? null,
                explain: copy?.explain ?? null,
                reason: d.reason,
                state: (d.topic_key && states.get(d.topic_key)) || 0,
                done_on: d.done_on,
                correct: d.correct,
                total: d.total,
                locked: locked.has(d.day),
                charged: d.charged,
              };
            }),
          }
        : null,
  };
}

/** Sin nada que entrenar, ¿le quedan palabras nuevas? El nivel es el guardado: sólo decide el título. */
async function onlyNew(db: CoachDb, userId: string, ctx: PlanContext): Promise<boolean> {
  const day = ctx.plan?.days.find((d) => !d.done_on);
  if (day?.kind !== 'topic' || day.topic_key || ctx.counts.to_train > 0) return false;
  const next = (await db('coach_new_words', {
    p_user: userId,
    p_target: ctx.target_language,
    p_level: null,
    p_limit: 1,
  })) as NewWord[];
  return next.length > 0;
}

/**
 * En los cursos con plan, sin Plus, la única puerta es el día de hoy: ni «Entrenar mis errores» ni el
 * entrenamiento de Ranked arman otra sesión. 1.0.x no usa 'start', así que no cambia.
 */
export async function assertFreeSession(db: CoachDb, userId: string): Promise<void> {
  if ((await db('coach_plan_enabled', { p_user: userId })) !== true) return;
  const ctx = (await db('coach_plan_context', {
    p_user: userId,
    p_tz: null,
    p_materials: false,
  })) as PlanContext;
  if (hasPlan(ctx) && !ctx.plus) throw new CoachStartError('plan_only', 409);
}

export async function startPlanDay(
  db: CoachDb,
  userId: string,
  request: {
    sessionId: string;
    day: number;
    timeZone: string | null;
    level: string | null;
    diagnostic?: unknown;
  },
): Promise<PlanStartResponse> {
  const { sessionId, day, timeZone } = request;
  const answers = parseDiagnostic(request.diagnostic);
  if ((await db('coach_plan_enabled', { p_user: userId })) !== true) {
    throw new CoachStartError('plan_off', 409);
  }
  // El mismo día (o el mismo id): la misma sesión, sin volver a armar nada.
  const open = (await db('coach_open_plan_session', {
    p_user: userId,
    p_session_id: sessionId,
    p_tz: timeZone,
  })) as { session_id: string; payload: PlanSession } | null;
  if (open) return { ...open.payload, session_id: open.session_id, reused: true };

  const ctx = await syncPlan(db, userId, timeZone);
  const today = planToday(ctx);
  if (!ctx.plan || !hasPlan(ctx) || today.day !== day)
    throw new CoachStartError('plan_changed', 409);
  if (lockedDays(ctx).has(day)) throw new CoachStartError('coach_trial_exhausted', 403);
  if (today.status === 'done' && !today.canAdvance) throw new CoachStartError('plan_wait', 409);

  const course = courseOf(ctx);
  const quiz = buildDiagnostic(course, diagnosticLevel(request.level), sessionId);
  const found =
    quiz && answers ? { plan: quiz, patterns: diagnosticPatterns(quiz, answers) } : null;
  // Lo que falló en las preguntas arma la semana ya: si sale a la mitad, no se pierde.
  const known = found?.patterns.length ? withFound(ctx, found.patterns) : ctx;
  const topic = known.plan!.days[day - 1]!.topic;
  const pairs =
    topic?.pair && PAIR_PATTERNS.has(topic.pattern)
      ? ((await db('coach_pair_phrases', {
          p_target: course.target,
          p_source: course.source,
          p_words: topic.pair,
        })) as PairPhrases)
      : null;
  const { items } = ctx;
  let built = buildPlanDay({ ...known, items }, day, sessionId, found, pairs);
  // Con 0, 1 o 2 errores, primero las 6 preguntas; después, la práctica de lo que falle.
  if (quiz && !answers && day === 1 && knowsLittle(ctx)) {
    return { phase: 'diagnostic', session_id: sessionId, plan: quiz, base: [] };
  }
  // No hay errores para un día entero: sus próximas palabras.
  if (built.own < COACH_MIN_PATTERN_SESSION) {
    const fresh = (await db('coach_new_words', {
      p_user: userId,
      p_target: course.target,
      p_level: request.level,
      p_limit: 20,
    })) as NewWord[];
    built = buildPlanDay({ ...known, items }, day, sessionId, found, pairs, fresh);
  }
  const { payload } = built;
  if (quiz && !answers && payload.exercises.length < COACH_MIN_PATTERN_SESSION) {
    return { phase: 'diagnostic', session_id: sessionId, plan: quiz, base: [] };
  }
  const clean =
    payload.exercises.length === 0 ||
    (found && found.patterns.length === 0 && built.own === 0 && !payload.newWords);
  if (clean && !answers) throw new CoachStartError('nothing_to_train', 409);
  if (known !== ctx) {
    await db('coach_save_plan', {
      p_user: userId,
      p_week: ctx.plan.week,
      p_summary: {},
      p_days: known.plan!.days.map(({ day, kind, topic_key, topic, reason }) => ({
        day,
        kind,
        topic_key,
        topic,
        reason,
      })),
    });
  }

  const review =
    ctx.plan.days[day - 1]!.kind === 'before_after'
      ? withTitles(
          (await db('coach_week_review', { p_user: userId, p_plan: ctx.plan.id })) as WeekReview,
          course,
        )
      : null;
  const session: PlanSession = clean
    ? {
        ...payload,
        phase: 'clean',
        exercises: [],
        items: {},
        topicOf: {},
        topics: {},
        rankedOf: {},
        review,
      }
    : { ...payload, review };
  const started = (await db('coach_start_plan_day', {
    p_user: userId,
    p_session_id: sessionId,
    p_plan: ctx.plan.id,
    p_day: day,
    p_tz: timeZone,
    p_diagnostic: answers?.length ?? 0,
    p_payload: session,
  })) as { session_id: string; payload: PlanSession; reused: boolean };
  const wrong = answers?.filter((a) => !a.correct).length ?? 0;
  return {
    ...started.payload,
    session_id: started.session_id,
    reused: started.reused,
    ...(answers && !started.reused
      ? {
          found: {
            errors: ctx.counts.to_train + wrong,
            right: answers.length - wrong,
            of: answers.length,
            rows: foundRows(known),
          },
        }
      : {}),
  };
}

const extraContext = (
  db: CoachDb,
  userId: string,
  timeZone: string | null,
  /** Desde dónde va su camino. null: el que tiene guardado. */
  level: string | null,
) =>
  db('coach_extra_context', {
    p_user: userId,
    p_tz: timeZone,
    p_level: level,
  }) as Promise<ExtraMaterials>;

/** Lo mismo que armaría la sesión, para que el botón nunca prometa algo que no hay. */
async function extraLeft(db: CoachDb, userId: string, timeZone: string | null) {
  const next = buildExtra(await extraContext(db, userId, timeZone, null), userId);
  if (!next) return null;
  return next.exercises.some((e) => !next.items[e.id]?.new) ? 'errors' : 'words';
}

/** «Seguir entrenando»: la sesión, o 'none' si hoy ya no quedan errores ni palabras nuevas. */
export type ExtraStartResponse =
  (PlanSession & { session_id: string; reused: boolean }) | { phase: 'none' };

/**
 * Una sesión suelta después del día de hoy. Sólo con Plus y con el día hecho: lo vuelve a comprobar la base
 * (coach_start_extra). Una ya empezada se retoma aunque Plus haya vencido.
 */
export async function startExtra(
  db: CoachDb,
  userId: string,
  {
    sessionId,
    timeZone,
    level,
  }: { sessionId: string; timeZone: string | null; level: string | null },
): Promise<ExtraStartResponse> {
  if ((await db('coach_plan_enabled', { p_user: userId })) !== true) {
    throw new CoachStartError('plan_off', 409);
  }
  const where = { p_user: userId, p_session_id: sessionId, p_tz: timeZone };
  type Started = { session_id: string; payload: PlanSession; reused?: boolean };
  const open = (await db('coach_open_extra', where)) as Started | null;
  if (open) return { ...open.payload, session_id: open.session_id, reused: true };

  const ready = await syncPlan(db, userId, timeZone);
  if (!ready.plus) throw new CoachStartError('plus_only', 403);
  if (!ready.plan || !hasPlan(ready) || ready.done_today === 0) {
    throw new CoachStartError('plan_pending', 409);
  }
  const payload = buildExtra(await extraContext(db, userId, timeZone, level), sessionId);
  if (!payload) return { phase: 'none' };
  const started = (await db('coach_start_extra', {
    ...where,
    p_payload: { ...payload, review: null },
  })) as Started;
  return { ...started.payload, session_id: started.session_id, reused: started.reused === true };
}

function withTitles(review: WeekReview, course: CoachCourse): WeekReview {
  return {
    ...review,
    topics: review.topics.map((t) =>
      'pattern' in t.topic ? { ...t, title: topicCopy(t.key, t.topic, course).title } : t,
    ),
  };
}

/** El informe de una semana suya; sin `planId`, la actual (aviso de fin de la prueba de Plus). */
export async function weekReview(
  db: CoachDb,
  userId: string,
  planId?: string,
): Promise<WeekReview | null> {
  const ctx = (await db('coach_plan_context', {
    p_user: userId,
    p_tz: null,
    p_materials: false,
  })) as PlanContext;
  if (!ctx.plan || !hasPlan(ctx)) return null;
  const review = (await db('coach_week_review', {
    p_user: userId,
    p_plan: planId ?? ctx.plan.id,
  })) as WeekReview;
  // Una semana que no es suya (o de otro curso) no trae nada.
  if (planId && !review.week) return null;
  return withTitles(review, courseOf(ctx));
}
