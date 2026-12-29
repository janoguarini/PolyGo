import * as Haptics from 'expo-haptics';
import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import { AppState, Platform, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { ArcadeAnswer } from '@shared/arcade';

import { Button, Mascot, Screen, Text, colors, spacing, themedStyles } from '@/design-system';
import { ComboMeter, TimeBar } from '@/features/battle/arcade/ArcadeMeters';
import {
  ArcadeGame,
  AudioPrefetch,
  FrenzyBanner,
  FrenzyBorder,
  VerdictFlash,
} from '@/features/battle/arcade/ArcadeParts';
import {
  arcadeFromSnapshot,
  arcadeReducer,
  currentChallenge,
} from '@/features/battle/arcade/arcadeState';
import { arcadeStrings } from '@/features/battle/arcade/strings';
import { arcade } from '@/features/battle/arcade/theme';
import { picturesSupported } from '@/features/battle/client';
import { listeningPaused } from '@/features/learning/listeningPause';
import { useCountUp } from '@/features/learning/useCountUp';
import { useLocale, useStrings } from '@/i18n';
import { coachGameStrings } from '@/i18n/screens/coachGame';
import { playCorrectRising, playSound } from '@/lib/sounds';

import { trackCoach } from './events';
import {
  createRoundGame,
  roundKinds,
  ROUND_RULES,
  type RoundMaterial,
  type RoundScore,
} from './roundGame';
import { saveRoundRecord } from './roundRecord';

const TICK_MS = 250;
/** Un salto más grande es el teléfono dormido, no tiempo jugado. */
const MAX_STEP_MS = 1000;

const options = () => ({ pictures: picturesSupported, audio: !listeningPaused() });

/** Con este material, en este teléfono, ¿hay ronda? */
export const canPlayRound = (material: RoundMaterial) => roundKinds(material, options()).length > 0;

/**
 * La ronda de 30 segundos, optativa: los juegos de la Ranked con lo de hoy. El día ya está guardado: no cambia
 * ningún error, no da XP y salir no pierde nada.
 */
export function Round({
  material,
  owner,
  onDone,
}: {
  material: RoundMaterial;
  /** Cuenta y curso: de quién es el récord. */
  owner: string;
  onDone: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(coachGameStrings).round;
  const [turn, setTurn] = useState(0);
  const [score, setScore] = useState<RoundScore | null>(null);
  if (score) {
    return (
      <RoundEnd
        score={score}
        owner={owner}
        onAgain={() => {
          setScore(null);
          setTurn(turn + 1);
        }}
        onDone={onDone}
      />
    );
  }
  if (turn > 0) {
    return <Game key={turn} material={material} onOver={setScore} onSkip={onDone} />;
  }
  return (
    <Screen
      edges={['top', 'bottom']}
      contentStyle={styles.fill}
      footer={
        <>
          <Button label={t.play} size="lg" onPress={() => setTurn(1)} />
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
          {material.extra ? t.extraTitle : t.title}
        </Text>
        <Text color="text" align="center">
          {material.extra ? t.extraBody : t.body}
        </Text>
        <Text color="success" align="center">
          {t.saved}
        </Text>
      </View>
    </Screen>
  );
}

function Game({
  material,
  onOver,
  onSkip,
}: {
  material: RoundMaterial;
  onOver: (score: RoundScore) => void;
  onSkip: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(coachGameStrings).round;
  const hud = useStrings(arcadeStrings);
  const nf = new Intl.NumberFormat(useLocale());
  const [game] = useState(() => createRoundGame(material, options()));
  const [state, dispatch] = useReducer(arcadeReducer, null, () =>
    arcadeFromSnapshot(null, {
      challenges: game.views(),
      current: 0,
      combo: 0,
      bestCombo: 0,
      frenzyAt: null,
      durationMs: ROUND_RULES.durationMs,
    }),
  );
  const [points, setPoints] = useState(0);
  const { left, paused, played } = useClock();
  const over = left <= 0;
  const frenzy = !over && left <= ROUND_RULES.frenzyMs;
  const seconds = Math.ceil(left / 1000);
  const view = currentChallenge(state);

  useEffect(() => {
    if (!over) return;
    const score = game.score();
    playSound('complete');
    trackCoach('coach_round_played', { ...score });
    onOver(score);
  }, [over, game, onOver]);

  const onAnswer = useCallback(
    (answer: ArcadeAnswer) => {
      // Después de la última décima no cuenta, aunque la tarjeta todavía esté saliendo.
      const result = game.answer(answer, played());
      if (!result) return;
      if (result.correct) playCorrectRising(result.combo);
      else playSound('incorrect');
      if (Platform.OS !== 'web') {
        void (
          result.correct
            ? Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
            : Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)
        ).catch(() => {});
      }
      dispatch({
        type: 'arcade_submit',
        challengeIndex: result.challengeIndex,
        ...(result.pair ? { pair: result.pair } : {}),
      });
      dispatch({ type: 'arcade_result', result });
      if (result.done) {
        for (const challenge of game.views()) dispatch({ type: 'arcade_challenge', challenge });
      }
      setPoints(result.score);
    },
    [game, played],
  );

  return (
    <SafeAreaView style={styles.arena} edges={['top', 'bottom']}>
      <AudioPrefetch challenges={state.challenges} />
      <FrenzyBorder active={frenzy} />
      <View style={styles.hud}>
        <Text
          style={[styles.seconds, frenzy && styles.gold]}
          accessibilityLabel={hud.secondsLeft(seconds)}
          maxFontSizeMultiplier={1.3}
        >
          {seconds}
        </Text>
        <TimeBar
          value={left / ROUND_RULES.durationMs}
          color={frenzy ? arcade.gold : arcade.violet}
        />
        <ComboMeter
          combo={state.combo}
          multiplier={state.multiplier}
          verdictId={state.verdict?.id ?? 0}
          broken={state.verdict?.comboBroken ?? false}
        />
      </View>
      <Score value={points} text={nf.format(points)} />
      <View style={styles.flash}>
        {paused ? (
          <Text variant="bodyStrong" style={styles.gold}>
            {t.paused}
          </Text>
        ) : (
          <>
            <VerdictFlash verdict={state.verdict} lines={2} />
            <FrenzyBanner active={frenzy} />
          </>
        )}
      </View>
      <View style={styles.game}>
        {view && !over ? (
          <ArcadeGame
            view={view}
            solved={state.solved}
            pending={state.connectPending}
            wrong={state.connectWrong}
            lines={4}
            onAnswer={onAnswer}
          />
        ) : null}
      </View>
      <Button
        label={t.skip}
        variant="ghost"
        onPress={() => {
          trackCoach('coach_round_skipped', { points });
          onSkip();
        }}
      />
    </SafeAreaView>
  );
}

/** Los puntos, siempre a la vista: en cada acierto laten. */
function Score({ value, text }: { value: number; text: string }) {
  const styles = useStyles();
  const reduced = useReducedMotion();
  const scale = useSharedValue(1);
  useEffect(() => {
    if (value === 0 || reduced) return;
    scale.set(withSequence(withTiming(1.12, { duration: 90 }), withTiming(1, { duration: 150 })));
  }, [value, reduced, scale]);
  const pulse = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <Animated.View style={[styles.score, pulse]}>
      <Text style={styles.points} maxFontSizeMultiplier={1.3} testID="round-score">
        {text}
      </Text>
    </Animated.View>
  );
}

function RoundEnd({
  score,
  owner,
  onAgain,
  onDone,
}: {
  score: RoundScore;
  owner: string;
  onAgain: () => void;
  onDone: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(coachGameStrings).round;
  const nf = new Intl.NumberFormat(useLocale());
  const points = useCountUp(score.points);
  // undefined: todavía no se leyó. null: es la primera ronda de este curso.
  const [before, setBefore] = useState<number | null | undefined>(undefined);
  const saved = useRef(false);
  useEffect(() => {
    if (saved.current) return;
    saved.current = true;
    void saveRoundRecord(owner, score.points).then(setBefore);
  }, [owner, score.points]);
  const beat = typeof before === 'number' && score.points > before;
  return (
    <Screen
      edges={['top', 'bottom']}
      contentStyle={styles.fill}
      footer={
        <>
          <Button label={t.go} size="lg" onPress={onDone} />
          <Button label={t.again} variant="secondary" onPress={onAgain} />
        </>
      }
    >
      <View style={styles.center}>
        <Text variant="heading" color="gold" align="center">
          {beat ? t.newRecord : ' '}
        </Text>
        <View accessible accessibilityLabel={t.points(nf.format(score.points))}>
          <Text style={[styles.points, styles.total]} align="center" maxFontSizeMultiplier={1.3}>
            {nf.format(points)}
          </Text>
          <Text variant="heading" color="textStrong" align="center">
            {t.points(nf.format(score.points)).replace(/^\S+\s/, '')}
          </Text>
        </View>
        <Text variant="bodyStrong" color="text" align="center">
          {`${t.hits(score.hits)} · ${t.best(score.best)}`}
        </Text>
        <Text color="text" align="center">
          {before === undefined ? ' ' : t.record(nf.format(Math.max(before ?? 0, score.points)))}
        </Text>
      </View>
    </Screen>
  );
}

/** Lo que falta. Se para al salir de la app y sigue donde estaba al volver. */
function useClock() {
  const [left, setLeft] = useState(ROUND_RULES.durationMs);
  const [paused, setPaused] = useState(false);
  const clock = useRef({ done: 0, at: 0 });
  /** Milisegundos jugados, al instante (el reloj de la pantalla avanza de a cuartos de segundo). */
  const played = useCallback(() => {
    const { done, at } = clock.current;
    return at ? done + Math.min(Date.now() - at, MAX_STEP_MS) : done;
  }, []);
  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => setPaused(s !== 'active'));
    return () => sub.remove();
  }, []);
  const over = left <= 0;
  useEffect(() => {
    if (paused || over) return;
    clock.current.at = Date.now();
    const timer = setInterval(() => {
      clock.current = { done: played(), at: Date.now() };
      setLeft(Math.max(0, ROUND_RULES.durationMs - clock.current.done));
    }, TICK_MS);
    return () => {
      clearInterval(timer);
      clock.current = { done: played(), at: 0 };
    };
  }, [paused, over, played]);
  return { left, paused, played };
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    fill: { flexGrow: 1, gap: spacing.lg, paddingTop: spacing.lg },
    center: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.md },
    arena: { flex: 1, padding: spacing.lg, gap: spacing.sm, backgroundColor: arcade.bg },
    hud: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    seconds: {
      minWidth: 40,
      fontSize: 26,
      lineHeight: 32,
      fontWeight: '800',
      color: arcade.text,
      fontVariant: ['tabular-nums'],
    },
    gold: { color: arcade.gold },
    score: { alignItems: 'center' },
    points: {
      fontSize: 40,
      lineHeight: 46,
      fontWeight: '900',
      color: arcade.text,
      fontVariant: ['tabular-nums'],
    },
    total: { fontSize: 60, lineHeight: 68, color: colors.textStrong },
    // Alto fijo: el aviso aparece y se va sin mover el juego de lugar.
    flash: { height: 52, alignItems: 'center', justifyContent: 'center' },
    game: { flex: 1 },
  }),
);
