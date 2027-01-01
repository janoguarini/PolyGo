import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useId, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  FadeIn,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Defs, Path, RadialGradient, Rect, Stop } from 'react-native-svg';

import { AppImage } from '@/design-system/components/AppImage';
import { BACKGROUND_FOCUS, BACKGROUND_IMAGES } from '@/features/cosmetics/assets';
import { artFrame } from '@/features/cosmetics/ProfileBackdrop';

import { C } from './theme';

type Stops = readonly (readonly [offset: number, color: string])[];

/** Los brillos de detrás de la figura: [desplazamiento, color] desde el centro. */
export const GLOWS = {
  violet: [
    [0, '#9A4DFF'],
    [0.38, '#4A1FB0'],
    [0.72, '#1A0F3D'],
  ],
  fire: [
    [0, '#FF7A1A'],
    [0.36, '#A8281E'],
    [0.72, '#2A0F3D'],
  ],
  win: [
    [0, '#8A3DFF'],
    [0.42, '#3A1792'],
    [0.78, C.night],
  ],
  winFire: [
    [0, '#FF7A1A'],
    [0.42, '#9A2420'],
    [0.78, C.night],
  ],
} satisfies Record<string, Stops>;
export type GlowName = keyof typeof GLOWS;

interface Box {
  width: number;
  height: number;
}

const CENTER_FOCUS = { x: 0.5, y: 0.5, zoom: 1 };
const RAYS = 764;
/** Veinte rayos de 9 grados. */
const RAY_PATH = Array.from({ length: 20 }, (_, i) => {
  const point = (deg: number) => {
    const a = (deg * Math.PI) / 180;
    return `${(RAYS / 2) * (1 + Math.sin(a))} ${(RAYS / 2) * (1 - Math.cos(a))}`;
  };
  return `M${RAYS / 2} ${RAYS / 2} L${point(i * 18)} L${point(i * 18 + 9)} Z`;
}).join(' ');

function Rays({
  x,
  y,
  seconds,
  moving,
}: {
  x: number;
  y: number;
  seconds: number;
  moving: boolean;
}) {
  const id = useId();
  const turn = useSharedValue(0);
  const reduced = useReducedMotion();
  const spins = moving && !reduced;
  useEffect(() => {
    if (!spins) return;
    turn.value = withRepeat(
      withTiming(turn.value + 360, { duration: seconds * 1000, easing: Easing.linear }),
      -1,
    );
    return () => cancelAnimation(turn);
  }, [spins, seconds, turn]);
  const style = useAnimatedStyle(() => ({ transform: [{ rotate: `${turn.value}deg` }] }));
  return (
    <Animated.View style={[styles.rays, { left: x - RAYS / 2, top: y - RAYS / 2 }, style]}>
      <Svg width={RAYS} height={RAYS}>
        <Defs>
          <RadialGradient
            id={id}
            gradientUnits="userSpaceOnUse"
            cx={RAYS / 2}
            cy={RAYS / 2}
            r={RAYS / 2}
          >
            <Stop offset="0" stopColor="#FFFFFF" stopOpacity={0.085} />
            <Stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Path d={RAY_PATH} fill={`url(#${id})`} />
      </Svg>
    </Animated.View>
  );
}

/** Brillo que sale del centro, con rayos que giran despacio. */
export function Glow({
  name,
  center,
  seconds,
  moving,
}: {
  name: GlowName;
  /** Altura del centro, en fracción del alto. */
  center: number;
  seconds: number;
  moving: boolean;
}) {
  const id = useId();
  const [box, setBox] = useState<Box | null>(null);
  const x = (box?.width ?? 0) / 2;
  const y = (box?.height ?? 0) * center;
  const r = box ? Math.hypot(x, Math.max(y, box.height - y)) : 0;
  return (
    <View
      style={[StyleSheet.absoluteFill, styles.clip]}
      pointerEvents="none"
      onLayout={(e) => setBox(e.nativeEvent.layout)}
    >
      {box ? (
        <>
          <Svg width={box.width} height={box.height}>
            <Defs>
              <RadialGradient id={id} gradientUnits="userSpaceOnUse" cx={x} cy={y} r={r}>
                {GLOWS[name].map(([offset, color]) => (
                  <Stop key={offset} offset={offset} stopColor={color} />
                ))}
              </RadialGradient>
            </Defs>
            <Rect width={box.width} height={box.height} fill={`url(#${id})`} />
          </Svg>
          <Rays x={x} y={y} seconds={seconds} moving={moving} />
        </>
      ) : null}
    </View>
  );
}

/** El dibujo de detrás de la vidriera: un fondo de la Tienda con su encuadre o, sin fondo, un brillo. */
export function Scene({
  backgroundId,
  glow = 'violet',
  moving,
}: {
  backgroundId: string | null;
  glow?: GlowName;
  moving: boolean;
}) {
  const [box, setBox] = useState<Box | null>(null);
  const image = backgroundId ? BACKGROUND_IMAGES[backgroundId] : undefined;
  return (
    <View
      style={[StyleSheet.absoluteFill, styles.clip]}
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      onLayout={(e) => setBox(e.nativeEvent.layout)}
    >
      {image ? (
        box ? (
          <Animated.View key={backgroundId} entering={FadeIn.duration(450)}>
            <AppImage
              source={image}
              style={artFrame(box, BACKGROUND_FOCUS[backgroundId!] ?? CENTER_FOCUS, 0)}
              resizeMode="stretch"
            />
          </Animated.View>
        ) : null
      ) : (
        <Glow name={glow} center={0.66} seconds={60} moving={moving} />
      )}
      <LinearGradient
        colors={['rgba(12,8,32,0.6)', 'rgba(12,8,32,0)', 'rgba(12,8,32,0)', C.night]}
        locations={[0, 0.34, 0.62, 1]}
        style={StyleSheet.absoluteFill}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  clip: { overflow: 'hidden' },
  rays: { position: 'absolute', width: RAYS, height: RAYS },
});
