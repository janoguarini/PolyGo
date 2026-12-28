/**
 * Aviso de venta («¡Ka-ching!») para el dueño de PolyGo: una push con sonido de caja registradora cada
 * vez que alguien se suscribe a Plus, compra «Sin publicidad» o compra Polys. La arma plus-store con el
 * webhook de RevenueCat (sólo después de sincronizar bien la cuenta) y la manda a los teléfonos de
 * SALES_ALERT_USER_IDS. Lógica pura: la prueban los tests y la usa la Edge Function (store.generated.js).
 *
 * Cuentan las ventas nuevas: INITIAL_PURCHASE (suscripción pagada), NON_RENEWING_PURCHASE (Polys o «Sin
 * publicidad») y la primera vez que se cobra una prueba (RENEWAL con is_trial_conversion). El inicio de
 * una prueba avisa, pero dice que todavía no se cobró. Las demás renovaciones, cancelaciones y
 * vencimientos no suenan. TEST (el botón «Send test event» de RevenueCat) manda una de prueba.
 */
import { polysForProduct } from './polyPacks';

/** Quién recibe los avisos de venta: janitogap (el mismo UID que el panel de superadmin). */
export const SALES_ALERT_USER_IDS: readonly string[] = ['267762e4-8145-4e48-900b-9b14ccefb59b'];

/** Canal de Android con el sonido de caja (lo crea la app sólo en la cuenta de janitogap). */
export const SALES_CHANNEL_ID = 'sales-kching';
/** Archivo de sonido incluido en la app (expo-notifications → sounds en app.json). */
export const SALES_SOUND = 'kching.wav';

export interface SaleAlert {
  kind: 'subscription' | 'trial' | 'polys' | 'remove_ads' | 'test';
  title: string;
  body: string;
}

const PLAN_NAMES: Record<string, string> = {
  polygo_plus_monthly: 'PolyGo Plus mensual',
  polygo_plus_annual: 'PolyGo Plus anual',
  polygo_remove_ads: 'Sin publicidad',
};

/** Bandera a partir del código de país (AR → 🇦🇷). */
function flag(country: unknown): string {
  if (typeof country !== 'string' || !/^[A-Za-z]{2}$/.test(country)) return '';
  const base = 0x1f1e6;
  const up = country.toUpperCase();
  return String.fromCodePoint(base + up.charCodeAt(0) - 65, base + up.charCodeAt(1) - 65);
}

/** «USD 4,99» (formato argentino, con la moneda en que pagó la persona). */
function money(amount: unknown, currency: unknown): string {
  if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0) return '';
  const cur = typeof currency === 'string' && currency ? currency.toUpperCase() : 'USD';
  const value = amount.toLocaleString('es-AR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${cur} ${value}`;
}

const nf = (n: number) => n.toLocaleString('es-AR');

/** El aviso para un webhook de RevenueCat, o null si el evento no es una venta nueva. */
export function saleAlertFromWebhook(body: unknown): SaleAlert | null {
  const event = (body as { event?: Record<string, unknown> } | null)?.event;
  if (!event || typeof event !== 'object') return null;
  const type = event.type;
  const sandbox = event.environment === 'SANDBOX' ? '🧪 Sandbox · ' : '';

  if (type === 'TEST') {
    return {
      kind: 'test',
      title: '💸 Venta de prueba',
      body: 'Así te va a sonar cada venta de PolyGo.',
    };
  }
  const converted = type === 'RENEWAL' && event.is_trial_conversion === true;
  if (type !== 'INITIAL_PURCHASE' && type !== 'NON_RENEWING_PURCHASE' && !converted) return null;

  // Android manda «producto:plan base»; nos quedamos con el producto.
  const productId = typeof event.product_id === 'string' ? event.product_id.split(':')[0]! : '';
  const paid =
    money(event.price_in_purchased_currency, event.currency) || money(event.price, 'USD');
  const where = flag(event.country_code);
  const tail = [paid, where].filter(Boolean).join(' · ');
  const polys = polysForProduct(productId);

  if (polys !== undefined) {
    return {
      kind: 'polys',
      title: '💸 Compra de Polys',
      body: `${sandbox}${nf(polys)} Polys${tail ? ` · ${tail}` : ''}`,
    };
  }
  if (productId === 'polygo_remove_ads') {
    return {
      kind: 'remove_ads',
      title: '💸 Compra: Sin publicidad',
      body: `${sandbox}Compra única${tail ? ` · ${tail}` : ''}`,
    };
  }
  const plan = PLAN_NAMES[productId] ?? 'PolyGo Plus';
  if (event.period_type === 'TRIAL') {
    return {
      kind: 'trial',
      title: '🎁 Empezó una prueba gratis',
      body: `${sandbox}${plan} · Todavía no se cobró nada${where ? ` · ${where}` : ''}`,
    };
  }
  return {
    kind: 'subscription',
    title: converted ? '💸 Una prueba pasó a pago' : '💸 Nueva suscripción',
    body: `${sandbox}${plan}${tail ? ` · ${tail}` : ''}`,
  };
}
