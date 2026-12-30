import { useEffect, type ReactNode, type Ref } from 'react';
import type { StyleProp, TextInstance, ViewStyle } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { Text } from '@/design-system';
import type { TextProps } from '@/design-system/components/Text';

import type { PlusSizes } from './layout';

/** Colores fijos: esta pantalla se ve igual, oscura, también con el tema claro. */
export const C = {
  bg: '#0B0A1A',
  text: '#E7E5F7',
  muted: '#B3AED6',
  gold: '#FFC94A',
  ink: '#1A1040',
  line: '#2F2A58',
  raised: '#17142F',
  outline: '#6A5FAE',
  bad: '#F87171',
  ok: '#34D399',
} as const;
export const GOLD = ['#FFE27A', '#FFC94A', '#F59E0B'] as const;

/** Hasta dónde crece la letra; con más, se desplaza. */
export const MAX_FONT = 1.4;
/** En las dos columnas angostas de la tabla. */
export const MAX_CELL_FONT = 1.25;

/** Las medidas de este teléfono. `grow` > 1: con la letra agrandada los altos son mínimos y crecen. */
export interface Fit {
  sizes: PlusSizes;
  grow: number;
}
export const tall = ({ grow }: Fit, height: number): ViewStyle =>
  grow > 1 ? { minHeight: Math.round(height * grow) } : { height };

/** Texto de la pantalla: tamaño, peso y color de la muestra. */
export function T({
  size,
  line,
  weight = '700',
  tone = '#FFFFFF',
  style,
  ...rest
}: Omit<TextProps, 'color' | 'variant'> & {
  size: number;
  line: number;
  weight?: '400' | '600' | '700' | '800' | '900';
  tone?: string;
  ref?: Ref<TextInstance>;
}) {
  return (
    <Text
      maxFontSizeMultiplier={MAX_FONT}
      {...rest}
      style={[{ fontSize: size, lineHeight: line, fontWeight: weight, color: tone }, style]}
    />
  );
}

/** Un saltito cada vez que cambia `on`. */
export function Pop({
  on,
  still,
  to = 1.12,
  style,
  children,
}: {
  on: unknown;
  still: boolean;
  to?: number;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}) {
  const scale = useSharedValue(1);
  useEffect(() => {
    if (still || !on) return;
    scale.value = withSequence(
      withTiming(to, { duration: 180, easing: Easing.out(Easing.quad) }),
      withTiming(1, { duration: 270, easing: Easing.out(Easing.quad) }),
    );
  }, [on, still, to, scale]);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return <Animated.View style={[style, animated]}>{children}</Animated.View>;
}

/** Aparece creciendo cuando `on` pasa a verdadero. */
export function Reveal({
  on,
  still,
  children,
}: {
  on: boolean;
  still: boolean;
  children: ReactNode;
}) {
  const shown = useSharedValue(on ? 1 : 0);
  useEffect(() => {
    shown.value = still
      ? on
        ? 1
        : 0
      : withTiming(on ? 1 : 0, { duration: 350, easing: Easing.bezier(0.2, 1.6, 0.4, 1) });
  }, [on, still, shown]);
  const animated = useAnimatedStyle(() => ({
    opacity: Math.min(1, shown.value * 1.75),
    transform: [{ scale: 0.3 + 0.7 * shown.value }],
  }));
  return <Animated.View style={animated}>{children}</Animated.View>;
}
