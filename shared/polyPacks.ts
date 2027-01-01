/**
 * Packs de Polys que se compran con dinero real (consumibles de App Store / Google Play, vía
 * RevenueCat). Fuente única: la base los replica en public.poly_iap_packs()
 * (supabase/migrations/20270120130000_poly_iap.sql) y un test compara ambos lados.
 *
 * `polys` es lo que recibe el usuario (ya incluye el bonus: el % es sólo la etiqueta). Los PRECIOS
 * no están acá: los da la tienda, localizados por país (los USD son los precios base que se cargan
 * en App Store Connect y Play Console). Diseño y pasos manuales: docs/POLY_PURCHASES.md.
 */

export interface PolyPack {
  /** Identificador del producto en App Store Connect, Play Console y RevenueCat. */
  productId: string;
  /** Polys que se acreditan por cada compra. */
  polys: number;
  /** Etiqueta «+N% extra» (0 = sin etiqueta). */
  bonusPct: number;
  /** Precio base en USD (sólo referencia para cargar en las tiendas; la app muestra el de la tienda). */
  usd: number;
  /** El recomendado («Recomendado»). */
  popular?: boolean;
  /** Se dibuja con el cofre del tesoro. */
  chest?: boolean;
}

export const POLY_PACKS = [
  { productId: 'polygo_polys_200', polys: 200, bonusPct: 0, usd: 0.99 },
  { productId: 'polygo_polys_650', polys: 650, bonusPct: 8, usd: 2.99 },
  { productId: 'polygo_polys_1150', polys: 1150, bonusPct: 15, usd: 4.99, popular: true },
  { productId: 'polygo_polys_2400', polys: 2400, bonusPct: 20, usd: 9.99 },
  { productId: 'polygo_polys_5000', polys: 5000, bonusPct: 25, usd: 19.99, chest: true },
] as const satisfies readonly PolyPack[];

export type PolyProductId = (typeof POLY_PACKS)[number]['productId'];

export const POLY_PRODUCT_IDS: readonly PolyProductId[] = POLY_PACKS.map((p) => p.productId);

/** Polys de un producto (undefined si no es un pack de Polys). */
export function polysForProduct(productId: string): number | undefined {
  return POLY_PACKS.find((p) => p.productId === productId)?.polys;
}
