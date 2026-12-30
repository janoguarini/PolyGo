import { router } from 'expo-router';
import { Check, Lock, Play } from 'lucide-react-native';
import { Fragment, useCallback, useState } from 'react';
import { Pressable, StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { segmentPath } from '@/features/learning/path';
import { plusHref } from '@/features/plus/plusLink';
import { LegendaryChest } from '@/features/welcomeRewards/LegendaryChest';
import { useStrings } from '@/i18n';
import { coachWeekStrings } from '@/i18n/screens/coachWeek';

import type { CoachDay, CoachHomeOn } from './api';
import { dayTitle, todayTitle, usePlanCopy } from './copy';
import { trackCoach } from './events';

const STOP = 56;
/** Dónde va el centro de cada parada, en % del ancho. El cofre va al medio. */
const X = [15, 28, 17, 30, 19, 32];
const CHEST_DAY = 7;

function openTopic(d: CoachDay) {
  if (d.locked) {
    trackCoach('plus_offer_tapped', { place: 'locked_day', day: d.day });
    router.push(plusHref('coach_locked_day'));
  } else if (d.topic_key) {
    router.push({
      pathname: '/coach-topic',
      params: { key: d.topic_key, title: d.title ?? '', explain: d.explain ?? '' },
    });
  }
}

/** La semana como un camino: seis paradas y el cofre al final. Con letra grande cada fila crece. */
export function WeekPath({ home }: { home: CoachHomeOn }) {
  const styles = useStyles();
  const t = usePlanCopy();
  const w = useStrings(coachWeekStrings);
  const [width, setWidth] = useState(0);
  const [centers, setCenters] = useState<Record<number, number>>({});
  const place = useCallback((day: number, y: number) => {
    setCenters((old) => (old[day] === y ? old : { ...old, [day]: y }));
  }, []);
  if (!home.plan) return null;
  const { days } = home.plan;
  const { today } = home;
  // Una sola marca: donde se terminan las gratis que le quedan.
  const gate = days.find((d) => d.locked)?.day ?? null;
  const at = (day: number) => ({
    x: (width * (day === CHEST_DAY ? 50 : X[day - 1]!)) / 100,
    y: centers[day] ?? 0,
    side: 'left' as const,
  });
  const ready = width > 0 && days.every((d) => centers[d.day] !== undefined);
  const status = (d: CoachDay) =>
    d.done_on
      ? w.done
      : d.day === today.day
        ? today.status === 'done'
          ? w.tomorrow
          : w.today
        : null;

  return (
    <View onLayout={(e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width)}>
      {ready ? (
        <Svg width="100%" height="100%" style={StyleSheet.absoluteFill} pointerEvents="none">
          {days.slice(1).map((d) => (
            <Path
              key={d.day}
              d={segmentPath(at(d.day - 1), at(d.day))}
              stroke={days[d.day - 2]!.done_on ? colors.success : colors.surfaceHighlight}
              strokeWidth={8}
              strokeLinecap="round"
              fill="none"
            />
          ))}
        </Svg>
      ) : null}
      {days.map((d) => {
        const done = Boolean(d.done_on);
        const now = d.day === today.day && today.status !== 'done';
        const chest = d.day === CHEST_DAY;
        const tappable = d.locked || Boolean(d.topic_key);
        const state = status(d);
        const chestSub =
          home.chest?.frame === false ? w.chestPolys(home.chest.polys) : w.chestFrame;
        const title = chest ? w.chestDay : now ? todayTitle(t, home, d) : dayTitle(t, d);
        const label = chest
          ? `${title}. ${chestSub}${d.locked ? `. ${t.dayLocked(d.day)}` : ''}`
          : `${done ? t.dayDone(d.day) : d.locked ? t.dayLocked(d.day) : t.day(d.day)}. ${title}${state && !done ? `. ${state}` : ''}`;
        return (
          <Fragment key={d.day}>
            {d.day === gate ? (
              <View style={styles.gate}>
                <Text variant="caption" style={styles.gateText} align="center">
                  {w.fromDay(gate)}
                </Text>
              </View>
            ) : null}
            <Pressable
              disabled={!tappable}
              accessibilityRole={tappable ? 'button' : 'text'}
              accessibilityLabel={label}
              onPress={() => openTopic(d)}
              onLayout={(e) => {
                const { y, height } = e.nativeEvent.layout;
                place(d.day, y + (chest ? 40 : height / 2));
              }}
              style={({ pressed }) => [
                chest ? styles.chest : styles.row,
                pressed && styles.pressed,
              ]}
            >
              {chest ? (
                <>
                  <LegendaryChest size={104} open={false} celebrate={false} />
                  <Text variant="bodyStrong" color="textStrong" align="center">
                    {title}
                  </Text>
                  <Text color="text" align="center">
                    {chestSub}
                  </Text>
                </>
              ) : (
                <>
                  <View style={{ width: `${X[d.day - 1]!}%` }} />
                  <View style={[styles.stop, done && styles.stopDone, now && styles.stopNow]}>
                    {done ? (
                      <Check color={colors.background} size={26} strokeWidth={3.5} />
                    ) : now && d.locked ? (
                      <Lock color={colors.gold} size={22} />
                    ) : now ? (
                      <Play color={colors.onPrimary} fill={colors.onPrimary} size={22} />
                    ) : (
                      <Text variant="heading" color="text" maxFontSizeMultiplier={1.3}>
                        {d.day}
                      </Text>
                    )}
                  </View>
                  <View style={styles.label}>
                    <Text
                      variant={now ? 'bodyStrong' : 'body'}
                      color={done || now ? 'textStrong' : 'text'}
                    >
                      {title}
                    </Text>
                    {state ? (
                      <Text variant="caption" color={now ? 'gold' : done ? 'success' : 'textMuted'}>
                        {state}
                      </Text>
                    ) : null}
                  </View>
                </>
              )}
            </Pressable>
          </Fragment>
        );
      })}
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      minHeight: 92,
      paddingVertical: spacing.sm,
    },
    pressed: { opacity: 0.7 },
    stop: {
      width: STOP,
      height: STOP,
      marginLeft: -STOP / 2,
      borderRadius: STOP / 2,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 3,
      borderColor: colors.surfaceHighlight,
      backgroundColor: colors.surface,
    },
    stopDone: { backgroundColor: colors.success, borderColor: colors.success },
    stopNow: { backgroundColor: colors.primary, borderColor: colors.gold },
    label: { flex: 1, paddingLeft: spacing.md },
    gate: {
      alignSelf: 'center',
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.lg,
      borderRadius: radii.pill,
      borderWidth: 1.5,
      borderColor: colors.gold,
      backgroundColor: colors.background,
    },
    gateText: { color: colors.gold, fontWeight: '700' },
    chest: { alignItems: 'center', gap: spacing.xs, paddingTop: spacing.lg },
  }),
);
