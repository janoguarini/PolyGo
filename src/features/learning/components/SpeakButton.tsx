import { Turtle, Volume2 } from 'lucide-react-native';
import { Pressable, StyleSheet } from 'react-native';

import { MIN_TOUCH, colors, radii, themedStyles } from '@/design-system';
import { useStrings } from '@/i18n';

import { speak } from '../speech';
import { speakStrings } from '../strings';

/** Parlante de pronunciación; con `slow`, la tortuga que repite despacio. */
export function SpeakButton({
  text,
  size = 'md',
  slow = false,
  onPlay,
}: {
  text: string;
  size?: 'md' | 'lg';
  slow?: boolean;
  onPlay?: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(speakStrings);
  const dimension = size === 'lg' ? 88 : MIN_TOUCH;
  const Icon = slow ? Turtle : Volume2;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={slow ? t.slow : t.normal}
      onPress={() => {
        speak(text, { slow });
        onPlay?.();
      }}
      hitSlop={8}
      style={({ pressed }) => [
        styles.button,
        { width: dimension, height: dimension, borderRadius: size === 'lg' ? radii.xl : radii.md },
        pressed && styles.pressed,
      ]}
    >
      <Icon color={colors.info} size={size === 'lg' ? 40 : 22} />
    </Pressable>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    button: {
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surfaceRaised,
      borderWidth: 1,
      borderColor: colors.borderStrong,
    },
    pressed: { opacity: 0.8, transform: [{ scale: 0.96 }] },
  }),
);
