import { useEffect, useSyncExternalStore } from 'react';
import { AccessibilityInfo, Platform, StyleSheet, View } from 'react-native';
import Animated, { FadeOut } from 'react-native-reanimated';

import { calmEnter, Text, colors, radii, spacing, themedStyles } from '@/design-system';

import { usePlanCopy } from './copy';

const VISIBLE_MS = 4000;
let shown = false;
const listeners = new Set<() => void>();
const set = (value: boolean) => {
  shown = value;
  listeners.forEach((l) => l());
};
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};

/** Tocó Empezar y ese día ya no era el que tocaba: se dice al volver a la pestaña. */
export const announceUpdated = () => set(true);

export function UpdatedNotice() {
  const styles = useStyles();
  const text = usePlanCopy().updated;
  const visible = useSyncExternalStore(
    subscribe,
    () => shown,
    () => false,
  );
  useEffect(() => {
    if (!visible) return;
    // En Android lo lee accessibilityLiveRegion.
    if (Platform.OS === 'ios') AccessibilityInfo.announceForAccessibility(text);
    const timer = setTimeout(() => set(false), VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [visible, text]);
  if (!visible) return null;
  return (
    <View pointerEvents="none" style={styles.wrap}>
      <Animated.View
        entering={calmEnter()}
        exiting={FadeOut.duration(200)}
        style={styles.notice}
        accessibilityLiveRegion="polite"
      >
        <Text color="textStrong" align="center">
          {text}
        </Text>
      </Animated.View>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    wrap: {
      position: 'absolute',
      left: spacing.lg,
      right: spacing.lg,
      bottom: spacing.lg,
      alignItems: 'center',
    },
    notice: {
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      borderRadius: radii.lg,
      borderWidth: 1.5,
      borderColor: colors.primaryBright,
      backgroundColor: colors.surfaceRaised,
    },
  }),
);
