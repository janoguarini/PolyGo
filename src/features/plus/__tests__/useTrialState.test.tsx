import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { useTrialState } from '../useTrial';

let mockPlus: boolean | undefined;
const mockStore = jest.fn();
jest.mock('../api', () => ({ usePlus: () => mockPlus }));
jest.mock('../purchases', () => ({ getActiveTrial: () => mockStore(), plusOfferQuery: jest.fn() }));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } } }),
}));
jest.mock('@/lib/secureStorage', () => ({ deviceStorage: {} }));
jest.mock('expo-router', () => ({ router: {}, useSegments: () => [] }));

const trial = { endsAt: '2027-05-15T12:00:00Z', willRenew: true, productId: 'y' };
async function state() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const hook = await renderHook(() => useTrialState(), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    ),
  });
  await act(async () => void (await new Promise((r) => setTimeout(r, 20))));
  return hook;
}
beforeEach(() => mockStore.mockReset());

it('arranque sin red (el servidor no dijo si tiene Plus): no se sabe', async () => {
  mockPlus = undefined;
  expect((await state()).result.current).toBeUndefined();
  expect(mockStore).not.toHaveBeenCalled();
});
it('el servidor dijo que no tiene Plus: no hay prueba', async () => {
  mockPlus = false;
  expect((await state()).result.current).toBeNull();
});
it('la tienda falla: no se sabe', async () => {
  mockPlus = true;
  mockStore.mockRejectedValue(new Error('store_not_ready'));
  expect((await state()).result.current).toBeUndefined();
});
it('la tienda tarda: no se sabe hasta que contesta', async () => {
  mockPlus = true;
  let answer: (t: unknown) => void = () => {};
  mockStore.mockReturnValue(new Promise((r) => (answer = r)));
  const hook = await state();
  expect(hook.result.current).toBeUndefined();
  await act(async () => {
    answer(trial);
    await new Promise((r) => setTimeout(r, 20));
  });
  expect(hook.result.current).toEqual(trial);
});
it('la tienda contesta que no hay prueba', async () => {
  mockPlus = true;
  mockStore.mockResolvedValue(null);
  expect((await state()).result.current).toBeNull();
});
