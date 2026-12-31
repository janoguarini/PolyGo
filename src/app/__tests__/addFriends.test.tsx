import { fireEvent, render, screen } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';

import { friendsStrings } from '@/features/friends/strings';

import AddFriendsScreen from '../add-friends';

const ADD = friendsStrings.es.addUserA11y('Martín G');
const mockRpc = jest.fn();
let mockParams: Record<string, string> = {};

jest.mock('expo-router', () => ({
  router: { push: jest.fn(), back: jest.fn(), replace: jest.fn(), canGoBack: () => true },
  useLocalSearchParams: () => mockParams,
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
jest.mock('@/lib/supabase', () => ({
  requireSupabase: () => ({ rpc: (...a: unknown[]) => mockRpc(...a) }),
}));

const player = {
  user_id: 'u1',
  username: 'Martín G',
  avatar_id: 'skin-classic',
  avatar_path: null,
  frame_id: null,
  rating: null,
  placed: false,
};
let mockSuggestions: { data: unknown; error: unknown };

const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider
    client={
      new QueryClient({
        defaultOptions: {
          queries: { gcTime: Infinity, retry: false },
          mutations: { gcTime: Infinity },
        },
      })
    }
  >
    {children}
  </QueryClientProvider>
);

beforeEach(() => {
  mockParams = {};
  mockSuggestions = { data: [{ ...player, mutual: 2 }], error: null };
  mockRpc.mockReset().mockImplementation(async (fn: string) => {
    if (fn === 'get_friends_v2') return { data: [], error: null };
    if (fn === 'get_friend_suggestions') return mockSuggestions;
    if (fn === 'search_players') return { data: [{ ...player, state: 'none' }], error: null };
    return { data: 'outgoing', error: null };
  });
});

it('sugiere amigos de amigos y se les manda la solicitud desde ahí', async () => {
  await render(<AddFriendsScreen />, { wrapper });
  expect(await screen.findByText('Sugerencias para ti')).toBeTruthy();
  expect(screen.getByText('2 amigos en común')).toBeTruthy();
  await fireEvent.press(screen.getByLabelText(ADD));
  expect(mockRpc).toHaveBeenCalledWith('send_friend_request', { p_user_id: 'u1' });
});

it('si la base todavía no tiene la función, la pantalla anda igual sin sugerencias', async () => {
  mockSuggestions = { data: null, error: { code: 'PGRST202', message: 'no function' } };
  await render(<AddFriendsScreen />, { wrapper });
  expect(await screen.findByText('Solicitudes recibidas')).toBeTruthy();
  expect(screen.queryByText('Sugerencias para ti')).toBeNull();
});

it('escribir en la barra busca y muestra los resultados', async () => {
  mockParams = { focus: '1' };
  await render(<AddFriendsScreen />, { wrapper });
  const input = await screen.findByLabelText('Buscar jugadores por nombre de usuario o código');
  expect(input.props.autoFocus).toBe(true);
  await fireEvent.changeText(input, 'mart');
  expect(await screen.findByText('Martín G')).toBeTruthy();
  expect(mockRpc).toHaveBeenCalledWith('search_players', { p_query: 'mart' });
});
