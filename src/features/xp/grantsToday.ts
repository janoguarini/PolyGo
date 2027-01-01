import { useQuery } from '@tanstack/react-query';

import type { XpSource } from '@shared/xp';

import { useAuth } from '@/features/auth/AuthProvider';
import { localDateString } from '@/features/learning/api';
import { useNow } from '@/features/learning/components/StreakRiskBanner';
import { requireSupabase } from '@/lib/supabase';

import { useXp } from './api';

const REPEATS: XpSource[] = ['lesson_repeat'];
const RANKED: XpSource[] = ['ranked_win', 'ranked_loss'];

async function fetchGrantsOn(userId: string, sources: XpSource[], day: string): Promise<number> {
  const { count, error } = await requireSupabase()
    .from('xp_events')
    .select('id', { count: 'exact', head: true })
    .eq('user_id', userId)
    .in('source', sources)
    .eq('day', day);
  if (error) throw error;
  return count ?? 0;
}

/**
 * Cuántas veces esas fuentes ya te dieron XP ese día, según el registro del servidor. Se vuelve a leer
 * cuando cambia tu total, o sea después de que sync_xp acreditó. undefined: todavía no se sabe.
 */
function useGrantsOn(sources: XpSource[], day: string): number | undefined {
  const userId = useAuth().session?.user.id;
  const xp = useXp().data;
  const { data } = useQuery({
    queryKey: ['xp-grants', userId ?? 'anonymous', day, sources[0], xp?.total] as const,
    queryFn: () => fetchGrantsOn(userId!, sources, day),
    enabled: Boolean(userId && xp && !xp.preview),
    // Mientras relee, la cuenta de antes (si es de hoy).
    placeholderData: (before, query) => (query?.queryKey[2] === day ? before : undefined),
  });
  return data;
}

/**
 * Lecciones repetidas que ya dieron XP hoy: pasado el tope (XP.dailyCaps.lesson_repeat) repetir no suma.
 * Mientras no se sabe, 0.
 */
export function useLessonRepeatsToday(): number {
  return useGrantsOn(REPEATS, localDateString(useNow())) ?? 0;
}

/** Partidas ranked que ya dieron XP hoy. El día es UTC, como en sync_xp. */
export function useRankedGrantsToday(): number | undefined {
  return useGrantsOn(RANKED, useNow().toISOString().slice(0, 10));
}
