import { router } from 'expo-router';
import { Lock, Play } from 'lucide-react-native';
import { useEffect } from 'react';
import { StyleSheet, View, useWindowDimensions, type ViewInstance } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { BrandCard, Button, Mascot, Text, colors, spacing, themedStyles } from '@/design-system';
import { localDateString } from '@/features/learning/api';
import { plusHref } from '@/features/plus/plusLink';
import { useStrings } from '@/i18n';
import { coachWeekStrings } from '@/i18n/screens/coachWeek';

import type { CoachHomeOn } from './api';
import { nextTitle, PLAN_MINUTES, QUIZ_MINUTES, todayOf, todayTitle, usePlanCopy } from './copy';
import { DayStrip, NARROW, SHORT } from './DayStrip';
import { trackCoach, useSeen } from './events';
import { useNextStep } from './nextStep';
import { daysBetween } from './result';
import { extraHref, trainDoor } from './train';
import { WrongText } from './WrongText';

export const openDay = (day: number) =>
  router.push({ pathname: '/coach-day', params: { day: String(day) } });

/** Hoy empieza por las 6 preguntas: todavía la conoce poco. */
export const asksFirst = (home: CoachHomeOn) =>
  home.ask_first === true && home.today.status === 'ready';

/** La tarjeta principal: en qué día va, qué toca hoy, su frase, y un botón. */
export function TodayCard({
  home,
  onWeek,
  onReady,
  dayRef,
}: {
  home: CoachHomeOn;
  /** Tocó la tira: baja hasta «Tu semana». */
  onWeek?: () => void;
  onReady?: () => void;
  dayRef?: (day: number, view: ViewInstance | null) => void;
}) {
  const styles = useStyles();
  const t = usePlanCopy();
  const day = todayOf(home);
  const w = useStrings(coachWeekStrings);
  const { status, canAdvance, plusToday } = home.today;
  const door = trainDoor({ data: home, isLoading: false });
  const next = useNextStep();
  /** Quedan errores o palabras nuevas para hoy. */
  const left = home.extra !== null;
  const card = [styles.card, useWindowDimensions().height < SHORT && styles.short];
  const free = door?.kind === 'day' ? door.free : null;
  useSeen(
    'plus_offer_shown',
    !day
      ? null
      : status === 'locked'
        ? { place: 'today' }
        : status === 'done' && plusToday
          ? { place: 'continue_today' }
          : null,
  );
  if (!day) return null;
  if (asksFirst(home)) return <AskCard onStart={() => openDay(day.day)} />;
  const strip = <DayStrip home={home} onPress={onWeek} onReady={onReady} dayRef={dayRef} />;

  if (status === 'done') {
    return (
      <BrandCard contentStyle={card}>
        {strip}
        <View>
          <Text style={[styles.kick, styles.done]}>{t.done}</Text>
          <Title text={nextTitle(t, home) ?? ''} />
        </View>
        {canAdvance ? (
          <Button label={t.advance(day.day)} variant="secondary" onPress={() => openDay(day.day)} />
        ) : plusToday ? (
          <Button
            label={w.plusToday}
            variant="gold"
            onPress={() => {
              trackCoach('plus_offer_tapped', { place: 'continue_today' });
              router.push(plusHref('coach_continue_today'));
            }}
          />
        ) : null}
        {home.plus ? (
          <Button
            label={left ? w.more : next.label}
            variant={canAdvance ? 'ghost' : 'secondary'}
            onPress={() => {
              trackCoach('coach_card_tapped', { place: 'today', status: left ? 'loose' : 'next' });
              if (left) router.push(extraHref());
              else next.open('push');
            }}
          />
        ) : null}
      </BrandCard>
    );
  }

  const locked = status === 'locked';
  const { focus } = home;
  const slipped = focus?.why === 'escaped';
  const still = !slipped && (focus?.why === 'ready' || day.kind === 'check');
  return (
    <BrandCard highlight glow contentStyle={card}>
      {strip}
      <Title text={todayTitle(t, home, day)} />
      {focus ? (
        <View style={styles.phrase}>
          <View>
            {slipped ? (
              <Text style={styles.kick}>
                {t.slipped(focus.on !== null && daysBetween(focus.on, localDateString()) === 1)}
              </Text>
            ) : null}
            <WrongText wrong={focus} style={styles.wrong} />
          </View>
          <View style={styles.question}>
            <Mark locked={locked} />
            <Text style={styles.ask}>{still ? t.still : t.was}</Text>
          </View>
        </View>
      ) : home.fresh ? (
        <View
          style={styles.stars}
          accessible={false}
          importantForAccessibility="no-hide-descendants"
        >
          {[1, 2, 3, 4, 5].map((n) => (
            <View key={n} style={styles.star}>
              <Text style={styles.starText} maxFontSizeMultiplier={1.2}>
                ★
              </Text>
            </View>
          ))}
        </View>
      ) : null}
      {locked ? (
        <Button
          label={t.lockedCta}
          variant="gold"
          size="lg"
          icon={<Lock color="#1C0A00" size={18} />}
          onPress={() => {
            trackCoach('plus_offer_tapped', { place: 'today' });
            router.push(plusHref('coach_today'));
          }}
        />
      ) : (
        <Start minutes={PLAN_MINUTES} onPress={() => openDay(day.day)} />
      )}
      {free ? (
        <Text variant="caption" color="text" align="center" style={styles.free}>
          {t.free(free.nth, free.of)}
        </Text>
      ) : null}
    </BrandCard>
  );
}

function AskCard({ onStart }: { onStart: () => void }) {
  const styles = useStyles();
  const t = usePlanCopy();
  return (
    <BrandCard highlight glow contentStyle={styles.askCard}>
      <View style={styles.center} pointerEvents="none">
        <Mascot pose="wave" height={130} />
      </View>
      <Text style={[styles.title, styles.medium]} align="center" accessibilityRole="header">
        {t.askTitle}
      </Text>
      <Text style={styles.askBody} align="center">
        {t.askBody}
      </Text>
      <Start minutes={QUIZ_MINUTES} onPress={onStart} />
    </BrandCard>
  );
}

function Start({ minutes, onPress }: { minutes: number; onPress: () => void }) {
  const styles = useStyles();
  const t = usePlanCopy();
  return (
    <Button
      label={t.start}
      accessibilityHint={t.minutes(minutes)}
      size="lg"
      icon={<Play color={colors.onPrimary} fill={colors.onPrimary} size={18} />}
      trailing={<Text style={styles.minutes}>{t.minutes(minutes)}</Text>}
      onPress={onPress}
    />
  );
}

/** Bien grande, y más chico cuanto más largo. Con letra grande del sistema crece hacia abajo, sin cortarse. */
function Title({ text }: { text: string }) {
  const styles = useStyles();
  const narrow = useWindowDimensions().width <= NARROW;
  const size =
    text.length > 46 ? styles.small : text.length > 26 ? styles.medium : narrow && styles.narrow;
  return (
    <Text style={[styles.title, size]} accessibilityRole="header">
      {text}
    </Text>
  );
}

/** El signo de pregunta, que cada tanto se inclina. Con candado si hoy pide Plus. */
function Mark({ locked }: { locked: boolean }) {
  const styles = useStyles();
  const reduced = useReducedMotion();
  const turn = useSharedValue(0);
  useEffect(() => {
    if (locked || reduced) return turn.set(0);
    turn.set(
      withRepeat(
        withSequence(
          withDelay(1680, withTiming(-10, { duration: 190 })),
          withTiming(10, { duration: 190 }),
          withTiming(0, { duration: 340 }),
        ),
        -1,
      ),
    );
  }, [locked, reduced, turn]);
  const tilt = useAnimatedStyle(() => ({ transform: [{ rotate: `${turn.get()}deg` }] }));
  return (
    <Animated.View style={[styles.mark, locked && styles.markLocked, tilt]}>
      {locked ? (
        <Lock color={colors.gold} size={16} />
      ) : (
        <Text style={styles.markText} maxFontSizeMultiplier={1.1}>
          ?
        </Text>
      )}
    </Animated.View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    card: { gap: 12, padding: spacing.lg },
    short: { gap: 9, padding: 14 },
    title: {
      fontSize: 32,
      lineHeight: 36,
      fontWeight: '900',
      letterSpacing: -0.8,
      color: colors.textStrong,
    },
    narrow: { fontSize: 28, lineHeight: 32 },
    medium: { fontSize: 26, lineHeight: 30 },
    small: { fontSize: 22, lineHeight: 27 },
    kick: {
      fontSize: 14,
      lineHeight: 19,
      fontWeight: '700',
      color: colors.gold,
      marginBottom: spacing.xs,
    },
    done: { color: colors.success },
    phrase: { backgroundColor: colors.inset, borderRadius: 18, padding: 14, gap: 8 },
    wrong: { fontSize: 20, lineHeight: 26 },
    question: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    ask: {
      flex: 1,
      fontSize: 20,
      lineHeight: 25,
      fontWeight: '800',
      color: colors.textStrong,
    },
    mark: {
      width: 30,
      height: 30,
      borderRadius: 10,
      borderWidth: 2,
      borderStyle: 'dashed',
      borderColor: colors.success,
      alignItems: 'center',
      justifyContent: 'center',
    },
    markLocked: { borderColor: colors.gold },
    markText: { fontSize: 17, lineHeight: 22, fontWeight: '900', color: colors.success },
    stars: { flexDirection: 'row', gap: spacing.sm },
    star: {
      width: 45,
      height: 45,
      flexShrink: 1,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: colors.brandBorder,
      backgroundColor: colors.inset,
      alignItems: 'center',
      justifyContent: 'center',
    },
    starText: { fontSize: 20, lineHeight: 26, fontWeight: '900', color: colors.gold },
    free: { marginTop: -8 },
    minutes: {
      fontSize: 14,
      lineHeight: 20,
      fontWeight: '600',
      color: colors.onPrimary,
      opacity: 0.8,
    },
    askCard: { gap: 12, padding: spacing.lg },
    center: { alignItems: 'center' },
    askBody: { fontSize: 17, lineHeight: 24, marginBottom: spacing.sm },
  }),
);
