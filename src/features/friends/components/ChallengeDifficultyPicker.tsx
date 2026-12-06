import * as Haptics from 'expo-haptics';
import { Check, Sparkles } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { PARTY_DIFFICULTIES, type PartyDifficulty } from '@shared/protocol';

import { Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';
import { partyStrings } from '@/i18n/screens/party';

/**
 * Grilla de dificultades para el código 1 vs 1 (y la sala) que se crea en Desafiar: las mismas que
 * elige el anfitrión dentro de una sala. Debajo, qué significa la elegida.
 */
export function ChallengeDifficultyPicker({
  value,
  onChange,
  compact = false,
}: {
  value: PartyDifficulty;
  onChange: (difficulty: PartyDifficulty) => void;
  /** Una sola fila (✨ A1 A2 B1 B2 C1) y debajo el nombre y qué significa la elegida. */
  compact?: boolean;
}) {
  const styles = useStyles();
  const t = useStrings(partyStrings);
  if (compact) {
    return (
      <View style={styles.wrap}>
        <View style={styles.row} accessibilityRole="radiogroup">
          {PARTY_DIFFICULTIES.map((d) => {
            const selected = d === value;
            const level = t.difficultyName[d].split(' · ')[1];
            return (
              <Pressable
                key={d}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                accessibilityLabel={t.difficultyName[d]}
                accessibilityHint={t.difficultyHint[d]}
                hitSlop={4}
                onPress={() => {
                  void Haptics.selectionAsync();
                  onChange(d);
                }}
                style={({ pressed }) => [
                  styles.chip,
                  selected && styles.tileSelected,
                  pressed && styles.pressed,
                ]}
              >
                {level ? (
                  <Text style={[styles.chipLevel, selected && styles.levelSelected]}>{level}</Text>
                ) : (
                  <Sparkles color={selected ? colors.gold : colors.primarySoft} size={18} />
                )}
              </Pressable>
            );
          })}
        </View>
        <Text variant="caption" align="center" color="textMuted" numberOfLines={2}>
          <Text variant="caption" color="textStrong" style={styles.nameSelected}>
            {t.difficultyName[value]}
          </Text>
          {` · ${t.difficultyHint[value]}`}
        </Text>
      </View>
    );
  }
  return (
    <View style={styles.wrap}>
      <View style={styles.grid} accessibilityRole="radiogroup">
        {PARTY_DIFFICULTIES.map((d) => {
          const selected = d === value;
          // «Principiante · A1» → nivel arriba, nombre abajo. «Automática» no tiene nivel.
          const [name, level] = t.difficultyName[d].split(' · ');
          return (
            <Pressable
              key={d}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              accessibilityLabel={t.difficultyName[d]}
              accessibilityHint={t.difficultyHint[d]}
              onPress={() => {
                void Haptics.selectionAsync();
                onChange(d);
              }}
              style={({ pressed }) => [
                styles.tile,
                selected && styles.tileSelected,
                pressed && styles.pressed,
              ]}
            >
              {level ? (
                <Text style={[styles.level, selected && styles.levelSelected]}>{level}</Text>
              ) : (
                <Sparkles color={selected ? colors.gold : colors.primarySoft} size={24} />
              )}
              <Text
                variant="caption"
                color={selected ? 'textStrong' : 'text'}
                style={selected && styles.nameSelected}
                numberOfLines={1}
              >
                {name}
              </Text>
              {selected ? (
                <View style={styles.check}>
                  <Check color={colors.onPrimary} size={12} strokeWidth={3} />
                </View>
              ) : null}
            </Pressable>
          );
        })}
      </View>
      <Text variant="caption" align="center" color="textMuted">
        {t.difficultyHint[value]}
      </Text>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    wrap: { gap: spacing.sm },
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    row: { flexDirection: 'row', gap: spacing.xs },
    chip: {
      flex: 1,
      height: 44,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radii.md,
      backgroundColor: colors.surface,
      borderWidth: 1.5,
      borderColor: colors.border,
    },
    chipLevel: { fontSize: 16, lineHeight: 20, fontWeight: '900', color: colors.primarySoft },
    tile: {
      // Tres por fila, como los idiomas.
      flexBasis: '30%',
      flexGrow: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 2,
      minHeight: 72,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.xs,
      borderRadius: radii.lg,
      backgroundColor: colors.surface,
      borderWidth: 1.5,
      borderColor: colors.border,
    },
    tileSelected: { borderColor: colors.primaryBright, backgroundColor: colors.surfaceHighlight },
    pressed: { opacity: 0.85, transform: [{ scale: 0.97 }] },
    level: { fontSize: 22, lineHeight: 28, fontWeight: '900', color: colors.primarySoft },
    levelSelected: { color: colors.gold },
    nameSelected: { fontWeight: '800' },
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
