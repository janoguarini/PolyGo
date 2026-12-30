import { useQuery, useQueryClient } from '@tanstack/react-query';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { AlertTriangle, Check, Crown, Info, X } from 'lucide-react-native';
import { useEffect, useState, type ReactNode } from 'react';
import { Linking, Platform, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';

import { FREE_LIMITS } from '@shared/plus';

import {
  BrandCard,
  Button,
  ErrorState,
  LoadingState,
  Screen,
  Text,
  colors,
  radii,
  spacing,
  themedStyles,
} from '@/design-system';
import { plusFox } from '@/design-system/imageData.generated';
import { useAuth } from '@/features/auth/AuthProvider';
import { useEnergy } from '@/features/plus/api';
import { applyPlusNow, confirmPlusSoon } from '@/features/plus/applyPlusNow';
import { useEntitlementsQuery } from '@/features/plus/entitlements';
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
import type { CoachDay } from '@/features/coach/plan/api';
import { useCoachOn } from '@/features/coach/plan/api';
import { dayTitle, usePlanCopy } from '@/features/coach/plan/copy';
import { fromCoach, plusSource } from '@/features/plus/plusLink';
import { simulatedOffer, simulatingTrial, useTrialSimulation } from '@/features/plus/simulateTrial';
import { trialTimeline } from '@/features/plus/trial';
import { PlusWelcomeCelebration } from '@/features/plus/components/PlusWelcomeCelebration';
import { RetentionOfferSheet } from '@/features/plus/components/RetentionOfferSheet';
import { plusRetentionStrings } from '@/i18n/screens/plusRetention';
import {
  annualSavings,
  formatPerMonth,
  type OfferState,
  type PlusPlanId,
  type PurchaseOutcome,
  type RestoreOutcome,
  type StorePlan,
} from '@/features/plus/store';
import { GoldButton, PLUS_INK as INK } from '@/features/plus/components/GoldButton';
import { APPLE_STANDARD_EULA } from '@/features/plus/storeConfig';
import { useLocale, useStrings } from '@/i18n';
import { track } from '@/lib/analytics';
import { metaPurchase, metaTrial } from '@/lib/metaEvents';
import { plusStrings } from '@/i18n/screens/plus';
import { plusTrialStrings } from '@/i18n/screens/plusTrial';
import { env } from '@/lib/env';
import { AppImage } from '@/design-system/components/AppImage';

// Incrustado en el bundle (scripts/build-image-data.ts): se ve al instante, sin descarga aparte.
const FOX = plusFox;
/** Ancho / alto de assets/plus/plus-fox.webp. */
const FOX_ASPECT = 531 / 451;

/**
 * Medidas según la pantalla, para que todo entre sin scroll en cualquier teléfono:
 * bajos (iPhone SE, Android 640 dp) → compacto; altos (Pro Max) → más aire; angostos → columnas
 * más finas; tablets y horizontal → ancho máximo centrado. Si con letra grande no entra, la
 * pantalla se desplaza (Screen) en vez de cortar nada.
 */
interface PlusLayout {
  rowH: number;
  headH: number;
  fox: number;
  titleSize: number;
  freeW: number;
  plusW: number;
  gap: number;
  priceSize: number;
}

function usePlusLayout(): PlusLayout {
  const { width, height } = useWindowDimensions();
  const short = height < 720;
  const tall = height >= 860;
  const narrow = width < 370;
  return {
    rowH: short ? 32 : tall ? 40 : 36,
    headH: short ? 34 : 40,
    fox: short ? 77 : tall ? 124 : 104,
    titleSize: short || narrow ? 21 : 25,
    freeW: narrow ? 56 : 62,
    plusW: narrow ? 68 : 78,
    gap: short ? spacing.sm : spacing.md,
    priceSize: narrow ? 18 : 21,
  };
}

/** Ancho máximo del contenido (tablets y horizontal). */
const MAX_WIDTH = 480;
/** Tope del agrandado de letra por accesibilidad en la tabla y los planes (después se desplaza). */
const MAX_FONT_SCALE = 1.25;

type FeatureKey = 'coach' | 'analysis' | 'energy' | 'ads' | 'topic';

/**
 * Lo que suma Plus (docs/PLUS.md), empezando por el Coach. Ranked nunca es una ventaja.
 * free: false = no, 'trial' = sesiones de prueba, 'daily' = una por día. plus: '∞' = ilimitado.
 */
const FEATURES: {
  key: FeatureKey;
  emoji: string;
  free: false | 'trial' | 'daily';
  plus?: '∞';
  star?: boolean;
}[] = [
  { key: 'coach', emoji: '🤖', free: 'trial', plus: '∞', star: true },
  { key: 'analysis', emoji: '🔍', free: 'daily', plus: '∞' },
  { key: 'energy', emoji: '⚡', free: false, plus: '∞' },
  { key: 'ads', emoji: '🚫', free: false },
  { key: 'topic', emoji: '🎯', free: false },
];

type Busy = null | 'purchase' | 'restore' | 'manage' | 'retention';
type Notice =
  | { kind: 'purchase'; outcome: PurchaseOutcome }
  | { kind: 'restore'; outcome: RestoreOutcome }
  | { kind: 'retention'; outcome: 'success' };

/**
 * PolyGo Plus en una sola pantalla: qué suma, los dos planes, los días gratis y la compra. Desde el
 * Coach, en lugar de la tabla van los días que le faltan de su semana.
 * Precios: los de la tienda (RevenueCat), en la moneda del usuario; nada de importes fijos.
 * Plus se activa recién cuando el servidor lo confirma (get_energy / get_entitlements).
 */
export default function PlusScreen() {
  const styles = useStyles();
  const t = useStrings(plusStrings);
  const locale = useLocale();
  const base = usePlusLayout();
  const energy = useEnergy();
  const ent = useEntitlementsQuery();
  const { session } = useAuth();
  const userId = session?.user.id ?? 'anonymous';
  const queryClient = useQueryClient();
  const offer = useQuery(plusOfferQuery(userId));
  const params = useLocalSearchParams<{ source?: string; focus?: string }>();
  const source = plusSource(params.source);
  // Desde «sin energía» (prueba plus-sin-energia): la energía primero.
  const energyFirst = params.focus === 'energy';
  // El anual viene elegido, entre por donde entre; el mensual queda al lado, a un toque.
  const [plan, setPlan] = useState<PlusPlanId>('annual');
  const tt = useStrings(plusTrialStrings);
  const coach = useCoachOn();
  const daysLeft =
    fromCoach(source) && coach?.plan ? coach.plan.days.filter((d) => !d.done_on) : [];
  // Con la semana a la vista el zorro se achica: el botón de compra tiene que verse sin desplazar.
  const layout = daysLeft.length > 0 ? { ...base, fox: Math.min(base.fox, 77) } : base;
  // Panel interno: la prueba simulada no abre la tienda ni manda eventos.
  const sim = useTrialSimulation();
  const [busy, setBusy] = useState<Busy>(null);
  const [notice, setNotice] = useState<Notice | null>(null);
  const tr = useStrings(plusRetentionStrings);
  const [retention, setRetention] = useState<RetentionOffer | null>(null);
  const [retentionError, setRetentionError] = useState(false);
  // Festejo a pantalla completa al hacerse Plus (no un simple «Listo»).
  const [celebrate, setCelebrate] = useState(false);
  // Analítica: cuánta gente llega al paywall (y cuánta compra).
  useEffect(() => {
    if (!simulatingTrial()) track('plus_viewed', { source });
  }, [source]);

  if (energy.isPending && !energy.isPaused) return <LoadingState />;
  if (energy.isError || !energy.view) {
    return (
      <Screen edges={['top', 'bottom']} scroll={false}>
        <CloseButton />
        <ErrorState message={t.loadError} offline={energy.isPaused} onRetry={energy.refetch} />
      </Screen>
    );
  }
  const isPlus = energy.view.plus && !sim;
  const adFree = ent.data?.adFree === true;
  const detail = ent.data?.detail ?? null;
  const expired =
    !isPlus &&
    detail?.expiresAt != null &&
    ent.data != null &&
    // Con la hora del servidor: adelantar el reloj del teléfono no cambia nada.
    Date.parse(detail.expiresAt) <= Date.parse(ent.data.serverNow);

  const offerState: OfferState | null = sim
    ? {
        status: 'available',
        offer: simulatedOffer(offer.data?.status === 'available' ? offer.data.offer : null, sim),
      }
    : storeSupported()
      ? (offer.data ??
        (offer.isError ? { status: 'error' as const, reason: 'store' as const } : null))
      : { status: 'unavailable' as const };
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
  // El precio por mes del anual sale de la tienda (mismo formato que los demás precios); si no lo da,
  // se calcula con Intl.
  const annualPerMonth =
    annual && savings
      ? (annual.pricePerMonthString ??
        formatPerMonth(savings.perMonth, annual.currencyCode, locale))
      : null;

  const now = new Date();
  const timeline = selected ? trialTimeline(selected, now) : null;
  const planPrice = (p: StorePlan) =>
    p === annual ? t.perYear(p.priceString) : t.perMonth(p.priceString);
  /** Debajo del precio: los días gratis y la fecha del cobro, sólo si la tienda los da en ese plan. */
  const trialDetails = (p: StorePlan): string[] | null => {
    const line = trialTimeline(p, now);
    return line
      ? [
          tt.freeDays(line.days),
          tt.firstCharge(
            line.chargeOn.toLocaleDateString(locale, { day: 'numeric', month: 'short' }),
          ),
        ]
      : null;
  };

  // Plus queda activo en todas las pantallas al instante (Coach, energía…), sin salir y volver.
  const refreshEntitlements = (confirmed: boolean) => applyPlusNow(queryClient, userId, confirmed);
  const runPurchase = (item: StorePlan, wants: 'plus' | 'ad_free') => {
    if (busy) return;
    if (sim) {
      setCelebrate(true);
      return;
    }
    setBusy('purchase');
    setNotice(null);
    const product = {
      product_id: item.productId,
      wants,
      price: item.price,
      currency: item.currencyCode,
      source,
    };
    track('purchase_started', product);
    void purchase(item, wants)
      .then(({ outcome, trial }) => {
        const paid = outcome === 'success' || outcome === 'confirming';
        if (paid && trial) {
          // Todavía no se cobró nada: no es una venta para PostHog ni para Meta.
          track('trial_started', {
            product_id: item.productId,
            plan: item === annual ? 'annual' : 'monthly',
            source,
          });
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
        if (paid && wants === 'plus') setCelebrate(true);
        else setNotice({ kind: 'purchase', outcome });
        if (paid) refreshEntitlements(outcome === 'success' && wants === 'plus');
        if (outcome === 'confirming' && wants === 'plus') {
          confirmPlusSoon(queryClient, userId, syncEntitlementsWithServer);
        }
      })
      .finally(() => setBusy(null));
  };
  const runRestore = () => {
    if (busy) return;
    setBusy('restore');
    setNotice(null);
    void restore()
      .then((outcome) => {
        setNotice({ kind: 'restore', outcome });
        if (outcome === 'restored') refreshEntitlements(false);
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

  return (
    <Screen edges={['top', 'bottom']}>
      <View style={[styles.page, { gap: layout.gap }]}>
        <View style={styles.topBar}>
          <CloseButton />
          <View style={styles.brandPillWrap}>
            <View style={styles.brandPill}>
              <Crown color={INK} fill={INK} size={14} />
              <Text style={styles.brandPillText} numberOfLines={1}>
                {t.brandPill}
              </Text>
            </View>
          </View>
          <View style={styles.closeSpacer} />
        </View>

        <View style={styles.hero}>
          <View
            style={[
              styles.foxGlow,
              { width: layout.fox, height: layout.fox, borderRadius: layout.fox / 2 },
            ]}
          >
            <Text style={[styles.spark, styles.sparkLeft]}>✨</Text>
            <Text style={[styles.spark, styles.sparkRight]}>✨</Text>
            <AppImage
              source={FOX}
              // Ancho y alto explícitos: con sólo aspectRatio, iOS dibujaba la imagen a su tamaño original.
              style={{ width: layout.fox * 1.04, height: (layout.fox * 1.04) / FOX_ASPECT }}
              resizeMode="contain"
              fadeDuration={0}
              accessible={false}
            />
          </View>
          <View
            style={[
              styles.heroText,
              { marginTop: isPlus ? -Math.round(layout.fox * 0.24) : spacing.xs },
            ]}
          >
            <View style={styles.titleBox}>
              <Text
                style={[
                  styles.title,
                  { fontSize: layout.titleSize, lineHeight: layout.titleSize + 4 },
                ]}
                color="textStrong"
                accessibilityRole="header"
                maxFontSizeMultiplier={MAX_FONT_SCALE}
              >
                {isPlus
                  ? t.titleActive1
                  : daysLeft.length > 0 && daysLeft.length < 7
                    ? tt.titleWeek
                    : tt.title}
              </Text>
              {isPlus ? (
                <Text
                  style={[
                    styles.title,
                    { fontSize: layout.titleSize, lineHeight: layout.titleSize + 4 },
                  ]}
                  color="primarySoft"
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.7}
                  maxFontSizeMultiplier={MAX_FONT_SCALE}
                >
                  {t.titleActive2}
                </Text>
              ) : null}
            </View>
          </View>
        </View>

        {!isPlus && daysLeft.length > 0 ? (
          <>
            <WeekLeft days={daysLeft} />
            <Text variant="caption" color="text" align="center">
              {tt.also}
            </Text>
          </>
        ) : (
          <Comparison layout={layout} energyFirst={energyFirst} />
        )}

        {noticeText ? (
          <View
            style={[styles.notice, noticeIsGood && styles.noticeGood]}
            accessibilityLiveRegion="polite"
          >
            {noticeIsGood ? (
              <Check color={colors.success} size={18} />
            ) : (
              <Info color={colors.info} size={18} />
            )}
            <Text variant="caption" color="textStrong" style={styles.flex}>
              {noticeText}
            </Text>
          </View>
        ) : null}

        {isPlus ? (
          <BrandCard contentStyle={styles.subscription}>
            <Text variant="bodyStrong" color="textStrong">
              {t.yourSubscription}
            </Text>
            <Text color="text">
              {energy.plusExpiresAt
                ? detail?.willRenew === false
                  ? t.cancelledUntil(new Date(energy.plusExpiresAt).toLocaleDateString(locale))
                  : detail?.willRenew === true
                    ? t.renewsOn(new Date(energy.plusExpiresAt).toLocaleDateString(locale))
                    : t.activeUntil(new Date(energy.plusExpiresAt).toLocaleDateString(locale))
                : t.active}
            </Text>
            {detail?.billingIssue ? (
              <View style={styles.row}>
                <AlertTriangle color={colors.streak} size={18} />
                <Text variant="caption" color="textStrong" style={styles.flex}>
                  {t.billingIssue}
                </Text>
              </View>
            ) : null}
            {detail && (detail.source === 'app_store' || detail.source === 'play_store') ? (
              <Button
                label={busy === 'manage' ? tr.checking : t.manageButton}
                variant="secondary"
                disabled={busy !== null}
                onPress={runManage}
              />
            ) : (
              <Text variant="caption" color="text">
                {detail?.source === 'referral' ? t.referralSource : t.manage}
              </Text>
            )}
            {energy.isStale ? <Text variant="caption">{t.stale}</Text> : null}
          </BrandCard>
        ) : (
          <>
            {expired ? (
              <View style={styles.notice}>
                <Info color={colors.info} size={18} />
                <Text variant="caption" color="textStrong" style={styles.flex}>
                  {t.expired(new Date(detail!.expiresAt!).toLocaleDateString(locale))}
                </Text>
              </View>
            ) : null}

            {offerState === null ? (
              <LoadingState label={t.loadingPrices} />
            ) : offerState.status === 'error' ? (
              <View style={styles.notice}>
                <Info color={colors.info} size={18} />
                <Text variant="caption" color="textStrong" style={styles.flex}>
                  {offerState.reason === 'network' ? t.storeError : t.storeNotReady}
                </Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => void offer.refetch()}
                  hitSlop={8}
                >
                  <Text variant="caption" color="primarySoft" style={styles.underline}>
                    {t.retry}
                  </Text>
                </Pressable>
              </View>
            ) : offerState.status === 'unavailable' ? (
              <View style={styles.notice}>
                <Info color={colors.info} size={18} />
                <Text variant="caption" color="textStrong" style={styles.flex}>
                  {t.storeUnavailable}
                </Text>
              </View>
            ) : (
              <>
                <View style={styles.plans}>
                  {monthly ? (
                    <PlanCard
                      priceSize={layout.priceSize}
                      selected={selectedId === 'monthly'}
                      title={t.monthly}
                      price={t.perMonth(monthly.priceString)}
                      details={trialDetails(monthly) ?? [t.billedMonthly]}
                      onPress={() => setPlan('monthly')}
                    />
                  ) : null}
                  {annual ? (
                    <PlanCard
                      priceSize={layout.priceSize}
                      selected={selectedId === 'annual'}
                      title={t.annual}
                      badge={savings ? t.saveBadge(savings.percent) : undefined}
                      // Apple 3.1.2(c): lo que se cobra (el precio anual) va grande; el equivalente
                      // por mes, chico y debajo.
                      price={t.perYear(annual.priceString)}
                      details={
                        trialDetails(annual) ?? [
                          annualPerMonth ? `≈ ${t.perMonth(annualPerMonth)}` : t.annualNote,
                        ]
                      }
                      onPress={() => setPlan('annual')}
                    />
                  ) : null}
                </View>

                {timeline && selected ? (
                  <Timeline
                    steps={[
                      [tt.today, tt.free],
                      ...(timeline.remindIn
                        ? [[tt.inDays(timeline.remindIn), tt.remind] as const]
                        : []),
                      [tt.inDays(timeline.days), planPrice(selected)],
                    ]}
                  />
                ) : null}

                {selected ? (
                  <GoldButton
                    label={
                      busy === 'purchase' ? t.purchasing : timeline ? tt.cta(timeline.days) : t.cta
                    }
                    sublabel={timeline ? tt.ctaSub(planPrice(selected)) : t.ctaSub}
                    disabled={busy !== null}
                    onPress={() => runPurchase(selected, 'plus')}
                  />
                ) : null}
              </>
            )}

            <View style={styles.links}>
              {removeAds && !adFree ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={t.removeAdsA11y(removeAds.priceString)}
                  onPress={() => runPurchase(removeAds, 'ad_free')}
                  disabled={busy !== null}
                  hitSlop={8}
                  style={({ pressed }) => pressed && styles.pressed}
                >
                  <Text variant="caption" color="text" style={styles.underline}>
                    {t.removeAdsShort(removeAds.priceString)}
                  </Text>
                </Pressable>
              ) : null}
              {storeSupported() ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={runRestore}
                  disabled={busy !== null}
                  hitSlop={8}
                  style={({ pressed }) => pressed && styles.pressed}
                >
                  <Text variant="caption" color="text" style={styles.underline}>
                    {busy === 'restore' ? t.restoring : t.restore}
                  </Text>
                </Pressable>
              ) : null}
            </View>
            <Text style={styles.fine} color="textMuted" align="center">
              {`${tt.renews} ${Platform.OS === 'ios' ? tt.cancelIos : tt.cancelAndroid}`}
            </Text>
            <Text style={styles.fine} color="textMuted" align="center">
              {t.fairPlay}
            </Text>
          </>
        )}
        <LegalLinks />
      </View>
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
            setCelebrate(false);
            if (router.canGoBack()) router.back();
          }}
        />
      ) : null}
    </Screen>
  );
}

/** Términos de uso y política de privacidad, exigidos por las tiendas junto a la compra. */
function LegalLinks() {
  const styles = useStyles();
  const t = useStrings(plusStrings);
  const links = [
    // Nuestros términos (incluyen el EULA estándar de Apple para iPhone); sin sitio, el EULA de Apple.
    env?.termsUrl
      ? { label: t.terms, url: env.termsUrl }
      : Platform.OS === 'ios'
        ? { label: t.terms, url: APPLE_STANDARD_EULA }
        : null,
    env?.privacyPolicyUrl ? { label: t.privacy, url: env.privacyPolicyUrl } : null,
  ].filter((l): l is { label: string; url: string } => l !== null);
  if (links.length === 0) return null;
  return (
    <View style={styles.links}>
      {links.map((l) => (
        <Pressable
          key={l.url}
          accessibilityRole="link"
          onPress={() => void Linking.openURL(l.url)}
          hitSlop={8}
        >
          <Text style={[styles.fine, styles.underline]} color="textMuted">
            {l.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

function CloseButton() {
  const styles = useStyles();
  const t = useStrings(plusStrings);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t.close}
      hitSlop={10}
      onPress={() => router.back()}
      style={({ pressed }) => [styles.close, pressed && styles.pressed]}
    >
      <X color={colors.textStrong} size={20} />
    </Pressable>
  );
}

function Comparison({ layout, energyFirst }: { layout: PlusLayout; energyFirst: boolean }) {
  const styles = useStyles();
  const rowH = { height: layout.rowH };
  const headH = { height: layout.headH - 1 };
  const t = useStrings(plusStrings);
  const tt = useStrings(plusTrialStrings);
  const freeCell = {
    trial: t.trialCell(FREE_LIMITS.coachTrialSessions),
    daily: tt.analysisFree,
  };
  const name = (key: FeatureKey) => (key === 'analysis' ? tt.analysis : t.features[key]);
  const features = energyFirst
    ? [...FEATURES].sort((a, b) => Number(b.key === 'energy') - Number(a.key === 'energy'))
    : FEATURES;
  return (
    <View style={styles.table}>
      <View style={styles.flex}>
        <View style={{ height: layout.headH }} />
        <View style={styles.featureCard}>
          {features.map((f, i) => {
            return (
              <View
                key={f.key}
                style={[styles.featureRow, rowH, i > 0 && styles.rowLine]}
                accessible
                accessibilityLabel={t.rowA11y(name(f.key), f.free ? freeCell[f.free] : false, true)}
              >
                <Text style={styles.featureEmoji}>{f.emoji}</Text>
                <Text
                  color="textStrong"
                  style={[styles.featureText, f.star && styles.featureStar]}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.75}
                  maxFontSizeMultiplier={MAX_FONT_SCALE}
                >
                  {name(f.key)}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      <View
        style={[styles.freeCol, { width: layout.freeW }]}
        importantForAccessibility="no-hide-descendants"
      >
        <View style={[styles.colHead, headH]}>
          <Text color="text" style={styles.colTitle}>
            {t.free}
          </Text>
        </View>
        {features.map((f, i) => (
          <View key={f.key} style={[styles.cell, rowH, i > 0 && styles.rowLine]}>
            {f.free ? (
              <Text
                color="text"
                style={styles.trialCell}
                numberOfLines={1}
                adjustsFontSizeToFit
                maxFontSizeMultiplier={MAX_FONT_SCALE}
              >
                {freeCell[f.free]}
              </Text>
            ) : (
              <Mark ok={false} />
            )}
          </View>
        ))}
      </View>

      {/* View con ancho fijo (entra en el cálculo de la fila) y el degradado como fondo absoluto. */}
      <View
        style={[styles.plusCol, { width: layout.plusW }]}
        importantForAccessibility="no-hide-descendants"
      >
        <LinearGradient
          colors={['#6D36E0', '#4320A6', '#2A1566']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.plusColFill}
        />
        <View style={[styles.colHead, headH]}>
          <Crown color={colors.gold} fill={colors.gold} size={18} />
          <Text color="textStrong" style={[styles.colTitle, styles.plusTitle]}>
            {t.plus}
          </Text>
        </View>
        {features.map((f, i) => (
          <View key={f.key} style={[styles.cell, rowH, i > 0 && styles.rowLinePlus]}>
            {f.plus ? <Text style={styles.infinity}>{f.plus}</Text> : <Mark ok plus />}
          </View>
        ))}
      </View>
    </View>
  );
}

/** Los días que le faltan de su semana, con sus temas. */
function WeekLeft({ days }: { days: CoachDay[] }) {
  const styles = useStyles();
  const t = usePlanCopy();
  return (
    <View style={styles.week}>
      {days.map((d) => (
        <View key={d.day} style={styles.weekRow} accessible>
          <View style={styles.weekDot}>
            <Text style={styles.weekDay} color="gold" maxFontSizeMultiplier={MAX_FONT_SCALE}>
              {d.day}
            </Text>
          </View>
          <Text color="textStrong" style={styles.weekTitle} numberOfLines={2}>
            {dayTitle(t, d)}
          </Text>
        </View>
      ))}
    </View>
  );
}

/** Hoy gratis → te avisamos → el cobro. */
function Timeline({ steps }: { steps: (readonly [string, string])[] }) {
  const styles = useStyles();
  return (
    <View style={styles.timeline}>
      <View style={styles.timelineBar} />
      {steps.map(([when, what], i) => (
        <View key={when} style={styles.timelineStep} accessible>
          <View style={[styles.timelineDot, i === 0 && styles.timelineDotOn]} />
          <Text variant="caption" color="textStrong" align="center" style={styles.timelineWhen}>
            {when}
          </Text>
          <Text variant="caption" color="text" align="center">
            {what}
          </Text>
        </View>
      ))}
    </View>
  );
}

function Mark({ ok, plus = false }: { ok: boolean; plus?: boolean }) {
  return ok ? (
    <Check color={plus ? colors.gold : colors.success} size={22} strokeWidth={3.5} />
  ) : (
    <X color={colors.textMuted} size={18} strokeWidth={2.5} />
  );
}

function PlanCard(props: {
  priceSize: number;
  selected: boolean;
  title: string;
  price: string;
  details: string[];
  badge?: string;
  onPress: () => void;
}) {
  const styles = useStyles();
  const t = useStrings(plusStrings);
  const body: ReactNode = (
    <>
      <View style={styles.planTitleRow}>
        <Text color="textStrong" style={styles.planTitle}>
          {props.title}
        </Text>
        <View style={[styles.radio, props.selected && styles.radioOn]}>
          {props.selected ? <Check color={INK} size={14} strokeWidth={4} /> : null}
        </View>
      </View>
      <Text
        color="textStrong"
        style={[styles.planPrice, { fontSize: props.priceSize, lineHeight: props.priceSize + 5 }]}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.7}
        maxFontSizeMultiplier={MAX_FONT_SCALE}
      >
        {props.price}
      </Text>
      {props.details.map((line) => (
        <Text
          key={line}
          color={props.selected ? 'textStrong' : 'text'}
          style={styles.planDetail}
          numberOfLines={2}
        >
          {line}
        </Text>
      ))}
    </>
  );
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected: props.selected }}
      accessibilityLabel={t.planA11y(
        props.title,
        [props.price, ...props.details].join(', '),
        props.selected,
      )}
      onPress={props.onPress}
      style={({ pressed }) => [
        styles.planShell,
        props.selected && styles.planGlow,
        pressed && styles.pressed,
      ]}
    >
      {props.selected ? (
        <LinearGradient
          colors={['#8B5CF6', '#6D28D9']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.plan, styles.planOn]}
        >
          {body}
        </LinearGradient>
      ) : (
        <View style={styles.plan}>{body}</View>
      )}
      {props.badge ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{props.badge}</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const useStyles = themedStyles(() =>
  StyleSheet.create({
    page: {
      gap: spacing.md,
      marginHorizontal: -spacing.sm,
      marginTop: 0,
      width: '100%',
      maxWidth: MAX_WIDTH,
      alignSelf: 'center',
    },
    flex: { flex: 1 },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    pressed: { opacity: 0.85 },
    disabled: { opacity: 0.6 },
    underline: { textDecorationLine: 'underline' },
    topBar: { flexDirection: 'row', alignItems: 'center' },
    close: {
      width: 36,
      height: 36,
      borderRadius: 18,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(139,92,246,0.22)',
    },
    closeSpacer: { width: 36 },
    brandPillWrap: { flex: 1, alignItems: 'center' },
    brandPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xxs,
      paddingHorizontal: spacing.md,
      paddingVertical: 4,
      borderRadius: radii.pill,
      backgroundColor: colors.gold,
    },
    brandPillText: { color: INK, fontWeight: '900', fontSize: 14, letterSpacing: 0.4 },
    hero: { alignItems: 'center', marginTop: -spacing.xs },
    spark: { position: 'absolute', fontSize: 22, zIndex: 2 },
    sparkLeft: { left: -26, top: 6 },
    sparkRight: { right: -24, top: 28 },
    foxGlow: {
      width: 108,
      height: 108,
      borderRadius: 54,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(168,85,247,0.26)',
      borderWidth: 2,
      borderColor: 'rgba(255, 213, 74, 0.55)',
      shadowColor: '#FFD54A',
      shadowOpacity: 0.55,
      shadowRadius: 22,
      shadowOffset: { width: 0, height: 0 },
    },
    // Ancho y alto explícitos: con sólo aspectRatio, iOS dibujaba la imagen a su tamaño original.
    // El título se monta sobre la base del zorro, como en el diseño de referencia.
    heroText: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs,
      marginTop: -26,
      zIndex: 1,
    },
    titleBox: { alignItems: 'center', flexShrink: 1 },
    title: {
      fontSize: 25,
      lineHeight: 29,
      fontWeight: '900',
      fontStyle: 'italic',
      letterSpacing: -0.4,
      textAlign: 'center',
    },
    week: {
      gap: spacing.sm,
      padding: spacing.md,
      borderRadius: radii.lg,
      backgroundColor: 'rgba(139,92,246,0.10)',
      borderWidth: 1,
      borderColor: colors.brandBorder,
    },
    weekRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    weekDot: {
      width: 26,
      height: 26,
      borderRadius: 13,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1.5,
      borderColor: colors.gold,
    },
    weekDay: { fontSize: 13, lineHeight: 16, fontWeight: '900' },
    weekTitle: { flex: 1, fontSize: 15, lineHeight: 19, fontWeight: '700' },
    timeline: { flexDirection: 'row', marginTop: spacing.xs },
    timelineBar: {
      position: 'absolute',
      top: 5,
      left: '16%',
      right: '16%',
      height: 2,
      backgroundColor: colors.brandBorder,
    },
    timelineStep: { flex: 1, alignItems: 'center', gap: 2 },
    timelineDot: {
      width: 12,
      height: 12,
      borderRadius: 6,
      backgroundColor: colors.surfaceRaised,
      borderWidth: 2,
      borderColor: colors.gold,
    },
    timelineDotOn: { backgroundColor: colors.gold },
    timelineWhen: { fontWeight: '800' },
    table: { flexDirection: 'row', alignItems: 'flex-start' },
    featureCard: {
      borderTopLeftRadius: radii.lg,
      borderBottomLeftRadius: radii.lg,
      backgroundColor: 'rgba(139,92,246,0.10)',
      borderWidth: 1,
      borderRightWidth: 0,
      borderColor: colors.brandBorder,
      overflow: 'hidden',
    },
    featureRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      paddingLeft: spacing.sm,
      paddingRight: spacing.xxs,
    },
    featureText: { flex: 1, fontSize: 14, lineHeight: 17, fontWeight: '700' },
    featureStar: { color: colors.gold, fontWeight: '900' },
    featureEmoji: { fontSize: 17, lineHeight: 21, width: 22, textAlign: 'center' },
    rowLine: { borderTopWidth: 1, borderTopColor: colors.brandBorder },
    rowLinePlus: { borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.10)' },
    freeCol: {
      width: 62,
      flexShrink: 0,
      borderTopLeftRadius: radii.md,
      borderTopRightRadius: radii.md,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.brandBorder,
    },
    colHead: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 3,
    },
    colTitle: { fontSize: 14, fontWeight: '800', fontStyle: 'italic' },
    plusTitle: { fontSize: 17 },
    cell: { alignItems: 'center', justifyContent: 'center' },
    trialCell: { fontWeight: '800', fontSize: 12 },
    infinity: { color: colors.gold, fontSize: 24, lineHeight: 26, fontWeight: '900' },
    plusColFill: {
      position: 'absolute',
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      borderRadius: radii.lg - 2,
    },
    plusCol: {
      width: 78,
      flexShrink: 0,
      overflow: 'visible',
      backgroundColor: '#4320A6',
      marginTop: -6,
      paddingTop: 6,
      paddingBottom: 3,
      marginBottom: -3,
      borderRadius: radii.lg,
      borderWidth: 2,
      borderColor: colors.gold,
      shadowColor: '#C084FC',
      shadowOpacity: 0.9,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 0 },
      elevation: 12,
    },
    plans: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.sm },
    planShell: { flex: 1, borderRadius: radii.lg },
    planGlow: {
      shadowColor: '#A855F7',
      shadowOpacity: 0.8,
      shadowRadius: 14,
      shadowOffset: { width: 0, height: 0 },
      elevation: 10,
    },
    plan: {
      gap: 2,
      paddingHorizontal: spacing.md,
      paddingTop: spacing.md,
      paddingBottom: spacing.sm,
      borderRadius: radii.lg,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.brandBorder,
    },
    planOn: { borderWidth: 2, borderColor: '#E9D5FF' },
    planTitleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    planTitle: { fontSize: 15, fontWeight: '800' },
    planPrice: { fontSize: 21, lineHeight: 26, fontWeight: '900' },
    planDetail: { fontSize: 12, lineHeight: 15 },
    radio: {
      width: 20,
      height: 20,
      borderRadius: 10,
      borderWidth: 2,
      borderColor: colors.textMuted,
      alignItems: 'center',
      justifyContent: 'center',
    },
    radioOn: { borderColor: colors.gold, backgroundColor: colors.gold },
    badge: {
      position: 'absolute',
      top: -11,
      left: spacing.sm,
      paddingHorizontal: spacing.sm,
      paddingVertical: 2,
      borderRadius: radii.pill,
      backgroundColor: colors.gold,
    },
    badgeText: { color: INK, fontWeight: '900', fontSize: 11, letterSpacing: 0.3 },
    notice: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: spacing.sm,
      padding: spacing.sm,
      borderRadius: radii.lg,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.brandBorder,
    },
    noticeGood: { borderColor: colors.success },
    links: {
      flexDirection: 'row',
      justifyContent: 'center',
      flexWrap: 'wrap',
      columnGap: spacing.lg,
      rowGap: spacing.xxs,
    },
    fine: { fontSize: 11, lineHeight: 14 },
    subscription: { gap: spacing.sm },
  }),
);
