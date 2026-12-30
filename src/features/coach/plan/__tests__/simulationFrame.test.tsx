import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import { AuthProvider } from '@/features/auth/AuthProvider';

import { CASES } from '../CoachDevPanel';
import { SimulationFrame } from '../SimulationFrame';
import { setSimulation, simulating } from '../simulate';

/** Un caso simulado se ve arriba, se saca con un toque y no pasa a otra cuenta. Sólo en development y preview. */

let mockAuthEvent: (event: string, session: object | null) => void;
jest.mock('@/lib/supabase', () => ({
  readStoredSession: () => Promise.resolve(null),
  requireSupabase: jest.fn(),
  supabase: {
    auth: {
      getSession: () => Promise.resolve({ data: { session: null }, error: null }),
      onAuthStateChange: (fn: typeof mockAuthEvent) => {
        mockAuthEvent = fn;
        return { data: { subscription: { unsubscribe: jest.fn() } } };
      },
    },
  },
}));
jest.mock('@/lib/queryDiskCache', () => ({ clearDiskCache: jest.fn() }));
jest.mock('@/features/widgets/streakAlertSync', () => ({ clearStreakAlert: jest.fn() }));
jest.mock('@/features/widgets/sync', () => ({ clearWidgets: jest.fn() }));
jest.mock('expo-router', () => ({ router: {} }));
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaProvider: jest.requireActual('react-native').View,
  SafeAreaView: jest.requireActual('react-native').View,
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

const STRIP = 'Caso de prueba 12. Tocá para volver a tus datos';
const put = () => act(() => setSimulation(CASES[11]!.sim, `12. ${CASES[11]!.label}`));
const show = () =>
  render(
    <AuthProvider>
      <SimulationFrame>
        <Text>Coach</Text>
      </SimulationFrame>
    </AuthProvider>,
  );
const user = (id: string) => ({ user: { id } });

const force = process.env.EXPO_PUBLIC_EXPERIMENTS_FORCE;
beforeEach(() => {
  process.env.EXPO_PUBLIC_EXPERIMENTS_FORCE = '1';
});
afterEach(async () => {
  await act(() => setSimulation(null));
  process.env.EXPO_PUBLIC_EXPERIMENTS_FORCE = force;
});

it('dice qué caso está puesto y al tocarlo vuelven los datos de verdad', async () => {
  await show();
  expect(screen.queryByText(STRIP)).toBeNull();
  await put();
  expect(screen.getByText('Coach')).toBeTruthy();
  await fireEvent.press(screen.getByText(STRIP));
  expect(screen.queryByText(STRIP)).toBeNull();
  expect(simulating()).toBe(false);
});

it('se apaga al cerrar sesión y al entrar con otra cuenta; renovar la sesión no lo toca', async () => {
  await show();
  await act(async () => mockAuthEvent('INITIAL_SESSION', user('a')));
  await put();
  await act(async () => mockAuthEvent('TOKEN_REFRESHED', user('a')));
  expect(simulating()).toBe(true);
  await act(async () => mockAuthEvent('SIGNED_IN', user('b')));
  expect(simulating()).toBe(false);
  await put();
  await act(async () => mockAuthEvent('SIGNED_OUT', null));
  expect(simulating()).toBe(false);
  expect(screen.queryByText(STRIP)).toBeNull();
});

it('en producción no se puede poner un caso ni hay franja', async () => {
  delete process.env.EXPO_PUBLIC_EXPERIMENTS_FORCE;
  await show();
  await put();
  expect(simulating()).toBe(false);
  expect(screen.queryByText(STRIP)).toBeNull();
});
