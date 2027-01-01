import { act, renderHook } from '@testing-library/react-native';

import { mayShowAfterWin, noteBattle, useAfterWin, winCounts } from '../afterWin';

let mockFocus: (() => void) | null = null;
jest.mock('expo-router', () => ({
  useFocusEffect: (fn: () => void) => {
    mockFocus = fn;
  },
}));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } } }),
}));
const mockTrack = jest.fn();
jest.mock('@/lib/analytics', () => ({ track: (...a: unknown[]) => mockTrack(...a) }));
const mockStore = new Map<string, string>();
jest.mock('@/lib/secureStorage', () => ({
  deviceStorage: {
    getItem: async (k: string) => mockStore.get(k) ?? null,
    setItem: async (k: string, v: string) => void mockStore.set(k, v),
  },
}));

const result = (over: object = {}, outcome = 'win') =>
  ({
    mode: 'ranked',
    status: 'completed',
    yourSlot: 1,
    players: [
      { slot: 1, outcome },
      { slot: 2, outcome: 'loss' },
    ],
    ...over,
  }) as never;

const DAY = 86_400_000;
const at = (iso: string) => jest.setSystemTime(new Date(iso));
beforeEach(() => {
  jest.useFakeTimers();
  mockStore.clear();
  mockTrack.mockClear();
});
afterEach(() => jest.useRealTimers());

it('cuenta ganar una Ranked o un amistoso; no una práctica, una derrota ni un rival que abandonó', () => {
  expect(winCounts(result())).toBe(true);
  expect(winCounts(result({ mode: 'friendly' }))).toBe(true);
  expect(winCounts(result({ mode: 'practice' }))).toBe(false);
  expect(winCounts(result({ status: 'forfeited' }))).toBe(false);
  expect(winCounts(result({}, 'loss'))).toBe(false);
});

it('una vez por día, y 7 días sin aparecer después de la X', () => {
  const now = new Date(2027, 0, 20, 12);
  expect(mayShowAfterWin({}, now)).toBe(true);
  expect(mayShowAfterWin({ day: '2027-01-20' }, now)).toBe(false);
  expect(mayShowAfterWin({ day: '2027-01-19' }, now)).toBe(true);
  expect(mayShowAfterWin({ closedAt: now.getTime() - 6 * DAY }, now)).toBe(false);
  expect(mayShowAfterWin({ closedAt: now.getTime() - 7 * DAY }, now)).toBe(true);
});

it('aparece al volver a Ranked, respeta el día y la X', async () => {
  at('2027-01-20T15:00:00Z');
  const { result: strip } = await renderHook(() => useAfterWin());
  const back = () => act(async () => mockFocus?.());
  await back();
  expect(strip.current.visible).toBe(false);

  await noteBattle('u1', result());
  await back();
  expect(strip.current.visible).toBe(true);
  expect(mockTrack).toHaveBeenCalledWith('invite_after_win', { action: 'shown' });
  await act(async () => strip.current.hide());

  // Otra victoria el mismo día: nada. Al día siguiente, sí; cerrada con la X, una semana sin aparecer.
  await noteBattle('u1', result());
  await back();
  expect(strip.current.visible).toBe(false);
  at('2027-01-21T15:00:00Z');
  await noteBattle('u1', result());
  await back();
  expect(strip.current.visible).toBe(true);
  await act(async () => strip.current.close());
  at('2027-01-27T15:00:00Z');
  await noteBattle('u1', result());
  await back();
  expect(strip.current.visible).toBe(false);
  at('2027-01-28T16:00:00Z');
  await noteBattle('u1', result());
  await back();
  expect(strip.current.visible).toBe(true);
});

it('ganar y después perder, antes de volver a Ranked: no aparece', async () => {
  at('2027-02-20T15:00:00Z');
  const { result: strip } = await renderHook(() => useAfterWin());
  await noteBattle('u1', result());
  await noteBattle('u1', result({}, 'loss'));
  await act(async () => mockFocus?.());
  expect(strip.current.visible).toBe(false);
});
