import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';

import { useAuth } from '@/features/auth/AuthProvider';
import { callPendingRpc, isMissingRpc } from '@/lib/pendingRpc';
import { deviceStorage } from '@/lib/secureStorage';

import { useAppActive } from '../social';
import type { FeedKind } from './feed';

const CHEERS_STALE_MS = 5 * 60_000;

/** Las felicitaciones sin agradecer de los últimos 7 días (get_received_cheers). */
export interface ReceivedCheers {
  last_id: number;
  people: number;
  /** Por qué fue la más nueva. */
  kind: FeedKind;
  /** Hasta dos personas, la más nueva primero. */
  faces: {
    user_id: string;
    username: string;
    avatar_id: string;
    avatar_path: string | null;
    frame_id: string | null;
  }[];
}

const cheersKey = (userId: string) => ['friends', 'cheers', userId] as const;
const seenKey = (userId: string) => ['cheersSeen', userId] as const;
const storageKey = (userId: string) => `polygo.cheersSeen.${userId}`;

/** null: ninguna, apagado, o una base sin la función. */
export async function fetchReceivedCheers(): Promise<ReceivedCheers | null> {
  try {
    return await callPendingRpc<ReceivedCheers | null>('get_received_cheers');
  } catch (error) {
    if (isMissingRpc(error)) return null;
    throw error;
  }
}

export function useReceivedCheers(enabled: boolean) {
  const userId = useAuth().session?.user.id;
  return useQuery({
    queryKey: cheersKey(userId ?? 'anonymous'),
    queryFn: fetchReceivedCheers,
    enabled: Boolean(userId) && enabled,
    staleTime: CHEERS_STALE_MS,
  });
}

/** Agradece todas juntas. Falla si la base no pudo. */
export function useThankCheers() {
  const qc = useQueryClient();
  const userId = useAuth().session?.user.id;
  return useCallback(
    async (lastId: number) => {
      await callPendingRpc('thank_friend_cheers', { p_last_id: lastId });
      qc.setQueryData(cheersKey(userId ?? 'anonymous'), null);
    },
    [qc, userId],
  );
}

/** La última que se vio en este teléfono (0 = ninguna; undefined mientras se lee). */
export function useSeenCheers() {
  const qc = useQueryClient();
  const userId = useAuth().session?.user.id;
  const { data: seen } = useQuery({
    queryKey: seenKey(userId ?? 'anonymous'),
    queryFn: async () => {
      const saved = await deviceStorage.getItem(storageKey(userId!)).catch(() => null);
      return Number(saved) || 0;
    },
    enabled: Boolean(userId),
    networkMode: 'always',
    staleTime: Infinity,
  });
  const markSeen = useCallback(
    (lastId: number) => {
      if (!userId) return;
      qc.setQueryData(seenKey(userId), lastId);
      // Sin almacenamiento, el puntito vuelve la próxima vez que se abra la app.
      void deviceStorage.setItem(storageKey(userId), String(lastId)).catch(() => {});
    },
    [qc, userId],
  );
  return { seen, markSeen };
}

/** Puntito de la pestaña Amigos: hay felicitaciones que todavía no viste. */
export function useCheersDot(): boolean {
  const { data } = useReceivedCheers(useAppActive());
  const { seen } = useSeenCheers();
  return Boolean(data && seen !== undefined && data.last_id > seen);
}
