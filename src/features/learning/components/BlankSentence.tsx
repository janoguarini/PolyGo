import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { formatDialogue } from '@shared/dialogue';

import { colors, radii, spacing, themedStyles } from '@/design-system';

import { TargetText } from '../readings';

/** El hueco de la frase: tres o más guiones bajos («___»). */
const BLANK = /_{2,}/;

export type BlankFill = {
  value: string;
  /** `picked`: elegida, sin comprobar; `correct` / `wrong`: ya corregida. */
  status: 'picked' | 'correct' | 'wrong';
};

/**
 * Frase de «Completar» con el hueco visible: una caja punteada dentro de la frase que se llena con
 * la opción elegida (con un saltito chico). Los diálogos con rayas van en dos turnos (A: / B:).
 */
export function BlankSentence({ text, fill }: { text: string; fill: BlankFill | null }) {
  const styles = useStyles();
  const lines = formatDialogue(text).split('\n');
  // Un solo hueco: el primero de la frase.
  const blankLine = lines.findIndex((l) => BLANK.test(l));
  return (
    <View
      style={styles.lines}
      accessible
      accessibilityLabel={text.replace(BLANK, fill?.value ?? '…')}
    >
      {lines.map((line, li) => {
        const m = li === blankLine ? line.match(BLANK) : null;
        const parts =
          m && m.index !== undefined
            ? [line.slice(0, m.index), line.slice(m.index + m[0].length)]
            : [line];
        return (
          <View key={li} style={styles.line}>
            {parts.map((part, pi) => {
              const words = part.split(/\s+/).filter((w) => w.length > 0);
              const showBlank = pi < parts.length - 1;
              return [
                ...words.map((w, wi) => (
                  <TargetText
                    key={`${pi}-${wi}`}
                    variant="bodyStrong"
                    color="textStrong"
                    style={styles.word}
                  >
                    {w}
                  </TargetText>
                )),
                showBlank ? <Blank key={`${pi}-blank`} fill={fill} /> : null,
              ];
            })}
          </View>
        );
      })}
    </View>
  );
}

function Blank({ fill }: { fill: BlankFill | null }) {
  const styles = useStyles();
  const scale = useSharedValue(1);
  const value = fill?.value ?? null;
  // Saltito chico cada vez que entra una palabra (o cambia).
  useEffect(() => {
    if (value === null) return;
    scale.value = withSequence(
      withTiming(1.12, { duration: 110 }),
      withTiming(1, { duration: 140 }),
    );
  }, [value, scale]);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <Animated.View
      style={[
        styles.blank,
        fill && styles.blankFilled,
        fill?.status === 'correct' && styles.blankCorrect,
        fill?.status === 'wrong' && styles.blankWrong,
        animated,
      ]}
    >
      <TargetText
        variant="bodyStrong"
        color={fill ? 'textStrong' : 'textMuted'}
        style={styles.word}
      >
        {fill ? fill.value : ' '}
      </TargetText>
    </Animated.View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    lines: { gap: spacing.xs },
    line: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      columnGap: 6,
      rowGap: spacing.xs,
    },
    word: { fontSize: 20, lineHeight: 28 },
    blank: {
      minWidth: 72,
      minHeight: 36,
      paddingHorizontal: spacing.sm,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radii.md,
      borderWidth: 2,
      borderStyle: 'dashed',
      borderColor: colors.primarySoft,
      backgroundColor: colors.surface,
    },
    blankFilled: {
      borderStyle: 'solid',
      borderColor: colors.primaryBright,
      backgroundColor: colors.surfaceHighlight,
    },
    blankCorrect: { borderColor: colors.success, backgroundColor: 'rgba(34,197,94,0.14)' },
    blankWrong: { borderColor: colors.danger, backgroundColor: 'rgba(239,68,68,0.14)' },
  }),
);
