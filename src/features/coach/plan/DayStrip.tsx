import { Check, Lock } from 'lucide-react-native';
import { useEffect, useRef, type ReactNode } from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions, type ViewInstance } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { Text, colors, palette, radii, themedStyles } from '@/design-system';
import { ChestArt } from '@/features/welcomeRewards/LegendaryChest';

import type { CoachHomeOn } from './api';
import { usePlanCopy } from './copy';
import { useFlight, waitingDays } from './flight';

const CHEST_DAY = 7;
/** Más angosto que esto, los días van un poco más chicos. */
export const NARROW = 350;
/** Más bajo que esto (mini, SE), las tarjetas de la pestaña van un poco más juntas. */
export const SHORT = 830;

/** Los 7 días en una línea, con el cofre al final. Tocarla baja hasta «Tu semana». */
export function DayStrip({
  home,
  onPress,
  onReady,
  dayRef,
}: {
  home: CoachHomeOn;
  onPress?: () => void;
  /** Ya está dibujada: un tema puede salir volando hacia su día. */
  onReady?: () => void;
  dayRef?: (day: number, view: ViewInstance | null) => void;
}) {
  const styles = useStyles();
  const t = usePlanCopy();
  const small = useWindowDimensions().width <= NARROW;
  const waiting = waitingDays(useFlight());
  if (!home.plan) return null;
  const { day: next, status } = home.today;
  const done = home.plan.days.filter((d) => d.done_on).length;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t.toWeek(next ?? CHEST_DAY)}
      onPress={onPress}
      onLayout={onReady}
      style={styles.strip}
      testID="day-strip"
    >
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${Math.min(1, done / (CHEST_DAY - 1)) * 100}%` }]} />
      </View>
      {home.plan.days.map((d) => {
        const now = d.day === next && status !== 'done';
        const chest = d.day === CHEST_DAY;
        const size = chest ? (now ? 56 : 40) : now ? (small ? 38 : 44) : small ? 26 : 30;
        const locked = now && status === 'locked';
        return (
          <Spot
            key={d.day}
            hidden={waiting.includes(d.day)}
            glow={now}
            chest={chest}
            size={size}
            viewRef={(v) => dayRef?.(d.day, v)}
          >
            {chest ? (
              <View style={[styles.chest, { width: size, height: size }]}>
                <ChestArt width={size + 2} height={(size + 2) * (220 / 240)} />
              </View>
            ) : (
              <View
                testID={`strip-${d.day}-${d.done_on ? 'done' : locked ? 'locked' : now ? 'now' : 'next'}`}
                style={[
                  styles.day,
                  { width: size, height: size },
                  now && styles.now,
                  d.done_on ? styles.done : null,
                ]}
              >
                {d.done_on ? (
                  <Check color={colors.background} size={16} strokeWidth={3.8} />
                ) : locked ? (
                  <Lock color={palette.gold400} size={18} />
                ) : (
                  <Text
                    style={[styles.number, now && styles.numberNow]}
                    maxFontSizeMultiplier={1.15}
                  >
                    {d.day}
                  </Text>
                )}
              </View>
            )}
          </Spot>
        );
      })}
    </Pressable>
  );
}

/** Un día de la tira: el de hoy late despacio (el cofre, flota), y al llegarle su tema da un saltito. */
function Spot({
  hidden,
  glow,
  chest,
  size,
  viewRef,
  children,
}: {
  hidden: boolean;
  glow: boolean;
  chest: boolean;
  size: number;
  viewRef: (view: ViewInstance | null) => void;
  children: ReactNode;
}) {
  const styles = useStyles();
  const reduced = useReducedMotion();
  const pulse = useSharedValue(0);
  const jump = useSharedValue(1);
  const was = useRef(hidden);
  useEffect(() => {
    if (glow && !reduced)
      pulse.set(
        withRepeat(withTiming(1, { duration: 900, easing: Easing.inOut(Easing.ease) }), -1, true),
      );
    else pulse.set(0);
  }, [glow, reduced, pulse]);
  useEffect(() => {
    if (was.current && !hidden)
      jump.set(withSequence(withTiming(1.09, { duration: 200 }), withTiming(1, { duration: 300 })));
    was.current = hidden;
  }, [hidden, jump]);
  const ring = useAnimatedStyle(() => ({
    opacity: 0.18 - pulse.get() * 0.1,
    transform: [{ scale: 1 + (pulse.get() * 8) / (size + 10) }],
  }));
  const scale = useAnimatedStyle(() => ({
    transform: [{ translateY: chest ? -4 * pulse.get() : 0 }, { scale: jump.get() }],
  }));
  return (
    <View ref={viewRef} collapsable={false} style={hidden ? styles.hidden : null}>
      {glow && !chest ? <Animated.View style={[styles.ring, ring]} /> : null}
      <Animated.View style={scale}>{children}</Animated.View>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    strip: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      minHeight: 46,
    },
    track: {
      position: 'absolute',
      left: 14,
      right: 22,
      top: '50%',
      height: 4,
      marginTop: -2,
      borderRadius: 4,
      backgroundColor: colors.inset,
    },
    fill: { height: 4, borderRadius: 4, backgroundColor: colors.success },
    hidden: { opacity: 0 },
    ring: {
      position: 'absolute',
      top: -5,
      bottom: -5,
      left: -5,
      right: -5,
      borderRadius: radii.pill,
      backgroundColor: palette.gold400,
    },
    day: {
      borderRadius: radii.pill,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 2,
      borderColor: colors.brandBorder,
      backgroundColor: colors.brandSolid,
    },
    chest: { alignItems: 'center', justifyContent: 'center' },
    now: { borderWidth: 3, borderColor: palette.gold400, backgroundColor: colors.primary },
    done: { backgroundColor: colors.success, borderColor: colors.success },
    number: { fontSize: 14, lineHeight: 18, fontWeight: '800', color: colors.text },
    numberNow: { fontSize: 20, lineHeight: 26, color: colors.onPrimary },
  }),
);
