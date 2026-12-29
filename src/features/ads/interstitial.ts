import { createFullscreenSlot, type FullscreenSlotDeps } from './fullscreen';
import type { FullscreenAdHandle } from './types';

/** Reintentos de una carga fallida: 5 s, 15 s, 45 s y 2 min, y no más hasta la próxima sesión o apertura. */
export const INTERSTITIAL_RETRY_MS = [5_000, 15_000, 45_000, 120_000] as const;
/** Los anuncios de Google vencen a la hora de cargados: a los 55 minutos se cambia por otro. */
export const INTERSTITIAL_MAX_AGE_MS = 55 * 60_000;

/**
 * Servicio de interstitial (Fase 1: unidad de prueba de Google).
 *
 * Sólo prepara y muestra. Cuándo lo decide pacing.ts (cada 2 lecciones, 3 Ranked o 2 repasos, al
 * salir de los resultados).
 */
export function createInterstitialService(deps: {
  adUnitId: string | null;
  createInterstitial: (adUnitId: string, placement?: string) => FullscreenAdHandle;
  canServe: FullscreenSlotDeps['canServe'];
  onLoadError?: FullscreenSlotDeps['onLoadError'];
}) {
  const slot = createFullscreenSlot({
    adUnitId: deps.adUnitId,
    // Lugar fijo para RevenueCat: el intersticial sale siempre al dejar una pantalla de resultados.
    create: (adUnitId) => deps.createInterstitial(adUnitId, 'interstitial_results'),
    canServe: deps.canServe,
    onLoadError: deps.onLoadError,
    retryDelaysMs: INTERSTITIAL_RETRY_MS,
    maxAgeMs: INTERSTITIAL_MAX_AGE_MS,
  });
  return {
    preload: slot.preload,
    /** Muestra el anuncio si ya está cargado; si no, no espera (outcome 'not_ready'). */
    async show() {
      const result = await slot.show();
      // Un interstitial no da recompensa: se ignora cualquier `earned`.
      return result.outcome === 'closed' ? ({ outcome: 'closed' } as const) : result;
    },
    discard: slot.discard,
    diagnostics: slot.diagnostics,
    get isReady() {
      return slot.isReady;
    },
    get lastError() {
      return slot.lastError;
    },
  };
}

export type InterstitialService = ReturnType<typeof createInterstitialService>;
