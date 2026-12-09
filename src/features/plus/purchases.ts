/**
 * Compras de PolyGo Plus con RevenueCat (react-native-purchases).
 *
 * Reglas:
 * - La identidad es la cuenta PolyGo: el SDK se configura con `appUserID = user.id`, así la
 *   suscripción sigue a la cuenta en cualquier teléfono y se puede restaurar.
 * - El resultado local de una compra NUNCA activa Plus. Después de comprar o restaurar, la app pide
 *   al servidor que sincronice (Edge Function plus-store, que consulta a RevenueCat con su clave
 *   secreta) y vuelve a leer sus derechos (get_entitlements / get_energy). Si el servidor tarda, el
 *   webhook de RevenueCat lo completa igual.
 * - Precios: los de la tienda (localizados). Ver storeConfig.ts.
 * - Sin claves, en web o en Expo Go: «no disponible». Expo Go no trae el módulo nativo y el SDK
 *   mostraría datos simulados, que no se pueden presentar como precios reales.
 */
import Constants, { ExecutionEnvironment } from 'expo-constants';
import { Linking, Platform } from 'react-native';
import Purchases, {
  type PurchasesPackage,
  type PurchasesPromotionalOffer,
  type PurchasesStoreProduct,
} from 'react-native-purchases';

import { track } from '@/lib/analytics';
import { requireSupabase } from '@/lib/supabase';

import {
  offerErrorReason,
  outcomeOfError,
  storeErrorDetails,
  type OfferState,
  type PurchaseOutcome,
  type RestoreOutcome,
  type StorePlan,
} from './store';
import {
  REMOVE_ADS_PACKAGE,
  RETENTION_OFFERS,
  REVENUECAT_PUBLIC_KEYS,
  STORE_PRODUCTS,
} from './storeConfig';

function publicKey(): string | undefined {
  if (Platform.OS === 'ios') return REVENUECAT_PUBLIC_KEYS.ios;
  if (Platform.OS === 'android') return REVENUECAT_PUBLIC_KEYS.android;
  return undefined;
}

/** ¿Esta build puede comprar? (dispositivo con módulo nativo y claves configuradas). */
export function storeSupported(): boolean {
  return (
    (Platform.OS === 'ios' || Platform.OS === 'android') &&
    Constants.executionEnvironment !== ExecutionEnvironment.StoreClient &&
    Boolean(publicKey())
  );
}

let configuredFor: string | null = null;
let configuring: Promise<void> | null = null;

/**
 * Configura el SDK para la cuenta (o cambia de cuenta). Idempotente; lo llama PurchasesBootstrap al
 * iniciar sesión. Nunca lanza: si falla, las compras quedan «no disponibles» y se reintenta después.
 */
export function identifyPurchaser(userId: string): Promise<void> {
  if (!storeSupported() || configuredFor === userId) return configuring ?? Promise.resolve();
  const previous = configuring ?? Promise.resolve();
  configuring = previous
    .then(async () => {
      if (configuredFor === null) {
        Purchases.configure({ apiKey: publicKey()!, appUserID: userId });
      } else {
        await Purchases.logIn(userId);
      }
      configuredFor = userId;
    })
    .catch((e: unknown) => {
      if (__DEV__) console.warn('RevenueCat: no se pudo configurar', e);
    });
  return configuring;
}

/**
 * País de la cuenta de App Store / Google Play (alfa-3 en iOS, alfa-2 en Android), o null si no se
 * puede saber (web, Expo Go, sin claves, SDK sin configurar o sin cuenta de tienda). Nunca lanza.
 */
export async function storeCountry(): Promise<string | null> {
  if (!storeSupported()) return null;
  try {
    await configuring;
    if (configuredFor === null) return null;
    const storefront = await Purchases.getStorefront();
    return storefront?.countryCode ?? null;
  } catch {
    return null;
  }
}

/** Al cerrar sesión: el teléfono deja de estar asociado a la cuenta. */
export async function forgetPurchaser(): Promise<void> {
  if (configuredFor === null) return;
  configuredFor = null;
  try {
    await Purchases.logOut();
  } catch {
    // logOut falla si el usuario ya era anónimo: no importa.
  }
}

/** ¿El SDK está configurado para una cuenta? Espera la configuración en curso (no lanza). */
export async function purchaserReady(): Promise<boolean> {
  if (!storeSupported()) return false;
  if (configuring) await configuring;
  return configuredFor !== null;
}

function planOf(pkg: PurchasesPackage | null | undefined): StorePlan | null {
  if (!pkg) return null;
  return {
    packageId: pkg.identifier,
    productId: pkg.product.identifier,
    priceString: pkg.product.priceString,
    price: pkg.product.price,
    currencyCode: pkg.product.currencyCode,
    pricePerMonthString: pkg.product.pricePerMonthString ?? null,
  };
}

const packages = new Map<string, PurchasesPackage>();

/** Planes y precios de la tienda para esta cuenta y país. */
export async function getPlusOffer(): Promise<OfferState> {
  if (!storeSupported()) return { status: 'unavailable' };
  try {
    if (configuring) await configuring;
    if (configuredFor === null) return { status: 'unavailable' };
    const offerings = await Purchases.getOfferings();
    const current = offerings.current;
    if (!current) return { status: 'unavailable' };
    const byProduct = (id: string) =>
      current.availablePackages.find((p) => p.product.identifier === id) ?? null;
    const monthly = current.monthly ?? byProduct(STORE_PRODUCTS.monthly);
    const annual = current.annual ?? byProduct(STORE_PRODUCTS.annual);
    // «Sin publicidad» es el paquete Lifetime del offering (compra única, entitlement ad_free).
    const removeAds =
      current.lifetime ??
      current.availablePackages.find((p) => p.identifier === REMOVE_ADS_PACKAGE) ??
      byProduct(STORE_PRODUCTS.removeAds);
    packages.clear();
    for (const p of [monthly, annual, removeAds]) if (p) packages.set(p.identifier, p);
    const offer = {
      monthly: planOf(monthly),
      annual: planOf(annual),
      removeAds: planOf(removeAds),
    };
    if (!offer.monthly && !offer.annual && !offer.removeAds) return { status: 'unavailable' };
    return { status: 'available', offer };
  } catch (e) {
    // En desarrollo, el motivo real (p. ej. productos que App Store todavía no entrega) sale en la
    // terminal de expo start.
    if (__DEV__) console.warn('RevenueCat getOfferings:', e);
    return { status: 'error', reason: offerErrorReason(e) };
  }
}

/**
 * Pide al servidor que lea la tienda y actualice los derechos de la cuenta. Devuelve lo que el
 * servidor confirmó, o null si no pudo (el webhook lo completará; la app conserva su último estado).
 */
export async function syncEntitlementsWithServer(): Promise<{
  plus: boolean;
  ad_free: boolean;
} | null> {
  try {
    const { data, error } = await requireSupabase().functions.invoke('plus-store', {
      body: { action: 'sync' },
    });
    if (error || !data) return null;
    const r = data as { plus?: unknown; ad_free?: unknown };
    return { plus: r.plus === true, ad_free: r.ad_free === true };
  } catch {
    return null;
  }
}

/**
 * Compra un paquete del offering. `wants` = el derecho que se espera que el servidor confirme.
 */
export async function purchase(
  plan: StorePlan,
  wants: 'plus' | 'ad_free',
): Promise<PurchaseOutcome> {
  const pkg = packages.get(plan.packageId);
  if (!pkg) {
    track('store_purchase_error', { product_id: plan.productId, code: 'package_not_loaded' });
    return 'error';
  }
  try {
    await Purchases.purchasePackage(pkg);
  } catch (e) {
    track('store_purchase_error', { product_id: plan.productId, ...storeErrorDetails(e) });
    return outcomeOfError(e);
  }
  const confirmed = await syncEntitlementsWithServer();
  return confirmed?.[wants] ? 'success' : 'confirming';
}

/** Restaurar compras (cambio de teléfono, reinstalación). */
export async function restore(): Promise<RestoreOutcome> {
  if (!storeSupported()) return 'error';
  try {
    if (configuring) await configuring;
    await Purchases.restorePurchases();
  } catch (e) {
    return outcomeOfError(e) === 'offline' ? 'offline' : 'error';
  }
  const confirmed = await syncEntitlementsWithServer();
  if (!confirmed) return 'error';
  return confirmed.plus || confirmed.ad_free ? 'restored' : 'nothing';
}

/** Abre la gestión de la suscripción de la tienda (cancelar, cambiar de plan). */
export async function manageSubscription(): Promise<void> {
  try {
    // Sólo iOS tiene hoja nativa; en Android se abre Google Play.
    if (Platform.OS === 'ios' && storeSupported() && configuredFor !== null) {
      await Purchases.showManageSubscriptions();
      return;
    }
  } catch {
    // Se cae al enlace de la tienda.
  }
  await Linking.openURL(
    Platform.OS === 'ios'
      ? 'https://apps.apple.com/account/subscriptions'
      : 'https://play.google.com/store/account/subscriptions',
  );
}

/** Oferta de retención lista para mostrar (precios de la tienda, en la moneda del usuario). */
export interface RetentionOffer {
  productId: string;
  /** Precio con descuento por período («US$2.49»). */
  priceString: string;
  /** Precio normal por período («US$4.99»). */
  regularPriceString: string;
  /** Cuántos períodos dura el descuento (3 meses, 1 año). */
  cycles: number;
  period: 'month' | 'year';
}

let pendingRetention: {
  product: PurchasesStoreProduct;
  promo: PurchasesPromotionalOffer;
} | null = null;

/**
 * Oferta de 50 % para quien está por darse de baja, o null si no corresponde: ya la usó (lo dice el
 * servidor), la tienda no la trae o no la firma (Apple decide la elegibilidad), Android o sin
 * tienda. Con null la app abre la tienda como siempre. Nunca lanza.
 */
export async function getRetentionOffer(productId: string | null): Promise<RetentionOffer | null> {
  pendingRetention = null;
  const offerId = productId ? RETENTION_OFFERS[productId] : undefined;
  // Sólo App Store: Google Play no deja volver a comprar la misma suscripción activa con descuento.
  if (!offerId || !productId || Platform.OS !== 'ios' || !(await purchaserReady())) return null;
  try {
    const { data, error } = await requireSupabase().rpc('get_plus_retention_offer');
    if (error || (data as { eligible?: unknown } | null)?.eligible !== true) return null;
    const [product] = await Purchases.getProducts([productId]);
    const discount = product?.discounts?.find((d) => d.identifier === offerId);
    if (!product || !discount) return null;
    const promo = await Purchases.getPromotionalOffer(product, discount);
    if (!promo) return null;
    pendingRetention = { product, promo };
    return {
      productId,
      priceString: discount.priceString,
      regularPriceString: product.priceString,
      cycles: discount.cycles,
      period: discount.periodUnit === 'YEAR' ? 'year' : 'month',
    };
  } catch (e) {
    if (__DEV__) console.warn('RevenueCat oferta de retención:', e);
    return null;
  }
}

/** Acepta la oferta que devolvió getRetentionOffer: la tienda cobra con descuento desde la renovación. */
export async function acceptRetentionOffer(): Promise<PurchaseOutcome> {
  const pending = pendingRetention;
  if (!pending) return 'error';
  try {
    await Purchases.purchaseDiscountedProduct(pending.product, pending.promo);
  } catch (e) {
    track('store_purchase_error', {
      product_id: pending.product.identifier,
      retention: true,
      ...storeErrorDetails(e),
    });
    return outcomeOfError(e);
  }
  pendingRetention = null;
  // Gasta la oferta de la cuenta (una sola vez). Si falla la red, la tienda ya aplicó el descuento.
  try {
    await requireSupabase().rpc('claim_plus_retention_offer', {
      p_product_id: pending.product.identifier,
    });
  } catch {
    // Sin conexión: se pierde el registro, no el descuento.
  }
  const confirmed = await syncEntitlementsWithServer();
  return confirmed?.plus ? 'success' : 'confirming';
}

/**
 * Consulta de la oferta de Plus (precios de la tienda). La comparten el paywall y la precarga en
 * segundo plano (src/features/perf/useBackgroundWarmup.ts): el paywall abre con los precios ya listos.
 */
export const plusOfferQuery = (userId: string) => ({
  queryKey: ['plus', 'offer', userId] as const,
  queryFn: getPlusOffer,
  enabled: storeSupported(),
  staleTime: 10 * 60_000,
  retry: 1,
});
