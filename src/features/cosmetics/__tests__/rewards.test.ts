import { syncCosmeticRewards } from '../rewards';

const mockRpc = jest.fn();
jest.mock('@/lib/supabase', () => ({
  requireSupabase: () => ({ rpc: (...args: unknown[]) => mockRpc(...args) }),
}));
jest.mock('@/features/auth/AuthProvider', () => ({ useAuth: () => ({ session: null }) }));

const missing = { data: null, error: { code: 'PGRST202', message: 'no function' } };
beforeEach(() => mockRpc.mockReset());

it('pide los avatares de idioma por rango', async () => {
  mockRpc.mockResolvedValue({
    data: {
      granted: ['skin-french'],
      progress: { best_streak: 3, course_ratings: { 'skin-french': 2100 } },
    },
    error: null,
  });
  expect(await syncCosmeticRewards()).toEqual({
    granted: ['skin-french'],
    progress: { bestStreak: 3, courseRatings: { 'skin-french': 2100 } },
  });
  expect(mockRpc.mock.calls).toEqual([['sync_cosmetic_rewards', { p_course_by_rank: true }]]);
});

it('base sin la migración: usa la de siempre (los marcos de racha se siguen entregando)', async () => {
  mockRpc.mockResolvedValueOnce(missing).mockResolvedValueOnce({
    data: { granted: ['frame_streak_30'], progress: { best_streak: 30, course_units: {} } },
    error: null,
  });
  expect(await syncCosmeticRewards()).toEqual({
    granted: ['frame_streak_30'],
    progress: { bestStreak: 30, courseRatings: undefined },
  });
  mockRpc.mockResolvedValue(missing);
  expect(await syncCosmeticRewards()).toBeNull();
});
