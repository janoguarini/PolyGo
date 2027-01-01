import * as Haptics from 'expo-haptics';
import { useEffect, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import type { Exercise } from '@shared/exercises';

import { MIN_TOUCH, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';

import { chinesePrompt } from '../neutralPrompt';
import { TargetText, useSessionLanguage } from '../readings';
import { splitReply } from '../reply';
import { markNewWordTipDone, useShowNewWordTip } from '../newWordTip';
import { speak, spokenText } from '../speech';
import { formatDialogue } from '@shared/dialogue';

import { playerStrings, promptStrings, speakAnswerStrings } from '../strings';
import { BlankSentence, type BlankFill } from './BlankSentence';
import { ContextStimulus } from './ContextStimulus';
import { ExerciseTag } from './ExerciseTag';
import { useFit } from './fit';
import { FoxBubble } from './FoxBubble';
import { SpeakButton } from './SpeakButton';

/**
 * Parte superior del ejercicio: enunciado y estímulo según el tipo. `answered`: ya se respondió
 * (feedback); en comprensión auditiva habilita la transcripción.
 */
export function ExercisePrompt({
  exercise,
  answered = false,
  spoken = false,
  noAudio = false,
  newWord,
  picture,
  emojis,
  blankFill,
  tagAccessory,
}: {
  exercise: Exercise;
  answered?: boolean;
  /** Se responde hablando: el título pasa a «Dilo en <idioma>». */
  spoken?: boolean;
  /** «Ahora no puedo escuchar»: nada suena solo y lo que había que escuchar se muestra escrito. */
  noAudio?: boolean;
  /**
   * «Palabra nueva» (lecciones A1): la palabra se toca para ver qué significa. `meaning`: la
   * traducción; `revealed`: ya se tocó.
   */
  newWord?: { meaning: string; revealed: boolean; onReveal: () => void };
  /**
   * Emoji de la palabra de «Elige la traducción» (sólo si es inequívoco: pictureEmojis de
   * shared/wordRush.ts). Va arriba de la palabra; sin emoji se ve como siempre.
   */
  picture?: string | null;
  /** Emojis de las palabras de la frase (completar, ordenar, diálogo): adornan el globo del zorro. */
  emojis?: readonly string[];
  /** «Completar»: lo que va dentro del hueco (la opción elegida o, ya corregida, la respuesta). */
  blankFill?: BlankFill | null;
  /** A la derecha de la etiqueta del tipo, en la misma línea (el botón Pinyin en chino). */
  tagAccessory?: ReactNode;
}) {
  const styles = useStyles();
  const t = useStrings(promptStrings);
  const playerT = useStrings(playerStrings);
  const speakT = useStrings(speakAnswerStrings);
  // Idioma de apoyo del curso: el de la frase a traducir (español salvo en el curso de español).
  const { language, supportCode } = useSessionLanguage();
  const p = exercise.payload;
  const fit = useFit();
  const tight = fit > 0 && styles.tightCard;

  // Si el ejercicio tiene algo para escuchar, suena una vez al aparecer (después, con el botón).
  const autoplay = noAudio
    ? null
    : p.type === 'listen_choice'
      ? p.audioText
      : p.type === 'translation_choice'
        ? p.word
        : p.type === 'short_answer'
          ? p.question
          : null;
  useEffect(() => {
    if (autoplay) speak(autoplay);
  }, [exercise.id, autoplay]);

  // Lo que dice el zorro, sin lo que te toca contestar (eso va en tu globo: AnswerInput).
  const reply = p.type === 'short_answer' ? splitReply(p) : null;
  const meaning = p.type === 'short_answer' ? (reply?.meaning ?? p.translation) : '';

  // «Tócala para ver qué significa»: sólo la primera palabra nueva de todas; después alcanza con el
  // chip y el subrayado.
  const tipAvailable = useShowNewWordTip();
  const [tipExercise, setTipExercise] = useState<string | null>(null);
  if (newWord && !newWord.revealed && tipAvailable && tipExercise === null) {
    setTipExercise(exercise.id);
  }
  useEffect(() => {
    if (tipExercise) markNewWordTipDone();
  }, [tipExercise]);
  const showTip = Boolean(newWord) && tipExercise === exercise.id;
  // Ejercicios de elegir u ordenar: el estímulo ocupa la mitad de arriba (centrado), así no queda un
  // hueco vacío entre la consigna y las respuestas.
  const grows = GROWING_TYPES.has(p.type);

  return (
    <View style={[styles.wrapper, grows && styles.grow, fit > 0 && styles.tight]}>
      <View style={styles.headingBlock}>
        {tagAccessory ? (
          <View style={styles.tagRow}>
            <ExerciseTag exercise={exercise} spoken={spoken} />
            {tagAccessory}
          </View>
        ) : (
          <ExerciseTag exercise={exercise} spoken={spoken} />
        )}
        <Text variant="heading">
          {spoken
            ? speakT.sayIn(language.code)
            : // «Contéstale al zorro en inglés» en vez de «Responde en inglés»: se ve que el que habla es él.
              reply
              ? t.replyToFox(language.code)
              : language.script === 'han'
                ? chinesePrompt(exercise.prompt)
                : exercise.prompt}
        </Text>
      </View>

      {p.type === 'image_choice' ? (
        <View style={styles.stage}>
          {/* Es la pregunta: se achica, pero nunca se saca. */}
          <View style={[styles.halo, [styles.haloLarge, styles.haloMedium, styles.haloSmall][fit]]}>
            <Text
              style={[styles.emoji, [null, styles.emojiMedium, styles.wordEmojiSmall][fit]]}
              accessibilityLabel={t.image}
            >
              {p.emoji}
            </Text>
          </View>
        </View>
      ) : null}

      {p.type === 'translation_choice' ? (
        <View style={styles.stage}>
          <View style={[styles.wordCard, tight]}>
            {picture && fit < 2 ? (
              <View style={[styles.halo, fit === 1 && styles.haloSmall]}>
                <Text
                  style={[styles.wordEmoji, fit === 1 && styles.wordEmojiSmall]}
                  accessible={false}
                >
                  {picture}
                </Text>
              </View>
            ) : null}
            <View style={styles.wordRow}>
              <SpeakButton text={p.word} />
              {newWord ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={t.newWordLabel(p.word)}
                  accessibilityState={{ expanded: newWord.revealed }}
                  onPress={() => {
                    if (newWord.revealed) return;
                    void Haptics.selectionAsync().catch(() => {});
                    newWord.onReveal();
                  }}
                  hitSlop={10}
                  style={styles.newWord}
                >
                  <View style={styles.newBadge}>
                    <Text variant="overline" color="onPrimary">
                      {t.newWord}
                    </Text>
                  </View>
                  <View style={styles.dotted}>
                    <TargetText variant="display" color="textStrong">
                      {p.word}
                    </TargetText>
                  </View>
                </Pressable>
              ) : (
                <View style={styles.newWord}>
                  <TargetText variant="display" color="textStrong">
                    {p.word}
                  </TargetText>
                </View>
              )}
            </View>
            {newWord?.revealed ? (
              <View style={styles.meaning}>
                <Text variant="bodyStrong" color="textStrong" align="center">
                  {p.word} = {newWord.meaning}
                </Text>
              </View>
            ) : showTip ? (
              <Text variant="caption" color="primarySoft" align="center">
                {t.tapToSeeMeaning}
              </Text>
            ) : null}
          </View>
        </View>
      ) : null}

      {p.type === 'translate_write' ? (
        <View style={[styles.sourceCard, tight]}>
          <Text variant="overline" color="primarySoft">
            {t.inSupport(supportCode ?? language.support?.code ?? 'es')}
          </Text>
          <Text variant="title" color="textStrong">
            {formatDialogue(p.source)}
          </Text>
        </View>
      ) : null}

      {p.type === 'complete_word' ? (
        <View style={[styles.center, fit > 0 && styles.centerTight]}>
          <Text
            variant="display"
            style={styles.masked}
            accessibilityLabel={t.maskedLabel(p.masked)}
          >
            {p.masked.split('').join(' ')}
          </Text>
          <Text color="textMuted">{t.hint(p.hint)}</Text>
        </View>
      ) : null}

      {p.type === 'fill_blank' ? (
        <View style={styles.stage}>
          <FoxBubble pose="thinking" large emojis={emojis}>
            <BlankSentence text={p.sentence} fill={blankFill ?? null} />
            <Text variant="caption">{formatDialogue(p.translation)}</Text>
          </FoxBubble>
        </View>
      ) : null}

      {p.type === 'order_words' ? (
        <View style={styles.stage}>
          <FoxBubble pose="pointDown" large emojis={emojis}>
            <BubbleText text={p.translation} />
          </FoxBubble>
        </View>
      ) : null}

      {p.type === 'listen_choice' && noAudio ? (
        <View style={styles.gap}>
          <FoxBubble pose="wave">
            <BubbleText text={p.audioText} />
          </FoxBubble>
          <Text variant="caption">{playerT.noAudioText}</Text>
        </View>
      ) : p.type === 'listen_choice' ? (
        <View style={[styles.center, styles.stage, fit > 0 && styles.centerTight]}>
          <View style={styles.row}>
            <SpeakButton text={p.audioText} size="lg" />
            <SpeakButton text={p.audioText} slow />
          </View>
          <Text variant="caption">{t.listenAgain}</Text>
        </View>
      ) : null}

      {p.type === 'context_choice' ? (
        // El audio de comprensión lo maneja ContextStimulus (diálogo con dos voces), no el autoplay.
        <ContextStimulus
          stimulus={p.stimulus}
          question={p.question}
          answered={answered}
          noAudio={noAudio}
        />
      ) : null}

      {p.type === 'short_answer' ? (
        <FoxBubble pose="wave" emojis={emojis}>
          <BubbleText text={reply?.line ?? p.question} />
          {meaning ? <Text variant="caption">{formatDialogue(meaning)}</Text> : null}
          {/* Ya respondiste y tu globo no está: queda a la vista lo que te tocaba contestar. */}
          {answered && reply?.task ? (
            <Text variant="caption" color="gold">
              👉 {reply.task.text}
            </Text>
          ) : null}
          {/* Una escena sólo con emojis (PW) no tiene nada para escuchar. */}
          {spokenText(p.question) ? (
            <View style={styles.row}>
              <SpeakButton text={p.question} />
              <SpeakButton text={p.question} slow />
            </View>
          ) : null}
        </FoxBubble>
      ) : null}
    </View>
  );
}

const GROWING_TYPES = new Set<string>([
  'translation_choice',
  'image_choice',
  'fill_blank',
  'order_words',
  'listen_choice',
]);

/** Lo que dice el zorro en el globo. */
function BubbleText({ text }: { text: string }) {
  const styles = useStyles();
  return (
    // Diálogos con rayas («— Hi. — Hello.») en dos turnos: «A: Hi.» / «B: Hello.».
    <TargetText variant="bodyStrong" color="textStrong" style={styles.bubbleText}>
      {formatDialogue(text)}
    </TargetText>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    wrapper: { gap: spacing.lg },
    // Compacto y mínimo.
    tight: { gap: spacing.md },
    tightCard: { gap: spacing.sm, paddingHorizontal: 14, paddingVertical: 14 },
    centerTight: { paddingVertical: 0 },
    headingBlock: { gap: spacing.sm },
    tagRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.md,
    },
    grow: { flexGrow: 1 },
    // El estímulo, centrado en el espacio que queda debajo de la consigna.
    stage: { flexGrow: 1, justifyContent: 'center' },
    wordCard: {
      alignItems: 'center',
      gap: spacing.md,
      paddingHorizontal: spacing.xl,
      paddingVertical: spacing.xl,
      borderRadius: radii.xl,
      backgroundColor: colors.surface,
      borderWidth: 1.5,
      borderColor: colors.brandBorder,
    },
    halo: {
      width: 124,
      height: 124,
      borderRadius: 62,
      alignSelf: 'center',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surfaceHighlight,
      borderWidth: 2,
      borderColor: colors.brandBorder,
    },
    haloLarge: { width: 172, height: 172, borderRadius: 86 },
    haloMedium: { width: 132, height: 132, borderRadius: 66 },
    haloSmall: { width: 96, height: 96, borderRadius: 48 },
    // El emoji llena ~70 % del círculo: los anchos y bajos (🚲, 🚗) no quedan perdidos adentro.
    wordEmoji: { fontSize: 84, lineHeight: 100 },
    wordEmojiSmall: { fontSize: 64, lineHeight: 78 },
    wordRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.md,
      // Compensa el parlante: la palabra queda centrada en la tarjeta.
      paddingRight: MIN_TOUCH / 2,
    },
    center: { alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.md },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    gap: { gap: spacing.sm },
    emoji: { fontSize: 120, lineHeight: 142 },
    emojiMedium: { fontSize: 92, lineHeight: 110 },
    masked: { letterSpacing: 4 },
    newWord: { flexShrink: 1, gap: spacing.xs, alignItems: 'flex-start' },
    newBadge: {
      paddingHorizontal: spacing.sm,
      paddingVertical: 2,
      borderRadius: radii.pill,
      backgroundColor: colors.primary,
    },
    dotted: {
      borderBottomWidth: 2,
      borderColor: colors.primarySoft,
    },
    meaning: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderRadius: radii.lg,
      backgroundColor: colors.surfaceRaised,
      borderWidth: 1,
      borderColor: colors.primarySoft,
    },
    sourceCard: {
      gap: spacing.sm,
      paddingHorizontal: spacing.xl,
      paddingVertical: spacing.xl,
      borderRadius: radii.lg,
      backgroundColor: colors.surfaceRaised,
      borderWidth: 1,
      borderColor: colors.border,
    },
    bubbleText: { fontSize: 20, lineHeight: 28 },
  }),
);
