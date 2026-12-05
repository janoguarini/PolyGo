import { defineStrings } from '@/i18n';

/**
 * Niveles de la llama de la racha (estilo videojuego): la llama cambia de color y de nombre a medida
 * que la racha crece. Sólo visual: no toca el servidor ni la economía.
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

/** Metas de racha: la primera llega rápido (3 días) para enganchar; después, los hitos de siempre. */
const GOALS = [3, 7, 14, 30, 50, 100, 150, 200, 250, 300, 365] as const;

function isGoal(days: number) {
  return (GOALS as readonly number[]).includes(days) || (days > 365 && days % 100 === 0);
}

function goalAfter(days: number): number {
  const g = GOALS.find((x) => x > days);
  return g ?? (Math.floor(days / 100) + 1) * 100;
}

function goalBefore(days: number): number {
  let prev = 0;
  for (const g of GOALS) if (g < days) prev = g;
  if (days > 365) prev = Math.max(365, Math.floor((days - 1) / 100) * 100);
  return prev;
}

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
  },
});
