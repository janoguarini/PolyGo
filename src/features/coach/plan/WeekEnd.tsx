import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import type { CoachChest, WeekReview } from '@shared/coachPlanService';

import {
  Button,
  calmEnter,
  LoadingState,
  PolyCoin,
  Screen,
  Text,
  spacing,
  themedStyles,
} from '@/design-system';
import { useMyProfile } from '@/features/profile/hooks';
import { LegendaryChest } from '@/features/welcomeRewards/LegendaryChest';
import { useStrings } from '@/i18n';
import { coachWeekStrings } from '@/i18n/screens/coachWeek';
import { playSound } from '@/lib/sounds';
import { useScreenReader } from '@/lib/useScreenReader';

import { fetchWeekReview, openCoachChest, wearPrize, type OpenedChest } from './api';
import { ChestReady, PrizeArt, PrizeUsed, prizeOf, prizeTitle } from './ChestPrize';
import type { SaveState } from './DayFinal';
import { trackCoach } from './events';
import { WeekFinal } from './WeekFinal';

type Step = 'ready' | 'chest' | 'reward' | 'report';

/** Lo que tiembla el cofre antes de abrirse. */
const SHAKE_MS = 480;
const SHAKE: [deg: number, scale: number][] = [
  [-5, 1.03],
  [5, 1.05],
  [-4, 1.07],
  [4, 1.1],
  [0, 1],
];
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

/**
 * El cierre de la semana: el cofre, lo que trajo y el informe. El cofre lo entrega el servidor, una vez por
 * plan; si se cierra sin abrirlo queda esperando en la pestaña. Siempre hay un botón para seguir.
 */
export function WeekEnd({
  plan,
  language,
  saved,
  fallback,
  chest: coming,
  xp,
  footer,
  open = openCoachChest,
}: {
  plan: string;
  /** El idioma que aprende, para el encabezado del informe. */
  language?: string;
  /** Mientras se guarda el día 7 el cofre espera; sin conexión se pasa al informe. */
  saved: SaveState;
  /** Lo que ya se sabe en el teléfono, por si el informe no carga. */
  fallback: WeekReview;
  /** Qué trae y los de su mes. Sin esto (ya lo vio en la pestaña, o no se sabe) va directo a abrirlo. */
  chest?: CoachChest | null;
  xp?: ReactNode;
  footer: ReactNode;
  /** El panel interno pasa uno de ejemplo. */
  open?: (plan: string) => Promise<OpenedChest>;
}) {
  const styles = useStyles();
  const w = useStrings(coachWeekStrings);
  const qc = useQueryClient();
  const reader = useScreenReader();
  const me = useMyProfile().data?.profile;
  const [step, setStep] = useStep(saved, coming?.next ? 'ready' : 'chest');
  const calm = useReducedMotion();
  const shake = useSharedValue(0);
  const shaking = useAnimatedStyle(() => {
    const at = Math.floor(shake.value);
    const from = SHAKE[at - 1] ?? [0, 1];
    const to = SHAKE[at] ?? [0, 1];
    const k = shake.value - at;
    return {
      transform: [
        { rotate: `${from[0] + (to[0] - from[0]) * k}deg` },
        { scale: from[1] + (to[1] - from[1]) * k },
      ],
    };
  });
  const real = open === openCoachChest;
  const review = useQuery({
    queryKey: ['learning', 'coach-week-review', plan],
    queryFn: () => fetchWeekReview(plan),
    enabled: real && saved === 'saved',
    retry: 1,
  });
  const chest = useMutation({
    mutationFn: async () => {
      if (calm) return open(plan);
      shake.value = withSequence(
        withTiming(0, { duration: 0 }),
        withTiming(SHAKE.length, { duration: SHAKE_MS }),
      );
      return (await Promise.all([open(plan), wait(SHAKE_MS)]))[0];
    },
    onSuccess: (got) => {
      setStep('reward');
      playSound('complete');
      if (Platform.OS !== 'web') {
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      if (!got.duplicate) {
        trackCoach('coach_chest_opened', {
          week: got.week,
          frame: prizeOf(got.item)?.kind === 'frame',
          chest: got.chest ?? got.week,
          ...(got.item ? { item: got.item } : {}),
        });
      }
      if (!real) return;
      void qc.invalidateQueries({ queryKey: ['cosmetics'] });
      void qc.invalidateQueries({ queryKey: ['learning', 'polys'] });
      void qc.invalidateQueries({ queryKey: ['learning', 'coach-home'] });
    },
  });
  const got = chest.data;
  const prize = prizeOf(got?.item);
  // El de la persona, el mismo que decide el premio.
  const number = got?.chest ?? got?.week ?? 0;
  const wear = useMutation({
    mutationFn: async () => {
      if (real && prize?.item && me) await wearPrize(prize.item, me);
    },
    onSuccess: () => {
      if (!real) return;
      for (const queryKey of [['cosmetics'], ['profile'], ['leaderboard']]) {
        void qc.invalidateQueries({ queryKey });
      }
    },
  });
  const use = () => {
    // Un reintento no es otra vez.
    if (got?.item && !wear.isError) trackCoach('coach_prize_equipped', { item: got.item });
    wear.mutate();
  };

  const said = useRef(false);
  useEffect(() => {
    if (!reader || !got || said.current) return;
    said.current = true;
    AccessibilityInfo.announceForAccessibility(
      [prize ? prizeTitle(w, prize) : null, w.polys(got.polys)].filter(Boolean).join('. '),
    );
  }, [reader, got, prize, w]);

  if (step === 'report') {
    if (review.isLoading) return <LoadingState />;
    return (
      <WeekFinal
        review={review.data ?? fallback}
        language={language}
        xp={xp}
        note={saved === 'later' ? w.waits : undefined}
        footer={footer}
      />
    );
  }

  if (step === 'reward' && got) {
    const usable = Boolean(prize?.item) && !wear.isSuccess;
    return (
      <Screen
        edges={['top', 'bottom']}
        contentStyle={styles.content}
        footer={
          <>
            {wear.isSuccess ? <PrizeUsed /> : null}
            {wear.isError ? (
              <Text color="danger" align="center" accessibilityLiveRegion="polite">
                {w.useError}
              </Text>
            ) : null}
            {usable ? (
              <Button
                label={w.use}
                variant="gold"
                size="lg"
                loading={wear.isPending}
                onPress={use}
              />
            ) : null}
            <Button
              label={w.report}
              size={usable ? 'md' : 'lg'}
              variant={usable ? 'ghost' : 'primary'}
              onPress={() => setStep('report')}
            />
          </>
        }
      >
        {prize ? (
          <>
            <View
              accessible={false}
              importantForAccessibility="no-hide-descendants"
              accessibilityElementsHidden
            >
              <PrizeArt prize={prize} id={got.item!} />
            </View>
            <Animated.View entering={calmEnter()} style={styles.text}>
              <Text variant="bodyStrong" color="gold" align="center">
                {w.exclusive}
              </Text>
              <Text variant="title" color="textStrong" align="center" accessibilityRole="header">
                {prizeTitle(w, prize)}
              </Text>
              <Text color="text" align="center">
                {/* Una base anterior sólo entrega el marco Semana 1. */}
                {prize.item ? w.prizeBody(got.chest ?? 1) : w.unknownBody}
              </Text>
            </Animated.View>
          </>
        ) : (
          <View style={styles.center}>
            <LegendaryChest size={168} open celebrate />
          </View>
        )}
        <Animated.View entering={calmEnter()} style={styles.text}>
          <View style={styles.polys}>
            <PolyCoin size={34} />
            <Text variant="title" color="gold">
              {w.polys(got.polys)}
            </Text>
          </View>
          {prize ? null : (
            <Text color="text" align="center">
              {w.polysBody(number)}
            </Text>
          )}
        </Animated.View>
      </Screen>
    );
  }

  const later = <Button label={w.report} variant="ghost" onPress={() => setStep('report')} />;
  if (step === 'ready' && coming?.next) {
    return (
      <Screen edges={['top', 'bottom']} contentStyle={styles.content} footer={later}>
        <ChestReady
          next={coming.next}
          month={coming.month}
          action={
            <Button label={w.open} variant="gold" size="lg" onPress={() => setStep('chest')} />
          }
        />
      </Screen>
    );
  }

  const waiting = saved === 'saving' || chest.isPending;
  const tap = () => {
    if (!waiting) chest.mutate();
  };
  return (
    <Screen
      edges={['top', 'bottom']}
      contentStyle={styles.content}
      footer={
        <>
          <Button label={w.open} variant="gold" size="lg" loading={waiting} onPress={tap} />
          {/* Sin abrirlo no se pierde: queda en la pestaña. */}
          {later}
        </>
      }
    >
      <Text variant="title" color="textStrong" align="center" accessibilityRole="header">
        {w.finished}
      </Text>
      {/* Con lector de pantalla alcanza con el botón de abajo. */}
      <Pressable accessible={false} disabled={waiting} onPress={tap} style={styles.center}>
        <Animated.View style={shaking}>
          <LegendaryChest size={200} open={false} celebrate={false} />
        </Animated.View>
      </Pressable>
      <Text color={chest.isError ? 'danger' : 'text'} align="center">
        {chest.isError ? w.error : saved === 'saving' ? w.saving : w.tap}
      </Text>
    </Screen>
  );
}

/** Sin conexión, o si el servidor no aceptó el día, no hay cofre que abrir ahora: directo al informe. */
function useStep(saved: SaveState, first: Step): [Step, (s: Step) => void] {
  const [step, setStep] = useState<Step>(first);
  const closed = saved === 'later' || saved === 'rejected';
  return [closed ? 'report' : step, setStep];
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    content: { flexGrow: 1, justifyContent: 'center', gap: spacing.xl },
    center: { alignItems: 'center' },
    text: { gap: spacing.sm },
    polys: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
    },
  }),
);
