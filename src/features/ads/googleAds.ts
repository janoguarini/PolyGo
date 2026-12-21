/**
 * Único punto de contacto con react-native-google-mobile-ads (iOS / Android). Lo carga native.ts
 * sólo si el binario trae el módulo nativo.
 * En web se usa native.web.ts (sin SDK).
 */
import mobileAds, {
  AdEventType,
  AdsConsent,
  AdsConsentDebugGeography,
  AdsConsentPrivacyOptionsRequirementStatus,
  InterstitialAd,
  RewardedAd,
  RewardedAdEventType,
  type AdsConsentInfo,
  type AdsConsentInfoOptions,
} from 'react-native-google-mobile-ads';
import { Platform } from 'react-native';
import { RevenueCatAdMob } from 'react-native-purchases-admob';

import { purchaserSignedIn } from '@/features/plus/purchases';
import { track } from '@/lib/analytics';

import { CONSENT_DEBUG } from './consentDebug';
import { REQUEST_OPTIONS, assertAdUnitAllowed } from './config';
import type { AdReward, AdsNativeAdapter, ConsentState, FullscreenAdHandle } from './types';

function toConsentState(info: AdsConsentInfo): ConsentState {
  return {
    canRequestAds: info.canRequestAds,
    privacyOptionsRequired:
      info.privacyOptionsRequirementStatus === AdsConsentPrivacyOptionsRequirementStatus.REQUIRED,
    status: String(info.status),
  };
}

/** iOS: ¿la persona (o el sistema) ya negó el rastreo de Apple? Sin el módulo, no. */
async function iosTrackingRefused(): Promise<boolean> {
  if (Platform.OS !== 'ios') return false;
  try {
    type Att = typeof import('expo-tracking-transparency');
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const att = require('expo-tracking-transparency') as Att;
    const { status, canAskAgain } = await att.getTrackingPermissionsAsync();
    return status === 'denied' && !canAskAgain;
  } catch {
    return false;
  }
}

function consentOptions(): AdsConsentInfoOptions {
  const options: AdsConsentInfoOptions = {};
  // Sólo en desarrollo se puede forzar la geografía de UMP para probar el formulario.
  if (__DEV__ && CONSENT_DEBUG.geography) {
    options.debugGeography =
      CONSENT_DEBUG.geography === 'EEA'
        ? AdsConsentDebugGeography.EEA
        : AdsConsentDebugGeography.NOT_EEA;
  }
  if (__DEV__ && CONSENT_DEBUG.testDeviceIdentifiers.length > 0) {
    options.testDeviceIdentifiers = [...CONSENT_DEBUG.testDeviceIdentifiers];
  }
  return options;
}

type AdFormatName = 'interstitial' | 'rewarded';
type FullscreenAd = InterstitialAd | RewardedAd;

/** Los eventos comunes (AdEventType): RewardedAd los acepta igual que InterstitialAd. */
function common(ad: FullscreenAd): InterstitialAd {
  return ad as InterstitialAd;
}

/**
 * Seguimiento de anuncios de RevenueCat (cargado, mostrado, abierto, ingresos, error de carga) con su
 * adaptador oficial: engancha el PAID de AdMob y manda los micros exactos (valueMicros) con moneda y
 * precisión. Es el ÚNICO lugar que le reporta ingresos a RevenueCat; no llamar a trackAdRevenue a mano
 * (contaría doble). Se engancha antes de load() y se muestra con showAndTrack. Sólo con una sesión
 * iniciada: al cerrar sesión el SDK sigue con la última cuenta (purchases.ts, forgetPurchaser) y no se
 * le atribuye nada. Cada anuncio se crea de nuevo después de mostrarse (fullscreen.ts), así que esto se
 * vuelve a decidir cada vez. Nunca debe romper un anuncio. Devuelve si quedó enganchado.
 */
function trackWithRevenueCat(ad: FullscreenAd, placement: string | undefined): boolean {
  if (!purchaserSignedIn()) return false;
  try {
    RevenueCatAdMob.trackAd(ad, { placement: placement ?? null });
    return true;
  } catch (e) {
    if (__DEV__) console.warn('ads: RevenueCat no pudo seguir el anuncio', e);
    return false;
  }
}

/**
 * Testigo del ingreso de cada impresión (PAID de AdMob), aparte de RevenueCat: un evento `ad_paid` en
 * PostHog (sin datos personales) y, en desarrollo, un log. Si en producción no aparece ningún
 * `ad_paid`, AdMob no está mandando el ingreso (ver docs/ADS_REVENUE.md); si aparece con valor y
 * RevenueCat sigue en $0, el problema está del lado de RevenueCat.
 */
function observeRevenue(
  ad: FullscreenAd,
  format: AdFormatName,
  placement: string | undefined,
  trackedByRevenueCat: boolean,
): void {
  common(ad).addAdEventListener(AdEventType.PAID, (paid) => {
    const micros =
      paid.valueMicros != null ? Number(paid.valueMicros) : Math.round(paid.value * 1e6);
    if (__DEV__) {
      console.log(
        `ads: PAID ${placement ?? '-'} (${format}) valueMicros=${paid.valueMicros ?? 'null'} ` +
          `value=${(micros / 1_000_000).toFixed(6)} ${paid.currency} precision=${paid.precision} ` +
          `revenuecat=${trackedByRevenueCat ? 'sí' : 'no (sin sesión)'} unit=${ad.adUnitId}`,
      );
    }
    track('ad_paid', {
      placement: placement ?? null,
      format,
      value_micros: Number.isFinite(micros) ? micros : null,
      currency: paid.currency,
      precision: paid.precision,
      revenuecat: trackedByRevenueCat,
    });
  });
}

/** Un solo envoltorio para todos los formatos: seguimiento, testigo de ingresos y eventos. */
function wrapFullscreen(
  ad: FullscreenAd,
  format: AdFormatName,
  placement: string | undefined,
): FullscreenAdHandle {
  const tracked = trackWithRevenueCat(ad, placement);
  observeRevenue(ad, format, placement, tracked);
  const rewarded = ad instanceof RewardedAd;
  return {
    get loaded() {
      return ad.loaded;
    },
    load: () => ad.load(),
    show: () => (tracked ? RevenueCatAdMob.showAndTrack(ad) : ad.show()),
    // El rewarded avisa la carga con su propio evento (trae la recompensa).
    onLoaded: (listener) =>
      rewarded
        ? (ad as RewardedAd).addAdEventListener(RewardedAdEventType.LOADED, () => listener())
        : common(ad).addAdEventListener(AdEventType.LOADED, () => listener()),
    onError: (listener) =>
      common(ad).addAdEventListener(AdEventType.ERROR, (error) => listener(error)),
    onOpened: (listener) => common(ad).addAdEventListener(AdEventType.OPENED, () => listener()),
    onClosed: (listener) => common(ad).addAdEventListener(AdEventType.CLOSED, () => listener()),
    // Un interstitial no da recompensa.
    onEarned: (listener) =>
      rewarded
        ? (ad as RewardedAd).addAdEventListener(RewardedAdEventType.EARNED_REWARD, (reward) =>
            listener({ type: reward.type, amount: reward.amount } satisfies AdReward),
          )
        : () => undefined,
    destroy: () => {
      ad.removeAllListeners();
      ad.destroy();
    },
  };
}

export const googleAds: AdsNativeAdapter = {
  supported: true,
  async gatherConsent() {
    await AdsConsent.requestInfoUpdate(consentOptions());
    // Apple 5.1.1(iv): si ya le dijo que no al rastreo (ATT), no se le muestra el formulario de GDPR,
    // que vuelve a pedir rastrear. Vale lo que UMP ya sabía (sin consentimiento, sin anuncios en el EEE).
    if (await iosTrackingRefused()) return toConsentState(await AdsConsent.getConsentInfo());
    return toConsentState(await AdsConsent.loadAndShowConsentFormIfRequired());
  },
  async trackingConsented() {
    if (!(await AdsConsent.getGdprApplies())) return true;
    const choices = await AdsConsent.getUserChoices();
    return choices.storeAndAccessInformationOnDevice && choices.selectPersonalisedAds;
  },
  async getConsentInfo() {
    return toConsentState(await AdsConsent.getConsentInfo());
  },
  async showPrivacyOptionsForm() {
    return toConsentState(await AdsConsent.showPrivacyOptionsForm());
  },
  async initialize() {
    await mobileAds().initialize();
  },
  openAdInspector: () => mobileAds().openAdInspector(),
  createInterstitial(adUnitId, placement) {
    assertAdUnitAllowed(adUnitId);
    return wrapFullscreen(
      InterstitialAd.createForAdRequest(adUnitId, REQUEST_OPTIONS),
      'interstitial',
      placement,
    );
  },
  createRewarded(adUnitId, ssv, placement) {
    assertAdUnitAllowed(adUnitId);
    return wrapFullscreen(
      RewardedAd.createForAdRequest(adUnitId, {
        ...REQUEST_OPTIONS,
        ...(ssv ? { serverSideVerificationOptions: ssv } : {}),
      }),
      'rewarded',
      placement,
    );
  },
};
