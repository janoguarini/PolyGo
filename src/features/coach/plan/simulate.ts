import { useSyncExternalStore } from 'react';

import { forceAllowed } from '@/features/experiments/force';
import { localDateString } from '@/features/learning/api';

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
  intro?: boolean;
  /** Con un cofre de otra semana sin abrir. */
  chest?: boolean;
}

let current: CoachHomeOn | null = null;
const listeners = new Set<() => void>();

export function setSimulation(sim: Simulation | null) {
  if (!forceAllowed()) return;
  current = sim ? simulatedHome(sim) : null;
  listeners.forEach((l) => l());
}

export const simulating = () => current !== null;

export function useSimulatedHome(): CoachHomeOn | null {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => current,
    () => null,
  );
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
const TOPICS: Record<number, string> = {
  1: '«my» en lugar de «mi»',
  2: 'Falta «a» o «an»',
  3: '«my» en lugar de «mi»',
  4: 'El orden: «red car»',
  5: 'Falta «a» o «an»',
};

const daysAgo = (n: number) => localDateString(new Date(Date.now() - n * 86_400_000));

export function simulatedHome({
  day,
  doneToday,
  free,
  plus,
  intro,
  chest,
}: Simulation): CoachHomeOn {
  let left = free;
  const days: CoachDay[] = KINDS.map((kind, i) => {
    const n = i + 1;
    const done = n < day;
    const locked = !plus && !done && left-- <= 0;
    return {
      day: n,
      kind,
      topic_key: TOPICS[n] ? `sim:${n}` : null,
      title: TOPICS[n] ?? null,
      explain: null,
      reason: TOPICS[n]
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
    chest: { polys: 50, frame: true, pending: chest ? { plan: 'simulado', week: 1 } : null },
    supported: true,
    plus,
    trial_limit: 2,
    trial_remaining: free,
    started: true,
    counts: { to_train: 33, got_it: 5, mastered: 16, from_lessons: 21, from_ranked: 12 },
    voice: {
      errors: 33,
      top: { key: 'sim:1', title: TOPICS[1]!, times: 7 },
      escaped_on: day === 3 ? daysAgo(1) : null,
      ready: day > 1 ? 2 : 0,
      ready_on: day > 1 ? daysAgo(1) : null,
    },
    today: {
      status: doneToday ? 'done' : days[day - 1]!.locked ? 'locked' : 'ready',
      day,
      canAdvance: doneToday && plus && ![3, 5, 7].includes(day),
      plusToday: doneToday && !plus && ![3, 5, 7].includes(day),
    },
    plan: {
      id: 'simulado',
      week: 1,
      intro: intro ? { errors: 33, lessons: 21, ranked: 12, topics: 3 } : null,
      days,
    },
  };
}
