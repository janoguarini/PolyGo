import { render, screen } from '@testing-library/react-native';

import PlayerScreen from '../player/[id]';

jest.mock('expo-router', () => ({
  router: { back: jest.fn(), push: jest.fn() },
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
let mockBlocked = new Set<string>();
jest.mock('@/features/blocks/api', () => ({
  useBlockedIds: () => mockBlocked,
  useUnblockUser: () => ({ isPending: false, mutate: jest.fn() }),
}));
jest.mock('@/features/friends/api', () => ({ useFriends: () => ({ data: [] }) }));
let mockProfile: unknown;
jest.mock('@/features/profile/hooks', () => ({
  usePublicProfile: () => ({
    isPending: false,
    isError: false,
    isRefetching: false,
    data: mockProfile,
    refetch: jest.fn(),
  }),
}));

beforeEach(() => {
  mockBlocked = new Set();
});

describe('perfil de otro jugador con bloqueo', () => {
  it('me bloqueó: «Perfil no disponible», sin datos ni decir que fue un bloqueo', async () => {
    mockProfile = { id: 'u2', username: 'ana', blocked: true, blocked_by_me: false };
    await render(<PlayerScreen />);
    expect(screen.getByText('Perfil no disponible')).toBeTruthy();
    expect(screen.queryByText(/Bloqueaste/)).toBeNull();
  });

  it('lo bloqueé yo (según el servidor): aviso con «Desbloquear»', async () => {
    mockProfile = { id: 'u2', username: 'ana', blocked: true, blocked_by_me: true };
    await render(<PlayerScreen />);
    expect(screen.getByText('Bloqueaste a @ana')).toBeTruthy();
  });
});
