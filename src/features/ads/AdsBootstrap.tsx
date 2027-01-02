import { useEffect } from 'react';
import { AppState } from 'react-native';

import { useAuth } from '@/features/auth/AuthProvider';
import { useLearningSummary } from '@/features/learning/hooks';
import { useEntitlements } from '@/features/plus/entitlements';
import { useMyProfile, useMyRankedGamesPlayed } from '@/features/profile/hooks';

import { resolveAdsEligibility } from './eligibility';
import {
  adsController,
  adsEnabled,
  adsStore,
  prepareInterstitial,
  setAdsGraceProgress,
  setAdsUser,
} from './index';

/**
 * Conecta la elegibilidad del usuario con el ciclo de anuncios. No dibuja nada.
 * Se monta sólo si `adsEnabled` (Fase 1: builds de desarrollo en iOS/Android).
 *
 * - Plus y Sin publicidad vienen del servidor (useEntitlements: get_energy / get_entitlements); el
 *   cliente no puede otorgárselos.
 * - Mientras algo no se sabe, no hay anuncios ni formulario de consentimiento.
 */
export function AdsBootstrap() {
  const { session } = useAuth();
  const profile = useMyProfile();
  const entitlements = useEntitlements();
  const plus = entitlements.isPlus;
  // noAds ya combina Plus y Sin publicidad (shared/plus.ts).
  const adFree = entitlements.noAds;
  const signedIn = Boolean(session);
  const onboarded = profile.data
    ? Boolean(profile.data.profile.onboarding_completed_at)
    : undefined;

  const eligibility = resolveAdsEligibility({
    adsEnabled,
    signedIn,
    onboarded: signedIn ? onboarded : undefined,
    plus: signedIn ? plus : undefined,
    adFree: signedIn ? adFree : undefined,
  });

  // En este orden: primero la elegibilidad (arranca UMP) y después «cuenta lista», así quien espera
  // para pedir ATT (trackingGate.ts) nunca ve la cuenta lista con la elegibilidad vieja.
  const accountReady = signedIn && onboarded === true;
  useEffect(() => {
    void adsController.setEligibility(eligibility);
    if (adsStore.getState().accountReady !== accountReady) adsStore.setState({ accountReady });
  }, [eligibility, accountReady]);

  // La cuenta va en el pedido del video recompensado (verificación del servidor, admob-ssv).
  const userId = session?.user.id ?? null;
  useEffect(() => setAdsUser(userId), [userId]);

  // Gracia del intersticial: sin anuncios hasta sumar 2 entre lecciones y partidas de Ranked (pacing.ts).
  const lessonsCompleted = useLearningSummary().data?.lessons_completed;
  const rankedPlayed = useMyRankedGamesPlayed(signedIn).data;
  useEffect(
    () =>
      setAdsGraceProgress(
        signedIn ? lessonsCompleted : undefined,
        signedIn ? rankedPlayed : undefined,
      ),
    [signedIn, lessonsCompleted, rankedPlayed],
  );

  // Si este componente deja de estar montado, nadie confirma la elegibilidad: no hay anuncios.
  useEffect(() => () => void adsController.setEligibility('unknown'), []);

  // Al volver a la app: si UMP o el SDK fallaron (p. ej. sin red) se reintenta, y si el intersticial
  // está por tocar se deja cargado (o se cambia el que venció mientras tanto).
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (state !== 'active') return;
      void adsController.retryIfFailed();
      prepareInterstitial();
    });
    return () => sub.remove();
  }, []);

  return null;
}
