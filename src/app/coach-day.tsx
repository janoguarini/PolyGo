import { useQueryClient } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Alert, StyleSheet } from 'react-native';

import type { DiagnosticAnswer, DiagnosticPlan } from '@shared/coachDiagnostic';
import type { PlanSession, QuizFound, WeekReview } from '@shared/coachPlanService';
import { coachCheckAnswer } from '@shared/coachSession';

import { Button, ErrorState, LoadingState, Mascot, Screen, Text, spacing } from '@/design-system';
import { useAuth } from '@/features/auth/AuthProvider';
import {
  coachFinishInput,
  finishCoachSession,
  type CoachFinishResult,
} from '@/features/coach/coachFinish';
import { CoachPatternsError } from '@/features/coach/patterns';
import {
  coachHomeQuery,
  invalidateCoach,
  startExtra,
  startPlan,
  useCoachHome,
  useIntroSeen,
} from '@/features/coach/plan/api';
import { dayTitle, usePlanCopy } from '@/features/coach/plan/copy';
import { trackCoach } from '@/features/coach/plan/events';
import { DayFinal, type SaveState } from '@/features/coach/plan/DayFinal';
import { CLOSE_MS, launch } from '@/features/coach/plan/flight';
import { useNextStep } from '@/features/coach/plan/nextStep';
import { sessionBadges } from '@/features/coach/plan/origin';
import { PlanIntro } from '@/features/coach/plan/PlanIntro';
import { dayResult, type DayResult } from '@/features/coach/plan/result';
import { canPlayRound, Round } from '@/features/coach/plan/Round';
import { roundMaterial, type RoundMaterial } from '@/features/coach/plan/roundGame';
import { useCoachStage } from '@/features/coach/plan/stage';
import { extraHref } from '@/features/coach/plan/train';
import { simulatedAsk, simulating } from '@/features/coach/plan/simulate';
import { announceUpdated } from '@/features/coach/plan/UpdatedNotice';
import { WeekEnd } from '@/features/coach/plan/WeekEnd';
import { useLanguageStartLevel } from '@/features/courses/hooks';
import { SessionPlayer, type RemoteGrader } from '@/features/learning/components/SessionPlayer';
import { invalidateLearningProgress } from '@/features/learning/invalidate';
import type { PlayerState } from '@/features/learning/player';
import { uuid } from '@/features/learning/random';
import { SessionLanguageProvider } from '@/features/learning/SessionLanguageProvider';
import { localDateString } from '@/features/learning/api';
import { useStrings } from '@/i18n';
import { coachWeekStrings } from '@/i18n/screens/coachWeek';
import { useScreenReader } from '@/lib/useScreenReader';
import { plusHref } from '@/features/plus/plusLink';
import { suppressXpAnnouncements } from '@/features/xp/announce';
import { useXp, type XpState } from '@/features/xp/api';
import { useLevelUpGate } from '@/features/xp/useLevelUpGate';
import { XpRewardCard } from '@/features/xp/XpRewardCard';

/**
 * El día del plan: la arma y la cuenta el servidor (shared/coachPlanService.ts). Con pocos errores
 * empieza por las 6 preguntas. Salir a la mitad no gasta otra: hoy vuelve la misma sesión.
 */
export default function CoachDayRoute() {
  // Otra sesión extra desde el final de una: empieza de cero.
  const { extra } = useLocalSearchParams<{ extra?: string }>();
  return (
    <SessionLanguageProvider>
      <CoachDayScreen key={extra ?? 'day'} />
    </SessionLanguageProvider>
  );
}

type Phase =
  | { kind: 'loading' }
  | { kind: 'error' }
  /** «Seguir entrenando» sin errores ni palabras nuevas para hoy: a su próxima lección. */
  | { kind: 'none' }
  | { kind: 'quiz'; plan: DiagnosticPlan }
  /** Lo que encontraron las 6 preguntas. La sesión ya está armada: se abre desde el Coach. */
  | { kind: 'found'; planId: string; found: QuizFound }
  | { kind: 'session'; session: PlanSession; id: string }
  | { kind: 'round'; session: PlanSession; result: DayResult; material: RoundMaterial }
  | { kind: 'final'; session: PlanSession; result: DayResult };

/** Cuánto se espera al servidor antes de mostrar el final con lo que ya sabe el teléfono. */
const SAVE_WAIT_MS = 1800;
/** Desde acá el día ya se guardó (o se está guardando): la XP que se lea puede traer la nueva. */
const ENDING: Phase['kind'][] = ['round', 'final'];

const grade: RemoteGrader = (exercise, answer, context) =>
  Promise.resolve({
    verdict: coachCheckAnswer(exercise, answer),
    response: answer,
    responseMs: context.responseMs,
    explanation: exercise.explanation,
  });

const open = (
  extra: boolean,
  sessionId: string,
  day: number,
  level: string | null,
  diagnostic?: DiagnosticAnswer[],
) => (extra ? startExtra(sessionId, level) : startPlan({ sessionId, day, level, diagnostic }));

function CoachDayScreen() {
  const t = usePlanCopy();
  const qc = useQueryClient();
  const params = useLocalSearchParams<{ day?: string; extra?: string }>();
  const day = Number(params.day);
  const extra = params.extra !== undefined;
  const w = useStrings(coachWeekStrings);
  const next = useNextStep();
  const home = useCoachHome().known;
  const plus = home?.enabled === true && home.plus;
  /** Hoy quedan errores o palabras nuevas. */
  const left = home?.enabled === true && home.extra !== null;
  // Hablar de días gratis sólo con quien los usa.
  const usesFree = home?.enabled === true && !home.plus;
  const level = useLanguageStartLevel();
  const userId = useAuth().session?.user.id;
  const [sessionId] = useState(uuid);
  const [phase, setPhase] = useState<Phase>({ kind: 'loading' });
  const [saved, setSaved] = useState<SaveState>('saving');
  // Con lector de pantalla no se ofrece la ronda: es contra reloj y leyendo.
  const reader = useScreenReader();
  const started = useRef(false);
  const diagnostic = useRef<DiagnosticAnswer[] | undefined>(undefined);
  /** El día que pide: el que tocó, o el que toca de verdad si su plan cambió. */
  const asked = useRef(day);
  const moved = useRef(false);
  const today = localDateString();
  // La XP de antes de la sesión: contra esa se cuenta lo que dio el día.
  const xp = useXp().data;
  const [xpBefore, setXpBefore] = useState<XpState | null | undefined>(undefined);
  if (xpBefore === undefined && xp !== undefined && !ENDING.includes(phase.kind)) setXpBefore(xp);
  // El día muestra su propia XP: sin el aviso global encima, tampoco durante la ronda.
  useEffect(() => suppressXpAnnouncements(), []);

  const leave = useCallback(() => {
    void invalidateLearningProgress(qc);
    if (router.canGoBack()) router.back();
    else router.replace('/practice');
  }, [qc]);

  const finish = useCallback(
    async (session: PlanSession, id: string, attempts: PlayerState['attempts']) => {
      let saved: CoachFinishResult | null = null;
      if (userId) {
        // Queda guardado en el teléfono antes de salir: cerrar la app desde acá no pierde el día.
        const sending = finishCoachSession(userId, coachFinishInput(id, attempts));
        void sending.then(async (res) => {
          // Sin conexión no hay números que esperar.
          if (!res) setSaved('later');
          await invalidateLearningProgress(qc);
          if (res) setSaved(res.saved ? 'saved' : 'rejected');
        });
        saved = await Promise.race([
          sending,
          new Promise<null>((done) => setTimeout(() => done(null), SAVE_WAIT_MS)),
        ]);
      }
      const result = dayResult(session, attempts, today, saved);
      trackDayDone(session, result, plus);
      const material = roundMaterial(session, attempts);
      setPhase(
        !reader && canPlayRound(material)
          ? { kind: 'round', session, result, material }
          : { kind: 'final', session, result },
      );
    },
    [userId, qc, today, plus, reader],
  );

  // Su plan cambió (otro teléfono, otro curso): una sola vez se busca el día que toca hoy.
  const openToday = useCallback(
    async (request: () => ReturnType<typeof open>) => {
      try {
        return await request();
      } catch (e) {
        const changed = e instanceof CoachPatternsError && e.code === 'plan_changed';
        if (!changed || moved.current) throw e;
        moved.current = true;
        const now = await qc.fetchQuery({ ...coachHomeQuery(userId), staleTime: 0 });
        if (!now.enabled || !now.plan || now.today.status !== 'ready' || !now.today.day) throw e;
        asked.current = now.today.day;
        return request();
      }
    },
    [qc, userId],
  );

  // Reintentar usa el mismo id: el servidor devuelve la misma sesión, sin contarla dos veces.
  const start = useCallback(async () => {
    try {
      const res = await openToday(() =>
        open(extra, sessionId, asked.current, level ?? null, diagnostic.current),
      );
      if (res.phase === 'diagnostic' || res.phase === 'none') {
        setPhase(res.phase === 'none' ? { kind: 'none' } : { kind: 'quiz', plan: res.plan });
        return;
      }
      invalidateCoach(qc, userId);
      if ('found' in res && res.found) {
        setPhase({ kind: 'found', planId: res.plan.id, found: res.found });
        return;
      }
      if (res.phase === 'clean') await finish(res, res.session_id, []);
      else {
        const exercises = res.exercises.length;
        const words = res.newWords?.length ?? 0;
        if (res.extra) trackCoach('extra_session_started', { exercises, new_words: words });
        else trackCoach('plan_day_started', { day: res.plan.day, type: res.plan.kind, exercises });
        setPhase({ kind: 'session', session: res, id: res.session_id });
      }
    } catch (e) {
      const code = e instanceof CoachPatternsError ? e.code : null;
      if (code === 'coach_trial_exhausted' || code === 'plus_only') {
        router.replace(plusHref(code === 'plus_only' ? 'coach_continue_today' : 'coach_day'));
        return;
      }
      // Se apagó: queda la pestaña de siempre.
      if (code === 'plan_off') {
        leave();
        return;
      }
      // Cambió en otro teléfono o ya lo hizo: la pestaña muestra lo que toca, y se lo decimos.
      if (code && /^(plan_|session_closed|nothing_to_train)/.test(code)) {
        void invalidateLearningProgress(qc);
        announceUpdated();
        router.dismissTo('/practice');
        return;
      }
      setPhase({ kind: 'error' });
    }
  }, [sessionId, extra, level, qc, userId, finish, leave, openToday]);

  const retry = () => {
    setPhase({ kind: 'loading' });
    void start();
  };

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    // Un estado simulado no abre sesiones de verdad.
    if (simulatedAsk()) router.replace('/coach-preview?state=found');
    else if (simulating() || !(extra || (day >= 1 && day <= 7))) leave();
    else void start();
  }, [start, day, extra, leave]);

  // Las respuestas de las 6 preguntas no se guardan hasta terminarlas; la sesión sí se retoma.
  const quiz = phase.kind === 'quiz';
  const [freeLeft, setFreeLeft] = useState(0);
  const confirmExit = useCallback(
    () =>
      Alert.alert(
        quiz ? t.exitQuizTitle : t.exitTitle,
        quiz ? t.exitQuizBody(usesFree) : t.exitBody(usesFree),
        [
          { text: t.stay, style: 'cancel' },
          { text: t.leave, style: 'destructive', onPress: leave },
        ],
      ),
    [t, leave, usesFree, quiz],
  );

  // Vista desde que aparece: salir de cualquier forma no la vuelve a mostrar.
  const seen = useIntroSeen();
  const seenPlan = phase.kind === 'found' ? phase.planId : null;
  useEffect(() => {
    if (seenPlan) seen(seenPlan);
  }, [seenPlan, seen]);

  const session = phase.kind === 'session' ? phase.session : null;
  const badges = useMemo(
    () => (session ? sessionBadges(t, session, today) : undefined),
    [session, t, today],
  );

  const stage = useCoachStage(session, badges, today);

  // Si subió de nivel: primero termina el final del día y, al tocar el botón, las pantallas de nivel.
  const levelUp = useLevelUpGate({
    before: phase.kind === 'final' ? xpBefore : undefined,
    actions: {
      done: leave,
      plus: () => router.replace(plusHref('coach_day_two')),
      more: () => (left ? router.replace(extraHref()) : next.open('replace')),
    },
  });
  if (levelUp.screen) return levelUp.screen;

  if (phase.kind === 'loading') return <LoadingState label={t.preparing} />;
  if (phase.kind === 'error') {
    return (
      <Screen edges={['top', 'bottom']} scroll={false}>
        <ErrorState message={t.startError} onRetry={retry} />
        <Button label={t.leave} variant="secondary" onPress={leave} />
      </Screen>
    );
  }
  if (phase.kind === 'none') {
    return (
      <Screen
        edges={['top', 'bottom']}
        contentStyle={styles.none}
        footer={
          <>
            <Button label={next.label} size="lg" onPress={() => next.open('replace')} />
            <Button label={t.finish} variant="ghost" onPress={leave} />
          </>
        }
      >
        <Mascot pose="wave" height={150} />
        <Text variant="title" color="textStrong" align="center" accessibilityRole="header">
          {w.allDone}
        </Text>
        {next.finished ? null : (
          <Text color="text" align="center">
            {w.allDoneBody}
          </Text>
        )}
      </Screen>
    );
  }
  if (phase.kind === 'quiz') {
    return (
      <SessionPlayer
        key="quiz"
        exercises={phase.plan.exercises}
        words={{}}
        seed={`${sessionId}:quiz`}
        grade={grade}
        maxRetries={0}
        onClose={confirmExit}
        onFinished={(state) => {
          // La sesión que se arma con esto gasta una.
          setFreeLeft(home?.enabled ? Math.max(0, home.trial_remaining - (plus ? 0 : 1)) : 0);
          diagnostic.current = state.attempts
            .filter((a) => a.firstTry && a.response)
            .map((a) => ({
              exerciseId: a.exerciseId,
              correct: a.correct,
              response: a.response!,
            }));
          retry();
        }}
      />
    );
  }
  if (phase.kind === 'found') {
    const { errors, right, of, rows } = phase.found;
    return (
      <PlanIntro
        kind="quiz"
        errors={errors}
        rows={rows}
        win={right === of ? { right, of } : null}
        freeLeft={freeLeft}
        plus={plus}
        edges={['top', 'bottom']}
        onWeek={(tiles) => {
          launch(tiles, CLOSE_MS);
          void invalidateLearningProgress(qc);
          router.dismissTo('/practice');
        }}
      />
    );
  }
  if (phase.kind === 'session') {
    return (
      <SessionPlayer
        key="session"
        exercises={phase.session.exercises}
        words={{}}
        seed={phase.id}
        grade={grade}
        badges={badges}
        stage={stage}
        // Lo fallado vuelve una vez al final; acertar así no cuenta como primer intento.
        maxRetries={1}
        retryPraise={t.nowYes}
        onClose={confirmExit}
        onFinished={(state) => {
          setPhase({ kind: 'loading' });
          void finish(phase.session, phase.id, state.attempts);
        }}
      />
    );
  }

  if (phase.kind === 'round') {
    return (
      <Round
        material={phase.material}
        owner={`${userId}.${phase.session.course.target}.${phase.session.course.source}`}
        onDone={() => setPhase({ kind: 'final', session: phase.session, result: phase.result })}
      />
    );
  }

  // Tercer día de la fecha u otro tope: sin XP nueva no hay tarjeta.
  const gained = saved === 'saved' && xpBefore && xp && xp.total > xpBefore.total;
  const xpCard = gained ? <XpRewardCard compact before={xpBefore} saved /> : null;
  const { plan, review } = phase.session;
  // Con lo de hoy guardado: antes, el servidor todavía no sabe que lo hizo.
  const more = plus && saved === 'saved' ? levelUp.guard('more') : undefined;
  const moreLabel = left ? w.more : next.label;
  if (plan.kind === 'before_after' && review) {
    return (
      <WeekEnd
        plan={plan.id}
        language={phase.session.course.target}
        saved={saved}
        fallback={withToday(review, phase.session, phase.result)}
        chest={home?.enabled ? home.chest : null}
        xp={xpCard}
        footer={
          <>
            <Button label={t.nextWeek} size="lg" onPress={levelUp.guard('done')} />
            {more ? <Button label={moreLabel} variant="secondary" onPress={more} /> : null}
          </>
        }
      />
    );
  }
  const tomorrow = home?.enabled ? home.plan?.days.find((d) => d.day === plan.day + 1) : undefined;
  return (
    <DayFinal
      result={phase.result}
      today={today}
      language={phase.session.course.target}
      saved={saved}
      planDay={plan.day}
      practiced={plan.title}
      tomorrow={tomorrow && !extra ? t.tomorrow(dayTitle(t, tomorrow)) : null}
      extra={extra}
      usesFree={usesFree}
      offer={!plus && tomorrow?.locked === true}
      xp={xpCard}
      onPlus={levelUp.guard('plus')}
      onMore={more}
      moreLabel={moreLabel}
      onDone={levelUp.guard('done')}
    />
  );
}

const styles = StyleSheet.create({
  none: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.md },
});

/** Sin frases ni nombres: qué día, de qué tipo y si gastó una gratis. */
function trackDayDone(session: PlanSession, result: DayResult, plus: boolean) {
  const { day, kind } = session.plan;
  if (session.extra) {
    const { total: exercises, right, learned } = result;
    trackCoach('extra_session_completed', { exercises, right, learned });
    return;
  }
  trackCoach('plan_day_completed', {
    day,
    type: kind,
    exercises: result.total,
    right: result.right,
    used_free: !plus && result.total > 0,
  });
  for (const p of result.mastered) trackCoach('item_mastered', { origin: p.item.origin, day });
  if (day === 7) trackCoach('plan_week_completed', { mastered: result.masteredNow });
}

/** Suma a la semana lo que acaba de salir hoy (la sesión se armó antes de responder). */
function withToday(review: WeekReview, session: PlanSession, result: DayResult): WeekReview {
  const fresh = result.improved;
  const known = new Set(review.phrases.map((p) => p.key));
  const missed = new Set(result.escaped ? [result.escaped.item.key] : []);
  const phrases = review.phrases.filter((p) => !missed.has(p.key));
  if (fresh?.given && !fresh.meaning && !known.has(fresh.item.key)) {
    phrases.unshift({ key: fresh.item.key, given: fresh.given, now: fresh.text });
  }
  // Los números son de antes de responder: lo de hoy se suma, y de los temas queda cómo le fue.
  return {
    ...review,
    phrases,
    topics: review.topics.map((topic) => ({ ...topic, were: undefined, left: undefined })),
    beaten: (review.beaten ?? 0) + result.mastered.length,
    to_train: result.after.to_train,
  };
}
