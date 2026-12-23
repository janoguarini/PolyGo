/**
 * Compra de Polys con dinero real (consumibles de App Store / Google Play vía RevenueCat).
 * Diseño: docs/POLY_PURCHASES.md.
 *
 * Reglas (como Plus, src/features/plus/purchases.ts):
 * - El resultado local de la compra NUNCA acredita Polys. Después de pagar, la app pide al servidor
 *   que sincronice (Edge Function plus-store): el servidor lee las compras en la API de RevenueCat con
 *   su clave secreta y las acredita en la base, una vez cada una. La app no manda cantidades ni precios.
 * - Si el servidor no responde (red, base caída), la compra NO se pierde ni se duplica: RevenueCat la
 *   guarda, el webhook la acredita después y la app vuelve a sincronizar al abrir la tienda.
 * - Precios: los de la tienda (localizados), nunca los del código.
 */
import Purchases, { PRODUCT_CATEGORY, type PurchasesStoreProduct } from 'react-native-purchases';

import { POLY_PACKS, POLY_PRODUCT_IDS, type PolyPack, type PolyProductId } from '@shared/polyPacks';

import { outcomeOfError, storeErrorDetails } from '@/features/plus/store';
import { purchaserReady } from '@/features/plus/purchases';
import { track } from '@/lib/analytics';
import { requireSupabase } from '@/lib/supabase';

export interface PolyPackOffer extends PolyPack {
  productId: PolyProductId;
  /** Precio localizado de la tienda («US$ 4.99», «$ 5.299,00»…). null = no disponible en la tienda. */
  priceString: string | null;
  /** Precio numérico y moneda de la tienda: sólo para el evento de compra de Meta. */
  price: number | null;
  currencyCode: string | null;
}

export type PolyPacksState =
  | { status: 'available'; packs: PolyPackOffer[] }
  /** Esta build o dispositivo no puede comprar (web, Expo Go, sin claves). */
  | { status: 'unavailable'; packs: PolyPackOffer[] }
  | { status: 'error'; reason: 'network' | 'store'; packs: PolyPackOffer[] };

const products = new Map<string, PurchasesStoreProduct>();

const withoutPrices = (): PolyPackOffer[] =>
  POLY_PACKS.map((p) => ({ ...p, priceString: null, price: null, currencyCode: null }));

/** Los 5 packs con el precio real de la tienda (en el país y la moneda del usuario). */
export async function loadPolyPacks(): Promise<PolyPacksState> {
  if (!(await purchaserReady())) return { status: 'unavailable', packs: withoutPrices() };
  try {
    const list = await Purchases.getProducts(
      [...POLY_PRODUCT_IDS],
      PRODUCT_CATEGORY.NON_SUBSCRIPTION,
    );
    products.clear();
    for (const p of list) products.set(p.identifier, p);
    const packs = POLY_PACKS.map((p) => ({
      ...p,
      priceString: products.get(p.productId)?.priceString ?? null,
      price: products.get(p.productId)?.price ?? null,
      currencyCode: products.get(p.productId)?.currencyCode ?? null,
    }));
    if (packs.every((p) => p.priceString === null)) return { status: 'unavailable', packs };
    return { status: 'available', packs };
  } catch (e) {
    if (__DEV__) console.warn('RevenueCat getProducts (Polys):', e);
    const reason = outcomeOfError(e) === 'offline' ? 'network' : 'store';
    return { status: 'error', reason, packs: withoutPrices() };
  }
}

/** Lo que el servidor confirmó al sincronizar: Polys acreditadas ahora y saldo final. */
export interface PolysSyncResult {
  credited: number;
  balance: number | null;
}

/**
 * Pide al servidor que acredite las compras de Polys confirmadas por la tienda (idempotente).
 * null si no respondió: la compra sigue a salvo en RevenueCat y se acredita después.
 */
export async function syncPolyPurchases(): Promise<PolysSyncResult | null> {
  try {
    const { data, error } = await requireSupabase().functions.invoke('plus-store', {
      body: { action: 'sync' },
    });
    if (error || !data) return null;
    const polys = (data as { polys?: { polys?: unknown; balance?: unknown } | null }).polys;
    return {
      credited: typeof polys?.polys === 'number' ? polys.polys : 0,
      balance: typeof polys?.balance === 'number' ? polys.balance : null,
    };
  } catch {
    return null;
  }
}

export type BuyPolysOutcome =
  /** La tienda cobró y el servidor ya acreditó los Polys. */
  | { status: 'success'; polys: number; balance: number | null }
  /** La tienda cobró pero el servidor todavía no confirmó: se acreditan solos en breve. */
  | { status: 'confirming' }
  | { status: 'cancelled' | 'pending' | 'offline' | 'not_allowed' | 'unavailable' | 'error' };

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Compra un pack: hoja de pago nativa → (sólo si la tienda confirmó) sincronización con el servidor,
 * con hasta 3 intentos. Éxito sólo cuando el saldo del servidor subió lo del pack (lo haya acreditado
 * esta sincronización o el webhook justo antes).
 */
export async function buyPolyPack(
  productId: PolyProductId,
  balanceBefore: number | null,
): Promise<BuyPolysOutcome> {
  const product = products.get(productId);
  const pack = POLY_PACKS.find((p) => p.productId === productId);
  if (!product || !pack) {
    track('store_purchase_error', { product_id: productId, code: 'product_not_loaded' });
    return { status: 'unavailable' };
  }
  // Igual que Plus: no comprar mientras el SDK cambia de cuenta.
  if (!(await purchaserReady())) {
    track('store_purchase_error', { product_id: productId, code: 'sdk_not_ready' });
    return { status: 'unavailable' };
  }
  try {
    await Purchases.purchaseStoreProduct(product);
  } catch (e) {
    track('store_purchase_error', { product_id: productId, ...storeErrorDetails(e) });
    const outcome = outcomeOfError(e);
    // success/confirming no pueden venir de un error; store_problem usa el texto de error de Polys.
    return {
      status:
        outcome === 'success' || outcome === 'confirming' || outcome === 'store_problem'
          ? 'error'
          : outcome,
    };
  }
  for (const delay of [0, 1500, 3000]) {
    if (delay) await wait(delay);
    const result = await syncPolyPurchases();
    if (!result) continue;
    const grew =
      result.balance !== null &&
      balanceBefore !== null &&
      result.balance - balanceBefore >= pack.polys;
    if (result.credited >= pack.polys || grew) {
      return { status: 'success', polys: pack.polys, balance: result.balance };
    }
  }
  return { status: 'confirming' };
}
