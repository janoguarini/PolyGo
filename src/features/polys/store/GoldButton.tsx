import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { Text } from '@/design-system';

import type { StoreSizes } from './layout';
import { C } from './theme';

const SHINE = 50;

function Shine({ width }: { width: number }) {
  const x = useSharedValue(-120);
  useEffect(() => {
    x.value = withDelay(
      1000,
      withRepeat(
        withSequence(
          withTiming(-120, { duration: 0 }),
          withTiming(width + SHINE, { duration: 990, easing: Easing.inOut(Easing.quad) }),
          withTiming(width + SHINE, { duration: 3510 }),
        ),
        -1,
      ),
    );
    return () => cancelAnimation(x);
  }, [width, x]);
  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }, { rotate: '14deg' }],
  }));
  return (
    <Animated.View style={[styles.shine, style]} pointerEvents="none">
      <LinearGradient
        colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.55)', 'rgba(255,255,255,0)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={StyleSheet.absoluteFill}
      />
    </Animated.View>
  );
}

/** El botón dorado, con un brillo que lo recorre. La segunda línea es el precio. */
export function GoldButton({
  label,
  detail,
  sizes,
  loading = false,
  disabled = false,
  moving,
  onPress,
}: {
  label: string;
  /** Si la línea va a aparecer después, '' le guarda el lugar. */
  detail?: string;
  sizes: Pick<StoreSizes, 'button' | 'cta' | 'ctaLine'>;
  loading?: boolean;
  disabled?: boolean;
  moving: boolean;
  onPress: () => void;
}) {
  const [width, setWidth] = useState(0);
  const reduced = useReducedMotion();
  const off = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={detail ? `${label}, ${detail}` : label}
      accessibilityState={{ disabled: off, busy: loading }}
      disabled={off}
      onPress={onPress}
      onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
      style={({ pressed }) => [
        styles.button,
        { minHeight: sizes.button },
        disabled && styles.off,
        pressed && styles.pressed,
      ]}
    >
      <LinearGradient
        colors={['#FFE27A', C.goldEdge, '#F59E0B']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      {moving && !reduced && !off && width > 0 ? <Shine width={width} /> : null}
      {/* Cargando, el texto queda en su lugar (invisible): el botón no cambia de alto. */}
      <View style={loading && styles.hidden}>
        <Text
          style={[styles.label, { fontSize: sizes.cta, lineHeight: sizes.ctaLine }]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {label}
        </Text>
        {detail === undefined ? null : (
          <Text style={styles.detail} numberOfLines={1} adjustsFontSizeToFit>
            {detail || ' '}
          </Text>
        )}
      </View>
      {loading ? (
        <ActivityIndicator color={C.onGold} style={StyleSheet.absoluteFill} testID="buying" />
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'stretch',
    borderRadius: 18,
    overflow: 'hidden',
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
    boxShadow: '0 0 22px rgba(255,201,74,0.28)',
  },
  off: { opacity: 0.55 },
  pressed: { transform: [{ scale: 0.98 }] },
  hidden: { opacity: 0 },
  label: { fontWeight: '900', color: C.onGold, textAlign: 'center' },
  detail: {
    fontSize: 14,
    lineHeight: 17,
    fontWeight: '700',
    color: C.onGold,
    textAlign: 'center',
  },
  shine: { position: 'absolute', top: -12, bottom: -12, left: 0, width: SHINE },
});
