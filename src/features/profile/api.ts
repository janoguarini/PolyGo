import type {
  PlayerRatingRow,
  ProfileRow,
  ProfileVisibility,
  SeasonRow,
  UserSettingsRow,
} from '@/lib/database.types';
import type { FriendshipState } from '@/features/friends/api';
import { defaultCourseFor } from '@shared/courses';

import { getInterfaceLanguage } from '@/i18n';
import { callPendingRpc } from '@/lib/pendingRpc';
import { requireSupabase } from '@/lib/supabase';

import { MAX_CHART_POINTS, isMatchResult, type MatchResult, type RatingPoint } from './stats';

export interface MyProfile {
  profile: ProfileRow;
  rating: PlayerRatingRow | null;
  settings: UserSettingsRow | null;
}

export async function fetchMyProfile(userId: string): Promise<MyProfile> {
  const db = requireSupabase();
  const [profile, settings] = await Promise.all([
    db.from('profiles').select('*').eq('id', userId).single(),
    db.from('user_settings').select('*').eq('user_id', userId).maybeSingle(),
  ]);
  if (profile.error) throw profile.error;
  if (settings.error) throw settings.error;

  const rating = await db
    .from('player_ratings')
    .select('*')
    .eq('user_id', userId)
    .eq('language_code', profile.data.target_language)
    .maybeSingle();
  if (rating.error) throw rating.error;

  return { profile: profile.data, rating: rating.data, settings: settings.data };
}

export async function fetchActiveSeason(): Promise<SeasonRow | null> {
  const { data, error } = await requireSupabase()
    .from('seasons')
    .select('*')
    .eq('status', 'active')
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function isUsernameAvailable(username: string): Promise<boolean> {
  const { data, error } = await requireSupabase().rpc('is_username_available', {
    p_username: username,
  });
  if (error) throw error;
  return data;
}

export interface OnboardingInput {
  username: string;
  avatarId: string;
  targetLanguage: string;
  startLevel: string;
  dailyGoalMinutes: number;
  /**
   * Sólo si se eligió un curso que no es el por defecto de su idioma (p. ej. en-from-pt). Ese curso
   * se registra con complete_onboarding_v2, que valida el nivel contra lo publicado EN ESE CURSO y lo
   * guarda en user_courses: así se puede empezar en B1 (profiles.start_level sólo admite A1 / A2 y
   * complete_onboarding v1 lo escribiría ahí).
   */
  courseCode?: string;
}

/** profiles.start_level (y complete_onboarding v1) sólo admiten estos; el resto va por curso (v2). */
const PROFILE_START_LEVELS = ['A1', 'A2'];

export async function completeOnboarding(input: OnboardingInput): Promise<ProfileRow> {
  // Un curso que no es el por defecto, o un nivel por encima de A2 (B1, B2): complete_onboarding_v2,
  // que valida el nivel contra el curso y lo guarda en user_courses. El resto, como siempre (v1).
  if (input.courseCode || !PROFILE_START_LEVELS.includes(input.startLevel)) {
    return callPendingRpc<ProfileRow>('complete_onboarding_v2', {
      p_username: input.username,
      p_avatar_id: input.avatarId,
      p_course_code: input.courseCode ?? defaultCourseFor(input.targetLanguage).code,
      p_start_level: input.startLevel,
      p_daily_goal_minutes: input.dailyGoalMinutes,
      p_interface_language: getInterfaceLanguage(),
    });
  }
  const { data, error } = await requireSupabase().rpc('complete_onboarding', {
    p_username: input.username,
    p_avatar_id: input.avatarId,
    p_target_language: input.targetLanguage,
    p_start_level: input.startLevel,
    p_daily_goal_minutes: input.dailyGoalMinutes,
  });
  if (error) throw error;
  return data;
}

/** Cambia el idioma que estudiás (el progreso de cada idioma se conserva). */
export async function setTargetLanguage(language: string): Promise<ProfileRow> {
  const { data, error } = await requireSupabase().rpc('set_target_language', {
    p_language: language,
  });
  if (error) throw error;
  return data;
}

/** Testers de contenido: pueden elegir los idiomas en beta. */
export async function fetchIsContentTester(): Promise<boolean> {
  const { data, error } = await requireSupabase().rpc('is_content_tester');
  // Antes de aplicar la migración la función no existe: nadie es tester.
  if (error) return false;
  return Boolean(data);
}

export async function updateSettings(
  userId: string,
  patch: {
    profile_visibility?: ProfileVisibility;
    show_region?: boolean;
    show_online?: boolean;
    notify_challenges?: boolean;
  },
) {
  const { error } = await requireSupabase()
    .from('user_settings')
    .update(patch)
    .eq('user_id', userId);
  if (error) throw error;
}

export interface ProfilePatch {
  /** El nombre de jugador: la base lo copia a username (un solo nombre para todo). */
  display_name?: string;
  avatar_id?: string;
  daily_goal_minutes?: number;
  region?: string | null;
  avatar_path?: string | null;
}

export async function updateProfile(userId: string, patch: ProfilePatch) {
  const { error } = await requireSupabase().from('profiles').update(patch).eq('id', userId);
  if (error) throw error;
}

/** Evolución del ELO (sólo el dueño puede leer su historial, por RLS). Orden cronológico. */
export async function fetchRatingHistory(
  userId: string,
  languageCode: string,
): Promise<RatingPoint[]> {
  const { data, error } = await requireSupabase()
    .from('rating_history')
    .select('rating_after, delta, created_at, reason')
    .eq('user_id', userId)
    .eq('language_code', languageCode)
    .order('created_at', { ascending: false })
    .order('id', { ascending: false })
    .limit(MAX_CHART_POINTS);
  if (error) throw error;
  return data
    .map((r) => ({
      rating: r.rating_after,
      delta: r.delta ?? 0,
      at: r.created_at,
      reason: r.reason,
    }))
    .reverse();
}

export interface MatchHistoryEntry {
  battleId: string;
  endedAt: string;
  isRanked: boolean;
  result: MatchResult | null;
  forfeited: boolean;
  score: number;
  correctAnswers: number;
  totalAnswers: number;
  ratingDelta: number | null;
  ratingAfter: number | null;
  /** null si el rival borró su cuenta. */
  /** null si el rival borró su cuenta. Un bot no tiene id (isBot). */
  opponent: {
    id: string | null;
    username: string | null;
    avatarId: string | null;
    isBot: boolean;
  } | null;
  opponentScore: number | null;
}

export const MATCH_PAGE_SIZE = 20;

/** Partidas terminadas del usuario actual, más recientes primero. `before` pagina por fecha. */
export async function fetchMatchHistory(
  before: string | null,
  limit = MATCH_PAGE_SIZE,
): Promise<MatchHistoryEntry[]> {
  const { data, error } = await requireSupabase().rpc('get_match_history', {
    p_limit: limit,
    // La función acepta NULL (primera página); los tipos generados no lo reflejan.
    p_before: before as string,
  });
  if (error) throw error;
  return data.map((row) => ({
    battleId: row.battle_id,
    endedAt: row.ended_at,
    isRanked: row.is_ranked,
    result: isMatchResult(row.result) ? row.result : null,
    forfeited: row.forfeited,
    score: row.score,
    correctAnswers: row.correct_answers,
    totalAnswers: row.total_answers,
    ratingDelta:
      row.rating_after != null && row.rating_before != null
        ? row.rating_after - row.rating_before
        : null,
    ratingAfter: row.rating_after ?? null,
    // Bot: sin id pero con nombre. Cuenta borrada: sin id ni nombre.
    opponent:
      row.opponent_id || row.opponent_username
        ? {
            id: row.opponent_id ?? null,
            username: row.opponent_username ?? null,
            avatarId: row.opponent_avatar_id ?? null,
            isBot: !row.opponent_id,
          }
        : null,
    opponentScore: row.opponent_score ?? null,
  }));
}

export interface Achievement {
  id: string;
  category: string;
  title: string;
  description: string;
  icon: string;
  threshold: number;
  progress: number;
  unlockedAt: string | null;
}

export async function fetchMyAchievements(): Promise<Achievement[]> {
  const { data, error } = await requireSupabase().rpc('get_my_achievements');
  if (error) throw error;
  return data.map((a) => ({
    id: a.id,
    category: a.category,
    title: a.title_es,
    description: a.description_es,
    icon: a.icon,
    threshold: a.threshold,
    progress: a.progress,
    unlockedAt: a.unlocked_at ?? null,
  }));
}

/** xp_progress() del servidor. */
export interface PublicXp {
  total: number;
  level: number;
  into: number;
  need: number;
  remaining: number;
}

export interface PublicProfile {
  id: string;
  username: string;
  /**
   * Hay un bloqueo entre los dos (20270208120000): el servidor sólo manda id y nombre. blocked_by_me
   * dice si lo bloqueé yo (para ofrecer desbloquear) o él a mí (perfil no disponible).
   */
  blocked?: boolean;
  blocked_by_me?: boolean;
  /** Título elegido (20270211120000); null = el de su nivel. Ausente con un servidor anterior. */
  title_choice?: string | null;
  display_name: string | null;
  avatar_id: string;
  avatar_path?: string | null;
  /** Marco y fondo puestos (ids de shared/cosmetics.ts). */
  frame_id?: string | null;
  background_id?: string | null;
  public_code: string;
  created_at: string;
  /** false si el perfil es privado: sólo llegan identidad y rango. */
  is_public: boolean;
  /** Mi relación con este jugador ('self' en el perfil propio). */
  friendship?: FriendshipState | 'self';
  /** País (sólo si el jugador eligió mostrarlo). */
  region?: string | null;
  rating: { rating: number; games_played: number } | null;
  /**
   * Nivel y XP (lo último que sincronizó ese jugador; migración 20270203120000). null = nunca
   * sincronizó (se muestra nivel 0); undefined = servidor sin la migración (no se muestra).
   */
  xp?: PublicXp | null;
  stats?: {
    wins: number;
    losses: number;
    draws: number;
    peak_rating: number;
    best_win_streak: number;
  } | null;
  learning?: {
    lessons_completed: number;
    /** SRS v1: sólo para las builds anteriores. No se muestra como «Dominadas» (AL12, P2). */
    words_mastered: number;
    /**
     * Mastery Engine: unidades dominadas según la evidencia, o null (o ausente, con un servidor
     * anterior) mientras el motor no esté habilitado para mostrarse. Entonces no hay «Dominadas».
     */
    concepts_mastered?: number | null;
    best_streak_days: number;
    /** Racha actual de días de estudio (20270207120000; ausente con un servidor anterior). */
    current_streak?: number;
    stars_earned: number;
    golden_lessons: number;
  };
  achievements?: {
    id: string;
    title: string;
    icon: string;
    category: string;
    unlocked_at: string;
  }[];
}

export async function fetchPublicProfile(userId: string): Promise<PublicProfile | null> {
  const { data, error } = await requireSupabase().rpc('get_public_profile', {
    p_user_id: userId,
  });
  if (error) throw error;
  return (data ?? null) as unknown as PublicProfile | null;
}

export interface CompetitiveStats {
  games: number;
  wins: number;
  draws: number;
  losses: number;
  /** Suma de variaciones de ELO en partidas ranked del período. */
  rating_delta: number;
  best_win_streak: number;
}

/** Estadísticas propias de los últimos `days` días (null = desde siempre). */
export async function fetchCompetitiveStats(days: number | null): Promise<CompetitiveStats> {
  const { data, error } = await requireSupabase().rpc('get_competitive_stats', { p_days: days });
  if (error) throw error;
  return data as unknown as CompetitiveStats;
}

/** ELO propio en cada idioma donde haya jugado o tenga rating. */
export async function fetchMyRatings(userId: string): Promise<Record<string, number>> {
  const { data, error } = await requireSupabase()
    .from('player_ratings')
    .select('language_code, rating')
    .eq('user_id', userId);
  if (error) throw error;
  return Object.fromEntries(data.map((r) => [r.language_code, r.rating]));
}

/** Partidas de Ranked jugadas en total (todos los idiomas, contra bots y personas). */
export async function fetchMyRankedGamesPlayed(userId: string): Promise<number> {
  const { data, error } = await requireSupabase()
    .from('player_ratings')
    .select('games_played')
    .eq('user_id', userId);
  if (error) throw error;
  return data.reduce((n, r) => n + (r.games_played ?? 0), 0);
}

/** ELO propio y si estás posicionado (alguna victoria), por idioma: el rango de «Mis idiomas». */
export async function fetchMyStandings(
  userId: string,
): Promise<Record<string, { rating: number; placed: boolean }>> {
  const { data, error } = await requireSupabase()
    .from('player_ratings')
    .select('language_code, rating, wins')
    .eq('user_id', userId);
  if (error) throw error;
  return Object.fromEntries(
    data.map((r) => [r.language_code, { rating: r.rating, placed: r.wins > 0 }]),
  );
}

/** Pico de ELO por idioma, sólo donde estás posicionado (alguna victoria): de ahí sale el marco de rango. */
export interface RatingPeak {
  language: string;
  peak: number;
}

/** Una partida (u otro movimiento de ELO) que te dejó en `minRating` o más. */
export interface RatingReached {
  language: string;
  battleId: string | null;
}

export interface RankFrameEvidence {
  /** Picos por idioma donde estás posicionado. */
  peaks: RatingPeak[];
  /** Todas las veces que tu ELO quedó en `minRating` o más (cualquier idioma). */
  reached: RatingReached[];
}

/**
 * Lo necesario para saber si un marco de rango ya lo desbloqueaste: los picos por idioma y el
 * historial de ELO desde el piso de ese rango (con la partida, para no contar la que se festeja).
 */
export async function fetchRankFrameEvidence(
  userId: string,
  minRating: number,
): Promise<RankFrameEvidence> {
  const db = requireSupabase();
  const [peaks, reached] = await Promise.all([
    db
      .from('player_ratings')
      .select('language_code, peak_rating, wins')
      .eq('user_id', userId)
      .gt('wins', 0),
    db
      .from('rating_history')
      .select('language_code, battle_id')
      .eq('user_id', userId)
      .gte('rating_after', minRating)
      .limit(20),
  ]);
  if (peaks.error) throw peaks.error;
  if (reached.error) throw reached.error;
  return {
    peaks: peaks.data.map((r) => ({ language: r.language_code, peak: r.peak_rating })),
    reached: reached.data.map((r) => ({ language: r.language_code, battleId: r.battle_id })),
  };
}

export type ReportReason = 'sexual' | 'violent' | 'hateful' | 'impersonation' | 'other';

/** Reporta la foto de perfil actual de un jugador (idempotente por foto y reportante). */
export async function reportAvatar(
  userId: string,
  reason: ReportReason,
): Promise<{ reported: boolean; hidden: boolean }> {
  const { data, error } = await requireSupabase().rpc('report_avatar', {
    p_user_id: userId,
    p_reason: reason,
  });
  if (error) throw error;
  return data as unknown as { reported: boolean; hidden: boolean };
}
