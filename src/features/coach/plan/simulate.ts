import { useSyncExternalStore } from 'react';

import { topicCopy, type FoundRow, type PatternTopic } from '@shared/coachPlan';
import type { ChestReward, CoachChest } from '@shared/coachPlanService';
import { COACH_CHEST_REWARDS } from '@shared/cosmeticRewards';

import { forceAllowed } from '@/features/experiments/force';
import { localDateString } from '@/features/learning/api';
import { getInterfaceLanguage } from '@/i18n';
import { onAccountChange } from '@/lib/accountChange';

import type { CoachDay, CoachHomeOn, PlanDayKind, WeekReview } from './api';

/**
 * Estados simulados del Coach para mirarlos en el teléfono (panel interno, sólo development y preview).
 * No tocan datos reales ni mandan eventos: con uno puesto, la pestaña muestra esto y nada se guarda.
 */
export interface Simulation {
  /** Día que toca (1–7). */
  day: number;
  doneToday: boolean;
  free: 0 | 1 | 2;
  plus: boolean;
  /** Con sus errores sin presentar: la primera vez, o 10 nuevos. */
  intro?: boolean;
  news?: boolean;
  /** Con este cofre sin abrir (el número de la persona). */
  chest?: number;
  /** Los que tiene por entrenar. */
  errors?: number;
  /** Todavía la conoce poco: hoy empieza por las 6 preguntas. */
  ask?: boolean;
  /** Sólo palabras sueltas, sin ningún tema. */
  words?: boolean;
  /** Se le escapó ayer. */
  slipped?: boolean;
  /** Ya adelantó un día hoy. */
  advanced?: boolean;
  /** Los nombres más largos, en francés. */
  long?: boolean;
}

let current: CoachHomeOn | null = null;
/** Cómo se llama en el panel. */
let label: string | null = null;
const listeners = new Set<() => void>();

export function setSimulation(sim: Simulation | null, name = '') {
  if (!forceAllowed()) return;
  current = sim ? simulatedHome(sim) : null;
  label = sim ? name : null;
  listeners.forEach((l) => l());
}
// Lo puso para mirar con esa cuenta: con otra parecería su Coach de verdad.
onAccountChange(() => setSimulation(null));

let previews = 0;

/** Con un estado simulado o una vista de ejemplo abierta, nada manda eventos ni guarda. */
export const simulating = () => current !== null || previews > 0;

export function startPreview() {
  previews++;
  return () => void previews--;
}

export const simulatedAsk = () => current?.ask_first === true;

/** Vio sus errores presentados: sólo en la simulación. */
export function simulateSeen() {
  if (!current?.plan) return;
  current = { ...current, news: null, plan: { ...current.plan, intro: null } };
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};

export function useSimulatedHome(): CoachHomeOn | null {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => null,
  );
}

/** El caso puesto, para decirlo en pantalla. Nulo con los datos de verdad. */
export function useSimulationLabel(): string | null {
  return useSyncExternalStore(
    subscribe,
    () => label,
    () => null,
  );
}

/** Un cofre de ejemplo, como lo arma coach_chest. `unknown`: con un premio que esta versión no conoce. */
export function sampleChest(chest: number, unknown = false): CoachChest & { next: ChestReward } {
  const reward = (n: number): ChestReward => ({
    chest: n,
    polys: n > 24 && n % 4 === 0 ? 150 : 50,
    item:
      unknown && n === chest
        ? 'frame_de_una_version_nueva'
        : (COACH_CHEST_REWARDS.find((r) => r.chest === n)?.item ?? null),
  });
  const next = reward(chest);
  const first = chest - ((chest - 1) % 4);
  return {
    polys: next.polys,
    frame: next.item?.startsWith('frame_') ?? false,
    pending: null,
    next,
    month: [0, 1, 2, 3].map((i) => reward(first + i)),
  };
}

/** Un Antes y ahora de ejemplo, con y sin mejora. */
export const sampleReview = (improved: boolean): WeekReview => ({
  phrases: improved
    ? [
        { key: 'a', given: 'Nice to meet you', now: 'Nice to meet you too' },
        { key: 'b', given: 'He is doctor', now: 'He is a doctor' },
        { key: 'c', given: 'I have a car red', now: 'I have a red car' },
      ]
    : [],
  week: 1,
  beaten: improved ? 11 : 0,
  to_train: improved ? 13 : 24,
  topics: [
    {
      key: '1',
      title: 'Te falta el artículo «a»',
      topic: { battle_id: '', opponent: null },
      state: improved ? 2 : 0,
      correct: improved ? 6 : 3,
      total: 6,
      were: 7,
      left: improved ? 2 : 7,
    },
    {
      key: '2',
      title: '«my» en lugar de «mi»',
      topic: { battle_id: '', opponent: null },
      state: 0,
      correct: 3,
      total: 6,
      were: 3,
      left: 3,
    },
  ],
});

const KINDS: PlanDayKind[] = [
  'topic',
  'topic',
  'check',
  'topic',
  'check',
  'mistakes',
  'before_after',
];
interface SampleTopic {
  key: string;
  title: string;
  said: string;
  times: number;
}
type Row = [pattern: string, given: string, expected: string, said: string, times: number];

const EN: Row[] = [
  ['word_order', '', '', 'I have a car red', 5],
  ['en.be_agreement', 'is', 'am', 'I is happy', 3],
  ['en.article', '', 'a', 'He is doctor', 2],
];
const EN_NEWS: Row[] = [
  ['en.be_agreement', 'is', 'are', 'They is my friends', 4],
  ['word_order', '', '', 'We want a house big', 3],
  ['en.article', '', 'a', 'She is cook', 2],
];
const EN_LONG: Row[] = [
  ['en.verb_form', 'go', 'goes', 'She go to school every morning', 4],
  ['en.third_person_s', 'work', 'works', 'My brother work in a hospital', 2],
  ['word_order', '', '', 'I have a car red', 1],
];
/** Con la app en inglés se aprende otro idioma: español. */
const ES: Row[] = [
  ['es.ser_estar', 'soy', 'estoy', 'Hoy soy cansado', 5],
  ['es.gender', 'la', 'el', 'La problema es grande', 3],
  ['es.article', '', 'la', 'Me gusta música', 2],
];
const ES_NEWS: Row[] = [
  ['es.gender', 'el', 'la', 'El mano está fría', 4],
  ['es.ser_estar', 'es', 'está', 'Mi casa es lejos', 3],
  ['es.article', '', 'los', 'Me gustan perros', 2],
];
/** Lo que le preguntaban y lo que puso. */
const WORDS: Record<string, [string, string][]> = {
  es: [
    ['kitchen', 'comedor'],
    ['Thursday', 'martes'],
    ['bread', 'manteca'],
  ],
  en: [
    ['cocina', 'dining room'],
    ['jueves', 'Tuesday'],
    ['pan', 'butter'],
  ],
  pt: [
    ['kitchen', 'sala de jantar'],
    ['Thursday', 'terça-feira'],
    ['bread', 'manteiga'],
  ],
  it: [
    ['kitchen', 'sala da pranzo'],
    ['Thursday', 'martedì'],
    ['bread', 'burro'],
  ],
  fr: [
    ['kitchen', 'salle à manger'],
    ['Thursday', 'mardi'],
    ['bread', 'beurre'],
  ],
};

const language = () => getInterfaceLanguage().slice(0, 2);

/** Los nombres de verdad de cada tema, en el idioma de la app. */
function sampleTopics(which: 'usual' | 'news' | 'long' = 'usual'): SampleTopic[] {
  const source = which === 'long' ? 'fr' : language();
  const spanish = source === 'en';
  const rows =
    which === 'long'
      ? EN_LONG
      : which === 'news'
        ? spanish
          ? ES_NEWS
          : EN_NEWS
        : spanish
          ? ES
          : EN;
  return rows.map(([pattern, given, expected, said, times]) => {
    const pair: PatternTopic['pair'] = given && expected ? [given, expected] : null;
    const topic: PatternTopic = { pattern, pair, example: { given, expected } };
    const course = { target: spanish ? 'es' : 'en', source };
    return { key: `sim:${pattern}`, title: topicCopy(pattern, topic, course).title, said, times };
  });
}

/** Las filas de la presentación. `days`: a qué día va cada una. */
export function sampleRows(
  which: 'usual' | 'news' | 'long' | 'words' = 'usual',
  days = [1, 2, 4],
): FoundRow[] {
  if (which === 'words')
    return (WORDS[language()] ?? WORDS.es!).map(([word, text]) => ({
      title: word,
      wrong: { text, word },
      times: 1,
      day: null,
    }));
  return sampleTopics(which).map((s, i) => ({
    title: s.title,
    wrong: { text: s.said },
    times: s.times,
    day: days[i]!,
  }));
}
/** Qué tema de los tres lleva cada día. */
const TOPIC_OF: Record<number, number> = { 1: 0, 2: 1, 3: 0, 4: 2, 5: 1 };

const daysAgo = (n: number) => localDateString(new Date(Date.now() - n * 86_400_000));

export function simulatedHome({
  day,
  doneToday,
  free,
  plus,
  intro,
  news,
  chest,
  errors = 33,
  ask = false,
  words = false,
  slipped = false,
  advanced = false,
  long = false,
}: Simulation): CoachHomeOn {
  let left: number = free;
  const fresh = errors === 0;
  const topics = words || fresh || ask ? [] : sampleTopics(long ? 'long' : 'usual');
  const rows = sampleRows(words ? 'words' : long ? 'long' : 'usual');
  // En el día 7 vuelve a mirar los de la semana.
  const today = topics[TOPIC_OF[day] ?? 0];
  const days: CoachDay[] = KINDS.map((kind, i) => {
    const n = i + 1;
    const done = n < day;
    const locked = !plus && !done && left-- <= 0;
    const topic = topics[TOPIC_OF[n] ?? 9];
    return {
      day: n,
      kind,
      topic_key: topic?.key ?? null,
      title: topic?.title ?? null,
      explain: null,
      reason: topic
        ? { times: 3, lessons: n === 2 ? 0 : 3, ranked: n === 2 ? 3 : 0, opponent: 'Lucía' }
        : null,
      state: done ? 1 : 0,
      done_on: done ? '2026-12-20' : null,
      correct: done ? 8 : null,
      total: done ? 10 : null,
      locked,
    };
  });
  return {
    enabled: true,
    chest: {
      ...sampleChest(chest ?? 1),
      pending: chest ? { plan: 'simulado', week: 1 } : null,
    },
    supported: true,
    plus,
    trial_limit: 2,
    trial_remaining: free,
    started: true,
    counts: { to_train: errors, got_it: 5, mastered: 16, from_lessons: 21, from_ranked: 12 },
    fresh,
    ask_first: ask,
    focus: words
      ? { ...rows[0]!.wrong!, why: 'today', on: null }
      : today
        ? {
            text: slipped ? topics[2]!.said : today.said,
            why: slipped ? 'escaped' : [3, 5, 7].includes(day) ? 'ready' : 'today',
            on: slipped ? daysAgo(1) : null,
          }
        : null,
    news: news ? { errors: 10, rows: sampleRows('news', [6, 3, 4]) } : null,
    ...(doneToday && plus ? { extra: 'errors' as const } : {}),
    today: {
      status: doneToday ? 'done' : days[day - 1]!.locked ? 'locked' : 'ready',
      day,
      canAdvance: doneToday && plus && !advanced && ![3, 5, 7].includes(day),
      plusToday: doneToday && !plus && ![3, 5, 7].includes(day),
    },
    plan: {
      id: 'simulado',
      week: 1,
      intro: intro ? { errors, lessons: errors, ranked: 0, topics: 3, rows } : null,
      days,
    },
  };
}
