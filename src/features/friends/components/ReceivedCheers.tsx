import { useEffect } from 'react';

import { track } from '@/lib/analytics';

import { useReceivedCheers, useSeenCheers, useThankCheers } from '../feed/cheers';
import { ReceivedCheersView } from '../feed/ReceivedCheersView';

/** La fila dorada de arriba de todo en Amigos. Verla apaga el puntito de la pestaña. */
export function ReceivedCheers({ focused, visit }: { focused: boolean; visit: number }) {
  const cheers = useReceivedCheers(focused).data ?? null;
  const { seen, markSeen } = useSeenCheers();
  const thank = useThankCheers();

  const isNew = focused && cheers !== null && seen !== undefined && cheers.last_id > seen;
  useEffect(() => {
    if (!isNew) return;
    markSeen(cheers.last_id);
    track('friend_cheers_received', { people: cheers.people });
  }, [isNew, cheers, markSeen]);

  return (
    <ReceivedCheersView
      key={visit}
      cheers={cheers}
      thank={async (c) => {
        await thank(c.last_id);
        track('friend_cheers_thanked', { people: c.people });
      }}
    />
  );
}
