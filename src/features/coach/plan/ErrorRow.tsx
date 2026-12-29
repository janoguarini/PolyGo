import { Lock } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { getInterfaceLanguage, LOCALES } from '@/i18n';

import type { CoachError, CoachState } from './api';
import { usePlanCopy } from './copy';

const STATE_COLOR = ['streak', 'gold', 'success'] as const;

export function StateChip({ state }: { state: CoachState }) {
  const styles = useStyles();
  const t = usePlanCopy();
  return (
    <View style={[styles.chip, { borderColor: colors[STATE_COLOR[state]] }]}>
      <Text variant="caption" color={STATE_COLOR[state]} style={styles.bold}>
        {t.states[state]}
      </Text>
    </View>
  );
}

export const shortDate = (iso: string) =>
  new Date(iso.length === 10 ? `${iso}T12:00:00` : iso).toLocaleDateString(
    LOCALES[getInterfaceLanguage()],
    { day: 'numeric', month: 'short' },
  );

/** Un error suyo: qué puso, qué era, y de dónde salió. Bloqueado: sólo contra quién fue. */
export function ErrorRow({ error, chip = false }: { error: CoachError; chip?: boolean }) {
  const styles = useStyles();
  const t = usePlanCopy();
  if (error.locked) {
    return (
      <View style={[styles.row, styles.lockedRow]}>
        <Lock color={colors.textMuted} size={18} />
        <Text color="text" style={styles.flex}>
          {t.lockedItem(error.opponent ?? null)}
        </Text>
      </View>
    );
  }
  const where =
    error.origin === 'ranked'
      ? t.vs(error.opponent ?? null)
      : // Una palabra ya estudiada que sólo falló con el Coach no lleva fecha.
        error.origin === 'coach' || (error.origin === 'word' && !error.failed_at)
        ? t.title
        : t.inLesson(error.lesson_title ?? null);
  // Una palabra: «house = casa». Una frase o una consigna («¿Qué muestra la imagen?»): la correcta.
  const word =
    error.prompt &&
    (error.kind === 'word' ||
      (!(error.expected ?? '').trim().includes(' ') &&
        error.kind !== 'fill_blank' &&
        !/[?？:]\s*$|___/.test(error.prompt)));
  return (
    <View style={styles.row}>
      <View style={styles.flex}>
        {error.given && error.given !== error.expected ? (
          <Text color="textMuted">
            {t.youPut}: <Text style={styles.wrong}>{error.given}</Text>
          </Text>
        ) : null}
        <Text variant="bodyStrong" color="textStrong">
          {word ? `${error.prompt} = ${error.expected}` : error.expected}
        </Text>
        <Text variant="caption">
          {where}
          {error.failed_at ? ` · ${shortDate(error.failed_at)}` : ''}
        </Text>
      </View>
      {chip ? <StateChip state={error.state} /> : null}
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingVertical: spacing.md,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.border,
    },
    lockedRow: { opacity: 0.8 },
    flex: { flex: 1, gap: spacing.xxs },
    wrong: { color: colors.danger, textDecorationLine: 'line-through' },
    chip: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: radii.pill,
      borderWidth: 1,
    },
    bold: { fontWeight: '700' },
  }),
);
