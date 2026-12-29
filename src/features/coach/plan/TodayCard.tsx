import { router } from 'expo-router';
import { Check, Lock, Play } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { BrandCard, Button, Text, colors, spacing, themedStyles } from '@/design-system';
import { plusHref } from '@/features/plus/plusLink';

import type { CoachHomeOn } from './api';
import { dayReason, dayTitle, nextTitle, PLAN_MINUTES, todayOf, usePlanCopy } from './copy';
import { DayBars } from './DayBars';
import { trackCoach, useSeen } from './events';
import { trainDoor } from './train';

export const openDay = (day: number) =>
  router.push({ pathname: '/coach-day', params: { day: String(day) } });

/** La tarjeta principal: qué hacer hoy, por qué, y un botón. */
export function TodayCard({ home }: { home: CoachHomeOn }) {
  const styles = useStyles();
  const t = usePlanCopy();
  const day = todayOf(home);
  const done = home.plan?.days.filter((d) => d.done_on).length ?? 0;
  const { status, canAdvance } = home.today;
  const door = trainDoor({ data: home, isLoading: false });
  const free = door?.kind === 'day' ? door.free : null;
  useSeen('plus_offer_shown', day && status === 'locked' ? { place: 'today' } : null);
  if (!day) return null;
  const bars = <DayBars done={done} current={day.day} label={`${done} / 7`} />;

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
        {bars}
        {canAdvance ? (
          <Button label={t.advance(day.day)} variant="secondary" onPress={() => openDay(day.day)} />
        ) : null}
      </BrandCard>
    );
  }

  const locked = status === 'locked';
  return (
    <BrandCard highlight glow contentStyle={styles.card}>
      <Text variant="caption" style={styles.gold}>
        {t.today(day.day, PLAN_MINUTES)}
      </Text>
      <Text variant="title" color="textStrong" accessibilityRole="header">
        {dayTitle(t, day)}
      </Text>
      <Text color="text">{locked ? t.lockedWhy : dayReason(t, day)}</Text>
      {bars}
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
