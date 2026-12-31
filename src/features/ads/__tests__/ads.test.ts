import { OPEN_TIMEOUT_MS, RETIRE_DELAY_MS, type LoadFailure } from '../fullscreen';
import { readFileSync } from 'fs';
import { join } from 'path';

import { ENERGY_AD_UNITS } from '@shared/admobSsv';

import {
  ADS_MODE,
  LIVE_APP_IDS,
  LIVE_UNITS,
  REQUEST_OPTIONS,
  TEST_APP_IDS,
  adUnitsFor,
  assertAdUnitAllowed,
  isGoogleTestId,
} from '../config';
import { createAdsController } from '../controller';
import { resolveAdsEligibility, type EligibilityInput } from '../eligibility';
import { resolveEntitlements } from '@shared/plus';
import {
  createInterstitialService,
  INTERSTITIAL_MAX_AGE_MS,
  INTERSTITIAL_RETRY_MS,
} from '../interstitial';
import { createRewardedService } from '../rewarded';
import { adsCanServe, createAdsStore, errorMessage } from '../state';
import type { AdReward, AdsNativeAdapter, ConsentState, FullscreenAdHandle } from '../types';

const REAL_PUBLISHER = '6557649928705174';
const root = join(__dirname, '..', '..', '..', '..');

describe('config: prueba en desarrollo, bloques reales de PolyGo en producción', () => {
  it('en desarrollo las unidades son las de prueba de Google', () => {
    for (const platform of ['ios', 'android']) {
      const units = adUnitsFor(platform, 'test')!;
      for (const id of Object.values(units)) {
        expect(isGoogleTestId(id)).toBe(true);
        expect(id).not.toContain(REAL_PUBLISHER);
      }
    }
    expect(adUnitsFor('web', 'test')).toBeNull();
  });

  it('en producción son los bloques reales de PolyGo (y el de energía coincide con el servidor)', () => {
    for (const platform of ['ios', 'android'] as const) {
      const units = adUnitsFor(platform, 'live')!;
      expect(units).toEqual(LIVE_UNITS[platform]);
      for (const id of Object.values(units)) expect(id).toContain(`ca-app-pub-${REAL_PUBLISHER}/`);
      expect(ENERGY_AD_UNITS).toContain(units.rewardedEnergy);
    }
    expect(adUnitsFor('ios', 'off')).toBeNull();
    expect(adUnitsFor('web', 'live')).toBeNull();
  });

  it('los App IDs de app.json son los reales de PolyGo y coinciden con config.ts', () => {
    const appJson = JSON.parse(readFileSync(join(root, 'app.json'), 'utf8'));
    const entry = appJson.expo.plugins.find(
      (p: unknown) => Array.isArray(p) && p[0] === 'react-native-google-mobile-ads',
    );
    expect(entry).toBeDefined();
    expect(entry[1].androidAppId).toBe(LIVE_APP_IDS.android);
    expect(entry[1].iosAppId).toBe(LIVE_APP_IDS.ios);
    expect(isGoogleTestId(entry[1].iosAppId)).toBe(false);
    // Sin ATT: no se declara NSUserTrackingUsageDescription.
    expect(entry[1].userTrackingUsageDescription).toBeUndefined();
  });

  it('desarrollo sólo carga bloques de prueba; producción sólo los reales de PolyGo', () => {
    const fake = 'ca-app-pub-1111111111111111/2222222222';
    const test = 'ca-app-pub-3940256099942544/1033173712';
    const live = LIVE_UNITS.ios.rewardedEnergy;
    expect(() => assertAdUnitAllowed(test, 'test')).not.toThrow();
    expect(() => assertAdUnitAllowed(live, 'test')).toThrow('ads_unit_not_allowed');
    expect(() => assertAdUnitAllowed(live, 'live')).not.toThrow();
    expect(() => assertAdUnitAllowed(test, 'live')).toThrow('ads_unit_not_allowed');
    expect(() => assertAdUnitAllowed(fake, 'live')).toThrow('ads_unit_not_allowed');
    expect(() => assertAdUnitAllowed(test, 'off')).toThrow('ads_unit_not_allowed');
    expect(TEST_APP_IDS.ios).toContain('3940256099942544');
  });

  it('en Jest (__DEV__) el modo es test y los pedidos son no personalizados', () => {
    expect(ADS_MODE).toBe('test');
    expect(REQUEST_OPTIONS.requestNonPersonalizedAdsOnly).toBe(true);
  });
});

describe('elegibilidad: Plus || Ad-Free ⇒ ningún anuncio', () => {
  const base: EligibilityInput = {
    adsEnabled: true,
    signedIn: true,
    onboarded: true,
    plus: false,
    adFree: false,
  };

  it('usuario gratuito con onboarding: elegible', () => {
    expect(resolveAdsEligibility(base)).toBe('eligible');
  });

  it('Plus o Ad-Free: excluido aunque falte lo demás', () => {
    expect(resolveAdsEligibility({ ...base, plus: true })).toBe('excluded');
    expect(resolveAdsEligibility({ ...base, adFree: true })).toBe('excluded');
    expect(resolveAdsEligibility({ ...base, plus: true, onboarded: undefined })).toBe('excluded');
    expect(resolveAdsEligibility({ ...base, adFree: true, plus: undefined })).toBe('excluded');
  });

  it('sin sesión, sin onboarding o con anuncios apagados: excluido', () => {
    expect(resolveAdsEligibility({ ...base, signedIn: false })).toBe('excluded');
    expect(resolveAdsEligibility({ ...base, onboarded: false })).toBe('excluded');
    expect(resolveAdsEligibility({ ...base, adsEnabled: false })).toBe('excluded');
  });

  it('mientras Plus o el perfil no se conocen: unknown (no hay anuncios)', () => {
    expect(resolveAdsEligibility({ ...base, plus: undefined })).toBe('unknown');
    expect(resolveAdsEligibility({ ...base, onboarded: undefined })).toBe('unknown');
    expect(resolveAdsEligibility({ ...base, adFree: undefined })).toBe('unknown');
  });

  it('Plus y Sin publicidad (del servidor, vía resolveEntitlements) excluyen todo anuncio', () => {
    const noAds = (plus: boolean | undefined, adFree: boolean | undefined) =>
      resolveAdsEligibility({ ...base, plus, adFree: resolveEntitlements({ plus, adFree }).noAds });
    expect(noAds(false, false)).toBe('eligible');
    expect(noAds(true, false)).toBe('excluded');
    expect(noAds(false, true)).toBe('excluded');
    expect(noAds(true, undefined)).toBe('excluded');
    expect(noAds(false, undefined)).toBe('unknown');
  });
});

// ---------- adaptador falso ----------

class FakeAd implements FullscreenAdHandle {
  loaded = false;
  loads = 0;
  destroyed = false;
  private listeners: Record<string, ((arg?: unknown) => void)[]> = {};
  constructor(readonly adUnitId: string) {}
  private on(event: string, fn: (arg?: unknown) => void) {
    (this.listeners[event] ??= []).push(fn);
    return () => {
      this.listeners[event] = (this.listeners[event] ?? []).filter((f) => f !== fn);
    };
  }
  emit(event: string, arg?: unknown) {
    for (const fn of this.listeners[event] ?? []) fn(arg);
  }
  load() {
    this.loads += 1;
  }
  finishLoad() {
    this.loaded = true;
    this.emit('loaded');
  }
  async show() {
    this.loaded = false;
    this.emit('opened');
  }
  onLoaded = (fn: () => void) => this.on('loaded', fn);
  onError = (fn: (e: unknown) => void) => this.on('error', fn);
  onOpened = (fn: () => void) => this.on('opened', fn);
  onClosed = (fn: () => void) => this.on('closed', fn);
  onEarned = (fn: (r: AdReward) => void) => this.on('earned', fn as (arg?: unknown) => void);
  destroy() {
    this.destroyed = true;
  }
}

function fakeAdapter(consent: Partial<ConsentState> = {}, opts: { failConsent?: boolean } = {}) {
  const calls = { gather: 0, init: 0 };
  const ads: FakeAd[] = [];
  const state: ConsentState = {
    canRequestAds: true,
    privacyOptionsRequired: false,
    status: 'OBTAINED',
    ...consent,
  };
  const adapter: AdsNativeAdapter = {
    supported: true,
    gatherConsent: async () => {
      calls.gather += 1;
      if (opts.failConsent) throw new Error('network');
      return state;
    },
    getConsentInfo: async () => ({ ...state, canRequestAds: false }),
    trackingConsented: async () => true,
    showPrivacyOptionsForm: async () => state,
    initialize: async () => {
      calls.init += 1;
    },
    createInterstitial: (id) => {
      const ad = new FakeAd(id);
      ads.push(ad);
      return ad;
    },
    createRewarded: (id) => {
      const ad = new FakeAd(id);
      ads.push(ad);
      return ad;
    },
    openAdInspector: async () => undefined,
  };
  return { adapter, calls, ads };
}

function setup(consent?: Partial<ConsentState>, opts?: { failConsent?: boolean }) {
  const fake = fakeAdapter(consent, opts);
  const store = createAdsStore(true);
  const stopped = jest.fn();
  const controller = createAdsController({
    adapter: fake.adapter,
    store,
    enabled: true,
    onStopServing: stopped,
  });
  return { ...fake, store, controller, stopped };
}

describe('controlador: elegibilidad → UMP → initialize', () => {
  it('usuario excluido o desconocido: ni UMP ni SDK', async () => {
    const { controller, calls, store } = setup();
    await controller.setEligibility('excluded');
    await controller.setEligibility('unknown');
    expect(calls).toEqual({ gather: 0, init: 0 });
    expect(store.getState().status).toBe('idle');
  });

  it('elegible: consentimiento y después una sola inicialización', async () => {
    const { controller, calls, store } = setup();
    await Promise.all([
      controller.setEligibility('eligible'),
      controller.setEligibility('eligible'),
    ]);
    await controller.setEligibility('eligible');
    expect(calls.gather).toBe(1);
    expect(calls.init).toBe(1);
    expect(store.getState().status).toBe('ready');
    expect(adsCanServe(store.getState())).toBe(true);
  });

  it('UMP dice que no: no se inicializa ni se sirve nada', async () => {
    const { controller, calls, store } = setup({ canRequestAds: false, status: 'REQUIRED' });
    await controller.setEligibility('eligible');
    expect(calls.init).toBe(0);
    expect(store.getState().status).toBe('unavailable');
    expect(adsCanServe(store.getState())).toBe(false);
  });

  it('falla UMP y no hay consentimiento previo: error, sin anuncios, reintento posible', async () => {
    const { controller, calls, store } = setup({}, { failConsent: true });
    await controller.setEligibility('eligible');
    expect(store.getState().status).toBe('error');
    expect(store.getState().lastError).toBe('network');
    expect(calls.init).toBe(0);
    await controller.retryIfFailed();
    expect(calls.gather).toBe(2);
  });

  it('pasar a Plus deja de servir y descarta lo precargado', async () => {
    const { controller, store, stopped } = setup();
    await controller.setEligibility('eligible');
    await controller.setEligibility('excluded');
    expect(stopped).toHaveBeenCalledTimes(1);
    expect(adsCanServe(store.getState())).toBe(false);
  });

  it('formulario de privacidad que retira el consentimiento: deja de servir', async () => {
    const fake = fakeAdapter();
    const store = createAdsStore(true);
    const stopped = jest.fn();
    fake.adapter.showPrivacyOptionsForm = async () => ({
      canRequestAds: false,
      privacyOptionsRequired: true,
      status: 'OBTAINED',
    });
    const controller = createAdsController({
      adapter: fake.adapter,
      store,
      enabled: true,
      onStopServing: stopped,
    });
    await controller.setEligibility('eligible');
    await controller.openPrivacyOptions();
    expect(stopped).toHaveBeenCalled();
    expect(store.getState().status).toBe('unavailable');
  });

  it('anuncios apagados (producción / web): estado off, nada se ejecuta', async () => {
    const fake = fakeAdapter();
    const store = createAdsStore(false);
    const controller = createAdsController({
      adapter: fake.adapter,
      store,
      enabled: false,
      onStopServing: jest.fn(),
    });
    await controller.setEligibility('eligible');
    expect(store.getState().status).toBe('off');
    expect(fake.calls).toEqual({ gather: 0, init: 0 });
  });
});

describe('servicios de interstitial y rewarded', () => {
  const unit = 'ca-app-pub-3940256099942544/1033173712';

  it('bloqueado si no se puede servir: no crea ni carga anuncios', async () => {
    const { adapter, ads } = fakeAdapter();
    const service = createInterstitialService({
      adUnitId: unit,
      createInterstitial: adapter.createInterstitial,
      canServe: () => false,
    });
    service.preload();
    expect(ads).toHaveLength(0);
    expect(await service.show()).toEqual({ outcome: 'blocked' });
  });

  it('sin anuncio cargado: not_ready sin esperar, y pide la carga', async () => {
    const { adapter, ads } = fakeAdapter();
    const service = createInterstitialService({
      adUnitId: unit,
      createInterstitial: adapter.createInterstitial,
      canServe: () => true,
    });
    expect(await service.show()).toEqual({ outcome: 'not_ready' });
    expect(ads[0]!.loads).toBe(1);
  });

  it('interstitial: se muestra, se cierra y se precarga el siguiente', async () => {
    const { adapter, ads } = fakeAdapter();
    const service = createInterstitialService({
      adUnitId: unit,
      createInterstitial: adapter.createInterstitial,
      canServe: () => true,
    });
    service.preload();
    ads[0]!.finishLoad();
    expect(service.isReady).toBe(true);
    const shown = service.show();
    await Promise.resolve();
    ads[0]!.emit('closed');
    expect(await shown).toEqual({ outcome: 'closed' });
    // Un anuncio nuevo para la próxima; el mostrado sigue vivo un rato por el ingreso (PAID).
    expect(ads).toHaveLength(2);
    expect(ads[1]!.loads).toBe(1);
    expect(ads[0]!.destroyed).toBe(false);
  });

  it('un anuncio que nunca se abre no deja trabado a quien espera (p. ej. «Siguiente lección»)', async () => {
    jest.useFakeTimers();
    try {
      const { adapter, ads } = fakeAdapter();
      const service = createInterstitialService({
        adUnitId: unit,
        createInterstitial: adapter.createInterstitial,
        canServe: () => true,
      });
      service.preload();
      ads[0]!.finishLoad();
      // El SDK acepta show() pero nunca avisa «abierto» ni «cerrado».
      ads[0]!.show = async () => {
        ads[0]!.loaded = false;
      };
      const shown = service.show();
      await jest.advanceTimersByTimeAsync(OPEN_TIMEOUT_MS + 1);
      expect(await shown).toEqual({ outcome: 'error', error: 'not_opened' });
      // Y se puede volver a mostrar otro después (uno nuevo); el viejo se destruye al rato.
      expect(ads[1]!.loads).toBe(1);
      expect(ads[0]!.destroyed).toBe(false);
      await jest.advanceTimersByTimeAsync(RETIRE_DELAY_MS);
      expect(ads[0]!.destroyed).toBe(true);
    } finally {
      jest.useRealTimers();
    }
  });

  it('rewarded: «watched» sólo informa al cliente; cerrar antes es «dismissed»', async () => {
    const { adapter, ads } = fakeAdapter();
    const service = createRewardedService({
      placement: 'energy',
      adUnitId: unit,
      createRewarded: adapter.createRewarded,
      canServe: () => true,
    });
    service.preload();
    ads[0]!.finishLoad();
    const watched = service.show();
    await Promise.resolve();
    ads[0]!.emit('earned', { type: 'coins', amount: 10 });
    ads[0]!.emit('closed');
    expect(await watched).toEqual({
      outcome: 'watched',
      clientReward: { type: 'coins', amount: 10 },
    });

    ads[1]!.finishLoad();
    const dismissed = service.show();
    await Promise.resolve();
    ads[1]!.emit('closed');
    expect(await dismissed).toEqual({ outcome: 'dismissed' });
  });

  it('discard durante la presentación espera al cierre y no deja promesas colgadas', async () => {
    const { adapter, ads } = fakeAdapter();
    const service = createRewardedService({
      placement: 'skin',
      adUnitId: unit,
      createRewarded: adapter.createRewarded,
      canServe: () => true,
    });
    service.preload();
    ads[0]!.finishLoad();
    const shown = service.show();
    await Promise.resolve();
    service.discard();
    expect(ads[0]!.destroyed).toBe(false);
    ads[0]!.emit('closed');
    expect(await shown).toEqual({ outcome: 'dismissed' });
    expect(ads[0]!.destroyed).toBe(true);
  });

  it('un video con error de carga no reintenta solo', () => {
    const { adapter, ads } = fakeAdapter();
    const service = createRewardedService({
      placement: 'energy',
      adUnitId: unit,
      createRewarded: adapter.createRewarded,
      canServe: () => true,
    });
    service.preload();
    ads[0]!.emit('error', { code: 'googleMobileAds/no-fill' });
    expect(service.lastError).toBe('googleMobileAds/no-fill');
    expect(ads[0]!.loads).toBe(1);
    // Hay un reintento esperando: pedirlo de nuevo no lo adelanta.
    service.preload();
    expect(ads[0]!.loads).toBe(1);
    service.discard();
  });

  const rewardedWith = (onLoadError?: (failure: LoadFailure) => void) => {
    const { adapter, ads } = fakeAdapter();
    const service = createRewardedService({
      placement: 'energy',
      adUnitId: unit,
      createRewarded: adapter.createRewarded,
      canServe: () => true,
      onLoadError,
    });
    return { service, ads };
  };

  it('con waitMs: si el video llega durante la espera, se muestra', async () => {
    const { service, ads } = rewardedWith();
    const shown = service.show({ waitMs: 10_000 });
    expect(ads[0]!.loads).toBe(1);
    ads[0]!.finishLoad();
    await new Promise((r) => setTimeout(r, 0));
    ads[0]!.emit('earned', { type: 'energy', amount: 1 });
    ads[0]!.emit('closed');
    expect(await shown).toEqual({
      outcome: 'watched',
      clientReward: { type: 'energy', amount: 1 },
    });
    expect(service.diagnostics()).toMatchObject({ requests: 2, loaded: 1, failed: 0 });
  });

  describe('reintento a 1,5 segundos', () => {
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => jest.useRealTimers());
    const INTERNAL = {
      code: 'googleMobileAds/internal-error',
      message: '[googleMobileAds/internal-error] Unable to obtain a JavascriptEngine.',
    };

    it('el toque espera el reintento: si el segundo carga, el video sale', async () => {
      const errors: LoadFailure[] = [];
      const { service, ads } = rewardedWith((f) => errors.push(f));
      const shown = service.show({ waitMs: 10_000 });
      jest.advanceTimersByTime(700);
      ads[0]!.emit('error', INTERNAL);
      await jest.advanceTimersByTimeAsync(1_499);
      expect(ads[0]!.loads).toBe(1);
      await jest.advanceTimersByTimeAsync(1);
      expect(ads[0]!.loads).toBe(2);
      ads[0]!.finishLoad();
      await jest.advanceTimersByTimeAsync(0);
      ads[0]!.emit('earned', { type: 'energy', amount: 1 });
      ads[0]!.emit('closed');
      expect((await shown).outcome).toBe('watched');
      expect(errors).toEqual([
        {
          code: 'googleMobileAds/internal-error',
          message: 'Unable to obtain a JavascriptEngine.',
          attempt: 1,
          loadMs: 700,
        },
      ]);
      expect(service.failedInARow).toBe(0);
    });

    it('si el reintento también falla, avisa enseguida y no insiste más', async () => {
      const errors: LoadFailure[] = [];
      const { service, ads } = rewardedWith((f) => errors.push(f));
      const shown = service.show({ waitMs: 10_000 });
      ads[0]!.emit('error', INTERNAL);
      await jest.advanceTimersByTimeAsync(1_500);
      ads[0]!.emit('error', INTERNAL);
      expect(await shown).toEqual({ outcome: 'not_ready' });
      expect(errors.map((e) => e.attempt)).toEqual([1, 2]);
      // Un toque con su reintento es UNA falla.
      expect(service.failedInARow).toBe(1);
      expect(service.diagnostics()).toMatchObject({ requests: 2, loaded: 0, failed: 2 });
      jest.advanceTimersByTime(3_600_000);
      expect(ads[0]!.loads).toBe(2);
    });

    it('tocar mientras espera el reintento de la carga del panel: lo espera y cuenta una falla', async () => {
      const { service, ads } = rewardedWith();
      service.preload();
      ads[0]!.emit('error', INTERNAL);
      jest.advanceTimersByTime(500);
      const shown = service.show({ waitMs: 10_000 });
      await jest.advanceTimersByTimeAsync(1_000);
      ads[0]!.emit('error', INTERNAL);
      expect(await shown).toEqual({ outcome: 'not_ready' });
      expect(service.failedInARow).toBe(1);
      // La segunda vez, otra ronda: dos fallas seguidas.
      const again = service.show({ waitMs: 10_000 });
      ads[0]!.emit('error', INTERNAL);
      await jest.advanceTimersByTimeAsync(1_500);
      ads[0]!.emit('error', INTERNAL);
      await again;
      expect(service.failedInARow).toBe(2);
    });

    it('el primer toque agota los 10 segundos y en el segundo falla esa misma carga: son dos', async () => {
      const { service, ads } = rewardedWith();
      const first = service.show({ waitMs: 10_000 });
      await jest.advanceTimersByTimeAsync(10_000);
      expect(await first).toEqual({ outcome: 'not_ready' });
      const second = service.show({ waitMs: 10_000 });
      ads[0]!.emit('error', INTERNAL);
      await jest.advanceTimersByTimeAsync(1_500);
      ads[0]!.emit('error', INTERNAL);
      expect(await second).toEqual({ outcome: 'not_ready' });
      expect(ads[0]!.loads).toBe(2);
      expect(service.failedInARow).toBe(2);
    });

    it('la carga del panel que falló sola cuenta como la primera', async () => {
      const { service, ads } = rewardedWith();
      service.preload();
      ads[0]!.emit('error', INTERNAL);
      jest.advanceTimersByTime(1_500);
      ads[0]!.emit('error', INTERNAL);
      expect(service.failedInARow).toBe(1);
    });

    it('10 segundos sin respuesta cuentan como falla, una vez por toque, aunque después dé error', async () => {
      const { service, ads } = rewardedWith();
      const first = service.show({ waitMs: 10_000 });
      await jest.advanceTimersByTimeAsync(10_000);
      expect(await first).toEqual({ outcome: 'not_ready' });
      expect(service.failedInARow).toBe(1);
      ads[0]!.emit('error', INTERNAL);
      await jest.advanceTimersByTimeAsync(1_500);
      ads[0]!.emit('error', INTERNAL);
      expect(service.failedInARow).toBe(1);
      const second = service.show({ waitMs: 10_000 });
      await jest.advanceTimersByTimeAsync(10_000);
      await second;
      expect(service.failedInARow).toBe(2);
      ads[0]!.finishLoad();
      expect(service.failedInARow).toBe(0);
    });
  });

  it('el mensaje de Google se guarda sin direcciones ni números largos, hasta 200 letras', () => {
    expect(
      errorMessage(
        new Error(
          '[googleMobileAds/network-error] See https://goo.gl/abc?x=1 for ca-app-pub-6557649928705174/4446039596, device 1234567890, error 403.',
        ),
      ),
    ).toBe('See [url] for [id], device [n], error 403.');
    expect(errorMessage({ message: 'x '.repeat(400) })).toHaveLength(200);
    expect(errorMessage({ code: 'googleMobileAds/no-fill' })).toBeNull();
    expect(errorMessage(undefined)).toBeNull();
  });

  it('con waitMs: si no llega a tiempo, not_ready y la carga sigue para la próxima', async () => {
    jest.useFakeTimers();
    try {
      const { service, ads } = rewardedWith();
      const shown = service.show({ waitMs: 10_000 });
      jest.advanceTimersByTime(10_000);
      expect(await shown).toEqual({ outcome: 'not_ready' });
      expect(service.diagnostics().loading).toBe(true);
      ads[0]!.finishLoad();
      expect(service.isReady).toBe(true);
    } finally {
      jest.useRealTimers();
    }
  });
});

describe('intersticial: reintentos, vencimiento y medición', () => {
  const NO_FILL = { code: 'googleMobileAds/no-fill' };
  const ROUND = INTERSTITIAL_RETRY_MS.reduce((a, b) => a + b, 0);
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  function make() {
    const { adapter, ads } = fakeAdapter();
    const state = { serve: true };
    const errors: [string, number][] = [];
    const service = createInterstitialService({
      adUnitId: 'ca-app-pub-3940256099942544/1033173712',
      createInterstitial: adapter.createInterstitial,
      canServe: () => state.serve,
      onLoadError: ({ code, attempt }) => errors.push([code, attempt]),
    });
    return { service, ads, state, errors };
  }

  it('reintenta con espera creciente, avisa cada código y se detiene en el tope', () => {
    const { service, ads, errors } = make();
    service.preload();
    ads[0]!.emit('error', NO_FILL);
    INTERSTITIAL_RETRY_MS.forEach((ms, i) => {
      if (i > 0) expect(ms).toBeGreaterThan(INTERSTITIAL_RETRY_MS[i - 1]!);
      jest.advanceTimersByTime(ms - 1);
      expect(ads[0]!.loads).toBe(i + 1);
      jest.advanceTimersByTime(1);
      expect(ads[0]!.loads).toBe(i + 2);
      ads[0]!.emit('error', NO_FILL);
    });
    expect(errors).toEqual([1, 2, 3, 4, 5].map((n) => [NO_FILL.code, n]));
    jest.advanceTimersByTime(24 * 3_600_000);
    expect(ads[0]!.loads).toBe(5);
    expect(jest.getTimerCount()).toBe(0);
    // La próxima sesión u apertura empieza otra ronda.
    service.preload();
    expect(ads[0]!.loads).toBe(6);
  });

  it('pedirlo muchas veces mientras espera no adelanta ni suma pedidos', async () => {
    const { service, ads } = make();
    service.preload();
    ads[0]!.emit('error', NO_FILL);
    for (let i = 0; i < 20; i++) {
      service.preload();
      expect(await service.show()).toEqual({ outcome: 'not_ready' });
    }
    expect(ads[0]!.loads).toBe(1);
    jest.advanceTimersByTime(INTERSTITIAL_RETRY_MS[0]);
    expect(ads[0]!.loads).toBe(2);
    ads[0]!.finishLoad();
    expect(service.isReady).toBe(true);
    jest.advanceTimersByTime(ROUND);
    expect(ads[0]!.loads).toBe(2);
  });

  it('si pasa a Plus mientras espera, no vuelve a pedir', () => {
    const { service, ads, state } = make();
    service.preload();
    ads[0]!.emit('error', NO_FILL);
    state.serve = false;
    service.discard();
    expect(jest.getTimerCount()).toBe(0);
    jest.advanceTimersByTime(ROUND);
    expect(ads).toHaveLength(1);
    expect(ads[0]!.loads).toBe(1);
  });

  it('a los 55 minutos lo descarta y pide otro; antes, lo usa', async () => {
    const { service, ads } = make();
    service.preload();
    ads[0]!.finishLoad();
    jest.advanceTimersByTime(INTERSTITIAL_MAX_AGE_MS - 1);
    service.preload();
    expect(ads).toHaveLength(1);
    jest.advanceTimersByTime(1);
    service.preload();
    expect(ads[0]!.destroyed).toBe(true);
    expect(ads[1]!.loads).toBe(1);
    ads[1]!.finishLoad();
    // Vencido justo al mostrarlo: no lo muestra, no espera y pide otro.
    jest.advanceTimersByTime(INTERSTITIAL_MAX_AGE_MS);
    expect(await service.show()).toEqual({ outcome: 'not_ready' });
    expect(ads[1]!.destroyed).toBe(true);
    expect(ads[2]!.loads).toBe(1);
  });
});
