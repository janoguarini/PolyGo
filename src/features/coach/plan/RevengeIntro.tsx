import { useEffect, useRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { calmEnter, Screen, Text, colors, spacing, themedStyles } from '@/design-system';
import { FramedAvatar } from '@/features/cosmetics/FramedAvatar';
import { useStrings } from '@/i18n';
import { coachGameStrings } from '@/i18n/screens/coachGame';
import { playSound } from '@/lib/sounds';
import { useScreenReader } from '@/lib/useScreenReader';

export const REVENGE_MS = 1500;

/** «Revancha contra Lucas»: una pantalla corta antes de sus errores de esa partida. Tocar la saltea. */
export function RevengeIntro({
  rival,
  avatarId,
  count,
  color,
  onDone,
}: {
  rival: string | null;
  avatarId: string | undefined;
  count: number;
  color: string;
  onDone: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(coachGameStrings);
  const reduced = useReducedMotion();
  const reader = useScreenReader();
  const latest = useRef(onDone);
  useEffect(() => {
    latest.current = onDone;
  });
  useEffect(() => playSound('streak1'), []);
  // Con lector de pantalla no se va sola: espera el toque.
  useEffect(() => {
    if (reader) return;
    const timer = setTimeout(() => latest.current(), REVENGE_MS);
    return () => clearTimeout(timer);
  }, [reader]);
  const title = t.revenge(rival);
  return (
    <Screen edges={['top', 'bottom']} scroll={false} contentStyle={styles.fill}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${title}. ${t.revengeSub(count)}`}
        accessibilityHint={t.skip}
        onPress={onDone}
        style={styles.fill}
      >
        <Animated.View entering={reduced ? undefined : calmEnter()} style={styles.center}>
          <View style={[styles.ring, { borderColor: color }]}>
            {avatarId ? (
              <FramedAvatar avatarId={avatarId} size={112} frameId={null} />
            ) : (
              <Text variant="display" color="textStrong">
                {(rival ?? '?').trim().slice(0, 1).toLocaleUpperCase()}
              </Text>
            )}
          </View>
          <Text variant="title" color="textStrong" align="center">
            {title}
          </Text>
          <Text color="text" align="center">
            {t.revengeSub(count)}
          </Text>
        </Animated.View>
      </Pressable>
    </Screen>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    fill: { flex: 1 },
    center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.md },
    ring: {
      width: 128,
      height: 128,
      borderRadius: 64,
      borderWidth: 4,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surface,
    },
  }),
);
