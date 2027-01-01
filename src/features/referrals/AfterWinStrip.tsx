import { LinearGradient } from 'expo-linear-gradient';
import { ChevronRight, Gift, X } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { MIN_TOUCH, Text, calmEnter, palette, radii, spacing } from '@/design-system';
import { starChestStrings } from '@/features/starChests/strings';
import { useStrings } from '@/i18n';
import { inviteFriendsStrings } from '@/i18n/screens/invite-friends';

/** Alto de la tira: una sola fila. */
export const AFTER_WIN_HEIGHT = 48;

/** «¡Ganaste! ¿Tus amigos te ganan?»: abre Invitar amigos. */
export function AfterWinStrip({
  onOpen,
  onClose,
  narrow = false,
}: {
  onOpen: () => void;
  onClose: () => void;
  /** Dentro de la tarjeta hay menos ancho: sin la flecha, para que entre el texto. */
  narrow?: boolean;
}) {
  const s = useStrings(inviteFriendsStrings);
  const close = useStrings(starChestStrings).close;
  const calm = useReducedMotion();
  return (
    <Animated.View entering={calm ? undefined : calmEnter(0)} testID="after-win">
      <LinearGradient
        colors={['#FFE27A', palette.gold400, '#F59E0B']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.strip}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={s.afterWin}
          onPress={onOpen}
          style={({ pressed }) => [styles.open, pressed && styles.pressed]}
        >
          <Gift color={palette.ink900} size={20} strokeWidth={2.4} />
          <Text style={styles.text} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
            {s.afterWin}
          </Text>
          {narrow ? null : <ChevronRight color={palette.ink900} size={18} strokeWidth={2.6} />}
        </Pressable>
        <View style={styles.line} />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={close}
          onPress={onClose}
          style={({ pressed }) => [styles.close, pressed && styles.pressed]}
        >
          <X color={palette.ink900} size={20} strokeWidth={2.6} />
        </Pressable>
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  strip: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: AFTER_WIN_HEIGHT,
    borderRadius: radii.lg,
  },
  open: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: AFTER_WIN_HEIGHT,
    paddingLeft: spacing.md,
    paddingRight: spacing.xs,
  },
  text: { flex: 1, fontSize: 15, lineHeight: 20, fontWeight: '800', color: palette.ink900 },
  line: { width: 1, height: 22, backgroundColor: 'rgba(26,16,64,0.25)' },
  close: {
    width: MIN_TOUCH,
    minHeight: AFTER_WIN_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.7 },
});
