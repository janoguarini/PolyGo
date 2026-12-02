import { StyleSheet, View } from 'react-native';

import type { CoachPattern } from '@shared/coachPatterns';

import { Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';
import { coachPatternStrings } from '@/i18n/screens/coachPatterns';

/** Color de cada puesto (1.º, 2.º, 3.º): el mismo orden de prioridad que el resto del Coach. */
const RANK = ['#FB7185', '#FB923C', '#A78BFA'] as const;

/**
 * Un patrón detectado: qué hace mal (título), cuántas veces, la regla y SU ejemplo real
 * («Escribiste… → Correcto…»). Es lo que tiene que hacer sentir que el Coach «te lee».
 */
export function PatternCard({ pattern, index }: { pattern: CoachPattern; index: number }) {
  const styles = useStyles();
  const t = useStrings(coachPatternStrings);
  const color = RANK[index] ?? RANK[2];
  const example = pattern.examples.find(
    (e) =>
      e.givenText.trim() && e.expectedText.trim() && e.givenText.trim() !== e.expectedText.trim(),
  );
  return (
    <View style={[styles.card, { borderLeftColor: color }]}>
      <View style={styles.top}>
        <Text variant="bodyStrong" color="textStrong" style={styles.flex}>
          {pattern.title}
        </Text>
        <View style={[styles.times, { borderColor: color }]}>
          <Text variant="caption" style={[styles.timesText, { color }]}>
            {t.times(pattern.count)}
          </Text>
        </View>
      </View>
      {pattern.explain ? (
        <Text variant="caption" color="text">
          {pattern.explain}
        </Text>
      ) : null}
      {example ? (
        <View style={styles.example}>
          <Text variant="caption" color="textMuted">
            {t.youWrote}:{' '}
            <Text variant="caption" style={styles.wrong}>
              {example.givenText}
            </Text>
          </Text>
          <Text variant="caption" color="textMuted">
            {t.correct}:{' '}
            <Text variant="caption" style={styles.right}>
              {example.expectedText}
            </Text>
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    flex: { flex: 1 },
    card: {
      gap: spacing.xs,
      padding: spacing.md,
      borderRadius: radii.lg,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderLeftWidth: 4,
    },
    top: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
    times: {
      paddingHorizontal: spacing.sm,
      paddingVertical: 2,
      borderRadius: radii.pill,
      borderWidth: 1,
    },
    timesText: { fontWeight: '700' },
    example: {
      gap: 2,
      marginTop: spacing.xxs,
      padding: spacing.sm,
      borderRadius: radii.md,
      backgroundColor: colors.inset,
    },
    wrong: { color: colors.danger, textDecorationLine: 'line-through', fontWeight: '700' },
    right: { color: colors.success, fontWeight: '700' },
  }),
);
