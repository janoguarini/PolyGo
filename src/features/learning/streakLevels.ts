import { POLYS } from '@shared/polys';

import { defineStrings } from '@/i18n';

import { STREAK_MILESTONES } from './streak';

/**
 * Niveles de la llama de la racha (estilo videojuego): la llama cambia de color y de nombre a medida
 * que la racha crece. Los niveles son sólo visuales; las metas son los hitos que ya pagan Polys.
 */
export type FlameTierKey = 'spark' | 'fire' | 'blue' | 'violet' | 'gold';

export interface FlameTier {
  key: FlameTierKey;
  /** Primer día de racha con este nivel. */
  min: number;
  color: string;
}

export const FLAME_TIERS: readonly FlameTier[] = [
  { key: 'spark', min: 1, color: '#FB923C' },
  { key: 'fire', min: 7, color: '#EF4444' },
  { key: 'blue', min: 30, color: '#38BDF8' },
  { key: 'violet', min: 100, color: '#C084FC' },
  { key: 'gold', min: 365, color: '#FACC15' },
];

export function flameTier(days: number): FlameTier {
  let tier = FLAME_TIERS[0]!;
  for (const t of FLAME_TIERS) if (days >= t.min) tier = t;
  return tier;
}

export function flameTierIndex(days: number): number {
  return FLAME_TIERS.indexOf(flameTier(days));
}

/**
 * Metas de racha: las mismas del calendario (STREAK_MILESTONES), que en 7, 14, 30, 50, 100 y 365 días
 * pagan Polys (POLYS.streakMilestones, las paga el servidor). Después de 1000, de a 500.
 */
const GOALS: readonly number[] = STREAK_MILESTONES;
const LAST = GOALS[GOALS.length - 1]!;
const STEP_AFTER = 500;

function isGoal(days: number) {
  return GOALS.includes(days) || (days > LAST && days % STEP_AFTER === 0);
}

function goalAfter(days: number): number {
  return GOALS.find((x) => x > days) ?? (Math.floor(days / STEP_AFTER) + 1) * STEP_AFTER;
}

function goalBefore(days: number): number {
  let prev = 0;
  for (const g of GOALS) if (g < days) prev = g;
  if (days > LAST) prev = Math.max(LAST, Math.floor((days - 1) / STEP_AFTER) * STEP_AFTER);
  return prev;
}

/** Polys que paga llegar a esa meta (null si no paga). */
export function goalPolys(days: number): number | null {
  return POLYS.streakMilestones.find((m) => m.days === days)?.polys ?? null;
}

/** El nivel siguiente de la llama y cuántos días faltan (null en el último). */
export function nextFlameTier(days: number): { tier: FlameTier; left: number } | null {
  const next = FLAME_TIERS[flameTierIndex(days) + 1];
  return next ? { tier: next, left: next.min - days } : null;
}

/** Degradé del calendario de racha según el nivel (claro → intenso → oscuro). */
export const FLAME_GRADIENTS: Record<FlameTierKey, readonly [string, string, string]> = {
  spark: ['#FDBA74', '#F97316', '#DC2626'],
  fire: ['#FCA5A5', '#EF4444', '#991B1B'],
  blue: ['#7DD3FC', '#0EA5E9', '#1E40AF'],
  violet: ['#E9D5FF', '#A855F7', '#5B21B6'],
  gold: ['#FDE68A', '#F59E0B', '#B45309'],
};
export interface StreakGoal {
  /** true: hoy se cumplió la meta `goal`. */
  reached: boolean;
  goal: number;
  /** La meta siguiente (si se cumplió hoy, la que viene después). */
  next: number;
  /** Barra: de dónde arranca (ayer) y hasta dónde llega (hoy), de 0 a 1. */
  from: number;
  to: number;
  /** Días que faltan para `goal` (0 si se cumplió hoy). */
  left: number;
}

export function streakGoal(days: number): StreakGoal {
  const reached = isGoal(days);
  const goal = reached ? days : goalAfter(days);
  const prev = goalBefore(goal);
  const span = Math.max(1, goal - prev);
  return {
    reached,
    goal,
    next: reached ? goalAfter(days) : goal,
    from: Math.max(0, (days - 1 - prev) / span),
    to: Math.min(1, (days - prev) / span),
    left: Math.max(0, goal - days),
  };
}

export const streakGameStrings = defineStrings({
  es: {
    tiers: {
      spark: 'Chispa',
      fire: 'Fuego',
      blue: 'Llama azul',
      violet: 'Llama violeta',
      gold: 'Llama dorada',
    } as Record<FlameTierKey, string>,
    nextGoal: 'PRÓXIMA META',
    left: (n: number) => `Te faltan ${n} ${n === 1 ? 'día' : 'días'}`,
    evolves: (name: string) => `Ahí tu llama evoluciona a ${name}`,
    reached: (n: number) => `¡Meta de ${n} días cumplida!`,
    nextAfter: (n: number) => `Siguiente meta: ${n} días`,
    evolved: '¡Tu llama evolucionó!',
    nextLevel: (name: string, n: number) =>
      `Siguiente nivel: ${name} en ${n} ${n === 1 ? 'día' : 'días'}`,
    maxLevel: '¡Nivel máximo!',
  },
  en: {
    tiers: {
      spark: 'Spark',
      fire: 'Blaze',
      blue: 'Blue flame',
      violet: 'Violet flame',
      gold: 'Golden flame',
    } as Record<FlameTierKey, string>,
    nextGoal: 'NEXT GOAL',
    left: (n: number) => `${n} ${n === 1 ? 'day' : 'days'} to go`,
    evolves: (name: string) => `Then your flame evolves into ${name}`,
    reached: (n: number) => `${n}-day goal reached!`,
    nextAfter: (n: number) => `Next goal: ${n} days`,
    evolved: 'Your flame evolved!',
    nextLevel: (name: string, n: number) =>
      `Next level: ${name} in ${n} ${n === 1 ? 'day' : 'days'}`,
    maxLevel: 'Max level!',
  },
  'pt-BR': {
    tiers: {
      spark: 'Faísca',
      fire: 'Fogo',
      blue: 'Chama azul',
      violet: 'Chama violeta',
      gold: 'Chama dourada',
    } as Record<FlameTierKey, string>,
    nextGoal: 'PRÓXIMA META',
    left: (n: number) => `Faltam ${n} ${n === 1 ? 'dia' : 'dias'}`,
    evolves: (name: string) => `Aí sua chama evolui para ${name}`,
    reached: (n: number) => `Meta de ${n} dias cumprida!`,
    nextAfter: (n: number) => `Próxima meta: ${n} dias`,
    evolved: 'Sua chama evoluiu!',
    nextLevel: (name: string, n: number) =>
      `Próximo nível: ${name} em ${n} ${n === 1 ? 'dia' : 'dias'}`,
    maxLevel: 'Nível máximo!',
  },
  it: {
    tiers: {
      spark: 'Scintilla',
      fire: 'Fuoco',
      blue: 'Fiamma blu',
      violet: 'Fiamma viola',
      gold: 'Fiamma d’oro',
    } as Record<FlameTierKey, string>,
    nextGoal: 'PROSSIMO OBIETTIVO',
    left: (n: number) => `Mancano ${n} ${n === 1 ? 'giorno' : 'giorni'}`,
    evolves: (name: string) => `Lì la tua fiamma diventa ${name}`,
    reached: (n: number) => `Obiettivo di ${n} giorni raggiunto!`,
    nextAfter: (n: number) => `Prossimo obiettivo: ${n} giorni`,
    evolved: 'La tua fiamma si è evoluta!',
    nextLevel: (name: string, n: number) =>
      `Prossimo livello: ${name} tra ${n} ${n === 1 ? 'giorno' : 'giorni'}`,
    maxLevel: 'Livello massimo!',
  },
  fr: {
    tiers: {
      spark: 'Étincelle',
      fire: 'Brasier',
      blue: 'Flamme bleue',
      violet: 'Flamme violette',
      gold: 'Flamme dorée',
    } as Record<FlameTierKey, string>,
    nextGoal: 'PROCHAIN OBJECTIF',
    left: (n: number) => `Encore ${n} ${n === 1 ? 'jour' : 'jours'}`,
    evolves: (name: string) => `Là, ta flamme devient ${name}`,
    reached: (n: number) => `Objectif de ${n} jours atteint !`,
    nextAfter: (n: number) => `Prochain objectif : ${n} jours`,
    evolved: 'Ta flamme a évolué !',
    nextLevel: (name: string, n: number) =>
      `Niveau suivant : ${name} dans ${n} ${n === 1 ? 'jour' : 'jours'}`,
    maxLevel: 'Niveau maximum !',
  },
});
