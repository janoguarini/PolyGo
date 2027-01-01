import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';

import { useAuth } from '@/features/auth/AuthProvider';
import { callPendingRpc, isMissingRpc } from '@/lib/pendingRpc';

import { fetchFriendActivity, toActivity, type RawFriendActivity } from '../social';
import type { FeedEvent, FeedRow } from './feed';

/** Al volver a la pestaña se vuelve a pedir, como mucho, cada 5 minutos. */
export const FEED_STALE_MS = 5 * 60_000;

const feedKey = (userId: string) => ['friends', 'feed', userId] as const;

interface RawFeedEvent extends RawFriendActivity {
  event_key: string | null;
  cheered: boolean;
  thanked: boolean;
}

/**
 * La actividad con la clave de cada logro (20270516120000_friend_cheers). Sin esa migración, la de siempre y
 * nada se felicita. Cualquier otro error sube: queda en pantalla lo último que había.
 */
export async function fetchFriendFeed(): Promise<FeedEvent[]> {
  try {
    const data = await callPendingRpc<RawFeedEvent[] | null>('get_friend_feed');
    return (data ?? []).map((r) => ({
      ...toActivity(r),
      eventKey: r.event_key,
      cheered: r.cheered,
      thanked: r.thanked,
    }));
  } catch (error) {
    if (!isMissingRpc(error)) throw error;
    const activity = await fetchFriendActivity();
    return activity.map((e) => ({ ...e, eventKey: null, cheered: false, thanked: false }));
  }
}

export function useFriendFeed(enabled: boolean) {
  const userId = useAuth().session?.user.id;
  return useQuery({
    queryKey: feedKey(userId ?? 'anonymous'),
    queryFn: fetchFriendFeed,
    enabled: Boolean(userId) && enabled,
    staleTime: FEED_STALE_MS,
  });
}

/** Ese logro ya no está, o se apagó Felicitar: hay que volver a pedir la lista. */
export function isCheerGone(error: unknown): boolean {
  const message = (error as { message?: string } | null)?.message ?? '';
  return isMissingRpc(error) || /cheer_gone|cheers_off/.test(message);
}

/** Manda la felicitación y la deja anotada en la lista. Falla si la base la rechaza. */
export function useSendCheer() {
  const qc = useQueryClient();
  const userId = useAuth().session?.user.id;
  return useCallback(
    async (row: FeedRow) => {
      await callPendingRpc('send_friend_cheer', {
        p_user_id: row.userId,
        p_event_key: row.eventKey,
      });
      qc.setQueryData<FeedEvent[]>(feedKey(userId ?? 'anonymous'), (events) =>
        events?.map((e) =>
          e.userId === row.userId && e.eventKey === row.eventKey ? { ...e, cheered: true } : e,
        ),
      );
    },
    [qc, userId],
  );
}

/** Bajar para actualizar: la actividad y las felicitaciones que recibiste. */
export function useRefreshFeed() {
  const qc = useQueryClient();
  return useCallback(() => {
    for (const what of ['feed', 'cheers'])
      void qc.refetchQueries({ queryKey: ['friends', what], type: 'active' });
  }, [qc]);
}
