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
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const att = require('expo-tracking-transparency') as typeof import('expo-tracking-transparency');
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

/**
 * Seguimiento de anuncios de RevenueCat (cargado, mostrado, abierto, ingresos, error de carga): se
 * engancha antes de load() y se muestra con showAndTrack. Sólo con una sesión iniciada: al cerrar sesión
 * el SDK sigue con la última cuenta (purchases.ts, forgetPurchaser) y no se le atribuye nada. Sin
 * sesión el anuncio funciona igual, sin seguimiento. Nunca debe romper un anuncio.
 * Devuelve si quedó enganchado.
 */
function trackWithRevenueCat(ad: InterstitialAd | RewardedAd, placement: string | undefined): boolean {
  if (!purchaserSignedIn()) return false;
  try {
    RevenueCatAdMob.trackAd(ad, { placement: placement ?? null });
    return true;
  } catch (e) {
    if (__DEV__) console.warn('ads: RevenueCat no pudo seguir el anuncio', e);
    return false;
  }
}

function wrapInterstitial(ad: InterstitialAd, placement: string | undefined): FullscreenAdHandle {
  const tracked = trackWithRevenueCat(ad, placement);
  return {
    get loaded() {
      return ad.loaded;
    },
    load: () => ad.load(),
    show: () => (tracked ? RevenueCatAdMob.showAndTrack(ad) : ad.show()),
    onLoaded: (listener) => ad.addAdEventListener(AdEventType.LOADED, () => listener()),
    onError: (listener) => ad.addAdEventListener(AdEventType.ERROR, (error) => listener(error)),
    onOpened: (listener) => ad.addAdEventListener(AdEventType.OPENED, () => listener()),
    onClosed: (listener) => ad.addAdEventListener(AdEventType.CLOSED, () => listener()),
    // Un interstitial no da recompensa.
    onEarned: () => () => undefined,
    destroy: () => {
      ad.removeAllListeners();
      ad.destroy();
    },
  };
}

function wrapRewarded(ad: RewardedAd, placement: string | undefined): FullscreenAdHandle {
  const tracked = trackWithRevenueCat(ad, placement);
  return {
    get loaded() {
      return ad.loaded;
    },
    load: () => ad.load(),
    show: () => (tracked ? RevenueCatAdMob.showAndTrack(ad) : ad.show()),
    onLoaded: (listener) => ad.addAdEventListener(RewardedAdEventType.LOADED, () => listener()),
    onError: (listener) => ad.addAdEventListener(AdEventType.ERROR, (error) => listener(error)),
    onOpened: (listener) => ad.addAdEventListener(AdEventType.OPENED, () => listener()),
    onClosed: (listener) => ad.addAdEventListener(AdEventType.CLOSED, () => listener()),
    onEarned: (listener) =>
      ad.addAdEventListener(RewardedAdEventType.EARNED_REWARD, (reward) =>
        listener({ type: reward.type, amount: reward.amount } satisfies AdReward),
      ),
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
    return wrapInterstitial(InterstitialAd.createForAdRequest(adUnitId, REQUEST_OPTIONS), placement);
  },
  createRewarded(adUnitId, ssv, placement) {
    assertAdUnitAllowed(adUnitId);
    return wrapRewarded(
      RewardedAd.createForAdRequest(adUnitId, {
        ...REQUEST_OPTIONS,
        ...(ssv ? { serverSideVerificationOptions: ssv } : {}),
      }),
      placement,
    );
  },
};
