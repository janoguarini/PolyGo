import { type QueryClient, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { PolyReason } from '@shared/polys';

import { useAuth } from '@/features/auth/AuthProvider';
import { userTimeZone } from '@/features/learning/api';
import { invalidateLearningProgress } from '@/features/learning/invalidate';
import { requireSupabase } from '@/lib/supabase';

import type { PolyDailyBuckets } from './daily';

export interface PolyGrant {
  reason: PolyReason;
  ref: string;
  amount: number;
}

export interface PolysState {
  balance: number;
  /** Lo acreditado en esta sincronización (vacío si no había nada nuevo). */
  granted: PolyGrant[];
  /** Presupuestos del día (sólo con la economía v2 encendida). */
  daily?: PolyDailyBuckets;
}

/**
 * Dentro de ['learning']: se vuelve a sincronizar solo al terminar una lección, un repaso o al
 * abrir el cofre. Las partidas lo invalidan aparte.
 */
export const polysKeys = {
  wallet: (userId: string) => ['learning', 'polys', userId] as const,
};

/** El saldo que devolvió el servidor al pagar algo aparte (un cofre). */
export function setPolysBalance(qc: QueryClient, userId: string, balance: number) {
  qc.setQueryData<PolysState>(
    polysKeys.wallet(userId),
    (state) => state && { ...state, balance, granted: [] },
  );
}

/** Acredita lo ganado que falte (idempotente: la base decide) y devuelve el saldo. */
export async function syncPolys(): Promise<PolysState> {
  const { data, error } = await requireSupabase().rpc('sync_polys', {
    p_time_zone: userTimeZone(),
  });
  if (error) throw error;
  return data as unknown as PolysState;
}

export function usePolys() {
  const { session } = useAuth();
  const userId = session?.user.id;
  return useQuery({
    queryKey: polysKeys.wallet(userId ?? 'anonymous'),
    queryFn: syncPolys,
    enabled: Boolean(userId),
  });
}

export async function buyStreakFreeze(): Promise<{ balance: number; freezes: number }> {
  const { data, error } = await requireSupabase().rpc('buy_streak_freeze');
  if (error) throw error;
  return data as unknown as { balance: number; freezes: number };
}

/** Compra un protector de racha y refresca saldo, misiones y racha. */
export function useBuyStreakFreeze() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: buyStreakFreeze,
    onSuccess: () => invalidateLearningProgress(qc),
  });
}

/** Oferta de recuperar una racha perdida (null si no hay nada que recuperar). */
export interface StreakRepairOffer {
  lost_streak: number;
  missed_days: number;
  price: number;
  /** Último día (local, YYYY-MM-DD) en que se puede recuperar. */
  last_chance: string;
}

export const streakRepairKeys = {
  offer: (userId: string) => ['learning', 'streak-repair', userId] as const,
};

export async function fetchStreakRepair(): Promise<StreakRepairOffer | null> {
  const { data, error } = await requireSupabase().rpc('get_streak_repair', {
    p_time_zone: userTimeZone(),
  });
  if (error) throw error;
  return (data ?? null) as unknown as StreakRepairOffer | null;
}

export function useStreakRepair() {
  const { session } = useAuth();
  const userId = session?.user.id;
  return useQuery({
    queryKey: streakRepairKeys.offer(userId ?? 'anonymous'),
    queryFn: fetchStreakRepair,
    enabled: Boolean(userId),
  });
}

export async function repairStreak(): Promise<{ balance: number; streak: number }> {
  const { data, error } = await requireSupabase().rpc('repair_streak', {
    p_time_zone: userTimeZone(),
  });
  if (error) throw error;
  return data as unknown as { balance: number; streak: number };
}

/** Paga la recuperación y refresca racha, saldo y misiones. */
export function useRepairStreak() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: repairStreak,
    onSuccess: () => invalidateLearningProgress(qc),
  });
}
