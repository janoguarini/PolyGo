import { router } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ErrorState, LoadingState, Screen, ScreenHeader, Text } from '@/design-system';
import { MedalGrid } from '@/features/profile/components/MedalGrid';
import { byNearness, earnedCount, myMedals } from '@/features/profile/families';
import { useMyAchievements } from '@/features/profile/hooks';
import { medalStrings } from '@/features/profile/medalStrings';
import { achievementStrings } from '@/features/profile/strings';
import { useStrings } from '@/i18n';

/** Todos mis logros, primero los que tengo más cerca. */
export default function AchievementsScreen() {
  const t = useStrings(medalStrings);
  const a = useStrings(achievementStrings);
  const achievements = useMyAchievements();

  if (achievements.isPending) return <LoadingState label={a.loading} />;
  if (achievements.isError || !achievements.data)
    return <ErrorState onRetry={() => void achievements.refetch()} />;

  const medals = byNearness(myMedals(achievements.data));
  return (
    <Screen
      edges={['top', 'bottom']}
      onRefresh={() => void achievements.refetch()}
      refreshing={achievements.isRefetching}
    >
      <ScreenHeader title={t.title} onBack={() => router.back()} />
      <Text color="textMuted" style={styles.count}>
        {`${t.count(earnedCount(medals), medals.length)}. ${t.nearestFirst}`}
      </Text>
      <MedalGrid medals={medals} />
    </Screen>
  );
}

const styles = StyleSheet.create({ count: { fontSize: 15, lineHeight: 20 } });
