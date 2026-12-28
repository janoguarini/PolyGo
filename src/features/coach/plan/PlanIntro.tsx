import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { Button, calmEnter, Mascot, Screen, Text, spacing } from '@/design-system';

import { useIntroSeen } from './api';
import { usePlanCopy } from './copy';

/** La primera vez que se arma el plan: qué miró, de dónde salió y qué armó. Una sola vez, sin espera. */
export function PlanIntro({
  planId,
  intro,
}: {
  planId: string;
  intro: { errors: number; lessons: number; ranked: number; topics: number };
}) {
  const t = usePlanCopy();
  const seen = useIntroSeen();
  return (
    <Screen
      contentStyle={styles.content}
      footer={<Button label={t.introCta} size="lg" onPress={() => seen(planId)} />}
    >
      <View style={styles.center} pointerEvents="none">
        <Mascot pose="thinking" height={170} />
      </View>
      <Text variant="display" align="center" accessibilityRole="header">
        {t.introTitle(intro.errors)}
      </Text>
      <Animated.View entering={calmEnter(100)} style={styles.lines}>
        <Text align="center" color="text">
          {t.introFrom(intro.lessons, intro.ranked)}
        </Text>
        <Text variant="heading" align="center" color="textStrong">
          {t.introTopics(intro.topics)}
        </Text>
      </Animated.View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, justifyContent: 'center', gap: spacing.xl },
  center: { alignItems: 'center' },
  lines: { gap: spacing.lg },
});
