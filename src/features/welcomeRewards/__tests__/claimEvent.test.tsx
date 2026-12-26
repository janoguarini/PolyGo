import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook } from '@testing-library/react-native';

import { useClaimWelcomeReward } from '../api';

const mockTrack = jest.fn();
jest.mock('@/lib/analytics', () => ({ track: (...a: unknown[]) => mockTrack(...a) }));
jest.mock('@/features/auth/AuthProvider', () => ({ useAuth: () => ({ session: null }) }));
jest.mock('@/features/learning/api', () => ({ userTimeZone: () => 'UTC' }));
jest.mock('@/lib/pendingRpc', () => ({
  callPendingRpc: async () => ({ day: 2, polys: 30, item: null, balance: 1, completed: false }),
  isMissingRpc: () => false,
}));

it('al cobrar manda welcome_reward_claimed con el día', async () => {
  const client = new QueryClient({ defaultOptions: { mutations: { gcTime: Infinity } } });
  const { result } = await renderHook(() => useClaimWelcomeReward(), {
    wrapper: ({ children }: { children: React.ReactNode }) => (
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    ),
  });
  await act(async () => void (await result.current.mutateAsync()));
  expect(mockTrack.mock.calls).toEqual([
    ['welcome_reward_claimed', { day: 2, polys: 30, item: null }],
  ]);
});
