import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PolyCoin, softPop, spacing } from '@/design-system';
import { AppImage } from '@/design-system/components/AppImage';
import { Rays } from '@/design-system/components/Rays';

import { STAR_CHEST_ART } from './art';
import { ShakingChest } from './ShakingChest';

/** La escena de abrir un cofre, a pantalla completa: el fondo y lo de adentro centrado. */
export function ChestScene({ backdrop, children }: { backdrop?: ReactNode; children: ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <>
      {backdrop ?? (
        <LinearGradient
          colors={['#07060F', '#1A1145', '#4A25AE', '#1A1145', '#07060F']}
          locations={[0, 0.2, 0.42, 0.72, 1]}
          style={StyleSheet.absoluteFill}
        />
      )}
      <ScrollView
        bounces={false}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + spacing.xl, paddingBottom: insets.bottom + spacing.xl },
        ]}
      >
        {children}
      </ScrollView>
    </>
  );
}

/** El cofre con sus rayos: cerrado se toca; abierto, aparece de golpe y salen monedas. */
export function ChestArt({
  size,
  open,
  name,
  prize,
  coins = true,
  label,
  disabled,
  shaking,
  onPress,
}: {
  size: number;
  open: boolean;
  /** Cambia con cada cosa que aparece. */
  name: string | number;
  /** Lo que se ve al abrirlo; sin nada, el cofre abierto. */
  prize?: ReactNode;
  coins?: boolean;
  label: string;
  disabled?: boolean;
  shaking?: boolean;
  onPress: () => void;
}) {
  const calm = useReducedMotion();
  return (
    <View style={{ width: size, height: size }}>
      <View style={styles.rays} pointerEvents="none">
        <Rays color="#FFC94A3D" radius={190} />
      </View>
      {open ? (
        <>
          <Animated.View key={name} entering={calm ? undefined : softPop(0, 0.7)}>
            {prize ?? (
              <AppImage
                source={STAR_CHEST_ART.open}
                style={{ width: size, height: size }}
                resizeMode="contain"
                accessible={false}
              />
            )}
          </Animated.View>
          {calm || !coins ? null : <FlyingCoins key={`coins-${name}`} size={size} />}
        </>
      ) : (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={label}
          disabled={disabled}
          onPress={onPress}
        >
          <ShakingChest size={size} shaking={shaking} />
        </Pressable>
      )}
    </View>
  );
}

const COINS = 9;
const COIN = 30;

/** Monedas que salen del cofre en abanico y se apagan. */
function FlyingCoins({ size }: { size: number }) {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {Array.from({ length: COINS }, (_, i) => (
        <FlyingCoin key={i} at={i} size={size} />
      ))}
    </View>
  );
}

function FlyingCoin({ at, size }: { at: number; size: number }) {
  const angle = (-Math.PI * (at + 0.5)) / COINS;
  const reach = size * 0.6;
  const k = useSharedValue(0);
  useEffect(() => {
    k.value = withDelay(
      at * 35,
      withTiming(1, { duration: 900, easing: Easing.out(Easing.cubic) }),
    );
  }, [at, k]);
  const style = useAnimatedStyle(() => ({
    opacity: k.value < 0.25 ? k.value * 4 : (1 - k.value) / 0.75,
    transform: [
      { translateX: Math.cos(angle) * reach * k.value },
      { translateY: Math.sin(angle) * reach * k.value },
      { scale: 0.4 + 0.6 * k.value },
    ],
  }));
  return (
    <Animated.View
      style={[
        { position: 'absolute', left: (size - COIN) / 2, top: size * 0.44 - COIN / 2 },
        style,
      ]}
    >
      <PolyCoin size={COIN} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
    paddingHorizontal: spacing.xl,
  },
  rays: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
