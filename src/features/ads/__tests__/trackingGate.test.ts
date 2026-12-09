import { nativeAds as noAds } from '../native.web';
import { createAdsStore } from '../state';
import { trackingAllowedAfterConsent } from '../trackingGate';
import type { AdsNativeAdapter } from '../types';

const adapter = (consented: boolean | Error): AdsNativeAdapter => ({
  ...noAds,
  supported: true,
  trackingConsented: () =>
    consented instanceof Error ? Promise.reject(consented) : Promise.resolve(consented),
});

describe('ATT después del consentimiento de anuncios (Apple 5.1.1(iv))', () => {
  it('sin anuncios en la build, se puede pedir enseguida', async () => {
    const store = createAdsStore(false);
    await expect(
      trackingAllowedAfterConsent({ store, adapter: adapter(false), enabled: false }),
    ).resolves.toBe(true);
  });

  it('no se adelanta: con el onboarding recién terminado («excluido» viejo) espera a UMP', async () => {
    const store = createAdsStore(true);
    store.setState({ eligibility: 'excluded', accountReady: false });
    let result: boolean | undefined;
    void trackingAllowedAfterConsent({ store, adapter: adapter(false), enabled: true }).then(
      (r) => (result = r),
    );
    store.setState({ eligibility: 'eligible', status: 'consent' });
    store.setState({ accountReady: true });
    await Promise.resolve();
    expect(result).toBeUndefined();
    // Rechazó los anuncios personalizados en el formulario de GDPR: no se pregunta por el rastreo.
    store.setState({ status: 'unavailable' });
    await new Promise((r) => setTimeout(r, 0));
    expect(result).toBe(false);
  });

  it('aceptó en el formulario (o GDPR no aplica): se puede pedir', async () => {
    const store = createAdsStore(true);
    store.setState({ eligibility: 'eligible', status: 'consent', accountReady: true });
    const pending = trackingAllowedAfterConsent({ store, adapter: adapter(true), enabled: true });
    store.setState({ status: 'initializing' });
    await expect(pending).resolves.toBe(true);
  });

  it('Plus o Sin publicidad (no hubo formulario): se puede pedir', async () => {
    const store = createAdsStore(true);
    store.setState({ eligibility: 'excluded', accountReady: true });
    await expect(
      trackingAllowedAfterConsent({ store, adapter: adapter(false), enabled: true }),
    ).resolves.toBe(true);
  });

  it('ante la duda no pregunta: error al leer el consentimiento o tiempo agotado', async () => {
    const store = createAdsStore(true);
    store.setState({ eligibility: 'eligible', status: 'error', accountReady: true });
    await expect(
      trackingAllowedAfterConsent({ store, adapter: adapter(new Error('x')), enabled: true }),
    ).resolves.toBe(false);

    const stuck = createAdsStore(true);
    stuck.setState({ eligibility: 'eligible', status: 'consent', accountReady: true });
    await expect(
      trackingAllowedAfterConsent({
        store: stuck,
        adapter: adapter(true),
        enabled: true,
        timeoutMs: 10,
      }),
    ).resolves.toBe(false);
  });
});
