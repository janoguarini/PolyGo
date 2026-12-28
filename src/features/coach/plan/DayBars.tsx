import { StyleSheet, View } from 'react-native';
import Animated, { ZoomIn, ReduceMotion } from 'react-native-reanimated';

import { colors, radii, themedStyles } from '@/design-system';

/** Las 7 barritas de la semana: hechas, la de hoy y las que faltan. `justDone`: la que acaba de sumar. */
export function DayBars({
  done,
  current,
  justDone,
  label,
}: {
  done: number;
  current: number | null;
  justDone?: number;
  label: string;
}) {
  const styles = useStyles();
  return (
    <View style={styles.row} accessible accessibilityRole="progressbar" accessibilityLabel={label}>
      {Array.from({ length: 7 }, (_, i) => {
        const day = i + 1;
        const filled = day <= done;
        return (
          <View key={day} style={[styles.bar, day === current && !filled && styles.current]}>
            {filled ? (
              <Animated.View
                entering={
                  day === justDone
                    ? ZoomIn.delay(500).duration(400).reduceMotion(ReduceMotion.System)
                    : undefined
                }
                style={styles.fill}
              />
            ) : null}
          </View>
        );
      })}
    </View>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    row: { flexDirection: 'row', gap: 6, alignSelf: 'stretch' },
    bar: {
      flex: 1,
      height: 8,
      borderRadius: radii.pill,
      backgroundColor: colors.inset,
      overflow: 'hidden',
    },
    current: { borderWidth: 1.5, borderColor: colors.gold },
    fill: { flex: 1, borderRadius: radii.pill, backgroundColor: colors.gold },
  }),
);
