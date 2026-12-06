import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { Check, Crown } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Modal, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { plusFox } from '@/design-system/imageData.generated';
import { useStrings } from '@/i18n';
import { plusWelcomeStrings } from '@/i18n/screens/plusWelcome';
import { playSound } from '@/lib/sounds';

import { GoldButton, PLUS_INK } from './GoldButton';
import { AppImage } from '@/design-system/components/AppImage';

/** Ancho / alto de assets/plus/plus-fox.webp. */
const FOX_ASPECT = 531 / 451;
const GOLD = '#FFC83D';
const RAYS = 16;
const RAY_RADIUS = 380;

/** Momentos del festejo (ms desde que se abre). */
const T = {
  fox: 100,
  crown: 550,
  cheer: 700,
  overline: 800,
  title: 950,
  subtitle: 1150,
  perks: 1350,
  perkGap: 230,
  cta: 2600,
} as const;

const PERKS = [
  { key: 'coach', emoji: '🤖' },
  { key: 'party', emoji: '🎉' },
  { key: 'energy', emoji: '⚡' },
  { key: 'ads', emoji: '🚫' },
  { key: 'topic', emoji: '🎯' },
] as const;

const PERK_SOUNDS = ['star1', 'star2', 'star2', 'star3', 'star3'] as const;

/**
 * Festejo a pantalla completa cuando una compra de Plus se confirma. QUIETO (pedido del dueño): nada
 * gira, salta, flota ni cae; todo aparece con un fundido escalonado. Rayos dorados fijos, el zorro de
 * Plus con su corona, «¡Gracias por ser parte de PolyGo Plus!» y las ventajas que se encienden una por
 * una, con sonidos y vibración. Se cierra con «¡A aprender!».
 */
export function PlusWelcomeCelebration({ onClose }: { onClose: () => void }) {
  const t = useStrings(plusWelcomeStrings);
  const { height } = useWindowDimensions();
  const compact = height < 720;
  const [canClose, setCanClose] = useState(false);

  useEffect(() => {
    const at = (ms: number, fn: () => void) => setTimeout(fn, ms);
    const timers = [
      at(T.crown, () => {
        playSound('streak3');
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }),
      at(T.cheer, () => playSound('cheer')),
      ...PERKS.map((_, i) =>
        at(T.perks + i * T.perkGap, () => {
          playSound(PERK_SOUNDS[i]!);
          void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }),
      ),
      at(T.cta, () => setCanClose(true)),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const foxW = compact ? 160 : 240;
  const foxH = foxW / FOX_ASPECT;
  const crown = Math.round(foxW * 0.3);
  const fade = (ms: number, duration = 350) => FadeIn.delay(ms).duration(duration);

  return (
    <Modal visible transparent animationType="none" statusBarTranslucent onRequestClose={onClose}>
      <View
        style={[styles.root, compact && styles.rootCompact]}
        accessibilityViewIsModal
        accessibilityLabel={t.a11y}
      >
        <Animated.View entering={FadeIn.duration(250)} style={StyleSheet.absoluteFill}>
          <LinearGradient
            colors={['#4A1FB8', '#2A0F6E', '#0B0618']}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
        </Animated.View>

        <View style={[styles.stage, { height: compact ? 180 : 270 }]}>
          <Animated.View entering={fade(0, 600)} style={styles.rays} pointerEvents="none">
            <Rays />
          </Animated.View>
          <View style={styles.glow} pointerEvents="none" />
          <Animated.View entering={fade(T.fox)} style={styles.abs}>
            <AppImage
              source={plusFox}
              style={{ width: foxW, height: foxH }}
              resizeMode="contain"
              fadeDuration={0}
              accessible={false}
            />
          </Animated.View>
          <Animated.View
            entering={fade(T.crown)}
            pointerEvents="none"
            style={[
              styles.abs,
              {
                top: '50%',
                // Apoyada sobre la cabeza (el pelo del zorro arranca al ~14 % del alto de la imagen).
                marginTop: -foxH / 2 + foxH * 0.14 - crown * 0.82,
                marginLeft: foxW * 0.06,
                transform: [{ rotate: '-8deg' }],
              },
            ]}
          >
            <Crown color={GOLD} fill={GOLD} size={crown} strokeWidth={1.6} />
          </Animated.View>
        </View>

        <View style={styles.texts}>
          <Animated.Text entering={fade(T.overline)} style={styles.overline}>
            {t.overline}
          </Animated.Text>
          <Animated.Text entering={fade(T.title)} style={styles.title}>
            {t.title}
          </Animated.Text>
          <Animated.Text entering={fade(T.subtitle)} style={styles.subtitle}>
            {t.subtitle}
          </Animated.Text>
        </View>

        <View style={styles.perks}>
          {PERKS.map((p, i) => (
            <Animated.View key={p.key} entering={fade(T.perks + i * T.perkGap)} style={styles.perk}>
              <Text style={styles.perkEmoji}>{p.emoji}</Text>
              <Text style={styles.perkText} numberOfLines={1}>
                {t.perks[p.key]}
              </Text>
              <View style={styles.tick}>
                <Check color={PLUS_INK} size={14} strokeWidth={4} />
              </View>
            </Animated.View>
          ))}
        </View>

        <View style={styles.actions}>
          {canClose ? (
            <Animated.View entering={FadeIn.duration(300)}>
              <GoldButton label={t.cta} onPress={onClose} still />
            </Animated.View>
          ) : null}
        </View>
      </View>
    </Modal>
  );
}

/** Rayos dorados fijos detrás del zorro. */
function Rays() {
  const size = RAY_RADIUS * 2;
  const c = RAY_RADIUS;
  const half = Math.PI / RAYS / 2;
  return (
    <Svg width={size} height={size}>
      {Array.from({ length: RAYS }, (_, i) => {
        const a = (i / RAYS) * 2 * Math.PI;
        return (
          <Path
            key={i}
            d={`M${c} ${c} L${c + RAY_RADIUS * Math.cos(a - half)} ${c + RAY_RADIUS * Math.sin(a - half)} L${c + RAY_RADIUS * Math.cos(a + half)} ${c + RAY_RADIUS * Math.sin(a + half)} Z`}
            fill={GOLD}
            opacity={i % 2 ? 0.07 : 0.16}
          />
        );
      })}
    </Svg>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 18,
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  rootCompact: { gap: 10, paddingVertical: 16 },
  stage: { width: '100%', alignItems: 'center', justifyContent: 'center' },
  abs: { position: 'absolute' },
  rays: { position: 'absolute', width: RAY_RADIUS * 2, height: RAY_RADIUS * 2 },
  glow: {
    position: 'absolute',
    width: 230,
    height: 230,
    borderRadius: 115,
    backgroundColor: 'rgba(168,85,247,0.35)',
    shadowColor: GOLD,
    shadowOpacity: 0.8,
    shadowRadius: 40,
    shadowOffset: { width: 0, height: 0 },
  },
  texts: { alignItems: 'center', gap: 6, maxWidth: 420 },
  overline: {
    color: GOLD,
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 3,
    textAlign: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    lineHeight: 33,
    fontWeight: '900',
    textAlign: 'center',
    textShadowColor: '#A855F7',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 16,
  },
  subtitle: { color: '#D9CCFF', fontSize: 16, fontWeight: '700', textAlign: 'center' },
  perks: { alignSelf: 'center', maxWidth: 380, width: '100%', gap: 8 },
  perk: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: 'rgba(139,92,246,0.22)',
    borderWidth: 1,
    borderColor: 'rgba(255,200,61,0.45)',
  },
  perkEmoji: { fontSize: 20, width: 26, textAlign: 'center' },
  perkText: { flex: 1, color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  tick: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: GOLD,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actions: { alignSelf: 'center', maxWidth: 380, width: '100%', minHeight: 64 },
});
