/**
 * La prueba gratis de Plus (lógica pura, sin el SDK). Los días y si a la persona le corresponde los dice la
 * tienda, por cada plan. Si algo no se sabe, no hay prueba: nunca se promete.
 */
import type { StoreOffer, StorePlan } from './store';

/** Días antes del cobro en que se avisa. */
export const TRIAL_NOTICE_DAYS = 2;
const DAY_MS = 86_400_000;

const UNIT_DAYS: Record<string, number> = { DAY: 1, WEEK: 7, MONTH: 30, YEAR: 365 };

export const periodDays = (unit: string | undefined, value: number | undefined): number | null => {
  const days = UNIT_DAYS[String(unit).toUpperCase()];
  return days && value && value > 0 ? days * value : null;
};

/** Lo que importa del producto de RevenueCat (PurchasesStoreProduct). */
export interface TrialProduct {
  introPrice?: {
    price: number;
    cycles: number;
    periodUnit: string;
    periodNumberOfUnits: number;
  } | null;
  defaultOption?: {
    freePhase: { billingPeriod: { unit: string; value: number } } | null;
  } | null;
}

/**
 * Días gratis de un producto para ESTA persona, o null.
 * - iOS: la oferta introductoria a precio 0, y sólo si la tienda confirmó que le corresponde (es una por
 *   grupo de suscripción: vale para uno de los dos planes).
 * - Android: Google Play sólo entrega la fase gratis a quien le corresponde.
 */
export function trialDaysOf(product: TrialProduct, os: string, eligible: boolean): number | null {
  if (os === 'android') {
    const p = product.defaultOption?.freePhase?.billingPeriod;
    return p ? periodDays(p.unit, p.value) : null;
  }
  const intro = product.introPrice;
  if (!eligible || !intro || intro.price !== 0) return null;
  return periodDays(intro.periodUnit, intro.periodNumberOfUnits * Math.max(1, intro.cycles));
}

/** Los días gratis que se pueden prometer en una invitación (sin elegir plan todavía). */
export const offerTrialDays = (offer: StoreOffer | null | undefined): number | null =>
  offer?.monthly?.trialDays ?? offer?.annual?.trialDays ?? null;

/** Fechas de la línea de tiempo de un plan con prueba. `remindIn`: null si es muy corta para avisar. */
export function trialTimeline(plan: Pick<StorePlan, 'trialDays'>, now: Date) {
  const days = plan.trialDays;
  if (!days) return null;
  return {
    days,
    remindIn: days > TRIAL_NOTICE_DAYS ? days - TRIAL_NOTICE_DAYS : null,
    chargeOn: new Date(now.getFullYear(), now.getMonth(), now.getDate() + days),
  };
}

/** Una prueba en curso, según la tienda. */
export interface ActiveTrial {
  endsAt: string;
  /** false: canceló; no se le habla de cobro. */
  willRenew: boolean;
  productId: string;
}

/** Lo que importa de CustomerInfo. */
export interface TrialCustomer {
  entitlements: {
    active: Record<
      string,
      | {
          periodType: string;
          expirationDate: string | null;
          willRenew: boolean;
          productIdentifier: string;
        }
      | undefined
    >;
  };
}

export function activeTrialOf(
  info: TrialCustomer | null | undefined,
  entitlement: string,
): ActiveTrial | null {
  const e = info?.entitlements.active[entitlement];
  if (!e || String(e.periodType).toUpperCase() !== 'TRIAL' || !e.expirationDate) return null;
  return { endsAt: e.expirationDate, willRenew: e.willRenew, productId: e.productIdentifier };
}

/** ¿Toca avisar que se termina? Desde 2 días antes y hasta el cobro; nunca si canceló. */
export function trialEnding(trial: ActiveTrial | null | undefined, now: number): boolean {
  if (!trial?.willRenew) return false;
  const left = Date.parse(trial.endsAt) - now;
  return left > 0 && left <= TRIAL_NOTICE_DAYS * DAY_MS;
}

/** Cuándo mandar el aviso: 2 días antes, a una hora razonable (10 a 20 h) y todavía a tiempo. */
export function trialNoticeAt(trial: ActiveTrial | null | undefined, now: Date): Date | null {
  if (!trial?.willRenew) return null;
  const end = new Date(trial.endsAt);
  const at = new Date(end.getTime() - TRIAL_NOTICE_DAYS * DAY_MS);
  if (at.getHours() < 10) at.setHours(10, 0, 0, 0);
  else if (at.getHours() >= 20) at.setHours(19, 0, 0, 0);
  return at.getTime() > now.getTime() ? at : null;
}
