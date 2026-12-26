import { Heart, HeartCrack } from 'lucide-react-native';
import { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { colors, spacing, useTheme } from '@/design-system';
import { useStrings } from '@/i18n';

import { skipLevelStrings } from '../strings';

/** Corazones de la prueba: uno se rompe con cada error. */
export function Hearts({ left, total }: { left: number; total: number }) {
  useTheme();
  const t = useStrings(skipLevelStrings);
  return (
    <View
      style={styles.row}
      accessible
      accessibilityLabel={t.heartsLeft(left)}
      accessibilityLiveRegion="polite"
    >
      {Array.from({ length: total }, (_, i) => (
        // Se pierden de derecha a izquierda.
        <HeartIcon key={i} alive={i < left} />
      ))}
    </View>
  );
}

/** Al perderse: salta, se rompe y queda apagado. */
function HeartIcon({ alive }: { alive: boolean }) {
  const reduceMotion = useReducedMotion();
  const scale = useSharedValue(1);
  const before = useRef(alive);

  useEffect(() => {
    if (before.current && !alive && !reduceMotion) {
      scale.value = withSequence(
        withTiming(1.6, { duration: 140 }),
        withTiming(0.8, { duration: 160 }),
        withTiming(1, { duration: 140 }),
      );
    }
    before.current = alive;
  }, [alive, reduceMotion, scale]);

  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <Animated.View style={style}>
      {alive ? (
        <Heart color={colors.danger} fill={colors.danger} size={24} />
      ) : (
        <HeartCrack color={colors.textSubtle} size={24} />
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
});
