import { cosmeticById, type CosmeticItem } from '@shared/cosmetics';
import { isForSale } from '@shared/polyLooks';
import type { PolyProductId } from '@shared/polyPacks';

import type { PolyPackOffer } from '../buyPolys';
import { forSale } from './packs';

/** Para qué le faltan Polys. El precio sale del catálogo o de la oferta del servidor, no de la ruta. */
export type Goal =
  | { kind: 'item'; item: CosmeticItem; price: number }
  | { kind: 'streak'; days: number; price: number };

/** Lo que pide la ruta: `?item=skin-pirate` o `?goal=streak`. */
export interface GoalRequest {
  item?: string;
  goal?: string;
}

/** undefined en cada dato mientras carga; null si no se pudo saber. */
export interface GoalFacts {
  balance: number | null | undefined;
  owned: ReadonlySet<string> | null | undefined;
  onSale: ReadonlySet<string> | null;
  repair: { lost_streak: number; price: number } | null | undefined;
}

/**
 * La meta, sólo si todavía tiene sentido: el artículo existe, se vende, no lo tiene y no le alcanza, o la
 * racha se puede recuperar y no le alcanza. null: la pantalla va sin meta. undefined: todavía no se sabe.
 */
export function resolveGoal(request: GoalRequest, facts: GoalFacts): Goal | null | undefined {
  const { balance, owned, onSale, repair } = facts;
  const short = (goal: Goal) => (balance! < goal.price ? goal : null);
  if (request.item) {
    const item = cosmeticById(request.item);
    if (!item || !isForSale(item, onSale)) return null;
    if (balance === null || owned === null) return null;
    if (balance === undefined || owned === undefined) return undefined;
    return owned.has(item.id) ? null : short({ kind: 'item', item, price: item.price! });
  }
  if (request.goal === 'streak') {
    if (balance === null || repair === null) return null;
    if (balance === undefined || repair === undefined) return undefined;
    return short({ kind: 'streak', days: repair.lost_streak, price: repair.price });
  }
  return null;
}

/** El pack más chico que alcanza sumado al saldo. null si no llega ni el más grande. */
export const smallestFit = (
  packs: readonly PolyPackOffer[],
  balance: number,
  price: number,
): PolyProductId | null => packs.find((p) => balance + p.polys >= price)?.productId ?? null;

/** El pack elegido al entrar con una meta: el que alcanza o, si no llega ninguno, el más grande. */
export function goalPack(
  packs: readonly PolyPackOffer[],
  balance: number,
  price: number,
): PolyProductId | null {
  const buyable = packs.some(forSale) ? packs.filter(forSale) : packs;
  return smallestFit(buyable, balance, price) ?? buyable.at(-1)?.productId ?? null;
}
