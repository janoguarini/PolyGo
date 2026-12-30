import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import CoachDayRoute from '../coach-day';

const mockRouter = {
  dismissTo: jest.fn(),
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
let mockLesson: string | undefined;
jest.mock('@/features/onboarding/tour', () => ({ useNextLessonId: () => mockLesson }));
jest.mock('@/features/learning/hooks', () => ({ useCurriculum: () => ({ data: {} }) }));
jest.mock('@/features/learning/invalidate', () => ({
  invalidateLearningProgress: () => Promise.resolve(),
}));
jest.mock('@/features/coach/plan/simulate', () => ({
  simulating: () => false,
  simulatedAsk: () => false,
}));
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
let mockLeft: 'errors' | 'words' | null = 'errors';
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
  startExtra: (...a: unknown[]) => mockExtra(...a),
  startPlan: jest.fn(),
  invalidateCoach: jest.fn(),
  useIntroSeen: () => jest.fn(),
  useCoachHome: () => ({
    known: { enabled: true, plus: true, plan: { days: [] }, extra: mockLeft },
  }),
}));
jest.mock('@/features/coach/coachFinish', () => ({
  ...jest.requireActual('@/features/coach/coachFinish'),
  finishCoachSession: () => Promise.resolve({ saved: true }),
}));
jest.mock('@/features/coach/plan/DayFinal', () => {
  const { Pressable, Text } = jest.requireActual('react-native');
  return {
    DayFinal: ({
      extra,
      onMore,
      moreLabel,
    }: {
      extra: boolean;
      onMore?: () => void;
      moreLabel: string;
    }) => (
      <>
        <Text>{extra ? 'final extra' : 'final del día'}</Text>
        {onMore ? (
          <Pressable onPress={onMore}>
            <Text>{moreLabel}</Text>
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
beforeEach(() => {
  jest.clearAllMocks();
  mockLesson = 'leccion-7';
  mockLeft = 'errors';
});
afterAll(() => client.clear());

it('hace la sesión y desde el final se puede empezar otra', async () => {
  mockExtra.mockResolvedValue(SESSION);
  await show();
  await fireEvent.press(await screen.findByText('terminar'));
  expect(await screen.findByText('final extra')).toBeTruthy();
  await fireEvent.press(await screen.findByText('Seguir entrenando'));
  // Con su nivel: desde ahí busca las palabras nuevas.
  expect(mockExtra).toHaveBeenCalledWith(expect.any(String), 'A1');
  expect(mockRouter.replace).toHaveBeenCalledWith({
    pathname: '/coach-day',
    params: { extra: expect.any(String) },
  });
});

it('si ya no queda nada para hoy, el final sigue con su próxima lección', async () => {
  mockLeft = null;
  mockExtra.mockResolvedValue(SESSION);
  await show();
  await fireEvent.press(await screen.findByText('terminar'));
  await fireEvent.press(await screen.findByText('Sigue con tu próxima lección'));
  expect(mockRouter.replace).toHaveBeenCalledWith({
    pathname: '/lesson/[id]',
    params: { id: 'leccion-7' },
  });
});

it('con el curso terminado, a Práctica libre', async () => {
  mockLesson = undefined;
  mockExtra.mockResolvedValue({ phase: 'none' });
  await show();
  await fireEvent.press(await screen.findByText('Práctica libre'));
  expect(mockRouter.replace).toHaveBeenCalledWith({
    pathname: '/review',
    params: { mode: 'practice' },
  });
});

it('sin errores ni palabras nuevas, lleva a su próxima lección', async () => {
  mockExtra.mockResolvedValue({ phase: 'none' });
  await show();
  expect(await screen.findByText('Ya repasaste bastante por hoy')).toBeTruthy();
  await fireEvent.press(screen.getByText('Sigue con tu próxima lección'));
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
  await waitFor(() => expect(mockRouter.dismissTo).toHaveBeenCalledWith('/practice'));
});
