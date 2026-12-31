import { useEffect } from 'react';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { AppImage } from '@/design-system/components/AppImage';

import { STAR_CHEST_ART } from './art';

const TILT = [-7, 7, -5, 4, 0];
const EASE = { duration: 145, easing: Easing.inOut(Easing.quad) };

/** El cofre cerrado; con `shaking` se sacude cada tanto, para que se note que se puede abrir. */
export function ShakingChest({ size, shaking = true }: { size: number; shaking?: boolean }) {
  const calm = useReducedMotion();
  const tilt = useSharedValue(0);
  const moves = shaking && !calm;
  useEffect(() => {
    if (!moves) {
      tilt.value = 0;
      return;
    }
    const [first, ...rest] = TILT.map((deg) => withTiming(deg, EASE));
    tilt.value = withRepeat(withDelay(1_100, withSequence(first!, ...rest)), -1);
  }, [moves, tilt]);
  const style = useAnimatedStyle(() => ({ transform: [{ rotate: `${tilt.value}deg` }] }));
  return (
    <Animated.View style={style}>
      <AppImage
        source={size < 44 ? STAR_CHEST_ART.closedSmall : STAR_CHEST_ART.closed}
        style={{ width: size, height: size }}
        resizeMode="contain"
        accessible={false}
      />
    </Animated.View>
  );
}
