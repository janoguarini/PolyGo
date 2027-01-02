import { requireSupabase } from '@/lib/supabase';

import type { MatchHistoryEntry } from './api';

/**
 * Marcos puestos de esos jugadores. Por RPC: cada usuario sólo lee su propia fila de profiles
 * (20270206120000_security_hardening).
 */
export async function fetchFrames(userIds: string[]): Promise<Map<string, string>> {
  if (userIds.length === 0) return new Map();
  const { data, error } = await requireSupabase().rpc('get_profile_frames', { p_ids: userIds });
  if (error) throw error;
  return new Map((data ?? []).flatMap((p) => (p.frame_id ? [[p.id, p.frame_id] as const] : [])));
}

/** El mejor ELO de cada uno entre los idiomas donde ya ganó: de ahí sale el dibujo del marco de rango. */
async function fetchBestRatings(userIds: string[]): Promise<Map<string, number>> {
  const best = new Map<string, number>();
  if (userIds.length === 0) return best;
  const { data, error } = await requireSupabase()
    .from('player_ratings')
    .select('user_id, rating')
    .in('user_id', userIds)
    .gt('wins', 0);
  if (error) throw error;
  for (const r of data) best.set(r.user_id, Math.max(r.rating, best.get(r.user_id) ?? 0));
  return best;
}

/**
 * Les pone a las partidas el marco de cada rival real (el de los de práctica sale de su identidad,
 * playerLook). Es sólo adorno: si falla, el historial se muestra igual, sin marcos.
 */
export async function withRivalFrames(matches: MatchHistoryEntry[]): Promise<MatchHistoryEntry[]> {
  const ids = [...new Set(matches.flatMap((m) => m.opponent?.id ?? []))];
  if (ids.length === 0) return matches;
  try {
    const frames = await fetchFrames(ids);
    const ratings = await fetchBestRatings(ids.filter((id) => frames.get(id) === 'frame_rank'));
    return matches.map((m) => {
      const id = m.opponent?.id;
      return m.opponent && id
        ? {
            ...m,
            opponent: {
              ...m.opponent,
              frameId: frames.get(id) ?? null,
              rating: ratings.get(id) ?? null,
            },
          }
        : m;
    });
  } catch {
    return matches;
  }
}
