import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import CoachDayRoute from '../coach-day';

const mockRouter = {
  replace: jest.fn(),
  back: jest.fn(),
  push: jest.fn(),
  navigate: jest.fn(),
  canGoBack: () => true,
};
jest.mock('expo-router', () => ({
  get router() {
    return mockRouter;
  },
  useLocalSearchParams: () => ({ extra: '1' }),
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
jest.mock('@/features/onboarding/tour', () => ({ useNextLessonId: () => 'leccion-7' }));
jest.mock('@/features/learning/invalidate', () => ({
  invalidateLearningProgress: () => Promise.resolve(),
}));
jest.mock('@/features/coach/plan/simulate', () => ({ simulating: () => false }));
jest.mock('@/features/coach/plan/stage', () => ({ useCoachStage: () => undefined }));
jest.mock('@/features/coach/plan/WeekEnd', () => ({ WeekEnd: () => null }));
jest.mock('@/features/xp/api', () => ({ useXp: () => ({ data: undefined }) }));
jest.mock('@/features/xp/announce', () => ({ suppressXpAnnouncements: () => () => {} }));
jest.mock('@/features/xp/XpRewardCard', () => ({ XpRewardCard: () => null }));
jest.mock('@/features/xp/useLevelUpGate', () => ({
  useLevelUpGate: ({ actions }: { actions: Record<string, () => void> }) => ({
    screen: null,
    guard: (k: string) => actions[k],
  }),
}));

const mockExtra = jest.fn();
jest.mock('@/features/coach/patterns', () => ({
  CoachPatternsError: class CoachPatternsError extends Error {
    code: string;
    constructor(errorCode: string) {
      super(errorCode);
      this.code = errorCode;
    }
  },
}));
jest.mock('@/features/coach/plan/api', () => ({
  startExtra: (id: string) => mockExtra(id),
  startPlan: jest.fn(),
  invalidateCoach: jest.fn(),
  useCoachHome: () => ({ data: { enabled: true, plus: true, plan: { days: [] } } }),
}));
jest.mock('@/features/coach/coachFinish', () => ({
  ...jest.requireActual('@/features/coach/coachFinish'),
  finishCoachSession: () => Promise.resolve({ saved: true }),
}));
jest.mock('@/features/coach/plan/DayFinal', () => {
  const { Pressable, Text } = jest.requireActual('react-native');
  return {
    DayFinal: ({ extra, onMore }: { extra: boolean; onMore?: () => void }) => (
      <>
        <Text>{extra ? 'final extra' : 'final del día'}</Text>
        {onMore ? (
          <Pressable onPress={onMore}>
            <Text>más</Text>
          </Pressable>
        ) : null}
      </>
    ),
  };
});
jest.mock('@/features/learning/components/SessionPlayer', () => {
  const { Pressable, Text } = jest.requireActual('react-native');
  return {
    SessionPlayer: ({ onFinished }: { onFinished: (s: unknown) => void }) => (
      <Pressable onPress={() => onFinished({ attempts: [] })}>
        <Text>terminar</Text>
      </Pressable>
    ),
  };
});

const COUNTS = { to_train: 5, got_it: 0, mastered: 0, from_ranked: 0, from_lessons: 5 };
const SESSION = {
  session_id: 's1',
  reused: false,
  phase: 'session',
  extra: true,
  course: { target: 'en', source: 'es' },
  exercises: [],
  items: {},
  topics: {},
  topicOf: {},
  counts: COUNTS,
  topicKey: null,
  plan: { id: 'p', week: 1, day: 1, kind: 'mistakes', title: null },
  review: null,
};
const { CoachPatternsError } = jest.requireMock('@/features/coach/patterns');

const client = new QueryClient();
const show = () =>
  render(<CoachDayRoute />, {
    wrapper: ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    ),
  });
beforeEach(() => jest.clearAllMocks());
afterAll(() => client.clear());

it('hace la sesión y desde el final se puede empezar otra', async () => {
  mockExtra.mockResolvedValue(SESSION);
  await show();
  await fireEvent.press(await screen.findByText('terminar'));
  expect(await screen.findByText('final extra')).toBeTruthy();
  await fireEvent.press(await screen.findByText('más'));
  expect(mockRouter.replace).toHaveBeenCalledWith({
    pathname: '/coach-day',
    params: { extra: expect.any(String) },
  });
});

it('sin errores que repasar, lleva a su próxima lección', async () => {
  mockExtra.mockResolvedValue({ phase: 'none' });
  await show();
  expect(await screen.findByText('Ya repasaste bastante por hoy')).toBeTruthy();
  await fireEvent.press(screen.getByText('Ir a mi próxima lección'));
  expect(mockRouter.replace).toHaveBeenCalledWith({
    pathname: '/lesson/[id]',
    params: { id: 'leccion-7' },
  });
});

it('si Plus venció, a Plus; si el día no está hecho, vuelve', async () => {
  mockExtra.mockRejectedValue(new CoachPatternsError('plus_only'));
  await show();
  await waitFor(() =>
    expect(mockRouter.replace).toHaveBeenCalledWith(
      expect.objectContaining({ params: { source: 'coach_continue_today' } }),
    ),
  );
  mockExtra.mockRejectedValue(new CoachPatternsError('plan_pending'));
  await show();
  await waitFor(() => expect(mockRouter.back).toHaveBeenCalled());
});
