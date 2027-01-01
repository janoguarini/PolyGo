import { useQuery } from '@tanstack/react-query';

import { useAuth } from '@/features/auth/AuthProvider';
import { localDateString } from '@/features/learning/api';
import { useNow } from '@/features/learning/components/StreakRiskBanner';
import { requireSupabase } from '@/lib/supabase';

import { useXp } from './api';

export async function fetchRepeatsOn(userId: string, day: string): Promise<number> {
  const { count, error } = await requireSupabase()
    .from('xp_events')
    .select('id', { count: 'exact', head: true })
    .eq('user_id', userId)
    .eq('source', 'lesson_repeat')
    .eq('day', day);
  if (error) throw error;
  return count ?? 0;
}

/**
 * Cuántas lecciones repetidas ya te dieron XP hoy, según el registro del servidor: pasado el tope
 * (XP.dailyCaps.lesson_repeat) repetir no suma. Se vuelve a leer cuando cambia tu total, o sea después de
 * que sync_xp acreditó. Mientras no se sabe, 0.
 */
export function useLessonRepeatsToday(): number {
  const day = localDateString(useNow());
  const userId = useAuth().session?.user.id;
  const xp = useXp().data;
  const { data } = useQuery({
    queryKey: ['xp-repeats', userId ?? 'anonymous', day, xp?.total] as const,
    queryFn: () => fetchRepeatsOn(userId!, day),
    enabled: Boolean(userId && xp && !xp.preview),
    // Mientras relee, la cuenta de antes (si es de hoy).
    placeholderData: (before, query) => (query?.queryKey[2] === day ? before : undefined),
  });
  return data ?? 0;
}
