import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState, type ReactNode } from 'react';
import {
  ActivityIndicator,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, {
  Easing,
  FadeIn,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import type { CosmeticItem } from '@shared/cosmetics';

import { Avatar, calmEnter } from '@/design-system';
import { Confetti } from '@/features/battle/components/Confetti';
import { useEquipCosmetic } from '@/features/cosmetics/api';
import { FramedAvatar } from '@/features/cosmetics/FramedAvatar';
import { useMyProfile } from '@/features/profile/hooks';
import { useStrings } from '@/i18n';
import { welcomeRewardsStrings } from '@/i18n/screens/welcome-rewards';
import { avatarPhotoUrl } from '@/lib/avatarPhoto';
import { playSound } from '@/lib/sounds';

import { LEGEND } from './LegendaryChest';

const ART = 150;
const RAYS = 14;
const RAY_RADIUS = 300;
const SPARKS = 16;
/** Momento (ms) en que el premio aparece tras el destello. */
const REVEAL_MS = 450;

/**
 * Desbloqueo de un cosmético del calendario de bienvenida (el marco del día 7, la skin del día 5):
 * pantalla completa con destello, rayos dorados, chispas y confeti, como el marco de Ranked. Abajo,
 * «Equipar ahora» (lo pone ahí mismo y cierra) y «Ahora no». Con «reducir movimiento», sin partículas.
 */
export function RewardUnlock({ item, onClose }: { item: CosmeticItem; onClose: () => void }) {
  const t = useStrings(welcomeRewardsStrings);
  const reduceMotion = useReducedMotion();
  const profile = useMyProfile().data?.profile;
  const equip = useEquipCosmetic();
  const [revealed, setRevealed] = useState(reduceMotion);
  const isFrame = item.kind === 'frame';

  useEffect(() => {
    if (reduceMotion) return;
    const id = setTimeout(() => {
      setRevealed(true);
      if (Platform.OS !== 'web') {
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      playSound('streak3');
    }, REVEAL_MS);
    return () => clearTimeout(id);
  }, [reduceMotion]);

  const onEquip = () => {
    if (equip.isPending) return;
    equip.mutate({ kind: item.kind, itemId: item.id }, { onSuccess: onClose });
  };

  return (
    <Modal visible transparent animationType="none" statusBarTranslucent onRequestClose={onClose}>
      <View style={styles.root} accessibilityViewIsModal>
        <Animated.View entering={FadeIn.duration(250)} style={StyleSheet.absoluteFill}>
          <LinearGradient
            colors={['#3A1690F5', '#0B0618F5', '#06030FFA']}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
        </Animated.View>

        <View style={styles.stage}>
          {revealed && !reduceMotion ? <Rays color={LEGEND.gold} /> : null}
          {revealed ? <View style={styles.glow} pointerEvents="none" /> : null}
          {!reduceMotion ? <Flash /> : null}
          {revealed ? (
            <Prize reduceMotion={reduceMotion}>
              {isFrame ? (
                <FramedAvatar
                  avatarId={profile?.avatar_id ?? 'skin-classic'}
                  photoUrl={avatarPhotoUrl(profile?.avatar_path)}
                  frameId={item.id}
                  size={ART * 0.78}
                  instant
                />
              ) : (
                <Avatar avatarId={item.id} size={ART} />
              )}
            </Prize>
          ) : null}
          {revealed && !reduceMotion
            ? Array.from({ length: SPARKS }, (_, i) => (
                <Spark key={i} index={i} color={i % 2 ? LEGEND.gold : LEGEND.violetBright} />
              ))
            : null}
        </View>

        {revealed ? (
          <View style={styles.texts} accessibilityLiveRegion="polite">
            <Animated.Text
              entering={reduceMotion ? undefined : calmEnter(150)}
              style={styles.overline}
            >
              {isFrame ? t.unlockedFrame : t.unlockedSkin}
            </Animated.Text>
            <Animated.Text
              entering={reduceMotion ? undefined : calmEnter(250)}
              style={styles.name}
              numberOfLines={2}
              adjustsFontSizeToFit
            >
              {item.name}
            </Animated.Text>
            <Animated.Text
              entering={reduceMotion ? undefined : FadeIn.delay(500).duration(400)}
              style={styles.sub}
            >
              {t.unlockedSub}
            </Animated.Text>
          </View>
        ) : null}

        {revealed ? (
          <Animated.View
            entering={reduceMotion ? undefined : FadeIn.delay(700).duration(400)}
            style={styles.actions}
          >
            {equip.isError ? <Text style={styles.error}>{t.equipError}</Text> : null}
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ busy: equip.isPending }}
              disabled={equip.isPending}
              onPress={onEquip}
              style={({ pressed }) => [styles.button, pressed && styles.pressed]}
            >
              {equip.isPending ? (
                <ActivityIndicator color="#1A1033" />
              ) : (
                <Text style={styles.buttonText}>{t.equipNow}</Text>
              )}
            </Pressable>
            <Pressable
              accessibilityRole="button"
              disabled={equip.isPending}
              onPress={onClose}
              style={({ pressed }) => [styles.secondary, pressed && styles.pressed]}
            >
              <Text style={styles.secondaryText}>{t.notNow}</Text>
            </Pressable>
          </Animated.View>
        ) : null}

        {revealed && !reduceMotion ? (
          <Confetti
            pieces={28}
            palette={[LEGEND.gold, LEGEND.goldLight, LEGEND.violetBright, '#FFFFFF', '#FF7AD9']}
          />
        ) : null}
      </View>
    </Modal>
  );
}

/** El premio entra con un rebote y un giro corto. */
function Prize({ children, reduceMotion }: { children: ReactNode; reduceMotion: boolean }) {
  const scale = useSharedValue(reduceMotion ? 1 : 0.3);
  const rotate = useSharedValue(reduceMotion ? 0 : -14);
  useEffect(() => {
    if (reduceMotion) return;
    scale.value = withSpring(1, { damping: 9, stiffness: 140 });
    rotate.value = withSequence(
      withTiming(8, { duration: 220, easing: Easing.out(Easing.quad) }),
      withTiming(0, { duration: 260, easing: Easing.inOut(Easing.quad) }),
    );
  }, [reduceMotion, rotate, scale]);
  const style = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }, { rotate: `${rotate.value}deg` }],
  }));
  return <Animated.View style={[styles.prize, style]}>{children}</Animated.View>;
}

/** Destello blanco justo antes de que aparezca el premio. */
function Flash() {
  const t = useSharedValue(0);
  useEffect(() => {
    t.value = withDelay(
      REVEAL_MS - 80,
      withTiming(1, { duration: 520, easing: Easing.out(Easing.quad) }),
    );
  }, [t]);
  const style = useAnimatedStyle(() => ({
    opacity: t.value === 0 ? 0 : 0.45 * (1 - t.value),
    transform: [{ scale: 1 + 0.6 * t.value }],
  }));
  return <Animated.View pointerEvents="none" style={[styles.flash, style]} />;
}

/** Rayos de luz dorados detrás del premio (aparecen con un fundido). */
function Rays({ color }: { color: string }) {
  const opacity = useSharedValue(0);
  useEffect(() => {
    opacity.value = withTiming(1, { duration: 500 });
  }, [opacity]);
  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
  const size = RAY_RADIUS * 2;
  const c = RAY_RADIUS;
  const half = Math.PI / RAYS / 2;
  return (
    <Animated.View pointerEvents="none" style={[styles.rays, style]}>
      <Svg width={size} height={size}>
        {Array.from({ length: RAYS }, (_, i) => {
          const a = (i / RAYS) * 2 * Math.PI;
          const x1 = c + RAY_RADIUS * Math.cos(a - half);
          const y1 = c + RAY_RADIUS * Math.sin(a - half);
          const x2 = c + RAY_RADIUS * Math.cos(a + half);
          const y2 = c + RAY_RADIUS * Math.sin(a + half);
          return (
            <Path
              key={i}
              d={`M${c} ${c} L${x1} ${y1} L${x2} ${y2} Z`}
              fill={color}
              opacity={i % 2 ? 0.08 : 0.18}
            />
          );
        })}
      </Svg>
    </Animated.View>
  );
}

/** Chispa que sale disparada del premio al aparecer. */
function Spark({ index, color }: { index: number; color: string }) {
  const t = useSharedValue(0);
  const angle = (index / SPARKS) * 2 * Math.PI + (index % 3) * 0.2;
  const distance = 110 + (index % 4) * 22;
  useEffect(() => {
    t.value = withTiming(1, { duration: 800 + (index % 5) * 80, easing: Easing.out(Easing.cubic) });
  }, [t, index]);
  const style = useAnimatedStyle(() => ({
    opacity: 1 - t.value,
    transform: [
      { translateX: Math.cos(angle) * distance * t.value },
      { translateY: Math.sin(angle) * distance * t.value },
      { scale: 1 - 0.6 * t.value },
    ],
  }));
  return (
    <Animated.View pointerEvents="none" style={[styles.spark, { backgroundColor: color }, style]} />
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 28, padding: 24 },
  stage: { width: 260, height: 240, alignItems: 'center', justifyContent: 'center' },
  prize: { position: 'absolute' },
  rays: { position: 'absolute', width: RAY_RADIUS * 2, height: RAY_RADIUS * 2 },
  glow: {
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: 'rgba(255, 213, 74, 0.22)',
    shadowColor: LEGEND.gold,
    shadowOpacity: 0.9,
    shadowRadius: 40,
    shadowOffset: { width: 0, height: 0 },
  },
  flash: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: '#FFFFFF',
  },
  spark: { position: 'absolute', width: 9, height: 9, borderRadius: 4.5 },
  texts: { alignItems: 'center', gap: 6, alignSelf: 'stretch' },
  overline: {
    color: LEGEND.gold,
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 3,
    textAlign: 'center',
  },
  name: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: '900',
    textAlign: 'center',
    textShadowColor: LEGEND.violetBright,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 18,
  },
  sub: { color: '#B9A9E0', fontSize: 15, fontWeight: '700', textAlign: 'center' },
  actions: { alignItems: 'center', gap: 6 },
  error: { color: '#FCA5A5', fontSize: 14, fontWeight: '700', textAlign: 'center' },
  button: {
    minWidth: 240,
    minHeight: 56,
    borderRadius: 999,
    backgroundColor: '#FFC83D',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    shadowColor: LEGEND.gold,
    shadowOpacity: 0.7,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 0 },
    elevation: 8,
  },
  buttonText: { color: '#1A1033', fontSize: 18, fontWeight: '900' },
  secondary: { minHeight: 48, justifyContent: 'center', paddingHorizontal: 24 },
  secondaryText: { color: '#E9E1FF', fontSize: 17, fontWeight: '800' },
  pressed: { opacity: 0.85, transform: [{ scale: 0.97 }] },
});
