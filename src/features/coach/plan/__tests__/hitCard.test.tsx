import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react-native';

import { trackCoach } from '../events';
import { HitCard } from '../HitCard';

let mockOn: object | null = { supported: true };
const mockRpc = jest.fn();
jest.mock('../api', () => ({ useCoachOn: () => mockOn }));
jest.mock('../events', () => ({ trackCoach: jest.fn() }));
jest.mock('@/features/learning/api', () => ({ userTimeZone: () => 'America/Lima' }));
jest.mock('@/lib/supabase', () => ({ requireSupabase: () => ({ rpc: mockRpc }) }));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } } }),
}));

const hit = { text: 'He is a doctor', state: 1, origin: 'ranked', opponent: 'Lucas' };
let client: QueryClient;
const show = () => {
  client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity } } });
  return render(
    <QueryClientProvider client={client}>
      <HitCard battleId="b1" />
    </QueryClientProvider>,
  );
};
beforeEach(() => {
  mockOn = { supported: true };
  jest.clearAllMocks();
});
afterEach(() => client.clear());

it('muestra la frase y su historia, con la zona horaria de la persona', async () => {
  mockRpc.mockResolvedValue({ data: hit, error: null });
  await show();
  await waitFor(() => expect(screen.getByText('He is a doctor')).toBeTruthy());
  expect(screen.getByText('Esta vez no se te escapó')).toBeTruthy();
  expect(screen.getByText('La fallaste contra Lucas. Hoy te salió.')).toBeTruthy();
  expect(mockRpc).toHaveBeenCalledWith('coach_battle_hit', {
    p_battle_id: 'b1',
    p_time_zone: 'America/Lima',
  });
  expect(trackCoach).not.toHaveBeenCalled();
});

it('superado: lo dice y avisa una sola vez, sin la frase ni el rival', async () => {
  mockRpc.mockResolvedValue({ data: { ...hit, state: 2 }, error: null });
  await show();
  await waitFor(() => expect(screen.getByText('Esta vez no se te escapó · Superado')).toBeTruthy());
  expect((trackCoach as jest.Mock).mock.calls).toEqual([['item_mastered', { origin: 'ranked' }]]);
});

it('con el Coach apagado no pregunta ni muestra nada', async () => {
  mockOn = null;
  await show();
  expect(mockRpc).not.toHaveBeenCalled();
  expect(screen.queryByText(/no se te escap/)).toBeNull();
});
