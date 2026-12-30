import PostHog from 'posthog-react-native';

import { __resetAnalyticsClient, identifyUser, resetAnalytics } from '@/lib/analytics';

import { EXPERIMENTS, type ExperimentFlag } from '../config';
import { enterExperiment, resetExperiments } from '../enter';
import { __resetForced, loadForced, setForced } from '../force';

import { fakePostHog } from './fixtures/fakePostHog';

const mockStore = new Map<string, string>();
jest.mock('@/lib/secureStorage', () => ({
  deviceStorage: {
    getItem: async (k: string) => mockStore.get(k) ?? null,
    setItem: async (k: string, v: string) => void mockStore.set(k, v),
    removeItem: async (k: string) => void mockStore.delete(k),
  },
}));

const flush = () => new Promise((r) => setTimeout(r, 5));
const ALL = Object.values(EXPERIMENTS);
const OUT = { variant: null, forced: false };

async function signedIn(flags: Record<string, string>, userId = 'u1') {
  const ph = fakePostHog(flags);
  __resetAnalyticsClient(ph.client);
  identifyUser(userId);
  await flush();
  return ph;
}

beforeEach(() => {
  mockStore.clear();
  __resetForced();
  delete process.env.EXPO_PUBLIC_EXPERIMENTS_FORCE;
});
afterEach(() => __resetAnalyticsClient(undefined));

it('los nombres son los de PostHog', () => {
  expect(ALL).toEqual([
    'avisos-en-racha',
    'plus-sin-energia',
    'premio-manana',
    'avisos-nuevos',
    'permiso-al-registro',
    'ultimo-momento',
  ]);
});

describe.each(ALL)('%s', (flag: ExperimentFlag) => {
  it.each(['control', 'test'] as const)(
    '%s: avisa a PostHog una sola vez, con el nombre exacto, y recuerda el grupo',
    async (variant) => {
      const ph = await signedIn({ [flag]: variant });
      expect(await enterExperiment(flag, 'u1')).toEqual({ variant, forced: false });
      expect(await enterExperiment(flag, 'u1')).toEqual({ variant, forced: false });
      expect(ph.exposures()).toEqual([[flag, variant]]);

      // La app se cierra y se vuelve a abrir (SDK nuevo): no se avisa otra vez.
      const again = await signedIn({ [flag]: variant });
      expect((await enterExperiment(flag, 'u1')).variant).toBe(variant);
      expect(again.exposures()).toEqual([]);
    },
  );

  it('sin el flag: como hoy y sin contar a la persona', async () => {
    const ph = await signedIn({});
    expect(await enterExperiment(flag, 'u1')).toEqual(OUT);
    expect(ph.exposures()).toEqual([]);
    expect(mockStore.size).toBe(0);
  });

  it('apagado manda, aunque el teléfono tenga guardado el grupo', async () => {
    await signedIn({ [flag]: 'test' });
    expect((await enterExperiment(flag, 'u1')).variant).toBe('test');
    const off = await signedIn({});
    expect(await enterExperiment(flag, 'u1')).toEqual(OUT);
    expect(off.exposures()).toEqual([]);
    // Si se vuelve a prender, sigue en su grupo.
    await signedIn({ [flag]: 'test' });
    expect((await enterExperiment(flag, 'u1')).variant).toBe('test');
  });
});

it('una misma persona puede estar en las tres', async () => {
  const ph = await signedIn(Object.fromEntries(ALL.map((f) => [f, 'test'])));
  for (const flag of ALL) expect((await enterExperiment(flag, 'u1')).variant).toBe('test');
  expect(ph.exposures()).toEqual(ALL.map((f) => [f, 'test']));
});

it('el flag de antes de registrarse no sirve: espera el de la cuenta', async () => {
  const flag = EXPERIMENTS.streakPush;
  const ph = fakePostHog({ [flag]: 'control' });
  __resetAnalyticsClient(ph.client);
  identifyUser('u1');
  // Todavía no llegaron los de la cuenta.
  expect(await enterExperiment(flag, 'u1')).toEqual(OUT);
  ph.state.flags = { [flag]: 'test' };
  await flush();
  expect((await enterExperiment(flag, 'u1')).variant).toBe('test');
  expect(ph.exposures()).toEqual([[flag, 'test']]);
});

it('otra cuenta en el mismo teléfono tiene su propio grupo', async () => {
  const flag = EXPERIMENTS.nextReward;
  const ph = await signedIn({ [flag]: 'test' });
  await enterExperiment(flag, 'u1');
  resetAnalytics();
  ph.state.flags = { [flag]: 'control' };
  identifyUser('u2');
  await flush();
  expect((await enterExperiment(flag, 'u2')).variant).toBe('control');
  expect((await enterExperiment(flag, 'u1')).variant).toBe('test');
});

it('con la analítica apagada en Ajustes: como hoy', async () => {
  const flag = EXPERIMENTS.noEnergyPlus;
  const ph = await signedIn({ [flag]: 'test' });
  ph.state.optedOut = true;
  expect(await enterExperiment(flag, 'u1')).toEqual(OUT);
  expect(ph.exposures()).toEqual([]);
});

it('si la pantalla ya no espera, no cuenta a la persona', async () => {
  const flag = EXPERIMENTS.noEnergyPlus;
  const ph = await signedIn({ [flag]: 'test' });
  expect(await enterExperiment(flag, 'u1', () => true)).toEqual(OUT);
  expect(ph.exposures()).toEqual([]);
});

describe('forzar', () => {
  it.each(ALL)('%s: A y B sin avisar a PostHog, y se reinicia', async (flag) => {
    process.env.EXPO_PUBLIC_EXPERIMENTS_FORCE = '1';
    const ph = await signedIn({ [flag]: 'control' });
    for (const variant of ['test', 'control'] as const) {
      await setForced(flag, variant);
      expect(await enterExperiment(flag, 'u1')).toEqual({ variant, forced: true });
    }
    expect(ph.exposures()).toEqual([]);
    // Sobrevive a cerrar la app.
    __resetForced();
    expect(await loadForced()).toEqual({ [flag]: 'control' });
    await resetExperiments('u1');
    expect(mockStore.size).toBe(0);
    expect(await enterExperiment(flag, 'u1')).toEqual({ variant: 'control', forced: false });
  });

  it('sin la variable (producción) no hace nada, aunque haya algo guardado', async () => {
    mockStore.set('polygo.exp-force', JSON.stringify({ [EXPERIMENTS.streakPush]: 'test' }));
    await signedIn({});
    await setForced(EXPERIMENTS.noEnergyPlus, 'test');
    expect(await loadForced()).toEqual({});
    expect(await enterExperiment(EXPERIMENTS.streakPush, 'u1')).toEqual(OUT);
    expect(await enterExperiment(EXPERIMENTS.noEnergyPlus, 'u1')).toEqual(OUT);
  });
});

/** Con el SDK de verdad (sólo se simula la red): el aviso sale hacia PostHog tal como lo cuenta. */
describe('SDK real de PostHog', () => {
  const realFetch = global.fetch;
  afterEach(() => {
    global.fetch = realFetch;
  });

  it.each(['control', 'test'] as const)('%s: un solo $feature_flag_called', async (variant) => {
    const flag = EXPERIMENTS.streakPush;
    const detail = { key: flag, enabled: true, variant, reason: undefined, metadata: undefined };
    global.fetch = jest.fn(async () => {
      const body = { flags: { [flag]: detail }, errorsWhileComputingFlags: false, status: 'ok' };
      return {
        status: 200,
        ok: true,
        headers: { get: () => null },
        text: async () => JSON.stringify(body),
        json: async () => body,
      };
    }) as unknown as typeof fetch;
    const memory = new Map<string, string>();
    const client = new PostHog('phc_test', {
      host: 'https://example.test',
      customStorage: {
        getItem: (k: string) => memory.get(k) ?? null,
        setItem: (k: string, v: string) => void memory.set(k, v),
      },
      captureAppLifecycleEvents: false,
      enableSessionReplay: false,
      flushAt: 1000,
      flushInterval: 0,
    });
    const calls: Record<string, unknown>[] = [];
    client.on('capture', (e: { event: string; properties: Record<string, unknown> }) => {
      if (e.event === '$feature_flag_called') calls.push(e.properties);
    });
    __resetAnalyticsClient(client);
    identifyUser('u1');
    for (let i = 0; i < 20; i++) await flush();

    expect((await enterExperiment(flag, 'u1')).variant).toBe(variant);
    expect((await enterExperiment(flag, 'u1')).variant).toBe(variant);
    expect(calls).toHaveLength(1);
    expect(calls[0]).toMatchObject({ $feature_flag: flag, $feature_flag_response: variant });
    await client.optOut();
  });
});
