import { forceAllowed } from '@/features/experiments/force';

import type { FullscreenAdHandle } from './types';

/**
 * El video de energía que falla, para probarlo en el teléfono (panel de pruebas de Ajustes). Sólo en
 * development y preview, como el resto de las simulaciones.
 *
 * - error: Google responde con el error de las personas de Android.
 * - silence: nunca responde (la app se queda sin video a los 10 segundos).
 */
export type AdFailure = 'error' | 'silence';

let current: AdFailure | null = null;

export const simulatedAdFailure = (): AdFailure | null => (forceAllowed() ? current : null);

export function setSimulatedAdFailure(next: AdFailure | null): void {
  if (forceAllowed()) current = next;
}

const ERROR_AFTER_MS = 400;

/** Un anuncio que nunca carga. */
export function failingAd(failure: AdFailure): FullscreenAdHandle {
  const none = () => () => {};
  let onError: (error: unknown) => void = () => {};
  return {
    loaded: false,
    load: () => {
      if (failure === 'silence') return;
      setTimeout(
        () =>
          onError({
            code: 'googleMobileAds/internal-error',
            message: '[googleMobileAds/internal-error] Simulado desde el panel de pruebas',
          }),
        ERROR_AFTER_MS,
      );
    },
    show: async () => {},
    destroy: () => {},
    onLoaded: none,
    onOpened: none,
    onClosed: none,
    onEarned: none,
    onError: (listener) => {
      onError = listener;
      return () => {
        onError = () => {};
      };
    },
  };
}
