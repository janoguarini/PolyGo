import { fireEvent, render, screen } from '@testing-library/react-native';

import FriendsScreen from '../(tabs)/friends';

const mockWaiting = jest.fn();
let mockFocused = true;
const mockPush = jest.fn();
jest.mock('expo-router', () => ({
  router: { push: (...a: unknown[]) => mockPush(...a) },
  useFocusEffect: () => {},
  useIsFocused: () => mockFocused,
}));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return {
    SafeAreaView: View,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  };
});
jest.mock('@/features/friends/api', () => ({
  useFriends: () => ({ isPending: false, isError: false, data: [], refetch: jest.fn() }),
}));
jest.mock('@/features/friends/components/DailyMissionsCard', () => ({
  DailyMissionsCard: () => null,
}));
jest.mock('@/features/friends/components/PushPromptCard', () => ({ PushPromptCard: () => null }));
jest.mock('@/features/friends/components/FriendActivityFeed', () => ({
  FriendActivityFeed: () => null,
}));
jest.mock('@/features/friends/components/ReceivedCheers', () => ({ ReceivedCheers: () => null }));
const mockRefreshFeed = jest.fn();
jest.mock('@/features/friends/feed/api', () => ({ useRefreshFeed: () => mockRefreshFeed }));
jest.mock('@/lib/useTabPressScroll', () => ({ useTabPressScroll: () => {} }));
jest.mock('@/features/referrals/openedPrizes', () => ({
  useWaitingPrizes: (options: unknown) => mockWaiting(options),
}));

it('con un premio por abrir: puntito en Agregar y el aviso en la caja dorada', async () => {
  mockWaiting.mockReturnValue([{ at: 3 }]);
  await render(<FriendsScreen />);
  expect(screen.getByTestId('prize-dot')).toBeTruthy();
  expect(screen.getByText('Tienes un premio para abrir')).toBeTruthy();
  expect(mockWaiting).toHaveBeenCalledWith({ enabled: true, staleTime: 5 * 60_000 });
});

it('sin premio, o con la pestaña sin mirar, todo como siempre', async () => {
  mockWaiting.mockReturnValue(null);
  mockFocused = false;
  await render(<FriendsScreen />);
  expect(screen.queryByTestId('prize-dot')).toBeNull();
  expect(screen.queryByText('Tienes un premio para abrir')).toBeNull();
  expect(mockWaiting).toHaveBeenCalledWith(expect.objectContaining({ enabled: false }));
});

it('sin amigos: una fila chica que lleva a Invitar amigos, en lugar de la caja grande', async () => {
  mockWaiting.mockReturnValue(null);
  await render(<FriendsScreen />);
  expect(screen.getByText('Sin amigos todavía')).toBeTruthy();
  expect(screen.getByText('Invita al primero')).toBeTruthy();
  await fireEvent.press(screen.getByRole('button', { name: 'Invitar' }));
  expect(mockPush).toHaveBeenCalledWith({
    pathname: '/invite-friends',
    params: { from: 'friends_empty' },
  });
});
