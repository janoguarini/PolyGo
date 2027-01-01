import * as Haptics from 'expo-haptics';
import { X } from 'lucide-react-native';
import { useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
  type ScrollViewInstance,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { checkAnswer, serializeAnswer, type AnswerVerdict } from '@shared/answers';
import type { Exercise, UserAnswer } from '@shared/exercises';
import { pictureEmojis } from '@shared/wordRush';

import { Button, ProgressBar, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';
import { playCorrectRising, playSound } from '@/lib/sounds';
import { useKeyboardVisible } from '@/lib/useKeyboardVisible';

import type { WordRow } from '../api';
import {
  createPlayer,
  currentExercise,
  playerReducer,
  progress,
  type Attempt,
  type PlayerState,
} from '../player';
import { useSessionLanguage } from '../readings';
import { PAUSE_MINUTES, pauseListening, useListeningPaused } from '../listeningPause';
import { pauseSpeaking, useSpeakingPaused } from '../speakingPause';
import { speechRecognitionAvailable } from '../speechRecognition';
import { stopSpeaking } from '../speech';
import { playerStrings } from '../strings';
import { AnswerInput } from './AnswerInput';
import { FitContext, useFitLevel } from './fit';
import { createFooterSlot, PinnedFooter, PinnedFooterContext } from './pinnedFooter';
import { DragScrollView } from './WordOrderBoard';
import { AnswerRecap } from './AnswerRecap';
import { ExercisePrompt } from './ExercisePrompt';
import { StreakGlow } from './StreakGlow';
import { FOX_CHEER_SOUND_DELAY_MS, FoxCheer, useFoxCheerPlayer } from './FoxCheer';
import { FeedbackPanel } from './FeedbackPanel';
import type { BlankFill } from './BlankSentence';
import { firstRunOf, LessonStreak, trailingCorrect } from './LessonStreak';
import { SpeakAnswer } from './SpeakAnswer';

/** Reloj de pared para medir tiempos de respuesta (sólo en efectos y manejadores de eventos). */
const nowMs = () => Date.now();

/** Corrección del servidor de una respuesta (repasos del servidor, fase 4). */
export interface RemoteGrade {
  verdict: AnswerVerdict;
  /** La respuesta registrada (si el servidor ya tenía una, es esa y no la recién enviada). */
  response: UserAnswer;
  responseMs: number;
  explanation: string | null;
}

export type RemoteGrader = (
  exercise: Exercise,
  answer: UserAnswer,
  /** attemptNo: 1 = primer intento (la respuesta que vale); 2+ = repetición de un error (P4). */
  context: { responseMs: number; assists?: Record<string, number | boolean>; attemptNo: number },
) => Promise<RemoteGrade>;

/**
 * Corrección instantánea de los repasos (docs/LEARNING_INSTANT_REVIEW.md): el feedback sale en el momento
 * de la clave del ítem y la respuesta se registra en segundo plano; la corrección del servidor prevalece
 * (acción `reconcile`). Un ítem sin clave se corrige como antes, esperando al servidor (`grade`).
 */
export interface InstantGrader {
  /** Veredicto con la clave del ítem; null = sin clave (se espera al servidor). */
  grade: (
    exercise: Exercise,
    answer: UserAnswer,
  ) => { verdict: AnswerVerdict; explanation: string | null } | null;
  /** Registra el intento en segundo plano; resuelve con la corrección del servidor (la que vale). */
  record: (
    exercise: Exercise,
    answer: UserAnswer,
    context: {
      responseMs: number;
      assists?: Record<string, number | boolean>;
      attemptNo: number;
      verdict: AnswerVerdict;
    },
  ) => Promise<RemoteGrade>;
}

/** Lo que se acaba de responder. */
export interface StageAnswer {
  exercise: Exercise;
  verdict: AnswerVerdict;
  answer: string | null;
  firstTry: boolean;
  attempts: readonly Attempt[];
}

/**
 * La sesión del Coach. Sin esto, el reproductor es el de siempre (lecciones, repasos y errores de Ranked): lo
 * que cambia es racha de seguidas con sonido que sube y un festejo por sesión.
 */
export interface PlayerStage {
  /** Al lado de la barra: cuántos errores le quedan. */
  counter: (attempts: readonly Attempt[]) => ReactNode;
  /** Una pantalla corta antes de un ejercicio. Llama a `onDone` una vez. */
  intro?: (exerciseId: string, onDone: () => void) => ReactNode;
  /** El centro del feedback: puede envolver o reemplazar el resumen de siempre. */
  recap: (a: StageAnswer, recap: ReactNode) => ReactNode;
  praise: (a: StageAnswer) => string | undefined;
  /** Debajo del título, en lugar de la explicación del ejercicio. null = nada. */
  note: (a: StageAnswer) => ReactNode;
  cheerTitle: string;
  /** Con lector de pantalla o «reducir movimiento» no hay festejo a pantalla completa. */
  calm: boolean;
}

/** Cuántas seguidas festeja el Coach, una vez por sesión, y desde cuántas brilla. */
const STAGE_CHEER_AT = 5;
const STAGE_GLOW_FROM = 3;

interface Props {
  exercises: Exercise[];
  words: Record<string, WordRow>;
  seed: string;
  /** Opciones registradas por el servidor, por ejercicio (ruta corregida en el servidor). */
  shownOptions?: Record<string, readonly string[] | null>;
  onClose: () => void;
  onFinished: (state: PlayerState) => void;
  /** Después de cada respuesta: lo contestado hasta ahora (para retomar con `answered`). */
  onProgress?: (attempts: Attempt[]) => void;
  /**
   * Si llega, el veredicto de cada respuesta lo da el servidor (no se corrige en el dispositivo) y el
   * feedback muestra su corrección. Sin conexión, la respuesta queda pendiente con «Reintentar».
   */
  grade?: RemoteGrader;
  /** Corrección instantánea con registro en segundo plano (repasos con clave de corrección). */
  instant?: InstantGrader;
  /** Repeticiones por ejercicio fallado (por defecto MAX_RETRIES; 0 = una respuesta por ítem). */
  maxRetries?: number;
  /** Respuestas ya corregidas (retomar una sesión). */
  answered?: Attempt[];
  /**
   * Ejercicios de traducir que se responden hablando («Dilo en voz alta»). Lo pasan las lecciones
   * y los repasos; nunca la nivelación ni Ranked.
   */
  speakingIds?: ReadonlySet<string>;
  /**
   * «Ahora no puedo escuchar» (lecciones y repasos; nunca la nivelación): durante 15 minutos lo que
   * había que escuchar se muestra escrito.
   */
  allowCantListen?: boolean;
  /**
   * Etiqueta opcional por ejercicio, arriba del enunciado (el Coach marca «Tu error · fallaste 3
   * veces» o «Control»): que se note que la sesión está hecha con TUS errores.
   */
  badges?: Record<string, { label: string; color: string }>;
  /**
   * Ejercicios con «Palabra nueva» (lecciones A1, newWordHints.ts): la palabra se puede tocar para ver
   * qué significa. Tocarla queda registrado como ayuda (`hints_revealed`).
   */
  newWordHints?: ReadonlySet<string>;
  /** Festejo del zorro (con «¡wujuu!») cada N respuestas correctas. Sólo lecciones. */
  cheerEvery?: number;
  /** Título del acierto en la repetición de un error (el Coach: «Ahora sí»). */
  retryPraise?: string;
  stage?: PlayerStage;
}

export function SessionPlayer({
  exercises,
  words,
  seed,
  shownOptions,
  onClose,
  onFinished,
  onProgress,
  grade,
  instant,
  maxRetries,
  answered,
  speakingIds,
  allowCantListen = false,
  badges,
  newWordHints,
  cheerEvery,
  retryPraise,
  stage,
}: Props) {
  const styles = useStyles();
  // Con el teclado abierto (respuestas escritas) los espacios se achican: «Comprobar» queda a la
  // vista encima del teclado, sin tener que cerrarlo.
  const keyboardOpen = useKeyboardVisible();
  const t = useStrings(playerStrings);
  const [state, dispatch] = useReducer(playerReducer, exercises, (list) =>
    createPlayer(list, { maxRetries, answered }),
  );
  // Corrección remota en curso o fallida (se reintenta con la misma respuesta).
  const [pending, setPending] = useState<{
    answer: UserAnswer;
    responseMs: number;
    failed: boolean;
  } | null>(null);
  // Respuesta correcta y explicación que dio el servidor, por ejercicio.
  const [revealed, setRevealed] = useState<Record<string, { explanation: string | null }>>({});
  const [footerSlot] = useState(createFooterSlot);
  const { width, height, fontScale } = useWindowDimensions();
  const scroll = useRef<ScrollViewInstance>(null);
  const shownAt = useRef(0);
  const exercise = currentExercise(state);
  const finishedReported = useRef(false);
  // Cuánto se achica lo de arriba para que entre: se decide en cada intento, antes de pintar.
  const tried = state.attempts.filter((a) => a.exerciseId === exercise?.id).length;
  const attempt = `${exercise?.id}#${tried - (state.phase === 'feedback' ? 1 : 0)}`;
  const { fit, viewport, content, measure } = useFitLevel(
    [attempt, keyboardOpen, width, height, fontScale].join(),
    pending === null,
  );
  useEffect(() => {
    // Cada ejercicio empieza arriba; la corrección, si no entra todo, muestra el resumen.
    if (state.phase === 'feedback') scroll.current?.scrollToEnd({ animated: false });
    else scroll.current?.scrollTo({ y: 0, animated: false });
  }, [attempt, state.phase]);
  // Con el teclado abierto, si no entra todo, lo que se ve es el campo (y la barra de caracteres), que van
  // al final: se corrige al abrirse el teclado y al crecer el texto.
  const showField = () => {
    if (keyboardOpen) scroll.current?.scrollToEnd({ animated: false });
  };
  // Corrección remota en curso (bloqueo síncrono contra el doble toque) y el intento en pantalla.
  const grading = useRef(false);
  const attemptKey = useRef<string | null>(null);
  // Intentos ya corregidos en el dispositivo (bloqueo síncrono contra el doble toque).
  const answeredLocally = useRef(new Set<string>());
  const { language, readings, jaWords, showReadings, setShowReadings } = useSessionLanguage();
  // Chino (pinyin) o japonés (romaji): lecturas encima del texto, que se pueden ocultar.
  const hasReadings = Boolean(readings || jaWords);
  // Emojis inequívocos de las palabras de la sesión (mismo criterio que las imágenes de Ranked).
  const pictures = useMemo(
    () =>
      pictureEmojis(
        Object.values(words).map((w) => ({
          id: w.id,
          text: w.text,
          translationEs: w.translation_es,
          emoji: w.emoji,
        })),
      ),
    [words],
  );
  // Hablar: pausado por «Ahora no puedo hablar», o pasado al teclado en un ejercicio.
  const speakingPaused = useSpeakingPaused();
  // Escuchar: pausado por «Ahora no puedo escuchar» (sólo donde se ofrece).
  const listeningPaused = useListeningPaused() && allowCantListen;
  const [keyboardFor, setKeyboardFor] = useState<ReadonlySet<string>>(() => new Set());
  // Ejercicios en los que se tocó la palabra nueva para ver su significado.
  const [hintsRevealed, setHintsRevealed] = useState<ReadonlySet<string>>(() => new Set());
  // «Completar»: la opción tocada (por intento), para mostrarla dentro del hueco de la frase.
  const [picked, setPicked] = useState<{ key: string; value: string } | null>(null);

  useEffect(() => {
    if (state.phase === 'answering') shownAt.current = nowMs();
  }, [state.phase, state.queue]);

  // Intento que espera respuesta (ejercicio + número de intento); null en el feedback o al terminar.
  useEffect(() => {
    const id = state.phase === 'answering' ? state.queue[0] : undefined;
    attemptKey.current = id
      ? `${id}#${state.attempts.filter((a) => a.exerciseId === id).length + 1}`
      : null;
  }, [state.phase, state.queue, state.attempts]);

  // Antes que onFinished: lo último que se avisa es que terminó.
  useEffect(() => {
    if (state.attempts.length > 0) onProgress?.(state.attempts);
  }, [state.attempts, onProgress]);

  useEffect(() => {
    if (state.phase === 'finished' && !finishedReported.current) {
      finishedReported.current = true;
      stopSpeaking();
      // El festejo sonoro va en la pantalla de resultados (SessionResults), con las estrellas.
      onFinished(state);
    }
  }, [state, onFinished]);

  useEffect(() => stopSpeaking, []);

  // «Ahora no puedo escuchar»: durante la pausa los ejercicios de escuchar se saltean (mostrarlos con el
  // texto dejaba la respuesta a la vista). Sólo si la sesión tiene otros ejercicios: una sesión sin
  // ninguna respuesta no se puede guardar.
  const canSkipListening = useMemo(() => exercises.some((e) => !needsListening(e)), [exercises]);
  const skipNow =
    listeningPaused &&
    canSkipListening &&
    state.phase === 'answering' &&
    pending === null &&
    exercise !== null &&
    needsListening(exercise);
  useEffect(() => {
    if (!skipNow) return;
    stopSpeaking();
    dispatch({ type: 'skip' });
  }, [skipNow, state.queue]);

  // Festejo del zorro cada `cheerEvery` correctas: en el feedback de la que llega al múltiplo, hasta
  // que se va solo (o se toca). Las respuestas retomadas de una sesión anterior no festejan.
  const correctCount = state.attempts.filter((a) => a.correct).length;
  const [initialCorrect] = useState(correctCount);
  const [cheerDone, setCheerDone] = useState(0);
  // El video se carga al entrar en la lección: cuando llega el festejo arranca al instante.
  const cheerPlayer = useFoxCheerPlayer(Boolean(cheerEvery) || (Boolean(stage) && !stage?.calm));
  const inARow = trailingCorrect(state.attempts);
  const stageCheer =
    stage &&
    !stage.calm &&
    state.phase === 'feedback' &&
    !cheerDone &&
    firstRunOf(STAGE_CHEER_AT, state.attempts);
  const cheer = stageCheer
    ? STAGE_CHEER_AT
    : cheerEvery &&
        state.phase === 'feedback' &&
        state.lastVerdict?.correct &&
        correctCount > initialCorrect &&
        correctCount % cheerEvery === 0 &&
        cheerDone !== correctCount
      ? correctCount
      : null;
  useEffect(() => {
    if (cheer === null) return;
    // Cuando el zorro salta en el video (y después del «correcto»: que no se pisen).
    const sound = setTimeout(() => {
      playSound('cheer');
      if (Platform.OS !== 'web') void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    }, FOX_CHEER_SOUND_DELAY_MS);
    return () => clearTimeout(sound);
  }, [cheer]);

  // La pantalla corta de antes (la revancha), una vez y sólo en el primer intento.
  const [introsSeen, setIntrosSeen] = useState<ReadonlySet<string>>(() => new Set());
  useEffect(() => {
    // El tiempo de respuesta empieza cuando se ve el ejercicio.
    if (introsSeen.size > 0) shownAt.current = nowMs();
  }, [introsSeen]);

  if (!exercise || state.phase === 'finished' || skipNow) return null;

  if (
    stage?.intro &&
    state.phase === 'answering' &&
    !introsSeen.has(exercise.id) &&
    !state.attempts.some((a) => a.exerciseId === exercise.id)
  ) {
    const intro = stage.intro(exercise.id, () => {
      setIntrosSeen((seen) => new Set(seen).add(exercise.id));
    });
    if (intro) return intro;
  }

  // ¿Este ejercicio se resuelve escuchando? («Escucha y elige» o un audio de comprensión.)
  const needsAudio = needsListening(exercise);
  const noAudio = listeningPaused && needsAudio;
  // «Palabra nueva»: sólo en el primer intento (en la repetición de un error ya vio la respuesta).
  const triesSoFar = state.attempts.filter((a) => a.exerciseId === exercise.id).length;
  const newWord =
    Boolean(newWordHints?.has(exercise.id)) && triesSoFar <= (state.phase === 'feedback' ? 1 : 0);
  const hintRevealed = newWord && hintsRevealed.has(exercise.id);
  const assistsNow: Record<string, number | boolean> | undefined =
    hasReadings || noAudio || hintRevealed
      ? {
          ...(hasReadings ? { reading_visible: showReadings } : {}),
          ...(noAudio ? { cant_listen: true } : {}),
          ...(hintRevealed ? { hints_revealed: 1 } : {}),
        }
      : undefined;

  const applyVerdict = (
    verdict: AnswerVerdict,
    answer: UserAnswer,
    responseMs: number,
    assists?: Record<string, number | boolean>,
  ) => {
    if (stage && verdict.correct) playCorrectRising(inARow + 1);
    else playSound(verdict.correct ? 'correct' : 'incorrect');
    if (Platform.OS !== 'web') {
      void Haptics.notificationAsync(
        verdict.correct
          ? Haptics.NotificationFeedbackType.Success
          : Haptics.NotificationFeedbackType.Error,
      );
    }
    dispatch({
      type: 'answer',
      verdict,
      answer: serializeAnswer(answer),
      responseMs,
      response: answer,
      // Chino: si el pinyin estaba visible al responder (ayuda reading_visible, arquitectura §7.1).
      ...(assists ? { assists } : {}),
    });
  };

  const gradeRemotely = async (answer: UserAnswer, responseMs: number, assists = assistsNow) => {
    // Doble toque (Comprobar o Reintentar antes de que React deshabilite el botón): una sola corrección
    // en curso. El bloqueo es síncrono; el estado `pending` llega recién en el próximo render.
    if (!grade || grading.current) return;
    grading.current = true;
    const attemptNo = state.attempts.filter((a) => a.exerciseId === exercise.id).length + 1;
    const key = `${exercise.id}#${attemptNo}`;
    setPending({ answer, responseMs, failed: false });
    try {
      const result = await grade(exercise, answer, { responseMs, assists, attemptNo });
      grading.current = false;
      setPending(null);
      // Una corrección que ya no corresponde al ejercicio en pantalla no se aplica a otro.
      if (attemptKey.current !== key) return;
      setRevealed((r) => ({ ...r, [exercise.id]: { explanation: result.explanation } }));
      applyVerdict(result.verdict, result.response, result.responseMs, assists);
    } catch {
      grading.current = false;
      setPending(attemptKey.current === key ? { answer, responseMs, failed: true } : null);
    }
  };

  const gradeInstantly = (
    answer: UserAnswer,
    responseMs: number,
    assists = assistsNow,
  ): boolean => {
    const local = instant?.grade(exercise, answer);
    if (!instant || !local) return false;
    const attemptNo = state.attempts.filter((a) => a.exerciseId === exercise.id).length + 1;
    const key = `${exercise.id}#${attemptNo}`;
    if (answeredLocally.current.has(key)) return true;
    answeredLocally.current.add(key);
    const exerciseId = exercise.id;
    setRevealed((r) => ({ ...r, [exerciseId]: { explanation: local.explanation } }));
    applyVerdict(local.verdict, answer, responseMs, assists);
    instant
      .record(exercise, answer, {
        responseMs,
        assists,
        attemptNo,
        verdict: local.verdict,
      })
      .then((result) => {
        dispatch({
          type: 'reconcile',
          exerciseId,
          attemptNo,
          verdict: result.verdict,
          response: result.response,
          answer: serializeAnswer(result.response),
        });
        if (result.explanation !== local.explanation) {
          setRevealed((r) => ({ ...r, [exerciseId]: { explanation: result.explanation } }));
        }
      })
      // Rechazo definitivo o sesión terminada: queda el veredicto de la app; el envío final corrige
      // la evidencia en el servidor (y una sesión terminada la vuelve a pedir la pantalla).
      .catch(() => {});
    return true;
  };

  const handleSubmit = (answer: UserAnswer, extra?: Record<string, number | boolean>) => {
    const responseMs = nowMs() - shownAt.current;
    const assists = extra ? { ...assistsNow, ...extra } : assistsNow;
    if (gradeInstantly(answer, responseMs, assists)) return;
    if (grade) {
      void gradeRemotely(answer, responseMs, assists);
      return;
    }
    applyVerdict(checkAnswer(exercise, answer), answer, responseMs, assists);
  };

  // «Dilo en voz alta»: un ejercicio de traducir elegido para hablar, si el teléfono puede.
  const speaking =
    exercise.type === 'translate_write' &&
    Boolean(speakingIds?.has(exercise.id)) &&
    !speakingPaused &&
    !keyboardFor.has(exercise.id) &&
    speechRecognitionAvailable();

  // En la corrección remota, la explicación llega con el veredicto.
  const shown: Exercise = revealed[exercise.id]
    ? { ...exercise, explanation: revealed[exercise.id]!.explanation }
    : exercise;

  const attemptNumber = state.attempts.filter((a) => a.exerciseId === exercise.id).length;
  const isRetry = attemptNumber > 0 && state.phase === 'answering';
  const word = exercise.wordIds.map((id) => words[id]).find(Boolean) ?? null;
  const picture = translationPicture(exercise, words, pictures);
  const emojis = sentenceEmojis(exercise, pictures);
  const badge = badges?.[exercise.id];
  const pickKey = `${exercise.id}-${attemptNumber}`;
  const blankFill: BlankFill | null =
    exercise.type !== 'fill_blank'
      ? null
      : state.phase === 'feedback' && state.lastVerdict && state.lastAnswer !== null
        ? { value: state.lastAnswer, status: state.lastVerdict.correct ? 'correct' : 'wrong' }
        : picked?.key === pickKey
          ? { value: picked.value, status: 'picked' }
          : null;

  // Chino: mostrar u ocultar el pinyin encima de los caracteres. Va en la línea de la etiqueta del
  // ejercicio (no en una fila propia): así no empuja todo hacia abajo y «Comprobar» entra sin scroll.
  const pinyinToggle = hasReadings ? (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={jaWords ? t.showRomaji : t.showPinyin}
      accessibilityState={{ checked: showReadings }}
      onPress={() => setShowReadings(!showReadings)}
      hitSlop={8}
      style={[styles.pinyin, showReadings && styles.pinyinOn]}
    >
      <Text variant="caption" color={showReadings ? 'textStrong' : 'textMuted'}>
        {jaWords ? t.romaji : t.pinyin}
      </Text>
    </Pressable>
  ) : null;

  const stageAnswer: StageAnswer | null =
    stage && state.phase === 'feedback' && state.lastVerdict
      ? {
          exercise: shown,
          verdict: state.lastVerdict,
          answer: state.lastAnswer,
          firstTry: attemptNumber === 1,
          attempts: state.attempts,
        }
      : null;
  const recap =
    state.phase === 'feedback' && state.lastVerdict ? (
      <AnswerRecap
        exercise={shown}
        verdict={state.lastVerdict}
        answer={state.lastAnswer}
        meaning={listenMeaning(exercise, words, state.lastVerdict.expected)}
      />
    ) : null;
  const panel =
    state.phase === 'feedback' && state.lastVerdict ? (
      <FeedbackPanel
        exercise={shown}
        verdict={state.lastVerdict}
        word={word}
        answer={state.lastAnswer}
        onContinue={() => dispatch({ type: 'continue' })}
        praise={
          (stageAnswer && stage?.praise(stageAnswer)) ||
          (attemptNumber > 1 ? retryPraise : undefined)
        }
        note={stageAnswer ? stage!.note(stageAnswer) : undefined}
      />
    ) : null;

  return (
    <FitContext value={fit}>
      <SafeAreaView style={styles.fill} edges={['top', 'bottom']}>
        <KeyboardAvoidingView style={styles.flex} behavior="padding">
          <View style={styles.top}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t.exit}
              onPress={onClose}
              hitSlop={12}
              style={styles.close}
            >
              <X color={colors.textMuted} size={26} />
            </Pressable>
            <View style={styles.flex}>
              <ProgressBar value={progress(state)} height={10} accessibilityLabel={t.progress} />
            </View>
            {/* Racha dentro de la lección («🔥 3 seguidas»): va con el festejo del zorro. */}
            {stage ? (
              stage.counter(state.attempts)
            ) : cheerEvery ? (
              <LessonStreak count={inARow} />
            ) : null}
          </View>

          <View
            ref={viewport}
            style={styles.flex}
            onLayout={() => {
              measure();
              showField();
            }}
          >
            <DragScrollView
              ref={scroll}
              onContentSizeChange={showField}
              contentContainerStyle={styles.grow}
              keyboardShouldPersistTaps="handled"
              alwaysBounceVertical={false}
            >
              <View
                ref={content}
                style={[
                  styles.content,
                  fit > 0 && styles.contentCompact,
                  fit === 2 && styles.contentMinimal,
                  keyboardOpen && styles.contentKeyboard,
                ]}
              >
                {badge ? (
                  <View style={stage ? styles.badgeRow : undefined}>
                    <View style={[styles.badge, { borderColor: badge.color }]}>
                      <View style={[styles.badgeDot, { backgroundColor: badge.color }]} />
                      <Text variant="caption" color="textStrong" style={styles.badgeText}>
                        {badge.label}
                      </Text>
                    </View>
                    {stage ? <LessonStreak count={inARow} /> : null}
                  </View>
                ) : null}
                {isRetry ? (
                  <View style={styles.meta}>
                    <Text variant="overline" color="streak">
                      {t.mistakeReview}
                    </Text>
                  </View>
                ) : null}
                <ExercisePrompt
                  tagAccessory={pinyinToggle}
                  exercise={shown}
                  answered={state.phase === 'feedback'}
                  spoken={speaking}
                  noAudio={listeningPaused}
                  picture={picture}
                  emojis={emojis}
                  blankFill={blankFill}
                  newWord={
                    newWord
                      ? {
                          meaning: exercise.answer,
                          revealed: hintRevealed,
                          onReveal: () =>
                            setHintsRevealed((prev) => new Set(prev).add(exercise.id)),
                        }
                      : undefined
                  }
                />
                {allowCantListen &&
                needsAudio &&
                !listeningPaused &&
                state.phase === 'answering' ? (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityHint={t.cantListenHint(PAUSE_MINUTES)}
                    onPress={() => {
                      stopSpeaking();
                      pauseListening();
                    }}
                    hitSlop={8}
                    style={styles.cantListen}
                  >
                    <Text variant="bodyStrong" color="textMuted" align="center">
                      {t.cantListen}
                    </Text>
                  </Pressable>
                ) : null}
                {state.phase === 'feedback' && state.lastVerdict ? (
                  <View style={styles.recap}>
                    {stageAnswer ? stage!.recap(stageAnswer, recap) : recap}
                  </View>
                ) : (
                  <PinnedFooterContext value={footerSlot}>
                    {/* La key reinicia la selección (o la grabación) en cada intento. */}
                    {speaking ? (
                      <SpeakAnswer
                        key={`${exercise.id}-${attemptNumber}-speak`}
                        exercise={exercise}
                        locale={language.speechLocale}
                        disabled={state.phase !== 'answering' || pending !== null}
                        onSubmit={handleSubmit}
                        onUseKeyboard={() => setKeyboardFor((s) => new Set(s).add(exercise.id))}
                        onCantSpeak={() => pauseSpeaking()}
                      />
                    ) : (
                      <AnswerInput
                        key={`${exercise.id}-${attemptNumber}`}
                        exercise={exercise}
                        seed={seed}
                        shownOptions={shownOptions?.[exercise.id]}
                        disabled={state.phase !== 'answering' || pending !== null}
                        onSubmit={handleSubmit}
                        onSelect={
                          exercise.type === 'fill_blank'
                            ? (value) => setPicked(value === null ? null : { key: pickKey, value })
                            : undefined
                        }
                      />
                    )}
                    {pending && !pending.failed ? (
                      <Text color="textMuted" align="center" accessibilityLiveRegion="polite">
                        {t.checking}
                      </Text>
                    ) : null}
                  </PinnedFooterContext>
                )}
              </View>
            </DragScrollView>
          </View>
          {/* Fijo abajo: «Comprobar» y «Continuar» se ven siempre, en el mismo lugar (también con letra grande). */}
          {pending?.failed ? (
            <View style={styles.pinned} accessibilityLiveRegion="polite">
              <Text color="danger" align="center">
                {t.checkFailed}
              </Text>
              <Button
                label={t.retry}
                variant="secondary"
                onPress={() => void gradeRemotely(pending.answer, pending.responseMs)}
              />
            </View>
          ) : null}
          <PinnedFooter
            slot={footerSlot}
            onLaidOut={measure}
            wrap={(node) => (
              <View testID="pinned-footer" style={styles.pinned}>
                {node}
              </View>
            )}
          />
          {panel ? <View style={styles.pinned}>{panel}</View> : null}
        </KeyboardAvoidingView>
        {stage ? <StreakGlow on={inARow >= STAGE_GLOW_FROM} color={badge?.color} /> : null}
        {/* Montado toda la lección (invisible): el zorro aparece al instante y siempre se ve. */}
        {cheerEvery || (stage && !stage.calm) ? (
          <FoxCheer
            count={cheer}
            player={cheerPlayer}
            title={stage?.cheerTitle}
            onDone={() => setCheerDone(correctCount)}
          />
        ) : null}
      </SafeAreaView>
    </FitContext>
  );
}

/**
 * «Escucha y elige»: el significado de lo que se oyó, para mostrarlo junto a la respuesta correcta
 * (la respuesta es la palabra misma, así que el panel de feedback no la repite y se perdía la traducción).
 */
/** ¿Se resuelve escuchando? («Escucha y elige» o un audio de comprensión.) */
function needsListening(exercise: Exercise): boolean {
  return (
    exercise.payload.type === 'listen_choice' ||
    (exercise.payload.type === 'context_choice' && exercise.payload.stimulus.kind === 'listening')
  );
}

function listenMeaning(
  exercise: Exercise,
  words: Record<string, WordRow>,
  expected: string,
): string | null {
  if (exercise.payload.type !== 'listen_choice') return null;
  const target = expected.trim().toLowerCase();
  const match = exercise.wordIds
    .map((id) => words[id])
    .find((w) => w && w.text.trim().toLowerCase() === target);
  return match?.translation_es?.trim() || null;
}

/** Emoji de la palabra de «Elige la traducción», si la palabra del ejercicio lo tiene inequívoco. */
function translationPicture(
  exercise: Exercise,
  words: Record<string, WordRow>,
  pictures: ReadonlyMap<string, string>,
): string | null {
  const p = exercise.payload;
  if (p.type !== 'translation_choice') return null;
  const target = p.word.trim().toLowerCase();
  const id = exercise.wordIds.find((w) => words[w]?.text.trim().toLowerCase() === target);
  return (id && pictures.get(id)) ?? null;
}

/**
 * Emojis de las palabras de una frase (completar, ordenar, diálogo) para adornar el globo del zorro.
 * La traducción ya está a la vista, así que no regalan nada.
 */
function sentenceEmojis(exercise: Exercise, pictures: ReadonlyMap<string, string>): string[] {
  const t = exercise.payload.type;
  if (t !== 'fill_blank' && t !== 'order_words' && t !== 'short_answer') return [];
  return [
    ...new Set(exercise.wordIds.map((id) => pictures.get(id)).filter((e): e is string => !!e)),
  ];
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    fill: { flex: 1, backgroundColor: colors.background },
    top: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingHorizontal: spacing.xl,
      paddingVertical: spacing.md,
    },
    close: { width: 32, height: 44, justifyContent: 'center' },
    meta: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    badgeRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: spacing.sm },
    pinned: {
      paddingHorizontal: spacing.xl,
      paddingTop: spacing.sm,
      paddingBottom: spacing.sm,
      gap: spacing.sm,
    },
    badge: {
      flexShrink: 1,
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
      gap: 6,
      paddingHorizontal: spacing.sm + 2,
      paddingVertical: 4,
      borderRadius: radii.pill,
      borderWidth: 1.5,
      backgroundColor: 'rgba(0,0,0,0.2)',
    },
    badgeDot: { width: 8, height: 8, borderRadius: 4 },
    badgeText: { fontWeight: '800', flexShrink: 1 },
    pinyin: {
      paddingHorizontal: spacing.md,
      height: 32,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radii.md,
      borderWidth: 1,
      borderColor: colors.border,
    },
    pinyinOn: { borderColor: colors.primaryBright, backgroundColor: colors.surfaceHighlight },
    cantListen: { alignSelf: 'center', paddingVertical: spacing.xs },
    flex: { flex: 1 },
    content: { padding: spacing.xl, paddingTop: spacing.lg, gap: spacing.xl, flexGrow: 1 },
    contentCompact: { paddingTop: spacing.sm, paddingBottom: spacing.sm, gap: spacing.md },
    contentMinimal: { paddingTop: spacing.xs, paddingBottom: spacing.xs, gap: spacing.sm },
    contentKeyboard: { paddingTop: spacing.sm, paddingBottom: spacing.sm, gap: spacing.lg },
    grow: { flexGrow: 1 },
    // Ocupa el hueco entre el enunciado y el panel, con el resumen centrado.
    recap: { flexGrow: 1, justifyContent: 'center' },
  }),
);
