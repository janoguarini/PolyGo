import { useQuery } from '@tanstack/react-query';

import type { PlanSession } from '@shared/coachPlanService';

import { useAuth } from '@/features/auth/AuthProvider';
import { playerLook } from '@/features/battle/rivalLook';
import { fetchMatchHistory } from '@/features/profile/api';

/** Lo más viejo que trae el Coach son 30 días; con 50 partidas alcanza casi siempre. */
const MATCHES = 50;

/**
 * El avatar de los rivales de estos errores, sacado de sus partidas. Si no está (partida vieja, cuenta
 * borrada, sin conexión), la pantalla usa la inicial.
 */
export function useRivalAvatars(session: PlanSession | null): Record<string, string> {
  const userId = useAuth().session?.user.id;
  const wanted = Boolean(session && Object.values(session.items).some((i) => i.battle_id));
  const { data } = useQuery({
    queryKey: ['coach', 'rivals', userId],
    queryFn: async () => {
      const out: Record<string, string> = {};
      for (const { battleId, opponent } of await fetchMatchHistory(null, MATCHES)) {
        const avatar = opponent && playerLook(opponent).avatarId;
        if (avatar) out[battleId] = avatar;
      }
      return out;
    },
    enabled: Boolean(userId && wanted),
    staleTime: 5 * 60_000,
    retry: 1,
  });
  return data ?? NONE;
}
const NONE: Record<string, string> = {};
