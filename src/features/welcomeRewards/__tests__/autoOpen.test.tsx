import { act, renderHook } from '@testing-library/react-native';
import { router, useSegments } from 'expo-router';

import { canOpenOver, useWelcomeAutoOpen } from '../useWelcomeAutoOpen';

jest.mock('expo-router', () => ({ router: { push: jest.fn() }, useSegments: jest.fn() }));
jest.mock('@tanstack/react-query', () => ({ useQuery: () => ({ data: [] }) }));
jest.mock('@/features/auth/AuthProvider', () => ({ useAuth: () => ({ session: null }) }));
jest.mock('@/features/profile/api', () => ({}));
jest.mock('@/features/profile/hooks', () => ({ profileKeys: { matches: () => [] } }));
jest.mock('@/features/learning/hooks', () => ({
  useLearningSummary: () => ({ data: { active_today: true } }),
}));
jest.mock('../api', () => ({
  hasWelcomeRewardToday: () => true,
  useWelcomeRewards: () => ({ data: { date: '2026-12-29' } }),
}));

const at = (tab: string) => jest.mocked(useSegments).mockReturnValue(['(tabs)', tab] as never);
const settle = () => act(async () => jest.advanceTimersByTime(1000));
beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());

it('con el Coach nuevo a la vista espera, y se abre al pasar a otra pestaña', async () => {
  at('practice');
  const { rerender } = await renderHook(() => useWelcomeAutoOpen(true, true));
  await settle();
  expect(router.push).not.toHaveBeenCalled();
  at('ranked');
  await rerender(undefined);
  await settle();
  expect(router.push).toHaveBeenCalledWith('/welcome-rewards');
});

it('con el Coach apagado, en esa pestaña se abre como siempre; en una lección, nunca', () => {
  expect(canOpenOver('(tabs)', 'practice', false)).toBe(true);
  expect(canOpenOver('(tabs)', 'practice', true)).toBe(false);
  expect(canOpenOver('lesson', undefined, false)).toBe(false);
});
