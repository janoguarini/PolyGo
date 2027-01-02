/**
 * Fuente única de verdad del sistema competitivo.
 * La usan la app (para mostrar) y el servidor de partidas (para liquidar).
 * Cambiar un valor acá cambia las reglas en ambos lados: documentarlo en docs/RANKING_SYSTEM.md.
 */

export const RATING_CONFIG = {
  /**
   * Todos arrancan "sin posicionar" con este rating oculto. Mientras no ganen ninguna partida,
   * perder o empatar no lo mueve; la primera victoria los posiciona en Bronce III (~115).
   */
  initialRating: 100,
  ratingFloor: 100,
  /**
   * K base: una partida pareja mueve ~16 antes del multiplicador del rango del jugador
   * (TierDefinition.winMultiplier / lossMultiplier): abajo se gana más de lo que se pierde y arriba al
   * revés, como en los juegos competitivos. Ver docs/RANKING_SYSTEM.md.
   */
  kFactor: 32,
  /**
   * Anti-farming: multiplicador de K según cuántas partidas ranked se jugaron
   * contra el mismo rival en las últimas 24 h (contando la actual).
   */
  repeatOpponentWindowHours: 24,
  repeatOpponentMultipliers: [
    { fromMatch: 1, multiplier: 1 },
    { fromMatch: 3, multiplier: 0.5 },
    { fromMatch: 5, multiplier: 0 },
  ],
} as const;

export type TierId =
  'bronze' | 'silver' | 'gold' | 'platinum' | 'emerald' | 'diamond' | 'master' | 'grandmaster';

export type Division = 'III' | 'II' | 'I';

export interface TierDefinition {
  id: TierId;
  name: string;
  /** Rating mínimo (inclusive) para estar en este tier. */
  minRating: number;
  /** Si tiene divisiones III → II → I. */
  hasDivisions: boolean;
  /** Multiplica lo que se GANA en este rango (antes de redondear). */
  winMultiplier: number;
  /** Multiplica lo que se PIERDE en este rango (antes de redondear). */
  lossMultiplier: number;
}

/**
 * Ordenados de menor a mayor. Los mínimos son números redondos para que también lo sean las divisiones: de
 * 100 puntos hasta Oro y de 200 desde Platino. A medida que se sube, se gana menos y se pierde más: en
 * Bronce una victoria pareja da +26 y una derrota −8; en Gran Maestro, +7 y −36 (una derrota borra cinco
 * victorias). El % de victorias para no bajar pasa de 24 % (Bronce) a 83 % (GM).
 * Espejo en SQL: public.rank_tiers() (supabase/pending/20270520120000_rank_round_numbers.sql), de donde leen
 * ranked_rating_after, rank_step, season_tier_floor, admin.tier_index, rush_writing y las recompensas; y los
 * umbrales de los logros peak_*.
 */
export const TIERS: readonly TierDefinition[] = [
  tier('bronze', 'Bronce', 0, true, 1.6, 0.5),
  tier('silver', 'Plata', 400, true, 1.3, 0.75),
  tier('gold', 'Oro', 700, true, 1.1, 0.95),
  tier('platinum', 'Platino', 1000, true, 1, 1.05),
  tier('emerald', 'Esmeralda', 1600, true, 0.9, 1.4),
  tier('diamond', 'Diamante', 2200, true, 0.75, 1.9),
  tier('master', 'Maestro', 2800, false, 0.55, 2.2),
  tier('grandmaster', 'Gran Maestro', 3400, false, 0.45, 2.25),
];

function tier(
  id: TierId,
  name: string,
  minRating: number,
  hasDivisions: boolean,
  winMultiplier: number,
  lossMultiplier: number,
): TierDefinition {
  return { id, name, minRating, hasDivisions, winMultiplier, lossMultiplier };
}

/** ELO mínimo de un rango. */
export function tierMinRating(id: TierId): number {
  return TIERS.find((t) => t.id === id)!.minRating;
}

/** Bronce no tiene límite inferior real; sus divisiones se calculan desde este piso visual. */
const BRONZE_DIVISION_BASE = 100;
const DIVISIONS: readonly Division[] = ['III', 'II', 'I'];

export interface RankInfo {
  tier: TierDefinition;
  division: Division | null;
  /** Etiqueta lista para mostrar, p. ej. "Plata II" o "Maestro". */
  label: string;
  /** Rating donde empieza el escalón actual (división o tier). */
  stepMin: number;
  /** Rating donde empieza el siguiente escalón; null en el tope. */
  nextStepMin: number | null;
  /** Progreso 0..1 dentro del escalón actual. */
  progress: number;
}

export function getRank(rawRating: number): RankInfo {
  const rating = Math.max(0, Math.floor(rawRating));
  let index = 0;
  for (let i = 0; i < TIERS.length; i++) {
    if (rating >= TIERS[i]!.minRating) index = i;
  }
  const tier = TIERS[index]!;
  const nextTier = TIERS[index + 1] ?? null;

  if (!tier.hasDivisions || !nextTier) {
    return buildRank(tier, null, tier.minRating, nextTier?.minRating ?? null, rating);
  }

  const base = tier.id === 'bronze' ? BRONZE_DIVISION_BASE : tier.minRating;
  const span = (nextTier.minRating - base) / DIVISIONS.length;
  const bounds = DIVISIONS.map((_, i) => Math.round(base + span * i));
  let divIndex = 0;
  for (let i = 0; i < bounds.length; i++) {
    if (rating >= bounds[i]!) divIndex = i;
  }
  const stepMin = divIndex === 0 ? tier.minRating : bounds[divIndex]!;
  const nextStepMin = bounds[divIndex + 1] ?? nextTier.minRating;
  return buildRank(tier, DIVISIONS[divIndex]!, stepMin, nextStepMin, rating);
}

function buildRank(
  tier: TierDefinition,
  division: Division | null,
  stepMin: number,
  nextStepMin: number | null,
  rating: number,
): RankInfo {
  // En Bronce III el escalón visual empieza en 0, pero medimos progreso desde un piso razonable.
  const progressBase =
    tier.id === 'bronze' && division === 'III' ? RATING_CONFIG.ratingFloor : stepMin;
  const progress =
    nextStepMin === null
      ? 1
      : clamp01((rating - progressBase) / Math.max(1, nextStepMin - progressBase));
  return {
    tier,
    division,
    label: division ? `${tier.name} ${division}` : tier.name,
    stepMin,
    nextStepMin,
    progress,
  };
}

export type MatchOutcome = 'win' | 'draw' | 'loss';

export const OUTCOME_SCORE: Record<MatchOutcome, number> = { win: 1, draw: 0.5, loss: 0 };

/** ExpectedScoreA = 1 / (1 + 10^((RatingB - RatingA) / 400)) */
export function expectedScore(ratingA: number, ratingB: number): number {
  return 1 / (1 + Math.pow(10, (ratingB - ratingA) / 400));
}

export function repeatOpponentMultiplier(matchesAgainstOpponentInWindow: number): number {
  let multiplier = 1;
  for (const step of RATING_CONFIG.repeatOpponentMultipliers) {
    if (matchesAgainstOpponentInWindow >= step.fromMatch) multiplier = step.multiplier;
  }
  return multiplier;
}

export interface RatingChangeInput {
  rating: number;
  opponentRating: number;
  outcome: MatchOutcome;
  /** Si ya ganó alguna partida (ver isPlaced). Por defecto true. */
  placed?: boolean;
  /** Partidas contra este rival en la ventana, contando la actual. Por defecto 1. */
  matchesAgainstOpponentInWindow?: number;
}

export interface RatingChange {
  before: number;
  after: number;
  delta: number;
  expected: number;
  kFactor: number;
  /** Multiplicador del rango que se aplicó (winMultiplier si suma, lossMultiplier si resta). */
  tierMultiplier: number;
}

/** Multiplicador del rango de `rating` para un cambio de ese signo (> 0 gana, < 0 pierde). */
export function tierMultiplier(rating: number, sign: number): number {
  const { tier: current } = getRank(rating);
  if (sign > 0) return current.winMultiplier;
  if (sign < 0) return current.lossMultiplier;
  return 1;
}

/**
 * NewRatingA = RatingA + K * M * (ActualScoreA - ExpectedScoreA), redondeado y con piso. M es el
 * multiplicador del rango de A antes de la partida: winMultiplier si suma, lossMultiplier si resta.
 * Sin posicionar, sólo una victoria mueve el rating. Entre rangos distintos ya no es de suma cero:
 * abajo entra rating al sistema y arriba sale, que es lo que hace que subir cueste cada vez más.
 * Espejo en SQL: public.ranked_rating_after.
 */
export function computeRatingChange(input: RatingChangeInput): RatingChange {
  const expected = expectedScore(input.rating, input.opponentRating);
  const kFactor =
    RATING_CONFIG.kFactor * repeatOpponentMultiplier(input.matchesAgainstOpponentInWindow ?? 1);
  const counts = (input.placed ?? true) || input.outcome === 'win';
  const surprise = OUTCOME_SCORE[input.outcome] - expected;
  const multiplier = tierMultiplier(input.rating, surprise);
  const rawDelta = counts ? Math.round(kFactor * multiplier * surprise) : 0;
  const after = Math.max(RATING_CONFIG.ratingFloor, input.rating + rawDelta);
  return {
    before: input.rating,
    after,
    delta: after - input.rating,
    expected,
    kFactor,
    tierMultiplier: multiplier,
  };
}

/** Posicionado = ganó al menos una partida ranked. Antes se muestra "Sin posicionar". */
export function isPlaced(rating: { wins: number }): boolean {
  return rating.wins > 0;
}

function clamp01(n: number): number {
  return Math.min(1, Math.max(0, n));
}
