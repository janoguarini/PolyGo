import { act, renderHook } from '@testing-library/react-native';
import { router, useSegments } from 'expo-router';

import { claimPrompt, releasePrompt, releaseReview } from '@/lib/promptGate';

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

it('espera con el Coach nuevo a la vista, con otro aviso o con la reseña recién pedida; nunca se pierde', async () => {
  at('practice');
  const { rerender } = await renderHook(() => useWelcomeAutoOpen(true, true));
  await settle();
  expect(router.push).not.toHaveBeenCalled();
  const goTo = async (tab: string) => {
    at(tab);
    await rerender(undefined);
    await settle();
  };
  claimPrompt('push-offer');
  await goTo('ranked');
  releasePrompt('push-offer');
  releaseReview(true);
  await goTo('friends');
  expect(router.push).not.toHaveBeenCalled();
  await act(async () => jest.advanceTimersByTime(60_000));
  await goTo('ranked');
  expect(router.push).toHaveBeenCalledWith('/welcome-rewards');
  // Una vez por sesión, y no les guarda el lugar a los demás avisos.
  await goTo('friends');
  expect(router.push).toHaveBeenCalledTimes(1);
  expect(claimPrompt('streak-widget')).toBe(true);
});

it('con el Coach apagado, en esa pestaña se abre como siempre; en una lección, nunca', () => {
  expect(canOpenOver('(tabs)', 'practice', false)).toBe(true);
  expect(canOpenOver('(tabs)', 'practice', true)).toBe(false);
  expect(canOpenOver('lesson', undefined, false)).toBe(false);
});
