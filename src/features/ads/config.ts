import { Platform } from 'react-native';

/**
 * Configuración central de AdMob (Fase 1: SOLO anuncios de prueba de Google).
 *
 * Reglas de esta fase:
 * - Ningún identificador real de la cuenta de PolyGo vive en el cliente. Los de abajo son los de
 *   prueba oficiales de Google (publisher de ejemplo 3940256099942544).
 * - Los anuncios sólo existen en builds de desarrollo (`__DEV__`). En una build de preview o
 *   producción el SDK no se inicializa ni se pide ningún anuncio: `ADS_MODE === 'off'`.
 * - Los App IDs de prueba están en el config plugin de app.json; acá sólo se documentan.
 *
 * Para reemplazarlos en una fase futura se cambian únicamente este archivo y app.json.
 */

/**
 * 'test' = anuncios de prueba de Google (builds de desarrollo); 'live' = anuncios reales de la cuenta
 * de PolyGo (preview y producción); 'off' = sin SDK ni anuncios.
 * Desarrollo NUNCA pide anuncios reales (pedir y tocar los propios puede suspender la cuenta).
 */
export type AdsMode = 'test' | 'live' | 'off';

export const ADS_MODE: AdsMode = __DEV__ ? 'test' : 'live';

/** Publisher de ejemplo de Google: todo ID de prueba oficial empieza así. */
export const GOOGLE_TEST_PUBLISHER = 'ca-app-pub-3940256099942544';

/** App IDs de prueba oficiales (configurados en app.json → plugin react-native-google-mobile-ads). */
export const TEST_APP_IDS = {
  android: 'ca-app-pub-3940256099942544~3347511713',
  ios: 'ca-app-pub-3940256099942544~1458002511',
} as const;

/**
 * Unidades de prueba oficiales de Google (las mismas que exporta `TestIds` de la librería; se
 * copian acá para que la configuración se pueda validar sin cargar el módulo nativo).
 */
const TEST_UNITS = {
  android: {
    interstitial: 'ca-app-pub-3940256099942544/1033173712',
    rewarded: 'ca-app-pub-3940256099942544/5224354917',
  },
  ios: {
    interstitial: 'ca-app-pub-3940256099942544/4411468910',
    rewarded: 'ca-app-pub-3940256099942544/1712485313',
  },
} as const;

export type AdPlacement = 'interstitial' | 'rewardedEnergy' | 'rewardedSkin';

export function adUnitsFor(
  platform: string,
  mode: AdsMode = ADS_MODE,
): Record<AdPlacement, string> | null {
  if (platform !== 'android' && platform !== 'ios') return null;
  if (mode === 'off') return null;
  if (mode === 'live') return { ...LIVE_UNITS[platform] };
  const units = TEST_UNITS[platform];
  return {
    interstitial: units.interstitial,
    // Energía y marco usan la misma unidad de prueba: la distinción real (y la validación SSV)
    // llega en una fase posterior, con unidades propias.
    rewardedEnergy: units.rewarded,
    rewardedSkin: units.rewarded,
  };
}

/** ¿Es un ID (de app o de unidad) del publisher de prueba de Google? */
export function isGoogleTestId(id: string): boolean {
  return id.startsWith(`${GOOGLE_TEST_PUBLISHER}/`) || id.startsWith(`${GOOGLE_TEST_PUBLISHER}~`);
}

/** ¿Es uno de los bloques reales de la cuenta de PolyGo? */
export function isLiveUnit(id: string): boolean {
  return Object.values(LIVE_UNITS).some((units) => (Object.values(units) as string[]).includes(id));
}

/**
 * Cinturón de seguridad: en desarrollo sólo se cargan bloques de prueba de Google; en producción,
 * sólo los bloques reales de PolyGo. Cualquier otro ID (o uno real en desarrollo) se niega a cargar.
 */
export function assertAdUnitAllowed(id: string, mode: AdsMode = ADS_MODE): void {
  const ok = mode === 'test' ? isGoogleTestId(id) : mode === 'live' ? isLiveUnit(id) : false;
  if (!ok) throw new Error('ads_unit_not_allowed');
}

/**
 * Sin ATT ni seguimiento publicitario personalizado: todo pedido sale como no personalizado
 * (además de lo que decida UMP para cada usuario).
 */
export const REQUEST_OPTIONS = { requestNonPersonalizedAdsOnly: true } as const;

/**
 * IDs REALES de la cuenta de AdMob de PolyGo, activos desde 2026-11-30 en preview y producción
 * (ADS_MODE 'live'). Los App IDs están también en app.json (config plugin). Se muestran el video de
 * energía (AdEnergyButton) y el intersticial (pacing.ts: cada 2 lecciones, 3 Ranked o 2 repasos); el
 * marco queda sin usar fuera del panel de prueba.
 * Los bloques de energía también están en shared/admobSsv.ts (ENERGY_AD_UNITS) para el servidor.
 */
export const LIVE_APP_IDS = {
  ios: 'ca-app-pub-6557649928705174~8435431668',
  android: 'ca-app-pub-6557649928705174~1682321055',
} as const;

export const LIVE_UNITS = {
  ios: {
    interstitial: 'ca-app-pub-6557649928705174/5759121261',
    rewardedEnergy: 'ca-app-pub-6557649928705174/4446039596',
    rewardedSkin: 'ca-app-pub-6557649928705174/3224245233',
  },
  android: {
    interstitial: 'ca-app-pub-6557649928705174/1222391710',
    rewardedEnergy: 'ca-app-pub-6557649928705174/1141007378',
    rewardedSkin: 'ca-app-pub-6557649928705174/8827925703',
  },
} as const;

/** Unidades para esta plataforma (null en web u otras: ahí no hay anuncios). */
export const AD_UNITS = adUnitsFor(Platform.OS);
