import { StyleSheet, View } from 'react-native';

import { PolyCoin, Text, spacing } from '@/design-system';

/** «+30» con la moneda. */
export function PolyAmount({ amount, size = 17 }: { amount: number; size?: number }) {
  return (
    <View style={styles.row} accessible accessibilityLabel={`+${amount} Polys`}>
      <PolyCoin size={size} />
      <Text variant="bodyStrong" color="gold" style={styles.text}>
        +{amount}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  text: { fontWeight: '800', fontVariant: ['tabular-nums'] },
});
