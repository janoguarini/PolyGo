import { onlineManager, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { coachPlanStrings } from '@/i18n/screens/coachPlan';

import TrialReminderScreen from '../trial-reminder';

// React Query de verdad: lo que se prueba es qué pasa con las consultas apagadas, en pausa y con error.
const mockTrial = jest.fn();
const mockReview = jest.fn();
const mockEnergyFetch = jest.fn();
let mockCoach = true;
jest.mock('@/features/plus/purchases', () => ({
  getActiveTrial: () => mockTrial(),
  manageSubscription: jest.fn(),
  plusOfferQuery: jest.fn(),
}));
jest.mock('@/features/plus/api', () => {
  const { useQuery } = jest.requireActual('@tanstack/react-query');
  const useEnergy = () => {
    const q = useQuery({ queryKey: ['energy'], queryFn: () => mockEnergyFetch(), retry: false });
    return {
      view: q.data ?? null,
      isPending: q.isPending,
      isPaused: q.isPending && q.isPaused,
      isError: q.isError && !q.data,
      refetch: () => void q.refetch(),
    };
  };
  return { useEnergy, usePlus: () => useEnergy().view?.plus };
});
jest.mock('@/features/coach/plan/api', () => ({
  fetchWeekReview: () => mockReview(),
  useCoachHome: () => ({
    data: { enabled: mockCoach },
    known: { enabled: mockCoach },
    isLoading: false,
  }),
}));
jest.mock('@/features/coach/plan/events', () => ({ useSeen: jest.fn() }));
jest.mock('@/features/coach/plan/simulate', () => ({ sampleReview: jest.fn() }));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } } }),
}));
jest.mock('@/lib/secureStorage', () => ({
  deviceStorage: {
    getItem: jest.fn().mockResolvedValue(null),
    setItem: jest.fn().mockResolvedValue(undefined),
  },
}));
jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));
const mockReplace = jest.fn();
jest.mock('expo-router', () => {
  const { Text } = jest.requireActual('react-native');
  return {
    router: { replace: (h: unknown) => mockReplace(h), canGoBack: () => false },
    Redirect: ({ href }: { href: string }) => <Text>{`redirect:${href}`}</Text>,
    useLocalSearchParams: () => ({}),
    useSegments: () => [],
  };
});
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return {
    SafeAreaView: View,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  };
});

const DAY = 86_400_000;
const active = (willRenew = true) => ({
  endsAt: new Date(Date.now() + DAY).toISOString(),
  willRenew,
  productId: 'monthly',
});
const REVIEW = {
  phrases: [{ key: 'a', given: 'He is doctor', now: 'He is a doctor' }],
  topics: [],
};
let client: QueryClient;
const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={client}>{children}</QueryClientProvider>
);
const open = () => render(<TrialReminderScreen />, { wrapper });
const ends = /^Tu prueba termina el /;

beforeEach(() => {
  jest.clearAllMocks();
  mockCoach = true;
  client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  mockEnergyFetch.mockResolvedValue({ plus: true });
  mockTrial.mockResolvedValue(active());
  mockReview.mockResolvedValue(REVIEW);
});
afterEach(() => {
  onlineManager.setOnline(true);
  client.clear();
});

it('dos días antes: la fecha y su Antes y ahora', async () => {
  await open();
  expect(await screen.findByText(ends)).toBeTruthy();
  expect(screen.getByText(coachPlanStrings.es.weekTitle)).toBeTruthy();
});

it('Plus vencido: a la pestaña, sin preguntarle a la tienda', async () => {
  mockEnergyFetch.mockResolvedValue({ plus: false });
  await open();
  expect(await screen.findByText('redirect:/practice')).toBeTruthy();
  expect(mockTrial).not.toHaveBeenCalled();
});

it.each([
  ['cancelada', active(false)],
  ['no hay prueba', null],
])('prueba %s: a la pestaña, sin hablar de cobro', async (_n, trial) => {
  mockTrial.mockResolvedValue(trial);
  await open();
  expect(await screen.findByText('redirect:/practice')).toBeTruthy();
  expect(screen.queryByText(ends)).toBeNull();
});

it('mientras no se sabe si hay Plus, carga', async () => {
  mockEnergyFetch.mockReturnValue(new Promise(() => {}));
  await open();
  expect(screen.queryByText('redirect:/practice')).toBeNull();
  expect(screen.queryByText('Reintentar')).toBeNull();
});

it.each([false, true])('sin internet (Plus guardado: %s): lo dice y deja volver', async (known) => {
  if (known) client.setQueryData(['energy'], { plus: true });
  onlineManager.setOnline(false);
  await open();
  expect(await screen.findByText('Sin conexión')).toBeTruthy();
  expect(screen.getByText('Reintentar')).toBeTruthy();
  await fireEvent.press(screen.getByText('Volver'));
  expect(mockReplace).toHaveBeenCalledWith('/practice');
  // Vuelve la conexión: sigue sola.
  onlineManager.setOnline(true);
  expect(await screen.findByText(ends)).toBeTruthy();
});

it('error de la tienda: mensaje, y reintentar funciona', async () => {
  mockTrial.mockRejectedValueOnce(new Error('store_not_ready'));
  await open();
  await fireEvent.press(await screen.findByText('Reintentar'));
  expect(await screen.findByText(ends)).toBeTruthy();
});

it('falla sólo el Antes y ahora: muestra igual la fecha', async () => {
  mockReview.mockRejectedValue(new Error('x'));
  await open();
  expect(await screen.findByText(ends)).toBeTruthy();
  expect(screen.queryByText(coachPlanStrings.es.weekNoPhrases)).toBeNull();
});

it('Coach apagado: la fecha, sin pedir el Antes y ahora', async () => {
  mockCoach = false;
  await open();
  expect(await screen.findByText(ends)).toBeTruthy();
  await waitFor(() => expect(mockReview).not.toHaveBeenCalled());
});

it('quien tiene Plus no lee nada de días gratis, en ningún idioma', () => {
  for (const s of Object.values(coachPlanStrings) as (typeof coachPlanStrings.es)[]) {
    const word = /gratis|gr[aá]tis|free|gratuit/i;
    expect(`${s.cleanBody(false)} ${s.exitBody(false)}`).not.toMatch(word);
    expect(s.cleanBody(true)).toMatch(word);
    expect(s.exitBody(true)).toMatch(word);
  }
});
