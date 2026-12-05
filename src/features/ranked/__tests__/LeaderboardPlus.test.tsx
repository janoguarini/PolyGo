import { render, screen } from '@testing-library/react-native';

import { __setInterfaceLanguageForTests } from '@/i18n';
import { requireSupabase } from '@/lib/supabase';

import { fetchLeaderboard, type LeaderboardEntry } from '../api';
import { LeaderboardRow } from '../Leaderboard';

jest.mock('expo-router', () => ({ router: { push: jest.fn(), navigate: jest.fn() } }));
jest.mock('@/lib/supabase', () => ({ requireSupabase: jest.fn() }));

const entry = (over: Partial<LeaderboardEntry> = {}): LeaderboardEntry => ({
  userId: 'u1',
  username: 'fede',
  avatarId: 'fox',
  avatarPath: null,
  frameId: null,
  region: null,
  languageCode: 'en',
  rating: 900,
  gamesPlayed: 10,
  wins: 6,
  position: 7,
  ...over,
});

beforeEach(() => __setInterfaceLanguageForTests('es'));

describe('diamante de Plus en la tabla de posiciones', () => {
  it('con Plus: el diamante junto al nombre', async () => {
    await render(<LeaderboardRow entry={entry({ plus: true })} isMe={false} />);
    expect(screen.getByLabelText('Miembro de PolyGo Plus')).toBeTruthy();
    // Sólo el diamante: el texto «PLUS» le quitaría lugar al nombre.
    expect(screen.queryByText('PLUS')).toBeNull();
  });

  it('sin Plus: nada', async () => {
    await render(<LeaderboardRow entry={entry()} isMe={false} />);
    expect(screen.queryByLabelText('Miembro de PolyGo Plus')).toBeNull();
  });

  it('marca a los que get_plus_members devuelve; si falla, la lista sale igual sin diamantes', async () => {
    const rows = ['a', 'b'].map((id, i) => ({
      user_id: id,
      username: id,
      avatar_id: 'fox',
      avatar_path: null,
      region: null,
      language_code: 'en',
      rating: 900 - i,
      games_played: 3,
      wins: 2,
      position: i + 1,
    }));
    const rpc = jest.fn((fn: string): Promise<{ data: unknown; error: unknown }> =>
      Promise.resolve(
        fn === 'get_leaderboard'
          ? { data: rows, error: null }
          : fn === 'get_plus_members'
            ? { data: ['b'], error: null }
            : { data: [], error: null },
      ),
    );
    (requireSupabase as jest.Mock).mockReturnValue({ rpc });
    expect((await fetchLeaderboard(null)).map((e) => e.plus)).toEqual([false, true]);

    rpc.mockImplementation((fn: string) =>
      Promise.resolve(
        fn === 'get_leaderboard'
          ? { data: rows, error: null }
          : fn === 'get_plus_members'
            ? { data: null, error: { code: 'PGRST202' } }
            : { data: [], error: null },
      ),
    );
    const fallback = await fetchLeaderboard(null);
    expect(fallback).toHaveLength(2);
    expect(fallback.every((e) => e.plus === false)).toBe(true);
  });
});
