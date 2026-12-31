import { fireEvent, render, screen } from '@testing-library/react-native';

import type { Exercise } from '@shared/exercises';

import SkipLevelScreen from '../skip-level/[level]';

const mockBack = jest.fn();
const mockMutate = jest.fn();
const mockGoToLearn = jest.fn();
const mockPay = jest.fn();
let mockCanStart = true;
let mockPaying = false;
let mockSkip = { isPending: false, isError: false };
let mockUnits: { id: string; level: string }[] = [];

jest.mock('expo-router', () => ({
  router: { back: () => mockBack() },
  useLocalSearchParams: () => ({ level: 'A1' }),
}));
jest.mock('expo-haptics', () => ({
  notificationAsync: jest.fn(),
  selectionAsync: jest.fn(),
  NotificationFeedbackType: { Success: 'success', Error: 'error' },
}));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return {
    SafeAreaView: View,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  };
});
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn() }));
jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));
jest.mock('@/features/learning/speech', () => ({
  speak: jest.fn(),
  stopSpeaking: jest.fn(),
  speakDialogue: jest.fn(() => jest.fn()),
  spokenText: (text: string) => text,
  useSpeechLanguage: jest.fn(),
}));
jest.mock('@/features/learning/SessionLanguageProvider', () => ({
  SessionLanguageProvider: ({ children }: { children: React.ReactNode }) => children,
}));
jest.mock('@/features/learning/hooks', () => ({
  useStudyCourse: () => ({ code: 'en-from-es' }),
  useCurriculum: () => ({ data: { units: mockUnits }, isError: false }),
}));
jest.mock('@/features/placement/navigation', () => ({ goToLearn: () => mockGoToLearn() }));
jest.mock('@/features/plus/api', () => ({
  useEnergy: () => ({ view: { canStartLesson: mockCanStart }, isError: false }),
}));
jest.mock('@/features/plus/components/NoEnergyState', () => {
  const { Text } = jest.requireActual('react-native');
  return { NoEnergyState: () => <Text>SIN ENERGÍA</Text> };
});
jest.mock('@/features/skip-level/hooks', () => ({
  usePaySkipAttempt: () => ({
    mutate: mockPay,
    isPending: mockPaying,
    isError: false,
    reset: jest.fn(),
  }),
  useSkipQuestions: (_course: string, units: unknown) => ({
    data: units ? mockQuestions : undefined,
    isError: false,
  }),
  useSkipLevel: () => ({ mutate: mockMutate, ...mockSkip }),
}));

const mockQuestions: Exercise[] = Array.from({ length: 12 }, (_, i) => ({
  id: `q${i}`,
  lessonId: 'a1-u01-l01',
  position: i,
  type: 'translation_choice',
  skill: 'vocabulary',
  prompt: 'Elige',
  payload: { type: 'translation_choice', word: `word${i}`, options: ['bien', 'mal', 'otra'] },
  answer: 'bien',
  acceptedAnswers: [],
  explanation: null,
  difficulty: 1,
  recommendedSeconds: 10,
  wordIds: [],
}));

async function answer(correct: boolean) {
  await fireEvent.press(screen.getByRole('radio', { name: correct ? 'bien' : 'mal' }));
  await fireEvent.press(screen.getByRole('button', { name: 'Comprobar' }));
  await fireEvent.press(screen.getByRole('button', { name: /^(Siguiente|Ver mi resultado)$/ }));
}

beforeEach(() => {
  jest.clearAllMocks();
  mockCanStart = true;
  mockPaying = false;
  mockPay.mockImplementation((_id, { onSuccess }) => onSuccess());
  mockSkip = { isPending: false, isError: false };
  mockUnits = [
    { id: 'a1-u01', level: 'A1' },
    { id: 'a2-u01', level: 'A2' },
  ];
});

it('aprobar con 2 errores permite pasar a A2, y recién ahí guarda', async () => {
  await render(<SkipLevelScreen />);
  await fireEvent.press(screen.getByRole('button', { name: 'Empezar la prueba' }));
  for (let i = 0; i < 12; i++) await answer(i > 1);

  expect(screen.getByText('¡Aprobaste!')).toBeTruthy();
  expect(screen.getByText('10 de 12 correctas')).toBeTruthy();
  expect(mockMutate).not.toHaveBeenCalled();

  await fireEvent.press(screen.getByRole('button', { name: 'Pasar a A2' }));
  expect(mockMutate.mock.calls[0][0]).toEqual({ courseCode: 'en-from-es', level: 'A2' });
  mockMutate.mock.calls[0][1].onSuccess();
  expect(mockGoToLearn).toHaveBeenCalled();
});

it('al tercer error termina: se puede reintentar pero no pasar', async () => {
  await render(<SkipLevelScreen />);
  await fireEvent.press(screen.getByRole('button', { name: 'Empezar la prueba' }));
  for (let left = 3; left > 0; left--) {
    expect(
      screen.getByLabelText(left === 1 ? 'Te queda 1 corazón' : `Te quedan ${left} corazones`),
    ).toBeTruthy();
    await answer(false);
  }

  expect(screen.getByText('Todavía no')).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'Pasar a A2' })).toBeNull();
  await fireEvent.press(screen.getByRole('button', { name: 'Intentar otra vez' }));
  // El reintento es otro intento: se cobra aparte.
  await fireEvent.press(screen.getByRole('button', { name: 'Empezar la prueba' }));
  expect(screen.getByText('Pregunta 1')).toBeTruthy();
  expect(mockPay).toHaveBeenCalledTimes(2);
  expect(mockPay.mock.calls[0][0]).not.toBe(mockPay.mock.calls[1][0]);
});

it('no empieza hasta cobrar la energía; sin energía no hay prueba', async () => {
  mockPay.mockImplementation(() => {});
  const view = await render(<SkipLevelScreen />);
  await fireEvent.press(screen.getByRole('button', { name: 'Empezar la prueba' }));
  expect(screen.queryByText('Pregunta 1')).toBeNull();

  mockCanStart = false;
  await view.rerender(<SkipLevelScreen />);
  expect(screen.getByText('SIN ENERGÍA')).toBeTruthy();
});

it('mientras se cobra la última energía no aparece «sin energía»', async () => {
  mockPaying = true;
  mockCanStart = false;
  await render(<SkipLevelScreen />);
  expect(screen.queryByText('SIN ENERGÍA')).toBeNull();
});

it('gastar la última energía no corta la prueba ya empezada', async () => {
  const view = await render(<SkipLevelScreen />);
  await fireEvent.press(screen.getByRole('button', { name: 'Empezar la prueba' }));
  mockCanStart = false;
  await view.rerender(<SkipLevelScreen />);
  expect(screen.getByText('Pregunta 1')).toBeTruthy();
});

it('sin nivel siguiente no hay prueba', async () => {
  mockUnits = [{ id: 'a1-u01', level: 'A1' }];
  await render(<SkipLevelScreen />);
  expect(screen.getByText('Esta prueba no está disponible ahora.')).toBeTruthy();
});
