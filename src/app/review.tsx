import { router, useLocalSearchParams } from 'expo-router';
import { CheckCircle2, Hourglass, Sparkles } from 'lucide-react-native';
import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Alert, StyleSheet } from 'react-native';

import type { Exercise } from '@shared/exercises';

import {
  Button,
  Card,
  EmptyState,
  ErrorState,
  LoadingState,
  Screen,
  Text,
  colors,
  spacing,
  useTheme,
} from '@/design-system';
import {
  LearningSessionHttpError,
  type PersistentUnit,
  type ReviewFocus,
  type WordRow,
} from '@/features/learning/api';
import {
  SessionPlayer,
  type InstantGrader,
  type RemoteGrader,
} from '@/features/learning/components/SessionPlayer';
import { withPacedAd } from '@/features/ads';
import { useAuth } from '@/features/auth/AuthProvider';
import { AdActivityRecorder } from '@/features/ads/AdActivity';
import { SessionResults } from '@/features/learning/components/SessionResults';
import {
  useAnswerServerReview,
  useCurriculum,
  useMyWords,
  useServerReview,
  useStudyCourse,
  useStudyLanguage,
  useSubmitServerReview,
  useWordPool,
} from '@/features/learning/hooks';
import {
  SERVER_REVIEW_RETRIES,
  answeredAttempts,
  clearOpenReview,
  clientVerdictOf,
  gradingKeys,
  loadOpenReview,
  localReviewGrade,
  presentationIdOf,
  reconcileWithServer,
  remoteGrade,
  reviewKind,
  reviewSession,
  reviewSubmission,
  saveOpenReview,
  type OpenReview,
} from '@/features/learning/serverReview';
import { sessionStats, type PlayerState } from '@/features/learning/player';
import { recordPractice } from '@/features/reminders/practiceLog';
import { track } from '@/lib/analytics';
import { reviewAnswerQueue, SESSION_GONE } from '@/features/learning/reviewAnswerQueue';
import {
  newOpenReview,
  RESTART_CODES,
  reviewScope,
  takeWarmReview,
} from '@/features/learning/reviewWarmup';
import { parseCoachUnits } from '@shared/coach';
import { CoachResultCard } from '@/features/coach/CoachResultCard';
import { practiceWords } from '@/features/learning/practiceScope';
import { shuffle, uuid } from '@/features/learning/random';
import { buildReviewExercises } from '@/features/learning/review';
import { pickSpeakingExercises } from '@/features/learning/speaking';
import { SessionLanguageProvider } from '@/features/learning/SessionLanguageProvider';
import { useCelebrationGate } from '@/features/learning/useCelebrationGate';
import { shownUnlocks } from '@/features/profile/families';
import { chargePracticeEnergy, useEnergy } from '@/features/plus/api';
import { NoEnergyState } from '@/features/plus/components/NoEnergyState';
import { plusHref } from '@/features/plus/plusLink';
import { useXp, type XpState } from '@/features/xp/api';
import { useLevelUpGate } from '@/features/xp/useLevelUpGate';
import { XpRewardCard } from '@/features/xp/XpRewardCard';
import { useStrings } from '@/i18n';
import { coachStrings } from '@/i18n/screens/coach';
import { reviewStrings } from '@/i18n/screens/review';

/** Palabras por práctica (la misma cantidad que el repaso básico). */
const PRACTICE_SIZE = 10;

/**
 * review: el repaso lo arma, lo corrige y lo guarda el SERVIDOR (fase 4, docs/LEARNING_PHASE4.md §2:
 * start_review / answer_review / submit_review). Con el SRS v2 encendido lo arma el armador adaptativo;
 * con el v2 apagado, el servidor arma el repaso básico con las reglas del SRS v1 (cierre de la fase 5:
 * vencidas, más errores primero, 10). En los dos casos el servidor corrige y guarda
 * (record_learning_session). Si el servidor no responde, la pantalla muestra un estado recuperable y
 * nunca guarda por la ruta vieja.
 * smart / topic (PolyGo Plus): también por el SERVIDOR (cierre de la fase 4, P3): el servidor comprueba
 * Plus, elige las palabras con las reglas de siempre (shared/focusReview.ts: inteligente = vencidas +
 * errores frecuentes + difíciles + por olvidar; por tema = las estudiadas de la unidad `unit`), registra
 * lo presentado, corrige cada respuesta y guarda el envío como cualquier repaso.
 * En los repasos del servidor un error vuelve al final de la sesión hasta 2 veces (P4): lo corrige el
 * servidor, pero sólo el primer intento es evidencia.
 * practice / mistakes: práctica libre con palabras ya estudiadas; no se envía al servidor
 * para no adelantar los repasos.
 * Todo lo que no es smart ni topic es gratis. La práctica libre gasta energía como una lección.
 */
type ReviewMode = 'review' | 'practice' | 'mistakes' | 'smart' | 'topic' | 'coach';

interface ReviewSession {
  exercises: Exercise[];
  words: Record<string, WordRow>;
}

export default function ReviewScreenWithLanguage() {
  return (
    <SessionLanguageProvider>
      <ReviewScreen />
    </SessionLanguageProvider>
  );
}

function ReviewScreen() {
  const params = useLocalSearchParams<{ mode?: string; unit?: string; units?: string }>();
  const coachUnits = useMemo(() => parseCoachUnits(params.units?.split(',') ?? []), [params.units]);
  const mode: ReviewMode =
    params.mode === 'practice' ||
    params.mode === 'mistakes' ||
    params.mode === 'smart' ||
    (params.mode === 'topic' && params.unit) ||
    (params.mode === 'coach' && coachUnits)
      ? (params.mode as ReviewMode)
      : 'review';
  const focus = useMemo<ReviewFocus | undefined>(
    () =>
      mode === 'smart'
        ? { kind: 'smart' }
        : mode === 'topic' && params.unit
          ? { kind: 'topic', unit_id: params.unit }
          : mode === 'coach' && coachUnits
            ? { kind: 'coach', unit_ids: coachUnits }
            : undefined,
    [mode, params.unit, coachUnits],
  );
  if (mode === 'review') return <ServerReviewScreen mode="review" />;
  // Coach: sin comprobación previa en la app; el servidor decide (Plus o una sesión de prueba) y
  // descuenta la prueba sólo si la sesión se crea.
  if (mode === 'coach' && focus) return <ServerReviewScreen mode="coach" focus={focus} />;
  if ((mode === 'smart' || mode === 'topic') && focus) {
    return <PlusReviewScreen mode={mode} focus={focus} />;
  }
  return (
    <LegacyReviewScreen
      mode={mode === 'mistakes' ? 'mistakes' : 'practice'}
      unit={mode === 'practice' ? params.unit : undefined}
    />
  );
}

function PlusUpsell({ mode }: { mode: 'smart' | 'topic' | 'coach' }) {
  useTheme();
  const t = useStrings(reviewStrings);
  return (
    <Screen edges={['top', 'bottom']} scroll={false}>
      <EmptyState
        icon={<Sparkles color={colors.primarySoft} size={44} />}
        title={t.plusTitle(t.titles[mode])}
        message={
          mode === 'topic' ? t.topicUpsell : mode === 'coach' ? t.coachUpsell : t.smartUpsell
        }
      />
      <Button label={t.discoverPlus} onPress={() => router.replace(plusHref('review'))} />
      <Button label={t.back} variant="secondary" onPress={() => router.back()} />
    </Screen>
  );
}

/**
 * Repasos de Plus: la app sólo evita pedirle al servidor un repaso que no corresponde; quien decide es el
 * servidor (has_plus), que también rechaza con plus_required.
 */
function PlusReviewScreen({ mode, focus }: { mode: 'smart' | 'topic'; focus: ReviewFocus }) {
  const t = useStrings(reviewStrings);
  const energy = useEnergy();
  const plus = energy.view?.plus;
  if (plus === false) return <PlusUpsell mode={mode} />;
  if (energy.isError) {
    return (
      <Screen edges={['top', 'bottom']} scroll={false}>
        <ErrorState message={t.verifyError} onRetry={energy.refetch} />
      </Screen>
    );
  }
  if (plus !== true) return <LoadingState label={t.preparing} />;
  return <ServerReviewScreen mode={mode} focus={focus} />;
}

/** Repaso armado y corregido por el servidor: adaptativo (fase 4) o foco de Plus (P3). */
function ServerReviewScreen({ mode, focus }: { mode: ReviewMode; focus?: ReviewFocus }) {
  useTheme();
  const t = useStrings(reviewStrings);
  const language = useStudyLanguage();
  // Sesión guardada y precargada por curso (dos cursos de inglés no comparten repaso).
  const course = useStudyCourse();
  const scope = course ? reviewScope(course) : language.code;
  const kind = reviewKind(focus);
  const qc = useQueryClient();
  // Precargado (reviewWarmup.ts): la sesión y su contenido ya están, se abre sin «Preparando repaso…».
  const [open, setOpen] = useState<OpenReview | null>(
    () => takeWarmReview(qc, language.code, focus, scope) ?? null,
  );
  useEffect(() => {
    let alive = true;
    void loadOpenReview(scope, kind).then((found) => {
      // La precargada (si hubo) ya está en pantalla y es la misma que quedó guardada: no se cambia.
      if (alive) setOpen((current) => current ?? found ?? newOpenReview());
    });
    return () => {
      alive = false;
    };
  }, [scope, kind]);

  const review = useServerReview(open?.sessionId ?? null, language.code, focus);
  const answer = useAnswerServerReview(open?.sessionId ?? null);
  const submit = useSubmitServerReview();
  // Envío de una sesión de otro día que quedó completa sin enviar (P7): no se pierde su evidencia.
  const finalize = useSubmitServerReview();
  const celebration = useCelebrationGate(submit);
  const [finished, setFinished] = useState<{ state: PlayerState; endedAt: Date } | null>(null);
  // XP de antes del repaso (para mostrar cuánto ganaste): se toma mientras se juega.
  const xp = useXp();
  const [xpBefore, setXpBefore] = useState<XpState | null | undefined>(undefined);
  if (xpBefore === undefined && xp.data !== undefined && !finished) setXpBefore(xp.data);

  const exitResults = withPacedAd(celebration.guard(() => router.back()));
  const levelUp = useLevelUpGate({
    before: finished ? xpBefore : undefined,
    actions: { exit: exitResults },
  });

  const { reset: finalizeReset } = finalize;
  // Se olvida la sesión guardada y, recién después, se empieza otra.
  const restart = useCallback(
    () =>
      clearOpenReview(scope, kind).then(() => {
        finalizeReset();
        setFinished(null);
        setOpen(newOpenReview());
      }),
    [scope, kind, finalizeReset],
  );

  // Una sesión ya enviada (p. ej. desde otro dispositivo) o de otro tipo no se retoma: se empieza otra.
  const stale =
    review.error instanceof LearningSessionHttpError && RESTART_CODES.has(review.error.code);
  useEffect(() => {
    if (stale) void restart();
  }, [stale, restart]);

  const data = review.data;
  const expired = data?.status === 'session_expired';
  const { mutate: finalizeMutate, isIdle: finalizeIdle } = finalize;
  useEffect(() => {
    if (!expired || !open || !data) return;
    if (!data.complete) {
      // Vencida e incompleta: queda registrada en el servidor (no es evidencia) y se empieza otra.
      void restart();
      return;
    }
    if (!finalizeIdle) return;
    finalizeMutate(
      {
        sessionId: open.sessionId,
        startedAt: new Date(open.startedAt),
        attempts: reviewSubmission({ attempts: answeredAttempts(data.items) }),
      },
      {
        onSuccess: () => void restart(),
        // Un rechazo del servidor (ya enviada, no coincide) no se arregla reintentando: se sigue.
        onError: (err) => {
          if (err instanceof LearningSessionHttpError) void restart();
        },
      },
    );
  }, [expired, open, data, finalizeIdle, finalizeMutate, restart]);

  const session = useMemo(
    () => (data?.status === 'ok' && data.items.length > 0 ? reviewSession(data.items) : null),
    [data],
  );
  // Coach: cada ejercicio de una palabra que fallaste lo dice («Tu error · la fallaste 3 veces» o
  // «Control 2 de 3»), con tu progreso de antes de la sesión (se relee recién al guardarla).
  const ct = useStrings(coachStrings);
  const myWords = useMyWords().data;
  const badges = useMemo(() => {
    if (mode !== 'coach' || !session || !myWords) return undefined;
    const byWord = new Map(myWords.map((e) => [e.word.id, e]));
    const out: Record<string, { label: string; color: string }> = {};
    for (const ex of session.exercises) {
      const e = ex.wordIds[0] ? byWord.get(ex.wordIds[0]) : undefined;
      if (!e || e.incorrectCount <= 0) continue;
      out[ex.id] =
        e.stage <= 0
          ? { label: ct.badgeError(e.incorrectCount), color: '#FB7185' }
          : { label: ct.badgeCheck(Math.min(3, e.stage + 1)), color: '#FBBF24' };
    }
    return out;
    // El progreso se relee recién al guardar la sesión: para entonces el reproductor ya terminó.
  }, [mode, session, ct, myWords]);
  // Analítica: repaso empezado (una vez por sesión) y terminado.
  const startedId = session && open ? open.sessionId : null;
  const items = session?.exercises.length ?? 0;
  useEffect(() => {
    if (startedId) track('review_started', { mode, items });
    // Una vez por sesión: items no cambia dentro de la misma.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startedId, mode]);

  // Recién cuando el servidor registró el plan se guarda para poder retomarlo.
  useEffect(() => {
    if (open && session) void saveOpenReview(scope, open, kind);
  }, [open, session, scope, kind]);

  const { mutateAsync: answerAsync } = answer;
  const { refetch: refetchReview } = review;
  const grade: RemoteGrader = useCallback(
    async (exercise, response, ctx) => {
      try {
        return remoteGrade(
          await answerAsync({
            presentationId: presentationIdOf(exercise.id),
            answer: response,
            responseMs: ctx.responseMs,
            assists: ctx.assists,
            attemptNo: ctx.attemptNo,
          }),
        );
      } catch (err) {
        // Pasó la medianoche durante el repaso (session_expired) o la sesión ya se envió, p. ej. desde
        // otro dispositivo (session_closed): el servidor ya no admite respuestas nuevas y reintentar no
        // sirve. Se vuelve a preguntar por la sesión: vencida y completa se envía; vencida incompleta o
        // cerrada, se empieza otra (RESTART_CODES).
        if (err instanceof LearningSessionHttpError && SESSION_GONE.has(err.code)) {
          void refetchReview();
        }
        throw err;
      }
    },
    [answerAsync, refetchReview],
  );

  // Corrección instantánea (docs/LEARNING_INSTANT_REVIEW.md): con la clave de cada ítem el feedback sale
  // en el momento y la respuesta se registra en segundo plano, en orden y una vez por intento. Sin
  // claves (learning-session anterior) el reproductor espera al servidor como siempre («Comprobando…»).
  const queue = useMemo(() => (open ? reviewAnswerQueue(open.sessionId) : null), [open]);
  const keys = useMemo(() => (data?.status === 'ok' ? gradingKeys(data.items) : {}), [data]);
  const instant = useMemo<InstantGrader | undefined>(() => {
    if (!queue || Object.keys(keys).length === 0) return undefined;
    return {
      grade: (exercise, response) => localReviewGrade(keys[exercise.id], response),
      record: (exercise, response, ctx) =>
        queue
          .enqueue({
            presentationId: presentationIdOf(exercise.id),
            answer: response,
            responseMs: ctx.responseMs,
            assists: ctx.assists,
            attemptNo: ctx.attemptNo,
            clientVerdict: clientVerdictOf(ctx.verdict),
          })
          .then(remoteGrade, (err: unknown) => {
            // La sesión ya no admite respuestas (medianoche, enviada desde otro dispositivo): como en
            // la corrección del servidor, se vuelve a pedir la sesión.
            if (err instanceof LearningSessionHttpError && SESSION_GONE.has(err.code)) {
              void refetchReview();
            }
            throw err;
          }),
    };
  }, [queue, keys, refetchReview]);

  const { mutate: submitMutate } = submit;
  const save = useCallback(
    (state: PlayerState) => {
      if (!open || !queue) return;
      submitMutate(
        {
          sessionId: open.sessionId,
          startedAt: new Date(open.startedAt),
          // Primero terminan de registrarse las respuestas pendientes; después se envía con la
          // corrección del servidor (prevalece) y se muestran esos resultados.
          attempts: async () => {
            await queue.flush();
            const settled = reconcileWithServer(state, queue.results);
            if (settled !== state) {
              setFinished((f) => (f && f.state === state ? { ...f, state: settled } : f));
            }
            return reviewSubmission(settled);
          },
        },
        { onSuccess: () => void clearOpenReview(scope, kind) },
      );
    },
    [submitMutate, open, queue, scope, kind],
  );

  const handleFinished = useCallback(
    (state: PlayerState) => {
      void recordPractice();
      track('review_completed', { mode, accuracy: sessionStats(state).accuracy });
      setFinished({ state, endedAt: new Date() });
      save(state);
    },
    [save, mode],
  );

  // Cierre de la fase 5: la app (contrato 2) nunca recibe srs_v2_disabled; si llegara, es un servidor
  // desactualizado. No se cae al repaso de la app ni a la ruta vieja: se muestra un error recuperable.
  const outdated = data?.status === 'srs_v2_disabled';
  if (
    review.error instanceof LearningSessionHttpError &&
    review.error.code === 'plus_required' &&
    (mode === 'smart' || mode === 'topic')
  ) {
    return <PlusUpsell mode={mode} />;
  }
  if (
    review.error instanceof LearningSessionHttpError &&
    review.error.code === 'coach_trial_exhausted' &&
    mode === 'coach'
  ) {
    return <PlusUpsell mode="coach" />;
  }
  if (expired && finalize.isError) {
    return (
      <Screen edges={['top', 'bottom']} scroll={false}>
        <ErrorState message={t.previousSaveError} onRetry={() => finalize.reset()} />
        <Button label={t.back} variant="secondary" onPress={() => router.back()} />
      </Screen>
    );
  }
  if (!open || review.isPending || stale || expired) {
    return <LoadingState label={t.preparing} />;
  }
  if (review.isError || !data || outdated) {
    return (
      <Screen edges={['top', 'bottom']} scroll={false}>
        <ErrorState message={t.prepareError} onRetry={() => void review.refetch()} />
        <Button label={t.back} variant="secondary" onPress={() => router.back()} />
      </Screen>
    );
  }

  if (data.status === 'content_unavailable') {
    // Fase 5 (C): el idioma todavía no tiene ejercicios que el servidor pueda presentar y corregir.
    // No es «estás al día» ni un error: es contenido pendiente.
    return (
      <Screen edges={['top', 'bottom']} scroll={false}>
        <EmptyState
          icon={<Hourglass color={colors.primarySoft} size={44} />}
          title={t.unavailableTitle}
          message={t.unavailableMessage(language.code)}
        />
        <Button label={t.back} variant="secondary" onPress={() => router.back()} />
      </Screen>
    );
  }

  if (!session) {
    const exhausted = data.status === 'budget_exhausted';
    return (
      <Screen edges={['top', 'bottom']} scroll={false}>
        <EmptyState
          icon={
            exhausted ? (
              <Hourglass color={colors.primarySoft} size={44} />
            ) : (
              <CheckCircle2 color={colors.success} size={44} />
            )
          }
          title={exhausted ? t.exhaustedTitle : mode === 'topic' ? t.nothingToReview : t.upToDate}
          message={
            exhausted
              ? t.exhaustedMessage
              : mode === 'smart'
                ? t.smartEmpty
                : mode === 'coach'
                  ? t.coachEmpty
                  : mode === 'topic'
                    ? t.topicEmpty
                    : t.reviewEmpty
          }
        />
        <PersistentHelp units={data.persistent ?? []} words={{}} />
        <Button label={t.back} variant="secondary" onPress={() => router.back()} />
      </Screen>
    );
  }

  if (!finished) {
    return (
      <SessionPlayer
        // Una sesión nueva (otro sessionId) reinicia el reproductor.
        key={open.sessionId}
        exercises={session.exercises}
        words={session.words}
        seed={open.sessionId}
        shownOptions={session.shownOptions}
        // «Dilo en voz alta» también en los repasos (nunca en Ranked).
        speakingIds={pickSpeakingExercises(session.exercises, open.sessionId)}
        allowCantListen
        badges={badges}
        grade={grade}
        instant={instant}
        maxRetries={SERVER_REVIEW_RETRIES}
        answered={session.answered}
        onClose={() =>
          Alert.alert(t.exitReviewTitle, t.exitReviewMessage, [
            { text: t.stay, style: 'cancel' },
            { text: t.leave, style: 'destructive', onPress: () => router.back() },
          ])
        }
        onFinished={handleFinished}
      />
    );
  }

  if (celebration.screen) return celebration.screen;
  if (levelUp.screen) return levelUp.screen;

  return (
    <>
      <AdActivityRecorder kind="review" sessionKey={open.sessionId} />
      <SessionResults
        title={t.titles[mode]}
        stats={sessionStats(finished.state)}
        durationSeconds={Math.max(
          0,
          Math.round((finished.endedAt.getTime() - Date.parse(open.startedAt)) / 1000),
        )}
        words={session.words}
        saving={submit.isPending}
        saveError={submit.error}
        saved={submit.isSuccess}
        achievements={shownUnlocks(submit.data?.achievements_unlocked)}
        onRetrySave={() => save(finished.state)}
        extra={
          <>
            {/* Coach: cierre con el resultado real y qué sigue (otra sesión gratis, el plan o Plus). */}
            {mode === 'coach' && submit.isSuccess ? (
              <CoachResultCard
                accuracy={sessionStats(finished.state).accuracy}
                state={finished.state}
                words={session.words}
              />
            ) : null}
            <PersistentHelp units={data.persistent ?? []} words={session.words} />
          </>
        }
        reward={<XpRewardCard before={xpBefore} saved={submit.isSuccess} />}
        primaryLabel={t.done}
        onPrimary={exitResults}
        onExit={exitResults}
        levelUp={
          levelUp.expected ? { onNext: levelUp.guard('exit'), waiting: levelUp.waiting } : undefined
        }
      />
    </>
  );
}

/** AL17: unidades que siguen costando → volver a la explicación de la lección. */
function PersistentHelp({
  units,
  words,
}: {
  units: PersistentUnit[];
  words: Record<string, WordRow>;
}) {
  const t = useStrings(reviewStrings);
  const withLesson = units.filter((u) => u.intro_lesson_id);
  if (withLesson.length === 0) return null;
  return (
    <Card style={styles.gap}>
      <Text variant="overline">{t.strugglingOverline}</Text>
      <Text color="textMuted">{t.strugglingBody}</Text>
      {withLesson.slice(0, 3).map((u) => (
        <Button
          key={u.concept_id + '|' + u.dimension}
          label={t.seeExplanation(words[u.concept_id]?.text ?? u.concept_id)}
          variant="secondary"
          onPress={() =>
            router.push({ pathname: '/lesson-intro/[id]', params: { id: u.intro_lesson_id! } })
          }
        />
      ))}
    </Card>
  );
}

/**
 * Práctica de la app: practice y mistakes. No se envía al servidor ni cambia los repasos (practice sí
 * cobra su energía al terminar). Desde el cierre de la fase 5 el repaso básico ya no se juega acá: lo
 * arma, corrige y guarda el servidor.
 */
/** `unit`: practicar sólo esa unidad (un tema sin empezar de Repaso por tema), con palabras del banco. */
function LegacyReviewScreen({ mode, unit }: { mode: 'practice' | 'mistakes'; unit?: string }) {
  useTheme();
  const t = useStrings(reviewStrings);
  const myWords = useMyWords();
  const pool = useWordPool();
  // Práctica libre es de la unidad que está estudiando (o la anterior si recién empieza una).
  const curriculum = useCurriculum();
  const language = useStudyLanguage();
  const [sessionId] = useState(uuid);
  const [startedAt] = useState(() => new Date());
  // La sesión se fija al empezar: refrescar los datos no debe cambiar los ejercicios.
  const [review, setReview] = useState<ReviewSession | null>(null);
  const [finished, setFinished] = useState<{ state: PlayerState; endedAt: Date } | null>(null);

  const scopeReady = mode !== 'practice' || curriculum.data !== undefined || curriculum.isError;
  if (!review && myWords.data && pool.data && scopeReady) {
    const due =
      mode === 'practice'
        ? curriculum.data
          ? practiceWords(
              myWords.data,
              pool.data,
              curriculum.data.units,
              PRACTICE_SIZE,
              sessionId,
              unit,
            )
          : shuffle(myWords.data, sessionId)
              .slice(0, PRACTICE_SIZE)
              .map((w) => w.word)
        : myWords.data
            .filter((w) => w.incorrectCount > 0)
            .sort((a, b) => b.incorrectCount - a.incorrectCount)
            .slice(0, PRACTICE_SIZE)
            .map((w) => w.word);
    setReview({
      exercises: buildReviewExercises(due, pool.data, sessionId, language.code),
      words: Object.fromEntries(due.map((w) => [w.id, w])),
    });
  }

  // Práctica libre gasta energía como una lección: se decide al entrar (igual que lesson/[id]) y se
  // cobra al terminar. Si no se pudo leer la energía, se juega igual y el servidor decide al cobrar.
  const charges = mode === 'practice';
  const energy = useEnergy();
  const qc = useQueryClient();
  const userId = useAuth().session?.user.id;
  const [canPlay, setCanPlay] = useState<boolean | null>(charges ? null : true);
  if (canPlay !== true && (energy.view || energy.isError)) {
    const next = energy.view ? energy.view.canStartLesson : true;
    if (next !== canPlay) setCanPlay(next);
  }

  const legacyStarted = review !== null && review.exercises.length > 0 && canPlay === true;
  useEffect(() => {
    if (legacyStarted) track('review_started', { mode });
  }, [legacyStarted, mode]);
  const handleFinished = useCallback(
    (state: PlayerState) => {
      void recordPractice();
      track('review_completed', { mode, accuracy: sessionStats(state).accuracy });
      setFinished({ state, endedAt: new Date() });
      // Sin red o sin energía (otro dispositivo la gastó) no se bloquea el resultado.
      if (charges && userId) void chargePracticeEnergy(qc, userId, sessionId).catch(() => {});
    },
    [mode, charges, sessionId, qc, userId],
  );

  if (
    myWords.isPending ||
    pool.isPending ||
    canPlay === null ||
    (!review && !myWords.isError && !pool.isError)
  ) {
    return <LoadingState label={t.preparingPractice} />;
  }
  if (!canPlay && energy.view) return <NoEnergyState view={energy.view} source="practice" />;
  if (myWords.isError || pool.isError || !review) {
    return (
      <Screen edges={['top', 'bottom']} scroll={false}>
        <ErrorState
          message={t.practiceError}
          onRetry={() => {
            void myWords.refetch();
            void pool.refetch();
          }}
        />
      </Screen>
    );
  }

  if (review.exercises.length === 0) {
    return (
      <Screen edges={['top', 'bottom']} scroll={false}>
        <EmptyState
          icon={<CheckCircle2 color={colors.success} size={44} />}
          title={t.nothingToPractice}
          message={t.nothingToPracticeMessage}
        />
        <Button label={t.back} variant="secondary" onPress={() => router.back()} />
      </Screen>
    );
  }

  if (!finished) {
    return (
      <SessionPlayer
        exercises={review.exercises}
        words={review.words}
        seed={sessionId}
        speakingIds={pickSpeakingExercises(review.exercises, sessionId)}
        allowCantListen
        onClose={() =>
          Alert.alert(t.exitPracticeTitle, t.exitPracticeMessage, [
            { text: t.stay, style: 'cancel' },
            { text: t.leave, style: 'destructive', onPress: () => router.back() },
          ])
        }
        onFinished={handleFinished}
      />
    );
  }

  return (
    <>
      <AdActivityRecorder kind="review" sessionKey={sessionId} />
      <SessionResults
        title={t.titles[mode]}
        stats={sessionStats(finished.state)}
        durationSeconds={Math.round((finished.endedAt.getTime() - startedAt.getTime()) / 1000)}
        words={review.words}
        saving={false}
        saveError={null}
        saved
        achievements={[]}
        mistakesHint={t.practiceMistakesHint}
        onRetrySave={() => {}}
        primaryLabel={t.done}
        onPrimary={withPacedAd(() => router.back())}
        onExit={withPacedAd(() => router.back())}
      />
    </>
  );
}

const styles = StyleSheet.create({
  gap: { gap: spacing.sm },
});
