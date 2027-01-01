import { POLY_PACKS, type PolyProductId } from '@shared/polyPacks';

import type { PolyPackOffer } from '../buyPolys';

/** El que se recomienda y queda elegido al entrar. */
export const RECOMMENDED: PolyProductId = POLY_PACKS.find((p) => 'popular' in p)!.productId;

/** Los cinco, sin precio: lo que se ve mientras la tienda responde. */
export const PACKS_WITHOUT_PRICES: readonly PolyPackOffer[] = POLY_PACKS.map((p) => ({
  ...p,
  priceString: null,
  price: null,
  currencyCode: null,
}));

export const forSale = (pack: PolyPackOffer) => pack.priceString !== null;

/** «Rinde más»: el que da más Polys por unidad de dinero. null si falta un precio o hay empate. */
export function bestValue(packs: readonly PolyPackOffer[]): PolyProductId | null {
  const currency = packs[0]?.currencyCode;
  if (!currency || packs.some((p) => !p.price || p.price <= 0 || p.currencyCode !== currency)) {
    return null;
  }
  const sorted = [...packs].sort((a, b) => b.polys / b.price! - a.polys / a.price!);
  const [first, second] = sorted;
  if (!first || !second) return null;
  const tie = first.polys / first.price! - second.polys / second.price! < 1e-9;
  return tie ? null : first.productId;
}

/** El pack elegido al entrar. Si ninguno tiene precio todavía (o no hay tienda), el recomendado. */
export function defaultPack(packs: readonly PolyPackOffer[]): PolyProductId {
  const priced = packs.filter(forSale);
  if (!priced.length || priced.some((p) => p.productId === RECOMMENDED)) return RECOMMENDED;
  return priced[0]!.productId;
}

/** El pack cuyo dibujo acompaña a una cantidad acreditada (al recuperar varias compras se suman). */
export const packForAmount = (polys: number): PolyProductId =>
  [...POLY_PACKS].reverse().find((p) => p.polys <= polys)?.productId ?? POLY_PACKS[0].productId;
