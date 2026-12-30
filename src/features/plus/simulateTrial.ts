import { useSyncExternalStore } from 'react';

import { forceAllowed } from '@/features/experiments/force';
import { onAccountChange } from '@/lib/accountChange';

import type { StoreOffer, StorePlan } from './store';

/**
 * La prueba gratis simulada (panel interno, sólo development y preview). Los 7 días todavía no están
 * cargados en las tiendas, así que de verdad no se puede probar: con esto puesto la compra no abre la
 * tienda, no cobra, no cambia la cuenta y no manda eventos.
 */
export type TrialSimulation = 'available' | 'unavailable';

let current: TrialSimulation | null = null;
const listeners = new Set<() => void>();

export function setTrialSimulation(sim: TrialSimulation | null) {
  if (!forceAllowed()) return;
  current = sim;
  listeners.forEach((l) => l());
}

onAccountChange(() => setTrialSimulation(null));

export const simulatingTrial = () => current !== null;

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

export const useTrialSimulation = (): TrialSimulation | null =>
  useSyncExternalStore(
    subscribe,
    () => current,
    () => null,
  );

const sample = (id: 'monthly' | 'annual' | 'remove_ads', price: number): StorePlan => ({
  packageId: `sim_${id}`,
  productId: `sim_${id}`,
  priceString: `US$${price}`,
  price,
  currencyCode: 'USD',
  trialDays: null,
});

/** Los planes de la tienda (o de ejemplo, si acá no hay tienda) con o sin los 7 días. */
export function simulatedOffer(real: StoreOffer | null, sim: TrialSimulation): StoreOffer {
  const trialDays = sim === 'available' ? 7 : null;
  return {
    monthly: { ...(real?.monthly ?? sample('monthly', 4.99)), trialDays },
    annual: { ...(real?.annual ?? sample('annual', 29.99)), trialDays },
    removeAds: real?.removeAds ?? sample('remove_ads', 2.99),
  };
}
