import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ProgressBar, Text, colors, gradients, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';

import { nearness, type Medal } from '../families';
import { medalStrings } from '../medalStrings';
import { useMedalText } from '../medalText';
import { FamilyBadge } from './AchievementBadge';
import { MedalName, useFewColumns } from './Medals';
import { MedalSheet } from './MedalSheet';

const MEDAL = 78;
const GAP = spacing.sm;
const PADDING = spacing.sm;

/** «Ver todos»: las medallas en tres columnas (dos si no entran). Tocar una abre su hoja. */
export function MedalGrid({
  medals,
  theirs = false,
}: {
  medals: readonly Medal[];
  theirs?: boolean;
}) {
  const styles = useStyles();
  const t = useStrings(medalStrings);
  const text = useMedalText();
  const columns = useFewColumns() ? 2 : 3;
  const [width, setWidth] = useState(0);
  const [open, setOpen] = useState<Medal | null>(null);
  const cell = Math.floor((width - GAP * (columns - 1)) / columns);
  const status = (m: Medal) =>
    m.value === null
      ? text.got(m)
      : m.next
        ? t.of(text.number(m.value), text.number(m.next.threshold))
        : t.complete;
  return (
    <View
      testID="medal-grid"
      style={styles.grid}
      onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
    >
      {width > 0
        ? medals.map((m) => (
            <Pressable
              key={m.family.metric}
              accessibilityRole="button"
              accessibilityLabel={`${text.title(m.family)}: ${status(m)}`}
              onPress={() => setOpen(m)}
              style={({ pressed }) => [styles.cell, { width: cell }, pressed && styles.pressed]}
            >
              <FamilyBadge family={m.family} level={m.level} size={MEDAL} />
              <View style={styles.name}>
                <MedalName name={text.title(m.family)} width={cell - PADDING * 2} size={14} />
              </View>
              <Text variant="caption" align="center" style={styles.status}>
                {status(m)}
              </Text>
              {m.value !== null && m.next ? (
                <View style={styles.bar}>
                  <ProgressBar value={nearness(m)} height={6} colors={gradients.gold} />
                </View>
              ) : null}
            </Pressable>
          ))
        : null}
      <MedalSheet medal={open} onClose={() => setOpen(null)} theirs={theirs} />
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP },
    cell: {
      alignItems: 'center',
      gap: 3,
      paddingVertical: spacing.md,
      paddingHorizontal: PADDING - 1,
      borderRadius: 18,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    pressed: { opacity: 0.8 },
    // Dos renglones siempre: las barras de una fila quedan a la misma altura.
    name: { minHeight: 36, justifyContent: 'center', marginTop: spacing.xs },
    status: { lineHeight: 17, fontVariant: ['tabular-nums'] },
    bar: { alignSelf: 'stretch', marginTop: 6 },
  }),
);
