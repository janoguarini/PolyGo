import { act, renderHook } from '@testing-library/react-native';
import { AppState } from 'react-native';

import { __resetAnalyticsClient, identifyUser } from '@/lib/analytics';

import { EXPERIMENTS } from '../config';
import { __resetForced } from '../force';
import { useBackgroundExperiment, useExperiment } from '../useExperiment';

import { fakePostHog } from './fixtures/fakePostHog';

const mockStore = new Map<string, string>();
jest.mock('@/lib/secureStorage', () => ({
  deviceStorage: {
    getItem: async (k: string) => mockStore.get(k) ?? null,
    setItem: async (k: string, v: string) => void mockStore.set(k, v),
    removeItem: async (k: string) => void mockStore.delete(k),
  },
}));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } } }),
}));

let onState: (s: string) => void = () => {};
const pass = (ms = 20) => act(async () => void (await new Promise((r) => setTimeout(r, ms))));
/** PostHog arranca vacío y contesta recién cuando se llama a `arrive`. */
function slowPostHog() {
  const ph = fakePostHog({});
  const waiting: ((flags: Record<string, string> | undefined) => void)[] = [];
  Object.assign(ph.client, {
    reloadFeatureFlagsAsync: () => new Promise((resolve) => waiting.push(resolve)),
  });
  __resetAnalyticsClient(ph.client);
  identifyUser('u1');
  return {
    ...ph,
    asked: () => waiting.length,
    arrive: async (flags: Record<string, string> | undefined) => {
      if (flags) ph.state.flags = flags;
      waiting.at(-1)!(flags);
      await pass();
    },
  };
}

beforeEach(() => {
  mockStore.clear();
  __resetForced();
  delete process.env.EXPO_PUBLIC_EXPERIMENTS_FORCE;
  jest.spyOn(AppState, 'addEventListener').mockImplementation((_e, l) => {
    onState = l as typeof onState;
    return { remove: () => {} } as never;
  });
});
afterEach(() => __resetAnalyticsClient(undefined));

describe.each([EXPERIMENTS.newPushes, EXPERIMENTS.lastMoment])('%s', (flag) => {
  it('los flags llegan después de arrancar: entra en esa misma sesión y se cuenta una vez', async () => {
    const ph = slowPostHog();
    const hook = await renderHook(() => useBackgroundExperiment(flag, true));
    await pass();
    expect(hook.result.current).toBeNull();
    await ph.arrive({ [flag]: 'test' });
    expect(hook.result.current).toBe('test');
    expect(ph.exposures()).toEqual([[flag, 'test']]);
  });

  it('la carga falló: se vuelve a pedir al volver a la app', async () => {
    const ph = slowPostHog();
    const hook = await renderHook(() => useBackgroundExperiment(flag, true));
    await ph.arrive(undefined);
    expect(hook.result.current).toBeNull();
    onState('active');
    expect(ph.asked()).toBe(2);
    await ph.arrive({ [flag]: 'control' });
    expect(hook.result.current).toBe('control');
  });

  it('con la prueba apagada, o si no le toca, sigue afuera y no se cuenta', async () => {
    const off = slowPostHog();
    const hook = await renderHook(() => useBackgroundExperiment(flag, true));
    await off.arrive({});
    expect(hook.result.current).toBeNull();
    expect(off.exposures()).toEqual([]);
    await hook.unmount();
    const ph = slowPostHog();
    const other = await renderHook(() => useBackgroundExperiment(flag, false));
    await ph.arrive({ [flag]: 'test' });
    expect(other.result.current).toBeNull();
    expect(ph.exposures()).toEqual([]);
  });
});

it('las pruebas con pantalla siguen como siempre: no cambian a mitad de camino', async () => {
  const ph = slowPostHog();
  const hook = await renderHook(() => useExperiment(EXPERIMENTS.noEnergyPlus, true));
  await pass();
  await ph.arrive({ [EXPERIMENTS.noEnergyPlus]: 'test' });
  expect(hook.result.current.variant).toBeNull();
  expect(ph.exposures()).toEqual([]);
});
