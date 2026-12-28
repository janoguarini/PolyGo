import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { __setInterfaceLanguageForTests } from '@/i18n';

import CoachSessionRoute from '../coach-session';

jest.mock('@/lib/supabase', () => ({ requireSupabase: jest.fn() }));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } } }),
}));
jest.mock('expo-haptics', () => ({
  notificationAsync: jest.fn().mockResolvedValue(undefined),
  selectionAsync: jest.fn(),
  NotificationFeedbackType: { Success: 'success' },
}));
jest.mock('expo-router', () => ({ router: { replace: jest.fn(), back: jest.fn() } }));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return {
    SafeAreaView: View,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  };
});
jest.mock('@/features/learning/SessionLanguageProvider', () => ({
  SessionLanguageProvider: ({ children }: { children: ReactNode }) => children,
}));
jest.mock('@/features/courses/hooks', () => ({ useLanguageStartLevel: () => 'A1' }));
jest.mock('@/design-system/components/Mascot', () => ({ Mascot: () => null }));
jest.mock('@/features/coach/PatternCard', () => ({ PatternCard: () => null }));
jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));
jest.mock('@/features/learning/random', () => ({ uuid: () => 'sess-1' }));

const mockStart = jest.fn();
const mockFinish = jest.fn().mockResolvedValue(undefined);
jest.mock('@/features/coach/patterns', () => {
  class CoachPatternsError extends Error {
    code: string;
    constructor(errorCode: string) {
      super(errorCode);
      this.code = errorCode;
    }
  }
  return {
    CoachPatternsError,
    startCoachSession: (...args: unknown[]) => mockStart(...args),
    patternCourse: () => ({ target: 'en', source: 'es' }),
    useCoachPatterns: () => mockPatterns,
  };
});
const mockPatterns = { data: { supported: true, patterns: [] }, isError: false };
jest.mock('@/features/coach/coachFinish', () => ({
  ...jest.requireActual('@/features/coach/coachFinish'),
  finishCoachSession: (...args: unknown[]) => mockFinish(...args),
}));
// El reproductor: un botón que termina con todo bien de entrada.
jest.mock('@/features/learning/components/SessionPlayer', () => {
  const { Pressable, Text } = jest.requireActual('react-native');
  return {
    SessionPlayer: ({
      exercises,
      onFinished,
    }: {
      exercises: { id: string }[];
      onFinished: (s: unknown) => void;
    }) => (
      <Pressable
        onPress={() =>
          onFinished({
            attempts: exercises.map((e) => ({
              exerciseId: e.id,
              answer: '',
              response: { kind: 'option', value: 'x' },
              correct: true,
              firstTry: true,
              responseMs: 1,
            })),
          })
        }
      >
        <Text>{`player:${exercises.map((e) => e.id).join()}`}</Text>
      </Pressable>
    ),
  };
});

const { router } = jest.requireMock('expo-router') as {
  router: { replace: jest.Mock; back: jest.Mock };
};
const diagnostic = {
  phase: 'diagnostic',
  session_id: 'sess-1',
  base: [],
  plan: {
    course: { target: 'en', source: 'es' },
    level: 'A1',
    exercises: [{ id: 'd1' }, { id: 'd2' }],
    sentences: [],
    patternOf: {},
  },
};
const session = {
  phase: 'session',
  session_id: 'sess-1',
  free: true,
  reused: false,
  patterns: [{ key: 'en.too', pattern: 'en.too', title: 'too', explain: '', count: 2, pair: null }],
  exercises: [{ id: 'e1' }, { id: 'e2' }],
  patternOf: { e1: 'en.too', e2: 'en.too' },
  badges: {},
  rankedOf: {},
  rankedTitle: '',
};
const answers = ['d1', 'd2'].map((exerciseId) => ({
  exerciseId,
  correct: true,
  response: { kind: 'option', value: 'x' },
}));
const request = { sessionId: 'sess-1', kind: 'patterns', level: 'A1', diagnostic: undefined };

function wrapper({ children }: { children: ReactNode }) {
  return <QueryClientProvider client={new QueryClient()}>{children}</QueryClientProvider>;
}

beforeEach(() => {
  __setInterfaceLanguageForTests('es');
  jest.clearAllMocks();
  mockStart.mockReset();
});

describe('sesión del Coach', () => {
  it('pide la sesión, la practica y guarda el resultado una vez', async () => {
    mockStart.mockResolvedValue(session);
    await render(<CoachSessionRoute />, { wrapper });
    await fireEvent.press(await screen.findByText('Entrenarlo ahora'));
    await fireEvent.press(await screen.findByText('player:e1,e2'));
    expect(await screen.findByText('Hoy: 2 de 2 bien')).toBeTruthy();
    expect(mockStart).toHaveBeenCalledTimes(1);
    expect(mockFinish).toHaveBeenCalledTimes(1);
    expect(mockFinish.mock.calls[0][1]).toMatchObject({
      sessionId: 'sess-1',
      results: [
        { id: 'e1', first: true, solved: true },
        { id: 'e2', first: true, solved: true },
      ],
    });
  });

  it('se corta la conexión tras el diagnóstico: reintentar manda el mismo id y las respuestas', async () => {
    mockStart
      .mockResolvedValueOnce(diagnostic)
      .mockRejectedValueOnce(new Error('sin red'))
      .mockResolvedValueOnce(session);
    await render(<CoachSessionRoute />, { wrapper });
    await fireEvent.press(await screen.findByText('player:d1,d2'));
    await fireEvent.press(await screen.findByText('Reintentar'));
    expect(await screen.findByText('Entrenarlo ahora')).toBeTruthy();
    expect(mockStart.mock.calls.map(([r]) => r)).toEqual([
      request,
      { ...request, diagnostic: answers },
      { ...request, diagnostic: answers },
    ]);
  });

  it('diagnóstico sin errores: felicita y avisa al servidor para la racha', async () => {
    mockStart
      .mockResolvedValueOnce(diagnostic)
      .mockResolvedValueOnce({ ...session, phase: 'clean', patterns: [], exercises: [] });
    await render(<CoachSessionRoute />, { wrapper });
    await fireEvent.press(await screen.findByText('player:d1,d2'));
    expect(await screen.findByText('¡Vas impecable!')).toBeTruthy();
    expect(mockFinish).toHaveBeenCalledWith('u1', expect.objectContaining({ results: [] }));
  });

  it('sólo errores de Ranked: directo a practicar', async () => {
    mockStart.mockResolvedValue({ ...session, patterns: [] });
    await render(<CoachSessionRoute />, { wrapper });
    expect(await screen.findByText('player:e1,e2')).toBeTruthy();
  });

  it('sin sesiones gratis: a Plus', async () => {
    const { CoachPatternsError } = jest.requireMock('@/features/coach/patterns') as {
      CoachPatternsError: new (code: string) => Error;
    };
    mockStart.mockRejectedValue(new CoachPatternsError('coach_trial_exhausted'));
    await render(<CoachSessionRoute />, { wrapper });
    await screen.findByText('Preparando tu sesión…');
    expect(router.replace).toHaveBeenCalledWith({
      pathname: '/plus',
      params: { source: 'coach_session' },
    });
    expect(mockFinish).not.toHaveBeenCalled();
  });
});
