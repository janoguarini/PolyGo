import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { REFERRALS } from '@shared/referrals';

import InviteScreen from '../invite-friends';

let mockParams: Record<string, string> = {};
const mockPush = jest.fn();
jest.mock('expo-router', () => ({
  router: { push: (...a: unknown[]) => mockPush(...a), canGoBack: () => true, back: jest.fn() },
  useLocalSearchParams: () => mockParams,
  useIsFocused: () => true,
}));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return {
    SafeAreaView: View,
    useSafeAreaInsets: () => ({ top: 20, bottom: 0, left: 0, right: 0 }),
  };
});
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn() }));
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
const mockRpc = jest.fn();
jest.mock('@/lib/pendingRpc', () => ({
  callPendingRpc: (name: string) => mockRpc(name),
  isMissingRpc: (e: { code?: string }) => e?.code === 'PGRST202',
}));
jest.mock('@/features/friends/api', () => ({
  useFriends: () => ({
    isPending: false,
    failureCount: 0,
    data: [
      {
        userId: 'u9',
        username: 'Sofi',
        avatarId: 'skin-dj',
        avatarPath: null,
        state: 'friends',
      },
    ],
    refetch: jest.fn(),
  }),
}));

const granted = (at: number, n: number) => (n >= at ? new Date().toISOString() : null);
const server = (qualified: number) => ({
  code: 'PG-ABC123',
  qualified,
  pending: 0,
  // Lo entregó la app de quien llegó: acá nunca viene en just_granted.
  just_granted: [],
  first: { ...REFERRALS.first, granted_at: granted(1, qualified) },
  milestones: REFERRALS.milestones.map((m) => ({ ...m, granted_at: granted(m.at, qualified) })),
  invites: qualified
    ? [{ username: 'Sofi', status: 'qualified', joined_at: '', qualified_at: '', missing: null }]
    : [],
});

let qc: QueryClient;
const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={qc}>{children}</QueryClientProvider>
);
let qualified = 0;
let canClaim = false;
beforeEach(() => {
  jest.clearAllMocks();
  mockStore.clear();
  mockParams = {};
  qualified = 0;
  canClaim = false;
  qc = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: Infinity } } });
  mockRpc.mockImplementation(async (name: string) =>
    name === 'sync_referral'
      ? { attributed: false, status: null, referrer_username: null, can_claim: canClaim }
      : server(qualified),
  );
});
afterEach(() => qc.clear());

it('un premio que entregó la app de quien llegó se festeja, refresca lo que cambia y no vuelve', async () => {
  qualified = 1;
  mockParams = { from: 'friends_empty' };
  const refresh = jest.spyOn(qc, 'invalidateQueries');
  const first = await render(<InviteScreen />, { wrapper });
  const buttons = await screen.findAllByRole('button', { name: 'Abrir mi premio' });
  expect(mockTrack).toHaveBeenCalledWith('invite_viewed', {
    source: 'friends_empty',
    counted: 1,
    missing: 2,
  });
  for (const key of ['learning', 'plus', 'cosmetics', 'profile']) {
    expect(refresh).toHaveBeenCalledWith(expect.objectContaining({ queryKey: [key] }));
  }
  const calls = mockRpc.mock.calls.length;
  await fireEvent.press(buttons[0]!);
  await fireEvent.press(screen.getByRole('button', { name: 'Toca el cofre' }));
  await fireEvent.press(await screen.findByRole('button', { name: '¡Genial!' }));
  expect(mockRpc.mock.calls.length).toBe(calls);
  expect(screen.getByText('Te faltan 2 amigos')).toBeTruthy();
  await first.unmount();

  // Otra sesión en el mismo teléfono: ya está abierto.
  qc.clear();
  await render(<InviteScreen />, { wrapper });
  expect(await screen.findByText('Te faltan 2 amigos')).toBeTruthy();
});

it('desafiar a un amigo abre la partida con él; un origen desconocido cuenta como Amigos', async () => {
  qualified = 1;
  mockParams = { from: 'cualquiera' };
  mockStore.set('polygo.invitePrizesOpened.u1', '[1]');
  await render(<InviteScreen />, { wrapper });
  await fireEvent.press(await screen.findByRole('button', { name: 'Sofi. ¡Ya cuenta!' }));
  await fireEvent.press(screen.getByRole('button', { name: 'Desafiar a Sofi' }));
  expect(mockTrack).toHaveBeenCalledWith(
    'invite_viewed',
    expect.objectContaining({ source: 'friends' }),
  );
});

it('¿Te invitó alguien? abre el formulario para una cuenta nueva', async () => {
  canClaim = true;
  await render(<InviteScreen />, { wrapper });
  await fireEvent.press(await screen.findByRole('button', { name: '¿Te invitó alguien?' }));
  expect(await screen.findByText('Código de invitación')).toBeTruthy();
});

it('sin conexión se puede reintentar; sin la función en el servidor dice «Muy pronto»', async () => {
  mockRpc.mockRejectedValue({ code: 'x' });
  const first = await render(<InviteScreen />, { wrapper });
  expect(await screen.findByText(/No pudimos cargar tus invitaciones/)).toBeTruthy();
  await first.unmount();
  qc.clear();
  mockRpc.mockRejectedValue({ code: 'PGRST202' });
  await render(<InviteScreen />, { wrapper });
  await waitFor(() => expect(screen.getByText('Muy pronto')).toBeTruthy());
});
