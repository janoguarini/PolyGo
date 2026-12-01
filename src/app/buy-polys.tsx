import { useQueryClient } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useFocusEffect } from 'expo-router';
import { ChevronLeft, Sparkles, Star } from 'lucide-react-native';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { PolyProductId } from '@shared/polyPacks';

import { calmEnter, PolyCoin, Text } from '@/design-system';
import { mascotCelebrate } from '@/design-system/imageData.generated';
import { invalidateLearningProgress } from '@/features/learning/invalidate';
import { usePolys } from '@/features/polys/api';
import {
  buyPolyPack,
  loadPolyPacks,
  syncPolyPurchases,
  type BuyPolysOutcome,
  type PolyPackOffer,
  type PolyPacksState,
} from '@/features/polys/buyPolys';
import { buyPolysStrings } from '@/features/polys/buyPolysStrings';
import { LegendaryChest } from '@/features/welcomeRewards/LegendaryChest';
import { useInterfaceLanguage, useStrings } from '@/i18n';
import { metaPurchase } from '@/lib/metaEvents';
import { playSound } from '@/lib/sounds';

/** Paleta propia de la tienda (como el cofre legendario: el arte es igual en ambos temas). */
const C = {
  night: '#0C0820',
  deep: '#1A0F3D',
  card: 'rgba(76, 40, 170, 0.28)',
  cardBorder: 'rgba(170, 130, 255, 0.28)',
  glow: '#B16CFF',
  violet: '#8B3DFF',
  violetBright: '#A95CFF',
  pill: 'rgba(160, 110, 255, 0.32)',
  gold: '#FFD54A',
  goldDeep: '#E8A92A',
  white: '#FFFFFF',
  soft: '#D9CCFF',
} as const;

/** El zorro festejando con el puño arriba (480 × 556, fondo transparente). */
// Incrustado en el bundle (el mismo de Aprender y de compartir): se ve al instante.
const CELEBRATE = mascotCelebrate;

/** Qué se consigue con Polys (mismo orden que buyPolysStrings.uses): emojis a color, grandes. */
const USE_EMOJIS = ['🖼️', '🌄', '🦊', '🛡️'] as const;

/**
 * Comprar Polys con dinero real (App Store / Google Play vía RevenueCat). Los precios son los de la
 * tienda; los Polys los acredita el servidor después de validar cada compra (docs/POLY_PURCHASES.md).
 */
export default function BuyPolysScreen() {
  const t = useStrings(buyPolysStrings);
  const language = useInterfaceLanguage();
  const insets = useSafeAreaInsets();
  const qc = useQueryClient();
  const polys = usePolys();
  const [state, setState] = useState<PolyPacksState | null>(null);
  const [buying, setBuying] = useState<PolyProductId | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [success, setSuccess] = useState<number | null>(null);

  const formatPolys = useCallback(
    (n: number) => new Intl.NumberFormat(language === 'en' ? 'en-US' : language).format(n),
    [language],
  );

  const load = useCallback(() => {
    void loadPolyPacks().then(setState);
  }, []);
  useEffect(() => {
    load();
  }, [load]);
  const retry = () => {
    setState(null);
    load();
  };

  // Recuperación: compras pagadas que no llegaron a acreditarse (red, cierre de la app) se acreditan
  // al volver a la tienda. Idempotente en el servidor: nunca suma dos veces.
  useFocusEffect(
    useCallback(() => {
      void syncPolyPurchases().then((r) => {
        if (r && r.credited > 0) {
          void invalidateLearningProgress(qc);
          setSuccess(r.credited);
        }
      });
    }, [qc]),
  );

  const onBuy = async (pack: PolyPackOffer) => {
    if (buying || !pack.priceString) return;
    setMessage(null);
    setBuying(pack.productId);
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const outcome = await buyPolyPack(pack.productId, polys.data?.balance ?? null);
    setBuying(null);
    if ((outcome.status === 'success' || outcome.status === 'confirming') && pack.price !== null) {
      metaPurchase({
        price: pack.price,
        currency: pack.currencyCode ?? '',
        productId: pack.productId,
        kind: 'polys',
      });
    }
    handleOutcome(outcome);
  };

  const handleOutcome = (outcome: BuyPolysOutcome) => {
    switch (outcome.status) {
      case 'success':
        void invalidateLearningProgress(qc);
        playSound('complete');
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setSuccess(outcome.polys);
        return;
      case 'cancelled':
        return; // cerró la hoja de pago: no es un error
      case 'confirming':
        void invalidateLearningProgress(qc);
        return setMessage(t.confirming);
      case 'pending':
        return setMessage(t.pending);
      case 'offline':
        return setMessage(t.offline);
      case 'not_allowed':
        return setMessage(t.notAllowed);
      case 'unavailable':
        return setMessage(t.unavailable);
      default:
        return setMessage(t.error);
    }
  };

  const packs = state?.packs ?? [];
  const notice =
    message ??
    (state?.status === 'unavailable'
      ? t.unavailable
      : state?.status === 'error'
        ? t.loadError
        : null);

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={[C.deep, C.night, C.night]}
        locations={[0, 0.45, 1]}
        style={StyleSheet.absoluteFill}
      />
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 28 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t.back}
            onPress={() => router.back()}
            hitSlop={8}
            style={({ pressed }) => [styles.back, pressed && styles.pressed]}
          >
            <ChevronLeft color={C.white} size={26} />
          </Pressable>
          <View style={styles.titleRow}>
            <PolyCoin size={34} />
            <Text style={styles.title} accessibilityRole="header" numberOfLines={1}>
              {t.title}
            </Text>
          </View>
          {/* Tu saldo, a la vista (sube en vivo después de comprar). */}
          <View style={styles.balance}>
            <PolyCoin size={18} />
            <Text style={styles.balanceText}>
              {polys.data ? formatPolys(polys.data.balance) : '…'}
            </Text>
          </View>
        </View>

        <Hero subtitle={t.subtitle} />

        <View style={styles.packs}>
          {state === null ? (
            <ActivityIndicator color={C.soft} style={styles.loader} />
          ) : (
            packs.map((pack, i) => (
              <Animated.View key={pack.productId} entering={calmEnter(90 * i)}>
                <PackCard
                  pack={pack}
                  title={t.polys(formatPolys(pack.polys))}
                  description={t.packs[pack.productId]}
                  bonus={pack.bonusPct ? t.bonus(pack.bonusPct) : null}
                  popularLabel={t.popular}
                  price={pack.priceString ?? t.unavailablePrice}
                  a11y={t.buyA11y(formatPolys(pack.polys), pack.priceString ?? t.unavailablePrice)}
                  loading={buying === pack.productId}
                  disabled={buying !== null || !pack.priceString}
                  onPress={() => void onBuy(pack)}
                />
              </Animated.View>
            ))
          )}
        </View>

        {notice ? (
          <View style={styles.notice} accessibilityLiveRegion="polite">
            <Text style={styles.noticeText}>{notice}</Text>
            {state?.status === 'error' ? (
              <Pressable accessibilityRole="button" onPress={retry} hitSlop={8}>
                <Text style={styles.retry}>{t.retry}</Text>
              </Pressable>
            ) : null}
          </View>
        ) : null}

        <View style={styles.divider}>
          <View style={styles.line} />
          <Text style={styles.dividerText}>{t.whatFor}</Text>
          <View style={styles.line} />
        </View>
        <View style={styles.uses}>
          {t.uses.map((label, i) => (
            <View key={label} style={styles.use}>
              <Text style={styles.useEmoji}>{USE_EMOJIS[i]}</Text>
              <Text style={styles.useText}>{label}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.legal}>{t.legal}</Text>
      </ScrollView>

      <SuccessModal
        polys={success}
        title={t.successTitle}
        body={success === null ? '' : t.successBody(formatPolys(success))}
        button={t.great}
        onClose={() => setSuccess(null)}
      />
    </View>
  );
}

/** Zorro festejando, montón de gemas y destellos, sobre rayos de luz violeta. */
function Hero({ subtitle }: { subtitle: string }) {
  const reduced = useReducedMotion();
  const shine = useSharedValue(1);
  useEffect(() => {
    if (reduced) return;
    shine.value = withRepeat(
      withSequence(withTiming(1.06, { duration: 1400 }), withTiming(1, { duration: 1400 })),
      -1,
    );
  }, [reduced, shine]);
  const shineStyle = useAnimatedStyle(() => ({ transform: [{ scale: shine.value }] }));

  return (
    <View style={styles.hero}>
      <View style={styles.rays} pointerEvents="none">
        <LinearGradient
          colors={['rgba(177,108,255,0.55)', 'rgba(177,108,255,0)']}
          style={styles.raysGlow}
          start={{ x: 0.5, y: 0.6 }}
          end={{ x: 0.5, y: 0 }}
        />
      </View>
      <Text style={styles.subtitle}>{subtitle}</Text>
      <View style={styles.heroArt}>
        <Image source={CELEBRATE} style={styles.mascot} accessible={false} />
        <Animated.View style={[styles.pile, shineStyle]}>
          <Sparkles color={C.gold} size={22} style={styles.sparkA} />
          <Sparkles color={C.gold} size={18} style={styles.sparkB} />
          <View style={[styles.gem, { left: 46, top: 6 }]}>
            <PolyCoin size={58} />
          </View>
          <View style={[styles.gem, { left: 8, top: 44 }]}>
            <PolyCoin size={50} />
          </View>
          <View style={[styles.gem, { left: 84, top: 50 }]}>
            <PolyCoin size={46} />
          </View>
          <View style={[styles.gem, { left: 50, top: 78 }]}>
            <PolyCoin size={36} />
          </View>
        </Animated.View>
      </View>
    </View>
  );
}

/** Gemas del pack: más gemas cuanto más grande; el último es el cofre. */
function PackArt({ pack }: { pack: PolyPackOffer }) {
  if ('chest' in pack && pack.chest) {
    return <LegendaryChest size={66} open={false} celebrate={false} />;
  }
  const index = [
    'polygo_polys_200',
    'polygo_polys_650',
    'polygo_polys_1150',
    'polygo_polys_2400',
  ].indexOf(pack.productId);
  const layout = [
    [[14, 16, 38]],
    [
      [4, 22, 32],
      [24, 10, 34],
    ],
    [
      [2, 26, 30],
      [26, 26, 30],
      [14, 4, 32],
    ],
    [
      [0, 30, 28],
      [22, 30, 28],
      [10, 10, 30],
      [32, 6, 30],
    ],
  ][index] ?? [[14, 16, 38]];
  return (
    <View style={styles.packArt}>
      {layout.map(([left, top, size], k) => (
        <View key={k} style={{ position: 'absolute', left, top }}>
          <PolyCoin size={size} />
        </View>
      ))}
    </View>
  );
}

function PackCard({
  pack,
  title,
  description,
  bonus,
  popularLabel,
  price,
  a11y,
  loading,
  disabled,
  onPress,
}: {
  pack: PolyPackOffer;
  title: string;
  description: string;
  bonus: string | null;
  popularLabel: string;
  price: string;
  a11y: string;
  loading: boolean;
  disabled: boolean;
  onPress: () => void;
}) {
  const popular = 'popular' in pack && pack.popular === true;
  const reduced = useReducedMotion();
  const scale = useSharedValue(1);
  const pulse = useSharedValue(0.55);
  useEffect(() => {
    if (!popular || reduced) return;
    pulse.value = withRepeat(
      withSequence(withTiming(1, { duration: 1300 }), withTiming(0.55, { duration: 1300 })),
      -1,
    );
  }, [popular, reduced, pulse]);
  const pressStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const glowStyle = useAnimatedStyle(() => ({ opacity: pulse.value }));

  return (
    <Animated.View style={[popular && styles.popularWrap, pressStyle]}>
      {popular ? (
        <Animated.View style={[styles.popularGlow, glowStyle]} pointerEvents="none" />
      ) : null}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={a11y}
        accessibilityState={{ disabled, busy: loading }}
        disabled={disabled}
        onPress={onPress}
        onPressIn={() => scale.set(withSpring(0.97, { damping: 18 }))}
        onPressOut={() => scale.set(withSpring(1, { damping: 14 }))}
        style={[styles.card, popular && styles.cardPopular, disabled && !loading && styles.dim]}
      >
        <PackArt pack={pack} />
        <View style={styles.cardBody}>
          {/* El título se lee entero (sin «…»); el bonus va en píldora dorada debajo si no entra. */}
          <View style={styles.cardTitleRow}>
            <Text style={styles.cardTitle}>{title}</Text>
            {bonus ? (
              <View style={styles.bonus}>
                <Text style={styles.bonusText}>{bonus}</Text>
              </View>
            ) : null}
          </View>
          <Text style={styles.cardDesc} numberOfLines={2}>
            {description}
          </Text>
        </View>
        <View style={styles.buyCol}>
          {popular ? (
            <View style={styles.badge}>
              <Star color="#5A2A00" fill="#5A2A00" size={12} />
              <Text style={styles.badgeText}>{popularLabel}</Text>
            </View>
          ) : null}
          <LinearGradient
            colors={popular ? ['#C27BFF', '#8B3DFF'] : ['#A45CFF', '#7A35F0']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.price}
          >
            {loading ? (
              <ActivityIndicator color={C.white} />
            ) : (
              <Text
                style={[styles.priceText, disabled && !loading && styles.priceTextOff]}
                numberOfLines={2}
              >
                {price}
              </Text>
            )}
          </LinearGradient>
        </View>
      </Pressable>
    </Animated.View>
  );
}

function SuccessModal({
  polys,
  title,
  body,
  button,
  onClose,
}: {
  polys: number | null;
  title: string;
  body: string;
  button: string;
  onClose: () => void;
}) {
  return (
    <Modal visible={polys !== null} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.modalBackdrop}>
        <Animated.View entering={calmEnter()} style={styles.modalCard}>
          <LegendaryChest size={120} open celebrate />
          <Text style={styles.modalTitle} accessibilityRole="header">
            {title}
          </Text>
          <Text style={styles.modalBody}>{body}</Text>
          <Pressable
            accessibilityRole="button"
            onPress={onClose}
            style={({ pressed }) => [pressed && styles.pressed]}
          >
            <LinearGradient colors={['#C27BFF', '#8B3DFF']} style={styles.modalButton}>
              <Text style={styles.priceText}>{button}</Text>
            </LinearGradient>
          </Pressable>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.night },
  content: { paddingHorizontal: 16, gap: 14 },
  header: { flexDirection: 'row', alignItems: 'center' },
  back: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(120, 80, 220, 0.35)',
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  balance: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 213, 74, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255, 213, 74, 0.45)',
  },
  balanceText: { color: C.gold, fontSize: 15, fontWeight: '900' },
  pressed: { opacity: 0.75 },
  titleRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  title: { color: C.white, fontSize: 24, fontWeight: '900', flexShrink: 1 },
  hero: { minHeight: 236, justifyContent: 'flex-end' },
  rays: { ...StyleSheet.absoluteFill, alignItems: 'flex-end' },
  raysGlow: { width: '70%', height: '100%', borderRadius: 200 },
  subtitle: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: '58%',
    color: C.white,
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
    fontWeight: '800',
    textShadowColor: 'rgba(0, 0, 0, 0.45)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },
  heroArt: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  mascot: { width: 166, height: 192 },
  pile: { width: 150, height: 130, marginBottom: 8, marginRight: 6 },
  gem: { position: 'absolute' },
  sparkA: { position: 'absolute', left: 0, top: 10 },
  sparkB: { position: 'absolute', right: 0, top: 26 },
  packs: { gap: 12 },
  loader: { marginVertical: 40 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 92,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 22,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  cardPopular: {
    borderWidth: 2,
    borderColor: '#D3A6FF',
    backgroundColor: 'rgba(110, 60, 220, 0.42)',
  },
  popularWrap: { marginTop: 10 },
  popularGlow: {
    ...StyleSheet.absoluteFill,
    borderRadius: 24,
    shadowColor: C.glow,
    shadowOpacity: 0.9,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 0 },
    elevation: 10,
    backgroundColor: 'rgba(177,108,255,0.08)',
  },
  dim: { opacity: 0.55 },
  packArt: { width: 62, height: 60 },
  cardBody: { flex: 1, gap: 4 },
  cardTitleRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6 },
  cardTitle: { color: C.white, fontSize: 21, lineHeight: 25, fontWeight: '900' },
  bonus: { backgroundColor: C.gold, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 3 },
  bonusText: { color: '#4A2300', fontSize: 12, fontWeight: '900' },
  cardDesc: { color: C.soft, fontSize: 14, fontWeight: '600' },
  buyCol: { alignItems: 'center', gap: 6 },
  badge: {
    position: 'absolute',
    top: -30,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: C.gold,
  },
  badgeText: { color: '#5A2A00', fontSize: 12, fontWeight: '800' },
  price: {
    minWidth: 96,
    maxWidth: 112,
    minHeight: 48,
    paddingHorizontal: 14,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  priceText: { color: C.white, fontSize: 17, fontWeight: '900', textAlign: 'center' },
  priceTextOff: { fontSize: 12, lineHeight: 15 },
  notice: {
    borderRadius: 16,
    padding: 12,
    backgroundColor: 'rgba(255, 213, 74, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255, 213, 74, 0.35)',
    gap: 6,
    alignItems: 'center',
  },
  noticeText: { color: C.white, fontSize: 14, textAlign: 'center' },
  retry: { color: C.gold, fontSize: 14, fontWeight: '800' },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 8 },
  line: { flex: 1, height: 1, backgroundColor: C.cardBorder },
  dividerText: { color: C.white, fontSize: 16, fontWeight: '800', textAlign: 'center' },
  uses: { flexDirection: 'row', gap: 8 },
  use: {
    flex: 1,
    alignItems: 'center',
    gap: 8,
    paddingVertical: 14,
    paddingHorizontal: 4,
    borderRadius: 18,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  useEmoji: { fontSize: 34, lineHeight: 42 },
  useText: { color: C.white, fontSize: 12, fontWeight: '800', textAlign: 'center' },
  legal: { color: 'rgba(217,204,255,0.6)', fontSize: 11, textAlign: 'center', marginTop: 4 },
  modalBackdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: 'rgba(6, 3, 18, 0.78)',
  },
  modalCard: {
    width: '100%',
    maxWidth: 360,
    alignItems: 'center',
    gap: 10,
    padding: 24,
    borderRadius: 28,
    backgroundColor: C.deep,
    borderWidth: 1.5,
    borderColor: '#D3A6FF',
  },
  modalTitle: { color: C.white, fontSize: 24, fontWeight: '900', textAlign: 'center' },
  modalBody: { color: C.soft, fontSize: 16, textAlign: 'center' },
  modalButton: {
    marginTop: 8,
    minWidth: 180,
    minHeight: 50,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
