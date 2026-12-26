import { LinearGradient } from 'expo-linear-gradient';
import { ChevronsRight, Heart, Zap } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { ENERGY } from '@shared/energy';

import { Mascot, Text, radii, spacing } from '@/design-system';
import { useStrings } from '@/i18n';

import { SKIP_HEARTS } from '../questions';
import { skipLevelStrings } from '../strings';

/** Dorado → naranja → rosa: lo único cálido del camino violeta, para que se note. */
const FILL = ['#FFD84D', '#FF9F2E', '#FF5C8A'] as const;
const LIP = '#B4375C';
const INK = '#2A0E3F';
const SHINE = 70;

/**
 * Botón del final del camino: rendir la prueba y saltar al nivel siguiente. Con relieve (se hunde al
 * tocarlo) y un brillo que lo cruza cada tanto. Colores fijos: igual en los dos temas.
 */
export function SkipLevelCard({
  level,
  next,
  onPress,
}: {
  level: string;
  next: string;
  onPress: () => void;
}) {
  const t = useStrings(skipLevelStrings);
  const [width, setWidth] = useState(0);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t.cardA11y(level, next)}
      onPress={onPress}
      style={({ pressed }) => [styles.lip, pressed && styles.lipPressed]}
    >
      <LinearGradient
        colors={FILL}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
        onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
      >
        {width > 0 ? <Shine width={width} /> : null}
        <View style={styles.body}>
          <View style={styles.levels}>
            <View style={[styles.badge, styles.badgeFrom]}>
              <Text style={styles.badgeFromText}>{level}</Text>
            </View>
            <ChevronsRight color={INK} size={24} strokeWidth={3} />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{next}</Text>
            </View>
          </View>
          <Text style={styles.title}>{t.cardTitle(next)}</Text>
          <Text style={styles.subtitle}>{t.cardBody(level)}</Text>
          <View style={styles.cost}>
            {Array.from({ length: SKIP_HEARTS }, (_, i) => (
              <Heart key={i} color="#D61F4E" fill="#D61F4E" size={16} />
            ))}
            <View style={styles.dot} />
            <Zap color={INK} fill={INK} size={16} />
            <Text style={styles.costText}>{ENERGY.lessonCost}</Text>
          </View>
        </View>
        <Mascot pose="pointUp" height={124} />
      </LinearGradient>
    </Pressable>
  );
}

function Shine({ width }: { width: number }) {
  const reduceMotion = useReducedMotion();
  const x = useSharedValue(0);
  useEffect(() => {
    if (reduceMotion) return;
    x.value = 0;
    x.value = withRepeat(
      withDelay(1800, withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.quad) })),
      -1,
      false,
    );
  }, [reduceMotion, x]);
  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: -2 * SHINE + x.value * (width + 3 * SHINE) }, { rotate: '18deg' }],
  }));
  if (reduceMotion) return null;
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

const styles = StyleSheet.create({
  lip: { borderRadius: radii.xl, backgroundColor: LIP, paddingBottom: 6 },
  lipPressed: { paddingBottom: 2, marginTop: 4 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.lg,
    borderRadius: radii.xl,
    overflow: 'hidden',
  },
  shine: { position: 'absolute', left: 0, top: -40, bottom: -40, width: SHINE },
  body: { flex: 1, gap: spacing.xs },
  levels: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  badge: {
    paddingHorizontal: spacing.md,
    paddingVertical: 2,
    borderRadius: radii.pill,
    borderWidth: 2,
    borderColor: INK,
    backgroundColor: INK,
  },
  badgeFrom: { backgroundColor: 'transparent' },
  badgeText: { color: '#FFD84D', fontSize: 16, lineHeight: 22, fontWeight: '900' },
  badgeFromText: { color: INK, fontSize: 16, lineHeight: 22, fontWeight: '900' },
  title: { color: INK, fontSize: 25, lineHeight: 31, fontWeight: '900' },
  subtitle: { color: INK, fontSize: 14, lineHeight: 19, fontWeight: '700' },
  cost: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 2 },
  dot: { width: 4, height: 4, borderRadius: 2, marginHorizontal: 4, backgroundColor: INK },
  costText: { color: INK, fontSize: 15, lineHeight: 20, fontWeight: '900' },
});
