import { useSyncExternalStore } from 'react';

import { forceAllowed } from '@/features/experiments/force';

import type { CoachDay, CoachHomeOn, PlanDayKind } from './api';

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

export function simulatedHome({ day, doneToday, free, plus, intro }: Simulation): CoachHomeOn {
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
    supported: true,
    plus,
    trial_limit: 2,
    trial_remaining: free,
    started: true,
    counts: { to_train: 33, got_it: 5, mastered: 16, from_lessons: 21, from_ranked: 12 },
    today: {
      status: doneToday ? 'done' : days[day - 1]!.locked ? 'locked' : 'ready',
      day,
      canAdvance: doneToday && ![3, 5, 7].includes(day) && !days[day - 1]!.locked,
    },
    plan: {
      id: 'simulado',
      week: 1,
      intro: intro ? { errors: 33, lessons: 21, ranked: 12, topics: 3 } : null,
      days,
    },
  };
}
