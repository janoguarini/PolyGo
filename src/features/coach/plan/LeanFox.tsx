import { useIsFocused } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import { Mascot } from '@/design-system';

export const FOX_HEIGHT = 72;
/** El corte recto del cuerpo está al 80 % del alto: de ahí para abajo sólo cuelga la mano. */
const ABOVE = FOX_HEIGHT * 0.8;
const BELOW = FOX_HEIGHT - ABOVE;

/**
 * El zorro asomado al borde de arriba de la tarjeta, señalando hacia abajo. Al entrar a la pestaña sube desde
 * atrás del borde y después baja la mano. Va apoyado en el borde: `bottom` del contenedor es esa línea.
 */
export function LeanFox() {
  const reduced = useReducedMotion();
  const focused = useIsFocused();
  const body = useSharedValue(reduced ? 1 : 0);
  const hand = useSharedValue(reduced ? 1 : 0);
  useEffect(() => {
    if (reduced) {
      body.set(1);
      hand.set(1);
    } else if (focused) {
      body.set(withTiming(1, { duration: 250, easing: Easing.out(Easing.cubic) }));
      hand.set(withDelay(230, withTiming(1, { duration: 160, easing: Easing.out(Easing.quad) })));
    } else {
      // Recién cuando la otra pantalla ya lo tapó: así no desaparece a la vista.
      body.set(withDelay(500, withTiming(0, { duration: 0 })));
      hand.set(withDelay(500, withTiming(0, { duration: 0 })));
    }
  }, [focused, reduced, body, hand]);
  const rise = useAnimatedStyle(() => ({
    transform: [{ translateY: (1 - body.get()) * ABOVE }],
  }));
  const drop = useAnimatedStyle(() => ({
    transform: [{ translateY: (hand.get() - 1) * BELOW }],
  }));
  return (
    <View testID="lean-fox" style={styles.fox}>
      <View style={styles.above}>
        <Animated.View style={rise}>
          <Mascot pose="lean" height={FOX_HEIGHT} />
        </Animated.View>
      </View>
      <View style={styles.below}>
        <Animated.View style={[styles.hand, drop]}>
          <Mascot pose="lean" height={FOX_HEIGHT} />
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fox: { height: FOX_HEIGHT, marginBottom: -BELOW },
  above: { height: ABOVE, overflow: 'hidden' },
  below: { height: BELOW, overflow: 'hidden' },
  hand: { marginTop: -ABOVE },
});
