import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';

import { playerStrings } from '../strings';

/** Desde cuántas correctas seguidas aparece la racha. */
export const LESSON_STREAK_FROM = 2;

/**
 * «🔥 3 seguidas» al lado de la barra de progreso: aparece desde la segunda correcta seguida y da un
 * saltito cada vez que sube. Un error la apaga.
 */
export function LessonStreak({ count }: { count: number }) {
  const styles = useStyles();
  const t = useStrings(playerStrings);
  const scale = useSharedValue(1);
  useEffect(() => {
    if (count < LESSON_STREAK_FROM) return;
    scale.value = withSequence(
      withTiming(1.25, { duration: 120 }),
      withTiming(1, { duration: 180 }),
    );
  }, [count, scale]);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  if (count < LESSON_STREAK_FROM) return null;
  return (
    <Animated.View
      entering={FadeIn.duration(160)}
      exiting={FadeOut.duration(160)}
      style={[styles.chip, animated]}
      accessibilityLabel={t.streakLabel(count)}
      accessibilityLiveRegion="polite"
    >
      <Text variant="bodyStrong" color="streak" style={styles.text}>
        🔥 {t.streak(count)}
      </Text>
    </Animated.View>
  );
}

/** Correctas seguidas al final de la lista de intentos. */
export function trailingCorrect(attempts: readonly { correct: boolean }[]): number {
  let n = 0;
  for (let i = attempts.length - 1; i >= 0 && attempts[i]!.correct; i--) n++;
  return n;
}

/** Con la última respuesta llegó a `n` seguidas por primera vez en la sesión. */
export function firstRunOf(n: number, attempts: readonly { correct: boolean }[]): boolean {
  let run = 0;
  const at = attempts.findIndex((a) => (run = a.correct ? run + 1 : 0) === n);
  return at >= 0 && at === attempts.length - 1;
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    chip: {
      paddingHorizontal: spacing.sm + 2,
      paddingVertical: 4,
      borderRadius: radii.pill,
      borderWidth: 1.5,
      borderColor: colors.streak,
      backgroundColor: 'rgba(251,146,60,0.14)',
    },
    text: { fontWeight: '800' },
  }),
);
