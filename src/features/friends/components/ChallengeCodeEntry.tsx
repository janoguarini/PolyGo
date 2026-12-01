import * as Haptics from 'expo-haptics';
import { useRef, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View, type TextInputInstance } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';

import { Text, colors, radii, spacing, themedStyles } from '@/design-system';
import { playSound } from '@/lib/sounds';

import { CHALLENGE_CODE_LENGTH, parseChallengeCode } from '../challengeCode';

/**
 * Seis casillas para el código del amigo. Encima va un campo invisible que recibe lo tipeado o pegado
 * (se puede pegar el mensaje entero: se queda con el código). Cada carácter entra con un rebote y una
 * vibración; al completar las seis, `onComplete` (entra solo, sin botón).
 */
export function ChallengeCodeEntry({
  onComplete,
  accessibilityLabel,
}: {
  onComplete: (code: string) => void;
  accessibilityLabel: string;
}) {
  const styles = useStyles();
  const input = useRef<TextInputInstance>(null);
  const [code, setCode] = useState('');
  const [focused, setFocused] = useState(true);

  const change = (raw: string) => {
    const next = parseChallengeCode(raw);
    if (next === code) return;
    if (next.length > code.length) void Haptics.selectionAsync();
    setCode(next);
    if (next.length === CHALLENGE_CODE_LENGTH) {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      playSound('correct');
      input.current?.blur();
      onComplete(next);
    }
  };

  return (
    <Pressable
      onPress={() => input.current?.focus()}
      accessible={false}
      style={styles.row}
      testID="challenge-code-boxes"
    >
      {Array.from({ length: CHALLENGE_CODE_LENGTH }, (_, i) => {
        const char = code[i];
        const active = focused && i === Math.min(code.length, CHALLENGE_CODE_LENGTH - 1);
        return (
          <View
            key={i}
            style={[styles.box, char ? styles.boxFilled : null, active && styles.boxActive]}
          >
            {char ? (
              <Animated.View key={`${i}-${char}`} entering={ZoomIn.springify().damping(12)}>
                <Text variant="display" color="textStrong" style={styles.char}>
                  {char}
                </Text>
              </Animated.View>
            ) : null}
          </View>
        );
      })}
      <TextInput
        ref={input}
        value={code}
        onChangeText={change}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        autoFocus
        autoCapitalize="characters"
        autoCorrect={false}
        autoComplete="off"
        spellCheck={false}
        keyboardType="default"
        returnKeyType="go"
        caretHidden
        accessibilityLabel={accessibilityLabel}
        // Invisible pero tocable: mantener presionado permite pegar.
        style={styles.hiddenInput}
      />
    </Pressable>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    row: { flexDirection: 'row', gap: spacing.sm, justifyContent: 'center' },
    box: {
      flex: 1,
      maxWidth: 54,
      aspectRatio: 0.82,
      borderRadius: radii.md,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.inset,
      borderWidth: 2,
      borderColor: colors.border,
    },
    boxFilled: { borderColor: colors.primary, backgroundColor: 'rgba(124, 58, 237, 0.18)' },
    boxActive: { borderColor: colors.gold },
    char: { fontSize: 28, lineHeight: 34 },
    hiddenInput: {
      ...StyleSheet.absoluteFill,
      color: 'transparent',
      opacity: 0.02,
      fontSize: 1,
    },
  }),
);
