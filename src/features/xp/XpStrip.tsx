import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { ProgressBar, Text, spacing, themedStyles } from '@/design-system';
import { useLocale, useStrings } from '@/i18n';

import { useXp } from './api';
import { LevelBadge } from './LevelBadge';
import { XP_BAR_COLORS } from './LevelProgress';
import { roadStrings } from './roadStrings';
import { xpOrStart } from './startingXp';
import { xpStrings } from './strings';

/**
 * El nivel global siempre a la vista en Aprender: tu rombo, la barra hasta el próximo y cuánto falta.
 * Fino a propósito (no le saca lugar al camino). Al tocarlo abre «Tu camino».
 */
export function XpStrip() {
  const styles = useStyles();
  const t = useStrings(xpStrings);
  const r = useStrings(roadStrings);
  const nf = new Intl.NumberFormat(useLocale());
  const xp = xpOrStart(useXp().data);
  // Cargando: reserva el alto para que el camino no salte.
  if (!xp) return <View style={styles.row} />;
  const maxed = xp.need === 0;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={
        maxed ? t.levelMaxA11y(xp.level) : t.levelA11y(xp.level, xp.into, xp.need, xp.remaining)
      }
      accessibilityHint={r.openHint}
      hitSlop={6}
      onPress={() => router.push('/levels')}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <LevelBadge level={xp.level} size={32} />
      <View style={styles.bar}>
        <ProgressBar
          key={xp.level}
          value={maxed ? 1 : xp.into / xp.need}
          height={9}
          colors={XP_BAR_COLORS}
        />
      </View>
      {maxed ? null : (
        <>
          <Text variant="caption" color="text" style={styles.left}>
            {t.rewardMissing(`${nf.format(xp.remaining)} XP`)}
          </Text>
          <LevelBadge level={xp.level + 1} size={28} locked />
        </>
      )}
    </Pressable>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, minHeight: 34 },
    pressed: { opacity: 0.75 },
    bar: { flex: 1 },
    left: { fontWeight: '700', fontVariant: ['tabular-nums'] },
  }),
);
