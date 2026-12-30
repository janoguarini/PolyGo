import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { localDateString } from '@/features/learning/api';
import { hydrateFromDisk, persistToDisk, type DiskStore } from '@/lib/queryDiskCache';

import { coachPlanKeys, useCoachEnabled, useCoachHome, useCoachOn } from '../api';
import { simulatedHome } from '../simulate';

/** Lo guardado del Coach: el de hoy aparece al instante; el de otro día sólo dice que está encendido. */

const mockInvoke = jest.fn();
jest.mock('@/lib/supabase', () => ({
  requireSupabase: () => ({ functions: { invoke: mockInvoke } }),
}));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'yo' } } }),
}));

const home = (day: number) => simulatedHome({ day, doneToday: false, free: 0, plus: true });
const today = localDateString();
const yesterday = localDateString(new Date(Date.now() - 86_400_000));

let answer: (data: unknown) => void;
let fail: () => void;
let qc: QueryClient;
beforeEach(() => {
  mockInvoke.mockReset().mockImplementation(
    () =>
      new Promise((done) => {
        answer = (data) => done({ data, error: null });
        fail = () => done({ data: null, error: Object.assign(new Error('x'), { context: {} }) });
      }),
  );
  qc = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity, retryDelay: 0 } } });
});
afterEach(() => qc.clear());

function memoryStore() {
  const files = new Map<string, string>();
  const store: DiskStore = {
    read: (name) => files.get(name) ?? null,
    write: async (name, content) => void files.set(name, content),
    remove: (name) => void files.delete(name),
    list: () => [...files.keys()],
  };
  return store;
}

/** Lo que quedó en el disco al cerrar la app, y la app recién abierta. */
function reopen(fetched_on: string, day: number) {
  const store = memoryStore();
  const before = new QueryClient();
  const stop = persistToDisk(before, 'yo', store);
  before.setQueryData(coachPlanKeys.home('yo'), { ...home(day), fetched_on });
  stop();
  before.clear();
  expect(hydrateFromDisk(qc, 'yo', store)).toBe(1);
  return renderHook(
    () => ({ home: useCoachHome(), on: useCoachOn(), enabled: useCoachEnabled() }),
    {
      wrapper: ({ children }: { children: ReactNode }) => (
        <QueryClientProvider client={qc}>{children}</QueryClientProvider>
      ),
    },
  );
}

it('lo guardado de hoy se ve al instante, sin esperar a la red', async () => {
  const { result } = await reopen(today, 3);
  expect(result.current.home.isLoading).toBe(false);
  expect(result.current.on?.today.day).toBe(3);
});

it('lo de ayer sólo dice que está encendido: carga hasta que llega lo de hoy', async () => {
  const { result } = await reopen(yesterday, 3);
  expect(result.current.enabled).toBe(true);
  expect(result.current.home.isLoading).toBe(true);
  // Nadie puede empezar el día de ayer.
  expect(result.current.home.data).toBeUndefined();
  expect(result.current.on).toBeNull();
  await waitFor(() => expect(mockInvoke).toHaveBeenCalledTimes(1));
  await act(async () => answer(home(4)));
  await waitFor(() => expect(result.current.on?.today.day).toBe(4));
  expect(result.current.home.isLoading).toBe(false);
});

it('lo de ayer sin conexión: deja de esperar y tampoco muestra ese día', async () => {
  const { result } = await reopen(yesterday, 3);
  await waitFor(() => expect(mockInvoke).toHaveBeenCalledTimes(1));
  await act(async () => fail());
  await waitFor(() => expect(mockInvoke).toHaveBeenCalledTimes(2));
  await act(async () => fail());
  await waitFor(() => expect(result.current.home.isLoading).toBe(false));
  expect(result.current.home.data).toBeUndefined();
  expect(result.current.enabled).toBe(true);
  expect(mockInvoke).toHaveBeenCalledTimes(2);
});
