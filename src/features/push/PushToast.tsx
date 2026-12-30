import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeOutUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { calmEnter, Text, colors, radii, spacing, themedStyles } from '@/design-system';

const VISIBLE_MS = 2600;
let listener: ((text: string) => void) | null = null;

/** «Listo, te avisamos 🦊»: arriba de todo, después de aceptar los avisos. */
export const announcePush = (text: string) => listener?.(text);

export function PushToast() {
  const styles = useStyles();
  const insets = useSafeAreaInsets();
  const [text, setText] = useState<string | null>(null);
  useEffect(() => {
    listener = setText;
    return () => {
      listener = null;
    };
  }, []);
  useEffect(() => {
    if (!text) return;
    const id = setTimeout(() => setText(null), VISIBLE_MS);
    return () => clearTimeout(id);
  }, [text]);

  if (!text) return null;
  return (
    <View pointerEvents="none" style={[styles.wrap, { top: insets.top + spacing.sm }]}>
      <Animated.View
        entering={calmEnter()}
        exiting={FadeOutUp.duration(200)}
        style={styles.toast}
        accessible
        accessibilityLiveRegion="polite"
        accessibilityLabel={text}
      >
        <Text variant="bodyStrong" color="success" align="center">
          {text}
        </Text>
      </Animated.View>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    wrap: { position: 'absolute', left: spacing.lg, right: spacing.lg, zIndex: 100 },
    toast: {
      paddingVertical: 14,
      paddingHorizontal: spacing.lg,
      borderRadius: radii.xl,
      backgroundColor: colors.surfaceRaised,
      borderWidth: 1.5,
      borderColor: colors.success,
      elevation: 8,
    },
  }),
);
