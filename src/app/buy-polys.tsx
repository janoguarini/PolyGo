import { useQueryClient, type QueryClient } from '@tanstack/react-query';
import { router, type Href } from 'expo-router';
import { useMemo } from 'react';

import { useAuth } from '@/features/auth/AuthProvider';
import { useOnSale, useOwnedCosmetics } from '@/features/cosmetics/api';
import { invalidateLearningProgress } from '@/features/learning/invalidate';
import { setPolysBalance, usePolys } from '@/features/polys/api';
import { buyPolyPack, loadPolyPacks, syncPolyPurchases } from '@/features/polys/buyPolys';
import type { Outfit } from '@/features/polys/store/Figure';
import { PolysStore, type StorePort } from '@/features/polys/store/PolysStore';
import { useMyProfile } from '@/features/profile/hooks';
import { track } from '@/lib/analytics';
import { avatarPhotoUrl } from '@/lib/avatarPhoto';
import { metaPurchase } from '@/lib/metaEvents';

/** La tienda de verdad: el pago es de App Store / Google Play y los Polys los acredita el servidor. */
function realPort(qc: QueryClient, userId: string | undefined): StorePort {
  const refresh = (balance: number | null) => {
    if (userId && balance !== null) setPolysBalance(qc, userId, balance);
    void invalidateLearningProgress(qc);
  };
  return {
    load: loadPolyPacks,
    track,
    buy: async (pack, balance) => {
      const outcome = await buyPolyPack(pack.productId, balance);
      if (outcome.status === 'success' || outcome.status === 'confirming') {
        if (pack.price !== null) {
          metaPurchase({
            price: pack.price,
            currency: pack.currencyCode ?? '',
            productId: pack.productId,
            kind: 'polys',
          });
        }
        refresh(outcome.status === 'success' ? outcome.balance : null);
      }
      return outcome;
    },
    recover: async () => {
      const result = await syncPolyPurchases();
      if (result && result.credited > 0) refresh(result.balance);
      return result;
    },
  };
}

/** Lo que la persona tiene puesto, para vestir la vidriera. null mientras carga. */
function useOutfit(): Outfit | null {
  const me = useMyProfile();
  if (!me.data) {
    return me.isError
      ? { avatarId: null, photoUrl: null, frameId: null, backgroundId: null, rating: null }
      : null;
  }
  const { profile, rating } = me.data;
  return {
    avatarId: profile.avatar_id,
    photoUrl: avatarPhotoUrl(profile.avatar_path),
    frameId: profile.frame_id ?? null,
    backgroundId: profile.background_id ?? null,
    rating: rating && rating.wins > 0 ? rating.rating : null,
  };
}

/**
 * Comprar Polys con dinero real (docs/POLY_PURCHASES.md). La pantalla es PolysStore; acá van la tienda, el
 * servidor y lo que la persona ya tiene.
 */
export default function BuyPolysScreen() {
  const qc = useQueryClient();
  const userId = useAuth().session?.user.id;
  const polys = usePolys();
  const owned = useOwnedCosmetics();
  const onSale = useOnSale();
  const mine = useOutfit();
  const port = useMemo(() => realPort(qc, userId), [qc, userId]);
  const shopper = useMemo(
    () => (owned.data || owned.isError ? { owned: new Set(owned.data), onSale } : null),
    [owned.data, owned.isError, onSale],
  );
  return (
    <PolysStore
      port={port}
      balance={polys.data?.balance}
      shopper={shopper}
      mine={mine}
      onBack={() => router.back()}
      // Vuelve a la Tienda de la que vino; si no vino de ahí, la Tienda ocupa el lugar de esta pantalla.
      onShop={(item) =>
        router.dismissTo({
          pathname: '/shop',
          params: { ...(item ? { item } : null), visit: String(Date.now()) },
        } as Href)
      }
    />
  );
}
