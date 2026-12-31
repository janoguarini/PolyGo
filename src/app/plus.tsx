import { useQuery, useQueryClient } from '@tanstack/react-query';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AlertTriangle, X } from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  ActivityIndicator,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
  type TextInstance,
} from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';

import { Mascot } from '@/design-system';
import { AppImage } from '@/design-system/components/AppImage';
import { plusFox } from '@/design-system/imageData.generated';
import { useAuth } from '@/features/auth/AuthProvider';
import { useEnergy } from '@/features/plus/api';
import { applyPlusNow, confirmPlusSoon } from '@/features/plus/applyPlusNow';
import { GoldButton } from '@/features/plus/components/GoldButton';
import { PlusWelcomeCelebration } from '@/features/plus/components/PlusWelcomeCelebration';
import { RetentionOfferSheet } from '@/features/plus/components/RetentionOfferSheet';
import { useEntitlementsQuery } from '@/features/plus/entitlements';
import { plusSource } from '@/features/plus/plusLink';
import {
  acceptRetentionOffer,
  getRetentionOffer,
  manageSubscription,
  plusOfferQuery,
  purchase,
  restore,
  storeSupported,
  syncEntitlementsWithServer,
  type RetentionOffer,
} from '@/features/plus/purchases';
import { FeatureTable } from '@/features/plus/screen/FeatureTable';
import { HeroCard } from '@/features/plus/screen/HeroCard';
import { featureRows, type Hero } from '@/features/plus/screen/hero';
import { neededHeight, plusLayout, WHEN_LINE } from '@/features/plus/screen/layout';
import { C, GOLD, MAX_FONT, Pop, T, tall, type Fit } from '@/features/plus/screen/look';
import { Plans, unitsBelow, type PlanView } from '@/features/plus/screen/Plans';
import { PlusNotice } from '@/features/plus/screen/PlusNotice';
import { previewOf } from '@/features/plus/screen/previews';
import { buzz, useEntrance } from '@/features/plus/screen/useEntrance';
import { useHero } from '@/features/plus/screen/useHero';
import { useTrialAsk } from '@/features/plus/screen/useTrialAsk';
import { simulatedOffer, useTrialSimulation } from '@/features/plus/simulateTrial';
import {
  annualSavings,
  formatPerMonth,
  type OfferState,
  type PlusPlanId,
  type PurchaseOutcome,
  type RestoreOutcome,
  type StorePlan,
} from '@/features/plus/store';
import { APPLE_STANDARD_EULA } from '@/features/plus/storeConfig';
import { trialTimeline } from '@/features/plus/trial';
import { TrialNoticeView } from '@/features/push/components/PushAskSheet';
import { usePhonePermission } from '@/features/push/permission';
import { useLocale, useStrings } from '@/i18n';
import { plusStrings } from '@/i18n/screens/plus';
import { plusRetentionStrings } from '@/i18n/screens/plusRetention';
import { plusScreenStrings } from '@/i18n/screens/plusScreen';
import { plusTrialStrings } from '@/i18n/screens/plusTrial';
import { track } from '@/lib/analytics';
import { env } from '@/lib/env';
import { metaPurchase, metaTrial } from '@/lib/metaEvents';
import { playSound } from '@/lib/sounds';
import { useScreenReader } from '@/lib/useScreenReader';

/** Con qué diseño se midió cada apertura y cada compra. */
const LAYOUT = 'short_v1';
/** Ancho máximo del contenido (tablets). */
const MAX_WIDTH = 480;
const SIDE = 16;
/** Ancho / alto de assets/plus/plus-fox.webp. */
const FOX_ASPECT = 531 / 451;

type Busy = null | 'purchase' | 'restore' | 'manage' | 'retention';
type Notice =
  | { kind: 'purchase'; outcome: PurchaseOutcome }
  | { kind: 'restore'; outcome: RestoreOutcome }
  | { kind: 'retention'; outcome: 'success' };

/**
 * PolyGo Plus en una sola pantalla, sin deslizar: lo que la persona ya tiene (sus errores, su semana, su
 * partida o su energía), qué suma Plus, los dos planes y la compra. Con la letra agrandada desliza y los
 * planes y el botón quedan fijos abajo.
 * Precios y días gratis: los de la tienda (RevenueCat), plan por plan; nada de importes fijos.
 * Plus se activa recién cuando el servidor lo confirma (get_energy / get_entitlements).
 */
export default function PlusScreen() {
  const t = useStrings(plusStrings);
  const tt = useStrings(plusTrialStrings);
  const tr = useStrings(plusRetentionStrings);
  const ts = useStrings(plusScreenStrings);
  const locale = useLocale();
  const energy = useEnergy();
  const ent = useEntitlementsQuery();
  const { session } = useAuth();
  const userId = session?.user.id ?? 'anonymous';
  const queryClient = useQueryClient();
  const offer = useQuery(plusOfferQuery(userId));
  const params = useLocalSearchParams<{
    source?: string;
    missed?: string;
    preview?: string;
    trial?: string;
  }>();
  // Panel interno: un caso de ejemplo o la prueba simulada no abren la tienda ni mandan eventos.
  const [preview] = useState(() => previewOf(params));
  const phone = usePhonePermission();
  const permission = phone ?? (preview ? { granted: false, canAskAgain: true } : null);
  const simulated = useTrialSimulation();
  const sim = preview?.trial ?? simulated;
  const source = preview?.source ?? plusSource(params.source);

  // El anual viene elegido, entre por donde entre; el mensual queda al lado, a un toque.
  const [plan, setPlan] = useState<PlusPlanId>('annual');
  const [busy, setBusy] = useState<Busy>(null);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [retention, setRetention] = useState<RetentionOffer | null>(null);
  const [retentionError, setRetentionError] = useState(false);
  // Festejo a pantalla completa al hacerse Plus (no un simple «Listo»). 'trial': empezó los días gratis.
  const [celebrate, setCelebrate] = useState<null | 'paid' | 'trial'>(null);
  const trialAsk = useTrialAsk(userId, () => {
    if (router.canGoBack()) router.back();
  });

  const isPlus = energy.view?.plus === true && !sim;
  const adFree = ent.data?.adFree === true;
  const detail = ent.data?.detail ?? null;
  const expired =
    !isPlus &&
    !sim &&
    detail?.expiresAt != null &&
    ent.data != null &&
    // Con la hora del servidor: adelantar el reloj del teléfono no cambia nada.
    Date.parse(detail.expiresAt) <= Date.parse(ent.data.serverNow);

  const hero = useHero({
    source,
    missed: preview ? preview.missed : missedOf(params.missed),
    energy: preview?.energy ?? energy.view?.energy ?? null,
    ready: Boolean(preview) || !ent.isLoading,
    coach: preview?.coach,
  });

  const offerState: OfferState | null = sim
    ? {
        status: 'available',
        offer: simulatedOffer(offer.data?.status === 'available' ? offer.data.offer : null, sim),
      }
    : readOffer(offer);
  const available = offerState?.status === 'available' ? offerState.offer : null;
  const monthly = available?.monthly ?? null;
  const annual = available?.annual ?? null;
  const removeAds = available?.removeAds ?? null;
  const savings = annualSavings(monthly, annual);
  const selected = plan === 'annual' ? (annual ?? monthly) : (monthly ?? annual);
  const selectedId: PlusPlanId | null = selected
    ? selected === annual
      ? 'annual'
      : 'monthly'
    : null;
  const yearly = selectedId === 'annual';
  const timeline = selected ? trialTimeline(selected, new Date()) : null;
  // Sólo se promete el aviso si va a poder llegar: con el permiso dado o si todavía se puede pedir.
  const reminded =
    timeline?.remindIn != null &&
    permission !== null &&
    (permission.granted || permission.canAskAgain);

  // El precio por mes del anual sale de la tienda (mismo formato que los demás precios); si no lo da,
  // se calcula con Intl.
  const annualPerMonth = annual
    ? (annual.pricePerMonthString ??
      (savings ? formatPerMonth(savings.perMonth, annual.currencyCode, locale) : null))
    : null;
  const plans: PlanView[] = [
    annual && {
      id: 'annual' as const,
      name: ts.annual,
      price: annual.priceString,
      unit: ts.perYear,
      note: annualPerMonth ? ts.monthOfAnnual(annualPerMonth) : '',
      badge: savings ? ts.save(savings.percent) : undefined,
    },
    monthly && {
      id: 'monthly' as const,
      name: ts.monthly,
      price: monthly.priceString,
      unit: ts.perMonth,
      note: ts.monthlyNote,
    },
  ].filter((p) => p !== null);

  // Medidas: el alto útil de verdad, sin las barras del teléfono.
  const window = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [measured, setMeasured] = useState<number | null>(null);
  const [contentFits, setContentFits] = useState<boolean | null>(null);
  const heights = useRef({ viewport: 0, content: 0 });
  /** Cualquiera de los dos altos puede llegar primero, o cambiar después. */
  const checkFit = (changed: Partial<typeof heights.current>) => {
    const { viewport, content } = Object.assign(heights.current, changed);
    if (viewport > 0 && content > 0) setContentFits(content <= viewport + 1);
  };
  const width = Math.min(window.width, MAX_WIDTH) - SIDE * 2;
  const usable = (measured ?? window.height) - insets.top - insets.bottom;
  const grow = Math.min(MAX_FONT, Math.max(1, window.fontScale));
  const first = plusLayout(usable).sizes;
  const below = unitsBelow(plans, first, width, grow);
  const { sizes, tight } = plusLayout(usable, below);
  const rows = featureRows(source, tight);
  // Letra agrandada, o un teléfono más bajo que el más bajo previsto.
  const scrolls = grow > 1 || neededHeight(sizes, rows.length, below) > usable;
  const fit: Fit = { sizes, grow };

  const reader = useScreenReader();
  const still = useReducedMotion() || reader;
  const { stage, finish } = useEntrance(isPlus ? null : hero, rows.length, still);

  // Foco del lector de pantalla en el título, apenas se sabe cuál es.
  const title = useRef<TextInstance>(null);
  const titled = isPlus || hero !== null;
  useEffect(() => {
    if (!reader || !titled) return;
    const timer = setTimeout(() => {
      if (title.current) AccessibilityInfo.sendAccessibilityEvent(title.current, 'focus');
    }, 300);
    return () => clearTimeout(timer);
  }, [reader, titled]);

  // Analítica: cuánta gente llega, qué vio, y si se fue sin comprar.
  const quiet = sim !== null;
  const heroId = hero?.id ?? null;
  const store = offerState?.status ?? null;
  const readySent = useRef(false);
  const bought = useRef(false);
  const closing = useRef({ quiet, isPlus, source, hero: heroId, plan: selectedId });
  useEffect(() => {
    closing.current = { quiet, isPlus, source, hero: heroId, plan: selectedId };
  });
  useEffect(() => {
    if (!closing.current.quiet) track('plus_viewed', { source, layout: LAYOUT });
  }, [source]);
  useEffect(() => {
    if (quiet || isPlus || readySent.current || !heroId || !store || contentFits === null) return;
    readySent.current = true;
    track('plus_ready', {
      source,
      layout: LAYOUT,
      hero: heroId,
      store,
      trial_days: timeline?.days ?? null,
      plan: selectedId,
      fits: contentFits,
    });
  }, [quiet, isPlus, heroId, store, contentFits, source, timeline?.days, selectedId]);
  useEffect(() => {
    const opened = Date.now();
    return () => {
      const { quiet: silent, isPlus: active, ...seen } = closing.current;
      if (silent || active || bought.current) return;
      track('plus_closed', { ...seen, seconds: Math.round((Date.now() - opened) / 1000) });
    };
  }, []);

  // Plus queda activo en todas las pantallas al instante (Coach, energía…), sin salir y volver.
  const refreshEntitlements = (confirmed: boolean) => applyPlusNow(queryClient, userId, confirmed);
  const runPurchase = (item: StorePlan, wants: 'plus' | 'ad_free') => {
    if (busy) return;
    buzz();
    playSound('complete', { volume: 0.5 });
    if (sim) {
      if (wants === 'plus') setCelebrate(sim === 'available' ? 'trial' : 'paid');
      return;
    }
    setBusy('purchase');
    setNotice(null);
    const seen = {
      source,
      plan: item === annual ? 'annual' : item === monthly ? 'monthly' : null,
      hero: heroId,
      layout: LAYOUT,
    };
    const product = {
      product_id: item.productId,
      wants,
      price: item.price,
      currency: item.currencyCode,
      ...seen,
    };
    track('purchase_started', product);
    void purchase(item, wants)
      .then(({ outcome, trial }) => {
        const paid = outcome === 'success' || outcome === 'confirming';
        if (paid) bought.current = true;
        if (paid && trial) {
          // Todavía no se cobró nada: no es una venta para PostHog ni para Meta.
          track('trial_started', { product_id: item.productId, ...seen });
          metaTrial(item.productId);
        } else {
          track(paid ? 'purchase_completed' : 'purchase_failed', { ...product, outcome });
          if (paid) {
            metaPurchase({
              price: item.price,
              currency: item.currencyCode,
              productId: item.productId,
              kind: wants,
            });
          }
        }
        if (paid && wants === 'plus') setCelebrate(trial ? 'trial' : 'paid');
        else setNotice({ kind: 'purchase', outcome });
        if (paid) refreshEntitlements(outcome === 'success' && wants === 'plus');
        if (outcome === 'confirming' && wants === 'plus') {
          confirmPlusSoon(queryClient, userId, syncEntitlementsWithServer);
        }
      })
      .finally(() => setBusy(null));
  };
  const runRestore = () => {
    if (busy || quiet) return;
    setBusy('restore');
    setNotice(null);
    void restore()
      .then((outcome) => {
        setNotice({ kind: 'restore', outcome });
        if (outcome === 'restored') {
          bought.current = true;
          refreshEntitlements(false);
        }
      })
      .finally(() => setBusy(null));
  };
  // «Gestionar suscripción»: antes de ir a la tienda (donde se da de baja), una única oferta de 50 %.
  // Si no corresponde (ya la usó, Android, la tienda no la trae), abre la tienda como siempre.
  const runManage = () => {
    if (busy) return;
    setBusy('manage');
    setNotice(null);
    void getRetentionOffer(detail?.productId ?? null)
      .then((found) => {
        if (found) {
          track('retention_offer_shown', { product_id: found.productId });
          setRetentionError(false);
          setRetention(found);
        } else {
          void manageSubscription();
        }
      })
      .finally(() => setBusy(null));
  };
  const declineRetention = () => {
    if (busy) return;
    track('retention_offer_declined', { product_id: retention?.productId });
    setRetention(null);
    void manageSubscription();
  };
  const acceptRetention = () => {
    if (busy || !retention) return;
    const productId = retention.productId;
    setBusy('retention');
    setRetentionError(false);
    void acceptRetentionOffer()
      .then((outcome) => {
        if (outcome === 'cancelled') return;
        if (outcome === 'success' || outcome === 'confirming') {
          track('retention_offer_accepted', { product_id: productId });
          setRetention(null);
          setNotice({ kind: 'retention', outcome: 'success' });
          refreshEntitlements(false);
        } else {
          setRetentionError(true);
        }
      })
      .finally(() => setBusy(null));
  };
  const choosePlan = (id: PlusPlanId) => {
    if (id === selectedId) return;
    setPlan(id);
    playSound('star1', { volume: 0.5 });
    buzz();
    if (!quiet) track('plus_plan_tapped', { source, plan: id });
  };

  const noticeText = notice
    ? notice.kind === 'purchase'
      ? t.purchaseOutcome[notice.outcome]
      : notice.kind === 'restore'
        ? t.restoreOutcome[notice.outcome]
        : tr.done
    : null;
  const noticeIsGood =
    notice?.outcome === 'success' ||
    notice?.outcome === 'restored' ||
    notice?.outcome === 'confirming';
  const day = (iso: string) => new Date(iso).toLocaleDateString(locale);
  const floating =
    noticeText !== null ? (
      <PlusNotice
        key={`${notice!.kind}-${notice!.outcome}`}
        text={noticeText}
        good={noticeIsGood}
      />
    ) : expired && hero && busy === null ? (
      <PlusNotice key="expired" text={t.expired(day(detail!.expiresAt!))} good={false} />
    ) : null;

  const header = (
    <View style={styles.top}>
      <View style={[styles.bar, { height: sizes.bar }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.close}
          onPress={() => router.back()}
          hitSlop={{ top: 44 - sizes.bar }}
          style={({ pressed }) => [styles.close, { height: sizes.bar }, pressed && styles.pressed]}
        >
          <View style={styles.closeDot}>
            <X color="#FFFFFF" size={16} strokeWidth={3} />
          </View>
        </Pressable>
        <LinearGradient
          colors={GOLD}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.pill}
        >
          <T size={12} line={17} weight="800" tone={C.ink} style={styles.pillText}>
            {t.brandPill}
          </T>
        </LinearGradient>
      </View>
      <T
        ref={title}
        size={sizes.title}
        line={sizes.titleLine}
        weight="900"
        accessibilityRole="header"
        style={[styles.title, tall(fit, sizes.titleLine)]}
      >
        {isPlus
          ? ts.titles.active
          : hero
            ? expired
              ? ts.titles.expired
              : ts.titles[hero.id]
            : ' '}
      </T>
      <Fox hero={isPlus ? 'plain' : heroId} fit={fit} />
    </View>
  );

  const table = (
    <FeatureTable rows={rows} lit={isPlus ? rows.length : (stage?.rows ?? 0)} {...{ fit, still }} />
  );
  const [strong, rest] = timeline
    ? ts.charge(
        // «4 ene», sin puntos ni «de»: entra en un renglón en los cinco idiomas.
        timeline.chargeOn
          .toLocaleDateString(locale, { day: 'numeric', month: 'short' })
          .replace(/\.|de /g, ''),
        reminded,
      )
    : selected
      ? ts.payToday(selected.priceString, yearly)
      : ['', ''];
  const buying = busy === 'purchase';
  const failed =
    offerState?.status === 'error'
      ? offerState.reason === 'network'
        ? t.storeError
        : t.storeNotReady
      : offerState?.status === 'unavailable'
        ? t.storeUnavailable
        : null;
  const planArea = (
    <Plans
      plans={offerState === null ? null : plans}
      chosen={selectedId}
      onChoose={choosePlan}
      {...{ below, fit, still }}
    />
  );
  const buy = (
    <View>
      {floating}
      {failed ? (
        // En el mismo lugar que los planes, la fecha y el botón: nada se corre.
        <View>
          <View style={styles.hidden} accessibilityElementsHidden aria-hidden>
            <Plans plans={null} chosen={null} onChoose={choosePlan} {...{ below, fit, still }} />
            <View style={{ height: WHEN_LINE + sizes.when * 2 + sizes.button }} />
          </View>
          <View style={[StyleSheet.absoluteFill, styles.failed]} accessibilityLiveRegion="polite">
            <T size={15} line={20} weight="600" tone={C.text} align="center">
              {failed}
            </T>
            {offerState?.status === 'error' ? (
              <OutlineButton label={t.retry} onPress={() => void offer.refetch()} />
            ) : null}
          </View>
        </View>
      ) : (
        <>
          {planArea}
          <T
            size={13}
            line={WHEN_LINE}
            weight="400"
            tone={C.text}
            align="center"
            style={{ marginVertical: sizes.when, minHeight: WHEN_LINE }}
          >
            <T size={13} line={WHEN_LINE} weight="700">
              {strong}
            </T>
            {rest}
          </T>
          <Pop on={stage?.over} still={still} to={1.025}>
            <GoldButton
              still
              icon={null}
              look={{
                height: sizes.button,
                radius: sizes.buttonRadius,
                font: sizes.cta,
                line: sizes.ctaLine,
                sub: sizes.sub,
                subLine: sizes.subLine,
              }}
              label={
                !selected
                  ? t.loadingPrices
                  : buying
                    ? t.purchasing
                    : timeline
                      ? tt.cta(timeline.days)
                      : t.cta
              }
              sublabel={
                selected
                  ? timeline
                    ? ts.then(selected.priceString, yearly)
                    : `${selected.priceString}${yearly ? ts.perYear : ts.perMonth}`
                  : undefined
              }
              disabled={!selected || busy !== null}
              onPress={() => selected && runPurchase(selected, 'plus')}
            />
          </Pop>
        </>
      )}
    </View>
  );
  const legal = (
    <View>
      <T
        size={12}
        line={sizes.fineLine}
        weight="400"
        tone={C.muted}
        align="center"
        style={{ marginTop: scrolls ? 0 : sizes.fine, minHeight: sizes.fineLine }}
      >
        {failed ? '' : Platform.OS === 'android' ? ts.renewsGoogle : ts.renewsApple}
      </T>
      <View style={[styles.links, { minHeight: sizes.links }]}>
        {storeSupported() || quiet ? (
          <TextLink
            label={busy === 'restore' ? t.restoring : ts.links.restore}
            disabled={busy !== null}
            onPress={runRestore}
          />
        ) : null}
        <LegalLinks />
        {removeAds && !adFree ? (
          <TextLink
            label={ts.noAds(removeAds.priceString)}
            hint={t.removeAdsA11y(removeAds.priceString)}
            disabled={busy !== null}
            onPress={() => runPurchase(removeAds, 'ad_free')}
          />
        ) : null}
      </View>
    </View>
  );

  const waiting = !preview && energy.isPending && !energy.isPaused;
  const broken = !preview && !waiting && (energy.isError || !energy.view);
  const body = waiting ? (
    <View style={styles.center}>
      <ActivityIndicator color={C.gold} />
    </View>
  ) : broken ? (
    <View style={styles.center}>
      <T size={15} line={20} weight="600" align="center">
        {energy.isPaused ? t.storeError : t.loadError}
      </T>
      <OutlineButton label={t.retry} onPress={() => void energy.refetch()} />
    </View>
  ) : isPlus ? (
    <>
      <View>
        {floating}
        <View style={styles.subscription}>
          <T size={17} line={22} weight="800">
            {t.yourSubscription}
          </T>
          <T size={15} line={20} weight="400" tone={C.text}>
            {energy.plusExpiresAt
              ? detail?.willRenew === false
                ? t.cancelledUntil(day(energy.plusExpiresAt))
                : detail?.willRenew === true
                  ? t.renewsOn(day(energy.plusExpiresAt))
                  : t.activeUntil(day(energy.plusExpiresAt))
              : t.active}
          </T>
          {detail?.billingIssue ? (
            <View style={styles.issue}>
              <AlertTriangle color={C.gold} size={18} />
              <T size={14} line={19} weight="600" style={styles.fill}>
                {t.billingIssue}
              </T>
            </View>
          ) : null}
          {detail && (detail.source === 'app_store' || detail.source === 'play_store') ? (
            <OutlineButton
              label={busy === 'manage' ? tr.checking : t.manageButton}
              disabled={busy !== null}
              onPress={runManage}
            />
          ) : (
            <T size={14} line={19} weight="400" tone={C.text}>
              {detail?.source === 'referral' ? t.referralSource : t.manage}
            </T>
          )}
          {energy.isStale ? (
            <T size={13} line={18} weight="400" tone={C.muted}>
              {t.stale}
            </T>
          ) : null}
        </View>
      </View>
      {table}
      <View style={styles.links}>
        <LegalLinks />
      </View>
    </>
  ) : (
    <>
      <HeroCard hero={hero} stage={stage} fit={fit} still={still} onSkip={finish} />
      {table}
      {scrolls ? null : (
        <View>
          {buy}
          {legal}
        </View>
      )}
      {scrolls ? legal : null}
    </>
  );
  const pinned = scrolls && !waiting && !broken && !isPlus;

  return (
    <View style={styles.root} onLayout={(e) => setMeasured(e.nativeEvent.layout.height)}>
      <StatusBar style="light" />
      <Glow top={insets.top} />
      <ScrollView
        style={{ marginTop: pinned ? insets.top : 0 }}
        contentInsetAdjustmentBehavior="never"
        alwaysBounceVertical={false}
        showsVerticalScrollIndicator={scrolls}
        onLayout={(e) => checkFit({ viewport: e.nativeEvent.layout.height })}
        onContentSizeChange={(_, content) => checkFit({ content })}
        contentContainerStyle={[
          styles.page,
          {
            gap: sizes.gap,
            // Sin deslizar, el aire de arriba va adentro: las orejas del zorro no se recortan.
            paddingTop: sizes.top + (pinned ? 0 : insets.top),
            paddingBottom: sizes.bottom + (pinned ? 0 : insets.bottom),
          },
          isPlus && styles.fromTop,
        ]}
        testID="plus-scroll"
      >
        {header}
        {body}
      </ScrollView>
      {pinned ? (
        <View
          style={[
            styles.footer,
            { paddingTop: 16 * grow, paddingBottom: insets.bottom + sizes.bottom },
          ]}
        >
          {buy}
        </View>
      ) : null}
      <RetentionOfferSheet
        offer={retention}
        busy={busy === 'retention'}
        error={retentionError}
        onAccept={acceptRetention}
        onDecline={declineRetention}
        onClose={() => setRetention(null)}
      />
      {celebrate ? (
        <PlusWelcomeCelebration
          onClose={() => {
            const started = celebrate === 'trial';
            setCelebrate(null);
            if (started) void trialAsk.offer(quiet);
            else if (router.canGoBack()) router.back();
          }}
        />
      ) : null}
      <TrialNoticeView
        visible={trialAsk.visible}
        onAccept={trialAsk.accept}
        onLater={trialAsk.later}
      />
    </View>
  );
}

const missedOf = (param: string | undefined): number | null => {
  const n = Number(param);
  return Number.isInteger(n) && n > 0 && n < 1000 ? n : null;
};

/** Lo que contestó la tienda; null: los precios están llegando (también al reintentar). */
function readOffer(offer: {
  data?: OfferState;
  isError: boolean;
  isPaused: boolean;
  isFetching: boolean;
}): OfferState | null {
  if (!storeSupported()) return { status: 'unavailable' };
  const { data } = offer;
  if (data?.status === 'available')
    return data.offer.monthly || data.offer.annual ? data : { status: 'error', reason: 'store' };
  if (offer.isFetching) return null;
  if (data) return data;
  if (offer.isPaused) return { status: 'error', reason: 'network' };
  return offer.isError ? { status: 'error', reason: 'store' } : null;
}

/** El zorro asomado a la tarjeta: con su corona, con la copa o apoyado en el borde. */
function Fox({ hero, fit }: { hero: Hero['id'] | null; fit: Fit }) {
  if (!hero) return null;
  const pose =
    hero === 'match' ? 'ranked' : hero === 'energy' || hero === 'plain' ? 'plus' : 'lean';
  const { height, bottom } = fit.sizes.fox[pose];
  return (
    <View
      style={[styles.fox, { bottom }]}
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      testID={`fox-${pose}`}
    >
      {pose === 'plus' ? (
        <AppImage
          source={plusFox}
          style={{ height, width: height * FOX_ASPECT }}
          resizeMode="contain"
          fadeDuration={0}
          accessible={false}
        />
      ) : (
        <Mascot pose={pose} height={height} />
      )}
    </View>
  );
}

/** El resplandor violeta detrás del zorro. */
function Glow({ top }: { top: number }) {
  const { width, height } = useWindowDimensions();
  const x = width * 0.82;
  const y = top + 70;
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Svg width={width} height={height}>
        <Defs>
          <RadialGradient
            id="plus-glow"
            gradientUnits="userSpaceOnUse"
            cx={x}
            cy={y}
            r={Math.hypot(x, height - y)}
          >
            <Stop offset="0" stopColor="#7C3AED" stopOpacity={0.6} />
            <Stop offset="0.3" stopColor="#3F2391" stopOpacity={0.4} />
            <Stop offset="0.58" stopColor={C.bg} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect width={width} height={height} fill="url(#plus-glow)" />
      </Svg>
    </View>
  );
}

function OutlineButton(props: { label: string; disabled?: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: props.disabled ?? false }}
      disabled={props.disabled}
      onPress={props.onPress}
      style={({ pressed }) => [styles.outline, (pressed || props.disabled) && styles.pressed]}
    >
      <T size={15} line={20} weight="800" align="center">
        {props.label}
      </T>
    </Pressable>
  );
}

function TextLink(props: {
  label: string;
  hint?: string;
  role?: 'button' | 'link';
  disabled?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole={props.role ?? 'button'}
      accessibilityLabel={props.hint ?? props.label}
      disabled={props.disabled}
      onPress={props.onPress}
      hitSlop={{ top: 10, bottom: 12, left: 5, right: 5 }}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <T size={12} line={22} weight="600" tone={C.text} style={styles.underline}>
        {props.label}
      </T>
    </Pressable>
  );
}

/** Términos de uso y política de privacidad, exigidos por las tiendas junto a la compra. */
function LegalLinks() {
  const { links } = useStrings(plusScreenStrings);
  // Nuestros términos (incluyen el EULA estándar de Apple para iPhone); sin sitio, el EULA de Apple.
  const terms = env?.termsUrl ?? (Platform.OS === 'ios' ? APPLE_STANDARD_EULA : undefined);
  const privacy = env?.privacyPolicyUrl;
  return (
    <>
      {terms ? (
        <TextLink role="link" label={links.terms} onPress={() => void Linking.openURL(terms)} />
      ) : null}
      {privacy ? (
        <TextLink role="link" label={links.privacy} onPress={() => void Linking.openURL(privacy)} />
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  page: {
    flexGrow: 1,
    justifyContent: 'space-between',
    width: '100%',
    maxWidth: MAX_WIDTH,
    alignSelf: 'center',
    paddingHorizontal: SIDE,
  },
  fromTop: { justifyContent: 'flex-start' },
  footer: {
    width: '100%',
    maxWidth: MAX_WIDTH,
    alignSelf: 'center',
    paddingHorizontal: SIDE,
    borderTopWidth: 1,
    borderTopColor: C.line,
    backgroundColor: C.bg,
  },
  fill: { flex: 1 },
  hidden: { opacity: 0 },
  pressed: { opacity: 0.7 },
  underline: { textDecorationLine: 'underline' },
  center: { flex: 1, minHeight: 260, alignItems: 'center', justifyContent: 'center', gap: 16 },
  // El zorro se apoya en la tarjeta: va por encima.
  top: { zIndex: 2 },
  bar: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  close: { width: 44, marginLeft: -6, alignItems: 'center', justifyContent: 'center' },
  closeDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.14)',
  },
  pill: { borderRadius: 99, paddingVertical: 5, paddingHorizontal: 12 },
  pillText: { letterSpacing: 0.6 },
  title: { letterSpacing: -0.7, paddingRight: 86 },
  fox: { position: 'absolute', right: -2 },
  failed: { alignItems: 'center', justifyContent: 'center', gap: 12, paddingHorizontal: 12 },
  outline: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 20,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: C.gold,
  },
  links: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    columnGap: 12,
  },
  subscription: {
    gap: 10,
    padding: 16,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: C.gold,
    backgroundColor: '#2A1669',
  },
  issue: { flexDirection: 'row', alignItems: 'center', gap: 8 },
});
