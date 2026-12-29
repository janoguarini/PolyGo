import { router } from 'expo-router';
import { Check, Lock, Play } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { BrandCard, Button, Text, colors, spacing, themedStyles } from '@/design-system';
import { localDateString } from '@/features/learning/api';
import { plusHref } from '@/features/plus/plusLink';
import { useStrings } from '@/i18n';
import { coachGameStrings } from '@/i18n/screens/coachGame';
import { coachWeekStrings } from '@/i18n/screens/coachWeek';

import type { CoachHomeOn } from './api';
import { dayReason, dayTitle, nextTitle, PLAN_MINUTES, todayOf, usePlanCopy } from './copy';
import { trackCoach, useSeen } from './events';
import { useNextStep } from './nextStep';
import { Piles } from './Piles';
import { Says } from './Says';
import { extraHref, trainDoor } from './train';
import { todayLine } from './voice';

export const openDay = (day: number) =>
  router.push({ pathname: '/coach-day', params: { day: String(day) } });

/** La tarjeta principal: qué hacer hoy, por qué, y un botón. */
export function TodayCard({ home }: { home: CoachHomeOn }) {
  const styles = useStyles();
  const t = usePlanCopy();
  const day = todayOf(home);
  const { voice } = useStrings(coachGameStrings);
  const w = useStrings(coachWeekStrings);
  const { status, canAdvance, plusToday } = home.today;
  const door = trainDoor({ data: home, isLoading: false });
  const next = useNextStep();
  /** Quedan errores o palabras nuevas para hoy. */
  const left = home.extra !== null;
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
  const piles = <Piles counts={home.counts} />;

  if (status === 'done') {
    return (
      <BrandCard contentStyle={styles.card}>
        <View style={styles.row}>
          <View style={styles.check}>
            <Check color={colors.background} size={18} strokeWidth={3.5} />
          </View>
          <Text variant="title" color="textStrong" style={styles.flex} accessibilityRole="header">
            {t.done}
          </Text>
        </View>
        <Text color="text">{nextTitle(t, home)}</Text>
        {piles}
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
  const says = locked ? null : todayLine(voice, home, day, localDateString());
  return (
    <BrandCard highlight glow contentStyle={styles.card}>
      {says ? <Says text={says} /> : null}
      <View>
        <Text variant="caption" style={styles.gold}>
          {t.today(day.day, PLAN_MINUTES)}
        </Text>
        <Text variant="title" color="textStrong" accessibilityRole="header">
          {dayTitle(t, day)}
        </Text>
      </View>
      {says ? null : <Text color="text">{locked ? t.lockedWhy : dayReason(t, day)}</Text>}
      {piles}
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
        <Button
          label={t.start}
          size="lg"
          icon={<Play color={colors.onPrimary} fill={colors.onPrimary} size={18} />}
          onPress={() => openDay(day.day)}
        />
      )}
      {free ? (
        <Text variant="caption" color="textMuted" align="center">
          {t.free(free.nth, free.of)}
        </Text>
      ) : null}
    </BrandCard>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    card: { gap: spacing.md, padding: spacing.xl },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    flex: { flex: 1 },
    gold: { color: colors.gold, fontWeight: '700' },
    check: {
      width: 30,
      height: 30,
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.success,
    },
  }),
);
