import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

import { PRESENCE_PING_MS, type FriendMissionId } from '@shared/friendChallenges';

import { useAuth } from '@/features/auth/AuthProvider';
import { userTimeZone } from '@/features/learning/api';
import { requireSupabase } from '@/lib/supabase';

// ---------- en línea e invitaciones a amistosos ----------

export interface BattleInvite {
  code: string;
  hostId: string;
  username: string;
  avatarId: string;
  avatarPath: string | null;
  frameId: string | null;
  createdAt: number;
}

interface RawInvite {
  code: string;
  host_id: string;
  username: string;
  avatar_id: string;
  avatar_path: string | null;
  frame_id: string | null;
  created_at: number;
}

interface RawPartyInvite extends RawInvite {
  language_code?: string | null;
}

/** Invitación de un amigo a su sala (party): mismo formato, más el idioma de la sala. */
export interface PartyInvite extends BattleInvite {
  languageCode: string | null;
}

export interface PresenceInvites {
  battle: BattleInvite[];
  party: PartyInvite[];
}

const toInvite = (i: RawInvite): BattleInvite => ({
  code: i.code,
  hostId: i.host_id,
  username: i.username,
  avatarId: i.avatar_id,
  avatarPath: i.avatar_path,
  frameId: i.frame_id,
  createdAt: i.created_at,
});

/** Latido: me marca en línea y trae las invitaciones a partidas y a salas que siguen en pie. */
export async function pingPresence(): Promise<PresenceInvites> {
  const { data, error } = await requireSupabase().rpc('ping_presence');
  if (error) throw error;
  const raw = data as { invites?: RawInvite[]; party_invites?: RawPartyInvite[] } | null;
  return {
    battle: (raw?.invites ?? []).map(toInvite),
    party: (raw?.party_invites ?? []).map((i) => ({
      ...toInvite(i),
      languageCode: i.language_code ?? null,
    })),
  };
}

export async function declinePartyInvite(code: string) {
  const { error } = await requireSupabase().rpc('decline_party_invite', { p_code: code });
  if (error) throw error;
}

export async function declineBattleInvite(code: string) {
  const { error } = await requireSupabase().rpc('decline_battle_invite', { p_code: code });
  if (error) throw error;
}

export function useAppActive(): boolean {
  const [active, setActive] = useState(AppState.currentState === 'active');
  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => setActive(s === 'active'));
    return () => sub.remove();
  }, []);
  return active;
}

export const presenceKey = (userId: string) => ['friends', 'presence', userId] as const;

/**
 * Mientras la app está abierta (y en primer plano) avisa cada PRESENCE_PING_MS que sigue ahí.
 * Los datos son las invitaciones recibidas: el layout de pestañas las muestra en un aviso.
 */
export function usePresence() {
  const { session } = useAuth();
  const userId = session?.user.id;
  const active = useAppActive();
  return useQuery({
    queryKey: presenceKey(userId ?? 'anonymous'),
    queryFn: pingPresence,
    enabled: Boolean(userId) && active,
    refetchInterval: PRESENCE_PING_MS,
    refetchIntervalInBackground: false,
    staleTime: 0,
    retry: false,
  });
}

export function useDeclinePartyInvite() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: declinePartyInvite,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['friends'] }),
  });
}

export function useDeclineBattleInvite() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: declineBattleInvite,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['friends'] }),
  });
}

// ---------- actividad reciente ----------

export type FriendActivityKind =
  | 'rank_up'
  | 'wins_week'
  | 'reviews_week'
  | 'lessons_week'
  | 'achievement'
  | 'streak'
  | 'new_friend';

export interface FriendActivity {
  userId: string;
  username: string;
  avatarId: string;
  avatarPath: string | null;
  frameId: string | null;
  kind: FriendActivityKind;
  value: number | null;
  value2: number | null;
  label: string | null;
  happenedAt: string;
}

export interface RawFriendActivity {
  user_id: string;
  username: string;
  avatar_id: string;
  avatar_path: string | null;
  frame_id: string | null;
  kind: string;
  value: number | null;
  value2: number | null;
  label: string | null;
  happened_at: string;
}

export const toActivity = (r: RawFriendActivity): FriendActivity => ({
  userId: r.user_id,
  username: r.username,
  avatarId: r.avatar_id,
  avatarPath: r.avatar_path,
  frameId: r.frame_id,
  kind: r.kind as FriendActivityKind,
  value: r.value,
  value2: r.value2,
  label: r.label,
  happenedAt: r.happened_at,
});

/** La de las apps 1.0.x. La pestaña usa get_friend_feed (feed/api.ts) y cae acá si la base no la tiene. */
export async function fetchFriendActivity(): Promise<FriendActivity[]> {
  const { data, error } = await requireSupabase().rpc('get_friend_activity');
  if (error) throw error;
  return data.map(toActivity);
}

// ---------- misiones diarias ----------

export interface ChallengeFriend {
  user_id: string;
  username: string;
  avatar_id: string;
  avatar_path: string | null;
}

export interface FriendMissionState {
  id: FriendMissionId;
  target: number;
  reward: number;
  progress: number;
  claimed: boolean;
  /** Amigos (con estadísticas visibles) que ya la completaron hoy. */
  friends_done: number;
  /** Hasta 5 de ellos. */
  friends: ChallengeFriend[];
}

export interface FriendDailyMissions {
  /** Día local del jugador (YYYY-MM-DD). */
  date: string;
  /** Medianoche siguiente del jugador (ms). */
  ends_at: number;
  challenges: FriendMissionState[];
}

export async function fetchFriendDailyMissions(): Promise<FriendDailyMissions> {
  const { data, error } = await requireSupabase().rpc('get_friend_daily_missions', {
    p_time_zone: userTimeZone(),
  });
  if (error) throw error;
  return data as unknown as FriendDailyMissions;
}

export async function claimFriendMission(id: FriendMissionId) {
  const { data, error } = await requireSupabase().rpc('claim_friend_daily_mission', {
    p_id: id,
    p_time_zone: userTimeZone(),
  });
  if (error) throw error;
  return data as unknown as { polys: number; balance: number };
}

export function useFriendDailyMissions() {
  const { session } = useAuth();
  const userId = session?.user.id;
  return useQuery({
    queryKey: ['friends', 'daily', userId ?? 'anonymous'],
    queryFn: fetchFriendDailyMissions,
    enabled: Boolean(userId),
  });
}

export function useClaimFriendMission() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: claimFriendMission,
    onSuccess: () =>
      Promise.all([
        qc.invalidateQueries({ queryKey: ['friends', 'daily'] }),
        qc.invalidateQueries({ queryKey: ['learning', 'polys'] }),
      ]),
  });
}
