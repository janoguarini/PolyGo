import * as Haptics from 'expo-haptics';
import { Lock } from 'lucide-react-native';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
  type ViewInstance,
} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import type { Edge } from 'react-native-safe-area-context';

import type { FoundRow } from '@shared/coachPlan';

import {
  BrandCard,
  Button,
  Mascot,
  Screen,
  Text,
  colors,
  spacing,
  themedStyles,
  type MascotPose,
} from '@/design-system';
import { playSound } from '@/lib/sounds';
import { useScreenReader } from '@/lib/useScreenReader';

import { NARROW } from './DayStrip';
import { usePlanCopy } from './copy';
import { useSeen } from './events';
import { boxOf, type Tile } from './flight';
import { SOFT, STARS, TILE, TileMark } from './FlightLayer';
import { WrongText } from './WrongText';

/** Con menos errores que estos el número gigante queda raro: va una frase. */
const MIN_NUMBER = 3;
const COUNT_MS = 900;
const SHORT_WAIT_MS = 350;
const AFTER_COUNT_MS = 220;
const LEAD_MS = 120;
const ROW_MS = 420;

export interface IntroProps {
  /** La primera vez, después de las 6 preguntas, o cuando junta errores nuevos. */
  kind: 'first' | 'quiz' | 'news';
  errors: number;
  rows: readonly FoundRow[];
  /** Acertó las 6 preguntas. */
  win?: { right: number; of: number } | null;
  /** No le quedan sesiones gratis: el botón principal es Plus. */
  offer?: boolean;
  freeLeft: number;
  plus: boolean;
  edges?: Edge[];
  /** Con el lugar de cada tema, para que vuele a su día. Vacío: sin animación. */
  onWeek: (tiles: Tile[]) => void;
  onPlus?: () => void;
}

/**
 * Lo que más se le escapa: el número sube, aparecen hasta 3 temas con una frase suya, y al seguir cada uno vuela a su
 * día de la semana. Tocar la pantalla muestra el final; el botón sirve desde el principio.
 */
export function PlanIntro({
  kind,
  errors,
  rows,
  win = null,
  offer = false,
  freeLeft,
  plus,
  edges,
  onWeek,
  onPlus,
}: IntroProps) {
  const styles = useStyles();
  const t = usePlanCopy();
  const { width, height } = useWindowDimensions();
  const reduced = useReducedMotion();
  const reader = useScreenReader();
  const calm = reduced || reader;
  const big = errors >= MIN_NUMBER && !win;
  const lead = win
    ? rows.length > 0
      ? t.introLeft
      : t.introFresh
    : big && rows.length > 0
      ? t.introMost
      : null;
  const lines = (lead ? 1 : 0) + rows.length;

  const [skipped, setSkipped] = useState(false);
  const over = skipped || calm;
  const [count, setCount] = useState(0);
  const [found, setFound] = useState(false);
  const [shown, setShown] = useState(0);
  const tiles = useRef<(ViewInstance | null)[]>([]);
  const leaving = useRef(false);

  useSeen('coach_intro_shown', { type: kind, errors, free_left: freeLeft, plus });
  useSeen('plus_offer_shown', offer ? { place: 'intro', type: kind } : null);

  useEffect(() => {
    if (over) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let frame = 0;
    const at = (ms: number, run: () => void) => timers.push(setTimeout(run, ms));
    if (big) {
      const from = Date.now();
      const tick = () => {
        const p = Math.min(1, (Date.now() - from) / COUNT_MS);
        setCount(Math.round(errors * (1 - (1 - p) ** 3)));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      tick();
    }
    let next = big ? COUNT_MS : SHORT_WAIT_MS;
    at(next, () => {
      setCount(errors);
      setFound(true);
      if (win) playSound('complete', SOFT);
    });
    if (big) next += AFTER_COUNT_MS;
    for (let i = 0; i < lines; i++) {
      const row = lead ? i - 1 : i;
      at(next, () => {
        setShown(i + 1);
        if (row < 0) return;
        playSound(STARS[row] ?? 'star3', SOFT);
        if (Platform.OS !== 'web') void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      });
      next += row < 0 ? LEAD_MS : ROW_MS;
    }
    at(next, () => setSkipped(true));
    return () => {
      timers.forEach(clearTimeout);
      cancelAnimationFrame(frame);
    };
  }, [over, big, errors, win, lead, lines]);

  const week = async () => {
    if (leaving.current) return;
    leaving.current = true;
    setSkipped(true);
    if (calm) return onWeek([]);
    const boxes = await Promise.all(rows.map((r, i) => boxOf(r.day ? tiles.current[i] : null)));
    onWeek(
      rows.flatMap((r, i): Tile[] => {
        const box = boxes[i];
        return box && r.day ? [{ index: i, day: r.day, x: box.x, y: box.y, size: TILE }] : [];
      }),
    );
  };

  const at = over ? lines : shown;
  const n = over ? errors : count;
  const pose: MascotPose = !(over || found) ? 'thinking' : win ? 'celebrate' : 'pointUp';
  const low = height < 700;
  const narrow = width <= NARROW;
  const fox = low ? 112 : narrow ? 120 : 150;
  // Con 3 cifras o más, un poco más chico para que entre al lado del zorro.
  const digits = (low ? 80 : narrow ? 84 : 104) * Math.min(1, 2.6 / String(errors).length);
  const label = kind === 'news' ? t.introNew : t.introMine;

  return (
    <Screen
      edges={edges}
      contentStyle={styles.content}
      footer={
        offer ? (
          <>
            <Button
              label={t.lockedCta}
              variant="gold"
              size="lg"
              icon={<Lock color="#1C0A00" size={18} />}
              onPress={onPlus}
            />
            <Button label={t.introCta} variant="ghost" onPress={() => void week()} />
          </>
        ) : (
          <Button label={t.introCta} size="lg" onPress={() => void week()} />
        )
      }
    >
      <Pressable
        style={[styles.tap, low && styles.tapLow]}
        accessible={false}
        disabled={over}
        onPress={() => setSkipped(true)}
        testID="intro-skip"
      >
        <View style={styles.hero}>
          {/* Las dos poses montadas: al cambiar no parpadea. */}
          <View pointerEvents="none" testID={`fox-${pose}`}>
            <View style={pose === 'thinking' && styles.gone}>
              <Mascot pose={win ? 'celebrate' : 'pointUp'} height={fox} />
            </View>
            <View style={[StyleSheet.absoluteFill, pose !== 'thinking' && styles.gone]}>
              <Mascot pose="thinking" height={fox} />
            </View>
          </View>
          <Tick on={found && !over} style={styles.flexShrink}>
            {win ? (
              <Text style={styles.win} accessibilityRole="header" maxFontSizeMultiplier={1.2}>
                {t.score(win.right, win.of)}
              </Text>
            ) : big ? (
              <View accessible accessibilityRole="header" accessibilityLabel={`${errors} ${label}`}>
                <Text
                  style={[styles.number, { fontSize: digits, lineHeight: digits }]}
                  maxFontSizeMultiplier={1}
                >
                  {n}
                </Text>
                <Text style={styles.label} maxFontSizeMultiplier={1.4}>
                  {label}
                </Text>
              </View>
            ) : (
              <Text style={styles.few} accessibilityRole="header">
                {t.introFound}
              </Text>
            )}
          </Tick>
        </View>

        <View style={styles.rows}>
          {lead ? (
            <Rise on={at > 0} calm={calm}>
              <Text variant="bodyStrong" color="primarySoft" align="center" style={styles.lead}>
                {lead}
              </Text>
            </Rise>
          ) : null}
          {rows.map((r, i) => (
            <Rise key={i} on={at > i + (lead ? 1 : 0)} calm={calm}>
              <BrandCard contentStyle={[styles.row, low && styles.rowLow]}>
                <View
                  ref={(v) => {
                    tiles.current[i] = v;
                  }}
                  collapsable={false}
                >
                  <TileMark index={i} />
                </View>
                <View style={styles.flex}>
                  <Text style={styles.title}>{r.title}</Text>
                  {r.wrong ? (
                    <WrongText
                      wrong={r.wrong.word === r.title ? { text: r.wrong.text } : r.wrong}
                      style={styles.wrong}
                    />
                  ) : null}
                </View>
                {big && r.times > 1 ? (
                  <View
                    style={styles.times}
                    accessible
                    accessibilityLabel={`${r.times} ${t.times(r.times)}`}
                  >
                    <Text style={styles.timesN} maxFontSizeMultiplier={1.3}>
                      {r.times}
                    </Text>
                    <Text style={styles.timesWord} maxFontSizeMultiplier={1.3}>
                      {t.times(r.times)}
                    </Text>
                  </View>
                ) : null}
              </BrandCard>
            </Rise>
          ))}
        </View>
      </Pressable>
    </Screen>
  );
}

/** Aparece subiendo un poco. Ocupa su lugar desde el principio: nada se mueve al llegar. */
function Rise({ on, calm, children }: { on: boolean; calm: boolean; children: ReactNode }) {
  const at = useSharedValue(on ? 1 : 0);
  useEffect(() => {
    const to = on ? 1 : 0;
    at.set(calm ? to : withTiming(to, { duration: 380, easing: Easing.bezier(0.2, 0.8, 0.2, 1) }));
  }, [at, on, calm]);
  const style = useAnimatedStyle(() => ({
    opacity: at.get(),
    transform: [{ translateY: 18 * (1 - at.get()) }],
  }));
  return <Animated.View style={style}>{children}</Animated.View>;
}

/** Al llegar al total, el número da un saltito. */
function Tick({ on, style, children }: { on: boolean; style: object; children: ReactNode }) {
  const scale = useSharedValue(1);
  useEffect(() => {
    if (on)
      scale.set(
        withSequence(withTiming(1.09, { duration: 200 }), withTiming(1, { duration: 300 })),
      );
  }, [on, scale]);
  const jump = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));
  return <Animated.View style={[style, jump]}>{children}</Animated.View>;
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    content: { flexGrow: 1, paddingBottom: spacing.sm },
    tap: { flexGrow: 1, justifyContent: 'center', gap: 22 },
    tapLow: { gap: 14 },
    flex: { flex: 1 },
    flexShrink: { flexShrink: 1 },
    hero: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 2 },
    gone: { opacity: 0 },
    number: {
      fontWeight: '900',
      letterSpacing: -4,
      color: colors.gold,
      textShadowColor: 'rgba(245, 197, 66, 0.35)',
      textShadowOffset: { width: 0, height: 0 },
      textShadowRadius: 34,
      // El brillo se corta en el borde del texto: ese borde queda más lejos, en el mismo lugar.
      padding: 28,
      margin: -28,
      fontVariant: ['tabular-nums'],
    },
    label: { fontSize: 20, lineHeight: 24, fontWeight: '700', color: colors.textStrong },
    few: {
      fontSize: 32,
      lineHeight: 36,
      fontWeight: '800',
      letterSpacing: -0.6,
      color: colors.textStrong,
    },
    win: {
      fontSize: 50,
      lineHeight: 55,
      fontWeight: '900',
      letterSpacing: -1.5,
      color: colors.gold,
    },
    rows: { gap: 10 },
    lead: { fontSize: 15, fontWeight: '700' },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
      paddingVertical: 14,
      paddingHorizontal: 16,
    },
    rowLow: { paddingVertical: 10, paddingHorizontal: 14 },
    title: { fontSize: 17, lineHeight: 21, fontWeight: '800', color: colors.textStrong },
    wrong: { fontSize: 15, lineHeight: 21, marginTop: 3 },
    times: { alignItems: 'center' },
    timesN: {
      fontSize: 26,
      lineHeight: 28,
      fontWeight: '900',
      color: colors.gold,
      fontVariant: ['tabular-nums'],
    },
    timesWord: { fontSize: 12, lineHeight: 15, color: colors.text },
  }),
);
