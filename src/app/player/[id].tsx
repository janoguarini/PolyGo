import { router, useLocalSearchParams } from 'expo-router';
import { Ban, Lock, Star, UserX } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import {
  Card,
  EmptyState,
  ErrorState,
  LoadingState,
  Screen,
  ScreenHeader,
  StatTile,
  Text,
  colors,
  spacing,
  useTheme,
} from '@/design-system';
import { useAuth } from '@/features/auth/AuthProvider';
import { BlockUserButton } from '@/features/blocks/BlockUserButton';
import { useBlockedIds, useUnblockUser } from '@/features/blocks/api';
import { useFriends } from '@/features/friends/api';
import { FriendButton } from '@/features/friends/FriendButton';
import { TrophyCase } from '@/features/profile/components/TrophyCase';
import { ProfileHeader, RankSummaryCard } from '@/features/profile/components/ProfileHeader';
import { StatsRow } from '@/features/profile/components/ProfileSections';
import { PublicLanguagesCard } from '@/features/profile/components/PublicLanguages';
import { ReportPhotoButton } from '@/features/profile/components/ReportPhotoButton';
import { familyLevels } from '@/features/profile/families';
import { usePublicProfile } from '@/features/profile/hooks';
import { useLocale, useStrings } from '@/i18n';
import { playerStrings } from '@/i18n/screens/player';
import { PlayerTitle } from '@/features/xp/PlayerTitle';
import { PlayerXpPanel } from '@/features/xp/PlayerXpPanel';
import { STARTING_XP } from '@/features/xp/startingXp';

const JOINED_OPTIONS: Intl.DateTimeFormatOptions = { month: 'long', year: 'numeric' };

/**
 * Perfil de otro jugador, con el mismo formato que el propio: encabezado con avatar, nombre y rango
 * sobre su fondo, y debajo secciones. La función del servidor decide qué mostrar según su
 * visibilidad.
 */
export default function PlayerScreen() {
  useTheme();
  const t = useStrings(playerStrings);
  const locale = useLocale();
  const { id } = useLocalSearchParams<{ id: string }>();
  const player = usePublicProfile(id);
  const { session } = useAuth();
  const blockedIds = useBlockedIds();
  const unblock = useUnblockUser();
  // Racha de un amigo: la lista de amigos ya la trae (respaldo si el servidor todavía no la manda).
  const friendStreak = useFriends().data?.find(
    (f) => f.userId === id && f.state === 'friends',
  )?.streak;
  const back = () => router.back();

  if (player.isPending) return <LoadingState />;
  if (player.isError) return <ErrorState onRetry={() => void player.refetch()} />;
  if (!player.data)
    return (
      <Screen>
        <ScreenHeader title={t.player} onBack={back} />
        <EmptyState
          icon={<UserX color={colors.textMuted} size={36} />}
          title={t.notFound}
          message={t.notFoundMessage}
        />
      </Screen>
    );

  const p = player.data;
  if (blockedIds.has(p.id) || p.blocked_by_me) {
    return (
      <Screen>
        <ScreenHeader title={t.player} onBack={back} />
        <EmptyState
          icon={<Ban color={colors.textMuted} size={36} />}
          title={t.blockedTitle(p.username)}
          message={t.blockedMessage}
          actionLabel={unblock.isPending ? t.unblocking : t.unblock}
          onAction={() => unblock.mutate(p.id)}
        />
      </Screen>
    );
  }
  // Me bloqueó: no se ve su perfil (sin decir que fue un bloqueo).
  if (p.blocked) {
    return (
      <Screen>
        <ScreenHeader title={t.player} onBack={back} />
        <EmptyState
          icon={<UserX color={colors.textMuted} size={36} />}
          title={t.unavailableTitle}
          message={t.unavailableMessage}
        />
      </Screen>
    );
  }
  const stats = p.stats;
  const games = stats ? stats.wins + stats.losses + stats.draws : 0;
  const families = familyLevels(p.achievements?.map((a) => a.id) ?? []);
  const isOther = p.id !== session?.user.id;
  const currentStreak = p.learning?.current_streak ?? friendStreak;
  // Sin estadísticas (perfil privado) no se sabe si ganó alguna: se muestra sin posicionar.
  const headerRating = p.rating ? { rating: p.rating.rating, wins: stats?.wins ?? 0 } : null;
  // Nivel y XP como en el perfil propio, sin el «+XP» recién ganado (eso es sólo para uno mismo).
  const xp =
    p.xp === undefined
      ? undefined
      : p.xp === null
        ? STARTING_XP
        : { ...p.xp, level_before: p.xp.level, initial: true, granted: [], granted_total: 0 };

  return (
    <Screen onRefresh={() => void player.refetch()} refreshing={player.isRefetching}>
      <ScreenHeader title={t.profile} onBack={back} />

      <ProfileHeader
        profile={p}
        rating={headerRating}
        readonly
        showRank={false}
        // Igual que el perfil propio: Nombre y debajo su título elegido, sin @usuario repetido.
        subtitle={xp ? <PlayerTitle xp={xp} choice={p.title_choice} /> : null}
        footer={xp ? <PlayerXpPanel xp={xp} /> : null}
      />
      {/* Igual que el perfil propio: rango, y debajo partidas, victorias y % de victorias. */}
      {headerRating ? <RankSummaryCard rating={headerRating} interactive={false} /> : null}
      {/* Victorias, partidas, % y su racha actual (🔥), todo en la misma franja. */}
      {stats || currentStreak !== undefined ? (
        <StatsRow
          rating={stats ? { games_played: games, wins: stats.wins } : null}
          streak={currentStreak}
        />
      ) : null}
      {p.friendship && p.friendship !== 'self' ? (
        <FriendButton userId={p.id} username={p.username} state={p.friendship} />
      ) : null}
      {p.is_public ? <PublicLanguagesCard userId={p.id} /> : null}

      {!p.is_public ? (
        <Card style={styles.private}>
          <Lock color={colors.textMuted} size={20} />
          <Text color="textMuted" style={styles.flex}>
            {t.private}
          </Text>
        </Card>
      ) : (
        <>
          {/* Lo primero de sus estadísticas: los logros, en su vitrina (tocarla abre todos). */}
          <TrophyCase
            families={families}
            onPress={() =>
              router.push({ pathname: '/player-achievements/[id]', params: { id: p.id } })
            }
          />

          {stats ? (
            <>
              <SectionHeader title={`⚔️ ${t.competitive}`} />
              <View style={styles.grid}>
                <StatTile
                  label={t.bestStreak}
                  value={String(stats.best_win_streak)}
                  hint={t.winsHint}
                />
                <StatTile label={t.peakElo} value={String(stats.peak_rating)} />
              </View>
            </>
          ) : null}

          {p.learning ? (
            <>
              <SectionHeader title={`📚 ${t.learning}`} />
              <View style={styles.grid}>
                <StatTile
                  label={t.stars}
                  value={String(p.learning.stars_earned ?? 0)}
                  icon={<Star color={colors.gold} fill={colors.gold} size={18} />}
                  hint={t.golden(p.learning.golden_lessons ?? 0)}
                />
                <StatTile label={t.lessons} value={String(p.learning.lessons_completed)} />
                {typeof p.learning.concepts_mastered === 'number' ? (
                  <StatTile
                    label={t.mastered}
                    value={String(p.learning.concepts_mastered)}
                    hint={t.masteredHint}
                  />
                ) : null}
                <StatTile
                  label={t.recordStreak}
                  value={t.days(p.learning.best_streak_days)}
                  hint={t.studyDays}
                />
              </View>
            </>
          ) : null}
        </>
      )}

      {/* Al final de todo: desde cuándo juega, y denunciar foto / bloquear. */}
      <View style={styles.meta}>
        <Text variant="caption" align="center">
          {t.since(
            p.public_code,
            new Intl.DateTimeFormat(locale, JOINED_OPTIONS).format(new Date(p.created_at)),
          )}
        </Text>
        {isOther ? (
          <View style={styles.actions}>
            <ReportPhotoButton
              userId={p.id}
              username={p.username}
              hasPhoto={Boolean(p.avatar_path)}
            />
            <BlockUserButton userId={p.id} username={p.username} />
          </View>
        ) : null}
      </View>
    </Screen>
  );
}

/** Título de sección, igual que en el perfil propio. */
function SectionHeader({ title }: { title: string }) {
  return (
    <View style={styles.section}>
      <Text variant="heading">{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  meta: { alignItems: 'center', gap: spacing.xs, marginTop: spacing.lg },
  actions: { flexDirection: 'row', justifyContent: 'center', gap: spacing.xl },
  private: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  flex: { flex: 1, gap: spacing.xxs },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  section: { marginTop: spacing.sm },
});
