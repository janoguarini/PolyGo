import { useEffect, useState } from 'react';

/**
 * true recién `delayMs` después de montar: para trabajo de fondo (precargas) que no debe competir con
 * el primer dibujo de la pantalla. En los teléfonos Android de gama media, el hilo de JS es el cuello
 * de botella al abrir: lo que no se ve todavía espera.
 */
export function useDeferredMount(delayMs: number): boolean {
  const [ready, setReady] = useState(delayMs <= 0);
  useEffect(() => {
    if (ready) return;
    const timer = setTimeout(() => setReady(true), delayMs);
    return () => clearTimeout(timer);
  }, [ready, delayMs]);
  return ready;
}
