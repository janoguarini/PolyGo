import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { canonicalForm, type AnswerVerdict } from '@shared/answers';
import type { Exercise } from '@shared/exercises';

import { Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';

import { TargetText } from '../readings';
import { answerRecapStrings } from '../strings';
import { SpeakButton } from './SpeakButton';

interface Props {
  exercise: Exercise;
  verdict: AnswerVerdict;
  /** Respuesta del usuario tal como se registró (serializeAnswer). */
  answer: string | null;
  /** Significado de la respuesta en el idioma del usuario («Escucha y elige»: qué quiere decir lo que oíste). */
  meaning?: string | null;
  /** Al fallar una frase, qué parte estaba mal y cuál iba (el Coach). Sin esto, se tacha entera. */
  marks?: AnswerMarks | null;
}

export interface AnswerMarks {
  given: readonly { text: string; marked: boolean }[];
  right: readonly { text: string; marked: boolean }[];
}

/** Con su lectura encima (pinyin, romaji): se muestra entera, sin partirla. */
const isReadingText = (s: string) => /[\u3040-\u30ff\u3400-\u9fff]/.test(s);

/** Cómo coincidió la respuesta: exacta, otra forma aceptada, con error de tipeo o incorrecta. */
export type AnswerMatch = 'exact' | 'alternative' | 'typo' | 'wrong';

export function answerMatch(verdict: AnswerVerdict, answer: string | null): AnswerMatch {
  if (!verdict.correct) return 'wrong';
  if (verdict.typo) return 'typo';
  const given = answer?.trim() ?? '';
  // Una respuesta aceptada distinta de la principal («ciao» por «arrivederci») no es «exacta».
  return given.length > 0 && canonicalForm(given) !== canonicalForm(verdict.expected)
    ? 'alternative'
    : 'exact';
}

/** Parejas que armó el usuario (serializeAnswer: «left=right|left=right»): palabra → significado. */
export function pairsFromAnswer(answer: string | null): Map<string, string> {
  const out = new Map<string, string>();
  for (const part of (answer ?? '').split('|')) {
    const at = part.indexOf('=');
    if (at > 0) out.set(part.slice(0, at), part.slice(at + 1));
  }
  return out;
}

/**
 * Resumen de la respuesta, en el centro de la pantalla mientras se ve el feedback:
 * lo que respondió el usuario y, si no coincide, la forma correcta en grande.
 */
export function AnswerRecap({ exercise, verdict, answer, meaning, marks }: Props) {
  const styles = useStyles();
  const t = useStrings(answerRecapStrings);
  const { payload } = exercise;

  if (payload.type === 'match_pairs') {
    // Si falló, se ve qué pareja armó mal (tachada) junto a la correcta; antes sólo la solución.
    const mine = verdict.correct ? null : pairsFromAnswer(answer);
    return (
      <Animated.View entering={FadeIn.duration(260)} style={styles.card}>
        <Text variant="overline">{t.pairs}</Text>
        {payload.pairs.map((p) => {
          const chosen = mine?.get(p.left);
          const wrong = chosen !== undefined && chosen !== p.right;
          return (
            <View key={p.left} style={styles.pair}>
              <TargetText
                variant="bodyStrong"
                color={wrong ? 'danger' : 'textStrong'}
                style={styles.flex}
              >
                {p.left}
              </TargetText>
              <Text color="textMuted">=</Text>
              <View style={styles.flex}>
                {wrong ? (
                  <Text variant="caption" color="danger" align="right" style={styles.struck}>
                    {chosen}
                  </Text>
                ) : null}
                <Text variant="bodyStrong" color={wrong ? 'success' : 'text'} align="right">
                  {p.right}
                </Text>
              </View>
            </View>
          );
        })}
      </Animated.View>
    );
  }

  const given = answer?.trim() ?? '';
  // Otra forma aceptada: se muestra lo que escribiste (bien) y también la que enseña la lección.
  const match = answerMatch(verdict, answer);
  const alternative = match === 'alternative';
  const exact = match === 'exact';
  const showGiven = !exact && given.length > 0;
  const marked = verdict.correct ? null : marks;

  return (
    <Animated.View entering={FadeIn.duration(260)} style={styles.card}>
      {showGiven ? (
        <View style={styles.block}>
          <Text variant="overline" color={alternative ? 'success' : undefined}>
            {alternative ? t.yourAnswerCorrect : t.yourAnswer}
          </Text>
          {marked ? (
            <Text variant="heading" color="text" accessibilityLabel={given}>
              {marked.given.map((p, i) => (
                <Text key={i} variant="heading" style={p.marked ? styles.bad : undefined}>
                  {p.text}
                </Text>
              ))}
            </Text>
          ) : (
            <Text
              variant="heading"
              color={alternative ? 'textStrong' : verdict.correct ? 'text' : 'danger'}
              style={!verdict.correct && styles.struck}
            >
              {given}
            </Text>
          )}
        </View>
      ) : null}

      <View style={styles.block}>
        <Text variant="overline" color="success">
          {exact ? t.yourAnswerCorrect : alternative ? t.alsoSaid : t.correctAnswer}
        </Text>
        <View style={styles.answerRow}>
          <View style={styles.flex}>
            {marked && !isReadingText(verdict.expected) ? (
              <Text variant="title" color="textStrong" accessibilityLabel={verdict.expected}>
                {marked.right.map((p, i) => (
                  <Text
                    key={i}
                    variant="title"
                    color="textStrong"
                    style={p.marked ? styles.good : undefined}
                  >
                    {p.text}
                  </Text>
                ))}
              </Text>
            ) : (
              <TargetText variant="title" color="textStrong">
                {verdict.expected}
              </TargetText>
            )}
            {meaning ? (
              <Text variant="bodyStrong" color="textMuted">
                {meaning}
              </Text>
            ) : null}
          </View>
          {/* En translation_choice y context_choice la respuesta está en español: no se pronuncia. */}
          {exercise.type !== 'translation_choice' && exercise.type !== 'context_choice' ? (
            <SpeakButton text={verdict.expected} />
          ) : null}
        </View>
      </View>
    </Animated.View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    card: {
      gap: spacing.lg,
      padding: spacing.lg,
      borderRadius: radii.xl,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    block: { gap: spacing.xs },
    answerRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    pair: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    struck: { textDecorationLine: 'line-through' },
    bad: { color: colors.danger, textDecorationLine: 'underline' },
    good: { color: colors.success },
    flex: { flex: 1 },
  }),
);
