import { createFullscreenSlot, type FullscreenSlotDeps } from './fullscreen';
import type { FullscreenAdHandle } from './types';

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
}) {
  const slot = createFullscreenSlot({
    adUnitId: deps.adUnitId,
    // Lugar fijo para RevenueCat: el intersticial sale siempre al dejar una pantalla de resultados.
    create: (adUnitId) => deps.createInterstitial(adUnitId, 'interstitial_results'),
    canServe: deps.canServe,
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
    get isReady() {
      return slot.isReady;
    },
    get lastError() {
      return slot.lastError;
    },
  };
}

export type InterstitialService = ReturnType<typeof createInterstitialService>;
