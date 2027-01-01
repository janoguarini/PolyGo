import { useQuery, useQueryClient, type QueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useMemo } from 'react';

import { useAuth } from '@/features/auth/AuthProvider';
import { invalidateLearningProgress } from '@/features/learning/invalidate';
import { deviceStorage } from '@/lib/secureStorage';

import { useReferralStatus } from './api';
import { prizesOf, waitingPrizes, type InvitePrize } from './prizes';

/** Los premios cuyo cofre ya se abrió en este teléfono. Es sólo el festejo: el servidor no lo sabe. */
const storageKey = (userId: string) => `polygo.invitePrizesOpened.${userId}`;
const openedKey = (userId: string) => ['referrals', 'opened', userId] as const;

export async function readOpenedPrizes(userId: string): Promise<number[]> {
  try {
    const list: unknown = JSON.parse((await deviceStorage.getItem(storageKey(userId))) ?? '[]');
    return Array.isArray(list) ? list.filter((n): n is number => typeof n === 'number') : [];
  } catch {
    return [];
  }
}

export function useOpenedPrizes() {
  const qc = useQueryClient();
  const userId = useAuth().session?.user.id;
  const { data } = useQuery({
    queryKey: openedKey(userId ?? 'anonymous'),
    queryFn: () => readOpenedPrizes(userId!),
    enabled: Boolean(userId),
    networkMode: 'always',
    staleTime: Infinity,
  });
  const markOpened = useCallback(
    (at: number) => {
      if (!userId) return;
      const list = [...new Set([...(qc.getQueryData<number[]>(openedKey(userId)) ?? []), at])];
      qc.setQueryData(openedKey(userId), list);
      // Sin almacenamiento, el cofre vuelve a aparecer la próxima vez.
      void deviceStorage.setItem(storageKey(userId), JSON.stringify(list)).catch(() => {});
    },
    [qc, userId],
  );
  const opened = useMemo(() => (data ? new Set(data) : null), [data]);
  return { opened, markOpened };
}

/** Premios por los que ya se pidió de nuevo lo que cambian (una vez por sesión). */
const refreshed = new Set<string>();

/** Lo entregó el servidor: saldo, Plus, artículos e insignias aparecen sin reiniciar la app. */
function refreshRewards(qc: QueryClient) {
  void invalidateLearningProgress(qc);
  for (const key of ['plus', 'cosmetics', 'profile']) {
    void qc.invalidateQueries({ queryKey: [key] });
  }
}

/** Los premios por abrir. null mientras no se sabe. `options`, los de la consulta de la pantalla. */
export function useWaitingPrizes(
  options?: Parameters<typeof useReferralStatus>[0],
): InvitePrize[] | null {
  const qc = useQueryClient();
  const userId = useAuth().session?.user.id;
  const { data, dataUpdatedAt } = useReferralStatus(options);
  const { opened } = useOpenedPrizes();
  const waiting = useMemo(
    () => (data && opened ? waitingPrizes(prizesOf(data), opened, dataUpdatedAt) : null),
    [data, opened, dataUpdatedAt],
  );
  useEffect(() => {
    const fresh = (waiting ?? []).map((p) => `${userId}:${p.at}`).filter((k) => !refreshed.has(k));
    if (!fresh.length) return;
    for (const k of fresh) refreshed.add(k);
    refreshRewards(qc);
  }, [qc, userId, waiting]);
  return waiting;
}
