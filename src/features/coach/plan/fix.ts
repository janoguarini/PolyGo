import { useQuery, useQueryClient } from '@tanstack/react-query';

import type { FixPayload, FixResponse } from '@shared/coachFix';

import { useAuth } from '@/features/auth/AuthProvider';
import { userTimeZone } from '@/features/learning/api';
import { uuid } from '@/features/learning/random';

import { invokeCoachPatterns } from '../patterns';
import { useCoachOn } from './api';

export type BattleFix = FixPayload & { session_id: string };
/** `fixed`: la arregló recién; la tarjeta del resultado lo dice en vez de ofrecerla otra vez. */
type FixState = FixResponse | { phase: 'fixed' };

/** Fuera de ['learning']: guardar la partida no la vuelve a pedir. */
const fixKey = (userId: string, battleId: string) => ['coach-fix', userId, battleId] as const;

/**
 * El error para arreglar de esa partida. Se pide al mostrar el resultado, así abre al instante. El servidor
 * entrega siempre la misma sesión para la misma partida, y no gasta nada.
 */
export function useBattleFix(battleId: string | undefined, wanted = true) {
  const userId = useAuth().session?.user.id;
  const on = useCoachOn();
  return useQuery<FixState>({
    queryKey: fixKey(userId ?? 'anonymous', battleId ?? 'none'),
    queryFn: () =>
      invokeCoachPatterns<FixResponse>({
        action: 'start',
        kind: 'fix',
        session_id: uuid(),
        battle_id: battleId,
        time_zone: userTimeZone(),
      }),
    enabled: Boolean(userId && battleId && wanted && on?.supported),
    staleTime: Infinity,
    retry: 2,
  });
}

export function useMarkFixed(battleId: string) {
  const qc = useQueryClient();
  const userId = useAuth().session?.user.id ?? 'anonymous';
  return () => qc.setQueryData<FixState>(fixKey(userId, battleId), { phase: 'fixed' });
}
