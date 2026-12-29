/**
 * Arreglar un error al terminar una Ranked (coach-patterns, action 'start' con kind 'fix'). Un solo error
 * por partida y siempre gratis: no abre el análisis de la partida, no gasta una sesión, no marca un día del
 * plan ni suma racha. El resultado se guarda como cualquier ejercicio del Coach y vuelve otro día.
 */
import { courseKey, type CoachCourse } from './coachKits';
import { CLASSIFIER_VERSION, PATTERN_COURSES } from './coachPatterns';
import type { SessionItem } from './coachPlan';
import { rankedExercises, type RankedMistake } from './coachSession';
import { classifyPendingRanked, CoachStartError, type CoachDb, type TopicData } from './coachStart';
import { coachText } from './coachText';
import type { Exercise } from './exercises';

export interface FixCandidate extends RankedMistake {
  item_id: string;
  battle_id: string;
  failed_at: string;
  unit: string | null;
  key: string | null;
  topic_key: string | null;
  topic: TopicData | null;
  word_ids: string[] | null;
  fails: number | null;
}

export interface FixPayload {
  phase: 'fix';
  exercises: Exercise[];
  items: Record<string, SessionItem>;
  topicOf: Record<string, string>;
  topics: Record<string, TopicData>;
  rankedOf: Record<string, number>;
}

export type FixResponse = (FixPayload & { session_id: string }) | { phase: 'none' };

const ID = 'fix-1';

/** El error para arreglar: primero las frases, en el orden de la partida. Sin Plus llega uno solo. */
export function buildFix(
  mistakes: readonly FixCandidate[],
  fill: readonly { text: string; translation: string }[],
  seed: string,
  course: CoachCourse,
): FixPayload | null {
  const text = coachText(course.source);
  const order = [
    ...mistakes.filter((m) => m.kind === 'sentence'),
    ...mistakes.filter((m) => m.kind !== 'sentence'),
  ];
  const [built] = rankedExercises(order, seed, text, 1, fill, true, course.target);
  const m = order.find((x) => x.id === built?.mistakeId);
  if (!built || !m) return null;
  const key = m.key ?? `${m.kind}:${m.item_id}`;
  return {
    phase: 'fix',
    exercises: [{ ...built.exercise, id: ID, position: 1 }],
    items: {
      [ID]: {
        key,
        unit: m.unit ?? key,
        origin: 'ranked',
        word_ids: m.word_ids ?? [],
        prompt: m.prompt,
        given: m.given,
        expected: m.expected,
        battle_id: m.battle_id,
        opponent: m.opponent,
        failed_at: m.failed_at,
        fails: m.fails ?? 1,
      },
    },
    topicOf: m.topic_key ? { [ID]: m.topic_key } : {},
    topics: m.topic_key && m.topic ? { [m.topic_key]: m.topic } : {},
    rankedOf: { [ID]: m.id },
  };
}

export async function startRankedFix(
  db: CoachDb,
  userId: string,
  request: { sessionId: string; battleId: string; timeZone: string | null },
): Promise<FixResponse> {
  const { sessionId, battleId } = request;
  if ((await db('coach_plan_enabled', { p_user: userId })) !== true) return { phase: 'none' };
  const found = (await db('coach_course', { p_user: userId })) as
    { target: string; source: string } | { target: string; source: string }[];
  const course = Array.isArray(found) ? found[0]! : found;
  if (!PATTERN_COURSES.includes(courseKey(course))) return { phase: 'none' };

  // El error pasa a la lista del Coach ya con su tema: así cuenta y vuelve como cualquier otro.
  await classifyPendingRanked(db, userId, course);
  await db('coach_save_items', {
    p_user: userId,
    p_version: CLASSIFIER_VERSION,
    p_last: 0,
    p_items: [],
    p_tz: request.timeZone,
  });
  const data = (await db('coach_battle_fix', { p_user: userId, p_battle: battleId })) as
    | { session_id: string; payload: FixPayload | null }
    | { mistakes: FixCandidate[]; fill: { text: string; translation: string }[] };
  if ('session_id' in data) {
    // Ya la hizo (o venció): no se ofrece dos veces.
    return data.payload ? { ...data.payload, session_id: data.session_id } : { phase: 'none' };
  }
  const payload = buildFix(data.mistakes, data.fill, sessionId, course);
  if (!payload) return { phase: 'none' };
  const saved = (await db('coach_start_fix', {
    p_user: userId,
    p_session_id: sessionId,
    p_battle: battleId,
    p_payload: payload,
  })) as { session_id: string; payload: FixPayload | null };
  if (!saved.payload) throw new CoachStartError('session_closed', 409);
  return { ...saved.payload, session_id: saved.session_id };
}
