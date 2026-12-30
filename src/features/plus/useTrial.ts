import { useQuery } from '@tanstack/react-query';
import { router, useSegments } from 'expo-router';
import { useEffect } from 'react';

import { useAuth } from '@/features/auth/AuthProvider';
import { deviceStorage } from '@/lib/secureStorage';

import { usePlus } from './api';
import { getActiveTrial, plusOfferQuery } from './purchases';
import { simulatedOffer, useTrialSimulation } from './simulateTrial';
import { offerTrialDays, trialEnding } from './trial';

/** Días gratis que la tienda le da a esta persona; null: ninguno o no se sabe; undefined: preguntando. */
export function useTrialOfferDays(): number | null | undefined {
  const userId = useAuth().session?.user.id ?? 'anonymous';
  const { data: offer, isLoading } = useQuery(plusOfferQuery(userId));
  const sim = useTrialSimulation();
  if (sim) return offerTrialDays(simulatedOffer(null, sim));
  if (isLoading) return undefined;
  return offer?.status === 'available' ? offerTrialDays(offer.offer) : null;
}

export const trialKey = (userId: string) => ['plus', 'trial', userId] as const;

/** La prueba en curso, según la tienda. Sólo se pregunta con Plus activo. */
export function useActiveTrial() {
  const userId = useAuth().session?.user.id;
  const plus = usePlus();
  return useQuery({
    queryKey: trialKey(userId ?? 'anonymous'),
    queryFn: getActiveTrial,
    enabled: Boolean(userId && plus === true),
    staleTime: 10 * 60_000,
  });
}

const seenKey = (endsAt: string) => `polygo.trial-notice.${Date.parse(endsAt)}`;
export const markTrialNoticeSeen = (endsAt: string) =>
  deviceStorage.setItem(seenKey(endsAt), '1').catch(() => {});

/** Dos días antes del cobro, una sola vez, al abrir la app con una pestaña a la vista. */
export function useTrialNotice(enabled: boolean) {
  const trial = useActiveTrial().data;
  const onTabs = useSegments()[0] === '(tabs)';
  useEffect(() => {
    if (!enabled || !onTabs || !trial || !trialEnding(trial, Date.now())) return;
    let alive = true;
    const timer = setTimeout(() => {
      void deviceStorage
        .getItem(seenKey(trial.endsAt))
        .catch(() => '1')
        .then((seen) => {
          if (alive && !seen) router.push('/trial-reminder');
        });
    }, 600);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [enabled, onTabs, trial]);
}
