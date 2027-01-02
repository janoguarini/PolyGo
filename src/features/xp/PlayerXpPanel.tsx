import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { calmEnter, ProgressBar, Text, spacing, themedStyles } from '@/design-system';
import { useLocale, useStrings } from '@/i18n';

import type { XpState } from './api';
import { LevelBadge } from './LevelBadge';
import { roadStrings } from './roadStrings';
import { xpStrings } from './strings';
import { XP_BAR_COLORS } from './LevelProgress';

/**
 * Nivel del jugador, en la franja de abajo de su tarjeta: el distintivo, «Nivel 12», lo que falta y la
 * barra. Un solo número de XP a propósito: antes decía lo mismo de tres formas. Sólo presentación: los mismos datos y reglas que `LevelProgress` (mismo `XpState`,
 * misma condición para el «+XP» recién ganado y la misma etiqueta PREVIEW en el modo de QA).
 * Va siempre sobre la tarjeta del jugador (oscura): colores claros fijos en ambos temas.
 * `onPress`: en tu Perfil abre «Tu camino»; en el perfil de otra persona no se toca.
 * `xp` undefined = cargando (reserva el alto); null = el servidor todavía no tiene XP: no se muestra.
 */
export function PlayerXpPanel({
  xp,
  onPress,
}: {
  xp: XpState | null | undefined;
  onPress?: () => void;
}) {
  const styles = useStyles();
  const reduceMotion = useReducedMotion();
  const t = useStrings(xpStrings);
  const r = useStrings(roadStrings);
  const nf = new Intl.NumberFormat(useLocale());
  if (xp === null) return null;
  if (xp === undefined) return <View style={styles.placeholder} />;
  const maxed = xp.need === 0;
  const ratio = maxed ? 1 : xp.into / xp.need;
  const gained = !xp.initial && xp.granted_total > 0 ? xp.granted_total : 0;
  return (
    <Pressable
      disabled={!onPress}
      onPress={onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityHint={onPress ? r.openHint : undefined}
      hitSlop={spacing.md}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
      accessibilityLabel={
        maxed ? t.levelMaxA11y(xp.level) : t.levelA11y(xp.level, xp.into, xp.need, xp.remaining)
      }
    >
      <LevelBadge level={xp.level} size={42} />
      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text variant="bodyStrong" style={styles.level} numberOfLines={1}>
            {t.level(xp.level)}
          </Text>
          {xp.preview ? (
            <View style={styles.previewTag} accessibilityLabel={t.sampleData}>
              <Text variant="caption" style={styles.previewText}>
                PREVIEW
              </Text>
            </View>
          ) : null}
          {gained ? (
            <Animated.View
              // Una ganancia nueva vuelve a animar la entrada.
              key={`${xp.total}`}
              entering={reduceMotion ? undefined : calmEnter()}
              style={styles.gain}
            >
              <Text variant="caption" style={styles.gainText}>
                +{nf.format(gained)} XP
              </Text>
            </Animated.View>
          ) : null}
          <Text variant="caption" style={styles.left} numberOfLines={1}>
            {maxed ? t.maxReached : t.toGo(nf.format(xp.remaining))}
          </Text>
        </View>
        <ProgressBar key={xp.level} value={ratio} height={10} colors={XP_BAR_COLORS} />
      </View>
    </Pressable>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
    pressed: { opacity: 0.75 },
    body: { flex: 1, minWidth: 0, gap: spacing.xs },
    titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    level: { color: '#FFFFFF' },
    left: { flex: 1, textAlign: 'right', color: '#DDD6FE', fontVariant: ['tabular-nums'] },
    gain: {
      paddingHorizontal: spacing.xs + 2,
      borderRadius: 999,
      backgroundColor: 'rgba(251, 191, 36, 0.2)',
      borderWidth: 1,
      borderColor: 'rgba(251, 191, 36, 0.75)',
    },
    gainText: { color: '#FDE68A', fontWeight: '800', fontVariant: ['tabular-nums'] },
    // Naranja sólido con texto oscuro, como en `LevelProgress`.
    previewTag: {
      paddingHorizontal: spacing.xs + 2,
      borderRadius: 999,
      backgroundColor: '#FB923C',
    },
    previewText: { color: '#1C0A00', fontWeight: '900', letterSpacing: 0.5 },
    placeholder: { height: 42 },
  }),
);
