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
  INTRO_ELIGIBILITY_STATUS,
  type PurchasesPackage,
  type PurchasesPromotionalOffer,
  type PurchasesStoreProduct,
} from 'react-native-purchases';

import { STORE_ENTITLEMENTS } from '@shared/storeEntitlements';

import { track } from '@/lib/analytics';
import { requireSupabase } from '@/lib/supabase';

import {
  offerErrorReason,
  outcomeOfError,
  storeErrorDetails,
  type OfferState,
  type PurchaseOutcome,
  type PurchaseResult,
  type RestoreOutcome,
  type StorePlan,
} from './store';
import {
  REMOVE_ADS_PACKAGE,
  RETENTION_OFFERS,
  REVENUECAT_PUBLIC_KEYS,
  STORE_PRODUCTS,
} from './storeConfig';
import { activeTrialOf, trialDaysOf, type ActiveTrial } from './trial';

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

/** La cuenta con la que está identificado el SDK (sigue ahí después de cerrar sesión). */
let configuredFor: string | null = null;
/** ¿Hay una cuenta con la sesión iniciada? Sin ella no se compra ni se reporta nada a RevenueCat. */
let signedIn = false;
/** Purchases.configure se llama una sola vez por arranque; después se cambia de cuenta con logIn. */
let sdkConfigured = false;
let configuring: Promise<void> | null = null;

/**
 * Configura el SDK para la cuenta (o cambia de cuenta). Idempotente; lo llama PurchasesBootstrap al
 * iniciar sesión. Nunca lanza: si falla, las compras quedan «no disponibles» y se reintenta después.
 */
export function identifyPurchaser(userId: string): Promise<void> {
  if (!storeSupported()) return Promise.resolve();
  signedIn = true;
  if (configuredFor === userId) return configuring ?? Promise.resolve();
  const previous = configuring ?? Promise.resolve();
  configuring = previous
    .then(async () => {
      if (!sdkConfigured) {
        Purchases.configure({ apiKey: publicKey()!, appUserID: userId });
        sdkConfigured = true;
      } else {
        // De la cuenta anterior directo a esta: sin pasar por un anónimo (forgetPurchaser).
        await Purchases.logIn(userId);
      }
      configuredFor = userId;
    })
    .catch((e: unknown) => {
      // Si no se pudo pasar a esta cuenta, el SDK sigue con la anterior: no se compra ni se reporta
      // nada hasta reintentar (el próximo identifyPurchaser).
      if (configuredFor !== userId) signedIn = false;
      if (__DEV__) console.warn('RevenueCat: no se pudo configurar', e);
      track('store_sdk_error', {
        step: sdkConfigured ? 'log_in' : 'configure',
        ...storeErrorDetails(e),
      });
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
    if (!signedIn || configuredFor === null) return null;
    const storefront = await Purchases.getStorefront();
    return storefront?.countryCode ?? null;
  } catch {
    return null;
  }
}

/**
 * Al cerrar sesión. NO se llama a Purchases.logOut(): crearía un cliente anónimo nuevo en RevenueCat
 * ($RCAnonymousID) por cada salida, que queda huérfano si después se entra a una cuenta existente, y
 * inflaba los clientes del panel. El SDK se queda con la última cuenta hasta el próximo inicio de
 * sesión, que cambia directo con logIn(nuevoId). Mientras no haya sesión no se compra (purchaserReady)
 * ni se reportan anuncios (purchaserSignedIn): nada queda a nombre de la cuenta anterior.
 */
export async function forgetPurchaser(): Promise<void> {
  signedIn = false;
}

/**
 * Después de borrar la cuenta (el servidor ya borró su cliente en RevenueCat): acá sí se suelta la
 * cuenta con logOut. Si el SDK siguiera con ese id, al volver la app a primer plano lo consultaría y
 * RevenueCat volvería a crear el cliente de una cuenta que ya no existe. Nunca lanza.
 */
export async function releaseDeletedPurchaser(): Promise<void> {
  signedIn = false;
  if (configuring) await configuring;
  if (!sdkConfigured || configuredFor === null) return;
  configuredFor = null;
  try {
    await Purchases.logOut();
  } catch {
    // Ya anónimo: no importa.
  }
}

/** ¿El SDK está identificado con una cuenta que tiene la sesión iniciada? (sin esperar). */
export function purchaserSignedIn(): boolean {
  return storeSupported() && signedIn && configuredFor !== null;
}

/** ¿El SDK está configurado para una cuenta? Espera la configuración en curso (no lanza). */
export async function purchaserReady(): Promise<boolean> {
  if (!storeSupported()) return false;
  if (configuring) await configuring;
  return signedIn && configuredFor !== null;
}

function planOf(
  pkg: PurchasesPackage | null | undefined,
  eligible: ReadonlySet<string> = new Set(),
): StorePlan | null {
  if (!pkg) return null;
  return {
    packageId: pkg.identifier,
    productId: pkg.product.identifier,
    priceString: pkg.product.priceString,
    price: pkg.product.price,
    currencyCode: pkg.product.currencyCode,
    pricePerMonthString: pkg.product.pricePerMonthString ?? null,
    trialDays: trialDaysOf(pkg.product, Platform.OS, eligible.has(pkg.product.identifier)),
  };
}

/** iOS: a qué planes les corresponde la prueba para esta cuenta de App Store. Si no se sabe, a ninguno. */
async function trialEligible(plans: (PurchasesPackage | null)[]): Promise<ReadonlySet<string>> {
  const ids = plans.flatMap((p) => (p?.product.introPrice ? [p.product.identifier] : []));
  if (Platform.OS !== 'ios' || ids.length === 0) return new Set();
  try {
    const found = await Purchases.checkTrialOrIntroductoryPriceEligibility(ids);
    return new Set(
      ids.filter(
        (id) => found[id]?.status === INTRO_ELIGIBILITY_STATUS.INTRO_ELIGIBILITY_STATUS_ELIGIBLE,
      ),
    );
  } catch {
    return new Set();
  }
}

const packages = new Map<string, PurchasesPackage>();

/** Planes y precios de la tienda para esta cuenta y país. */
export async function getPlusOffer(): Promise<OfferState> {
  if (!storeSupported()) return { status: 'unavailable' };
  try {
    if (configuring) await configuring;
    if (!signedIn || configuredFor === null) return { status: 'unavailable' };
    const offerings = await Purchases.getOfferings();
    const current = offerings.current;
    if (!current) {
      track('store_offer_loaded', { offering: null, products: '' });
      return { status: 'unavailable' };
    }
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
    // Diagnóstico (App Store 2.1(b)): qué productos entregó la tienda en este país y cuenta.
    track('store_offer_loaded', {
      offering: current.identifier,
      products: current.availablePackages.map((p) => p.product.identifier).join(','),
      monthly: Boolean(monthly),
      annual: Boolean(annual),
      remove_ads: Boolean(removeAds),
    });
    const eligible = await trialEligible([monthly, annual]);
    const offer = {
      monthly: planOf(monthly, eligible),
      annual: planOf(annual, eligible),
      removeAds: planOf(removeAds),
    };
    if (!offer.monthly && !offer.annual && !offer.removeAds) return { status: 'unavailable' };
    return { status: 'available', offer };
  } catch (e) {
    // En desarrollo, el motivo real (p. ej. productos que App Store todavía no entrega) sale en la
    // terminal de expo start.
    if (__DEV__) console.warn('RevenueCat getOfferings:', e);
    track('store_offer_error', storeErrorDetails(e));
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
): Promise<PurchaseResult> {
  const failed = (outcome: PurchaseOutcome): PurchaseResult => ({ outcome, trial: false });
  // Nunca comprar mientras el SDK cambia de cuenta (logIn en curso) o sin sesión: la compra quedaría a
  // nombre de la cuenta anterior. Se espera a que termine; si no quedó lista, no se abre la tienda.
  if (!(await purchaserReady())) {
    track('store_purchase_error', { product_id: plan.productId, code: 'sdk_not_ready' });
    return failed('error');
  }
  const pkg = packages.get(plan.packageId);
  if (!pkg) {
    track('store_purchase_error', { product_id: plan.productId, code: 'package_not_loaded' });
    return failed('error');
  }
  let trial = false;
  try {
    const { customerInfo } = await Purchases.purchasePackage(pkg);
    trial = wants === 'plus' && activeTrialOf(customerInfo, STORE_ENTITLEMENTS.plus) !== null;
  } catch (e) {
    track('store_purchase_error', { product_id: plan.productId, ...storeErrorDetails(e) });
    return failed(outcomeOfError(e));
  }
  // La tienda ya la aceptó y RevenueCat lo validó: desde acá nunca se informa un fallo. Si el servidor no
  // responde, queda «confirmando» (el webhook y confirmPlusSoon lo completan).
  const confirmed = await syncEntitlementsWithServer();
  if (!confirmed) track('store_sync_failed', { product_id: plan.productId, wants });
  return { outcome: confirmed?.[wants] ? 'success' : 'confirming', trial };
}

/**
 * La prueba gratis en curso de la cuenta (fecha del cobro y si sigue en pie), o null si no hay. Lanza si la
 * tienda no responde: no saber no es lo mismo que no tener.
 */
export async function getActiveTrial(): Promise<ActiveTrial | null> {
  if (!storeSupported()) return null;
  if (!(await purchaserReady())) throw new Error('store_not_ready');
  return activeTrialOf(await Purchases.getCustomerInfo(), STORE_ENTITLEMENTS.plus);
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
    if (Platform.OS === 'ios' && storeSupported() && purchaserSignedIn()) {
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
    // En la prueba gratis no se ofrece: todavía no pagó nada.
    if (await getActiveTrial()) return null;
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
