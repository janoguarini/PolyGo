import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';

import { useAuth } from '@/features/auth/AuthProvider';
import { callPendingRpc, isMissingRpc } from '@/lib/pendingRpc';

import { cosmeticKeys } from './api';
import type { RewardProgress } from './state';

/**
 * Recompensas del catálogo por progresión (racha e idioma): las entrega el servidor
 * (sync_cosmetic_rewards, idempotente) con sus propios datos; la app sólo lo llama y muestra el avance.
 * Vive dentro de ['learning']: se vuelve a pedir al terminar una lección (invalidateLearningProgress) y
 * una ranked (useBattleSession: los avatares de idioma se ganan por rango).
 * Sin la migración (base vieja), no hay progreso ni premios: la tienda muestra lo de siempre.
 */
export interface CosmeticRewardsSync {
  granted: string[];
  progress: RewardProgress;
}

interface ServerResponse {
  granted?: string[];
  progress?: {
    best_streak?: number;
    course_ratings?: Record<string, number>;
  };
}

export const cosmeticRewardKeys = {
  sync: (userId: string) => ['learning', 'cosmetic-rewards', userId] as const,
};

/** Con los avatares de idioma por rango; una base sin 20270508120000 sólo tiene la función sin parámetro. */
async function callSync(): Promise<ServerResponse> {
  try {
    return await callPendingRpc<ServerResponse>('sync_cosmetic_rewards', {
      p_course_by_rank: true,
    });
  } catch (error) {
    if (!isMissingRpc(error)) throw error;
    return callPendingRpc<ServerResponse>('sync_cosmetic_rewards');
  }
}

export async function syncCosmeticRewards(): Promise<CosmeticRewardsSync | null> {
  try {
    const r = await callSync();
    return {
      granted: Array.isArray(r?.granted) ? r.granted : [],
      progress: {
        bestStreak: r?.progress?.best_streak ?? 0,
        courseRatings: r?.progress?.course_ratings,
      },
    };
  } catch (error) {
    if (isMissingRpc(error)) return null;
    throw error;
  }
}

/** Sincroniza y, si se entregó algo nuevo, refresca el inventario (el aviso lo muestra RewardToast). */
export function useCosmeticRewards() {
  const userId = useAuth().session?.user.id;
  const qc = useQueryClient();
  const query = useQuery({
    queryKey: cosmeticRewardKeys.sync(userId ?? 'anonymous'),
    queryFn: syncCosmeticRewards,
    enabled: Boolean(userId),
    staleTime: 60_000,
  });
  const granted = query.data?.granted.length ?? 0;
  useEffect(() => {
    if (granted > 0 && userId) void qc.invalidateQueries({ queryKey: cosmeticKeys.owned(userId) });
  }, [granted, userId, qc]);
  return query;
}
