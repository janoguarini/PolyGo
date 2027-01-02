import type { MatchHistoryEntry } from '../api';
import { withRivalFrames } from '../playerFrames';

const mockRpc = jest.fn();
const mockRatings = jest.fn();
jest.mock('@/lib/supabase', () => ({
  requireSupabase: () => ({
    rpc: mockRpc,
    from: () => ({
      select: () => ({
        in: (_column: string, ids: string[]) => ({ gt: () => mockRatings(ids) }),
      }),
    }),
  }),
}));

const match = (id: string | null, username = 'rival'): MatchHistoryEntry => ({
  battleId: `b-${username}`,
  endedAt: '2027-01-01T12:00:00Z',
  isRanked: true,
  result: 'win',
  forfeited: false,
  score: 1,
  correctAnswers: 1,
  totalAnswers: 1,
  ratingDelta: 1,
  ratingAfter: 1,
  opponent: { id, username, avatarId: 'skin-king', isBot: id === null },
  opponentScore: 0,
});

beforeEach(() => {
  mockRpc.mockReset();
  mockRatings.mockReset().mockResolvedValue({ data: [], error: null });
});

it('cada rival real con su marco; el de rango, con su mejor ELO', async () => {
  mockRpc.mockResolvedValue({
    data: [
      { id: 'a', frame_id: 'frame_rank' },
      { id: 'b', frame_id: 'frame_plus' },
    ],
    error: null,
  });
  mockRatings.mockResolvedValue({
    data: [
      { user_id: 'a', rating: 900 },
      { user_id: 'a', rating: 420 },
    ],
    error: null,
  });
  const out = await withRivalFrames([match('a'), match('b'), match('c'), match(null, 'Fede')]);
  expect(out.map((m) => [m.opponent?.frameId, m.opponent?.rating])).toEqual([
    ['frame_rank', 900],
    ['frame_plus', null],
    [null, null],
    [undefined, undefined],
  ]);
  expect(mockRpc).toHaveBeenCalledWith('get_profile_frames', { p_ids: ['a', 'b', 'c'] });
  expect(mockRatings).toHaveBeenCalledWith(['a']);
});

it('sólo rivales de práctica: no pide nada', async () => {
  const list = [match(null, 'Fede')];
  expect(await withRivalFrames(list)).toBe(list);
  expect(mockRpc).not.toHaveBeenCalled();
});

it('si los marcos fallan, el historial queda igual', async () => {
  mockRpc.mockResolvedValue({ data: null, error: new Error('sin red') });
  const list = [match('a')];
  expect(await withRivalFrames(list)).toBe(list);
});
