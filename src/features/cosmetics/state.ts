import { COURSE_SKIN_TIER, STREAK_DAYS_FOR } from '@shared/cosmeticRewards';
import type { CosmeticItem } from '@shared/cosmetics';
import { TIERS } from '@shared/ranking';

import { getStrings } from '@/i18n';

import { cosmeticStrings } from './strings';

/**
 * Estado de un cosmético para el jugador, tal como lo decide el servidor (cosmetic_unlocked en
 * 20261222120000_profile_customization). La app lo replica sólo para mostrar: equipar o comprar
 * siempre lo valida la base.
 */
export type CosmeticStatus =
  | { kind: 'equipped' }
  | { kind: 'unlocked' }
  | { kind: 'buy'; price: number }
  | { kind: 'locked'; reason: LockReason; hint: string; progress?: { done: number; goal: number } };

/** Lo que devuelve el servidor sobre el avance hacia las recompensas de racha e idioma. */
export interface RewardProgress {
  /** Mejor racha de la vida (la que usan los hitos). */
  bestStreak: number;
  /** Mejor ELO en el idioma de cada avatar. Ausente en bases sin 20270508120000. */
  courseRatings?: Record<string, number>;
}

/** ELO desde el que se gana el avatar de un idioma (Diamante). */
const COURSE_SKIN_RATING = TIERS.find((t) => t.id === COURSE_SKIN_TIER)!.minRating;

/** Avance de una recompensa de racha o idioma (null si el servidor todavía no respondió). */
export function rewardProgress(
  item: CosmeticItem,
  progress: RewardProgress | undefined,
): { done: number; goal: number } | undefined {
  if (!progress) return undefined;
  if (item.source === 'streak') {
    const goal = STREAK_DAYS_FOR(item.id) ?? 0;
    return goal ? { done: Math.min(progress.bestStreak, goal), goal } : undefined;
  }
  if (item.source === 'course') {
    if (!progress.courseRatings) return undefined;
    const goal = COURSE_SKIN_RATING;
    return { done: Math.min(progress.courseRatings[item.id] ?? 0, goal), goal };
  }
  return undefined;
}

export type LockReason =
  | 'plus'
  | 'referral'
  | 'event'
  | 'rank'
  | 'season'
  | 'streak'
  | 'course'
  | 'level'
  | 'coach'
  | 'missing_art';

export interface CosmeticContext {
  owned: ReadonlySet<string>;
  /** undefined mientras no se sabe: se trata como sin Plus (nunca se muestra desbloqueado de más). */
  plus: boolean | undefined;
  /** Ganó al menos una ranked en su idioma. */
  placed: boolean;
  /** Progreso hacia las recompensas (lo calcula el servidor: sync_cosmetic_rewards). */
  progress?: RewardProgress;
}

export function isUnlocked(item: CosmeticItem, ctx: CosmeticContext): boolean {
  if (!item.available) return false;
  switch (item.source) {
    case 'free':
      return true;
    case 'rank':
      return ctx.placed;
    case 'plus':
      // Quien tuvo Plus se queda los ítems para siempre (quedan en user_cosmetics; 20270213120000).
      return ctx.plus === true || ctx.owned.has(item.id);
    default:
      return ctx.owned.has(item.id);
  }
}

export function cosmeticStatus(
  item: CosmeticItem,
  ctx: CosmeticContext,
  equippedId: string | null,
): CosmeticStatus {
  if (item.id === equippedId && isUnlocked(item, ctx)) return { kind: 'equipped' };
  if (isUnlocked(item, ctx)) return { kind: 'unlocked' };
  const hint = getStrings(cosmeticStrings).unlockHint(item);
  if (!item.available) return { kind: 'locked', reason: 'missing_art', hint };
  if (item.price !== null && !item.retired) return { kind: 'buy', price: item.price };
  switch (item.source) {
    case 'plus':
      return { kind: 'locked', reason: 'plus', hint };
    case 'referral':
      return { kind: 'locked', reason: 'referral', hint };
    case 'event':
      return { kind: 'locked', reason: 'event', hint };
    case 'rank':
      return { kind: 'locked', reason: 'rank', hint };
    case 'level':
    case 'coach':
      return { kind: 'locked', reason: item.source, hint };
    case 'streak':
    case 'course':
      return {
        kind: 'locked',
        reason: item.source,
        hint,
        progress: rewardProgress(item, ctx.progress),
      };
    default:
      return { kind: 'locked', reason: 'season', hint };
  }
}

/** Etiqueta corta del estado para la ficha. */
export function statusLabel(status: CosmeticStatus): string {
  return getStrings(cosmeticStrings).status(status);
}
