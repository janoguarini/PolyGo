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
import { cosmeticStrings } from '@/features/cosmetics/strings';
import { Figure, type Outfit } from './Figure';
import { formatPolys } from './formatPolys';
import { goalPack, smallestFit, type Goal } from './goal';
import { GoalFigure, GoalShowcase, wearing } from './GoalShowcase';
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
  | 'polys_store_viewed'
  | 'polys_pack_selected'
  | 'polys_purchase_started'
  | 'polys_purchase_result'
  | 'polys_goal_used';

export interface UsedGoal {
  balance: number;
  /** false: se compró pero quedó guardado, porque no combina con el avatar. */
  equipped?: boolean;
}

/** Lo que toca la tienda y el servidor. La prueba de Configuración pasa uno simulado. */
export interface StorePort {
  load: () => Promise<PolyPacksState>;
  buy: (pack: PolyPackOffer, balance: number | null) => Promise<BuyPolysOutcome>;
  /** Acredita compras pagadas que habían quedado sin acreditar. */
  recover: () => Promise<PolysSyncResult | null>;
  /** Gasta los Polys en la meta. Falla si el servidor no lo hizo. */
  use: (goal: Goal) => Promise<UsedGoal>;
  track: (event: StoreEvent, props: Record<string, string | number | null>) => void;
}

const PICK_SOUNDS: readonly SoundEffect[] = ['star1', 'star1', 'star2', 'star3', 'star3'];

/** Lo que el servidor acreditó. */
interface Credited {
  polys: number;
  balance: number | null;
  /** La meta que tenía al pagar: con el saldo nuevo ya le alcanza y deja de serlo. */
  goal: Goal | null;
}

function cheer() {
  playSound('complete');
  void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
}

/** De dónde viene y cuánto le falta, para la medición. Sin montos de dinero. */
function aboutGoal(
  goal: Goal | null,
  balance: number | undefined,
): Record<string, string | number> {
  if (!goal) return { origin: 'balance' };
  return {
    origin: goal.kind,
    ...(goal.kind === 'item' ? { item_id: goal.item.id } : null),
    ...(balance === undefined ? null : { missing: Math.max(0, goal.price - balance) }),
  };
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
  goal = null,
  banner,
  onBack,
  onDone,
  onShop,
}: {
  port: StorePort;
  /** undefined mientras carga. */
  balance: number | undefined;
  shopper: Omit<Shopper, 'avatarId'> | null;
  mine: Outfit | null;
  /** Para qué le faltan Polys. undefined mientras se averigua; null sin meta. */
  goal?: Goal | null | undefined;
  /** Aviso fijo arriba de todo (la prueba dice que no cobra). */
  banner?: string;
  onBack: () => void;
  /** Después de estrenar o de recuperar la racha: vuelve a donde estaba. */
  onDone: () => void;
  /** A la Tienda, con ese artículo elegido. */
  onShop: (itemId: string | null) => void;
}) {
  const t = useStrings(buyPolysStrings);
  const cosmetics = useStrings(cosmeticStrings);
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
  const [using, setUsing] = useState(false);
  const [useFailed, setUseFailed] = useState(false);
  const [used, setUsed] = useState<{ goal: Goal; result: UsedGoal } | null>(null);
  /** Se marca en el mismo toque: dos toques seguidos no abren dos pagos. */
  const paying = useRef(false);
  const spending = useRef(false);
  const goalNow = useRef(goal);
  useEffect(() => {
    goalNow.current = goal;
  }, [goal]);

  const load = useCallback(() => {
    void port.load().then(setState);
  }, [port]);
  useEffect(load, [load]);

  const celebrate = useCallback((won: Credited) => {
    cheer();
    setMessage(null);
    setUseFailed(false);
    setCredited(won);
  }, []);

  // Compras pagadas que no llegaron a acreditarse (red, cierre de la app): se acreditan al volver a la
  // pantalla. Idempotente en el servidor. Con un pago en curso, el resultado lo da ese pago.
  useFocusEffect(
    useCallback(() => {
      void port.recover().then((r) => {
        if (r && r.credited > 0 && !paying.current) {
          celebrate({ polys: r.credited, balance: r.balance, goal: goalNow.current ?? null });
        }
      });
    }, [port, celebrate]),
  );

  const about = aboutGoal(goal ?? null, balance);
  const viewed = useRef(false);
  useEffect(() => {
    if (viewed.current || goal === undefined) return;
    viewed.current = true;
    port.track('polys_store_viewed', about);
  }, [port, goal, about]);

  useEffect(() => {
    if (!credited && !used) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (used) onDone();
      else if (!spending.current) setCredited(null);
      return true;
    });
    return () => sub.remove();
  }, [credited, used, onDone]);

  const loading = state === null;
  const packs = state?.packs ?? PACKS_WITHOUT_PRICES;
  const valid = packs.find((p) => p.productId === picked && (loading || forSale(p)));
  const wanted = goal && balance !== undefined ? goalPack(packs, balance, goal.price) : null;
  const pack = valid ?? packs.find((p) => p.productId === (wanted ?? defaultPack(packs)))!;
  const look = shopper && mine ? lookFor(pack.polys, { ...shopper, avatarId: mine.avatarId }) : [];

  const best = bestValue(packs);
  const fit = wanted
    ? smallestFit([packs.find((p) => p.productId === wanted)!], balance!, goal!.price)
    : null;
  const tags: Partial<Record<PolyProductId, string>> = goal
    ? fit
      ? { [fit]: t.fits }
      : {}
    : { ...(best ? { [best]: t.bestValue } : null), [RECOMMENDED]: t.recommended };

  const select = (next: PolyPackOffer) => {
    if (next.productId === pack.productId || paying.current) return;
    setPicked(next.productId);
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    playSound(PICK_SOUNDS[packs.indexOf(next)] ?? 'star1');
    port.track('polys_pack_selected', { ...about, product_id: next.productId });
  };

  const buy = async () => {
    if (paying.current || !forSale(pack)) return;
    paying.current = true;
    setMessage(null);
    setBuying(true);
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const event = { ...about, product_id: pack.productId };
    port.track('polys_purchase_started', event);
    const outcome = await port
      .buy(pack, balance ?? null)
      .catch((): BuyPolysOutcome => ({ status: 'error' }));
    paying.current = false;
    setBuying(false);
    port.track('polys_purchase_result', { ...event, result: outcome.status });
    switch (outcome.status) {
      case 'success':
        return celebrate({ ...outcome, goal: goal ?? null });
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

  /** Gasta los Polys en la meta, una sola vez por más que se toque dos. */
  const spend = async (target: Goal) => {
    if (spending.current) return;
    spending.current = true;
    setUseFailed(false);
    setUsing(true);
    const result = await port.use(target).catch(() => null);
    spending.current = false;
    setUsing(false);
    port.track('polys_goal_used', {
      ...aboutGoal(target, undefined),
      result: result ? 'success' : 'error',
    });
    if (!result) return setUseFailed(true);
    cheer();
    setCredited(null);
    setUsed({ goal: target, result });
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

  const nameOf = (g: Goal) => (g.kind === 'item' ? cosmetics.name(g.item) : '');

  if (used) {
    const { goal: target, result } = used;
    const left = formatPolys(result.balance, language);
    const title = target.kind === 'item' ? t.worn(nameOf(target)) : t.saved(target.days);
    return (
      <View style={styles.root}>
        <StatusBar style="light" />
        {sign}
        <WinScreen
          key="used"
          art={mine ? <GoalFigure goal={target} mine={mine} size={sizes.winFigure} /> : null}
          title={
            <Text style={styles.winTitle} accessibilityRole="header">
              {title}
            </Text>
          }
          body={t.left(left)}
          accent={left}
          say={`${title}. ${t.left(left)}`}
          notice={result.equipped === false ? cosmetics.stored(nameOf(target)) : null}
          fire={target.kind === 'streak'}
          primary={{ label: t.go, onPress: onDone }}
          sizes={sizes}
          insets={{ top, bottom: insets.bottom }}
          moving={moving}
        />
      </View>
    );
  }

  if (credited) {
    const total = credited.balance === null ? '' : formatPolys(credited.balance, language);
    const target = credited.goal;
    const ready = target !== null && (credited.balance ?? balance ?? 0) >= target.price;
    const won =
      shopper && mine ? lookFor(credited.polys, { ...shopper, avatarId: mine.avatarId }) : [];
    const body = total ? t.nowHave(total) : null;
    return (
      <View style={styles.root}>
        <StatusBar style="light" />
        {sign}
        <WinScreen
          key="credited"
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
          notice={useFailed ? t.useFailed : null}
          primary={
            ready
              ? {
                  label: target.kind === 'item' ? t.wear(nameOf(target)) : t.repair,
                  loading: using,
                  onPress: () => void spend(target),
                }
              : {
                  label: t.toShop,
                  onPress: () => {
                    setCredited(null);
                    // Si todavía le falta para el artículo, a ese artículo; si no, al primero del look.
                    onShop((target?.kind === 'item' ? target.item.id : won[0]?.id) ?? null);
                  },
                }
          }
          secondary={{ label: t.later, onPress: () => setCredited(null) }}
          sizes={sizes}
          insets={{ top, bottom: insets.bottom }}
          moving={moving}
        />
      </View>
    );
  }

  const scene =
    goal === undefined
      ? null
      : goal
        ? mine && wearing(goal, mine).backgroundId
        : (look.find((i) => i.kind === 'background')?.id ?? null);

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
              backgroundId={scene}
              glow={goal?.kind === 'streak' ? 'fire' : 'violet'}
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
            {goal && balance !== undefined ? (
              <GoalShowcase
                goal={goal}
                balance={balance}
                polys={pack.polys}
                mine={mine}
                sizes={sizes}
              />
            ) : (
              <LookShowcase
                polys={pack.polys}
                look={goal === undefined ? [] : look}
                mine={shopper && goal !== undefined ? mine : null}
                sizes={sizes}
              />
            )}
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
  // Por encima de la capa oscura de la meta.
  bar: { zIndex: 1, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14 },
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
  winTitle: {
    fontSize: 31,
    lineHeight: 36,
    fontWeight: '900',
    letterSpacing: -0.9,
    color: C.white,
    textAlign: 'center',
  },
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
