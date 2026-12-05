import { useQueryClient } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { Play, Sparkles, TrendingUp } from 'lucide-react-native';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  FadeIn,
  FadeInDown,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
  ZoomIn,
} from 'react-native-reanimated';

import {
  buildDiagnostic,
  diagnosticLevel,
  diagnosticPatterns,
  type DiagnosticPlan,
} from '@shared/coachDiagnostic';
import type { CoachCourse, CoachPattern } from '@shared/coachPatterns';
import {
  buildCoachSession,
  COACH_MIN_PATTERN_SESSION,
  coachCheckAnswer,
  coachProgress,
  type CoachSessionPlan,
  type PatternProgress,
  type RankedMistake,
} from '@shared/coachSession';
import type { Exercise, UserAnswer } from '@shared/exercises';

import {
  Button,
  ErrorState,
  LoadingState,
  Mascot,
  Screen,
  Text,
  colors,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { Confetti } from '@/features/battle/components/Confetti';
import { PatternCard } from '@/features/coach/PatternCard';
import {
  claimCoachPatternSession,
  CoachPatternsError,
  patternCourse,
  useCoachPatterns,
} from '@/features/coach/patterns';
import { fetchRankedMistakes, markRankedMistakesTrained } from '@/features/coach/rankedMistakes';
import { useLanguageStartLevel } from '@/features/courses/hooks';
import { SessionPlayer, type RemoteGrader } from '@/features/learning/components/SessionPlayer';
import type { PlayerState } from '@/features/learning/player';
import { uuid } from '@/features/learning/random';
import { SessionLanguageProvider } from '@/features/learning/SessionLanguageProvider';
import { useStrings } from '@/i18n';
import { coachPatternStrings } from '@/i18n/screens/coachPatterns';
import { track } from '@/lib/analytics';

/**
 * Colores de las etiquetas sobre cada ejercicio: tu error real (rosa), el patrón (dorado) y un error
 * de Ranked (violeta, el color de las partidas).
 */
const BADGE_COLORS = {
  error: '#FB7185',
  pattern: colors.gold,
  ranked: colors.primarySoft,
} as const;

/**
 * Sesión del Coach por patrones (fase 4, sin IA):
 *   1. Se cuenta en el servidor (Plus o una prueba) ANTES de mostrar nada: si no quedan pruebas, a Plus.
 *   2. Sin patrones guardados: diagnóstico exprés (6 preguntas trampa) → patrones.
 *   3. «Encontré esto en tus errores»: los patrones con tu ejemplo real.
 *   4. La sesión (shared/coachSession.ts), con tus errores de Ranked pendientes primero (hasta 4,
 *      «⚔️ Fallada en Ranked vs. X»; al terminar, los que practicaste quedan entrenados) en el reproductor de siempre; «Corrige tu error» se corrige
 *      estricto (coachCheckAnswer).
 *   5. Antes / después por patrón.
 * La sesión se arma en el teléfono y no se guarda como repaso: no cambia el SRS.
 */
export default function CoachSessionRoute() {
  return (
    <SessionLanguageProvider>
      <CoachSessionScreen />
    </SessionLanguageProvider>
  );
}

type Phase =
  | { kind: 'claiming' }
  | { kind: 'claim_error' }
  /** base: los patrones que ya tenía (pocos): el diagnóstico los completa. */
  | { kind: 'diag_intro'; plan: DiagnosticPlan; base: CoachPattern[] }
  | { kind: 'diag'; plan: DiagnosticPlan; base: CoachPattern[] }
  | { kind: 'reveal'; patterns: CoachPattern[]; exclude: string[] }
  | { kind: 'session'; plan: CoachSessionPlan }
  | { kind: 'results'; progress: PatternProgress[] };

/** Corrector del reproductor: inmediato, en el teléfono (la sesión no se registra en el servidor). */
const grade: RemoteGrader = (exercise: Exercise, answer: UserAnswer, context) =>
  Promise.resolve({
    verdict: coachCheckAnswer(exercise, answer),
    response: answer,
    responseMs: context.responseMs,
    explanation: exercise.explanation,
  });

function CoachSessionScreen() {
  const styles = useStyles();
  const t = useStrings(coachPatternStrings);
  const qc = useQueryClient();
  const patterns = useCoachPatterns();
  const level = useLanguageStartLevel();
  const [sessionId] = useState(uuid);
  const [phase, setPhase] = useState<Phase>({ kind: 'claiming' });
  const claimed = useRef(false);
  /** Errores de Ranked pendientes (se leen después de contar la sesión). */
  const ranked = useRef<RankedMistake[]>([]);
  const course = useMemo(() => patternCourse(patterns.data), [patterns.data]);

  // Con los patrones cargados: se cuenta la sesión y se decide si va el diagnóstico.
  const start = useCallback(async () => {
    if (!patterns.data) return;
    // Curso sin Coach por patrones (o sin kit en esta versión): no se cuenta nada, vuelve al Coach.
    if (!course) {
      router.back();
      return;
    }
    setPhase({ kind: 'claiming' });
    try {
      await claimCoachPatternSession(sessionId);
    } catch (e) {
      if (e instanceof CoachPatternsError && e.code === 'coach_trial_exhausted') {
        router.replace('/plus');
        return;
      }
      setPhase({ kind: 'claim_error' });
      return;
    }
    // Con la sesión contada, los errores de Ranked pendientes (si falla, la sesión sigue sin ellos).
    ranked.current = await fetchRankedMistakes(sessionId);
    // Pruebas restantes y patrones: se vuelven a leer al volver al Coach.
    void qc.invalidateQueries({ queryKey: ['learning', 'coach'] });
    const found = patterns.data.patterns;
    track('coach_session_started', {
      patterns: found.length,
      diagnostic: found.length === 0,
      ranked: ranked.current.length,
    });
    const base = found.slice(0, 3);
    // Con pocos errores la sesión quedaría corta: primero el diagnóstico exprés, y se suman.
    const enough =
      base.length > 0 &&
      buildCoachSession(base, sessionId, { course, ranked: ranked.current }).exercises.length >=
        COACH_MIN_PATTERN_SESSION;
    const diagnostic = enough ? null : buildDiagnostic(course, diagnosticLevel(level), sessionId);
    if (diagnostic) {
      setPhase({ kind: 'diag_intro', plan: diagnostic, base });
    } else {
      setPhase({ kind: 'reveal', patterns: base, exclude: [] });
    }
  }, [patterns.data, course, sessionId, level, qc]);

  useEffect(() => {
    if (patterns.data && !claimed.current) {
      claimed.current = true;
      void start();
    }
  }, [patterns.data, start]);

  const confirmExit = useCallback(
    () =>
      Alert.alert(t.exitTitle, t.exitBody, [
        { text: t.stay, style: 'cancel' },
        { text: t.leave, style: 'destructive', onPress: () => router.back() },
      ]),
    [t],
  );

  const finishDiagnostic = useCallback(
    (plan: DiagnosticPlan, base: CoachPattern[], state: PlayerState) => {
      const answers = state.attempts
        .filter((a) => a.firstTry && a.response)
        .map((a) => ({ exerciseId: a.exerciseId, correct: a.correct, response: a.response! }));
      const found = diagnosticPatterns(plan, answers);
      track('coach_diagnostic_completed', {
        level: plan.level,
        wrong: answers.filter((a) => !a.correct).length,
        patterns: found.length,
      });
      // Primero lo que ya traía (sus errores reales), después lo que encontró el diagnóstico.
      const merged = [...base, ...found.filter((f) => !base.some((b) => b.key === f.key))].slice(
        0,
        3,
      );
      setPhase({ kind: 'reveal', patterns: merged, exclude: plan.sentences });
    },
    [],
  );

  const finishSession = useCallback(
    (plan: CoachSessionPlan, state: PlayerState) => {
      const progress = coachProgress(plan, state.attempts);
      // Los errores de Ranked que resolvió bien (en algún intento) quedan entrenados.
      const trained = [
        ...new Set(
          state.attempts
            .filter((a) => a.correct && plan.rankedOf[a.exerciseId] !== undefined)
            .map((a) => plan.rankedOf[a.exerciseId]!),
        ),
      ];
      void markRankedMistakesTrained(trained).then(() =>
        qc.invalidateQueries({ queryKey: ['learning', 'ranked-pending'] }),
      );
      const right = progress.reduce((n, p) => n + p.right, 0);
      const total = progress.reduce((n, p) => n + p.total, 0);
      track('coach_session_completed', {
        right,
        total,
        improved: progress.filter((p) => p.improved).length,
      });
      setPhase({ kind: 'results', progress });
    },
    [qc],
  );

  if (patterns.isError) {
    return (
      <Screen edges={['top', 'bottom']} scroll={false}>
        <ErrorState message={t.claimError} onRetry={() => void patterns.refetch()} />
        <Button label={t.leave} variant="secondary" onPress={() => router.back()} />
      </Screen>
    );
  }
  if (phase.kind === 'claiming' || !patterns.data) return <LoadingState label={t.loading} />;
  if (phase.kind === 'claim_error') {
    return (
      <Screen edges={['top', 'bottom']} scroll={false}>
        <ErrorState message={t.claimError} onRetry={() => void start()} />
        <Button label={t.leave} variant="secondary" onPress={() => router.back()} />
      </Screen>
    );
  }

  if (phase.kind === 'diag_intro') {
    return (
      <Screen edges={['top', 'bottom']}>
        <View style={styles.hero}>
          <Mascot pose="thinking" height={150} />
          <Text variant="title" align="center" accessibilityRole="header">
            {t.diagTitle}
          </Text>
          <Text color="text" align="center">
            {phase.base.length > 0 ? t.diagMoreBody : t.diagBody}
          </Text>
        </View>
        <Button
          label={t.diagGo}
          size="lg"
          icon={<Play color={colors.onPrimary} fill={colors.onPrimary} size={18} />}
          onPress={() => setPhase({ kind: 'diag', plan: phase.plan, base: phase.base })}
        />
      </Screen>
    );
  }

  if (phase.kind === 'diag') {
    return (
      <SessionPlayer
        key="diag"
        exercises={phase.plan.exercises}
        words={{}}
        seed={`${sessionId}:diag`}
        grade={grade}
        maxRetries={0}
        onClose={confirmExit}
        onFinished={(state) => finishDiagnostic(phase.plan, phase.base, state)}
      />
    );
  }

  if (phase.kind === 'reveal') {
    // El curso siempre está: sin curso, start() vuelve atrás antes de llegar acá.
    if (!course) return null;
    return (
      <Reveal
        patterns={phase.patterns}
        course={course}
        onGo={() =>
          setPhase({
            kind: 'session',
            plan: buildCoachSession(phase.patterns, sessionId, {
              course,
              exclude: phase.exclude,
              ranked: ranked.current,
            }),
          })
        }
      />
    );
  }

  if (phase.kind === 'session') {
    return (
      <SessionPlayer
        key="session"
        exercises={phase.plan.exercises}
        words={{}}
        seed={sessionId}
        grade={grade}
        badges={Object.fromEntries(
          Object.entries(phase.plan.badges).map(([id, b]) => [
            id,
            { label: b.label, color: BADGE_COLORS[b.kind] },
          ]),
        )}
        onClose={confirmExit}
        onFinished={(state) => finishSession(phase.plan, state)}
      />
    );
  }

  return <Results progress={phase.progress} />;
}

/** «Encontré esto en tus errores»: el momento que tiene que enganchar. */
function Reveal({
  patterns,
  course,
  onGo,
}: {
  patterns: CoachPattern[];
  course: CoachCourse;
  onGo: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(coachPatternStrings);
  useEffect(() => {
    track('coach_patterns_viewed', { patterns: patterns.length });
  }, [patterns.length]);

  if (patterns.length === 0) {
    return (
      <Screen edges={['top', 'bottom']}>
        <View style={styles.hero}>
          <Mascot pose="wave" height={150} />
          <Text variant="title" align="center" accessibilityRole="header">
            {t.cleanTitle}
          </Text>
          <Text color="text" align="center">
            {t.cleanBody}
          </Text>
        </View>
        <Button label={t.done} size="lg" onPress={() => router.back()} />
      </Screen>
    );
  }
  const exercises = buildCoachSession(patterns, 'preview', { course }).exercises.length;
  return (
    <Screen edges={['top', 'bottom']}>
      <View style={styles.revealHead}>
        <Sparkles color={colors.gold} size={28} />
        <Text variant="title" accessibilityRole="header" style={styles.flex}>
          {t.revealTitle}
        </Text>
      </View>
      <View style={styles.list}>
        {patterns.map((p, i) => (
          <PatternCard key={p.key} pattern={p} index={i} />
        ))}
      </View>
      <Button
        label={t.revealGo}
        size="lg"
        icon={<Play color={colors.onPrimary} fill={colors.onPrimary} size={18} />}
        onPress={onGo}
      />
      <Text variant="caption" color="textMuted" align="center">
        {t.sessionSub(exercises)}
      </Text>
    </Screen>
  );
}

/** Antes / después por patrón. */
function Results({ progress }: { progress: PatternProgress[] }) {
  const styles = useStyles();
  const t = useStrings(coachPatternStrings);
  const anyImproved = progress.some((p) => p.improved);
  const rows = useMemo(() => progress.filter((p) => p.total > 0), [progress]);
  useEffect(() => {
    if (anyImproved) void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, [anyImproved]);
  return (
    <View style={styles.flex}>
      <Screen edges={['top', 'bottom']}>
        <View style={styles.hero}>
          <Animated.View entering={ZoomIn.springify().damping(11)}>
            <Mascot pose={anyImproved ? 'wave' : 'thinking'} height={130} />
          </Animated.View>
          <Animated.View entering={FadeInDown.delay(150).duration(350)}>
            <Text variant="title" align="center" accessibilityRole="header">
              {t.resultTitle}
            </Text>
          </Animated.View>
        </View>
        <View style={styles.list}>
          {rows.map((p, i) => (
            <Animated.View
              key={p.key}
              entering={FadeInDown.delay(300 + i * 180).duration(400)}
              style={styles.result}
            >
              <Text variant="bodyStrong" color="textStrong">
                {p.title}
              </Text>
              <View style={styles.resultRow}>
                <Text variant="caption" color="textMuted">
                  {t.before(p.before)}
                </Text>
                <TrendingUp color={p.improved ? colors.success : colors.gold} size={16} />
                <Text
                  variant="caption"
                  style={[styles.bold, { color: p.improved ? colors.success : colors.gold }]}
                >
                  {t.today(p.right, p.total)}
                </Text>
              </View>
              <View style={styles.track}>
                <ResultBar
                  percent={Math.max(4, p.accuracy)}
                  color={p.improved ? colors.success : colors.gold}
                  delayMs={500 + i * 180}
                />
              </View>
              <Animated.View
                entering={ZoomIn.delay(1100 + i * 180)
                  .springify()
                  .damping(9)}
              >
                <Text variant="caption" color={p.improved ? 'success' : 'text'} style={styles.bold}>
                  {p.improved ? t.improved : t.keep}
                </Text>
              </Animated.View>
            </Animated.View>
          ))}
        </View>
        <Animated.View entering={FadeIn.delay(400 + rows.length * 180).duration(300)}>
          <Button label={t.done} size="lg" onPress={() => router.back()} />
        </Animated.View>
      </Screen>
      {anyImproved ? <Confetti /> : null}
    </View>
  );
}

/** Barra de antes / después: se llena desde cero cuando entra su tarjeta. */
function ResultBar({
  percent,
  color,
  delayMs,
}: {
  percent: number;
  color: string;
  delayMs: number;
}) {
  const styles = useStyles();
  const reduceMotion = useReducedMotion();
  const fill = useSharedValue(reduceMotion ? percent : 0);
  useEffect(() => {
    if (reduceMotion) return;
    fill.value = withDelay(
      delayMs,
      withTiming(percent, { duration: 700, easing: Easing.out(Easing.cubic) }),
    );
  }, [fill, percent, delayMs, reduceMotion]);
  const animated = useAnimatedStyle(() => ({ width: `${fill.value}%` }));
  return <Animated.View style={[styles.fill, { backgroundColor: color }, animated]} />;
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    flex: { flex: 1 },
    bold: { fontWeight: '700' },
    hero: { alignItems: 'center', gap: spacing.md, paddingTop: spacing.xl },
    revealHead: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      paddingTop: spacing.md,
    },
    list: { gap: spacing.md },
    result: {
      gap: spacing.xs,
      padding: spacing.md,
      borderRadius: radii.lg,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    resultRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexWrap: 'wrap' },
    track: {
      height: 8,
      borderRadius: radii.pill,
      backgroundColor: colors.inset,
      overflow: 'hidden',
    },
    fill: { height: 8, borderRadius: radii.pill },
  }),
);
