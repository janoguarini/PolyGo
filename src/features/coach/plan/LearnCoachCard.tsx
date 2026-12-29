import { router } from 'expo-router';
import { Sparkles, X } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { MIN_TOUCH, Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';
import { coachMomentsStrings } from '@/i18n/screens/coachMoments';

import { PLAN_MINUTES } from './copy';
import { trackCoach, useSeen } from './events';
import { useLearnCard } from './learnCard';

/** Lo que el área de toque sobra de la línea visible, arriba y abajo. */
const INSET = spacing.xs;

/** Aprender, entre el encabezado y el camino: una línea, sólo si hoy hay algo para hacer. */
export function LearnCoachCard({ lessonsDone }: { lessonsDone: number }) {
  const styles = useStyles();
  const t = useStrings(coachMomentsStrings);
  const { visible, close, check } = useLearnCard(lessonsDone);
  useSeen('coach_card_shown', visible ? { place: 'learn' } : null);
  if (!visible) return null;

  // Dos botones hermanos: con lector de pantalla, la X no queda adentro de la tarjeta.
  return (
    <View style={styles.row}>
      <View style={styles.line} pointerEvents="none" />
      <Pressable
        accessibilityRole="button"
        onPress={() => {
          trackCoach('coach_card_tapped', { place: 'learn' });
          router.navigate('/practice');
        }}
        style={({ pressed }) => [styles.open, pressed && styles.pressed]}
      >
        <Sparkles color={colors.gold} size={16} />
        <Text variant="caption" color="textStrong" style={styles.label} numberOfLines={1}>
          {check ? t.learnCheck(check === 'ayer') : t.learnTitle(PLAN_MINUTES)}
        </Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t.learnClose}
        onPress={() => {
          trackCoach('coach_card_closed', { place: 'learn', paused: close() });
        }}
        style={({ pressed }) => [styles.close, pressed && styles.pressed]}
      >
        <X color={colors.textMuted} size={18} />
      </Pressable>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    // Se toca en MIN_TOUCH pero ocupa menos: el camino queda lo más despejado posible.
    row: { flexDirection: 'row', minHeight: MIN_TOUCH, marginVertical: -INSET },
    line: {
      position: 'absolute',
      top: INSET,
      bottom: INSET,
      left: 0,
      right: 0,
      borderRadius: radii.lg,
      backgroundColor: colors.surface,
    },
    open: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      paddingLeft: spacing.md,
    },
    label: { flex: 1 },
    close: { width: MIN_TOUCH, alignItems: 'center', justifyContent: 'center' },
    pressed: { opacity: 0.7 },
  }),
);
