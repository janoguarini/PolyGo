import { fireEvent, render, screen } from '@testing-library/react-native';

import PlayerScreen from '../player/[id]';

/** Perfil de otro: qué se puede hacer y qué se ve si es amigo, si no lo es y si es privado. */

const mockPush = jest.fn();
jest.mock('expo-router', () => ({
  router: { back: jest.fn(), push: (x: unknown) => mockPush(x) },
  useLocalSearchParams: () => ({ id: 'u2' }),
}));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return {
    SafeAreaView: View,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  };
});
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'me' } } }),
}));
jest.mock('@/features/blocks/api', () => ({
  useBlockedIds: () => new Set(),
  useUnblockUser: () => ({ isPending: false, mutate: jest.fn() }),
  useBlockUser: () => ({ isPending: false, mutate: jest.fn(), reset: jest.fn() }),
}));
const mockIdle = { isPending: false, error: null, mutate: jest.fn() };
jest.mock('@/features/friends/api', () => ({
  useFriends: () => ({ data: [] }),
  useSendFriendRequest: () => mockIdle,
  useRespondFriendRequest: () => mockIdle,
  useRemoveFriend: () => mockIdle,
}));
jest.mock('@/features/starChests/api', () => ({ useStarChests: () => ({ data: null }) }));
jest.mock('@/features/cosmetics/api', () => ({ useProfileFlair: () => ({ data: undefined }) }));
jest.mock('@/features/profile/components/PublicLanguages', () => ({
  PublicLanguagesCard: () => null,
}));
let mockProfile: Record<string, unknown>;
jest.mock('@/features/profile/hooks', () => ({
  usePublicProfile: () => ({
    isPending: false,
    isError: false,
    isRefetching: false,
    data: mockProfile,
    refetch: jest.fn(),
  }),
  useReportAvatar: () => ({ isPending: false, mutate: jest.fn() }),
}));

const sol = {
  id: 'u2',
  username: 'sol',
  display_name: 'sol',
  avatar_id: 'fox',
  public_code: 'ABC123',
  created_at: '2026-11-20T12:00:00Z',
  is_public: true,
  friendship: 'friends',
  rating: { rating: 908, games_played: 64 },
  stats: { wins: 48, losses: 16, draws: 0, peak_rating: 925, best_win_streak: 6 },
  learning: {
    lessons_completed: 16,
    words_mastered: 0,
    best_streak_days: 6,
    current_streak: 6,
    stars_earned: 47,
    golden_lessons: 5,
  },
  achievements: [],
};

beforeEach(() => mockPush.mockClear());

describe('perfil de otro jugador', () => {
  it('es amigo: desafiarlo abre el desafío directo, y al lado «Amigos» pide confirmar', async () => {
    mockProfile = sol;
    await render(<PlayerScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Desafiar a sol' }));
    expect(mockPush).toHaveBeenCalledWith({
      pathname: '/challenge-friend',
      params: { friend: 'u2', friendName: 'sol' },
    });
    await fireEvent.press(screen.getByRole('button', { name: 'Amigos' }));
    expect(screen.queryByRole('button', { name: 'Desafiar a sol' })).toBeNull();
    expect(screen.getByText(/sacar a/i)).toBeTruthy();
  });

  it('sus números: estrellas, lecciones, ELO máximo y victorias seguidas; el rango, sin bandera', async () => {
    mockProfile = sol;
    await render(<PlayerScreen />);
    for (const label of [
      'Estrellas: 47',
      'Lecciones: 16',
      'ELO máximo: 925',
      'Victorias seguidas: 6',
    ])
      expect(screen.getByLabelText(label)).toBeTruthy();
    for (const emoji of ['⭐', '📚', '📈', '⚡']) expect(screen.getByText(emoji)).toBeTruthy();
    expect(screen.getByText(/^Juega desde noviembre de 2026$/)).toBeTruthy();
    expect(screen.queryByText(/🇺🇸/)).toBeNull();
  });

  it('no es amigo: agregar, sin desafiar', async () => {
    mockProfile = { ...sol, friendship: 'none' };
    await render(<PlayerScreen />);
    expect(screen.queryByRole('button', { name: 'Desafiar a sol' })).toBeNull();
    expect(screen.getByRole('button', { name: /agregar/i })).toBeTruthy();
  });

  it('privado: el aviso, sin logros ni números ni desafío', async () => {
    mockProfile = {
      ...sol,
      is_public: false,
      friendship: 'none',
      stats: undefined,
      learning: undefined,
      achievements: undefined,
    };
    await render(<PlayerScreen />);
    expect(screen.getByText(/Este perfil es privado/)).toBeTruthy();
    expect(screen.queryByText('Sus números')).toBeNull();
    expect(screen.queryByText(/logros/i)).toBeNull();
    expect(screen.queryByRole('button', { name: 'Desafiar a sol' })).toBeNull();
    expect(screen.getByRole('button', { name: /agregar/i })).toBeTruthy();
  });

  it('lo bloqueaste: solo desbloquear', async () => {
    mockProfile = { ...sol, blocked_by_me: true, friendship: 'none' };
    await render(<PlayerScreen />);
    expect(screen.getByText('Bloqueaste a @sol')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Desbloquear' })).toBeTruthy();
    expect(screen.queryByText('Sus números')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Desafiar a sol' })).toBeNull();
  });

  it('te bloqueó: no se ve nada suyo', async () => {
    mockProfile = { id: 'u2', blocked: true };
    await render(<PlayerScreen />);
    expect(screen.getByText('Perfil no disponible')).toBeTruthy();
    expect(screen.queryByText('Sus números')).toBeNull();
    expect(screen.queryByRole('button', { name: /desafiar|agregar/i })).toBeNull();
  });
});
