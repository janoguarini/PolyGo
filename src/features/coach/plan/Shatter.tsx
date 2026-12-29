import { useEffect, useState, type ReactNode } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';

import { Text, colors, themedStyles } from '@/design-system';

const COLS = Platform.OS === 'android' ? 3 : 4;
const ROWS = 2;
const FALL_MS = 560;
/** Cuánto se lee el error antes de partirse. */
export const SHATTER_HOLD_MS = 320;

/**
 * Lo que había puesto se parte en pedazos y cae. Sólo mueve transform y opacity. Con «reducir movimiento»
 * queda tachado y quieto. Decorativo: el resultado lo dice la pantalla.
 */
export function Shatter({ text, hold = SHATTER_HOLD_MS }: { text: string; hold?: number }) {
  const styles = useStyles();
  const reduced = useReducedMotion();
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  const [broken, setBroken] = useState(false);
  const fall = useSharedValue(0);
  useEffect(() => {
    if (reduced || !box || broken) return;
    const timer = setTimeout(() => setBroken(true), hold);
    return () => clearTimeout(timer);
  }, [reduced, box, broken, hold]);
  useEffect(() => {
    if (!broken) return;
    fall.value = withDelay(
      60,
      withTiming(1, { duration: FALL_MS, easing: Easing.in(Easing.quad) }),
    );
  }, [broken, fall]);

  const line = (
    <Text style={styles.text} align="center">
      {text}
    </Text>
  );
  return (
    <View
      pointerEvents="none"
      accessible={false}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <View
        style={broken && styles.gone}
        onLayout={({ nativeEvent: { layout } }) =>
          setBox((b) => b ?? { w: layout.width, h: layout.height })
        }
      >
        {line}
      </View>
      {broken && box
        ? Array.from({ length: COLS * ROWS }, (_, i) => (
            <Piece key={i} index={i} box={box} fall={fall}>
              {line}
            </Piece>
          ))
        : null}
    </View>
  );
}

function Piece({
  index,
  box,
  fall,
  children,
}: {
  index: number;
  box: { w: number; h: number };
  fall: SharedValue<number>;
  children: ReactNode;
}) {
  const col = index % COLS;
  const row = Math.floor(index / COLS);
  const [w, h] = [box.w / COLS, box.h / ROWS];
  // Siempre igual para el mismo pedazo: los de los costados se abren más y los de abajo caen antes.
  const dx = (col - (COLS - 1) / 2) * 26 + (row ? 6 : -6);
  const dy = 54 + ((index * 37) % 46) + row * 14;
  const turn = ((index * 53) % 70) - 35;
  const style = useAnimatedStyle(() => ({
    opacity: 1 - fall.value,
    transform: [
      { translateX: dx * fall.value },
      { translateY: dy * fall.value },
      { rotate: `${turn * fall.value}deg` },
    ],
  }));
  return (
    <Animated.View
      style={[{ position: 'absolute', left: col * w, top: row * h, width: w, height: h }, style]}
    >
      <View style={StyleSheet.absoluteFill}>
        <View style={{ width: w, height: h, overflow: 'hidden' }}>
          <View style={{ position: 'absolute', left: -col * w, top: -row * h, width: box.w }}>
            {children}
          </View>
        </View>
      </View>
    </Animated.View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    text: {
      fontSize: 22,
      lineHeight: 30,
      fontWeight: '800',
      color: colors.danger,
      textDecorationLine: 'line-through',
    },
    gone: { opacity: 0 },
  }),
);
