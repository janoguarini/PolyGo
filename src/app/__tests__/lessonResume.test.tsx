import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { Alert } from 'react-native';

import type { Exercise } from '@shared/exercises';

import { __resetLessonsInProgress } from '@/features/learning/lessonResume';
import { __setInterfaceLanguageForTests } from '@/i18n';

import LessonScreen from '../lesson/[id]';

/** Salir de una lección y volver a entrar, con la app abierta: sigue donde estaba. El reproductor es el de verdad. */

const mockTrack = jest.fn();
const mockSubmit = jest.fn();
const mockBack = jest.fn();
let mockUser = 'u1';
let mockVersion = 1;
const mockSessions: string[] = [];
const mockExercise = (id: string): Exercise => ({
  id,
  lessonId: null,
  position: 1,
  type: 'translation_choice',
  skill: 'vocabulary',
  prompt: `Pregunta ${id}`,
  payload: { type: 'translation_choice', word: 'ciao', options: ['hola', 'chau'] },
  answer: 'hola',
  acceptedAnswers: [],
  explanation: null,
  difficulty: 1,
  recommendedSeconds: 20,
  wordIds: [],
});
const mockContent = {
  data: {
    lesson: { id: 'l', title: 'L', takeaways: [] },
    exercises: ['A', 'B', 'C'].map(mockExercise),
    words: {},
  },
  isPending: false,
  isError: false,
  refetch: jest.fn(),
};
const mockPending = { data: undefined, isPending: true, isError: false };

jest.mock('@/features/coach/plan/LessonCoachNotice', () => ({ useLessonCoachNotice: () => null }));
jest.mock('expo-router', () => ({
  router: { back: () => mockBack() },
  useLocalSearchParams: () => ({ id: 'a1-u01-l01' }),
}));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return {
    SafeAreaView: View,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  };
});
jest.mock('@tanstack/react-query', () => ({
  useQueryClient: () => ({ getQueryData: () => undefined }),
}));
jest.mock('@/features/learning/lessonSaves', () => ({
  useHasUnsavedLesson: () => false,
  useLastSaveOf: () => undefined,
  useLessonSave: () => undefined,
  useOnline: () => true,
}));
jest.mock('@/lib/analytics', () => ({ track: (...a: unknown[]) => mockTrack(...a) }));
jest.mock('@/lib/metaEvents', () => ({ metaFirstLesson: jest.fn() }));
jest.mock('@/features/ads', () => ({ withPacedAd: jest.fn() }));
jest.mock('@/features/ads/AdActivity', () => ({ AdActivityRecorder: () => null }));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: mockUser } } }),
}));
jest.mock('@/features/cosmetics/affordable', () => ({ useAffordableNotice: () => null }));
jest.mock('@/features/cosmetics/AffordableNotice', () => ({ AffordableNotice: () => null }));
jest.mock('@/features/learning/dailyLoop', () => ({ useDailyLoop: () => null }));
jest.mock('@/features/learning/hooks', () => ({
  useCurriculum: () => mockPending,
  lessonPresentationQuery: () => ({ queryKey: [] }),
  learningKeys: { lesson: () => [], summary: () => [] },
  useLessonContent: () => mockContent,
  useLessonPresentation: (session: string) => {
    mockSessions.push(session);
    return { data: mockVersion, isPending: false, isError: false, refetch: jest.fn() };
  },
  useSeenWordIds: () => mockPending,
  useSubmitSession: () => ({ mutate: mockSubmit }),
}));
jest.mock('@/features/learning/presentation', () => ({
  matchPresentations: (v: number) => (v === 1 ? { byExercise: new Map(), shownOptions: {} } : null),
  toGradedAttempts: () => [],
}));
jest.mock('@/features/reminders/practiceLog', () => ({ recordPractice: jest.fn() }));
jest.mock('@/features/learning/speech', () => ({ speak: jest.fn(), stopSpeaking: jest.fn() }));
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn(), playCorrectRising: jest.fn() }));
jest.mock('@/features/learning/components/SessionResults', () => ({ SessionResults: () => null }));
jest.mock('@/features/learning/components/WritingPracticeCard', () => ({
  WritingPracticeCard: () => null,
}));
jest.mock('@/features/learning/lessonWarmup', () => ({
  takeWarmSession: () => undefined,
  WarmLesson: () => null,
}));
jest.mock('@/features/learning/SessionLanguageProvider', () => ({
  SessionLanguageProvider: ({ children }: { children: React.ReactNode }) => children,
}));
jest.mock('@/features/learning/useCelebrationGate', () => ({
  useCelebrationGate: () => ({ guard: (action: () => void) => action }),
}));
jest.mock('@/features/plus/api', () => ({
  useEnergy: () => ({ view: { canStartLesson: true }, isError: false }),
}));
jest.mock('@/features/plus/components/NoEnergyState', () => ({ NoEnergyState: () => null }));
jest.mock('@/features/polys/instantLessonPolys', () => ({ grantLessonPolysInstantly: jest.fn() }));
jest.mock('@/features/starChests/api', () => ({ useStarChests: () => ({ data: null }) }));
jest.mock('@/features/starChests/StarChestOpener', () => ({ StarChestOpener: () => null }));
jest.mock('@/features/starChests/LessonStarsRow', () => ({ LessonStarsRow: () => null }));
jest.mock('@/features/xp/api', () => ({ useXp: () => ({ data: undefined }) }));
jest.mock('@/features/xp/repeatsToday', () => ({ useLessonRepeatsToday: () => 0 }));
jest.mock('@/features/xp/XpRewardCard', () => ({ XpRewardCard: () => null }));
jest.mock('@/features/xp/useLevelUpGate', () => ({ useLevelUpGate: () => ({}) }));

const T0 = Date.parse('2027-01-01T12:00:00Z');
let view: Awaited<ReturnType<typeof render>>;
const enter = async () => {
  view = await render(<LessonScreen />);
};
const press = (name: RegExp) => fireEvent.press(screen.getByRole('button', { name }));
/** Elige una opción y comprueba; deja la corrección a la vista. */
const answer = async (option: 'hola' | 'chau') => {
  await fireEvent.press(screen.getByText(option));
  await press(/Comprobar/);
};
const wait = (ms: number) => act(() => jest.advanceTimersByTimeAsync(ms));

beforeEach(() => {
  jest.useFakeTimers({ now: T0 });
  jest.clearAllMocks();
  __setInterfaceLanguageForTests('es');
  __resetLessonsInProgress();
  mockUser = 'u1';
  mockVersion = 1;
  mockSessions.length = 0;
});
afterEach(() => jest.useRealTimers());

it('sigue donde quedó, con la misma sesión, y se guarda una vez con todo lo contestado', async () => {
  await enter();
  await wait(10_000);
  await answer('chau');
  await press(/Continuar/);
  await answer('hola');
  const session = mockSessions[0];
  // Sale con la corrección a la vista: esa respuesta también cuenta.
  await view.unmount();
  await wait(4 * 3600_000);

  await enter();
  expect(mockSessions.at(-1)).toBe(session);
  expect(screen.getByText('Pregunta C')).toBeTruthy();
  await answer('hola');
  await press(/Continuar/);
  // El error del principio vuelve al final, como siempre.
  expect(screen.getByText('Pregunta A')).toBeTruthy();
  await answer('hola');
  await press(/Continuar/);

  expect(mockSubmit).toHaveBeenCalledTimes(1);
  const sent = mockSubmit.mock.calls[0]![0];
  expect(sent.sessionId).toBe(session);
  expect(
    sent.attempts.map((a: { exerciseId: string; correct: boolean; firstTry: boolean }) => [
      a.exerciseId,
      a.correct,
      a.firstTry,
    ]),
  ).toEqual([
    ['A', false, true],
    ['B', true, true],
    ['C', true, true],
    ['A', true, false],
  ]);
  // Las 4 horas afuera no cuentan: si no, el servidor la rechazaría por vieja.
  expect(Date.now() - sent.startedAt.getTime()).toBeLessThan(60_000);
  const names = mockTrack.mock.calls.map(([e]) => e);
  expect(names.filter((e) => e === 'lesson_started')).toHaveLength(1);

  // Terminada: al repetirla arranca de cero, con otra sesión.
  await view.unmount();
  await enter();
  expect(screen.getByText('Pregunta A')).toBeTruthy();
  expect(mockSessions.at(-1)).not.toBe(session);
});

it('otra cuenta, o la app cerrada por completo: de cero', async () => {
  await enter();
  await answer('hola');
  await view.unmount();
  mockUser = 'u2';
  await enter();
  expect(screen.getByText('Pregunta A')).toBeTruthy();
  await view.unmount();
  mockUser = 'u1';
  await enter();
  expect(screen.getByText('Pregunta B')).toBeTruthy();
  await view.unmount();
  __resetLessonsInProgress();
  await enter();
  expect(screen.getByText('Pregunta A')).toBeTruthy();
});

it('si el contenido cambió mientras tanto, no queda trabada: la próxima vez arranca de cero', async () => {
  await enter();
  await answer('hola');
  await view.unmount();
  mockVersion = 2;
  await enter();
  expect(screen.queryByText(/^Pregunta/)).toBeNull();
  await view.unmount();
  mockVersion = 1;
  await enter();
  expect(screen.getByText('Pregunta A')).toBeTruthy();
});

it('al salir avisa que puede seguir después', async () => {
  const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  await enter();
  await press(/Salir|Cerrar/);
  expect(alert.mock.calls[0]![1]).toBe(
    'Puedes seguir donde la dejaste mientras no cierres la app.',
  );
});
