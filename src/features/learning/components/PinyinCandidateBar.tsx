import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { MIN_TOUCH, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';

import type { ImeCandidate } from '../pinyinIme';
import { answerInputStrings } from '../strings';

interface Props {
  candidates: readonly ImeCandidate[];
  /** Lo que se está escribiendo (sin caracteres chinos todavía); vacío si no hay nada. */
  typing: string;
  onPick: (candidate: ImeCandidate) => void;
  disabled?: boolean;
  /** Japonés: textos de la barra del teclado japonés. */
  japanese?: boolean;
}

/**
 * Fila de caracteres debajo del campo (justo encima del teclado): cada uno con su pinyin abajo, para
 * que se vea qué dice. Alto fijo: no salta la pantalla al aparecer y desaparecer candidatos.
 */
export function PinyinCandidateBar({ candidates, typing, onPick, disabled, japanese }: Props) {
  const styles = useStyles();
  const t = useStrings(answerInputStrings);
  return (
    <View style={styles.bar} accessibilityLiveRegion="polite">
      {candidates.length > 0 ? (
        <ScrollView
          horizontal
          keyboardShouldPersistTaps="always"
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.row}
        >
          {candidates.map((c, i) => (
            <Pressable
              key={c.hanzi}
              accessibilityRole="button"
              accessibilityLabel={`${c.hanzi}, ${c.reading}`}
              disabled={disabled}
              onPress={() => onPick(c)}
              style={({ pressed }) => [
                styles.chip,
                i === 0 && styles.chipFirst,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.hanzi} color="textStrong" maxFontSizeMultiplier={1.4}>
                {c.hanzi}
              </Text>
              <Text variant="caption" color="primarySoft" maxFontSizeMultiplier={1.3}>
                {c.reading}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      ) : (
        <Text variant="caption" align="center" style={styles.hint}>
          {japanese
            ? typing
              ? t.jaImeNoMatch(typing)
              : t.jaImeHint
            : typing
              ? t.imeNoMatch(typing)
              : t.imeHint}
        </Text>
      )}
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    // Justo el alto de un carácter (chip): sin margen de más, para que «Comprobar» quede cerca.
    bar: { minHeight: MIN_TOUCH + 16, justifyContent: 'center' },
    row: { gap: spacing.sm, alignItems: 'center' },
    chip: {
      minWidth: MIN_TOUCH + 8,
      minHeight: MIN_TOUCH + 16,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderRadius: radii.md,
      borderWidth: 1,
      borderColor: colors.borderStrong,
      backgroundColor: colors.surfaceRaised,
    },
    chipFirst: { borderColor: colors.primaryBright, backgroundColor: colors.surfaceHighlight },
    hanzi: { fontSize: 24, lineHeight: 30 },
    hint: { paddingHorizontal: spacing.md },
    pressed: { opacity: 0.8 },
  }),
);
