import { Zap } from 'lucide-react-native';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withTiming,
  ZoomIn,
} from 'react-native-reanimated';

import { useStrings } from '@/i18n';

import { arcadeStrings } from './strings';
import { arcade, arcadeRadii } from './theme';

/** La barra de tiempo y el combo: los usan la Ranked (ArcadeHud) y la ronda del Coach. */
export function TimeBar({ value, color }: { value: number; color: string }) {
  const width = useSharedValue(value);
  useEffect(() => {
    // Lineal entre actualizaciones del reloj (cada 250 ms): se ve continua sin re-dibujar a 60 fps.
    width.value = withTiming(Math.max(0, Math.min(1, value)), { duration: 250 });
  }, [value, width]);
  const style = useAnimatedStyle(() => ({ flex: width.value }));
  const rest = useAnimatedStyle(() => ({ flex: 1 - width.value }));
  return (
    <View style={styles.timeBar}>
      <Animated.View style={[styles.timeFill, { backgroundColor: color }, style]} />
      <Animated.View style={rest} />
    </View>
  );
}

/** Multiplicador y combo. Salta al subir de escalón y tiembla al cortarse; nunca tapa el juego. */
export function ComboMeter({
  combo,
  multiplier,
  verdictId,
  broken,
}: {
  combo: number;
  multiplier: number;
  verdictId: number;
  broken: boolean;
}) {
  const t = useStrings(arcadeStrings);
  const reduceMotion = useReducedMotion();
  const shake = useSharedValue(0);
  useEffect(() => {
    if (!broken || reduceMotion) return;
    shake.value = withSequence(
      withTiming(-6, { duration: 40 }),
      withTiming(6, { duration: 60 }),
      withTiming(-4, { duration: 50 }),
      withTiming(0, { duration: 40 }),
    );
  }, [verdictId, broken, reduceMotion, shake]);
  const shakeStyle = useAnimatedStyle(() => ({ transform: [{ translateX: shake.value }] }));
  const hot = multiplier >= 3;
  return (
    <Animated.View
      style={[styles.combo, multiplier > 1 && styles.comboOn, hot && styles.comboHot, shakeStyle]}
      accessible
      accessibilityLabel={t.comboA11y(combo, multiplier)}
    >
      <Animated.View
        key={multiplier}
        entering={reduceMotion ? undefined : ZoomIn.springify().damping(9)}
        style={styles.comboInner}
      >
        <Zap
          color={hot ? arcade.bgDeep : arcade.gold}
          size={14}
          fill={hot ? arcade.bgDeep : 'none'}
        />
        <Text style={[styles.multiplier, hot && styles.multiplierHot]}>x{multiplier}</Text>
      </Animated.View>
      <Text style={[styles.comboCount, hot && styles.multiplierHot]}>{combo}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  timeBar: {
    flex: 1,
    height: 8,
    borderRadius: arcadeRadii.pill,
    backgroundColor: arcade.card,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  timeFill: { borderRadius: arcadeRadii.pill },
  combo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    height: 32,
    borderRadius: arcadeRadii.pill,
    backgroundColor: arcade.card,
    borderWidth: 1,
    borderColor: arcade.border,
  },
  comboOn: { borderColor: arcade.gold },
  comboHot: { backgroundColor: arcade.gold, borderColor: arcade.gold },
  comboInner: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  multiplier: { color: arcade.gold, fontSize: 16, fontWeight: '900' },
  multiplierHot: { color: arcade.bgDeep },
  comboCount: {
    color: arcade.muted,
    fontSize: 12,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
});
