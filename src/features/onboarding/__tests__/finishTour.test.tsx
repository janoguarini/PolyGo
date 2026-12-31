import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { profileKeys } from '@/features/profile/hooks';

import { useFinishTour, useReplayTour } from '../tour';

const mockRpc = jest.fn(async (_name: string) => ({ data: { granted: [] }, error: null }));
jest.mock('@/lib/supabase', () => ({
  supabase: null,
  requireSupabase: () => ({ rpc: (name: string) => mockRpc(name) }),
}));
jest.mock('expo-network', () => ({
  addNetworkStateListener: () => ({ remove: () => {} }),
  getNetworkStateAsync: async () => ({ isConnected: true }),
}));
jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));

/** Las Polys las da finish_tutorial: la primera vez, y nunca al rehacer el tutorial desde Configuración. */
it.each([true, false])('las Polys se piden una sola vez (jugada: %s)', async (played) => {
  mockRpc.mockClear();
  const qc = new QueryClient({ defaultOptions: { mutations: { gcTime: 0 } } });
  qc.setQueryData(profileKeys.me('u1'), { profile: { id: 'u1', tutorial_completed_at: null } });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={qc}>{children}</QueryClientProvider>
  );
  const { result } = await renderHook(
    () => ({ finish: useFinishTour('u1'), replay: useReplayTour('u1') }),
    { wrapper },
  );
  await act(async () => void (await result.current.finish.mutateAsync(played)));
  expect(mockRpc.mock.calls).toEqual([['finish_tutorial']]);
  await act(async () => result.current.replay());
  await act(async () => void (await result.current.finish.mutateAsync(true)));
  await act(async () => void (await result.current.finish.mutateAsync(false)));
  expect(mockRpc).toHaveBeenCalledTimes(1);
  qc.clear();
});
