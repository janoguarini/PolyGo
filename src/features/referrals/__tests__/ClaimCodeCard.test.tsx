import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { Pressable, Text } from 'react-native';

import { ClaimCodeCard } from '../ClaimCodeCard';

const mockRpc = jest.fn();
jest.mock('@/lib/pendingRpc', () => ({
  callPendingRpc: (...args: unknown[]) => mockRpc(...args),
  isMissingRpc: () => false,
}));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } } }),
}));
jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));

let canClaim: boolean;
let claimed: () => unknown;
let qc: QueryClient;
beforeEach(() => {
  canClaim = true;
  claimed = () => {
    canClaim = false;
    return { referrer_username: 'karina', status: 'pending', friends: true };
  };
  mockRpc
    .mockReset()
    .mockImplementation(async (fn: string) =>
      fn === 'sync_referral' ? { attributed: !canClaim, can_claim: canClaim } : claimed(),
    );
  qc = new QueryClient({
    defaultOptions: {
      queries: { retry: false, gcTime: Infinity },
      mutations: { gcTime: Infinity },
    },
  });
});
afterEach(() => qc.clear());

const show = () =>
  render(
    <QueryClientProvider client={qc}>
      <ClaimCodeCard
        collapsed={(open) => (
          <Pressable onPress={open}>
            <Text>fila</Text>
          </Pressable>
        )}
      />
    </QueryClientProvider>,
  );
async function typeCode() {
  await fireEvent.press(await screen.findByText('fila'));
  await fireEvent.changeText(screen.getByPlaceholderText('PG-ABC123'), 'pg-abc123');
  await fireEvent.press(screen.getByText('Usar código'));
}

it('en Configuración: la fila se abre, se usa el código y al volver ya no está', async () => {
  const view = await show();
  await typeCode();
  await screen.findByText(/invitación de @karina/);
  expect(mockRpc).toHaveBeenCalledWith('claim_referral', { p_code: 'PG-ABC123' });
  await view.unmount();
  await show();
  await waitFor(() => expect(screen.queryByText('fila')).toBeNull());
  expect(screen.queryByText(/invitación de @karina/)).toBeNull();
});

it('con una invitación ya aplicada o pasados los 7 días no aparece', async () => {
  canClaim = false;
  await show();
  await waitFor(() => expect(mockRpc).toHaveBeenCalledWith('sync_referral'));
  expect(screen.queryByText('fila')).toBeNull();
});

it('un código que no existe se avisa y se puede corregir', async () => {
  claimed = () => {
    throw { code: '22023', message: 'invalid_code' };
  };
  await show();
  await typeCode();
  await screen.findByText(/No encontramos ese código/);
  await fireEvent.changeText(screen.getByPlaceholderText('PG-ABC123'), 'PG-ABC12');
  await waitFor(() => expect(screen.queryByText(/No encontramos ese código/)).toBeNull());
});
