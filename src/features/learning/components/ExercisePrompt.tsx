import * as Haptics from 'expo-haptics';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import type { Exercise } from '@shared/exercises';

import { MIN_TOUCH, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';

import { TargetText, useSessionLanguage } from '../readings';
import { markNewWordTipDone, useShowNewWordTip } from '../newWordTip';
import { speak, spokenText } from '../speech';
import { formatDialogue } from '@shared/dialogue';

import { playerStrings, promptStrings, speakAnswerStrings } from '../strings';
import { ContextStimulus } from './ContextStimulus';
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
}) {
  const styles = useStyles();
  const t = useStrings(promptStrings);
  const playerT = useStrings(playerStrings);
  const speakT = useStrings(speakAnswerStrings);
  // Idioma de apoyo del curso: el de la frase a traducir (español salvo en el curso de español).
  const { language } = useSessionLanguage();
  const p = exercise.payload;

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

  return (
    <View style={styles.wrapper}>
      <Text variant="heading">
        {spoken
          ? speakT.sayIn(language.code)
          : // Preguntas abiertas: «¿Qué responderías en inglés?» en vez de «Responde en inglés». En chino
            // la consigna del contenido dice cómo responder («en pinyin») y queda.
            p.type === 'short_answer' && language.code !== 'zh'
            ? t.whatWouldYouAnswer(language.code)
            : exercise.prompt}
      </Text>

      {p.type === 'image_choice' ? (
        <View style={styles.center}>
          <Text style={styles.emoji} accessibilityLabel={t.image}>
            {p.emoji}
          </Text>
        </View>
      ) : null}

      {p.type === 'translation_choice' && newWord ? (
        <View style={styles.gap}>
          <View style={styles.row}>
            <SpeakButton text={p.word} />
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
                <TargetText variant="title">{p.word}</TargetText>
              </View>
            </Pressable>
          </View>
          {/* Alineado con la palabra (no con el parlante). */}
          {newWord.revealed ? (
            <View style={[styles.underWord, styles.meaning]}>
              <Text variant="bodyStrong" color="textStrong">
                {p.word} = {newWord.meaning}
              </Text>
            </View>
          ) : showTip ? (
            <Text variant="caption" color="primarySoft" style={styles.underWord}>
              {t.tapToSeeMeaning}
            </Text>
          ) : null}
        </View>
      ) : p.type === 'translation_choice' ? (
        <View style={styles.row}>
          <SpeakButton text={p.word} />
          <TargetText variant="title">{p.word}</TargetText>
        </View>
      ) : null}

      {p.type === 'translate_write' ? (
        <View style={styles.sourceCard}>
          <Text variant="overline" color="primarySoft">
            {t.inSupport(language.support?.code ?? 'es')}
          </Text>
          <Text variant="title" color="textStrong">
            {formatDialogue(p.source)}
          </Text>
        </View>
      ) : null}

      {p.type === 'complete_word' ? (
        <View style={styles.center}>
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
        <View style={styles.gap}>
          <Bubble text={p.sentence} />
          <Text variant="caption">{formatDialogue(p.translation)}</Text>
        </View>
      ) : null}

      {p.type === 'order_words' ? <Bubble text={p.translation} /> : null}

      {p.type === 'listen_choice' && noAudio ? (
        <View style={styles.gap}>
          <Bubble text={p.audioText} />
          <Text variant="caption">{playerT.noAudioText}</Text>
        </View>
      ) : p.type === 'listen_choice' ? (
        <View style={styles.center}>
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
        <View style={styles.gap}>
          <View style={styles.row}>
            {/* Una escena sólo con emojis (PW) no tiene nada para escuchar. */}
            {spokenText(p.question) ? (
              <View style={styles.gap}>
                <SpeakButton text={p.question} />
                <SpeakButton text={p.question} slow />
              </View>
            ) : null}
            <View style={styles.flex}>
              <Bubble text={p.question} />
            </View>
          </View>
          <Text variant="caption">{formatDialogue(p.translation)}</Text>
        </View>
      ) : null}
    </View>
  );
}

function Bubble({ text }: { text: string }) {
  const styles = useStyles();
  return (
    <View style={styles.bubble}>
      {/* Diálogos con rayas («— Hi. — Hello.») en dos turnos: «A: Hi.» / «B: Hello.». */}
      <TargetText variant="bodyStrong" color="textStrong">
        {formatDialogue(text)}
      </TargetText>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    wrapper: { gap: spacing.lg },
    center: { alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.md },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    flex: { flex: 1 },
    gap: { gap: spacing.sm },
    emoji: { fontSize: 96, lineHeight: 116 },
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
    underWord: { marginLeft: MIN_TOUCH + spacing.md },
    meaning: {
      alignSelf: 'flex-start',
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
    bubble: {
      padding: spacing.lg,
      borderRadius: radii.lg,
      backgroundColor: colors.surfaceRaised,
      borderWidth: 1,
      borderColor: colors.border,
    },
  }),
);
