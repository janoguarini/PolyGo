/**
 * Qué se muestra en «Comprar Polys» con cada pack: el zorro vestido con cosas de la Tienda que se pagan con
 * esos Polys solos, sin contar el saldo. Sólo ids: los precios salen de COSMETICS, así que cambiar uno no
 * deja una promesa falsa (lo cuida polyLooks.test.ts).
 */
import { isCosmeticCompatible } from './cosmeticCompatibility';
import {
  COSMETICS,
  cosmeticById,
  isHiddenCourseItem,
  isSkinId,
  type CosmeticId,
  type CosmeticItem,
} from './cosmetics';
import type { POLY_PACKS } from './polyPacks';

export type PackPolys = (typeof POLY_PACKS)[number]['polys'];

/** En orden de preferencia. Sin avatar, va con el que la persona tiene puesto. */
export const POLY_LOOKS: Record<PackPolys, readonly (readonly CosmeticId[])[]> = {
  200: [['bg_beach'], ['bg_forest'], ['frame_leaf']],
  650: [
    ['skin-explorer', 'bg_aurora'],
    ['skin-arctic', 'bg_mountain'],
    ['skin-ninja', 'frame_crystal'],
  ],
  1150: [
    ['skin-dj', 'bg_neon'],
    ['skin-viking', 'frame_stellar'],
    ['skin-pirate', 'bg_beach'],
  ],
  2400: [
    ['skin-samurai', 'bg_temple', 'frame_stellar'],
    ['skin-pharaoh', 'bg_space', 'frame_stellar'],
    ['skin-dragon', 'bg_space', 'frame_stellar'],
  ],
  5000: [
    ['skin-phoenix', 'bg_galaxy', 'frame_flames'],
    ['skin-titan', 'bg_galaxy', 'frame_diamond'],
    ['skin-omega', 'bg_dimension', 'frame_elite'],
  ],
};

export interface Shopper {
  owned: ReadonlySet<string>;
  /** Lo que la base vende hoy; null mientras no se sabe (vale el catálogo). */
  onSale: ReadonlySet<string> | null;
  avatarId: string | null;
}

/** ¿La Tienda lo vende por Polys? */
export function isForSale(item: CosmeticItem, onSale: ReadonlySet<string> | null): boolean {
  return (
    item.price !== null &&
    item.available &&
    !item.retired &&
    !isHiddenCourseItem(item) &&
    (!onSale || onSale.has(item.id))
  );
}

/**
 * Los artículos que se muestran con un pack: el primer look del que no tiene nada; si ya tiene algo de
 * todos, el artículo más caro que le falta y alcanza con el pack; vacío si no le falta nada.
 */
export function lookFor(polys: number, { owned, onSale, avatarId }: Shopper): CosmeticItem[] {
  const fits = (item: CosmeticItem, avatar: string | null) =>
    isForSale(item, onSale) && !owned.has(item.id) && isCosmeticCompatible(avatar, item.id);

  for (const ids of POLY_LOOKS[polys as PackPolys] ?? []) {
    const items = ids.map((id) => cosmeticById(id)!);
    const avatar = ids.find(isSkinId) ?? avatarId;
    if (items.every((item) => fits(item, avatar))) return items;
  }
  const best = COSMETICS.filter((c) => fits(c, avatarId) && c.price! <= polys).reduce<
    CosmeticItem | undefined
  >((top, c) => (top && top.price! >= c.price! ? top : c), undefined);
  return best ? [best] : [];
}
