/**
 * Punto de entrada de anuncios (AdMob, Fase 1: sólo anuncios de prueba y sólo en __DEV__).
 *
 * Las pantallas importan de acá; nunca de react-native-google-mobile-ads directamente.
 * Lecciones, repasos y Ranked sólo usan recordAdActivity/withPacedAd en sus resultados. La energía sólo usa el video recompensado (AdEnergyButton):
 * la app nunca la acredita, lo hace el servidor con la verificación de Google (admob-ssv).
 */
import { useStore } from 'zustand';

import { track } from '@/lib/analytics';

import { ENERGY_CUSTOM_DATA } from '@shared/admobSsv';

import { ADS_MODE, AD_UNITS } from './config';
import { createAdsController } from './controller';
import type { LoadFailure } from './fullscreen';
import { createInterstitialService } from './interstitial';
import { nativeAds } from './native';
import { leaveResults } from '@/features/storeReview/leaving';

import { adGraceEnded, createAdPacer, inAdGrace, type AdActivity } from './pacing';
import { createRewardedService } from './rewarded';
import { failingAd, simulatedAdFailure } from './simulateFailure';
import { adsCanServe, createAdsStore, type AdsState } from './state';
import { trackingAllowedAfterConsent } from './trackingGate';

export const adsEnabled = ADS_MODE !== 'off' && AD_UNITS !== null && nativeAds.supported;

export const adsStore = createAdsStore(adsEnabled);

const canServe = () => adsEnabled && adsCanServe(adsStore.getState());

/** Por qué Google no dio un anuncio, igual para los tres lugares. Sin datos personales. */
const reportLoadError =
  (placement: 'interstitial' | 'energy' | 'skin') =>
  ({ code, message, attempt, loadMs }: LoadFailure) =>
    track('ad_load_failed', { placement, code, message, attempt, load_ms: loadMs });

export const interstitialAd = createInterstitialService({
  adUnitId: AD_UNITS?.interstitial ?? null,
  createInterstitial: nativeAds.createInterstitial,
  canServe,
  onLoadError: reportLoadError('interstitial'),
});

/**
 * Lecciones completadas y partidas de Ranked de la cuenta (del servidor), para la gracia: sin
 * intersticiales hasta que sumen 2 (pacing.ts).
 */
let lessonsCompleted: number | undefined;
let rankedPlayed: number | undefined;

export function setAdsGraceProgress(lessons: number | undefined, ranked: number | undefined): void {
  const before = { lessons: lessonsCompleted, ranked: rankedPlayed };
  lessonsCompleted = lessons;
  rankedPlayed = ranked;
  if (!adsEnabled) return;
  // Recién terminada la gracia no hay nada contado, pero el anuncio ya puede ir cargando.
  if (adGraceEnded(before, { lessons, ranked })) interstitialAd.preload();
  else prepareInterstitial();
}

/**
 * Intersticial cada 2 actividades (lecciones, Ranked y repasos, sumados), sólo al salir de una pantalla
 * de resultados. Ver pacing.ts.
 */
export const adPacer = createAdPacer({
  inGrace: () => inAdGrace(lessonsCompleted, rankedPlayed),
  show: () => interstitialAd.show(),
  preload: () => interstitialAd.preload(),
  isExcluded: () => adsStore.getState().eligibility === 'excluded',
  onShown: (outcome) => track('ad_show_result', { placement: 'interstitial', outcome }),
});

/**
 * Deja cargándose el intersticial si ya toca o falta una sesión. Se llama cuando el SDK queda listo,
 * cuando se sabe que la cuenta salió de la gracia y al volver a la app. No espera ni frena nada.
 */
export function prepareInterstitial(): void {
  if (canServe()) void adPacer.prepare();
}

if (adsEnabled) {
  adsStore.subscribe((state, previous) => {
    if (adsCanServe(state) && !adsCanServe(previous)) prepareInterstitial();
  });
}

/** Cuenta una sesión terminada (lección, repaso o Ranked). `key` único por sesión. */
export function recordAdActivity(kind: AdActivity, key: string): void {
  if (adsEnabled) void adPacer.record(kind, key);
}

/**
 * Envuelve una salida de resultados: primero el intersticial si toca, después `fn`. Si ahí se pidió la
 * reseña, esta vez sin anuncio: queda pendiente para la próxima salida.
 */
export function withPacedAd<A extends unknown[]>(fn: (...args: A) => void): (...args: A) => void {
  return (...args: A) => {
    if (leaveResults() || !adsEnabled) return fn(...args);
    void adPacer.showIfDue().finally(() => fn(...args));
  };
}

/** Cuenta con sesión: va en el pedido del video para que el servidor sepa a quién darle la energía. */
let rewardedUserId: string | null = null;

export const rewardedEnergyAd = createRewardedService({
  placement: 'energy',
  adUnitId: AD_UNITS?.rewardedEnergy ?? null,
  createRewarded: (...args) => {
    const failure = simulatedAdFailure();
    return failure ? failingAd(failure) : nativeAds.createRewarded(...args);
  },
  canServe,
  ssv: () => (rewardedUserId ? { userId: rewardedUserId, customData: ENERGY_CUSTOM_DATA } : null),
  onLoadError: reportLoadError('energy'),
});

/** Cambia la cuenta del pedido; un video ya cargado de otra cuenta se descarta. */
export function setAdsUser(userId: string | null): void {
  if (userId === rewardedUserId) return;
  rewardedUserId = userId;
  rewardedEnergyAd.discard();
}

export const rewardedSkinAd = createRewardedService({
  placement: 'skin',
  adUnitId: AD_UNITS?.rewardedSkin ?? null,
  createRewarded: nativeAds.createRewarded,
  canServe,
  onLoadError: reportLoadError('skin'),
});

export const adsController = createAdsController({
  adapter: nativeAds,
  store: adsStore,
  enabled: adsEnabled,
  onStopServing: () => {
    interstitialAd.discard();
    rewardedEnergyAd.discard();
    rewardedSkinAd.discard();
  },
});

/**
 * Espera a que el consentimiento de anuncios (UMP / GDPR) quede resuelto y dice si se puede pedir el
 * aviso de rastreo de Apple. Ver trackingGate.ts.
 */
export const trackingAllowedByAdsConsent = (): Promise<boolean> =>
  trackingAllowedAfterConsent({ store: adsStore, adapter: nativeAds, enabled: adsEnabled });

/** Ad Inspector de Google (panel Superadmin). Falla si el teléfono no es de prueba en AdMob. */
export const openAdInspector = (): Promise<void> => nativeAds.openAdInspector();

/** Estado de disponibilidad para la UI. */
export function useAdsState<T>(selector: (state: AdsState) => T): T {
  return useStore(adsStore, selector);
}

export { adsCanServe } from './state';
export type { AdsState, AdsStatus } from './state';
