import { LinearGradient } from 'expo-linear-gradient';
import { Trophy } from 'lucide-react-native';
import { useEffect } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { Text, radii, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';
import { playerStrings } from '@/i18n/screens/player';

/** Llama 3D (la misma del calendario de racha; Fluent Emoji, MIT). */
const FLAME = require('../../../../assets/streak/flame-3d.webp');
const FLAME_OFF = require('../../../../assets/streak/flame-3d-off.webp');

const FIRE: readonly [string, string, string] = ['#FDBA74', '#F97316', '#DC2626'];
const EMBER: readonly [string, string] = ['#3B2F5C', '#1E1A33'];

/**
 * Racha de otro jugador, a lo grande: fuego encendido con el número de días seguidos (y un halo que
 * late) o la brasa apagada si no tiene racha activa. Debajo, su mejor racha.
 */
export function PlayerStreakCard({ current, best }: { current: number; best: number }) {
  const styles = useStyles();
  const t = useStrings(playerStrings);
  const lit = current > 0;
  return (
    <View
      style={[styles.glow, lit && styles.glowLit]}
      accessible
      accessibilityLabel={t.streakA11y(current, Math.max(best, current))}
    >
      <LinearGradient
        colors={lit ? FIRE : EMBER}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <Flame lit={lit} />
        <View style={styles.flex}>
          {lit ? (
            <Text variant="overline" style={styles.onFireTag}>
              {t.onFire}
            </Text>
          ) : null}
          {lit ? (
            <View style={styles.countRow}>
              <Text variant="display" style={styles.number}>
                {current}
              </Text>
              <Text variant="bodyStrong" style={styles.soft} numberOfLines={2}>
                {t.streakDays(current)}
              </Text>
            </View>
          ) : (
            <Text variant="heading" style={styles.white}>
              {t.noStreak}
            </Text>
          )}
          <View style={styles.best}>
            <Trophy color="#FDE68A" size={13} />
            <Text variant="caption" style={styles.soft}>
              {t.bestStreakShort(Math.max(best, current))}
            </Text>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

function Flame({ lit }: { lit: boolean }) {
  const styles = useStyles();
  const reduceMotion = useReducedMotion();
  const pulse = useSharedValue(0);
  useEffect(() => {
    if (!lit || reduceMotion) return;
    pulse.value = withRepeat(
      withTiming(1, { duration: 750, easing: Easing.inOut(Easing.quad) }),
      -1,
      true,
    );
    return () => cancelAnimation(pulse);
  }, [lit, reduceMotion, pulse]);
  const glow = useAnimatedStyle(() => ({
    opacity: (lit ? 0.4 : 0.12) + pulse.value * 0.25,
    transform: [{ scale: 1 + pulse.value * 0.1 }],
  }));
  return (
    <View style={styles.flameBox}>
      <Animated.View style={[styles.flameGlow, glow]} />
      <Image
        source={lit ? FLAME : FLAME_OFF}
        style={styles.flameArt}
        fadeDuration={0}
        accessibilityIgnoresInvertColors
      />
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    glow: { borderRadius: radii.xl, backgroundColor: '#1E1A33' },
    glowLit: {
      backgroundColor: '#DC2626',
      shadowColor: '#F97316',
      shadowOpacity: 0.55,
      shadowRadius: 18,
      shadowOffset: { width: 0, height: 0 },
      elevation: 10,
    },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.lg,
      padding: spacing.lg,
      borderRadius: radii.xl,
      borderWidth: 1.5,
      borderColor: 'rgba(255, 237, 213, 0.45)',
    },
    flex: { flex: 1, gap: 2 },
    onFireTag: { color: '#FFF7D6', letterSpacing: 1.5 },
    countRow: { flexDirection: 'row', alignItems: 'baseline', gap: spacing.sm },
    number: {
      color: '#FFFFFF',
      fontSize: 48,
      lineHeight: 54,
      fontWeight: '900',
      fontVariant: ['tabular-nums'],
    },
    white: { color: '#FFFFFF' },
    soft: { color: 'rgba(255,255,255,0.9)', flexShrink: 1 },
    best: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    flameBox: { width: 76, height: 76, alignItems: 'center', justifyContent: 'center' },
    flameGlow: {
      position: 'absolute',
      width: 72,
      height: 72,
      borderRadius: 36,
      backgroundColor: '#FDE68A',
    },
    flameArt: { width: 64, height: 64 },
  }),
);
