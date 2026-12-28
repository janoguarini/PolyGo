import { router } from 'expo-router';
import { Check, ChevronRight, Lock } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { MIN_TOUCH, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { plusHref } from '@/features/plus/plusLink';

import type { CoachDay, CoachHomeOn } from './api';
import { dayTitle, usePlanCopy } from './copy';
import { trackCoach } from './events';

/** Tu semana: los 7 días con sus temas reales. Tocar uno abre su tema; con candado, Plus. */
export function WeekList({ home }: { home: CoachHomeOn }) {
  const styles = useStyles();
  const t = usePlanCopy();
  if (!home.plan) return null;
  const open = (d: CoachDay) => {
    if (d.locked) {
      trackCoach('plus_offer_tapped', { place: 'locked_day', day: d.day });
      router.push(plusHref('coach_locked_day'));
    } else if (d.topic_key) {
      router.push({
        pathname: '/coach-topic',
        params: { key: d.topic_key, title: d.title ?? '', explain: d.explain ?? '' },
      });
    }
  };
  return (
    <View style={styles.list}>
      {home.plan.days.map((d) => {
        const done = Boolean(d.done_on);
        const today = d.day === home.today.day && home.today.status !== 'done';
        const title = dayTitle(t, d);
        const tappable = d.locked || Boolean(d.topic_key);
        return (
          <Pressable
            key={d.day}
            disabled={!tappable}
            accessibilityRole={tappable ? 'button' : 'text'}
            accessibilityLabel={`${done ? t.dayDone(d.day) : d.locked ? t.dayLocked(d.day) : t.day(d.day)}. ${title}`}
            onPress={() => open(d)}
            style={({ pressed }) => [styles.row, today && styles.today, pressed && styles.pressed]}
          >
            <View style={[styles.dot, done && styles.dotDone, today && styles.dotToday]}>
              {done ? (
                <Check color={colors.background} size={16} strokeWidth={3.5} />
              ) : (
                <Text variant="caption" color={today ? 'gold' : 'textMuted'} style={styles.bold}>
                  {d.day}
                </Text>
              )}
            </View>
            <Text
              variant={today ? 'bodyStrong' : 'body'}
              color={done || today ? 'textStrong' : 'text'}
              style={styles.flex}
            >
              {title}
            </Text>
            {d.locked ? (
              <Lock color={colors.textMuted} size={16} />
            ) : d.topic_key ? (
              <ChevronRight color={colors.textSubtle} size={18} />
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    list: { gap: spacing.xxs },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      minHeight: MIN_TOUCH + 4,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.sm,
      borderRadius: radii.lg,
    },
    today: { backgroundColor: colors.surfaceRaised },
    pressed: { opacity: 0.7 },
    dot: {
      width: 28,
      height: 28,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1.5,
      borderColor: colors.borderStrong,
    },
    dotDone: { backgroundColor: colors.success, borderColor: colors.success },
    dotToday: { borderColor: colors.gold },
    flex: { flex: 1 },
    bold: { fontWeight: '700' },
  }),
);
