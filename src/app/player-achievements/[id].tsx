import { router, useLocalSearchParams } from 'expo-router';
import { Lock } from 'lucide-react-native';
import { StyleSheet } from 'react-native';

import {
  EmptyState,
  ErrorState,
  LoadingState,
  Screen,
  ScreenHeader,
  Text,
  colors,
} from '@/design-system';
import { MedalGrid } from '@/features/profile/components/MedalGrid';
import { byLevel, earnedCount, theirMedals } from '@/features/profile/families';
import { usePublicProfile } from '@/features/profile/hooks';
import { medalStrings } from '@/features/profile/medalStrings';
import { useStrings } from '@/i18n';
import { playerAchievementsStrings } from '@/i18n/screens/player-achievements';

/** Logros de otro jugador, primero los de nivel más alto. Mismos datos que su perfil (get_public_profile). */
export default function PlayerAchievementsScreen() {
  const t = useStrings(playerAchievementsStrings);
  const m = useStrings(medalStrings);
  const { id } = useLocalSearchParams<{ id: string }>();
  const player = usePublicProfile(id);
  const back = () => router.back();

  if (player.isPending) return <LoadingState />;
  if (player.isError) return <ErrorState onRetry={() => void player.refetch()} />;
  const p = player.data;
  if (!p || p.blocked || !p.is_public) {
    return (
      <Screen>
        <ScreenHeader title={p ? m.theirTitle(p.username) : ''} onBack={back} />
        <EmptyState
          icon={<Lock color={colors.textMuted} size={36} />}
          title={p?.blocked ? t.unavailable : t.privateProfile}
        />
      </Screen>
    );
  }

  const medals = byLevel(theirMedals(p.achievements ?? []));
  return (
    <Screen
      edges={['top', 'bottom']}
      onRefresh={() => void player.refetch()}
      refreshing={player.isRefetching}
    >
      <ScreenHeader title={m.theirTitle(p.username)} onBack={back} />
      <Text color="textMuted" style={styles.count}>
        {m.count(earnedCount(medals), medals.length)}
      </Text>
      <MedalGrid medals={medals} theirs />
    </Screen>
  );
}

const styles = StyleSheet.create({ count: { fontSize: 15, lineHeight: 20 } });
