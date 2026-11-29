/**
 * Economía diaria de Polys v2 (50 / 50 / 50). Fuente única de los valores: la base los replica en
 * public.poly_daily_config() (supabase/pending/20270119120000_polys_economy_v2.sql) y
 * supabase/tests/polysV2.test.mjs compara ambos lados. Diseño: docs/POLYS_ECONOMY_V2_DESIGN.md.
 *
 * Tres presupuestos diarios (lecciones, Ranked, misiones) y un tope de 150 sobre los tres. Es lo
 * único que ve el usuario. Fuera de esos presupuestos (y sin mostrarse como tal) siguen el cofre del
 * día y los hitos únicos (unidad, rango, racha, logros, compartir, invitaciones, bienvenida).
 * Plus no cambia ningún tope.
 */

export const POLY_BUCKETS = ['lessons', 'ranked', 'missions'] as const;
export type PolyBucket = (typeof POLY_BUCKETS)[number];

export type MissionSlot = 'learn' | 'compete' | 'combo';
export type MissionMetric =
  | 'lessons'
  | 'perfect'
  | 'review'
  | 'minutes'
  | 'ranked_play'
  | 'ranked_win';

export interface MissionGoal {
  metric: MissionMetric;
  target: number;
}

export interface MissionTemplate {
  readonly id: string;
  readonly goals: readonly Readonly<MissionGoal>[];
}

export const POLYS_DAILY = {
  caps: { lessons: 50, ranked: 50, missions: 50, total: 150 },
  lessons: {
    /** Primera vez que se completa cada lección (repetirla no paga). */
    newLesson: 10,
    /** Cada repaso, hasta reviewsPerDay por día (dentro del presupuesto de lecciones). */
    review: 5,
    reviewsPerDay: 2,
  },
  ranked: {
    /** Partida válida terminada. */
    match: 5,
    /** Extra si la ganaste (dentro del mismo presupuesto). */
    winBonus: 1,
    /** Respuestas propias mínimas para que la partida cuente. */
    minAnswers: 3,
    /** Duración mínima (una victoria por abandono inmediato del rival no cuenta). */
    minSeconds: 20,
    /** Partidas pagas por día contra el mismo rival humano. */
    maxPerOpponentPerDay: 3,
  },
  /** Ganancias que se miran hacia atrás en cada sincronización. */
  lookbackDays: 7,
  missions: {
    rewards: { learn: 10, compete: 10, combo: 30 },
    learn: [
      { id: 'lessons_2', goals: [{ metric: 'lessons', target: 2 }] },
      { id: 'lessons_3', goals: [{ metric: 'lessons', target: 3 }] },
      { id: 'perfect_1', goals: [{ metric: 'perfect', target: 1 }] },
      { id: 'review_1', goals: [{ metric: 'review', target: 1 }] },
      { id: 'minutes_10', goals: [{ metric: 'minutes', target: 10 }] },
    ],
    compete: [
      { id: 'ranked_2', goals: [{ metric: 'ranked_play', target: 2 }] },
      { id: 'ranked_3', goals: [{ metric: 'ranked_play', target: 3 }] },
      { id: 'ranked_win_1', goals: [{ metric: 'ranked_win', target: 1 }] },
    ],
    combo: [
      {
        id: 'combo_2_2',
        goals: [
          { metric: 'lessons', target: 2 },
          { metric: 'ranked_play', target: 2 },
        ],
      },
      {
        id: 'combo_3_3',
        goals: [
          { metric: 'lessons', target: 3 },
          { metric: 'ranked_play', target: 3 },
        ],
      },
      {
        id: 'combo_2_3',
        goals: [
          { metric: 'lessons', target: 2 },
          { metric: 'ranked_play', target: 3 },
        ],
      },
      {
        id: 'combo_3_2',
        goals: [
          { metric: 'lessons', target: 3 },
          { metric: 'ranked_play', target: 2 },
        ],
      },
      {
        id: 'combo_perfect_2',
        goals: [
          { metric: 'perfect', target: 1 },
          { metric: 'ranked_play', target: 2 },
        ],
      },
    ],
  },
} as const satisfies {
  caps: Record<PolyBucket | 'total', number>;
  missions: {
    rewards: Record<MissionSlot, number>;
    learn: readonly MissionTemplate[];
    compete: readonly MissionTemplate[];
    combo: readonly MissionTemplate[];
  };
  [key: string]: unknown;
};

/**
 * ¿La combinada «domina» a una misión? Para cada meta de `other` con una métrica que la combinada
 * también mide, la combinada pide al menos lo mismo. Así completar la combinada no obliga a repetir
 * nada para la otra. Métricas que la combinada no mide no la condicionan.
 */
export function comboDominates(combo: MissionTemplate, other: MissionTemplate): boolean {
  return other.goals.every((g) => {
    const same = combo.goals.find((c) => c.metric === g.metric);
    return !same || same.target >= g.target;
  });
}

/** Combinadas válidas para un par (aprender, competir), en el orden del catálogo. */
export function comboCandidates(
  learn: MissionTemplate,
  compete: MissionTemplate,
): MissionTemplate[] {
  return POLYS_DAILY.missions.combo.filter(
    (c) => comboDominates(c, learn) && comboDominates(c, compete),
  );
}
