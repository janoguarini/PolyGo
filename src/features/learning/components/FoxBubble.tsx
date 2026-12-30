import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { useFit } from './fit';

import {
  Mascot,
  Text,
  colors,
  radii,
  spacing,
  themedStyles,
  type MascotPose,
} from '@/design-system';

/**
 * Alto del zorro que presenta el ejercicio (`large`: cuando el ejercicio deja lugar de sobra), en normal,
 * compacto y mínimo.
 */
const FOX_HEIGHT = [104, 104, 96] as const;
const FOX_HEIGHT_LARGE = [156, 120, 96] as const;
/** Lado del cuadrado girado que forma la punta del globo. */
const TAIL = 14;
/** Como mucho, tantos emojis arriba del globo. */
const MAX_EMOJIS = 3;

/**
 * El zorro presenta el ejercicio: el zorro a la izquierda y lo que «dice» en un globo de diálogo
 * con la punta hacia él. La pose acompaña el tipo de ejercicio (pensando, señalando abajo…).
 * `emojis`: los de las palabras de la frase, como «stickers» arriba del texto.
 */
export function FoxBubble({
  pose,
  large = false,
  height,
  emojis,
  children,
}: {
  pose: MascotPose;
  large?: boolean;
  /** Alto fijo del zorro, fuera de los ejercicios. */
  height?: number;
  emojis?: readonly string[];
  children: ReactNode;
}) {
  const styles = useStyles();
  const fit = useFit();
  // Los emojis adornan: en el mínimo no van.
  const shown = fit === 2 ? [] : (emojis?.slice(0, MAX_EMOJIS) ?? []);
  return (
    <View style={styles.row}>
      <View style={styles.fox} accessibilityElementsHidden importantForAccessibility="no">
        <Mascot pose={pose} height={height ?? (large ? FOX_HEIGHT_LARGE : FOX_HEIGHT)[fit]} />
      </View>
      <View style={[styles.bubble, fit > 0 && styles.bubbleCompact]}>
        <View style={styles.tail} />
        {shown.length > 0 ? (
          <View style={styles.emojis} accessibilityElementsHidden importantForAccessibility="no">
            {shown.map((emoji) => (
              <View key={emoji} style={styles.sticker}>
                <Text style={styles.emoji}>{emoji}</Text>
              </View>
            ))}
          </View>
        ) : null}
        {children}
      </View>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm + TAIL / 2 },
    fox: { alignSelf: 'flex-end' },
    bubble: {
      flex: 1,
      gap: spacing.sm,
      padding: spacing.lg,
      borderRadius: radii.xl,
      backgroundColor: colors.surfaceRaised,
      borderWidth: 1.5,
      borderColor: colors.brandBorder,
    },
    bubbleCompact: { padding: 14 },
    // Punta del globo: un cuadrado girado con sólo los bordes de afuera, montado sobre el borde
    // izquierdo del globo (tapa ese tramo del borde y queda una punta continua).
    tail: {
      position: 'absolute',
      left: -TAIL / 2 - 1,
      top: '50%',
      marginTop: -TAIL / 2,
      width: TAIL,
      height: TAIL,
      backgroundColor: colors.surfaceRaised,
      borderLeftWidth: 1.5,
      borderBottomWidth: 1.5,
      borderColor: colors.brandBorder,
      transform: [{ rotate: '45deg' }],
    },
    emojis: { flexDirection: 'row', gap: spacing.sm },
    sticker: {
      width: 52,
      height: 52,
      borderRadius: radii.md,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surfaceHighlight,
    },
    emoji: { fontSize: 32, lineHeight: 40 },
  }),
);
