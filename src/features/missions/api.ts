import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { MissionId } from '@shared/missions';

import { useAuth } from '@/features/auth/AuthProvider';
import type { MissionV2 } from '@/features/polys/daily';
import { userTimeZone } from '@/features/learning/api';
import { invalidateLearningProgress } from '@/features/learning/invalidate';
import { requireSupabase } from '@/lib/supabase';

export interface DailyMission {
  id: MissionId;
  target: number;
  progress: number;
  done: boolean;
}

/** Misión v2 (economía 50 / 50 / 50): trae sus metas, su ranura y su recompensa. */
export const isMissionV2 = (m: DailyMission | MissionV2): m is MissionV2 => 'goals' in m;

export interface DailyMissions {
  date: string;
  /** v1: { id, target, progress, done }. v2 (version 2): MissionV2. */
  missions: (DailyMission | MissionV2)[];
  all_done: boolean;
  claimed: boolean;
  freezes: number;
  max_freezes: number;
  /** 2 con la economía v2 encendida; ausente en bases sin la migración. */
  version?: 1 | 2;
}

/** Dentro de ['learning']: se refresca solo al terminar una lección o un repaso. */
export const missionKeys = {
  today: (userId: string) => ['learning', 'missions', userId] as const,
};

export async function fetchDailyMissions(): Promise<DailyMissions> {
  const { data, error } = await requireSupabase().rpc('get_daily_missions', {
    p_time_zone: userTimeZone(),
  });
  if (error) throw error;
  return data as unknown as DailyMissions;
}

/** Lo que trae el cofre del día. */
export interface ChestReward {
  polys: number;
  jackpot: boolean;
  /** Bonus por abrir el cofre 5 días de la semana (0 si no tocó). */
  weekly_bonus: number;
  /** v2: el 5.º cofre de la semana da un protector de racha en vez de Polys. */
  weekly_freeze?: boolean;
  balance: number;
  freezes: number;
}

export async function claimMissionReward(): Promise<ChestReward> {
  const { data, error } = await requireSupabase().rpc('claim_mission_reward', {
    p_time_zone: userTimeZone(),
  });
  if (error) throw error;
  return data as unknown as ChestReward;
}

export function useDailyMissions() {
  const { session } = useAuth();
  const userId = session?.user.id;
  return useQuery({
    queryKey: missionKeys.today(userId ?? 'anonymous'),
    queryFn: fetchDailyMissions,
    enabled: Boolean(userId),
  });
}

/** Abre el cofre del día y refresca misiones, racha y saldo. */
export function useClaimMissionReward() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: claimMissionReward,
    onSuccess: () => invalidateLearningProgress(qc),
  });
}
