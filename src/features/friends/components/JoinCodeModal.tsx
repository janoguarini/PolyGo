import { KeyRound } from 'lucide-react-native';
import { KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated, { ZoomIn, useReducedMotion } from 'react-native-reanimated';

import { Button, Text, colors, radii, spacing, themedStyles } from '@/design-system';

import { ChallengeCodeEntry } from './ChallengeCodeEntry';

/**
 * «Tengo un código»: una caja centrada encima de la pantalla (no se desplaza la de atrás). Se abre con
 * el teclado listo; al completar las seis casillas entra solo. Tocar afuera o «Cancelar» la cierra.
 * Con el teclado abierto, la caja sube para quedar a la vista.
 */
export function JoinCodeModal({
  visible,
  onClose,
  onComplete,
  title,
  hint,
  cancelLabel,
  boxesA11y,
}: {
  visible: boolean;
  onClose: () => void;
  onComplete: (code: string) => void;
  title: string;
  hint: string;
  cancelLabel: string;
  boxesA11y: string;
}) {
  const styles = useStyles();
  const reduceMotion = useReducedMotion();
  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.backdrop}>
          {/* Tocar afuera cierra (detrás de la caja, sin taparla). */}
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel={cancelLabel}
          />
          <Animated.View
            entering={reduceMotion ? undefined : ZoomIn.duration(200)}
            style={styles.box}
            accessibilityViewIsModal
          >
            <View style={styles.icon}>
              <KeyRound color={colors.gold} size={26} />
            </View>
            <Text variant="heading" color="textStrong" align="center">
              {title}
            </Text>
            {visible ? (
              <ChallengeCodeEntry onComplete={onComplete} accessibilityLabel={boxesA11y} />
            ) : null}
            <Text variant="caption" align="center">
              {hint}
            </Text>
            <Button label={cancelLabel} variant="ghost" onPress={onClose} />
          </Animated.View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    flex: { flex: 1 },
    backdrop: {
      flex: 1,
      backgroundColor: colors.overlay,
      justifyContent: 'center',
      padding: spacing.lg,
    },
    box: {
      gap: spacing.md,
      alignItems: 'stretch',
      padding: spacing.lg,
      borderRadius: radii.xl,
      backgroundColor: colors.surfaceRaised,
      borderWidth: 1.5,
      borderColor: colors.gold,
    },
    icon: {
      alignSelf: 'center',
      width: 56,
      height: 56,
      borderRadius: 28,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(245, 197, 66, 0.14)',
      borderWidth: 1,
      borderColor: 'rgba(245, 197, 66, 0.4)',
    },
  }),
);
