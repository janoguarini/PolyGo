import * as Haptics from 'expo-haptics';
import { Check } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { LANGUAGES, languageConfig } from '@shared/languages';

import { Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useInterfaceLanguage } from '@/i18n';
import { languageShortName } from '@/i18n/languages';

/** Idiomas en que se puede desafiar: los que tienen partidas, lo estudie o no cada uno. */
export const CHALLENGE_LANGUAGES = LANGUAGES.filter((l) => l.status === 'available' && l.ranked);

/** El idioma con que arranca la elección: el que estudia, si tiene partidas; si no, el primero. */
export function defaultChallengeLanguage(studied: string | null | undefined): string {
  const config = languageConfig(studied);
  return CHALLENGE_LANGUAGES.some((l) => l.code === config.code)
    ? config.code
    : CHALLENGE_LANGUAGES[0]!.code;
}

/**
 * Grilla de banderas para elegir el idioma del desafío (uno a la vez). `compact`: una sola fila de
 * banderas, sin nombres a la vista (están en la etiqueta de accesibilidad).
 */
export function ChallengeLanguagePicker({
  value,
  onChange,
  studied,
  studiedLabel,
  compact = false,
}: {
  value: string;
  onChange: (code: string) => void;
  /** El que estudia el jugador: se marca con `studiedLabel`. */
  studied?: string | null;
  studiedLabel: string;
  compact?: boolean;
}) {
  const styles = useStyles();
  const ui = useInterfaceLanguage();
  if (compact) {
    return (
      <View style={styles.row} accessibilityRole="radiogroup">
        {CHALLENGE_LANGUAGES.map((l) => {
          const selected = l.code === value;
          const name = languageShortName(l.code, ui);
          return (
            <Pressable
              key={l.code}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              accessibilityLabel={l.code === studied ? `${name}, ${studiedLabel}` : name}
              hitSlop={4}
              onPress={() => {
                void Haptics.selectionAsync();
                onChange(l.code);
              }}
              style={({ pressed }) => [
                styles.flagChip,
                selected && styles.tileSelected,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.flagSmall}>{l.flag}</Text>
            </Pressable>
          );
        })}
      </View>
    );
  }
  return (
    <View style={styles.grid} accessibilityRole="radiogroup">
      {CHALLENGE_LANGUAGES.map((l) => {
        const selected = l.code === value;
        const name = languageShortName(l.code, ui);
        const mine = l.code === studied;
        return (
          <Pressable
            key={l.code}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            accessibilityLabel={mine ? `${name}, ${studiedLabel}` : name}
            onPress={() => {
              void Haptics.selectionAsync();
              onChange(l.code);
            }}
            style={({ pressed }) => [
              styles.tile,
              selected && styles.tileSelected,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.flag}>{l.flag}</Text>
            <Text
              variant="caption"
              color={selected ? 'textStrong' : 'text'}
              style={selected && styles.nameSelected}
              numberOfLines={1}
            >
              {name}
            </Text>
            {mine ? (
              <Text variant="caption" color="primarySoft" style={styles.mine} numberOfLines={1}>
                {studiedLabel}
              </Text>
            ) : null}
            {selected ? (
              <View style={styles.check}>
                <Check color={colors.onPrimary} size={12} strokeWidth={3} />
              </View>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    row: { flexDirection: 'row', gap: spacing.xs },
    flagChip: {
      flex: 1,
      height: 48,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radii.md,
      backgroundColor: colors.surface,
      borderWidth: 1.5,
      borderColor: colors.border,
    },
    flagSmall: { fontSize: 24, lineHeight: 30 },
    tile: {
      // Tres por fila (dos huecos de spacing.sm entre ellas).
      flexBasis: '30%',
      flexGrow: 1,
      alignItems: 'center',
      gap: 2,
      minHeight: 84,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.xs,
      borderRadius: radii.lg,
      backgroundColor: colors.surface,
      borderWidth: 1.5,
      borderColor: colors.border,
    },
    tileSelected: { borderColor: colors.primaryBright, backgroundColor: colors.surfaceHighlight },
    pressed: { opacity: 0.85, transform: [{ scale: 0.97 }] },
    flag: { fontSize: 28, lineHeight: 34 },
    nameSelected: { fontWeight: '800' },
    mine: { fontSize: 11, lineHeight: 14 },
    check: {
      position: 'absolute',
      top: spacing.xs,
      right: spacing.xs,
      width: 18,
      height: 18,
      borderRadius: 9,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.primary,
    },
  }),
);
