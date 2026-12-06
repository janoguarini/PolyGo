import { KeyRound } from 'lucide-react-native';
import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import Animated, { ZoomIn, useReducedMotion } from 'react-native-reanimated';

import { Button, Text, colors, radii, spacing, themedStyles } from '@/design-system';

import { ChallengeCodeEntry } from './ChallengeCodeEntry';

/**
 * «Tengo un código»: una caja centrada encima de la pantalla (no se desplaza la de atrás). Se abre con
 * el teclado listo; al completar las seis casillas entra solo. Tocar afuera o «Cancelar» la cierra.
 * Con el teclado abierto, la caja sube para quedar a la vista.
 *
 * `onComplete` comprueba el código antes de ir a ningún lado: si devuelve `false` (nadie lo creó), la
 * caja queda abierta con «Ese código no es válido», las casillas en rojo, y al tocar una letra se
 * borra y se vuelve a escribir.
 */
export function JoinCodeModal({
  visible,
  onClose,
  onComplete,
  title,
  hint,
  invalidLabel,
  cancelLabel,
  boxesA11y,
}: {
  visible: boolean;
  onClose: () => void;
  onComplete: (code: string) => Promise<boolean> | boolean | void;
  title: string;
  hint: string;
  invalidLabel: string;
  cancelLabel: string;
  boxesA11y: string;
}) {
  const styles = useStyles();
  const reduceMotion = useReducedMotion();
  const [checking, setChecking] = useState(false);
  const [invalid, setInvalid] = useState(false);
  // Cada vez que se cierra o el código no sirve, las casillas vuelven vacías.
  const [entryKey, setEntryKey] = useState(0);
  // Al cerrar, la próxima vez abre limpia.
  const close = () => {
    setChecking(false);
    setInvalid(false);
    onClose();
  };
  const complete = async (code: string) => {
    setChecking(true);
    let ok: boolean | void = true;
    try {
      ok = await onComplete(code);
    } finally {
      setChecking(false);
    }
    if (ok === false) {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setInvalid(true);
      setEntryKey((k) => k + 1);
    }
  };
  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={close}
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
            onPress={close}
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
              <ChallengeCodeEntry
                key={entryKey}
                onComplete={(code) => void complete(code)}
                onType={() => setInvalid(false)}
                invalid={invalid}
                accessibilityLabel={boxesA11y}
              />
            ) : null}
            {checking ? (
              <ActivityIndicator color={colors.gold} />
            ) : invalid ? (
              <Text
                variant="caption"
                align="center"
                style={styles.invalid}
                accessibilityLiveRegion="assertive"
                accessibilityRole="alert"
              >
                {invalidLabel}
              </Text>
            ) : (
              <Text variant="caption" align="center">
                {hint}
              </Text>
            )}
            <Button label={cancelLabel} variant="ghost" onPress={close} />
          </Animated.View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    flex: { flex: 1 },
    invalid: { color: colors.danger, fontWeight: '800' },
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
