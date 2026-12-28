import { router } from 'expo-router';
import { Check, ChevronRight, Lock, Sparkles } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { BrandCard, MIN_TOUCH, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';
import { coachMomentsStrings } from '@/i18n/screens/coachMoments';

import { useCoachOn } from './api';
import { dayTitle, nextTitle, PLAN_MINUTES, todayOf, usePlanCopy } from './copy';
import { DayBars } from './DayBars';
import { trackCoach, useSeen } from './events';
import { learnCardReady } from './moments';
import { openDay } from './TodayCard';

/** Aprender, entre el encabezado y el camino: el día de hoy, o una línea si ya está hecho. */
export function LearnCoachCard({
  lessonsDone,
  slim,
}: {
  lessonsDone: number;
  /** Ya hay otro aviso arriba: queda en una línea para no tapar el camino. */
  slim: boolean;
}) {
  const styles = useStyles();
  const t = useStrings(coachMomentsStrings);
  const plan = usePlanCopy();
  const home = useCoachOn();
  const day = home ? todayOf(home) : null;
  const visible = Boolean(home && day && learnCardReady(home, lessonsDone));
  useSeen('coach_card_shown', visible ? { place: 'learn', status: home!.today.status } : null);
  if (!home || !day || !visible) return null;

  const { status } = home.today;
  const open = () => {
    trackCoach('coach_card_tapped', { place: 'learn', status });
    if (status === 'ready') openDay(day.day);
    else router.navigate('/practice');
  };
  const ready = status === 'ready';
  if (!ready || slim) {
    const done = status === 'done';
    const label = done
      ? [`${t.learnDone}.`, nextTitle(plan, home)].filter(Boolean).join(' ')
      : ready
        ? t.learnTitle(PLAN_MINUTES)
        : t.learnLocked;
    return (
      <Pressable
        accessibilityRole="button"
        onPress={open}
        style={({ pressed }) => [styles.line, pressed && styles.pressed]}
      >
        {done ? (
          <Check color={colors.success} size={18} strokeWidth={3} />
        ) : ready ? (
          <Sparkles color={colors.gold} size={18} />
        ) : (
          <Lock color={colors.gold} size={16} />
        )}
        <Text variant="caption" color="textStrong" style={styles.flex} numberOfLines={2}>
          {label}
        </Text>
        <ChevronRight color={colors.textSubtle} size={18} />
      </Pressable>
    );
  }

  const title = dayTitle(plan, day);
  return (
    <BrandCard
      highlight
      onPress={open}
      accessibilityLabel={`${t.learnTitle(PLAN_MINUTES)}. ${title}`}
      contentStyle={styles.card}
    >
      <View style={styles.row}>
        <View style={styles.flex}>
          <Text variant="caption" style={styles.gold}>
            {t.learnTitle(PLAN_MINUTES)}
          </Text>
          <Text variant="bodyStrong" color="textStrong" numberOfLines={2}>
            {title}
          </Text>
        </View>
        <ChevronRight color={colors.textMuted} size={22} />
      </View>
      <DayBars
        done={home.plan!.days.filter((d) => d.done_on).length}
        current={day.day}
        label={plan.day(day.day)}
      />
    </BrandCard>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    card: { gap: spacing.sm, paddingVertical: spacing.md, paddingHorizontal: spacing.lg },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    flex: { flex: 1 },
    gold: { color: colors.gold, fontWeight: '700' },
    line: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      minHeight: MIN_TOUCH,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.sm,
      borderRadius: radii.lg,
      backgroundColor: colors.surface,
    },
    pressed: { opacity: 0.7 },
  }),
);
