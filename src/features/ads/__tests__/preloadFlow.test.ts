import type { FullscreenAdHandle } from '../types';

/**
 * El recorrido entero con el index.ts de verdad y un SDK falso, en Android y en iOS: abrir la app,
 * terminar la gracia, llegar al umbral, mostrar y volver a abrir.
 */
class FakeAd {
  loaded = false;
  loads = 0;
  private on: Record<string, (arg?: unknown) => void> = {};
  private add = (event: string) => (fn: (arg?: never) => void) => {
    this.on[event] = fn as (arg?: unknown) => void;
    return () => void delete this.on[event];
  };
  onLoaded = this.add('loaded');
  onError = this.add('error');
  onOpened = this.add('opened');
  onClosed = this.add('closed');
  onEarned = this.add('earned');
  load = () => void (this.loads += 1);
  emit = (event: string, arg?: unknown) => this.on[event]?.(arg);
  finish() {
    this.loaded = true;
    this.emit('loaded');
  }
  async show() {
    this.loaded = false;
    this.emit('opened');
    this.emit('closed');
  }
  destroy() {}
}

const tick = async () => {
  for (let i = 0; i < 20; i++) await Promise.resolve();
};

describe.each(['android', 'ios'] as const)('en %s', (os) => {
  /** Abre la app: módulos nuevos, con lo que quedó guardado en el teléfono. */
  function open(stored: Map<string, string>) {
    jest.resetModules();
    const ads: FakeAd[] = [];
    const track = jest.fn();
    jest.doMock('react-native', () => ({ Platform: { OS: os } }));
    jest.doMock('expo-secure-store', () => ({
      getItemAsync: async (k: string) => stored.get(k) ?? null,
      setItemAsync: async (k: string, v: string) => void stored.set(k, v),
    }));
    jest.doMock('@/lib/analytics', () => ({ track }));
    const consent = { canRequestAds: true, privacyOptionsRequired: false, status: 'OBTAINED' };
    jest.doMock('../native', () => ({
      nativeAds: {
        supported: true,
        gatherConsent: async () => consent,
        getConsentInfo: async () => consent,
        initialize: async () => {},
        createInterstitial: () => {
          const ad = new FakeAd();
          ads.push(ad);
          return ad as unknown as FullscreenAdHandle;
        },
        createRewarded: () => new FakeAd() as unknown as FullscreenAdHandle,
      },
    }));
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const app = require('../index') as typeof import('../index');
    const session = async (kind: 'lesson' | 'ranked' | 'review', key: string) => {
      app.recordAdActivity(kind, key);
      await tick();
    };
    const leave = async () => {
      const next = jest.fn();
      app.withPacedAd(next)();
      await tick();
      expect(next).toHaveBeenCalledTimes(1);
    };
    const shown = () =>
      track.mock.calls.filter(([e]) => e === 'ad_show_result').map(([, p]) => p.outcome);
    return { app, ads, track, session, leave, shown };
  }

  afterEach(() => jest.useRealTimers());

  it('la primera oportunidad de cada persona ya encuentra el anuncio cargado', async () => {
    const { app, ads, session, leave, shown } = open(new Map());
    await app.adsController.setEligibility('eligible');
    app.setAdsGraceProgress(1, 0);
    await session('lesson', 'l3');
    await leave();
    expect(ads).toHaveLength(0); // en gracia no se pide nada
    app.setAdsGraceProgress(2, 0);
    await tick();
    expect(ads.map((a) => a.loads)).toEqual([1]); // terminó la gracia
    ads[0]!.finish();
    await session('lesson', 'l4');
    await leave();
    expect(shown()).toEqual([]); // falta una
    await session('lesson', 'l5');
    await leave();
    expect(shown()).toEqual(['closed']);
    expect(ads.map((a) => a.loads)).toEqual([1, 1]); // y ya pidió el siguiente
  });

  it('Ranked y lección mezcladas: un solo pedido por anuncio mostrado', async () => {
    const { app, ads, session, leave, shown } = open(new Map());
    app.setAdsGraceProgress(9, 4);
    await app.adsController.setEligibility('eligible');
    for (let round = 0; round < 3; round++) {
      await session('ranked', `r${round}`);
      expect(ads.map((a) => a.loads)).toEqual(Array(round + 1).fill(1));
      if (round === 0) ads[0]!.finish(); // los demás se pidieron al cerrarse el anterior
      await leave();
      expect(shown()).toHaveLength(round);
      await session('lesson', `l${round}`);
      await leave();
      expect(shown()).toEqual(Array(round + 1).fill('closed'));
      ads[round + 1]!.finish();
    }
    expect(ads.map((a) => a.loads)).toEqual([1, 1, 1, 1]);
  });

  it('si se pidió la reseña, esa salida va sin anuncio y la siguiente sí lo lleva', async () => {
    const { app, ads, session, leave, shown } = open(new Map());
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { watchLeaving } = require('@/features/storeReview/leaving');
    app.setAdsGraceProgress(9, 4);
    await app.adsController.setEligibility('eligible');
    await session('lesson', 'l1');
    await session('ranked', 'r1');
    ads[0]!.finish();
    const results = watchLeaving(() => {});
    results.asked();
    await leave();
    results.release();
    expect(shown()).toEqual([]);
    expect(await app.adPacer.peek()).toEqual({ lesson: 1, ranked: 1, review: 0 });
    await session('lesson', 'l2');
    await leave();
    expect(shown()).toEqual(['closed']);
  });

  it('al reabrir: precarga si falta una sesión o ya toca, en cualquier orden de llegada de los datos', async () => {
    for (const counts of ['{"lesson":1}', '{"ranked":1}', '{"ranked":3}']) {
      for (const graceFirst of [true, false]) {
        const { app, ads } = open(new Map([['polygo.adPacing.v1', counts]]));
        if (graceFirst) app.setAdsGraceProgress(9, 4);
        await app.adsController.setEligibility('eligible');
        await tick();
        if (!graceFirst) {
          expect(ads).toHaveLength(0);
          app.setAdsGraceProgress(9, 4);
          await tick();
        }
        expect(ads.map((a) => a.loads)).toEqual([1]);
        app.prepareInterstitial(); // volver a la app no pide otro
        await tick();
        expect(ads.map((a) => a.loads)).toEqual([1]);
      }
    }
  });

  it('al reabrir sin nada cerca no pide', async () => {
    const { app, ads } = open(new Map());
    await app.adsController.setEligibility('eligible');
    app.setAdsGraceProgress(9, 4);
    await tick();
    expect(ads).toHaveLength(0);
  });

  it('con Plus o Sin publicidad no pide ni muestra nunca, aunque ya tocara', async () => {
    const { app, ads, session, leave, shown } = open(
      new Map([['polygo.adPacing.v1', '{"lesson":2}']]),
    );
    await app.adsController.setEligibility('excluded');
    app.setAdsGraceProgress(1, 0);
    app.setAdsGraceProgress(2, 0);
    app.prepareInterstitial();
    await session('lesson', 'a');
    await leave();
    expect(ads).toHaveLength(0);
    expect(shown()).toEqual(['blocked']);
  });

  it('una carga fallida se mide con su código y el reintento llega a tiempo', async () => {
    jest.useFakeTimers();
    const { app, ads, track, session, leave, shown } = open(new Map());
    app.setAdsGraceProgress(9, 0);
    await app.adsController.setEligibility('eligible');
    await session('review', 'r1');
    ads[0]!.emit('error', {
      code: 'googleMobileAds/internal-error',
      message: '[googleMobileAds/internal-error] Unable to obtain a JavascriptEngine.',
    });
    expect(track).toHaveBeenCalledWith('ad_load_failed', {
      placement: 'interstitial',
      code: 'googleMobileAds/internal-error',
      message: 'Unable to obtain a JavascriptEngine.',
      attempt: 1,
      load_ms: expect.any(Number),
    });
    await session('review', 'r2');
    await leave(); // sin anuncio: sigue de largo y queda pendiente
    expect(shown()).toEqual(['not_ready']);
    jest.advanceTimersByTime(5_000);
    expect(ads[0]!.loads).toBe(2);
    ads[0]!.finish();
    await leave();
    expect(shown()).toEqual(['not_ready', 'closed']);
  });
});
