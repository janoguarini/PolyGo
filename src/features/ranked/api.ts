import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { requireSupabase } from '@/lib/supabase';

export interface LeaderboardEntry {
  userId: string;
  username: string;
  avatarId: string;
  avatarPath: string | null;
  /** Marco puesto (shared/cosmetics.ts) o null. */
  frameId: string | null;
  /** Tiene PolyGo Plus activo (corona junto al nombre). */
  plus?: boolean;
  region: string | null;
  /** Idioma del rating mostrado; en la global, el mejor idioma del jugador. */
  languageCode: string | null;
  rating: number;
  gamesPlayed: number;
  wins: number;
  position: number;
}

/**
 * Clasificación: jugadores con onboarding completo y posicionados (ganaron alguna ranked),
 * ordenados por rating. Sin idioma = global: el rating del mejor idioma en el que cada uno está
 * posicionado (no la suma).
 */
export async function fetchLeaderboard(
  languageCode: string | null,
  limit = 100,
): Promise<LeaderboardEntry[]> {
  const { data, error } = await requireSupabase().rpc('get_leaderboard', {
    p_language_code: languageCode,
    p_limit: limit,
  });
  if (error) throw error;
  const ids = data.map((row) => row.user_id);
  const [frames, plus] = await Promise.all([fetchFrames(ids), fetchPlusMembers(ids)]);
  return data.map((row) => ({
    userId: row.user_id,
    username: row.username,
    avatarId: row.avatar_id,
    avatarPath: row.avatar_path,
    frameId: frames.get(row.user_id) ?? null,
    plus: plus.has(row.user_id),
    region: row.region,
    languageCode: row.language_code,
    rating: row.rating,
    gamesPlayed: row.games_played,
    wins: row.wins,
    position: Number(row.position),
  }));
}

/**
 * Marcos puestos de esos jugadores. Por RPC: cada usuario sólo lee su propia fila de profiles
 * (20270206120000_security_hardening).
 */
async function fetchFrames(userIds: string[]): Promise<Map<string, string>> {
  if (userIds.length === 0) return new Map();
  const { data, error } = await requireSupabase().rpc('get_profile_frames', { p_ids: userIds });
  if (error) throw error;
  return new Map((data ?? []).flatMap((p) => (p.frame_id ? [[p.id, p.frame_id] as const] : [])));
}

/**
 * Quiénes de esos jugadores tienen Plus (get_plus_members, 20270225120000). Si falla o la función
 * todavía no está, la lista se muestra igual, sin coronas.
 */
async function fetchPlusMembers(userIds: string[]): Promise<Set<string>> {
  if (userIds.length === 0) return new Set();
  try {
    const { data, error } = await requireSupabase().rpc(
      'get_plus_members' as never,
      { p_ids: userIds } as never,
    );
    if (error || !Array.isArray(data)) return new Set();
    return new Set(
      (data as unknown[]).flatMap((r) =>
        typeof r === 'string'
          ? [r]
          : r &&
              typeof r === 'object' &&
              typeof (r as { get_plus_members?: unknown }).get_plus_members === 'string'
            ? [(r as { get_plus_members: string }).get_plus_members]
            : [],
      ),
    );
  } catch {
    return new Set();
  }
}

export function useLeaderboard(languageCode: string | null) {
  return useQuery({
    queryKey: ['leaderboard', languageCode ?? 'all'],
    queryFn: () => fetchLeaderboard(languageCode),
    // Al cambiar de pestaña se sigue mostrando la lista anterior hasta que llega la nueva: la
    // pantalla no salta a "Cargando…" y vuelve.
    placeholderData: keepPreviousData,
  });
}

export interface LeaderboardPosition {
  /** null = todavía sin posicionar. */
  position: number | null;
  total: number;
  /** Lo que se muestra en tu fila en ese alcance (en la global, el de tu mejor idioma); null sin posicionar. */
  rating: number | null;
  gamesPlayed: number;
  wins: number;
}

export async function fetchMyPosition(languageCode: string | null): Promise<LeaderboardPosition> {
  const { data, error } = await requireSupabase().rpc('get_my_leaderboard_entry', {
    p_language_code: languageCode,
  });
  if (error) throw error;
  const row = data[0];
  return {
    position: row?.position == null ? null : Number(row.position),
    total: Number(row?.total ?? 0),
    rating: row?.rating ?? null,
    gamesPlayed: row?.games_played ?? 0,
    wins: row?.wins ?? 0,
  };
}

/** Tu puesto en la clasificación (global si languageCode es null). */
export function useMyLeaderboardPosition(languageCode: string | null) {
  return useQuery({
    queryKey: ['leaderboard', 'me', languageCode ?? 'all'],
    queryFn: () => fetchMyPosition(languageCode),
    placeholderData: keepPreviousData,
  });
}

/** Estrellas de los jugadores con perfil público (y las propias); el resto no aparece. */
export async function fetchPublicStars(userIds: string[]): Promise<Record<string, number>> {
  if (userIds.length === 0) return {};
  const { data, error } = await requireSupabase().rpc('get_public_stars', {
    p_user_ids: userIds,
  });
  if (error) throw error;
  return Object.fromEntries(data.map((r) => [r.user_id, r.stars_earned]));
}

export function useLeaderboardStars(userIds: string[] | undefined) {
  return useQuery({
    queryKey: ['leaderboard', 'stars', userIds],
    queryFn: () => fetchPublicStars(userIds!),
    enabled: Boolean(userIds?.length),
  });
}
