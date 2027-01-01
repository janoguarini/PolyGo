import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, renderHook, screen, waitFor } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { lessonXp } from '@/features/learning/path';

import type { XpState } from '../api';
import { useLessonRepeatsToday, useRankedGrantsToday } from '../grantsToday';
import { XpRewardCard } from '../XpRewardCard';

const mockCount = jest.fn();
const mockFilters = jest.fn();
let mockXp: XpState | null | undefined;
jest.mock('@/lib/supabase', () => ({
  requireSupabase: () => ({
    from: () => {
      const q: Record<string, unknown> = { select: () => q };
      q.eq = (k: string, v: string) => (mockFilters(k, v), q);
      q.in = (k: string, v: string[]) => (mockFilters(k, v), q);
      q.then = (done: (v: unknown) => void) => done({ count: mockCount(), error: null });
      return q;
    },
  }),
}));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } } }),
}));
jest.mock('../api', () => ({ useXp: () => ({ data: mockXp }) }));
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn() }));

const state = (total: number): XpState => ({
  total,
  level: 1,
  into: total,
  need: 50,
  remaining: 50 - total,
  level_before: 1,
  initial: false,
  granted: [],
  granted_total: 0,
});
let qc: QueryClient;
const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={qc}>{children}</QueryClientProvider>
);
beforeEach(() => {
  mockCount.mockReset();
  mockFilters.mockReset();
  qc = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: Infinity } } });
});
afterEach(() => qc.clear());

it('20 la primera vez; al repetir, 5 hasta la décima del día', () => {
  expect([0, 9, 10, 15].map((n) => lessonXp(true, n))).toEqual([5, 5, 0, 0]);
  expect(lessonXp(false, 15)).toBe(20);
});

it('cuenta las de hoy y vuelve a leer cuando cambia la XP', async () => {
  mockXp = state(10);
  mockCount.mockReturnValue(9);
  const { result, rerender } = await renderHook(() => useLessonRepeatsToday(), { wrapper });
  await waitFor(() => expect(result.current).toBe(9));
  expect(mockFilters).toHaveBeenCalledWith('source', ['lesson_repeat']);
  mockXp = state(15);
  mockCount.mockReturnValue(10);
  await rerender({});
  await waitFor(() => expect(result.current).toBe(10));
});

it('las ranked: ganadas y perdidas juntas, por día UTC; mientras no se sabe, undefined', async () => {
  mockXp = state(10);
  mockCount.mockReturnValue(10);
  const { result } = await renderHook(() => useRankedGrantsToday(), { wrapper });
  await waitFor(() => expect(result.current).toBe(10));
  expect(mockFilters).toHaveBeenCalledWith('source', ['ranked_win', 'ranked_loss']);
  expect(mockFilters).toHaveBeenCalledWith('day', new Date().toISOString().slice(0, 10));
  mockXp = null;
  const none = await renderHook(() => useRankedGrantsToday(), { wrapper });
  expect(none.result.current).toBeUndefined();
});

it('sin XP en la base no pregunta nada', async () => {
  mockXp = null;
  const { result } = await renderHook(() => useLessonRepeatsToday(), { wrapper });
  expect(result.current).toBe(0);
  expect(mockCount).not.toHaveBeenCalled();
});

describe('los resultados', () => {
  it('pasado el tope lo dicen enseguida, sin «Sumando» ni «+0 XP»', async () => {
    mockXp = state(10);
    await render(<XpRewardCard before={mockXp} saved={false} predictedGain={0} />);
    expect(screen.getByText(/Hoy ya sumaste toda la XP por repetir/)).toBeTruthy();
    expect(screen.queryByText(/^\+/)).toBeNull();
  });

  it('Ranked: al perder, la ganancia se ve sin esperar al servidor', async () => {
    mockXp = state(10);
    await render(<XpRewardCard before={mockXp} saved compact predictedGain={10} />);
    expect(screen.queryByText('Sumando experiencia…')).toBeNull();
    expect(screen.getByText('20 / 50 XP')).toBeTruthy();
  });

  it('si el servidor igual sumó, se ve lo que sumó', async () => {
    const before = state(10);
    mockXp = before;
    const view = await render(<XpRewardCard before={before} saved={false} predictedGain={0} />);
    mockXp = state(15);
    await view.rerender(<XpRewardCard before={before} saved predictedGain={0} />);
    expect(screen.queryByText(/Hoy ya sumaste/)).toBeNull();
    expect(screen.getByText(/^\+\d+ XP$/)).toBeTruthy();
  });
});
