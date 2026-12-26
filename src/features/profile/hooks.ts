import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { useAuth } from '@/features/auth/AuthProvider';
import { metaRegistration } from '@/lib/metaEvents';

import {
  MATCH_PAGE_SIZE,
  completeOnboarding,
  fetchActiveSeason,
  fetchIsContentTester,
  fetchCompetitiveStats,
  fetchMatchHistory,
  fetchMyAchievements,
  fetchMyProfile,
  fetchRankFrameEvidence,
  fetchMyRankedGamesPlayed,
  fetchMyRatings,
  fetchMyStandings,
  fetchPublicProfile,
  fetchRatingHistory,
  reportAvatar,
  setTargetLanguage,
  updateProfile,
  updateSettings,
  type MyProfile,
  type OnboardingInput,
  type ProfilePatch,
  type ReportReason,
} from './api';

export const profileKeys = {
  me: (userId: string) => ['profile', 'me', userId] as const,
  season: ['season', 'active'] as const,
  ratingHistory: (userId: string, language: string) =>
    ['profile', 'rating-history', userId, language] as const,
  matches: (userId: string) => ['profile', 'matches', userId] as const,
  achievements: (userId: string) => ['profile', 'achievements', userId] as const,
  player: (userId: string) => ['profile', 'player', userId] as const,
  competitive: (userId: string, days: number | null) =>
    ['profile', 'competitive', userId, days] as const,
  ratings: (userId: string) => ['profile', 'ratings', userId] as const,
  rankFrameEvidence: (userId: string, minRating: number) =>
    ['profile', 'rank-frame-evidence', userId, minRating] as const,
  contentTester: (userId: string) => ['profile', 'content-tester', userId] as const,
};

export function useMyProfile() {
  const { session } = useAuth();
  const userId = session?.user.id;
  return useQuery({
    queryKey: profileKeys.me(userId ?? 'anonymous'),
    queryFn: () => fetchMyProfile(userId!),
    enabled: Boolean(userId),
  });
}

export function useIsContentTester() {
  const { session } = useAuth();
  const userId = session?.user.id;
  return useQuery({
    queryKey: profileKeys.contentTester(userId ?? 'anonymous'),
    queryFn: fetchIsContentTester,
    enabled: Boolean(userId),
    staleTime: 30 * 60_000,
  });
}

/**
 * Cambia de idioma al instante: el perfil en caché pasa al idioma nuevo antes de que responda el
 * servidor (si falla, vuelve al anterior). Después recarga todo lo que depende de él.
 */
export function useSetTargetLanguage() {
  return useSwitchStudy(setTargetLanguage, (language: string) => ({ language }));
}

/**
 * Cambio de lo que se estudia con caché optimista (idioma y, si hay, curso), usado por
 * useSetTargetLanguage y por useSwitchCourse (src/features/courses/hooks.ts). Si falla, vuelve al
 * anterior; al terminar recarga perfil, aprendizaje y clasificación. No toca XP, progreso ni ELO: el
 * XP es global y el progreso y el ELO de cada idioma quedan donde estaban.
 */
export function useSwitchStudy<T>(
  mutationFn: (input: T) => Promise<unknown>,
  targetOf: (input: T) => { language: string; courseCode?: string },
) {
  const qc = useQueryClient();
  const { session } = useAuth();
  const key = profileKeys.me(session?.user.id ?? 'anonymous');
  return useMutation({
    mutationFn,
    onMutate: async (input: T) => {
      const { language, courseCode } = targetOf(input);
      await qc.cancelQueries({ queryKey: key });
      const previous = qc.getQueryData<MyProfile>(key);
      if (previous) {
        qc.setQueryData<MyProfile>(key, {
          ...previous,
          profile: {
            ...previous.profile,
            target_language: language,
            // Sólo si el perfil ya tiene la columna (modelo de cursos aplicado).
            ...(courseCode && 'active_course_code' in previous.profile
              ? { active_course_code: courseCode }
              : {}),
          },
          // El rating es por idioma: llega con la recarga.
          rating: previous.rating?.language_code === language ? previous.rating : null,
        });
      }
      return { previous };
    },
    onError: (_error, _language, context) => {
      if (context?.previous) qc.setQueryData(key, context.previous);
    },
    onSettled: () =>
      Promise.all([
        qc.invalidateQueries({ queryKey: ['profile'] }),
        qc.invalidateQueries({ queryKey: ['learning'] }),
        qc.invalidateQueries({ queryKey: ['leaderboard'] }),
      ]),
  });
}

export function useActiveSeason() {
  return useQuery({
    queryKey: profileKeys.season,
    queryFn: fetchActiveSeason,
    staleTime: 10 * 60_000,
  });
}

export function useCompleteOnboarding() {
  const qc = useQueryClient();
  const { session } = useAuth();
  return useMutation({
    mutationFn: (input: OnboardingInput) => completeOnboarding(input),
    onSuccess: () => {
      // Meta Ads, «registro completado»: acá y no en la pantalla, que se cierra sola al recargarse el
      // perfil (y sus avisos se pierden con ella). Va antes de la recarga: apenas existe la cuenta.
      void metaRegistration();
      return qc.invalidateQueries({
        queryKey: profileKeys.me(session?.user.id ?? 'anonymous'),
      });
    },
  });
}

export function useUpdateSettings() {
  const qc = useQueryClient();
  const { session } = useAuth();
  const userId = session?.user.id ?? 'anonymous';
  return useMutation({
    mutationFn: (patch: Parameters<typeof updateSettings>[1]) => updateSettings(userId, patch),
    onSuccess: () => qc.invalidateQueries({ queryKey: profileKeys.me(userId) }),
  });
}

export function useUpdateProfile() {
  const qc = useQueryClient();
  const { session } = useAuth();
  const userId = session?.user.id ?? 'anonymous';
  return useMutation({
    mutationFn: (patch: ProfilePatch) => updateProfile(userId, patch),
    // El nombre y el avatar también se ven en la clasificación (la base iguala username).
    onSuccess: () =>
      Promise.all([
        qc.invalidateQueries({ queryKey: profileKeys.me(userId) }),
        qc.invalidateQueries({ queryKey: ['leaderboard'] }),
      ]),
  });
}

export function useRatingHistory() {
  const { session } = useAuth();
  const userId = session?.user.id;
  const language = useMyProfile().data?.profile.target_language;
  return useQuery({
    queryKey: profileKeys.ratingHistory(userId ?? 'anonymous', language ?? 'none'),
    queryFn: () => fetchRatingHistory(userId!, language!),
    enabled: Boolean(userId && language),
  });
}

export function useMatchHistory(pageSize = MATCH_PAGE_SIZE) {
  const { session } = useAuth();
  const userId = session?.user.id;
  return useInfiniteQuery({
    queryKey: [...profileKeys.matches(userId ?? 'anonymous'), pageSize],
    queryFn: ({ pageParam }) => fetchMatchHistory(pageParam, pageSize),
    initialPageParam: null as string | null,
    getNextPageParam: (last) =>
      last.length < pageSize ? undefined : (last[last.length - 1]?.endedAt ?? undefined),
    enabled: Boolean(userId),
  });
}

export function useMyAchievements() {
  const { session } = useAuth();
  const userId = session?.user.id;
  return useQuery({
    queryKey: profileKeys.achievements(userId ?? 'anonymous'),
    queryFn: fetchMyAchievements,
    enabled: Boolean(userId),
  });
}

export function usePublicProfile(userId: string | undefined) {
  return useQuery({
    queryKey: profileKeys.player(userId ?? 'none'),
    queryFn: () => fetchPublicProfile(userId!),
    enabled: Boolean(userId),
  });
}

export function useCompetitiveStats(days: number | null) {
  const { session } = useAuth();
  const userId = session?.user.id;
  return useQuery({
    queryKey: profileKeys.competitive(userId ?? 'anonymous', days),
    queryFn: () => fetchCompetitiveStats(days),
    enabled: Boolean(userId),
  });
}

export function useMyRatings() {
  const { session } = useAuth();
  const userId = session?.user.id;
  return useQuery({
    queryKey: profileKeys.ratings(userId ?? 'anonymous'),
    queryFn: () => fetchMyRatings(userId!),
    enabled: Boolean(userId),
  });
}

/**
 * Partidas de Ranked jugadas en total (gracia de los intersticiales). Cuelga de profileKeys.ratings: se
 * refresca al terminar cada partida, como el ELO.
 */
export function useMyRankedGamesPlayed(enabled = true) {
  const { session } = useAuth();
  const userId = session?.user.id;
  return useQuery({
    queryKey: [...profileKeys.ratings(userId ?? 'anonymous'), 'games-played'],
    queryFn: () => fetchMyRankedGamesPlayed(userId!),
    enabled: enabled && Boolean(userId),
  });
}

/** Rango por idioma (ELO + posicionado). Cuelga de profileKeys.ratings: se refresca con el ELO. */
export function useMyStandings() {
  const { session } = useAuth();
  const userId = session?.user.id;
  return useQuery({
    queryKey: [...profileKeys.ratings(userId ?? 'anonymous'), 'standings'],
    queryFn: () => fetchMyStandings(userId!),
    enabled: Boolean(userId),
  });
}

/**
 * Si ya desbloqueaste el marco del rango que empieza en `minRating` (picos e historial de ELO).
 * Siempre fresco: se consulta justo después de una partida.
 */
export function useRankFrameEvidence(minRating: number) {
  const { session } = useAuth();
  const userId = session?.user.id;
  return useQuery({
    queryKey: profileKeys.rankFrameEvidence(userId ?? 'anonymous', minRating),
    queryFn: () => fetchRankFrameEvidence(userId!, minRating),
    enabled: Boolean(userId),
    staleTime: 0,
  });
}

/** Reporta la foto de un jugador; si se ocultó, refresca su perfil. */
export function useReportAvatar(userId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (reason: ReportReason) => reportAvatar(userId, reason),
    onSuccess: (result) =>
      result.hidden
        ? Promise.all([
            qc.invalidateQueries({ queryKey: profileKeys.player(userId) }),
            qc.invalidateQueries({ queryKey: ['leaderboard'] }),
          ])
        : undefined,
  });
}
