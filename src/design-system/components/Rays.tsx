import { useEffect, useId } from 'react';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Defs, Path, RadialGradient, Stop } from 'react-native-svg';

const wedges = (r: number) =>
  Array.from({ length: 18 }, (_, i) => {
    const point = (deg: number) => {
      const a = (deg * Math.PI) / 180;
      return `${(r * (1 + Math.cos(a))).toFixed(2)} ${(r * (1 + Math.sin(a))).toFixed(2)}`;
    };
    return `M${r} ${r}L${point(i * 20)}L${point(i * 20 + 9)}Z`;
  }).join('');

/** Rayos detrás de un premio, que giran muy despacio y se apagan hacia afuera. Quietos con «reducir movimiento». */
export function Rays({
  color,
  radius = 170,
}: {
  /** #RRGGBBAA */
  color: string;
  radius?: number;
}) {
  const id = `rays-${useId()}`;
  const calm = useReducedMotion();
  const turn = useSharedValue(0);
  useEffect(() => {
    if (calm) return;
    turn.value = withRepeat(withTiming(360, { duration: 26_000, easing: Easing.linear }), -1);
  }, [calm, turn]);
  const spin = useAnimatedStyle(() => ({ transform: [{ rotate: `${turn.value}deg` }] }));
  // El SVG lleva la transparencia aparte.
  const solid = color.slice(0, 7);
  const alpha = parseInt(color.slice(7), 16) / 255;
  return (
    <Animated.View style={[{ position: 'absolute' }, spin]} pointerEvents="none">
      <Svg width={radius * 2} height={radius * 2}>
        <Defs>
          <RadialGradient id={id} cx={radius} cy={radius} r={radius} gradientUnits="userSpaceOnUse">
            <Stop offset="0.25" stopColor={solid} stopOpacity={alpha} />
            <Stop offset="1" stopColor={solid} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Path d={wedges(radius)} fill={`url(#${id})`} />
      </Svg>
    </Animated.View>
  );
}
