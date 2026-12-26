import { act, renderHook } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';

import { useCompleteOnboarding } from '../hooks';

const mockComplete = jest.fn();
const mockMeta = jest.fn();
jest.mock('../api', () => ({ completeOnboarding: () => mockComplete() }));
jest.mock('@/lib/metaEvents', () => ({ metaRegistration: () => mockMeta() }));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } } }),
}));

const input = {
  username: 'Ana',
  avatarId: 'skin-classic',
  targetLanguage: 'en',
  startLevel: 'A1',
  dailyGoalMinutes: 10,
};

async function setup() {
  const client = new QueryClient({
    defaultOptions: { queries: { gcTime: Infinity }, mutations: { gcTime: Infinity } },
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
  return renderHook(() => useCompleteOnboarding(), { wrapper });
}

beforeEach(() => {
  mockComplete.mockReset();
  mockMeta.mockReset();
});

it('avisa a Meta una sola vez al crearse la cuenta, aunque la pantalla ya se haya cerrado', async () => {
  let done = (_: unknown) => {};
  mockComplete.mockReturnValue(new Promise((resolve) => (done = resolve)));
  const hook = await setup();
  await act(async () => hook.result.current.mutate(input));
  expect(mockMeta).not.toHaveBeenCalled();
  await hook.unmount();
  await act(async () => done({ id: 'u1' }));
  expect(mockMeta).toHaveBeenCalledTimes(1);
});

it('si el registro falla, no avisa', async () => {
  mockComplete.mockRejectedValue(new Error('username_taken'));
  const hook = await setup();
  await act(async () => hook.result.current.mutate(input));
  expect(mockMeta).not.toHaveBeenCalled();
});
