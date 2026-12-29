import { useQueryClient } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { Play, Sparkles, TrendingUp } from 'lucide-react-native';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';

import {
  diagnosticPatterns,
  type DiagnosticAnswer,
  type DiagnosticPlan,
} from '@shared/coachDiagnostic';
import type { CoachPattern } from '@shared/coachPatterns';
import { coachCheckAnswer, coachProgress, type PatternProgress } from '@shared/coachSession';
import type { CoachStartPayload } from '@shared/coachStart';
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
import { useAuth } from '@/features/auth/AuthProvider';
import { coachFinishInput, finishCoachSession } from '@/features/coach/coachFinish';
import { PatternCard } from '@/features/coach/PatternCard';
import {
  CoachPatternsError,
  patternCourse,
  startCoachSession,
  useCoachPatterns,
} from '@/features/coach/patterns';
import { invalidateCoach } from '@/features/coach/plan/api';
import { useLanguageStartLevel } from '@/features/courses/hooks';
import { SessionPlayer, type RemoteGrader } from '@/features/learning/components/SessionPlayer';
import { invalidateLearningProgress } from '@/features/learning/invalidate';
import type { PlayerState } from '@/features/learning/player';
import { uuid } from '@/features/learning/random';
import { SessionLanguageProvider } from '@/features/learning/SessionLanguageProvider';
import { plusHref } from '@/features/plus/plusLink';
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
 *   1. La arma y la cuenta el servidor (shared/coachStart.ts): con 8 ejercicios o más gasta Plus o una
 *      prueba; con menos es corta y gratis. Sin pruebas, a Plus.
 *   2. Con pocos errores: diagnóstico exprés (6 preguntas trampa) y se vuelve a pedir con las respuestas.
 *   3. «Encontré esto en tus errores»: los patrones con tu ejemplo real.
 *   4. La sesión (shared/coachSession.ts), con tus errores de Ranked pendientes primero (hasta 4,
 *      «⚔️ Fallada en Ranked vs. X»; al terminar, los que practicaste quedan entrenados) en el reproductor de siempre; «Corrige tu error» se corrige
 *      estricto (coachCheckAnswer).
 *   5. Antes / después por patrón.
 * Al terminar se guarda el resultado por tema y suma el día de racha (coachFinish). No cambia el SRS.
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
  | { kind: 'diag'; plan: DiagnosticPlan }
  | { kind: 'reveal'; plan: CoachStartPayload; sessionId: string }
  | { kind: 'session'; plan: CoachStartPayload; sessionId: string }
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
  const t = useStrings(coachPatternStrings);
  const qc = useQueryClient();
  const patterns = useCoachPatterns();
  const level = useLanguageStartLevel();
  const [sessionId] = useState(uuid);
  const [phase, setPhase] = useState<Phase>({ kind: 'claiming' });
  const started = useRef(false);
  /** Respuestas del diagnóstico: reintentar las vuelve a mandar. */
  const diagnostic = useRef<DiagnosticAnswer[] | undefined>(undefined);
  const userId = useAuth().session?.user.id;
  const course = useMemo(() => patternCourse(patterns.data), [patterns.data]);

  const finish = useCallback(
    (id: string, attempts: PlayerState['attempts']) => {
      if (!userId) return;
      void finishCoachSession(userId, coachFinishInput(id, attempts)).then(() =>
        invalidateLearningProgress(qc),
      );
    },
    [userId, qc],
  );

  // Pide la sesión. Reintentar usa el mismo id: el servidor devuelve la misma, sin contarla dos veces.
  const start = useCallback(async () => {
    // Curso sin Coach por patrones (o sin kit en esta versión): no se cuenta nada, vuelve al Coach.
    if (!course) {
      router.back();
      return;
    }
    setPhase({ kind: 'claiming' });
    try {
      const res = await startCoachSession({
        sessionId,
        kind: 'patterns',
        level,
        diagnostic: diagnostic.current,
      });
      if (res.phase === 'diagnostic') {
        // Directo a las preguntas: sin pantalla de «Diagnóstico exprés» antes.
        setPhase({ kind: 'diag', plan: res.plan });
        return;
      }
      if (res.phase !== 'session' && res.phase !== 'clean')
        throw new Error('invalid_coach_session');
      // Pruebas restantes: se vuelven a leer al volver al Coach.
      invalidateCoach(qc, userId);
      track('coach_session_started', {
        patterns: res.patterns.length,
        diagnostic: Boolean(diagnostic.current),
        ranked: Object.keys(res.rankedOf).length,
        exercises: res.exercises.length,
      });
      // Diagnóstico sin errores: no hay más ejercicios, la sesión termina acá.
      if (res.phase === 'clean') finish(res.session_id, []);
      // Sólo errores de Ranked: no hay patrones que presentar, directo a practicar.
      const next = res.phase === 'session' && res.patterns.length === 0 ? 'session' : 'reveal';
      setPhase({ kind: next, plan: res, sessionId: res.session_id });
    } catch (e) {
      if (e instanceof CoachPatternsError && e.code === 'coach_trial_exhausted') {
        router.replace(plusHref('coach_session'));
        return;
      }
      if (e instanceof CoachPatternsError && e.code === 'plan_only') {
        router.replace('/practice');
        return;
      }
      if (e instanceof CoachPatternsError && e.code === 'course_unsupported') {
        router.back();
        return;
      }
      setPhase({ kind: 'claim_error' });
    }
  }, [course, sessionId, level, qc, userId, finish]);

  useEffect(() => {
    if (patterns.data && !started.current) {
      started.current = true;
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
    (plan: DiagnosticPlan, state: PlayerState) => {
      const answers = state.attempts
        .filter((a) => a.firstTry && a.response)
        .map((a) => ({ exerciseId: a.exerciseId, correct: a.correct, response: a.response! }));
      track('coach_diagnostic_completed', {
        level: plan.level,
        wrong: answers.filter((a) => !a.correct).length,
        patterns: diagnosticPatterns(plan, answers).length,
      });
      diagnostic.current = answers;
      void start();
    },
    [start],
  );

  const finishSession = useCallback(
    (plan: CoachStartPayload, id: string, state: PlayerState) => {
      finish(id, state.attempts);
      const progress = coachProgress(plan, state.attempts);
      const right = progress.reduce((n, p) => n + p.right, 0);
      const total = progress.reduce((n, p) => n + p.total, 0);
      track('coach_session_completed', {
        right,
        total,
        improved: progress.filter((p) => p.improved).length,
      });
      setPhase({ kind: 'results', progress });
    },
    [finish],
  );

  // Sin red la consulta queda en pausa: avisa en vez de cargar para siempre.
  const offline = patterns.isPending && patterns.isPaused;
  if (patterns.isError || offline) {
    return (
      <Screen edges={['top', 'bottom']} scroll={false}>
        <ErrorState
          message={t.claimError}
          offline={offline}
          onRetry={() => void patterns.refetch()}
        />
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
        onFinished={(state) => finishDiagnostic(phase.plan, state)}
      />
    );
  }

  if (phase.kind === 'reveal') {
    return (
      <Reveal
        patterns={phase.plan.patterns}
        exercises={phase.plan.exercises.length}
        onGo={() => setPhase({ ...phase, kind: 'session' })}
      />
    );
  }

  if (phase.kind === 'session') {
    return (
      <SessionPlayer
        key="session"
        exercises={phase.plan.exercises}
        words={{}}
        seed={phase.sessionId}
        grade={grade}
        badges={Object.fromEntries(
          Object.entries(phase.plan.badges).map(([id, b]) => [
            id,
            { label: b.label, color: BADGE_COLORS[b.kind] },
          ]),
        )}
        onClose={confirmExit}
        onFinished={(state) => finishSession(phase.plan, phase.sessionId, state)}
      />
    );
  }

  return <Results progress={phase.progress} />;
}

/** «Encontré esto en tus errores»: el momento que tiene que enganchar. */
function Reveal({
  patterns,
  exercises,
  onGo,
}: {
  patterns: CoachPattern[];
  exercises: number;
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
  // Quieta a propósito: sin confeti, zoom ni deslizamientos (se movía demasiado). La vibración
  // queda como festejo si mejoraste.
  return (
    <Screen edges={['top', 'bottom']}>
      <View style={styles.hero}>
        <Mascot pose={anyImproved ? 'wave' : 'thinking'} height={130} />
        <Text variant="title" align="center" accessibilityRole="header">
          {t.resultTitle}
        </Text>
      </View>
      <View style={styles.list}>
        {rows.map((p) => (
          <View key={p.key} style={styles.result}>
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
              <View
                style={[
                  styles.fill,
                  {
                    width: `${Math.max(4, p.accuracy)}%`,
                    backgroundColor: p.improved ? colors.success : colors.gold,
                  },
                ]}
              />
            </View>
            <Text variant="caption" color={p.improved ? 'success' : 'text'} style={styles.bold}>
              {p.improved ? t.improved : t.keep}
            </Text>
          </View>
        ))}
      </View>
      <Button label={t.done} size="lg" onPress={() => router.back()} />
    </Screen>
  );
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
