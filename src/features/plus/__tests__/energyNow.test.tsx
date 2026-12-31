import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { usePaySkipAttempt } from '@/features/skip-level/hooks';

import { chargePracticeEnergy, useEnergy } from '../api';
import { __resetUnconfirmed } from '../unconfirmed';

/** Práctica libre y salto de nivel: la energía baja al cobrarlas, no cuando vuelve la lectura. */

let mockEnergy = 1;
let mockCharge: () => Promise<{ error: unknown }>;
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } } }),
}));
jest.mock('@/lib/supabase', () => ({
  requireSupabase: () => ({
    rpc: async (fn: string) =>
      fn === 'consume_practice_energy'
        ? mockCharge()
        : {
            data: {
              plus: false,
              plus_expires_at: null,
              energy: mockEnergy,
              max: 5,
              regen_seconds: 10_800,
              lesson_cost: 1,
              next_unit_at: new Date(Date.now() + 3_600_000).toISOString(),
              full_at: null,
              server_now: new Date().toISOString(),
            },
            error: null,
          },
  }),
}));

const setup = async () => {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={qc}>{children}</QueryClientProvider>
  );
  const hook = await renderHook(() => ({ energy: useEnergy(), pay: usePaySkipAttempt() }), {
    wrapper,
  });
  await flush();
  return { qc, hook };
};
const flush = () => act(() => new Promise<void>((r) => setTimeout(r, 20)));

beforeEach(() => {
  __resetUnconfirmed();
  mockEnergy = 1;
});

it('Práctica libre: 0 al terminar, con el cobro todavía en camino, y 0 cuando vuelve la lectura', async () => {
  let done!: () => void;
  mockCharge = () => new Promise((r) => (done = () => r({ error: null })));
  const { qc, hook } = await setup();
  expect(hook.result.current.energy.view?.canStartLesson).toBe(true);
  let charge!: Promise<void>;
  await act(async () => {
    charge = chargePracticeEnergy(qc, 'u1', 's1');
  });
  expect(hook.result.current.energy.view).toMatchObject({ energy: 0, canStartLesson: false });
  mockEnergy = 0;
  await act(async () => {
    done();
    await charge;
  });
  await flush();
  expect(hook.result.current.energy.view).toMatchObject({ energy: 0 });
  expect(hook.result.current.energy.view?.reserved).toBeUndefined();
});

it('Práctica libre que no se pudo cobrar: la energía vuelve', async () => {
  mockCharge = async () => ({ error: { message: 'Network request failed' } });
  const { qc, hook } = await setup();
  await act(async () => void (await chargePracticeEnergy(qc, 'u1', 's1').catch(() => {})));
  await flush();
  expect(hook.result.current.energy.view?.energy).toBe(1);
});

it('salto de nivel: el cobro descuenta en el momento', async () => {
  mockCharge = () => new Promise(() => {});
  const { hook } = await setup();
  await act(async () => hook.result.current.pay.mutate('intento'));
  expect(hook.result.current.energy.view?.energy).toBe(0);
  expect(hook.result.current.pay.isPending).toBe(true);
});
