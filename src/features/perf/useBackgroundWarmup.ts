import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import type { ImageSourcePropType } from 'react-native';

import { prefetchImages } from './prefetchImages';

import { useAuth } from '@/features/auth/AuthProvider';
import {
  BACKGROUND_IMAGES,
  BADGE_IMAGES,
  FRAME_ART,
  RANK_FRAME_ART,
  SKIN_IMAGES,
} from '@/features/cosmetics/assets';
import { coachPatternsQuery } from '@/features/coach/patterns';
import { ownedCosmeticsQuery } from '@/features/cosmetics/api';
import { plusOfferQuery } from '@/features/plus/purchases';

/** Pausa antes de precargar: la primera pantalla carga primero (igual que reviewWarmup). */
const IDLE_DELAY_MS = 1500;

/** Imágenes que no van incrustadas en el bundle (assets de Metro): perfil, tienda e invitaciones. */
function metroImages(): ImageSourcePropType[] {
  return [
    ...Object.values(SKIN_IMAGES),
    ...Object.values(FRAME_ART).map((f) => f.source),
    ...Object.values(RANK_FRAME_ART).map((f) => f.source),
    ...Object.values(BACKGROUND_IMAGES),
    ...Object.values(BADGE_IMAGES),
    require('../../../assets/profile/referrals/invite-hero.webp'),
  ].filter((s): s is ImageSourcePropType => s != null);
}

// Se movió a su propio módulo (sin dependencias pesadas); se re-exporta por compatibilidad.
export { prefetchImages } from './prefetchImages';

/**
 * Precarga en segundo plano, cuando la primera pantalla ya terminó de dibujarse (no compite con
 * ella): las imágenes de perfil y tienda, los precios de Plus (el paywall abre con todo listo) y los
 * patrones del Coach.
 */
export function useBackgroundWarmup() {
  const qc = useQueryClient();
  const userId = useAuth().session?.user.id;
  useEffect(() => {
    if (!userId) return;
    const timer = setTimeout(() => {
      prefetchImages(metroImages());
      // Lo propio de la Tienda: abre con la grilla lista en vez de la pantalla de carga.
      void qc.prefetchQuery(ownedCosmeticsQuery(userId));
      const offer = plusOfferQuery(userId);
      if (offer.enabled) void qc.prefetchQuery(offer);
      // El Coach abre con tus patrones ya listos (la Edge Function clasifica y tarda 2–3 s).
      void qc.prefetchQuery(coachPatternsQuery(userId));
    }, IDLE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [qc, userId]);
}
