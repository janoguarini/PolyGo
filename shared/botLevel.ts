import { stableHash } from './botIdentities';
import { TIERS, type TierId } from './ranking';

/** Niveles de XP posibles de un rival de práctica según su rango: a más rango, más alto. */
export const BOT_LEVELS: Record<TierId, readonly [min: number, max: number]> = {
  bronze: [2, 20],
  silver: [10, 28],
  gold: [18, 38],
  platinum: [26, 48],
  emerald: [36, 58],
  diamond: [46, 70],
  master: [58, 84],
  grandmaster: [70, 99],
};

/** Cuánto pesa estar arriba o abajo dentro del rango; el resto varía en cada partida. */
const PROGRESS_WEIGHT = 0.55;
/** El último rango no tiene techo: se cuenta como si midiera esto. */
const TOP_TIER_SPAN = 600;

/**
 * Nivel de un rival de práctica para UNA partida. Sale de su ELO y de una semilla (id de la partida +
 * nombre): el mismo en todas las pantallas de esa partida, distinto en la siguiente. Sólo presentación.
 */
export function botLevelFor(seed: string, rating: number): number {
  const elo = Math.max(0, rating);
  const index = TIERS.filter((tier) => elo >= tier.minRating).length - 1;
  const tier = TIERS[index]!;
  const end = TIERS[index + 1]?.minRating ?? tier.minRating + TOP_TIER_SPAN;
  const progress = Math.min(1, (elo - tier.minRating) / (end - tier.minRating));
  const luck = (stableHash(seed) % 1000) / 999;
  const [min, max] = BOT_LEVELS[tier.id];
  return Math.round(
    min + (max - min) * (PROGRESS_WEIGHT * progress + (1 - PROGRESS_WEIGHT) * luck),
  );
}
