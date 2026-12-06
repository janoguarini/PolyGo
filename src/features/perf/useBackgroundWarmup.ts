import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import type { ImageSourcePropType } from 'react-native';

import { prefetchImages } from './prefetchImages';

import {
  foxDefeat,
  foxVictory,
  mascotCelebrate,
  mascotChallenge,
  mascotRanked,
  plusFox,
} from '@/design-system/imageData.generated';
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
import { useFriends } from '@/features/friends/api';
import { plusOfferQuery } from '@/features/plus/purchases';
import { avatarPhotoUrl } from '@/lib/avatarPhoto';

/** Pausa antes de precargar: la primera pantalla carga primero (igual que reviewWarmup). */
const IDLE_DELAY_MS = 1500;

/** Tope de fotos de amigos por sesión: alcanza para la lista visible sin gastar datos de más. */
const MAX_FRIEND_PHOTOS = 40;

/** Fotos ya pedidas en esta sesión (la URL lleva ?v=, así una foto nueva se vuelve a bajar). */
const prefetchedPhotos = new Set<string>();

/**
 * Las fotos de perfil de los amigos son lo único que se baja de la red (Storage): todo el arte de la
 * app viene dentro del paquete. Se bajan al caché en disco del teléfono en segundo plano, así Amigos,
 * las misiones y las invitaciones a salas las muestran al instante.
 */
function prefetchFriendPhotos(paths: readonly (string | null)[]) {
  for (const path of paths) {
    if (prefetchedPhotos.size >= MAX_FRIEND_PHOTOS) return;
    const url = avatarPhotoUrl(path);
    if (!url || prefetchedPhotos.has(url)) continue;
    prefetchedPhotos.add(url);
    prefetchImages([url]);
  }
}

/** Zorros de las pantallas principales + arte de perfil, tienda e invitaciones (assets de Metro). */
function metroImages(): ImageSourcePropType[] {
  return [
    // Primero los zorros de Ranked, Amigos, resultados y Plus (incrustados, pero igual hay que
    // decodificarlos): así al entrar a esas pantallas ya están en memoria.
    mascotRanked,
    mascotChallenge,
    mascotCelebrate,
    foxVictory,
    foxDefeat,
    plusFox,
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

  // Misma consulta que la pestaña (useFriends en (tabs)/_layout): no hace otro pedido.
  const friends = useFriends().data;
  useEffect(() => {
    if (!userId || !friends?.length) return;
    // Primero los amigos confirmados y las solicitudes que te llegaron: son los que se ven.
    const order = { friends: 0, incoming: 1, outgoing: 2, none: 3 } as const;
    const paths = [...friends]
      .sort((a, b) => order[a.state] - order[b.state])
      .map((f) => f.avatarPath);
    const timer = setTimeout(() => prefetchFriendPhotos(paths), IDLE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [friends, userId]);
}
