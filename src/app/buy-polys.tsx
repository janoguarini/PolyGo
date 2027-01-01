import { useQueryClient, type QueryClient } from '@tanstack/react-query';
import { router, useFocusEffect, useLocalSearchParams, type Href } from 'expo-router';
import { useCallback, useMemo } from 'react';

import { useAuth } from '@/features/auth/AuthProvider';
import { useBuyCosmetic, useOnSale, useOwnedCosmetics } from '@/features/cosmetics/api';
import { invalidateLearningProgress } from '@/features/learning/invalidate';
import {
  polysKeys,
  setPolysBalance,
  usePolys,
  useRepairStreak,
  useStreakRepair,
  type PolysState,
} from '@/features/polys/api';
import { buyPolyPack, loadPolyPacks, syncPolyPurchases } from '@/features/polys/buyPolys';
import type { Outfit } from '@/features/polys/store/Figure';
import { resolveGoal, type GoalRequest } from '@/features/polys/store/goal';
import { PolysStore, type StorePort, type UsedGoal } from '@/features/polys/store/PolysStore';
import { useMyProfile } from '@/features/profile/hooks';
import { track } from '@/lib/analytics';
import { avatarPhotoUrl } from '@/lib/avatarPhoto';
import { metaPurchase } from '@/lib/metaEvents';

/** La tienda de verdad: el pago es de App Store / Google Play y los Polys los acredita el servidor. */
function realPort(qc: QueryClient, userId: string | undefined): Omit<StorePort, 'use'> {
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
  const repair = useStreakRepair();
  const request = useLocalSearchParams<GoalRequest & Record<string, string>>();
  const { refetch: refetchPolys } = polys;
  const { refetch: refetchOwned } = owned;
  const { refetch: refetchRepair } = repair;
  const { mutateAsync: buyItem } = useBuyCosmetic();
  const { mutateAsync: repairStreak } = useRepairStreak();

  // Al volver a la pantalla la meta puede haber cambiado: lo compró en otro lado, pasó el día…
  const hasGoal = Boolean(request.item || request.goal);
  useFocusEffect(
    useCallback(() => {
      if (!hasGoal) return;
      void refetchPolys();
      void refetchOwned();
      void refetchRepair();
    }, [hasGoal, refetchPolys, refetchOwned, refetchRepair]),
  );

  const port = useMemo<StorePort>(
    () => ({
      ...realPort(qc, userId),
      use: async (goal): Promise<UsedGoal> => {
        const before = userId
          ? qc.getQueryData<PolysState>(polysKeys.wallet(userId))?.balance
          : undefined;
        try {
          return goal.kind === 'item' ? await buyItem(goal.item.id) : await repairStreak();
        } catch (error) {
          // Si se cortó la conexión justo después de cobrar, el saldo ya bajó: no fue una falla.
          const now = (await refetchPolys()).data?.balance;
          if (before !== undefined && now !== undefined && now <= before - goal.price) {
            void invalidateLearningProgress(qc);
            void qc.invalidateQueries({ queryKey: ['cosmetics'] });
            void qc.invalidateQueries({ queryKey: ['profile'] });
            return { balance: now };
          }
          throw error;
        }
      },
    }),
    [qc, userId, buyItem, repairStreak, refetchPolys],
  );
  const shopper = useMemo(
    () => (owned.data || owned.isError ? { owned: new Set(owned.data), onSale } : null),
    [owned.data, owned.isError, onSale],
  );
  const goal = resolveGoal(request, {
    balance: polys.data?.balance ?? (polys.isError ? null : undefined),
    owned: owned.data ? (shopper?.owned ?? null) : owned.isError ? null : undefined,
    onSale,
    repair: repair.isError ? null : repair.data,
  });
  return (
    <PolysStore
      port={port}
      balance={polys.data?.balance}
      shopper={shopper}
      mine={mine}
      goal={goal}
      onBack={() => router.back()}
      onDone={() => router.back()}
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
