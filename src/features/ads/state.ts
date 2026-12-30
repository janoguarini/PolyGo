import { createStore } from 'zustand';

import type { AdsEligibility } from './eligibility';

/**
 * Disponibilidad de anuncios. Es la única fuente que consultan los servicios antes de cargar o
 * mostrar algo.
 *
 * - off:          anuncios apagados en esta build o plataforma (producción, preview, web).
 * - idle:         esperando la elegibilidad del usuario (o excluido): no se hizo nada.
 * - consent:      UMP actualizando o mostrando el formulario.
 * - initializing: mobileAds().initialize() en curso.
 * - ready:        consentimiento OK y SDK inicializado: se pueden cargar y mostrar anuncios.
 * - unavailable:  UMP dice que no se pueden pedir anuncios (canRequestAds = false).
 * - error:        falló UMP o el SDK. La app sigue normal y se reintenta al volver a primer plano.
 */
export type AdsStatus =
  'off' | 'idle' | 'consent' | 'initializing' | 'ready' | 'unavailable' | 'error';

export interface AdsState {
  status: AdsStatus;
  eligibility: AdsEligibility;
  canRequestAds: boolean;
  privacyOptionsRequired: boolean;
  consentStatus: string | null;
  /**
   * Sesión iniciada y onboarding terminado según el perfil (AdsBootstrap). La elegibilidad ya es la
   * definitiva para esa cuenta: trackingGate.ts no pide ATT antes de que UMP tenga su turno.
   */
  accountReady: boolean;
  /** Último error (código corto), sólo para diagnóstico. */
  lastError: string | null;
}

export const initialAdsState = (enabled: boolean): AdsState => ({
  status: enabled ? 'idle' : 'off',
  eligibility: 'unknown',
  canRequestAds: false,
  privacyOptionsRequired: false,
  consentStatus: null,
  accountReady: false,
  lastError: null,
});

export type AdsStore = ReturnType<typeof createAdsStore>;

export function createAdsStore(enabled: boolean) {
  return createStore<AdsState>(() => initialAdsState(enabled));
}

/** ¿Se puede cargar o mostrar un anuncio ahora? Consentimiento + SDK + elegibilidad. */
export function adsCanServe(state: AdsState): boolean {
  return state.status === 'ready' && state.eligibility === 'eligible' && state.canRequestAds;
}

export function errorCode(error: unknown): string {
  if (error && typeof error === 'object' && 'code' in error) return String(error.code);
  if (error instanceof Error) return error.message;
  return 'unknown';
}

/** Hasta cuánto del mensaje de Google se guarda. */
export const ERROR_MESSAGE_MAX = 200;

/**
 * El mensaje de Google que viene con el código («internal-error» solo no dice nada), para saber la causa.
 * Sin direcciones ni números largos (ids de unidad, de pedido o de teléfono).
 */
export function errorMessage(error: unknown): string | null {
  const raw =
    typeof error === 'string'
      ? error
      : error && typeof error === 'object' && 'message' in error
        ? String(error.message)
        : '';
  const text = raw
    // La librería repite el código adelante: «[googleMobileAds/no-fill] …».
    .replace(/^\[[^\]]*\]\s*/, '')
    .replace(/\b[a-z][a-z0-9+.-]*:\/\/\S+/gi, '[url]')
    .replace(/\bwww\.\S+/gi, '[url]')
    .replace(/\b\S+@\S+\.\S+/g, '[mail]')
    .replace(/\bca-app-pub-[\w/~-]+/g, '[id]')
    .replace(/\b(?:[0-9a-f]{4,}-){2,}[0-9a-f]{4,}\b|\b(?=[a-f]*\d)[0-9a-f]{12,}\b/gi, '[id]')
    .replace(/\d{6,}/g, '[n]')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, ERROR_MESSAGE_MAX);
  return text || null;
}
