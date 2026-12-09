import type { AdsState, AdsStore } from './state';
import type { AdsNativeAdapter } from './types';

/**
 * Apple 5.1.1(iv): el aviso de rastreo (ATT) va DESPUÉS del formulario de GDPR de UMP, y sólo si
 * ahí aceptó anuncios personalizados (o GDPR no aplica). Así nunca se le pregunta por el rastreo a
 * quien ya dijo que no.
 *
 * Espera a que el arranque de anuncios termine (consentimiento resuelto) y responde si se puede
 * pedir ATT. Si se pasa el tiempo o algo falla, responde false: ante la duda, no se pregunta.
 */
export function trackingAllowedAfterConsent({
  store,
  adapter,
  enabled,
  timeoutMs = 30_000,
}: {
  store: AdsStore;
  adapter: AdsNativeAdapter;
  /** Anuncios activos en esta build. Sin anuncios no hay formulario de GDPR que esperar. */
  enabled: boolean;
  timeoutMs?: number;
}): Promise<boolean> {
  if (!enabled) return Promise.resolve(true);

  return new Promise<boolean>((resolve) => {
    let done = false;
    let unsubscribe = () => {};
    const finish = (settled: AdsState | null) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      unsubscribe();
      if (!settled) {
        resolve(false);
        return;
      }
      // Plus, Sin publicidad o sin anuncios en esta plataforma: no hubo formulario de GDPR.
      if (settled.eligibility !== 'eligible' || settled.status === 'off') {
        resolve(true);
        return;
      }
      adapter.trackingConsented().then(resolve, () => resolve(false));
    };
    const check = (s: AdsState) => {
      if (consentSettled(s)) finish(s);
    };
    const timer = setTimeout(() => finish(null), timeoutMs);
    unsubscribe = store.subscribe(check);
    check(store.getState());
  });
}

function consentSettled(s: AdsState): boolean {
  if (s.status === 'off') return true;
  if (!s.accountReady || s.eligibility === 'unknown') return false;
  if (s.eligibility !== 'eligible') return true;
  return s.status !== 'idle' && s.status !== 'consent';
}
