import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  FadeIn,
  ZoomIn,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, Path, RadialGradient, Rect, Stop } from 'react-native-svg';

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
const ART = Math.round(GEM * 1.36);
/** Si nadie toca, el rombo se rompe solo. */
const AUTO_BREAK_MS = 1_900;
const BREAK_MS = 520;

const CRACKS = [
  'M50 4 L44 30 L58 44 L46 64 L55 78 L50 96',
  'M58 44 L74 40 L92 50',
  'M46 64 L26 58 L8 50',
];
/** Los cuatro pedazos y hacia dónde vuelan. */
const SHARDS = [
  { d: 'M50 4 L44 30 L58 44 L46 64 L4 50 Z', x: -130, y: -110, turn: -70 },
  { d: 'M50 4 L96 50 L74 40 L58 44 L44 30 Z', x: 130, y: -120, turn: 60 },
  { d: 'M96 50 L50 96 L55 78 L46 64 L58 44 L74 40 Z', x: 120, y: 140, turn: 80 },
  { d: 'M4 50 L46 64 L55 78 L50 96 Z', x: -120, y: 150, turn: -60 },
] as const;

type Step = 'gem' | 'reward' | 'road';

/**
 * Subir de nivel, a pantalla completa: tu rombo de antes se rompe (al tocarlo, o solo a los 2 s), sale el
 * nuevo con lo que ganaste, y después «Tu camino» hasta el nivel 100. Unos 3 segundos hasta el premio;
 * con «Reducir movimiento» se empieza directo en el premio.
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
  const [step, setStep] = useState<Step>(reduceMotion ? 'reward' : 'gem');
  const stage = levelStage(step === 'gem' ? from : to);

  const reveal = useCallback(() => {
    setStep((s) => (s === 'gem' ? 'reward' : s));
  }, []);

  return (
    <View
      style={[
        styles.screen,
        { paddingTop: insets.top + spacing.lg, paddingBottom: insets.bottom + spacing.lg },
      ]}
      accessibilityViewIsModal
    >
      {step === 'road' ? null : <Glow color={stage.base} />}
      {step === 'gem' ? <BreakGem level={from} onBroken={reveal} /> : null}
      {step === 'reward' ? (
        <Reward from={from} to={to} onNext={() => (xp ? setStep('road') : onClose())} />
      ) : null}
      {step === 'road' && xp ? (
        <Animated.View
          entering={reduceMotion ? undefined : FadeIn.duration(220)}
          style={styles.road}
        >
          <Text variant="title" color="textStrong" align="center">
            {r.road}
          </Text>
          <LevelRoad xp={xp} />
          <Button label={r.keepGoing} size="lg" onPress={onClose} />
        </Animated.View>
      ) : null}
    </View>
  );
}

function BreakGem({ level, onBroken }: { level: number; onBroken: () => void }) {
  const styles = useStyles();
  const r = useStrings(roadStrings);
  const stage = levelStage(level);
  const [breaking, setBreaking] = useState(false);
  const shake = useSharedValue(0);
  const crack = useSharedValue(0);
  const blast = useSharedValue(0);
  const started = useRef(false);

  const smash = useCallback(() => {
    if (started.current) return;
    started.current = true;
    setBreaking(true);
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    playSound('star3');
  }, []);

  useEffect(() => {
    // Se agrieta y tiembla cada vez un poco más.
    crack.value = withDelay(350, withTiming(1, { duration: AUTO_BREAK_MS - 450 }));
    const jolt = (n: number) => withTiming(n, { duration: 55 });
    shake.value = withDelay(
      700,
      withSequence(
        jolt(-3),
        jolt(3),
        jolt(-2),
        jolt(0),
        withDelay(350, jolt(-6)),
        jolt(6),
        jolt(-5),
        jolt(0),
      ),
    );
    playSound('star1');
    const auto = setTimeout(smash, AUTO_BREAK_MS);
    return () => clearTimeout(auto);
  }, [crack, shake, smash]);

  useEffect(() => {
    if (!breaking) return;
    blast.value = withTiming(1, { duration: BREAK_MS, easing: Easing.out(Easing.cubic) });
    const done = setTimeout(onBroken, BREAK_MS - 60);
    return () => clearTimeout(done);
  }, [blast, breaking, onBroken]);

  const shaking = useAnimatedStyle(() => ({ transform: [{ translateX: shake.value }] }));
  const flash = useAnimatedStyle(() => ({ opacity: breaking ? 0.45 * (1 - blast.value) : 0 }));

  return (
    <Pressable
      style={styles.center}
      onPress={smash}
      accessibilityRole="button"
      accessibilityLabel={r.breakIt}
    >
      <Animated.View entering={ZoomIn.duration(260)} style={styles.gem}>
        {breaking ? (
          SHARDS.map((s, i) => <Shard key={i} index={i} progress={blast} stage={stage} />)
        ) : (
          <Animated.View style={shaking}>
            <LevelBadge level={level} size={GEM} />
            <View style={styles.cracks} pointerEvents="none">
              {CRACKS.map((d, i) => (
                <Crack key={d} d={d} at={i * 0.33} progress={crack} />
              ))}
            </View>
          </Animated.View>
        )}
      </Animated.View>
      <Text variant="title" color="textStrong" align="center" style={breaking && styles.hidden}>
        {r.breakIt}
      </Text>
      <Animated.View style={[styles.flash, flash]} pointerEvents="none" />
    </Pressable>
  );
}

function Crack({ d, at, progress }: { d: string; at: number; progress: SharedValue<number> }) {
  const style = useAnimatedStyle(() => ({
    opacity: Math.min(1, Math.max(0, (progress.value - at) * 6)),
  }));
  return (
    <Animated.View style={[StyleSheet.absoluteFill, style]}>
      <Svg width={ART} height={ART} viewBox="-18 -18 136 136">
        <Path d={d} stroke="#FFFFFF" strokeWidth={2.6} strokeLinejoin="round" fill="none" />
      </Svg>
    </Animated.View>
  );
}

function Shard({
  index,
  progress,
  stage,
}: {
  index: number;
  progress: SharedValue<number>;
  stage: ReturnType<typeof levelStage>;
}) {
  const styles = useStyles();
  const s = SHARDS[index]!;
  const style = useAnimatedStyle(() => ({
    opacity: 1 - progress.value,
    transform: [
      { translateX: s.x * progress.value },
      { translateY: s.y * progress.value },
      { rotate: `${s.turn * progress.value}deg` },
    ],
  }));
  return (
    <Animated.View style={[styles.cracks, style]}>
      <Svg width={ART} height={ART} viewBox="-18 -18 136 136">
        <Path
          d={s.d}
          fill={index < 2 ? stage.light : stage.base}
          stroke={stage.edge}
          strokeWidth={2}
          strokeLinejoin="round"
        />
      </Svg>
    </Animated.View>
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
          entering={reduceMotion ? undefined : ZoomIn.duration(300)}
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
          <Animated.View
            key={`${p.kind}${i}`}
            entering={reduceMotion ? undefined : FadeIn.duration(220).delay(250 + i * 180)}
            style={styles.prize}
          >
            <PrizeIcon prize={p} />
            <Text variant="heading" color="textStrong" numberOfLines={1} style={styles.flex}>
              {text(p)}
            </Text>
          </Animated.View>
        ))}
      </View>
      <Button label={r.seeRoad} size="lg" onPress={onNext} />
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
    cracks: {
      position: 'absolute',
      left: (GEM - ART) / 2,
      top: (GEM - ART) / 2,
      width: ART,
      height: ART,
    },
    hidden: { opacity: 0 },
    // Pasa los márgenes de la pantalla: el destello es de borde a borde.
    flash: {
      position: 'absolute',
      top: -120,
      bottom: -120,
      left: -spacing.lg,
      right: -spacing.lg,
      backgroundColor: '#FFFFFF',
    },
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
