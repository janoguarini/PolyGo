import { useFocusEffect } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ChevronLeft } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BackHandler,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { PolyProductId } from '@shared/polyPacks';
import { lookFor, type Shopper } from '@shared/polyLooks';

import { Text } from '@/design-system';
import { AppImage } from '@/design-system/components/AppImage';
import { useInterfaceLanguage, useStrings } from '@/i18n';
import { playSound, type SoundEffect } from '@/lib/sounds';

import type { BuyPolysOutcome, PolyPackOffer, PolyPacksState, PolysSyncResult } from '../buyPolys';
import { buyPolysStrings } from '../buyPolysStrings';
import { Figure, type Outfit } from './Figure';
import { formatPolys } from './formatPolys';
import { GoldButton } from './GoldButton';
import { MIN_BOTTOM, storeLayout } from './layout';
import { LookShowcase } from './LookShowcase';
import { useOnScreen } from './motion';
import { PackGrid } from './PackGrid';
import {
  bestValue,
  defaultPack,
  forSale,
  packForAmount,
  PACKS_WITHOUT_PRICES,
  RECOMMENDED,
} from './packs';
import { Scene } from './Scene';
import { C, COIN, PACK_ART } from './theme';
import { CountUp, WinScreen } from './WinScreen';

export type StoreEvent =
  'polys_store_viewed' | 'polys_pack_selected' | 'polys_purchase_started' | 'polys_purchase_result';

/** Lo que toca la tienda y el servidor. La prueba de Configuración pasa uno simulado. */
export interface StorePort {
  load: () => Promise<PolyPacksState>;
  buy: (pack: PolyPackOffer, balance: number | null) => Promise<BuyPolysOutcome>;
  /** Acredita compras pagadas que habían quedado sin acreditar. */
  recover: () => Promise<PolysSyncResult | null>;
  track: (event: StoreEvent, props: Record<string, string | number | null>) => void;
}

const PICK_SOUNDS: readonly SoundEffect[] = ['star1', 'star1', 'star2', 'star3', 'star3'];

/** Lo que el servidor acreditó. */
interface Credited {
  polys: number;
  balance: number | null;
}

/**
 * «Comprar Polys»: la vidriera con lo que alcanza, los packs y el botón. Elegir un pack no compra nada, y
 * sólo se festeja lo que el servidor ya acreditó.
 */
export function PolysStore({
  port,
  balance,
  shopper,
  mine,
  banner,
  onBack,
  onShop,
}: {
  port: StorePort;
  /** undefined mientras carga. */
  balance: number | undefined;
  shopper: Omit<Shopper, 'avatarId'> | null;
  mine: Outfit | null;
  /** Aviso fijo arriba de todo (la prueba dice que no cobra). */
  banner?: string;
  onBack: () => void;
  /** A la Tienda, con ese artículo elegido. */
  onShop: (itemId: string | null) => void;
}) {
  const t = useStrings(buyPolysStrings);
  const language = useInterfaceLanguage();
  const insets = useSafeAreaInsets();
  const window = useWindowDimensions();
  const [height, setHeight] = useState(window.height);
  const sizes = storeLayout(height - insets.top);
  const moving = useOnScreen();

  const [state, setState] = useState<PolyPacksState | null>(null);
  const [picked, setPicked] = useState<PolyProductId | null>(null);
  const [buying, setBuying] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [credited, setCredited] = useState<Credited | null>(null);
  /** Se marca en el mismo toque: dos toques seguidos no abren dos pagos. */
  const paying = useRef(false);

  const load = useCallback(() => {
    void port.load().then(setState);
  }, [port]);
  useEffect(load, [load]);

  const celebrate = useCallback((won: Credited) => {
    playSound('complete');
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setMessage(null);
    setCredited(won);
  }, []);

  // Compras pagadas que no llegaron a acreditarse (red, cierre de la app): se acreditan al volver a la
  // pantalla. Idempotente en el servidor. Con un pago en curso, el resultado lo da ese pago.
  useFocusEffect(
    useCallback(() => {
      void port.recover().then((r) => {
        if (r && r.credited > 0 && !paying.current) {
          celebrate({ polys: r.credited, balance: r.balance });
        }
      });
    }, [port, celebrate]),
  );

  useEffect(() => {
    port.track('polys_store_viewed', { origin: 'balance' });
  }, [port]);

  useEffect(() => {
    if (!credited) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      setCredited(null);
      return true;
    });
    return () => sub.remove();
  }, [credited]);

  const loading = state === null;
  const packs = state?.packs ?? PACKS_WITHOUT_PRICES;
  const valid = packs.find((p) => p.productId === picked && (loading || forSale(p)));
  const pack = valid ?? packs.find((p) => p.productId === defaultPack(packs))!;
  const look = shopper && mine ? lookFor(pack.polys, { ...shopper, avatarId: mine.avatarId }) : [];

  const best = bestValue(packs);
  const tags: Partial<Record<PolyProductId, string>> = {
    ...(best ? { [best]: t.bestValue } : null),
    [RECOMMENDED]: t.recommended,
  };

  const select = (next: PolyPackOffer) => {
    if (next.productId === pack.productId || paying.current) return;
    setPicked(next.productId);
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    playSound(PICK_SOUNDS[packs.indexOf(next)] ?? 'star1');
    port.track('polys_pack_selected', { origin: 'balance', product_id: next.productId });
  };

  const buy = async () => {
    if (paying.current || !forSale(pack)) return;
    paying.current = true;
    setMessage(null);
    setBuying(true);
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const event = { origin: 'balance', product_id: pack.productId };
    port.track('polys_purchase_started', event);
    const outcome = await port
      .buy(pack, balance ?? null)
      .catch((): BuyPolysOutcome => ({ status: 'error' }));
    paying.current = false;
    setBuying(false);
    port.track('polys_purchase_result', { ...event, result: outcome.status });
    switch (outcome.status) {
      case 'success':
        return celebrate(outcome);
      case 'cancelled':
        return; // cerró la hoja de pago: no es un error
      case 'confirming':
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

  const retry = () => {
    setState(null);
    load();
  };
  const notice =
    message ??
    (state?.status === 'unavailable'
      ? t.unavailable
      : state?.status === 'error'
        ? t.loadError
        : null);

  const amount = formatPolys(pack.polys, language);
  const price = pack.priceString
    ? `${pack.priceString} · ${t.once}`
    : loading
      ? ''
      : t.unavailablePrice;
  const sign = banner ? (
    <Text style={[styles.banner, { paddingTop: insets.top + 4 }]}>{banner}</Text>
  ) : null;
  const top = banner ? 0 : insets.top;

  if (credited) {
    const total = credited.balance === null ? '' : formatPolys(credited.balance, language);
    const won =
      shopper && mine ? lookFor(credited.polys, { ...shopper, avatarId: mine.avatarId }) : [];
    const body = total ? t.nowHave(total) : null;
    return (
      <View style={styles.root}>
        <StatusBar style="light" />
        {sign}
        <WinScreen
          art={
            <Figure size={sizes.winArt} name="pack">
              <AppImage
                source={PACK_ART[packForAmount(credited.polys)]}
                style={{ width: sizes.winArt * 1.4, height: sizes.winArt }}
                resizeMode="contain"
              />
            </Figure>
          }
          title={<CountUp polys={credited.polys} />}
          body={body}
          accent={total}
          say={`+${t.polys(formatPolys(credited.polys, language))}. ${body ?? ''}`}
          primary={{
            label: t.toShop,
            onPress: () => {
              setCredited(null);
              onShop(won[0]?.id ?? null);
            },
          }}
          secondary={{ label: t.later, onPress: () => setCredited(null) }}
          sizes={sizes}
          insets={{ top, bottom: insets.bottom }}
          moving={moving}
        />
      </View>
    );
  }

  return (
    <View style={styles.root} onLayout={(e) => setHeight(e.nativeEvent.layout.height)}>
      <StatusBar style="light" />
      {sign}
      <ScrollView
        contentInsetAdjustmentBehavior="never"
        alwaysBounceVertical={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.page, { paddingBottom: sizes.foot }]}
        testID="store-scroll"
      >
        <View style={[styles.stage, { paddingTop: top }]}>
          <View style={styles.scene}>
            <Scene
              backgroundId={look.find((i) => i.kind === 'background')?.id ?? null}
              moving={moving}
            />
          </View>
          <View style={[styles.bar, { minHeight: sizes.bar }]}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t.back}
              onPress={onBack}
              style={({ pressed }) => [styles.back, pressed && styles.pressed]}
            >
              <ChevronLeft color={C.white} size={26} />
            </Pressable>
            <Text
              style={styles.title}
              accessibilityRole="header"
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {t.title}
            </Text>
            <View
              style={styles.balance}
              accessible
              accessibilityLabel={
                balance === undefined ? undefined : t.polys(formatPolys(balance, language))
              }
            >
              <AppImage source={COIN} style={styles.coin} resizeMode="contain" />
              <Text style={styles.balanceText}>
                {balance === undefined ? '…' : formatPolys(balance, language)}
              </Text>
            </View>
          </View>
          <View style={[styles.hero, { minHeight: sizes.hero, paddingBottom: sizes.heroBottom }]}>
            <LookShowcase
              polys={pack.polys}
              look={look}
              mine={shopper ? mine : null}
              sizes={sizes}
            />
          </View>
        </View>
        <PackGrid
          packs={packs}
          loading={loading}
          selected={pack.productId}
          tags={tags}
          locked={buying}
          sizes={sizes}
          onSelect={select}
        />
      </ScrollView>
      <View style={[styles.foot, { paddingBottom: Math.max(insets.bottom, MIN_BOTTOM) }]}>
        {/* Lo que se desplaza se pierde de a poco debajo del botón. */}
        <LinearGradient
          colors={['rgba(12,8,32,0)', C.night]}
          style={[styles.fade, { top: -sizes.foot, height: sizes.foot }]}
          pointerEvents="none"
        />
        {notice ? (
          <View style={styles.notice} accessibilityLiveRegion="polite">
            <Text style={styles.noticeText}>{notice}</Text>
            {state?.status === 'error' ? (
              <Pressable accessibilityRole="button" onPress={retry} style={styles.retry}>
                <Text style={styles.retryText}>{t.retry}</Text>
              </Pressable>
            ) : null}
          </View>
        ) : null}
        <GoldButton
          label={t.buy(amount)}
          detail={price}
          loading={buying}
          disabled={!forSale(pack)}
          onPress={() => void buy()}
          sizes={sizes}
          moving={moving}
        />
        <Text style={[styles.legal, { marginTop: sizes.legalTop, lineHeight: sizes.legalLine }]}>
          {t.legal}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.night },
  page: { flexGrow: 1 },
  stage: { flexGrow: 1 },
  // El dibujo llega hasta arriba de todo y se funde justo antes de los packs.
  scene: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 20 },
  bar: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14 },
  back: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(12,8,32,0.5)',
  },
  pressed: { opacity: 0.7 },
  title: {
    flex: 1,
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '900',
    letterSpacing: -0.4,
    color: C.white,
    textShadowColor: 'rgba(0,0,0,0.67)',
    textShadowRadius: 10,
    textShadowOffset: { width: 0, height: 1 },
  },
  balance: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 36,
    paddingLeft: 7,
    paddingRight: 12,
    borderRadius: 99,
    borderWidth: 1.5,
    borderColor: 'rgba(255,213,74,0.5)',
    backgroundColor: 'rgba(12,8,32,0.7)',
  },
  coin: { width: 22, height: 22 },
  balanceText: {
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '900',
    color: C.gold,
    fontVariant: ['tabular-nums'],
  },
  hero: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: 14,
  },
  foot: { paddingHorizontal: 14, backgroundColor: C.night },
  fade: { position: 'absolute', left: 0, right: 0 },
  notice: { alignItems: 'center', paddingBottom: 8 },
  noticeText: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '700',
    color: C.white,
    textAlign: 'center',
  },
  retry: { minHeight: 44, paddingHorizontal: 20, justifyContent: 'center' },
  retryText: { fontSize: 15, lineHeight: 20, fontWeight: '900', color: C.gold },
  legal: { fontSize: 12, color: C.muted, textAlign: 'center' },
  banner: {
    paddingBottom: 4,
    paddingHorizontal: 14,
    fontSize: 13,
    lineHeight: 17,
    fontWeight: '800',
    color: '#3A1D00',
    textAlign: 'center',
    backgroundColor: C.gold,
  },
});
