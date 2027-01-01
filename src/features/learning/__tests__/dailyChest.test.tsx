import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { polysKeys } from '@/features/polys/api';

import { useDailyChest, useOpenDailyChest } from '../dailyChest';
import type { DailyLoop } from '../dailyLoop';

const mockRpc = jest.fn();
jest.mock('@/lib/supabase', () => ({
  requireSupabase: () => ({ rpc: (...a: unknown[]) => mockRpc(...a) }),
}));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } } }),
}));

const loop = (saved: boolean): DailyLoop => ({
  course: 'en-from-es',
  day: '2027-01-01',
  lessons: [],
  done: new Set(),
  saved,
});
let qc: QueryClient;
const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={qc}>{children}</QueryClientProvider>
);
const hook = (saved: boolean) =>
  renderHook(() => ({ chest: useDailyChest(loop(saved)), open: useOpenDailyChest(loop(saved)) }), {
    wrapper,
  });

beforeEach(() => {
  mockRpc.mockReset();
  qc = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: Infinity } } });
});
afterEach(() => qc.clear());

it('si la base todavía no lo tiene, no hay cofre', async () => {
  mockRpc.mockResolvedValue({ data: null, error: { code: 'PGRST202', message: 'no existe' } });
  const { result } = await hook(true);
  await waitFor(() => expect(mockRpc).toHaveBeenCalled());
  expect(result.current.chest).toBeNull();
});

it('cerrado hasta que las 5 estén guardadas', async () => {
  mockRpc.mockResolvedValue({ data: { polys: 20, opened: false }, error: null });
  const { result } = await hook(false);
  await waitFor(() => expect(result.current.chest).toEqual({ polys: 20, state: 'closed' }));
});

it('al abrirlo suma el saldo del servidor y queda abierto', async () => {
  qc.setQueryData(polysKeys.wallet('u1'), { balance: 100, granted: [] });
  mockRpc.mockImplementation(async (fn: string) => ({
    data:
      fn === 'open_daily_loop_chest'
        ? { polys: 20, balance: 120, duplicate: false }
        : { polys: 20, opened: false },
    error: null,
  }));
  const { result } = await hook(true);
  await waitFor(() => expect(result.current.chest?.state).toBe('ready'));
  await act(async () => void (await result.current.open.mutateAsync(0)));
  await waitFor(() => expect(result.current.chest?.state).toBe('opened'));
  expect(qc.getQueryData(polysKeys.wallet('u1'))).toMatchObject({ balance: 120 });
});
