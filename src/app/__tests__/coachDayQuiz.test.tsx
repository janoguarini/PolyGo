import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactNode } from 'react';
import { Alert } from 'react-native';

import { sampleRows } from '@/features/coach/plan/simulate';
import { coachPlanStrings } from '@/i18n/screens/coachPlan';

import CoachDayScreen from '../coach-day';

const mockRouter = {
  back: jest.fn(),
  replace: jest.fn(),
  dismissTo: jest.fn(),
  canGoBack: () => true,
};
const mockStart = jest.fn();
const mockSeen = jest.fn();
const mockTrack = jest.fn();
const mockLaunch = jest.fn();
jest.mock('expo-router', () => ({
  get router() {
    return mockRouter;
  },
  useLocalSearchParams: () => ({ day: '1' }),
  useIsFocused: () => true,
}));
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: jest.requireActual('react-native').View,
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));
jest.mock('@/lib/supabase', () => ({ requireSupabase: jest.fn() }));
jest.mock('@/lib/analytics', () => ({ track: (...a: unknown[]) => mockTrack(...a) }));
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
jest.mock('@/features/coach/plan/WeekEnd', () => ({ WeekEnd: () => null }));
jest.mock('@/features/coach/plan/DayFinal', () => ({ DayFinal: () => null }));
jest.mock('@/features/coach/plan/flight', () => ({
  ...jest.requireActual('@/features/coach/plan/flight'),
  launch: (...a: unknown[]) => mockLaunch(...a),
}));
jest.mock('@/features/xp/api', () => ({ useXp: () => ({ data: undefined }) }));
jest.mock('@/features/xp/announce', () => ({ suppressXpAnnouncements: () => () => {} }));
jest.mock('@/features/xp/XpRewardCard', () => ({ XpRewardCard: () => null }));
jest.mock('@/features/xp/useLevelUpGate', () => ({
  useLevelUpGate: ({ actions }: { actions: Record<string, () => void> }) => ({
    screen: null,
    guard: (k: string) => actions[k],
  }),
}));
jest.mock('@/features/coach/plan/api', () => ({
  startExtra: jest.fn(),
  startPlan: (request: unknown) => mockStart(request),
  invalidateCoach: jest.fn(),
  useIntroSeen: () => mockSeen,
  useSimulatedHome: () => null,
  useCoachHome: () => ({
    known: { enabled: true, plus: false, trial_remaining: 2, plan: { days: [] } },
  }),
}));
jest.mock('@/features/learning/components/SessionPlayer', () => {
  const { Pressable, Text } = jest.requireActual('react-native');
  return {
    SessionPlayer: (p: { onFinished: (s: unknown) => void; onClose: () => void }) => (
      <>
        <Pressable onPress={() => p.onFinished({ attempts: [] })}>
          <Text>terminar</Text>
        </Pressable>
        <Pressable onPress={p.onClose}>
          <Text>salir</Text>
        </Pressable>
      </>
    ),
  };
});

const t = coachPlanStrings.es;
const plan = { id: 'p1', week: 1, day: 1, kind: 'topic', title: null };
const found = (over: object) => ({
  phase: 'session',
  session_id: 's1',
  reused: false,
  course: { target: 'en', source: 'es' },
  exercises: [{}, {}],
  plan,
  found: { errors: 2, right: 4, of: 6, rows: sampleRows().slice(0, 2), ...over },
});
let client: QueryClient;
const open = async () => {
  mockStart.mockResolvedValueOnce({ phase: 'diagnostic', plan: { exercises: [{}] } });
  await render(
    <QueryClientProvider client={client}>
      <CoachDayScreen />
    </QueryClientProvider>,
  );
  await screen.findByText('terminar');
};
beforeEach(() => {
  jest.clearAllMocks();
  client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity } } });
});

it('después de las 6 preguntas muestra lo que encontró, la marca vista y vuelve al Coach', async () => {
  await open();
  mockStart.mockResolvedValueOnce(found({}));
  await fireEvent.press(screen.getByText('terminar'));
  expect(await screen.findByText(t.introFound)).toBeTruthy();
  expect(mockSeen).toHaveBeenCalledTimes(1);
  expect(mockSeen).toHaveBeenCalledWith('p1');
  // Una de las 2 gratis ya quedó para la sesión que sigue. Ese día empieza al abrirla, no acá.
  expect(mockTrack).toHaveBeenCalledWith('coach_intro_shown', {
    type: 'quiz',
    errors: 2,
    free_left: 1,
    plus: false,
  });
  expect(mockTrack).not.toHaveBeenCalledWith('plan_day_started', expect.anything());
  await fireEvent.press(screen.getByText(t.introCta));
  expect(mockLaunch).toHaveBeenCalledTimes(1);
  expect(mockRouter.dismissTo).toHaveBeenCalledWith('/practice');
});

it('con las 6 bien, festeja', async () => {
  await open();
  mockStart.mockResolvedValueOnce(found({ errors: 0, right: 6, rows: [] }));
  await fireEvent.press(screen.getByText('terminar'));
  expect(await screen.findByText('6 de 6')).toBeTruthy();
  expect(screen.getByText(t.introFresh)).toBeTruthy();
});

it('si sale a mitad de las preguntas, avisa que empieza de nuevo y no gasta una gratis', async () => {
  const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  await open();
  await fireEvent.press(screen.getByText('salir'));
  expect(alert.mock.calls[0]!.slice(0, 2)).toEqual([t.exitQuizTitle, t.exitQuizBody(true)]);
  expect(t.exitQuizBody(true)).not.toBe(t.exitBody(true));
  expect(mockStart).toHaveBeenCalledTimes(1);
});
