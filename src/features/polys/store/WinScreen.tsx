import { useEffect, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  FadeIn,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import { Text } from '@/design-system';
import { AppImage } from '@/design-system/components/AppImage';
import { useInterfaceLanguage } from '@/i18n';

import { Accent } from './Accent';
import { formatPolys } from './formatPolys';
import { GoldButton } from './GoldButton';
import type { StoreSizes } from './layout';
import { Glow } from './Scene';
import { C, COIN } from './theme';

const COINS = Array.from({ length: 14 }, (_, i) => {
  const a = (i / 14) * 2 * Math.PI;
  return {
    x: Math.cos(a) * (120 + (i % 3) * 40),
    y: Math.sin(a) * (130 + (i % 4) * 35),
    turn: i * 50,
    delay: (i % 5) * 40,
  };
});

function FlyingCoin({ x, y, turn, delay }: (typeof COINS)[number]) {
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withDelay(
      delay,
      withTiming(1, { duration: 900, easing: Easing.bezier(0.2, 0.7, 0.4, 1) }),
    );
  }, [delay, p]);
  const style = useAnimatedStyle(() => ({
    opacity: p.value < 0.7 ? 1 : (1 - p.value) / 0.3,
    transform: [
      { translateX: x * p.value },
      { translateY: y * p.value },
      { scale: 0.3 + 0.7 * p.value },
      { rotate: `${turn * p.value}deg` },
    ],
  }));
  return (
    <Animated.View style={[styles.coin, style]}>
      <AppImage source={COIN} style={styles.coinArt} resizeMode="contain" />
    </Animated.View>
  );
}

/** «+1.150» contando desde cero. Con movimiento reducido, la cantidad directamente. */
export function CountUp({ polys }: { polys: number }) {
  const language = useInterfaceLanguage();
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(reduced ? polys : 0);
  useEffect(() => {
    if (reduced) return;
    const start = Date.now();
    let frame = 0;
    const step = () => {
      const k = Math.min(1, (Date.now() - start) / 800);
      setShown(Math.round(polys * (1 - (1 - k) ** 3)));
      if (k < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [polys, reduced]);
  return (
    <Text style={styles.count} accessibilityLabel={`+${formatPolys(polys, language)}`}>
      +{formatPolys(reduced ? polys : shown, language)}
    </Text>
  );
}

export interface WinAction {
  label: string;
  onPress: () => void;
  loading?: boolean;
}

/** El festejo, a pantalla completa. Sólo se muestra con algo que el servidor ya confirmó. */
export function WinScreen({
  art,
  title,
  body,
  accent,
  say,
  notice,
  fire = false,
  primary,
  secondary,
  sizes,
  insets,
  moving,
}: {
  art: ReactNode;
  title: ReactNode;
  body: string | null;
  /** La cantidad de `body` que va en dorado. */
  accent: string;
  /** Lo que lee el lector de pantalla al aparecer. */
  say: string;
  notice?: string | null;
  fire?: boolean;
  primary: WinAction;
  secondary?: WinAction;
  sizes: StoreSizes;
  insets: { top: number; bottom: number };
  moving: boolean;
}) {
  const reduced = useReducedMotion();
  useEffect(() => {
    AccessibilityInfo.announceForAccessibility(say);
  }, [say]);
  return (
    <Animated.View entering={FadeIn.duration(250)} style={styles.root} testID="win">
      <Glow name={fire ? 'winFire' : 'win'} center={0.4} seconds={40} moving={moving} />
      <ScrollView
        contentInsetAdjustmentBehavior="never"
        alwaysBounceVertical={false}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 },
        ]}
      >
        {art}
        {title}
        {body ? (
          <Accent text={body} accent={accent} style={styles.body} />
        ) : (
          <View style={styles.gap} />
        )}
        {notice ? (
          <Text style={styles.notice} accessibilityLiveRegion="polite">
            {notice}
          </Text>
        ) : null}
        <GoldButton
          label={primary.label}
          loading={primary.loading}
          onPress={primary.onPress}
          sizes={sizes}
          moving={moving}
        />
        {secondary ? (
          <Pressable
            accessibilityRole="button"
            disabled={primary.loading}
            onPress={secondary.onPress}
            style={({ pressed }) => [styles.later, pressed && styles.pressed]}
          >
            <Text style={styles.laterText}>{secondary.label}</Text>
          </Pressable>
        ) : null}
      </ScrollView>
      {reduced ? null : (
        <View style={styles.burst} pointerEvents="none">
          {COINS.map((coin, i) => (
            <FlyingCoin key={i} {...coin} />
          ))}
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.night, overflow: 'hidden' },
  content: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 20,
  },
  count: {
    fontSize: 46,
    lineHeight: 50,
    fontWeight: '900',
    letterSpacing: -1.4,
    color: C.gold,
    fontVariant: ['tabular-nums'],
    textShadowColor: 'rgba(255,201,74,0.5)',
    textShadowRadius: 26,
    textShadowOffset: { width: 0, height: 0 },
  },
  body: {
    maxWidth: 300,
    marginBottom: 22,
    fontSize: 17,
    lineHeight: 23,
    fontWeight: '600',
    color: '#EFE9FF',
    textAlign: 'center',
  },
  gap: { height: 22 },
  notice: {
    marginBottom: 12,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '700',
    color: C.white,
    textAlign: 'center',
  },
  later: {
    minHeight: 44,
    marginTop: 4,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  laterText: { fontSize: 16, lineHeight: 22, fontWeight: '700', color: C.soft },
  pressed: { opacity: 0.7 },
  burst: { position: 'absolute', left: '50%', top: '42%' },
  coin: { position: 'absolute', left: -17, top: -17 },
  coinArt: { width: 34, height: 34 },
});
