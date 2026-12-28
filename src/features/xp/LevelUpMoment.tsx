import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, ZoomIn, useReducedMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';

import { Button, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { usePlus } from '@/features/plus/api';
import { useStrings } from '@/i18n';
import { playSound } from '@/lib/sounds';

import type { XpState } from './api';
import { LevelBadge } from './LevelBadge';
import { LevelRoad } from './LevelRoad';
import { nextStageLevel, prizesBetween, useLevelRewards } from './levelRewards';
import { levelStage } from './levelStage';
import { roadStrings } from './roadStrings';
import { xpStrings } from './strings';
import { PrizeIcon, usePrizeText } from './usePrizeText';

const GEM = 190;

/**
 * Subir de nivel, en dos pantallas que la persona pasa con «Siguiente»: el nivel nuevo con lo que ganó y
 * «Tu camino» hasta el nivel 100. Nada avanza solo ni hace esperar.
 */
export function LevelUpMoment({
  from,
  to,
  xp,
  onClose,
}: {
  from: number;
  to: number;
  xp: XpState | null | undefined;
  onClose: () => void;
}) {
  const styles = useStyles();
  const insets = useSafeAreaInsets();
  const reduceMotion = useReducedMotion();
  const r = useStrings(roadStrings);
  const [road, setRoad] = useState(false);

  return (
    <View
      style={[
        styles.screen,
        { paddingTop: insets.top + spacing.lg, paddingBottom: insets.bottom + spacing.lg },
      ]}
      accessibilityViewIsModal
    >
      {road && xp ? (
        <Animated.View
          entering={reduceMotion ? undefined : FadeIn.duration(180)}
          style={styles.road}
        >
          <Text variant="title" color="textStrong" align="center">
            {r.road}
          </Text>
          <LevelRoad xp={xp} />
          <Button label={r.next} size="lg" onPress={onClose} />
        </Animated.View>
      ) : (
        <>
          <Glow color={levelStage(to).base} />
          <Reward from={from} to={to} onNext={() => (xp ? setRoad(true) : onClose())} />
        </>
      )}
    </View>
  );
}

function Reward({ from, to, onNext }: { from: number; to: number; onNext: () => void }) {
  const styles = useStyles();
  const reduceMotion = useReducedMotion();
  const r = useStrings(roadStrings);
  const t = useStrings(xpStrings);
  const text = usePrizeText();
  const { available } = useLevelRewards();
  const plus = usePlus() === true;
  const prizes = prizesBetween(from, to, { rewards: available, plus });
  const next = nextStageLevel(to);
  const changed = levelStage(to) !== levelStage(from);

  useEffect(() => {
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    playSound('streak3');
  }, []);

  return (
    <View style={styles.reward}>
      <View style={styles.center} accessible accessibilityLiveRegion="assertive">
        <Animated.View
          entering={reduceMotion ? undefined : ZoomIn.duration(220)}
          style={styles.gem}
        >
          <LevelBadge level={to} size={GEM} />
        </Animated.View>
        <Text style={styles.level}>{t.level(to)}</Text>
        <Text variant="bodyStrong" color="text" align="center">
          {changed
            ? r.newColor(r.colors[levelStage(to).minLevel] ?? '')
            : next
              ? r.nextStage(next)
              : r.topStage}
        </Text>
      </View>
      <View style={styles.prizes}>
        {prizes.slice(0, 4).map((p, i) => (
          <View key={`${p.kind}${i}`} style={styles.prize}>
            <PrizeIcon prize={p} />
            <Text variant="heading" color="textStrong" numberOfLines={1} style={styles.flex}>
              {text(p)}
            </Text>
          </View>
        ))}
      </View>
      <Button label={r.next} size="lg" onPress={onNext} />
    </View>
  );
}

/** Resplandor del color del rombo, detrás. */
function Glow({ color }: { color: string }) {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <LinearGradient colors={['#110F24', '#07060F']} style={StyleSheet.absoluteFill} />
      <Svg width="100%" height="100%" style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id="level-glow" cx="50%" cy="36%" rx="75%" ry="38%">
            <Stop offset="0" stopColor={color} stopOpacity={0.6} />
            <Stop offset="1" stopColor={color} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#level-glow)" />
      </Svg>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#07060F', paddingHorizontal: spacing.lg },
    road: { flex: 1, gap: spacing.lg },
    flex: { flex: 1 },
    center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.md },
    gem: { width: GEM, height: GEM, marginBottom: spacing.xxl },
    reward: { flex: 1, gap: spacing.lg },
    level: { color: colors.textStrong, fontSize: 42, lineHeight: 50, fontWeight: '900' },
    // Alto de tres premios: el rombo no se mueve según cuántos sean.
    prizes: { gap: spacing.sm, minHeight: 184 },
    prize: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      minHeight: 56,
      paddingHorizontal: spacing.lg,
      borderRadius: radii.lg,
      backgroundColor: '#221E42',
    },
  }),
);
