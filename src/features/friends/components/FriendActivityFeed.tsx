import { useEffect } from 'react';
import type { LayoutChangeEvent } from 'react-native';

import { track } from '@/lib/analytics';

import { useFriendFeed, useSendCheer } from '../feed/api';
import { feedRows } from '../feed/feed';
import { FriendFeedView } from '../feed/FriendFeedView';
import { openPlayer } from './PlayerRow';

/** La actividad de los amigos (sólo lo que pasó de verdad). `visit` y `seen`, de useTabVisit. */
export function FriendActivityFeed({
  now,
  focused,
  visit,
  seen,
  onLayout,
}: {
  now: number;
  focused: boolean;
  visit: number;
  seen: boolean;
  onLayout: (e: LayoutChangeEvent) => void;
}) {
  const { data, refetch } = useFriendFeed(focused);
  const sendCheer = useSendCheer();

  const shown = seen && data !== undefined;
  useEffect(() => {
    if (!shown) return;
    const rows = feedRows(data);
    if (rows.length === 0) return;
    track('friend_feed_viewed', {
      rows: rows.length,
      with_button: rows.filter((r) => r.eventKey && !r.cheered).length,
    });
    // Una vez por visita: lo que llegue después no es otra.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown]);

  if (!data) return null;
  return (
    <FriendFeedView
      key={visit}
      events={data}
      now={now}
      onLayout={onLayout}
      port={{
        send: async (row) => {
          await sendCheer(row);
          track('friend_cheer_sent', { kind: row.kind });
        },
        reload: () => void refetch(),
        open: (userId, kind) => {
          track('friend_feed_opened', { kind });
          openPlayer(userId);
        },
      }}
    />
  );
}
