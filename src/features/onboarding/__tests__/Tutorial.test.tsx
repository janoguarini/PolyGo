import { act, fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactNode } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { courseByCode as mockCourseByCode } from '@shared/courses';

import { Tutorial } from '../Tutorial';

const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};
const wrapper = ({ children }: { children: ReactNode }) => (
  <SafeAreaProvider initialMetrics={metrics}>{children}</SafeAreaProvider>
);

const mockFinish = jest.fn();
const mockNavigate = jest.fn();
const mockPush = jest.fn();
let mockDone: string | null = null;

jest.mock('expo-router', () => ({
  router: {
    navigate: (...a: unknown[]) => mockNavigate(...a),
    push: (...a: unknown[]) => mockPush(...a),
  },
}));
jest.mock('expo-haptics', () => ({
  selectionAsync: jest.fn(),
  impactAsync: jest.fn(),
  notificationAsync: jest.fn(),
  ImpactFeedbackStyle: {},
  NotificationFeedbackType: {},
}));
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn(), RANKED_VOLUME: 1 }));
jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));
jest.mock('../tour', () => ({
  useFinishTour: () => ({ mutate: mockFinish }),
  useNextLessonId: () => 'leccion-1',
}));
jest.mock('@/features/profile/hooks', () => ({
  useMyProfile: () => ({
    data: {
      profile: { username: 'ana', avatar_id: 'skin-classic', tutorial_completed_at: mockDone },
    },
  }),
}));
jest.mock('@/features/courses/hooks', () => ({ useLanguageStartLevel: () => 'A1' }));
jest.mock('@/features/learning/hooks', () => ({
  useStudyCourse: () => mockCourseByCode('en-from-es'),
  useStudyLanguage: () => undefined,
  useWordPool: () => ({ data: undefined }),
}));
jest.mock('@/features/learning/SessionLanguageProvider', () => ({
  SessionLanguageProvider: ({ children }: { children: ReactNode }) => children,
}));
jest.mock('@/features/battle/arcade/ArcadeStage', () => ({ ArcadeStage: () => null }));

beforeEach(() => {
  jest.useFakeTimers();
  jest.clearAllMocks();
  mockDone = null;
});
afterEach(() => jest.useRealTimers());

/** De cero (A1): antes de jugar se ven las cuatro palabras de la partida. */
const play = async () => {
  await fireEvent.press(screen.getByText('¡Jugar!'));
  for (const text of ['dog', 'perro', 'cat', 'gato', 'house', 'casa', 'sun', 'sol']) {
    expect(screen.getByText(text)).toBeTruthy();
  }
  await fireEvent.press(screen.getByText('¡Listo!'));
};

const wait = (ms: number) => act(async () => void (await jest.advanceTimersByTimeAsync(ms)));

it('partida de 60 s contra un bot, Polys aunque pierda, y el cartel lleva a la lección', async () => {
  await render(<Tutorial userId="u1" />, { wrapper });
  expect(screen.getByText(/juegas contra un bot/)).toBeTruthy();
  await play();
  await wait(64_000);
  expect(screen.getByText('Derrota')).toBeTruthy();
  expect(screen.getByText('+100 Polys de bienvenida')).toBeTruthy();
  expect(mockFinish).not.toHaveBeenCalled();
  await fireEvent.press(screen.getByText('Continuar'));
  await wait(12_000);
  await fireEvent.press(screen.getByText('Empezar lección'));
  expect(mockFinish).toHaveBeenCalledWith(true);
  expect(mockPush).toHaveBeenCalledWith({
    pathname: '/lesson/[id]',
    params: { id: 'leccion-1' },
  });
});

it('«Saltar» en plena partida pasa al cartel; Ranked abre su pestaña', async () => {
  await render(<Tutorial userId="u1" />, { wrapper });
  await play();
  await wait(5_000);
  await fireEvent.press(screen.getByText('Saltar'));
  await wait(12_000);
  await fireEvent.press(screen.getByText('Jugar una Ranked'));
  expect(mockFinish).toHaveBeenCalledWith(false);
  expect(mockNavigate).toHaveBeenCalledWith('/ranked');
});

it('«Ahora no» del cartel cierra el tutorial (con sus Polys) y se queda en el inicio', async () => {
  await render(<Tutorial userId="u1" />, { wrapper });
  await fireEvent.press(screen.getByText('Saltar'));
  await wait(12_000);
  await fireEvent.press(screen.getByText('Ahora no'));
  expect(mockFinish).toHaveBeenCalledWith(false);
  expect(mockPush).not.toHaveBeenCalled();
  expect(mockNavigate).not.toHaveBeenCalled();
});

it('al rehacerlo no promete otra vez las Polys', async () => {
  mockDone = '2026-01-01T00:00:00Z';
  await render(<Tutorial userId="u1" />, { wrapper });
  await play();
  await wait(64_000);
  expect(screen.getByText('Continuar')).toBeTruthy();
  expect(screen.queryByText('+100 Polys de bienvenida')).toBeNull();
});
