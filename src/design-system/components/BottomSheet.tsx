import { LinearGradient } from 'expo-linear-gradient';
import { X } from 'lucide-react-native';
import { useEffect, useRef, type ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import Animated, { SlideInDown, useReducedMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { themedStyles } from '../theme';
import { MIN_TOUCH, colors, spacing } from '../tokens';

/**
 * Hoja que sube desde abajo sobre la pantalla. Se cierra con la cruz, tocando afuera o con atrás; si el
 * contenido no entra, se desplaza adentro. Con «Reducir movimiento» aparece sin subir.
 */
export function BottomSheet({
  visible,
  onClose,
  onClosed,
  closeLabel,
  avoidKeyboard = false,
  children,
}: {
  visible: boolean;
  onClose: () => void;
  /**
   * Cuando la hoja ya terminó de cerrarse. Para abrir otra capa después: iOS no presenta un Modal
   * mientras otro se está cerrando.
   */
  onClosed?: () => void;
  closeLabel: string;
  /** Con un campo para escribir: la hoja sube con el teclado. */
  avoidKeyboard?: boolean;
  children: ReactNode;
}) {
  const styles = useStyles();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const reduceMotion = useReducedMotion();

  // Android no manda onDismiss: ahí la ventana se saca en el mismo cambio que la oculta.
  const shown = useRef(visible);
  useEffect(() => {
    const justClosed = shown.current && !visible;
    shown.current = visible;
    if (justClosed && Platform.OS === 'android') onClosed?.();
  }, [visible, onClosed]);

  return (
    <Modal
      transparent
      visible={visible}
      animationType={reduceMotion ? 'none' : 'fade'}
      onRequestClose={onClose}
      onDismiss={onClosed}
    >
      <KeyboardAvoidingView
        enabled={avoidKeyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.backdrop}
        accessibilityViewIsModal
      >
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessible={false}
          importantForAccessibility="no"
        />
        <Animated.View
          entering={reduceMotion ? undefined : SlideInDown.duration(280)}
          style={[styles.sheet, { maxHeight: height * 0.92 }]}
        >
          <LinearGradient
            colors={[colors.brandSolid, colors.surfaceRaised]}
            locations={[0, 0.45]}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.grip} />
          <ScrollView
            bounces={false}
            contentContainerStyle={[
              styles.content,
              { paddingBottom: Math.max(insets.bottom, spacing.lg) + spacing.md },
            ]}
          >
            {children}
          </ScrollView>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={closeLabel}
            onPress={onClose}
            style={styles.close}
          >
            <X color={colors.textMuted} size={22} />
          </Pressable>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: colors.overlay },
    sheet: {
      width: '100%',
      maxWidth: 560,
      alignSelf: 'center',
      borderTopLeftRadius: 28,
      borderTopRightRadius: 28,
      borderTopWidth: 1,
      borderColor: colors.brandBorder,
      backgroundColor: colors.surfaceRaised,
      overflow: 'hidden',
    },
    grip: {
      alignSelf: 'center',
      width: 40,
      height: 5,
      marginTop: 10,
      borderRadius: 3,
      backgroundColor: colors.borderStrong,
    },
    content: { gap: 14, paddingTop: 14, paddingHorizontal: 20 },
    close: {
      position: 'absolute',
      top: spacing.md,
      right: spacing.md,
      width: MIN_TOUCH,
      height: MIN_TOUCH,
      alignItems: 'center',
      justifyContent: 'center',
    },
  }),
);
