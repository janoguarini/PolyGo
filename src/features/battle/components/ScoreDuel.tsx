import { LinearGradient } from 'expo-linear-gradient';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import type { PlayerResult } from '@shared/protocol';

import { Text, colors, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';

import { battleStrings } from '../strings';

/** El tramo más corto: que siempre entre su puntaje. */
const MIN_SHARE = 0.32;

/** Qué parte de la barra es mía, según los puntos. */
export function duelShare(mine: number, theirs: number): number {
  const a = Math.max(0, mine);
  const b = Math.max(0, theirs);
  if (a + b === 0) return 0.5;
  return Math.min(1 - MIN_SHARE, Math.max(MIN_SHARE, a / (a + b)));
}

/**
 * El marcador en una sola barra, con los nombres arriba: lo verde es lo que hiciste tú y lo rojo lo del rival. Arranca parejo y se
 * corre hasta el resultado. Los aciertos los dice el lector de pantalla.
 */
export function ScoreDuel({ me, opponent }: { me: PlayerResult; opponent: PlayerResult }) {
  const styles = useStyles();
  const t = useStrings(battleStrings);
  const reduced = useReducedMotion();
  const target = duelShare(me.score, opponent.score);
  const share = useSharedValue(reduced ? target : 0.5);
  useEffect(() => {
    share.value = reduced
      ? target
      : withDelay(450, withTiming(target, { duration: 800, easing: Easing.out(Easing.back(1.6)) }));
  }, [reduced, target, share]);
  const mine = useAnimatedStyle(() => ({ width: `${share.value * 100}%` }));

  return (
    <View
      style={styles.wrap}
      accessible
      accessibilityLabel={[
        t.lineA11y(t.you, me.score, me.correct, me.answered),
        t.lineA11y(opponent.username, opponent.score, opponent.correct, opponent.answered),
      ].join('. ')}
    >
      <View style={styles.names}>
        <Text variant="caption" color="textStrong">
          {t.you}
        </Text>
        <Text
          variant="caption"
          color="text"
          align="right"
          numberOfLines={1}
          adjustsFontSizeToFit
          style={styles.rival}
        >
          {opponent.username}
        </Text>
      </View>
      <View style={styles.bar}>
        <LinearGradient
          colors={['#F43F5E', '#BE123C']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFill}
        />
        <Animated.View style={[styles.mine, mine]}>
          <LinearGradient
            colors={['#16A34A', '#4ADE80']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={StyleSheet.absoluteFill}
          />
        </Animated.View>
        <View style={styles.scores}>
          <Text style={[styles.score, styles.scoreMine]} maxFontSizeMultiplier={1.2}>
            {me.score}
          </Text>
          <Text style={styles.score} maxFontSizeMultiplier={1.2}>
            {opponent.score}
          </Text>
        </View>
      </View>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    wrap: { gap: spacing.xs },
    names: { flexDirection: 'row', gap: spacing.md, paddingHorizontal: spacing.xs },
    rival: { flex: 1 },
    bar: {
      height: 28,
      borderRadius: 999,
      overflow: 'hidden',
      justifyContent: 'center',
    },
    mine: {
      position: 'absolute',
      left: 0,
      top: 0,
      bottom: 0,
      overflow: 'hidden',
      borderRightWidth: 3,
      borderRightColor: colors.surface,
    },
    scores: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.sm,
    },
    score: {
      fontSize: 14,
      lineHeight: 18,
      fontWeight: '900',
      fontVariant: ['tabular-nums'],
      color: '#FFFFFF',
    },
    scoreMine: { color: '#052E16' },
  }),
);
