import * as Haptics from 'expo-haptics';
import { CircleCheck, CircleX, Dices, Sparkles } from 'lucide-react-native';
import { useEffect } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { USERNAME_MAX, randomUsernames } from '@shared/profile';

import { Text, TextField, calmEnter, colors, radii, spacing, themedStyles } from '@/design-system';
import type { UsernameCheck } from '@/features/profile/useUsernameCheck';
import { useStrings } from '@/i18n';

import { signupStrings } from './strings';

/**
 * Nombre de jugador con comprobación en vivo: tilde verde si está libre; si ya existe, tres nombres
 * parecidos y libres para elegir con un toque. El dado pone otro al azar (si justo estuviera ocupado, lo
 * dice la misma comprobación).
 */
export function UsernameField({
  value,
  onChange,
  onRoll,
  check,
  submitError,
  onSubmit,
}: {
  value: string;
  onChange: (next: string) => void;
  /** Tocó el dado: nombre nuevo al azar. */
  onRoll: (name: string) => void;
  check: UsernameCheck;
  /** Error al enviar (red, o el nombre se ocupó justo antes): manda sobre el estado en vivo. */
  submitError?: string;
  onSubmit: () => void;
}) {
  const styles = useStyles();
  const { status, suggestions } = check;
  const t = useStrings(signupStrings);

  useEffect(() => {
    if (status === 'available')
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    if (status === 'taken')
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  }, [status, check.name]);

  const error =
    submitError ??
    (status === 'invalid'
      ? t.usernameRule
      : status === 'taken'
        ? t.usernameExists
        : status === 'error'
          ? t.usernameCheckFailed
          : undefined);

  const statusIcon =
    status === 'checking' ? (
      <ActivityIndicator color={colors.primarySoft} accessibilityLabel={t.usernameChecking} />
    ) : status === 'available' && !submitError ? (
      <Animated.View entering={calmEnter()} accessible accessibilityLabel={t.usernameAvailableA11y}>
        <CircleCheck color={colors.success} size={26} strokeWidth={2.5} />
      </Animated.View>
    ) : status === 'taken' || submitError ? (
      <View accessible accessibilityLabel={t.usernameUnavailableA11y}>
        <CircleX color={colors.danger} size={24} />
      </View>
    ) : null;

  const trailing = (
    <View style={styles.trailing} pointerEvents="box-none">
      <View pointerEvents="none">{statusIcon}</View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t.rollName}
        hitSlop={8}
        onPress={() => {
          void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          onRoll(randomUsernames(1)[0]!);
        }}
        style={({ pressed }) => [styles.dice, pressed && styles.pressed]}
      >
        <Dices color={colors.primarySoft} size={24} />
      </Pressable>
    </View>
  );

  return (
    <View style={styles.wrap}>
      <TextField
        label={t.usernameLabel}
        value={value}
        onChangeText={onChange}
        error={error}
        success={status === 'available' && !submitError}
        trailing={trailing}
        style={styles.input}
        // El aviso de «disponible» ocupa el lugar de la ayuda: escribir no corre nada para abajo.
        hint={status === 'available' && !submitError ? undefined : t.usernameHint}
        autoCapitalize="words"
        autoCorrect={false}
        maxLength={USERNAME_MAX}
        onSubmitEditing={onSubmit}
      />

      {status === 'available' && !submitError ? (
        <Animated.View entering={calmEnter()} style={styles.okRow}>
          <Text variant="caption" color="success" accessibilityLiveRegion="polite">
            {t.usernameAvailable(check.name ?? value)}
          </Text>
        </Animated.View>
      ) : null}

      {status === 'taken' && suggestions.length > 0 ? (
        <Animated.View entering={calmEnter()} style={styles.suggestions}>
          <View style={styles.suggestionsTitle}>
            <Sparkles color={colors.primarySoft} size={14} />
            <Text variant="caption" color="textMuted">
              {t.suggestionsTitle}
            </Text>
          </View>
          <View style={styles.chips}>
            {suggestions.map((s) => (
              <View key={s}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={t.useSuggestion(s)}
                  onPress={() => {
                    void Haptics.selectionAsync();
                    onChange(s);
                  }}
                  style={({ pressed }) => [styles.chip, pressed && styles.pressed]}
                >
                  <Text variant="bodyStrong" color="textStrong">
                    {s}
                  </Text>
                </Pressable>
              </View>
            ))}
          </View>
        </Animated.View>
      ) : null}
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    wrap: { gap: spacing.sm },
    // Lugar para el estado y el dado: un nombre largo no queda debajo.
    input: { paddingRight: 100 },
    trailing: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    dice: {
      width: 40,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: radii.md,
      backgroundColor: colors.surfaceRaised,
    },
    okRow: { flexDirection: 'row', alignItems: 'center' },
    suggestions: { gap: spacing.sm },
    suggestionsTitle: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    chip: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.sm,
      borderRadius: radii.pill,
      borderWidth: 1.5,
      borderColor: colors.brandBorder,
      backgroundColor: colors.surfaceRaised,
    },
    pressed: { opacity: 0.75, transform: [{ scale: 0.96 }] },
  }),
);
