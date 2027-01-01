import { StyleSheet, View } from 'react-native';

import { Text, spacing, themedStyles } from '@/design-system';

/** «+20 XP»: lo que da una lección, en su botón o en su ficha. */
export function XpPill({ amount }: { amount: number }) {
  const styles = useStyles();
  return (
    <View style={styles.pill}>
      <Text style={styles.text}>+{amount} XP</Text>
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    pill: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xxs,
      borderRadius: 999,
      backgroundColor: '#4C1D95',
    },
    text: { color: '#FFE38A', fontSize: 14, lineHeight: 18, fontWeight: '800' },
  }),
);
