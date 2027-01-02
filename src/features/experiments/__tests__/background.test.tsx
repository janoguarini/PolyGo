import { act, renderHook } from '@testing-library/react-native';

import { __resetAnalyticsClient, identifyUser } from '@/lib/analytics';

import { EXPERIMENTS } from '../config';
import { __resetForced } from '../force';
import { useExperiment } from '../useExperiment';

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
});
afterEach(() => __resetAnalyticsClient(undefined));

it('las pruebas con pantalla siguen como siempre: no cambian a mitad de camino', async () => {
  const ph = slowPostHog();
  const hook = await renderHook(() => useExperiment(EXPERIMENTS.noEnergyPlus, true));
  await pass();
  await ph.arrive({ [EXPERIMENTS.noEnergyPlus]: 'test' });
  expect(hook.result.current.variant).toBeNull();
  expect(ph.exposures()).toEqual([]);
});
