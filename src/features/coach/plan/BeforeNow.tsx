import { Check, X } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import Animated, { ZoomIn, useReducedMotion } from 'react-native-reanimated';

import { hasHan } from '@shared/readings';

import { Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { SpeakButton } from '@/features/learning/components/SpeakButton';
import { TargetText } from '@/features/learning/readings';
import { useStrings } from '@/i18n';
import { coachGameStrings } from '@/i18n/screens/coachGame';

import { newParts, type DayPhrase } from './result';

type Phrase = Pick<DayPhrase, 'given' | 'text' | 'meaning'>;

/** Lo más grande de la pantalla: una palabra, más que la del enunciado; una frase, lo que entra. */
const SHORT = 18;
const isShort = (p: Phrase) => [...p.text, ...(p.meaning ?? '')].length <= SHORT;

/** La correcta, con lo que antes faltaba en verde. */
export function NewPhrase({ phrase, align }: { phrase: Phrase; align?: 'center' | 'left' }) {
  const styles = useStyles();
  // De una palabra, `given` es la traducción que eligió: no hay nada que comparar.
  const parts = newParts(phrase.meaning ? null : phrase.given, phrase.text);
  const size = isShort(phrase) ? styles.big : styles.phrase;
  const meaning = phrase.meaning ? (
    <Text style={size} color="text">
      {' = '}
      <Text style={[size, styles.isNew]}>{phrase.meaning}</Text>
    </Text>
  ) : null;
  // En chino, cada parte con su pinyin encima.
  if (hasHan(phrase.text)) {
    return (
      <View style={[styles.parts, align !== 'left' && styles.centered]}>
        {parts.map((p, i) => (
          <TargetText key={i} style={[size, p.isNew && styles.isNew]} color="textStrong">
            {p.text}
          </TargetText>
        ))}
        {meaning}
      </View>
    );
  }
  return (
    <Text
      style={size}
      color="textStrong"
      align={align ?? 'center'}
      accessibilityLabel={phrase.meaning ? `${phrase.text} = ${phrase.meaning}` : phrase.text}
    >
      {parts.map((p, i) => (
        <Text key={i} style={[size, p.isNew && styles.isNew]} color="textStrong">
          {p.text}
        </Text>
      ))}
      {meaning}
    </Text>
  );
}

/**
 * Lo que puso y la correcta, siempre las dos juntas: la vieja chica, en rojo y tachada; la buena grande, con
 * su ✓. Sin frase vieja, sólo la buena. Lo único que se mueve es el ✓.
 */
export function BeforeNow({
  phrase,
  missed = false,
  speak,
}: {
  phrase: Phrase;
  /** Recién la falló: «Tu respuesta» y «La correcta». Si no, «Antes» y «Ahora». */
  missed?: boolean;
  /** Con parlante para escuchar la correcta. */
  speak?: string;
}) {
  const styles = useStyles();
  const { pair: t } = useStrings(coachGameStrings);
  const reduced = useReducedMotion();
  const [old, now] = missed ? [t.yours, t.right] : [t.before, t.now];
  const { given, text, meaning } = phrase;
  const right = meaning ? `${text} = ${meaning}` : text;
  return (
    <View style={styles.card}>
      <View
        style={styles.lines}
        accessible
        accessibilityLabel={[given && `${old}: ${given}`, `${now}: ${right}`]
          .filter(Boolean)
          .join('. ')}
      >
        {given ? (
          <View style={styles.line}>
            <View style={[styles.dot, styles.dotOld]}>
              <X color={colors.danger} size={17} strokeWidth={3.4} />
            </View>
            <View style={styles.flex}>
              <Text variant="overline" color="danger">
                {old}
              </Text>
              <Text style={styles.struck}>{given}</Text>
            </View>
          </View>
        ) : null}
        <View style={[styles.line, given ? styles.divided : null]}>
          <Animated.View
            entering={reduced ? undefined : ZoomIn.duration(320)}
            style={[styles.dot, styles.dotNew]}
          >
            <Check color={colors.background} size={18} strokeWidth={3.6} />
          </Animated.View>
          <View style={styles.flex}>
            <Text variant="overline" color="success">
              {now}
            </Text>
            <NewPhrase phrase={phrase} align="left" />
          </View>
        </View>
      </View>
      {speak ? <SpeakButton text={speak} /> : null}
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    card: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      gap: spacing.sm,
      padding: spacing.lg,
      borderRadius: radii.xl,
      backgroundColor: colors.surface,
    },
    lines: { flex: 1, gap: spacing.md },
    line: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    divided: { paddingTop: spacing.md, borderTopWidth: 1, borderTopColor: colors.border },
    flex: { flex: 1, gap: 2 },
    dot: {
      width: 30,
      height: 30,
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center',
    },
    dotOld: { backgroundColor: 'rgba(239,68,68,0.15)' },
    dotNew: { backgroundColor: colors.success },
    struck: {
      color: colors.danger,
      fontSize: 17,
      lineHeight: 23,
      fontWeight: '600',
      textDecorationLine: 'line-through',
    },
    phrase: { fontSize: 27, lineHeight: 34, fontWeight: '800' },
    big: { fontSize: 36, lineHeight: 43, fontWeight: '800' },
    isNew: { color: colors.success },
    parts: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end' },
    centered: { justifyContent: 'center' },
  }),
);
