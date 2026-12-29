import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import {
  ErrorState,
  LoadingState,
  ProgressBar,
  Screen,
  ScreenHeader,
  Text,
  spacing,
} from '@/design-system';
import { useCoachTopic } from '@/features/coach/plan/api';
import { usePlanCopy } from '@/features/coach/plan/copy';
import { useSeen } from '@/features/coach/plan/events';
import { ErrorRow, shortDate, StateChip } from '@/features/coach/plan/ErrorRow';

/** Un tema: su estado, dónde lo fallaste y cómo te va cada día. */
export default function CoachTopicScreen() {
  const t = usePlanCopy();
  const {
    key = '',
    title = '',
    explain = '',
  } = useLocalSearchParams<{
    key: string;
    title: string;
    explain: string;
  }>();
  const topic = useCoachTopic(key);
  useSeen('topic_history_viewed', topic.data ? { state: topic.data.state } : null);
  return (
    <Screen
      edges={['top', 'bottom']}
      contentStyle={styles.content}
      header={<ScreenHeader title="" onBack={() => router.back()} />}
    >
      <View style={styles.head}>
        <Text variant="title" color="textStrong" accessibilityRole="header">
          {title}
        </Text>
        {topic.data ? (
          <View style={styles.chip}>
            <StateChip state={topic.data.state} />
          </View>
        ) : null}
        {explain ? <Text color="text">{explain}</Text> : null}
      </View>
      {topic.isLoading ? (
        <LoadingState />
      ) : !topic.data ? (
        <ErrorState offline={topic.isPaused} onRetry={() => void topic.refetch()} />
      ) : (
        <>
          <View style={styles.section}>
            <Text variant="heading" color="textStrong" accessibilityRole="header">
              {t.how}
            </Text>
            {topic.data.days.length === 0 ? <Text color="textMuted">{t.noDays}</Text> : null}
            {topic.data.days.map((d) => (
              <View key={d.on} style={styles.day} accessible>
                <Text style={styles.date}>{shortDate(d.on)}</Text>
                <View style={styles.flex}>
                  <ProgressBar value={d.total ? d.correct / d.total : 0} height={8} />
                </View>
                <Text variant="bodyStrong" color="textStrong">
                  {t.score(d.correct, d.total)}
                </Text>
              </View>
            ))}
          </View>
          {topic.data.items.length > 0 ? (
            <View>
              <Text variant="heading" color="textStrong" accessibilityRole="header">
                {t.where}
              </Text>
              {topic.data.items.map((e) => (
                <ErrorRow key={e.key} error={e} chip />
              ))}
            </View>
          ) : null}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.xxl },
  head: { gap: spacing.sm },
  chip: { alignItems: 'flex-start' },
  section: { gap: spacing.md },
  day: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  date: { minWidth: 64 },
  flex: { flex: 1 },
});
