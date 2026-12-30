import { CheckCircle2, XCircle } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { canonicalForm, type AnswerVerdict } from '@shared/answers';
import type { Exercise } from '@shared/exercises';
import { hasHan } from '@shared/readings';

import { calmEnter, Button, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';

import type { WordRow } from '../api';
import { TargetText } from '../readings';
import { feedbackStrings } from '../strings';
import { answerMatch } from './AnswerRecap';
import { SpeakButton } from './SpeakButton';

interface Props {
  exercise: Exercise;
  verdict: AnswerVerdict;
  word: WordRow | null;
  /** Respuesta del usuario tal como se registró (serializeAnswer). */
  answer: string | null;
  onContinue: () => void;
  /** Título al acertar (el Coach: «Ahora sí» cuando sale en la repetición). */
  praise?: string;
  /** El Coach dice por qué, en lugar de la palabra y la explicación de siempre. null = nada. */
  note?: ReactNode;
}

/**
 * Feedback tras responder. Breve cuando acertaste; más contexto cuando hace falta:
 * - La palabra (con su parlante) sólo si no es ya la respuesta que AnswerRecap muestra en grande.
 * - El ejemplo, sólo al equivocarte y si no repite la respuesta correcta.
 * - La explicación, al equivocarte o con otra forma aceptada (ahí aclara la diferencia), y siempre
 *   en comprensión en contexto.
 *
 * «Continuar» va debajo de la tarjeta, justo donde estaba «Comprobar»: el pulgar no se mueve. Con una
 * explicación larga la tarjeta no pasa del 60 % de la pantalla y el texto se desplaza adentro.
 */
export function FeedbackPanel({
  exercise,
  verdict,
  word,
  answer,
  onContinue,
  praise,
  note,
}: Props) {
  const styles = useStyles();
  const maxHeight = useWindowDimensions().height * MAX_SHARE;
  const t = useStrings(feedbackStrings);
  const correct = verdict.correct;
  const match = answerMatch(verdict, answer);
  const same = (a: string, b: string) => canonicalForm(a) === canonicalForm(b);
  const own = note !== undefined;
  const showWord = !own && word !== null && !same(word.text, verdict.expected);
  const example =
    match === 'wrong' && word?.example_en && !same(word.example_en, verdict.expected)
      ? word.example_en
      : null;
  // En comprensión en contexto la explicación es la evidencia del texto: va siempre.
  const showExplanation =
    !own &&
    Boolean(exercise.explanation) &&
    (exercise.type === 'context_choice' || match === 'wrong' || match === 'alternative');

  const details = (showWord && word) || note || showExplanation;

  return (
    <View testID="feedback-panel" style={[styles.wrapper, { maxHeight }]}>
      <Animated.View
        entering={calmEnter()}
        style={[styles.panel, correct ? styles.correct : styles.incorrect]}
        accessibilityLiveRegion="assertive"
      >
        <View style={styles.header}>
          {correct ? (
            <CheckCircle2 color={colors.success} size={26} />
          ) : (
            <XCircle color={colors.danger} size={26} />
          )}
          <Text variant="heading" color={correct ? 'success' : 'danger'}>
            {correct ? (praise ?? (verdict.typo ? t.typo : t.correct)) : t.incorrect}
          </Text>
        </View>

        {details ? (
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.details}
            alwaysBounceVertical={false}
          >
            {showWord && word ? (
              <View style={styles.word}>
                <SpeakButton text={word.text} />
                <View style={styles.flex}>
                  <Text variant="bodyStrong" color="textStrong">
                    {word.text} <Text color="textMuted">· {word.translation_es}</Text>
                  </Text>
                  {word.romanization || word.ipa ? (
                    <Text variant="caption">{word.romanization ?? word.ipa}</Text>
                  ) : null}
                  {example && hasHan(example) ? (
                    // En chino, el ejemplo con su pinyin encima y la traducción abajo.
                    <View>
                      <TargetText variant="caption" color="text">
                        {example}
                      </TargetText>
                      <Text variant="caption">{word.example_es}</Text>
                    </View>
                  ) : example ? (
                    <Text variant="caption" color="text">
                      “{example}” — {word.example_es}
                    </Text>
                  ) : null}
                </View>
              </View>
            ) : null}

            {note}
            {showExplanation ? <Text color="text">{exercise.explanation}</Text> : null}
          </ScrollView>
        ) : null}
      </Animated.View>
      <Button label={t.continue} size="lg" onPress={onContinue} />
    </View>
  );
}

/** Con «Continuar» incluido. */
const MAX_SHARE = 0.6;

const useStyles = themedStyles(() =>
  StyleSheet.create({
    wrapper: { gap: spacing.md },
    // Se achica lo de adentro que se desplaza, nunca el título ni el botón.
    scroll: { flexGrow: 0, flexShrink: 1 },
    details: { gap: spacing.md },
    panel: {
      flexShrink: 1,
      gap: spacing.md,
      padding: spacing.lg,
      borderRadius: radii.xl,
      borderWidth: 1.5,
    },
    correct: { borderColor: colors.successStrong, backgroundColor: 'rgba(16,185,129,0.08)' },
    incorrect: { borderColor: colors.dangerStrong, backgroundColor: 'rgba(239,68,68,0.08)' },
    header: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    word: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    flex: { flex: 1, gap: spacing.xxs },
  }),
);
