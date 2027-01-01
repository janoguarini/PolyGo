import { Flame, X } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { MIN_TOUCH, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';
import { learnStrings } from '@/i18n/screens/learn';

import { daysLabel } from '../streak';

/** «Perdiste tu racha»: tocarlo lleva a recuperarla; la X lo cierra. */
export function StreakLostBanner({
  days,
  onOpen,
  onClose,
}: {
  days: number;
  onOpen: () => void;
  onClose: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(learnStrings);
  // Dos botones hermanos: con lector de pantalla, la X no queda adentro del aviso.
  return (
    <View style={styles.card}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t.lostStreakA11y(daysLabel(days))}
        onPress={onOpen}
        style={({ pressed }) => [styles.open, pressed && styles.pressed]}
      >
        <Flame color={colors.streak} size={22} />
        <View style={styles.text}>
          <Text variant="bodyStrong" color="streak">
            {t.lostStreak(daysLabel(days))}
          </Text>
          <Text variant="caption">{t.recoverable}</Text>
        </View>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t.closeNotice}
        onPress={onClose}
        style={({ pressed }) => [styles.close, pressed && styles.pressed]}
      >
        <X color={colors.textMuted} size={20} />
      </Pressable>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    card: {
      flexDirection: 'row',
      borderRadius: radii.md,
      borderWidth: 1,
      borderColor: colors.streak,
      backgroundColor: colors.surfaceRaised,
    },
    open: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      paddingVertical: spacing.md,
      paddingLeft: spacing.md,
    },
    text: { flex: 1 },
    close: {
      width: MIN_TOUCH,
      minHeight: MIN_TOUCH,
      alignItems: 'center',
      justifyContent: 'center',
    },
    pressed: { opacity: 0.7 },
  }),
);
