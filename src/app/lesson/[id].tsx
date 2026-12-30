import { useQueryClient } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Alert } from 'react-native';

import { ErrorState, LoadingState, Screen } from '@/design-system';
import { withPacedAd } from '@/features/ads';
import { AdActivityRecorder } from '@/features/ads/AdActivity';
import { useAuth } from '@/features/auth/AuthProvider';
import { useAffordableNotice } from '@/features/cosmetics/affordable';
import { LessonCoachNotice, useLessonCoachNotice } from '@/features/coach/plan/LessonCoachNotice';
import { AffordableNotice } from '@/features/cosmetics/AffordableNotice';
import type { AttemptInput, GradedAttemptInput, LearningSummary } from '@/features/learning/api';
import { SessionPlayer } from '@/features/learning/components/SessionPlayer';
import { SimulationFrame } from '@/features/coach/plan/SimulationFrame';
import { SessionResults } from '@/features/learning/components/SessionResults';
import { WritingPracticeCard } from '@/features/learning/components/WritingPracticeCard';
import {
  learningKeys,
  useCurriculum,
  useLessonContent,
  useLessonPresentation,
  useSeenWordIds,
  useSubmitSession,
} from '@/features/learning/hooks';
import { pickNewWordHints } from '@/features/learning/newWordHints';
import { sessionStats, type PlayerState } from '@/features/learning/player';
import { pickSpeakingExercises } from '@/features/learning/speaking';
import { loadListeningPause } from '@/features/learning/listeningPause';
import { loadSpeakingPause } from '@/features/learning/speakingPause';
import { recordPractice } from '@/features/reminders/practiceLog';
import { track } from '@/lib/analytics';
import { metaFirstLesson } from '@/lib/metaEvents';
import { matchPresentations, toGradedAttempts } from '@/features/learning/presentation';
import { SessionLanguageProvider } from '@/features/learning/SessionLanguageProvider';
import { uuid } from '@/features/learning/random';
import { takeWarmSession, WarmLesson } from '@/features/learning/lessonWarmup';
import { useCelebrationGate } from '@/features/learning/useCelebrationGate';
import { useEnergy } from '@/features/plus/api';
import { grantLessonPolysInstantly } from '@/features/polys/instantLessonPolys';
import { useXp, type XpState } from '@/features/xp/api';
import { useLevelUpGate } from '@/features/xp/useLevelUpGate';
import { XpRewardCard } from '@/features/xp/XpRewardCard';
import { NoEnergyState } from '@/features/plus/components/NoEnergyState';
import { useStrings } from '@/i18n';
import { XP } from '@shared/xp';
import { lessonStrings } from '@/i18n/screens/lesson';

export default function LessonScreenWithLanguage() {
  return (
    <SessionLanguageProvider>
      <LessonScreen />
    </SessionLanguageProvider>
  );
}

function LessonScreen() {
  const t = useStrings(lessonStrings);
  const { id } = useLocalSearchParams<{ id: string }>();
  const content = useLessonContent(id);
  const curriculum = useCurriculum();
  const submit = useSubmitSession();
  const celebration = useCelebrationGate(submit);
  const energy = useEnergy();
  // Se decide al entrar (y se reevalúa mientras esperás): terminar la lección con tu última unidad
  // no te saca a la pantalla de «sin energía». Si no se pudo leer, se juega y el servidor decide.
  const [canPlay, setCanPlay] = useState<boolean | null>(null);
  if (canPlay !== true && (energy.view || energy.isError)) {
    const next = energy.view ? energy.view.canStartLesson : true;
    if (next !== canPlay) setCanPlay(next);
  }
  // Clave de idempotencia: reintentar el guardado nunca duplica la sesión. Si el camino ya precargó
  // esta lección (lessonWarmup.ts), se usa esa sesión: contenido y presentación ya están en caché y la
  // lección abre al instante.
  const qc = useQueryClient();
  const userId = useAuth().session?.user.id;
  const [sessionId] = useState(() => takeWarmSession(qc, id) ?? uuid());
  const [startedAt] = useState(() => new Date());
  // Fase 2: el servidor registra qué se presenta y corrige. Si no responde, se ofrece reintentar.
  const presentation = useLessonPresentation(sessionId, id);
  const [finished, setFinished] = useState<{
    state: PlayerState;
    attempts: AttemptInput[];
    graded?: GradedAttemptInput[];
    endedAt: Date;
    /** Polys acreditados al instante (0: ninguno o todavía no se sabe). */
    polys: number;
  } | null>(null);
  // XP de antes de la lección (para mostrar cuánto ganaste y llenar la barra desde ahí). Se toma
  // mientras se juega, antes de enviar: después el servidor ya la acreditó.
  const xp = useXp();
  const [xpBefore, setXpBefore] = useState<XpState | null | undefined>(undefined);
  if (xpBefore === undefined && xp.data !== undefined && !finished) setXpBefore(xp.data);
  // ¿Es la primera vez que la completás? Se mira al entrar (al guardarla pasa a estar completa).
  // Decide la XP (20 la primera vez, 5 al repetir) y los Polys (10 sólo la primera vez), que se
  // muestran al terminar sin esperar al servidor.
  const [firstTime, setFirstTime] = useState<boolean | undefined>(undefined);
  if (firstTime === undefined && curriculum.data && !finished) {
    const lesson = curriculum.data.units.flatMap((u) => u.lessons).find((l) => l.id === id);
    if (lesson) setFirstTime(lesson.status !== 'completed');
  }

  const predictedGain =
    firstTime === undefined
      ? undefined
      : firstTime
        ? XP.amounts.lesson_first
        : XP.amounts.lesson_repeat;
  // Si subiste de nivel: resultados → «Nivel 10» → «Tu camino» → el mapa, cada una con «Siguiente».
  const exitResults = withPacedAd(celebration.guard(() => router.back()));
  const levelUp = useLevelUpGate({
    before: finished ? xpBefore : undefined,
    predictedGain,
    actions: { exit: exitResults },
  });

  // «¡Ya te alcanza!»: con la lección guardada y nunca junto con subir de nivel o un logro nuevo.
  const affordable = useAffordableNotice(
    Boolean(finished) &&
      submit.isSuccess &&
      !submit.data.achievements_unlocked?.length &&
      !levelUp.expected,
  );

  // Con la lección guardada y los resultados a la vista: cuántos errores tiene para entrenar.
  const coachNotice = useLessonCoachNotice(
    Boolean(finished) && submit.isSuccess && !celebration.screen && !levelUp.screen,
  );

  // Sólo se usa si cubre exactamente los ejercicios cargados y con la misma versión: si el contenido
  // cambió entre la lectura y el registro, se pide reintentar (nada se corrige con otra versión).
  const presented = useMemo(
    () => matchPresentations(presentation.data, content.data),
    [presentation.data, content.data],
  );
  // «Dilo en voz alta»: hasta 2 ejercicios de traducir de la lección se responden hablando.
  const speakingIds = useMemo(
    () => (content.data ? pickSpeakingExercises(content.data.exercises, sessionId) : undefined),
    [content.data, sessionId],
  );
  // «Palabra nueva: tócala para ver qué significa»: sólo en A1, para quien arranca sin saber nada.
  const lessonLevel = curriculum.data?.units.find((u) => u.lessons.some((l) => l.id === id))?.level;
  const isA1 = lessonLevel === 'A1';
  const lessonWordIds = useMemo(
    () =>
      content.data ? [...new Set(content.data.exercises.flatMap((e) => e.wordIds))] : undefined,
    [content.data],
  );
  const seenWords = useSeenWordIds(id, lessonWordIds, isA1);
  const newWordHints = useMemo(
    () =>
      isA1 && content.data
        ? pickNewWordHints(content.data.exercises, seenWords.data ?? null)
        : undefined,
    [isA1, content.data, seenWords.data],
  );
  useEffect(() => {
    void loadSpeakingPause();
    void loadListeningPause();
  }, []);

  // Analítica: lección empezada (la pantalla «sin energía» no cuenta) y terminada.
  useEffect(() => {
    if (canPlay === true) track('lesson_started', { lesson_id: id });
  }, [id, canPlay]);

  const save = useCallback(
    (attempts: AttemptInput[], graded?: GradedAttemptInput[]) =>
      submit.mutate({ sessionId, kind: 'lesson', lessonId: id, startedAt, attempts, graded }),
    [submit, sessionId, id, startedAt],
  );

  const handleFinished = useCallback(
    (state: PlayerState) => {
      const attempts = state.attempts.map((a) => ({
        exerciseId: a.exerciseId,
        answer: a.answer,
        correct: a.correct,
        firstTry: a.firstTry,
        responseMs: a.responseMs,
      }));
      const graded = presented ? toGradedAttempts(state, presented.byExercise) : undefined;
      const stats = sessionStats(state);
      void recordPractice();
      track('lesson_completed', {
        lesson_id: id,
        accuracy: stats.accuracy,
        duration_s: Math.round((Date.now() - startedAt.getTime()) / 1000),
      });
      // Meta Ads: primera lección de la cuenta (el resumen, todavía sin esta, dice 0 terminadas).
      const before = userId
        ? qc.getQueryData<LearningSummary>(learningKeys.summary(userId))
        : undefined;
      if (userId && before && before.lessons_completed === 0) void metaFirstLesson(userId, id);
      const polys = userId && firstTime ? grantLessonPolysInstantly(qc, userId, id) : 0;
      setFinished({ state, attempts, graded, endedAt: new Date(), polys });
      save(attempts, graded);
    },
    [save, presented, id, startedAt, userId, qc, firstTime],
  );

  const confirmExit = () =>
    Alert.alert(t.exitTitle, t.exitMessage, [
      { text: t.stay, style: 'cancel' },
      { text: t.leave, style: 'destructive', onPress: () => router.back() },
    ]);

  if (content.isPending || canPlay === null || presentation.isPending) {
    return <LoadingState label={t.loading} />;
  }
  if (!canPlay && energy.view) return <NoEnergyState view={energy.view} source="lesson" />;
  // Sin presentación registrada (el servidor no respondió o el contenido cambió entre la lectura y el
  // registro) no se juega: la lección sólo se guarda con la corrección del servidor.
  if (content.isError || !content.data || presentation.isError || !presented) {
    return (
      <Screen edges={['top', 'bottom']} scroll={false}>
        <ErrorState
          message={t.loadError}
          onRetry={() => {
            void content.refetch();
            void presentation.refetch();
          }}
        />
      </Screen>
    );
  }

  if (!finished) {
    return (
      <SessionPlayer
        exercises={content.data.exercises}
        words={content.data.words}
        seed={sessionId}
        shownOptions={presented?.shownOptions}
        speakingIds={speakingIds}
        allowCantListen
        newWordHints={newWordHints}
        cheerEvery={5}
        onClose={confirmExit}
        onFinished={handleFinished}
      />
    );
  }

  if (celebration.screen) return celebration.screen;
  if (levelUp.screen) return levelUp.screen;

  // La siguiente lección es la que toca en el mismo nivel que la que terminaste. Se sabe sin esperar
  // al guardado: si la que toca es otra (repetiste una vieja), esa; si era ésta, la que sigue en el
  // camino (al guardarse pasa a ser la que toca).
  const level = lessonLevel;
  const current = level ? curriculum.data?.currentByLevel[level] : undefined;
  const ordered = (curriculum.data?.units ?? [])
    .filter((u) => u.level === level)
    .flatMap((u) => u.lessons);
  const following = ordered[ordered.findIndex((l) => l.id === id) + 1];
  const next = current && current.id !== id ? current : following;
  const hasNext = Boolean(next && next.id !== id);
  // Lo que va a dar la siguiente: se ve en el botón y como tramo claro en la barra de nivel.
  const nextGain =
    hasNext && next
      ? next.status === 'completed'
        ? XP.amounts.lesson_repeat
        : XP.amounts.lesson_first
      : undefined;

  return (
    <>
      {/* «Siguiente lección» también abre al instante. */}
      {hasNext && next ? <WarmLesson lessonId={next.id} /> : null}
      {/* Intersticial cada 2 lecciones (o 3 Ranked / 2 repasos), al salir de los resultados. */}
      <AdActivityRecorder kind="lesson" sessionKey={sessionId} />
      <SimulationFrame>
        <SessionResults
          title={content.data.lesson.title}
          takeaways={content.data.lesson.takeaways}
          stats={sessionStats(finished.state)}
          durationSeconds={Math.round((finished.endedAt.getTime() - startedAt.getTime()) / 1000)}
          words={content.data.words}
          saving={submit.isPending}
          saveError={submit.error}
          saved={submit.isSuccess}
          achievements={submit.data?.achievements_unlocked ?? []}
          onRetrySave={() => save(finished.attempts, finished.graded)}
          extra={<WritingPracticeCard lessonId={id} />}
          reward={
            <XpRewardCard
              before={xpBefore}
              saved={submit.isSuccess}
              nextGain={nextGain}
              predictedGain={predictedGain}
            />
          }
          notice={
            coachNotice ? (
              <LessonCoachNotice errors={coachNotice.errors} onPress={coachNotice.open} />
            ) : affordable ? (
              <AffordableNotice item={affordable} />
            ) : null
          }
          // Son los mismos errores que dice la fila del Coach.
          hideMistakeWords={coachNotice !== null}
          polys={finished.polys}
          primaryXp={xpBefore ? nextGain : undefined}
          primaryLabel={hasNext ? t.nextLesson : t.backToPath}
          onPrimary={withPacedAd(
            celebration.guard(() =>
              hasNext && next
                ? router.replace({ pathname: '/lesson/[id]', params: { id: next.id } })
                : router.dismissTo('/'),
            ),
          )}
          onExit={exitResults}
          levelUp={
            levelUp.expected
              ? { onNext: levelUp.guard('exit'), waiting: levelUp.waiting }
              : undefined
          }
        />
      </SimulationFrame>
    </>
  );
}
