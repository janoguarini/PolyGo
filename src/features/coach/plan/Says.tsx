import { StyleSheet, View } from 'react-native';

import {
  Mascot,
  Text,
  type MascotPose,
  colors,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';

/** El Coach habla. El texto se arma con datos de la persona (voice.ts); si no hay dato, no se muestra. */
export function Says({ text, pose = 'pointUp' }: { text: string; pose?: MascotPose }) {
  const styles = useStyles();
  return (
    <View style={styles.row} accessible accessibilityLabel={text}>
      <Mascot pose={pose} height={64} />
      <View style={styles.bubble}>
        <Text color="textStrong">{text}</Text>
      </View>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, alignSelf: 'stretch' },
    bubble: {
      flex: 1,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      borderRadius: radii.xl,
      borderBottomLeftRadius: 4,
      backgroundColor: colors.surface,
    },
  }),
);
