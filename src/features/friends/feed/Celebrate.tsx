import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';

/** Los gestos de felicitar y de agradecer. Con movimiento reducido no hay nada que se mueva. */
const PIECES = 12;
const PARTY = ['#FFD54A', '#FF5FA8', '#5EF0C0', '#7CC7FF', '#FFFFFF', '#B98BFF'];
const LOVE = PARTY.slice(0, 2);
const SPRING = [0.2, 1.7, 0.4, 1] as const;

/** Va de 0 a 1 una sola vez, al aparecer. */
function useOnce(duration: number, curve: readonly [number, number, number, number]) {
  const t = useSharedValue(0);
  const [a, b, c, d] = curve;
  useEffect(() => {
    t.value = withTiming(1, { duration, easing: Easing.bezier(a, b, c, d) });
  }, [t, duration, a, b, c, d]);
  return t;
}

/** Confeti corto que sale del centro del botón. */
export function Burst({ love = false }: { love?: boolean }) {
  return useReducedMotion() ? null : <Pieces colors={love ? LOVE : PARTY} />;
}

function Pieces({ colors }: { colors: readonly string[] }) {
  const t = useOnce(800, [0.15, 0.75, 0.4, 1]);
  return (
    <View style={styles.origin} pointerEvents="none" testID="cheer-confetti">
      {Array.from({ length: PIECES }, (_, i) => (
        <Piece key={i} t={t} index={i} color={colors[i % colors.length]!} />
      ))}
    </View>
  );
}

function Piece({ t, index, color }: { t: SharedValue<number>; index: number; color: string }) {
  const angle = -Math.PI * (0.1 + (1.05 * index) / (PIECES - 1));
  const reach = 38 + ((index * 7) % 5) * 9;
  const x = Math.cos(angle) * reach * 1.15;
  const y = Math.sin(angle) * reach;
  const style = useAnimatedStyle(() => ({
    opacity: Math.min(1, (1 - t.value) / 0.45),
    transform: [
      { translateX: x * t.value },
      { translateY: y * t.value },
      { rotate: `${index * 57 * t.value}deg` },
    ],
  }));
  return (
    <Animated.View
      style={[styles.piece, index % 2 ? styles.round : null, { backgroundColor: color }, style]}
    />
  );
}

/** Entra de golpe, girando un poco. */
export function PopIn({ on, children }: { on: boolean; children: ReactNode }) {
  return useReducedMotion() || !on ? children : <Pop>{children}</Pop>;
}

function Pop({ children }: { children: ReactNode }) {
  const t = useOnce(500, SPRING);
  const style = useAnimatedStyle(() => ({
    transform: [{ scale: 0.2 + 0.8 * t.value }, { rotate: `${-25 * (1 - t.value)}deg` }],
  }));
  return <Animated.View style={style}>{children}</Animated.View>;
}

/** Baja un poco al aparecer. */
export function Drop({ children }: { children: ReactNode }) {
  return useReducedMotion() ? children : <Fall>{children}</Fall>;
}

function Fall({ children }: { children: ReactNode }) {
  const t = useOnce(450, [0.2, 1.2, 0.4, 1]);
  const style = useAnimatedStyle(() => ({
    opacity: Math.min(1, 0.2 + 0.8 * t.value),
    transform: [{ translateY: -14 * (1 - t.value) }],
  }));
  return <Animated.View style={style}>{children}</Animated.View>;
}

/** El brillo dorado que cruza la fila. */
export function Shine({ width }: { width: number }) {
  return useReducedMotion() ? null : <Sweep width={width} />;
}

function Sweep({ width }: { width: number }) {
  const t = useOnce(800, [0, 0, 0.58, 1]);
  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: width * (2 * t.value - 1) }],
  }));
  return (
    <View style={styles.shine} pointerEvents="none">
      <Animated.View style={[StyleSheet.absoluteFill, style]}>
        <LinearGradient
          colors={['#FFD54A00', '#FFD54A38', '#FFD54A00']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
    </View>
  );
}

/** El saltito de la cara. Siempre la misma caja: prender el salto no vuelve a montar el avatar. */
export function Hop({ on, children }: { on: boolean; children: ReactNode }) {
  const calm = useReducedMotion();
  const t = useSharedValue(0);
  useEffect(() => {
    if (on && !calm) t.value = withTiming(1, { duration: 500, easing: Easing.linear });
  }, [on, calm, t]);
  const style = useAnimatedStyle(() => {
    const up = Math.sin(Math.PI * t.value);
    return {
      transform: [{ translateY: -4 * up }, { scale: 1 + 0.1 * up }, { rotate: `${-5 * up}deg` }],
    };
  });
  return <Animated.View style={style}>{children}</Animated.View>;
}

const styles = StyleSheet.create({
  origin: { position: 'absolute', right: 34, top: '50%', width: 0, height: 0, zIndex: 3 },
  piece: { position: 'absolute', left: -3, top: -4, width: 6, height: 9, borderRadius: 2 },
  round: { height: 6, borderRadius: 3 },
  // De borde a borde de la caja (su relleno es de 14).
  shine: { position: 'absolute', top: 0, bottom: 0, left: -14, right: -14, overflow: 'hidden' },
});
