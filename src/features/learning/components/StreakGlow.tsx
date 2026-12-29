import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { colors } from '@/design-system';

/** Un borde de color alrededor de la pantalla mientras dura la racha de seguidas. */
export function StreakGlow({ on, color = colors.streak }: { on: boolean; color?: string }) {
  const reduced = useReducedMotion();
  const opacity = useSharedValue(0);
  useEffect(() => {
    opacity.value = withTiming(on ? 0.85 : 0, { duration: reduced ? 0 : 260 });
  }, [on, opacity, reduced]);
  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
  return (
    <Animated.View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, styles.edge, { borderColor: color }, style]}
    />
  );
}

const styles = StyleSheet.create({ edge: { borderWidth: 3, borderRadius: 28 } });
