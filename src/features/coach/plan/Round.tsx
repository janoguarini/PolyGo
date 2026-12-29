import { useEffect, useRef, useState } from 'react';
import { AppState, Pressable, StyleSheet, View } from 'react-native';
import Animated, { useReducedMotion, ZoomIn } from 'react-native-reanimated';

import { comboMultiplier } from '@shared/arcade';

import {
  Button,
  Mascot,
  Screen,
  Text,
  colors,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { ComboMeter, TimeBar } from '@/features/battle/arcade/ArcadeMeters';
import { arcadeStrings } from '@/features/battle/arcade/strings';
import { arcade } from '@/features/battle/arcade/theme';
import { shuffle, uuid } from '@/features/learning/random';
import { useLocale, useStrings } from '@/i18n';
import { coachGameStrings } from '@/i18n/screens/coachGame';
import { playCorrectRising, playSound } from '@/lib/sounds';

import { trackCoach } from './events';
import type { RoundPair } from './roundPairs';

export const ROUND_MS = 30_000;
/** Los últimos 10 segundos, doble. */
export const DOUBLE_MS = 10_000;
const POINTS = 100;
const RIGHT_MS = 240;
/** Más tiempo para ver cuál era. */
const WRONG_MS = 900;
const TICK_MS = 250;

/**
 * La ronda de 30 segundos, optativa: sus errores de hoy, la correcta contra lo que puso. El día ya está
 * guardado: no cambia ningún error, no da XP y salir no pierde nada.
 */
export function Round({ pairs, onDone }: { pairs: RoundPair[]; onDone: () => void }) {
  const styles = useStyles();
  const t = useStrings(coachGameStrings).round;
  const [playing, setPlaying] = useState(false);
  if (playing) return <Game pairs={pairs} onDone={onDone} />;
  return (
    <Screen
      edges={['top', 'bottom']}
      contentStyle={styles.fill}
      footer={
        <>
          <Button label={t.play} size="lg" onPress={() => setPlaying(true)} />
          <Button
            label={t.skip}
            variant="ghost"
            onPress={() => {
              trackCoach('coach_round_skipped');
              onDone();
            }}
          />
        </>
      }
    >
      <View style={styles.center}>
        <Mascot pose="pointDown" height={148} />
        <Text variant="title" color="textStrong" align="center" accessibilityRole="header">
          {t.title}
        </Text>
        <Text color="text" align="center">
          {t.body}
        </Text>
        <Text color="success" align="center">
          {t.saved}
        </Text>
      </View>
    </Screen>
  );
}

interface Turn {
  /** Lo que falta de la vuelta; al terminarse se mezcla de nuevo. */
  deck: RoundPair[];
  pair: RoundPair;
  rightFirst: boolean;
  n: number;
}
const deal = (pairs: RoundPair[], prev: Turn | null): Turn => {
  let deck = prev?.deck ?? [];
  if (deck.length === 0) {
    deck = shuffle(pairs, uuid());
    // La misma dos veces seguidas no.
    if (deck.length > 1 && deck[0]!.id === prev?.pair.id) deck = [...deck.slice(1), deck[0]!];
  }
  return {
    deck: deck.slice(1),
    pair: deck[0]!,
    rightFirst: Math.random() < 0.5,
    n: (prev?.n ?? 0) + 1,
  };
};

const START = { points: 0, run: 0, best: 0, hits: 0, tries: 0 };

function Game({ pairs, onDone }: { pairs: RoundPair[]; onDone: () => void }) {
  const styles = useStyles();
  const t = useStrings(coachGameStrings).round;
  const hud = useStrings(arcadeStrings);
  const nf = new Intl.NumberFormat(useLocale());
  const reduced = useReducedMotion();
  const [turn, setTurn] = useState(() => deal(pairs, null));
  const [score, setScore] = useState(START);
  /** Lo que tocó en este par: null mientras elige. */
  const [picked, setPicked] = useState<'right' | 'wrong' | null>(null);
  const { left, paused } = useClock();
  const over = left <= 0;
  const double = left <= DOUBLE_MS;
  const seconds = Math.ceil(left / 1000);

  useEffect(() => {
    if (!picked || over) return;
    const timer = setTimeout(
      () => {
        setPicked(null);
        setTurn((prev) => deal(pairs, prev));
      },
      picked === 'right' ? RIGHT_MS : WRONG_MS,
    );
    return () => clearTimeout(timer);
  }, [picked, over, pairs]);

  useEffect(() => {
    if (double && !over) playSound('streak3');
  }, [double, over]);

  const sent = useRef(false);
  useEffect(() => {
    if (!over || sent.current) return;
    sent.current = true;
    playSound('complete');
    trackCoach('coach_round_played', { points: score.points, hits: score.hits, best: score.best });
  }, [over, score]);

  const pick = (what: 'right' | 'wrong') => {
    if (picked || over || paused) return;
    setPicked(what);
    if (what === 'wrong') {
      playSound('incorrect');
      setScore((s) => ({ ...s, run: 0, tries: s.tries + 1 }));
      return;
    }
    const run = score.run + 1;
    playCorrectRising(run);
    setScore((s) => ({
      points: s.points + POINTS * comboMultiplier(run) * (double ? 2 : 1),
      run,
      best: Math.max(s.best, run),
      hits: s.hits + 1,
      tries: s.tries + 1,
    }));
  };

  if (over) {
    return (
      <Screen
        edges={['top', 'bottom']}
        contentStyle={styles.fill}
        footer={<Button label={t.go} size="lg" onPress={onDone} />}
      >
        <View style={styles.center} accessible accessibilityLiveRegion="polite">
          <Text style={styles.points}>{nf.format(score.points)}</Text>
          <Text variant="heading" color="textStrong" align="center">
            {t.points(nf.format(score.points)).replace(/^\S+\s/, '')}
          </Text>
          <Text color="text">{t.best(score.best)}</Text>
        </View>
      </Screen>
    );
  }

  const options = turn.rightFirst ? (['right', 'wrong'] as const) : (['wrong', 'right'] as const);
  return (
    <Screen
      edges={['top', 'bottom']}
      contentStyle={styles.fill}
      footer={
        <Button
          label={t.skip}
          variant="ghost"
          onPress={() => {
            trackCoach('coach_round_skipped', { points: score.points });
            onDone();
          }}
        />
      }
    >
      <View style={styles.hud}>
        <Text
          style={[styles.seconds, double && styles.gold]}
          accessibilityLabel={hud.secondsLeft(seconds)}
          maxFontSizeMultiplier={1.3}
        >
          {seconds}
        </Text>
        <TimeBar value={left / ROUND_MS} color={double ? arcade.gold : arcade.violet} />
        <ComboMeter
          combo={score.run}
          multiplier={comboMultiplier(score.run) * (double ? 2 : 1)}
          verdictId={score.tries}
          broken={picked === 'wrong'}
        />
      </View>
      <View style={styles.head}>
        <Animated.View
          key={score.points}
          entering={reduced || score.points === 0 ? undefined : ZoomIn.duration(140)}
        >
          <Text style={styles.points} maxFontSizeMultiplier={1.3}>
            {nf.format(score.points)}
          </Text>
        </Animated.View>
        <Text variant="bodyStrong" color="gold">
          {paused ? t.paused : double ? t.double : ' '}
        </Text>
      </View>
      <Text variant="title" color="textStrong" align="center" style={styles.ask}>
        {turn.pair.ask}
      </Text>
      <View style={styles.options}>
        {options.map((o) => {
          const shown = picked !== null && (o === 'right' || picked === o);
          return (
            <Pressable
              key={`${turn.n}:${o}`}
              testID={`round-${o}`}
              accessibilityRole="button"
              accessibilityState={{ disabled: picked !== null }}
              onPress={() => pick(o)}
              style={({ pressed }) => [
                styles.option,
                pressed && styles.pressed,
                shown && (o === 'right' ? styles.right : styles.wrong),
              ]}
            >
              <Text variant="heading" color="textStrong" align="center">
                {turn.pair[o]}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}

/** Lo que falta. Se para al salir de la app y sigue donde estaba al volver. */
function useClock() {
  const [left, setLeft] = useState(ROUND_MS);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => setPaused(s !== 'active'));
    return () => sub.remove();
  }, []);
  const over = left <= 0;
  useEffect(() => {
    if (paused || over) return;
    let last = Date.now();
    const timer = setInterval(() => {
      const now = Date.now();
      // Un salto grande es el teléfono dormido, no tiempo jugado.
      const step = Math.min(now - last, TICK_MS * 4);
      last = now;
      setLeft((l) => Math.max(0, l - step));
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [paused, over]);
  return { left, paused };
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    fill: { flexGrow: 1, gap: spacing.lg, paddingTop: spacing.lg },
    center: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.md },
    hud: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    seconds: {
      minWidth: 40,
      fontSize: 26,
      lineHeight: 32,
      fontWeight: '800',
      color: colors.textStrong,
      fontVariant: ['tabular-nums'],
    },
    gold: { color: colors.gold },
    head: { alignItems: 'center' },
    points: {
      fontSize: 44,
      lineHeight: 52,
      fontWeight: '900',
      color: colors.textStrong,
      fontVariant: ['tabular-nums'],
    },
    ask: { flexGrow: 1, textAlignVertical: 'center' },
    options: { gap: spacing.md },
    option: {
      minHeight: 88,
      padding: spacing.lg,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radii.xl,
      borderWidth: 2,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    pressed: { opacity: 0.85 },
    right: { borderColor: colors.success, backgroundColor: colors.inset },
    wrong: { borderColor: colors.danger, backgroundColor: colors.inset },
  }),
);
