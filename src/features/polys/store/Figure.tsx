import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { FramedAvatar } from '@/features/cosmetics/FramedAvatar';

import { figureIn } from './motion';

/** Lo que la persona tiene puesto hoy. */
export interface Outfit {
  avatarId: string | null;
  photoUrl: string | null;
  frameId: string | null;
  backgroundId: string | null;
  rating: number | null;
}

/** Quién posa. Cambia la clave y vuelve a aparecer con su salto. */
export function Figure({
  size,
  name,
  children,
}: {
  size: number;
  name: string;
  children: ReactNode;
}) {
  const reduced = useReducedMotion();
  return (
    <Animated.View
      key={name}
      entering={reduced ? undefined : figureIn}
      style={[styles.figure, { width: size, height: size }]}
      pointerEvents="none"
    >
      {children}
    </Animated.View>
  );
}

/** El avatar llena la caja; el marco la desborda sin mover nada. */
export function DressedAvatar({
  size,
  outfit,
}: {
  size: number;
  outfit: Omit<Outfit, 'backgroundId'>;
}) {
  return (
    <>
      <View style={[styles.shadow, { borderRadius: size / 2 }]} />
      <FramedAvatar
        avatarId={outfit.avatarId}
        photoUrl={outfit.photoUrl}
        size={size}
        frameId={outfit.frameId}
        rating={outfit.rating}
        stable
      />
    </>
  );
}

const styles = StyleSheet.create({
  figure: { alignItems: 'center', justifyContent: 'center' },
  shadow: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    boxShadow: '0 10px 22px rgba(0,0,0,0.6)',
  },
});
