import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { AppState, Text } from 'react-native';

import { ReceivedCheers } from '../../components/ReceivedCheers';
import { useCheersDot } from '../cheers';

const mockRpc = jest.fn();
jest.mock('@/lib/supabase', () => ({
  requireSupabase: () => ({ rpc: (...a: unknown[]) => mockRpc(...a) }),
}));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'me' } } }),
}));
const mockDisk = new Map<string, string>();
jest.mock('@/lib/secureStorage', () => ({
  deviceStorage: {
    getItem: async (k: string) => mockDisk.get(k) ?? null,
    setItem: async (k: string, v: string) => void mockDisk.set(k, v),
  },
}));
const mockSound = jest.fn();
jest.mock('@/lib/sounds', () => ({ playSound: (...a: unknown[]) => mockSound(...a) }));
const mockTrack = jest.fn();
jest.mock('@/lib/analytics', () => ({ track: (...a: unknown[]) => mockTrack(...a) }));
jest.mock('expo-haptics', () => ({
  impactAsync: jest.fn().mockResolvedValue(undefined),
  ImpactFeedbackStyle: { Light: 'light' },
}));

const face = (username: string) => ({
  user_id: username,
  username,
  avatar_id: 'bolt',
  avatar_path: null,
  frame_id: null,
});
const ONE = { last_id: 7, people: 1, kind: 'streak', faces: [face('Nico')] };
const THREE = { last_id: 9, people: 3, kind: 'wins_week', faces: [face('Nico'), face('Mati')] };
const FAILS = { message: 'Network request failed' };

let replies: Record<string, unknown>;
let client: QueryClient;
const Dot = () => <Text testID="dot">{useCheersDot() ? 'sí' : 'no'}</Text>;
const ui = ({ focused = true, visit = 0 } = {}) => (
  <QueryClientProvider client={client}>
    <Dot />
    <ReceivedCheers focused={focused} visit={visit} />
  </QueryClientProvider>
);
const settle = () => act(async () => void (await new Promise((r) => setTimeout(r, 20))));
const dot = () => screen.getByTestId('dot').props.children;

beforeEach(() => {
  jest.clearAllMocks();
  mockDisk.clear();
  // El de mentira no dice en qué estado está la app.
  AppState.currentState = 'active';
  client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: Infinity } } });
  replies = { get_received_cheers: ONE, thank_friend_cheers: null };
  mockRpc.mockImplementation(async (fn: string) => {
    const got = replies[fn];
    const failed = Boolean(got && typeof got === 'object' && 'message' in got);
    return failed ? { data: null, error: got } : { data: got, error: null };
  });
});
afterEach(() => client.clear());

it.each([
  ['sin la migración', { code: 'PGRST202', message: 'no existe' }],
  ['apagado o sin felicitaciones', null],
  ['sin red', FAILS],
])('%s: ni fila ni puntito', async (_, reply) => {
  replies.get_received_cheers = reply;
  await render(ui());
  await settle();
  expect(screen.queryByTestId('received-cheers')).toBeNull();
  expect(dot()).toBe('no');
  expect(mockTrack).not.toHaveBeenCalled();
});

it('una persona: su nombre y «Te felicitó»', async () => {
  await render(ui());
  expect(await screen.findByText('Nico')).toBeTruthy();
  expect(screen.getByText('Te felicitó')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Dar las gracias a Nico' })).toBeTruthy();
});

it('varias: se agradecen todas juntas y el corazón queda hasta salir de la pestaña', async () => {
  replies.get_received_cheers = THREE;
  await render(ui());
  expect(await screen.findByText('Nico y 2 más')).toBeTruthy();
  expect(screen.getByText('Te felicitaron')).toBeTruthy();
  await fireEvent.press(screen.getByRole('button', { name: 'Dar las gracias a Nico y 2 más' }));
  await waitFor(() =>
    expect(mockTrack).toHaveBeenCalledWith('friend_cheers_thanked', { people: 3 }),
  );
  expect(mockRpc).toHaveBeenCalledWith('thank_friend_cheers', { p_last_id: 9 });
  expect(screen.getByLabelText('Diste las gracias')).toBeTruthy();
  expect(mockSound).toHaveBeenCalledWith('star3');
  await screen.rerender(ui({ focused: false, visit: 1 }));
  expect(screen.queryByTestId('received-cheers')).toBeNull();
});

it('si no se pudo agradecer, vuelve el botón', async () => {
  replies.thank_friend_cheers = FAILS;
  await render(ui());
  await fireEvent.press(await screen.findByRole('button', { name: 'Dar las gracias a Nico' }));
  expect(await screen.findByText('No se pudo enviar. Intenta de nuevo.')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Dar las gracias a Nico' })).toBeTruthy();
  expect(screen.queryByLabelText('Diste las gracias')).toBeNull();
});

it('el puntito se apaga al entrar a Amigos y vuelve sólo con una más nueva', async () => {
  await render(ui({ focused: false }));
  await waitFor(() => expect(dot()).toBe('sí'));
  expect(mockTrack).not.toHaveBeenCalled();
  await screen.rerender(ui({ focused: true }));
  await waitFor(() => expect(dot()).toBe('no'));
  expect(mockTrack.mock.calls).toEqual([['friend_cheers_received', { people: 1 }]]);
  expect(mockDisk.get('polygo.cheersSeen.me')).toBe('7');
  await screen.rerender(ui({ focused: false, visit: 1 }));
  expect(dot()).toBe('no');
  await act(async () => void client.setQueryData(['friends', 'cheers', 'me'], THREE));
  await waitFor(() => expect(dot()).toBe('sí'));
});

it('lo ya visto en este teléfono no vuelve a prender el puntito al abrir la app', async () => {
  mockDisk.set('polygo.cheersSeen.me', '7');
  await render(ui({ focused: false }));
  await settle();
  expect(dot()).toBe('no');
});
