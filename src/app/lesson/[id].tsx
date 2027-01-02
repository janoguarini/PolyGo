import { useQueryClient } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Alert, StyleSheet } from 'react-native';

import { Button, EmptyState, ErrorState, LoadingState, Screen } from '@/design-system';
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
import { lessonPlace } from '@/features/learning/curriculum';
import {
  learningKeys,
  lessonPresentationQuery,
  useCurriculum,
  useLessonContent,
  useLessonPresentation,
  useSeenWordIds,
  useSubmitSession,
} from '@/features/learning/hooks';
import { useDailyLoop } from '@/features/learning/dailyLoop';
import { lessonStars, lessonXp } from '@/features/learning/path';
import { shownUnlocks } from '@/features/profile/families';
import { pickNewWordHints } from '@/features/learning/newWordHints';
import { sessionStats, type Attempt, type PlayerState } from '@/features/learning/player';
import { pickSpeakingExercises } from '@/features/learning/speaking';
import { loadListeningPause } from '@/features/learning/listeningPause';
import { loadSpeakingPause } from '@/features/learning/speakingPause';
import { recordPractice } from '@/features/reminders/practiceLog';
import { track } from '@/lib/analytics';
import { metaFirstLesson } from '@/lib/metaEvents';
import { matchPresentations, toGradedAttempts } from '@/features/learning/presentation';
import { SessionLanguageProvider } from '@/features/learning/SessionLanguageProvider';
import { uuid } from '@/features/learning/random';
import { forgetLesson, keepLesson, lessonInProgress } from '@/features/learning/lessonResume';
import { takeWarmSession, WarmLesson } from '@/features/learning/lessonWarmup';
import { useCelebrationGate } from '@/features/learning/useCelebrationGate';
import {
  resendLessons,
  useHasUnsavedLesson,
  useLastSaveOf,
  useLessonSave,
  useOnline,
} from '@/features/learning/lessonSaves';
import { useEnergy } from '@/features/plus/api';
import { saveDeadline } from '@/features/plus/saveDeadline';
import { energyStrings } from '@/features/plus/strings';
import { grantLessonPolysInstantly } from '@/features/polys/instantLessonPolys';
import { ReviewArea } from '@/features/storeReview/ReviewArea';
import { useStarChests } from '@/features/starChests/api';
import { LessonStarsRow } from '@/features/starChests/LessonStarsRow';
import { lessonStarGain, type LessonStarGain } from '@/features/starChests/lessonStars';
import { StarChestOpener } from '@/features/starChests/StarChestOpener';
import { starChestStrings } from '@/features/starChests/strings';
import { useXp, type XpState } from '@/features/xp/api';
import { useLessonRepeatsToday } from '@/features/xp/repeatsToday';
import { useLevelUpGate } from '@/features/xp/useLevelUpGate';
import { XpRewardCard } from '@/features/xp/XpRewardCard';
import { NoEnergyState } from '@/features/plus/components/NoEnergyState';
import { useLocale, useStrings } from '@/i18n';
import type { StarChest } from '@shared/starChests';
import { lessonStrings } from '@/i18n/screens/lesson';

/** Lo que se espera el guardado de la lección anterior antes de decir que está tardando. */
const SLOW_SAVE_MS = 12_000;

export default function LessonScreenWithLanguage() {
  return (
    <SessionLanguageProvider>
      <LessonScreen />
    </SessionLanguageProvider>
  );
}

function LessonScreen() {
  const t = useStrings(lessonStrings);
  const te = useStrings(energyStrings);
  const ts = useStrings(starChestStrings);
  const locale = useLocale();
  const { id, from } = useLocalSearchParams<{ id: string; from?: string }>();
  const content = useLessonContent(id);
  const curriculum = useCurriculum();
  const daily = useDailyLoop();
  const submit = useSubmitSession();
  const celebration = useCelebrationGate(submit);
  const energy = useEnergy();
  // Se decide hasta que aparece el primer ejercicio: terminar la lección con tu última unidad no te saca a
  // la pantalla de «sin energía». La energía ya viene sin lo que terminaste y falta confirmar (useEnergy).
  // Si no se pudo leer, se juega y el servidor decide.
  const [started, setStarted] = useState(false);
  const enoughEnergy = energy.view ? energy.view.canStartLesson : energy.isError ? true : null;
  const canPlay = started ? true : enoughEnergy;
  // Clave de idempotencia: reintentar el guardado nunca duplica la sesión. Si el camino ya precargó
  // esta lección (lessonWarmup.ts), se usa esa sesión: contenido y presentación ya están en caché y la
  // lección abre al instante.
  const qc = useQueryClient();
  const userId = useAuth().session?.user.id;
  // Si la dejó a medias con la app abierta, sigue donde estaba, con la misma sesión (lessonResume.ts).
  const [resumed] = useState(() => lessonInProgress(userId, id));
  const [opening] = useState(() => {
    const warm = resumed?.sessionId ?? takeWarmSession(qc, id);
    const ready =
      warm !== undefined &&
      qc.getQueryData(lessonPresentationQuery(warm, id).queryKey) !== undefined &&
      qc.getQueryData(learningKeys.lesson(id)) !== undefined;
    return { sessionId: warm ?? uuid(), preloaded: ready, at: Date.now() };
  });
  const { sessionId } = opening;
  // La hora de inicio que se le manda al servidor: cuando aparece el primer ejercicio, no lo que se
  // esperó antes (el guardado de la anterior o que volviera la energía).
  const [startedAt, setStartedAt] = useState(() => new Date());
  // El servidor desbloquea esta lección al guardar la anterior: si todavía se está guardando, se espera
  // eso en vez de mandar un pedido que va a fallar.
  const place = curriculum.data ? lessonPlace(curriculum.data.units, id) : undefined;
  const previousSave = useLastSaveOf(place?.previous?.id);
  const unsaved = useHasUnsavedLesson();
  const held =
    !started && place?.lesson.status === 'locked' && previousSave && previousSave.state !== 'saved'
      ? previousSave
      : null;
  const unknownPlace = !started && !curriculum.data && !curriculum.isError && unsaved;
  const waiting = held !== null || unknownPlace;
  const online = useOnline();
  const [slow, setSlow] = useState(false);
  const [saveTries, setSaveTries] = useState(0);
  useEffect(() => {
    if (!waiting) return;
    const timer = setTimeout(() => setSlow(true), SLOW_SAVE_MS);
    return () => clearTimeout(timer);
  }, [waiting, saveTries]);
  // Fase 2: el servidor registra qué se presenta y corrige. Si no responde, se ofrece reintentar.
  const presentation = useLessonPresentation(sessionId, id, !waiting);
  const [finished, setFinished] = useState<{
    state: PlayerState;
    attempts: AttemptInput[];
    graded?: GradedAttemptInput[];
    endedAt: Date;
    /** Polys acreditados al instante (0: ninguno o todavía no se sabe). */
    polys: number;
    /** Estrellas que sumó; null con los cofres apagados o sin saber cuántas tenía. */
    stars: LessonStarGain | null;
  } | null>(null);
  const saveState = useLessonSave(sessionId);
  const saved = submit.isSuccess || saveState === 'saved';
  /** Tocó «Conseguir energía» en los resultados. */
  const [wantsEnergy, setWantsEnergy] = useState(false);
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
    if (place) setFirstTime(place.lesson.status !== 'completed');
  }

  // Las repetidas que ya sumaron antes de ésta: quedan fijas al terminar (después la cuenta la incluye).
  const repeatsNow = useLessonRepeatsToday();
  const [repeatsBefore, setRepeatsBefore] = useState(repeatsNow);
  if (!finished && repeatsBefore !== repeatsNow) setRepeatsBefore(repeatsNow);

  const predictedGain = firstTime === undefined ? undefined : lessonXp(!firstTime, repeatsBefore);
  // Si subiste de nivel: resultados → «Nivel 10» → «Tu camino» → el mapa, cada una con «Siguiente».
  const exitResults = withPacedAd(celebration.guard(() => router.back()));
  const levelUp = useLevelUpGate({
    before: finished ? xpBefore : undefined,
    predictedGain,
    actions: { exit: exitResults },
  });

  // Cofres de estrellas: si esta lección completó uno, se abre desde acá con la lección ya guardada. Es
  // el del servidor (`ready`); con un nivel nuevo o un problema al guardar, queda esperando en el perfil.
  const chests = useStarChests().data;
  const [chestsOpening, setChestsOpening] = useState<StarChest[] | null>(null);
  const [chestOpened, setChestOpened] = useState(false);
  // Cerró sin abrirlo («Abrir más tarde» o falló la conexión): vuelve el botón que correspondía.
  const [chestLater, setChestLater] = useState(false);
  const completedChest = finished?.stars?.completed ?? null;
  const readyChests = chests?.ready ?? [];
  const chestOffered =
    submit.isSuccess &&
    !levelUp.expected &&
    !chestOpened &&
    !chestLater &&
    readyChests.some((c) => c.stars === completedChest?.stars);

  // «¡Ya te alcanza!»: con la lección guardada y nunca junto con subir de nivel, un logro nuevo o un cofre.
  const affordable = useAffordableNotice(
    Boolean(finished) &&
      submit.isSuccess &&
      !completedChest &&
      shownUnlocks(submit.data.achievements_unlocked).length === 0 &&
      !levelUp.expected,
  );

  // Con la lección guardada y los resultados a la vista: cuántos errores tiene para entrenar.
  const coachNotice = useLessonCoachNotice(
    Boolean(finished) &&
      submit.isSuccess &&
      !completedChest &&
      !celebration.screen &&
      !levelUp.screen,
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
  const isA1 = place?.level === 'A1';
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

  const ready = Boolean(!waiting && canPlay && content.data && presented);
  if (ready && !started) {
    setStarted(true);
    setStartedAt(() => new Date(Date.now() - (resumed?.playedMs ?? 0)));
  }

  // Analítica: lección empezada (la pantalla «sin energía» no cuenta), abierta y terminada. Retomarla no
  // cuenta como otra.
  const counts = canPlay === true && !waiting;
  const counted = useRef(resumed !== undefined);
  useEffect(() => {
    if (!counts || counted.current) return;
    counted.current = true;
    track('lesson_started', { lesson_id: id });
  }, [id, counts]);
  useEffect(() => {
    if (!started || resumed) return;
    track('lesson_opened', {
      from: from === 'next' || from === 'path' ? from : 'other',
      preloaded: opening.preloaded,
      ms: Date.now() - opening.at,
    });
  }, [started, from, opening, resumed]);

  const save = useCallback(
    (attempts: AttemptInput[], graded?: GradedAttemptInput[]) =>
      submit.mutate({ sessionId, kind: 'lesson', lessonId: id, startedAt, attempts, graded }),
    [submit, sessionId, id, startedAt],
  );

  const handleProgress = useCallback(
    (attempts: Attempt[]) => {
      if (!userId) return;
      keepLesson(userId, id, { sessionId, attempts, playedMs: Date.now() - startedAt.getTime() });
    },
    [userId, id, sessionId, startedAt],
  );
  // El contenido cambió mientras estaba a medias: no se puede seguir; al volver a entrar arranca de nuevo.
  const stale = Boolean(resumed && presentation.data && content.data && !presented);
  useEffect(() => {
    if (stale && userId) forgetLesson(userId, id);
  }, [stale, userId, id]);

  const handleFinished = useCallback(
    (state: PlayerState) => {
      if (userId) forgetLesson(userId, id);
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
      // Lo que tenía antes: el total y la mejor de esta lección, tomados antes de mandarla.
      const stars =
        chests && place
          ? lessonStarGain(chests.total, place.lesson.bestAccuracy, stats.accuracy)
          : null;
      setFinished({ state, attempts, graded, endedAt: new Date(), polys, stars });
      save(attempts, graded);
    },
    [save, presented, id, startedAt, userId, qc, firstTime, chests, place],
  );

  const confirmExit = () =>
    Alert.alert(t.exitTitle, t.exitMessage, [
      { text: t.stay, style: 'cancel' },
      { text: t.leave, style: 'destructive', onPress: () => router.back() },
    ]);

  if (!canPlay && energy.view) return <NoEnergyState view={energy.view} source="lesson" />;
  if (held?.state === 'rejected') {
    return (
      <Screen edges={['top', 'bottom']} scroll={false}>
        <EmptyState
          title={t.previousRejected}
          message={t.previousRejectedBody}
          actionLabel={t.backToPath}
          onAction={() => router.dismissTo('/')}
        />
      </Screen>
    );
  }
  const failed = held?.state === 'server' || held?.state === 'network';
  if (held && (failed || !online || slow)) {
    const connection = !online || held.state === 'network' || held.state === 'sending';
    return (
      <Screen
        edges={['top', 'bottom']}
        scroll={false}
        footer={
          <Button label={t.backToPath} variant="ghost" onPress={() => router.dismissTo('/')} />
        }
      >
        <EmptyState
          title={connection ? t.previousNetwork : t.previousServer}
          message={t.previousBody}
          actionLabel={t.retrySave}
          onAction={() => {
            setSlow(false);
            setSaveTries((n) => n + 1);
            if (userId) void resendLessons(qc, userId).catch(() => {});
          }}
        />
      </Screen>
    );
  }
  if (waiting || content.isPending || canPlay === null || presentation.isPending) {
    return <LoadingState label={t.loading} />;
  }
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
        answered={resumed?.attempts}
        onProgress={handleProgress}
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
  const current = place ? curriculum.data?.currentByLevel[place.level] : undefined;
  // Con el curso terminado: la que toca del repaso diario; con las 5 hechas, ninguna.
  const inDaily = daily?.lessons.some((l) => l.id === id) ?? false;
  const following = inDaily ? daily?.current : (place?.following ?? daily?.current);
  const next = current && current.id !== id ? current : following;
  // Sin guardar y sin arreglo, la que sigue queda bloqueada: no se ofrece.
  const lost = !saved && saveState === 'rejected';
  const hasNext = Boolean(next && next.id !== id && !lost);

  const deadline = saveDeadline(startedAt.getTime(), locale);
  const needsEnergy = !saved && saveState === 'no_energy';
  const problem = saved
    ? null
    : needsEnergy
      ? { title: t.energyTitle, message: te.outUnsaved(deadline) }
      : lost
        ? { title: t.rejectedTitle, message: t.rejectedBody }
        : saveState === 'server'
          ? {
              title: t.serverTitle,
              message: t.serverBody(deadline),
              retryLabel: t.retrySave,
            }
          : saveState === 'network' || (saveState === 'sending' && !online)
            ? {
                title: t.networkTitle,
                message: t.networkBody(deadline),
                retryLabel: online ? t.retrySave : undefined,
              }
            : null;
  if (needsEnergy && wantsEnergy && energy.view && !energy.view.plus) {
    return <NoEnergyState view={energy.view} source="lesson" />;
  }
  // Lo que va a dar la siguiente: se ve en el botón y como tramo claro en la barra de nivel.
  const nextGain =
    hasNext && next
      ? lessonXp(next.status === 'completed', repeatsBefore + (firstTime ? 0 : 1))
      : undefined;

  // La reseña: guardada con 3 estrellas y sin nada más por ver (cofre, nivel nuevo).
  const stats = sessionStats(finished.state);
  const reviewMoment =
    saved && !problem && !completedChest && !levelUp.expected && lessonStars(stats.accuracy) === 3
      ? 'lesson_3_stars'
      : null;

  return (
    <ReviewArea moment={reviewMoment} style={styles.results}>
      {/* «Siguiente lección» también abre al instante: la presentación se pide al guardarse ésta. */}
      {hasNext && next ? <WarmLesson lessonId={next.id} confirmed={saved} /> : null}
      {/* Intersticial cada 2 actividades (pacing.ts), al salir de los resultados. */}
      <AdActivityRecorder kind="lesson" sessionKey={sessionId} />
      <SimulationFrame>
        <SessionResults
          title={content.data.lesson.title}
          takeaways={content.data.lesson.takeaways}
          stats={stats}
          durationSeconds={Math.round((finished.endedAt.getTime() - startedAt.getTime()) / 1000)}
          words={content.data.words}
          saving={submit.isPending}
          saveError={null}
          saveProblem={problem}
          saved={saved}
          achievements={shownUnlocks(submit.data?.achievements_unlocked)}
          onRetrySave={() => save(finished.attempts, finished.graded)}
          extra={<WritingPracticeCard lessonId={id} />}
          reward={
            <XpRewardCard
              before={xpBefore}
              saved={saved}
              nextGain={nextGain}
              predictedGain={predictedGain}
            />
          }
          stars={
            finished.stars && !problem ? (
              <LessonStarsRow
                gain={finished.stars}
                offered={chestOffered}
                opened={chestOpened}
                waits={levelUp.expected || chestLater}
              />
            ) : null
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
          polys={needsEnergy || lost ? 0 : finished.polys}
          primaryXp={xpBefore && !needsEnergy && !chestOffered ? nextGain : undefined}
          primaryGold={chestOffered}
          primaryLabel={
            needsEnergy
              ? t.getEnergy
              : chestOffered
                ? ts.open(1)
                : hasNext
                  ? t.nextLesson
                  : t.backToPath
          }
          onPrimary={
            needsEnergy
              ? () => setWantsEnergy(true)
              : chestOffered
                ? // Primero el de esta lección; si había otros sin abrir, siguen después. Es una capa
                  // sobre los resultados: no es salir, así que no pasa por el anuncio.
                  () =>
                    setChestsOpening(
                      [...readyChests].sort(
                        (a, b) =>
                          Number(b.stars === completedChest?.stars) -
                          Number(a.stars === completedChest?.stars),
                      ),
                    )
                : withPacedAd(
                    celebration.guard(() =>
                      hasNext && next
                        ? router.replace({
                            pathname: '/lesson/[id]',
                            params: { id: next.id, from: 'next' },
                          })
                        : router.dismissTo('/'),
                    ),
                  )
          }
          onExit={exitResults}
          levelUp={
            levelUp.expected && !problem
              ? { onNext: levelUp.guard('exit'), waiting: levelUp.waiting }
              : undefined
          }
        />
      </SimulationFrame>
      {chestsOpening ? (
        <StarChestOpener
          chests={chestsOpening}
          place="lesson"
          onOpened={() => setChestOpened(true)}
          onClose={() => {
            setChestsOpening(null);
            setChestLater(true);
          }}
        />
      ) : null}
    </ReviewArea>
  );
}

const styles = StyleSheet.create({ results: { flex: 1 } });
