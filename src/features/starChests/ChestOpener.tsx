import type { UseMutationResult } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, PolyCoin, Text, softPop, spacing, themedStyles } from '@/design-system';
import { AppImage } from '@/design-system/components/AppImage';
import { Rays } from '@/design-system/components/Rays';
import { AffordableNotice } from '@/features/cosmetics/AffordableNotice';
import { useTopAffordable } from '@/features/cosmetics/affordable';
import { useLocale, useStrings } from '@/i18n';
import { playSound } from '@/lib/sounds';

import { STAR_CHEST_ART } from './art';
import { ShakingChest } from './ShakingChest';
import { starChestStrings } from './strings';

/** Lo que contesta el servidor al abrir un cofre. */
export interface OpenedChest {
  polys: number;
  balance: number;
  /** Ya estaba abierto (un reintento u otro teléfono): no volvió a pagar. */
  duplicate: boolean;
}

/**
 * Abrir cofres, a pantalla completa y de a uno. Los Polys se muestran cuando el servidor contesta: si
 * falla, el cofre queda cerrado y se puede reintentar. Es una capa sobre la pantalla que la abre: no
 * cuenta como salir de los resultados (ni dispara un anuncio).
 */
export function ChestOpener<R extends OpenedChest>({
  chests,
  open,
  onOpened,
  onClose,
}: {
  /** En el orden en que se abren; `id` es lo que recibe `open`. */
  chests: readonly { id: number; title: string }[];
  open: Pick<UseMutationResult<R, Error, number>, 'mutate' | 'isPending' | 'isError'>;
  /** Cada vez que uno se abre. */
  onOpened?: (result: R) => void;
  onClose: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(starChestStrings);
  const nf = new Intl.NumberFormat(useLocale());
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const calm = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [got, setGot] = useState<OpenedChest | null>(null);
  const [sum, setSum] = useState(0);
  const chest = chests[index]!;
  const left = chests.length - index - 1;
  const affordable = useTopAffordable(got !== null && left === 0);
  const size = height < 700 ? 200 : 250;

  // Un toque de más (o dos seguidos) no manda dos pedidos.
  const busy = useRef(false);
  const tap = () => {
    if (busy.current || got) return;
    busy.current = true;
    open.mutate(chest.id, {
      onSuccess: (result) => {
        setGot(result);
        onOpened?.(result);
        if (!result.duplicate) setSum((n) => n + result.polys);
        playSound('complete');
        if (Platform.OS !== 'web')
          void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        AccessibilityInfo.announceForAccessibility(
          `+${result.polys} Polys. ${t.balance(nf.format(result.balance))}`,
        );
      },
      onSettled: () => {
        busy.current = false;
      },
    });
  };
  const next = () => {
    setGot(null);
    setIndex(index + 1);
  };

  return (
    <Modal visible animationType={calm ? 'none' : 'fade'} onRequestClose={onClose}>
      <LinearGradient
        colors={['#07060F', '#1A1145', '#4A25AE', '#1A1145', '#07060F']}
        locations={[0, 0.2, 0.42, 0.72, 1]}
        style={StyleSheet.absoluteFill}
      />
      <ScrollView
        bounces={false}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + spacing.xl, paddingBottom: insets.bottom + spacing.xl },
        ]}
      >
        <Text variant="display" align="center" accessibilityRole="header" style={styles.white}>
          {chest.title}
        </Text>
        <View style={{ width: size, height: size }}>
          <View style={styles.rays} pointerEvents="none">
            <Rays color="#FFC94A3D" radius={190} />
          </View>
          {got ? (
            <>
              <Animated.View key={index} entering={calm ? undefined : softPop(0, 0.7)}>
                <AppImage
                  source={STAR_CHEST_ART.open}
                  style={{ width: size, height: size }}
                  resizeMode="contain"
                  accessible={false}
                />
              </Animated.View>
              {calm ? null : <FlyingCoins key={`coins-${index}`} size={size} />}
            </>
          ) : (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t.tap}
              disabled={open.isPending}
              onPress={tap}
            >
              <ShakingChest size={size} />
            </Pressable>
          )}
        </View>
        {got ? (
          <>
            {/* Alto fijo: lo de abajo no se mueve mientras aparece. */}
            <View style={styles.plusBox}>
              <Animated.View
                entering={calm ? undefined : softPop(80, 0.7)}
                style={styles.plus}
                accessible
                accessibilityLabel={`+${got.polys} Polys`}
              >
                <PolyCoin size={40} />
                <Text style={styles.plusText}>+{got.polys}</Text>
              </Animated.View>
            </View>
            <Text align="center" style={styles.soft}>
              {left === 0 && sum > got.polys
                ? t.balanceMore(nf.format(got.balance), nf.format(sum))
                : t.balance(nf.format(got.balance))}
            </Text>
            <View style={styles.actions}>
              {left > 0 ? (
                <Button label={t.next(left)} variant="gold" size="lg" onPress={next} />
              ) : (
                <>
                  {affordable ? (
                    // La capa se cierra antes de abrir la Tienda.
                    <AffordableNotice item={affordable} beforeOpen={onClose} />
                  ) : null}
                  <Button label={t.done} variant="gold" size="lg" onPress={onClose} />
                </>
              )}
            </View>
          </>
        ) : (
          <>
            <Text
              align="center"
              color={open.isError ? 'danger' : undefined}
              style={open.isError ? undefined : styles.soft}
              accessibilityLiveRegion="polite"
            >
              {open.isError ? t.error : t.tap}
            </Text>
            <View style={styles.actions}>
              <Button
                label={t.openIt}
                variant="gold"
                size="lg"
                loading={open.isPending}
                onPress={tap}
              />
              {/* Sin abrirlo no se pierde: queda en el perfil. */}
              <Button label={t.later} variant="ghost" onPress={onClose} />
            </View>
          </>
        )}
      </ScrollView>
    </Modal>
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

const useStyles = themedStyles(() =>
  StyleSheet.create({
    content: {
      flexGrow: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 14,
      paddingHorizontal: spacing.xl,
    },
    // La escena es oscura en los dos temas.
    white: { color: '#FFFFFF' },
    soft: { color: '#DDD6FE' },
    rays: {
      ...StyleSheet.absoluteFill,
      alignItems: 'center',
      justifyContent: 'center',
    },
    plusBox: { height: 52 },
    plus: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    plusText: {
      color: '#FFC94A',
      fontSize: 44,
      lineHeight: 52,
      fontWeight: '900',
      fontVariant: ['tabular-nums'],
    },
    actions: {
      alignSelf: 'stretch',
      width: '100%',
      maxWidth: 340,
      marginHorizontal: 'auto',
      gap: spacing.md,
    },
  }),
);
