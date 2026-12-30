import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, render, screen, waitFor } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { CoachPatternsError } from '@/features/coach/patterns';
import { simulatedHome } from '@/features/coach/plan/simulate';
import { UpdatedNotice } from '@/features/coach/plan/UpdatedNotice';
import { coachPlanStrings } from '@/i18n/screens/coachPlan';

import CoachDayScreen from '../coach-day';

/** «Empezar» cuando el día ya no es el que tocaba: abre el de hoy o vuelve al Coach y lo dice. */

const mockRouter = {
  back: jest.fn(),
  replace: jest.fn(),
  dismissTo: jest.fn(),
  canGoBack: () => true,
};
const mockStart = jest.fn();
const mockHome = jest.fn();
jest.mock('expo-router', () => ({
  get router() {
    return mockRouter;
  },
  useLocalSearchParams: () => ({ day: '2' }),
  useIsFocused: () => true,
}));
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: jest.requireActual('react-native').View,
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));
jest.mock('@/lib/supabase', () => ({ requireSupabase: jest.fn() }));
jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn(), playCorrectRising: jest.fn() }));
jest.mock('@/lib/useScreenReader', () => ({ useScreenReader: () => true }));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } } }),
}));
jest.mock('@/features/learning/SessionLanguageProvider', () => ({
  SessionLanguageProvider: ({ children }: { children: ReactNode }) => children,
}));
jest.mock('@/features/courses/hooks', () => ({ useLanguageStartLevel: () => 'A1' }));
jest.mock('@/features/onboarding/tour', () => ({ useNextLessonId: () => undefined }));
jest.mock('@/features/learning/hooks', () => ({ useCurriculum: () => ({ data: {} }) }));
jest.mock('@/features/learning/invalidate', () => ({
  invalidateLearningProgress: () => Promise.resolve(),
}));
jest.mock('@/features/coach/plan/stage', () => ({ useCoachStage: () => undefined }));
jest.mock('@/features/coach/plan/DayFinal', () => ({ DayFinal: () => null }));
jest.mock('@/features/coach/plan/WeekEnd', () => ({ WeekEnd: () => null }));
jest.mock('@/features/xp/api', () => ({ useXp: () => ({ data: undefined }) }));
jest.mock('@/features/xp/announce', () => ({ suppressXpAnnouncements: () => () => {} }));
jest.mock('@/features/xp/XpRewardCard', () => ({ XpRewardCard: () => null }));
jest.mock('@/features/xp/useLevelUpGate', () => ({
  useLevelUpGate: () => ({ screen: null, guard: () => () => {} }),
}));
jest.mock('@/features/coach/plan/api', () => ({
  startExtra: jest.fn(),
  startPlan: (request: unknown) => mockStart(request),
  invalidateCoach: jest.fn(),
  useIntroSeen: () => jest.fn(),
  useCoachHome: () => ({ known: undefined }),
  coachHomeQuery: () => ({ queryKey: ['learning', 'coach-home', 'u1'], queryFn: mockHome }),
}));
jest.mock('@/features/learning/components/SessionPlayer', () => {
  const { Text } = jest.requireActual('react-native');
  return { SessionPlayer: () => <Text>sesión abierta</Text> };
});

const updated = coachPlanStrings.es.updated;
const session = {
  phase: 'session',
  session_id: 's1',
  course: { target: 'en', source: 'es' },
  exercises: [{}],
  topicOf: {},
  topics: {},
  items: {},
  rankedOf: {},
  plan: { id: 'p1', week: 1, day: 3, kind: 'check', title: null },
};
const today = (over: Partial<Parameters<typeof simulatedHome>[0]>) =>
  simulatedHome({ day: 3, doneToday: false, free: 0, plus: true, ...over });
let client: QueryClient;
const open = () =>
  render(
    <QueryClientProvider client={client}>
      <CoachDayScreen />
      <UpdatedNotice />
    </QueryClientProvider>,
  );

beforeEach(() => {
  jest.clearAllMocks();
  mockStart.mockReset();
  mockHome.mockReset();
  client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity } } });
});

it('plan_changed con un día listo: lo abre directo, con el mismo id y sin avisar nada', async () => {
  mockStart.mockRejectedValueOnce(new CoachPatternsError('plan_changed'));
  mockStart.mockResolvedValueOnce(session);
  mockHome.mockResolvedValue(today({}));
  await open();
  expect(await screen.findByText('sesión abierta')).toBeTruthy();
  const [first, second] = mockStart.mock.calls.map(([request]) => request);
  expect([first.day, second.day]).toEqual([2, 3]);
  // El mismo id: el servidor no puede contar dos sesiones.
  expect(second.sessionId).toBe(first.sessionId);
  expect(mockHome).toHaveBeenCalledTimes(1);
  expect(mockRouter.dismissTo).not.toHaveBeenCalled();
  expect(screen.queryByText(updated)).toBeNull();
});

it('plan_changed otra vez: no insiste, vuelve al Coach y lo dice', async () => {
  mockStart.mockRejectedValue(new CoachPatternsError('plan_changed'));
  mockHome.mockResolvedValue(today({}));
  await open();
  await waitFor(() => expect(mockRouter.dismissTo).toHaveBeenCalledWith('/practice'));
  expect(mockStart).toHaveBeenCalledTimes(2);
  expect(mockHome).toHaveBeenCalledTimes(1);
});

it.each([
  ['ya lo hizo', { doneToday: true }],
  ['no le quedan gratis', { plus: false }],
])('plan_changed sin un día listo (%s): vuelve al Coach con el aviso', async (_, over) => {
  jest.useFakeTimers();
  mockStart.mockRejectedValue(new CoachPatternsError('plan_changed'));
  mockHome.mockResolvedValue(today(over));
  await open();
  await act(async () => jest.advanceTimersByTimeAsync(50));
  expect(mockRouter.dismissTo).toHaveBeenCalledWith('/practice');
  expect(screen.getByText(updated)).toBeTruthy();
  expect(mockStart).toHaveBeenCalledTimes(1);
  await act(async () => jest.advanceTimersByTimeAsync(5000));
  expect(screen.queryByText(updated)).toBeNull();
  jest.useRealTimers();
});

it.each(['plan_wait', 'session_closed'])('%s: vuelve al Coach con el aviso', async (code) => {
  mockStart.mockRejectedValue(new CoachPatternsError(code));
  await open();
  expect(await screen.findByText(updated)).toBeTruthy();
  expect(mockRouter.dismissTo).toHaveBeenCalledWith('/practice');
  expect(mockHome).not.toHaveBeenCalled();
});

it('con el Coach apagado vuelve sin decir nada', async () => {
  jest.useFakeTimers();
  await act(async () => jest.advanceTimersByTimeAsync(5000));
  mockStart.mockRejectedValue(new CoachPatternsError('plan_off'));
  await open();
  await act(async () => jest.advanceTimersByTimeAsync(5000));
  expect(mockRouter.back).toHaveBeenCalled();
  expect(mockRouter.dismissTo).not.toHaveBeenCalled();
  jest.useRealTimers();
});

it('el aviso está en los 5 idiomas, y en español de tú', () => {
  const all = Object.values(coachPlanStrings).map((s) => s!.updated);
  expect(new Set(all).size).toBe(5);
  expect(all[0]).toBe('Tu Coach se actualizó. Mira lo que toca hoy.');
});
