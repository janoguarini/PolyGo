import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import type { CoachCounts } from '@shared/coachPlan';

import { Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';
import { coachGameStrings } from '@/i18n/screens/coachGame';

type Counts = Pick<CoachCounts, 'to_train' | 'got_it' | 'mastered'>;

/** Los tres montones: superados, los que le salieron y los que quedan por entrenar. Suman siempre lo mismo. */
export function Piles({ counts }: { counts: Counts }) {
  const styles = useStyles();
  const t = useStrings(coachGameStrings);
  const total = counts.to_train + counts.got_it + counts.mastered;
  if (total === 0) return null;
  const piles = [
    { n: counts.mastered, label: t.mastered(counts.mastered), color: styles.best },
    { n: counts.got_it, label: t.gotIt(counts.got_it), color: styles.got },
    { n: counts.to_train, label: t.toTrain, color: styles.left },
  ];
  return (
    <View
      style={styles.box}
      accessible
      accessibilityLabel={piles.map((p) => `${p.n} ${p.label}`).join(', ')}
    >
      <View style={styles.track}>
        <Fill share={(counts.mastered + counts.got_it) / total} style={styles.gotFill} />
        <Fill share={counts.mastered / total} style={styles.bestFill} />
      </View>
      <View style={styles.row}>
        {piles.map((p, i) => (
          <View key={i} style={styles.pile}>
            <Text style={[styles.n, p.color]} maxFontSizeMultiplier={1.4}>
              {p.n}
            </Text>
            <Text variant="caption" color="text" align="center" maxFontSizeMultiplier={1.4}>
              {p.label}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

/** Se llena moviéndose, no cambiando de ancho: así no recalcula la pantalla en cada cuadro. */
function Fill({ share, style }: { share: number; style: object }) {
  const styles = useStyles();
  const reduced = useReducedMotion();
  const at = useSharedValue(share);
  useEffect(() => {
    at.set(reduced ? share : withTiming(share, { duration: 420 }));
  }, [at, share, reduced]);
  const move = useAnimatedStyle(() => ({
    transform: [{ translateX: `${(at.get() - 1) * 100}%` }],
  }));
  return <Animated.View style={[styles.fill, style, move]} />;
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    box: { gap: spacing.sm, alignSelf: 'stretch' },
    track: {
      height: 10,
      borderRadius: radii.pill,
      backgroundColor: colors.inset,
      overflow: 'hidden',
    },
    fill: { ...StyleSheet.absoluteFill, borderRadius: radii.pill },
    gotFill: { backgroundColor: colors.gold },
    bestFill: { backgroundColor: colors.success },
    row: { flexDirection: 'row', gap: spacing.sm },
    pile: { flex: 1, alignItems: 'center' },
    n: { fontSize: 22, lineHeight: 28, fontWeight: '900', fontVariant: ['tabular-nums'] },
    best: { color: colors.success },
    got: { color: colors.gold },
    left: { color: colors.textStrong },
  }),
);
