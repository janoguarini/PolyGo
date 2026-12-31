import { act, fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactNode } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { courseByCode as mockCourseByCode } from '@shared/courses';

import { __forgetPushHistory, loadPushHistory } from '@/features/push/history';
import { track } from '@/lib/analytics';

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
let mockCourse = 'en-from-es';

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
  useStudyCourse: () => mockCourseByCode(mockCourse),
  useStudyLanguage: () => undefined,
  useWordPool: () => ({ data: undefined }),
}));
jest.mock('@/features/learning/SessionLanguageProvider', () => ({
  SessionLanguageProvider: ({ children }: { children: ReactNode }) => children,
}));
const mockStore = new Map<string, string>();
jest.mock('@/lib/installFile', () => ({
  installedAt: async () => 0,
  readInstallFile: async (k: string) => JSON.parse(mockStore.get(k) ?? 'null'),
  writeInstallFile: async (k: string, v: unknown) => void mockStore.set(k, JSON.stringify(v)),
}));
jest.mock('expo-notifications', () => ({
  AndroidImportance: { DEFAULT: 3, HIGH: 4 },
  getPermissionsAsync: async () => ({ granted: mockGranted, canAskAgain: true }),
}));
let mockGranted = false;
let mockVariant: string | null = null;
const mockEligible = jest.fn();
jest.mock('@/features/experiments', () => ({
  EXPERIMENTS: { signupPermission: 'permiso-al-registro' },
  useExperiment: (_: string, eligible: boolean | null) => {
    mockEligible(eligible);
    return { variant: eligible ? mockVariant : null };
  },
}));
const mockSave = jest.fn();
jest.mock('@/features/reminders/hooks', () => ({
  useSaveReminderPrefs: () => async (p: unknown) => mockSave(p),
}));
const mockRequest = jest.fn();
jest.mock('@/features/reminders/notifications', () => ({
  remindersSupported: true,
  requestReminderPermission: async () => mockRequest(),
}));
jest.mock('@/lib/secureStorage', () => ({
  deviceStorage: { getItem: async () => null, setItem: async () => {} },
}));
jest.mock('@/features/battle/arcade/ArcadeStage', () => ({ ArcadeStage: () => null }));

beforeEach(() => {
  jest.useFakeTimers();
  jest.clearAllMocks();
  mockDone = null;
  mockCourse = 'en-from-es';
  mockStore.clear();
  __forgetPushHistory();
  mockGranted = false;
  mockVariant = null;
  mockRequest.mockReturnValue('granted');
});
afterEach(() => jest.useRealTimers());

const play = () => fireEvent.press(screen.getByText('¡Jugar!'));
const about = { content: 'bronze3', course: 'en-from-es', level: 'A1' };

const wait = (ms: number) => act(async () => void (await jest.advanceTimersByTimeAsync(ms)));

it('partida de 60 s contra un bot, Polys aunque pierda, y el cartel lleva a la lección', async () => {
  await render(<Tutorial userId="u1" />, { wrapper });
  expect(screen.getByText(/juegas contra un bot/)).toBeTruthy();
  await play();
  await wait(64_000);
  expect(screen.getByText('Derrota')).toBeTruthy();
  expect(track).toHaveBeenCalledWith('trial_match_started', about);
  expect(track).toHaveBeenCalledWith(
    'trial_match_finished',
    expect.objectContaining({ ...about, outcome: 'loss', answered: 0 }),
  );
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
  await wait(3_000 + 5_000);
  await fireEvent.press(screen.getByText('Saltar'));
  expect(track).toHaveBeenCalledWith('trial_match_skipped', {
    ...about,
    when: 'playing',
    seconds: 5,
  });
  await wait(12_000);
  await fireEvent.press(screen.getByText('Jugar una Ranked'));
  expect(mockFinish).toHaveBeenCalledWith(false);
  expect(mockNavigate).toHaveBeenCalledWith('/ranked');
});

it('saltarla antes de empezar, también en la cuenta regresiva, se cuenta desde que se abrió', async () => {
  await render(<Tutorial userId="u1" />, { wrapper });
  await wait(4_000);
  await play();
  await wait(2_000);
  await fireEvent.press(screen.getByText('Saltar'));
  expect(track).toHaveBeenCalledWith('trial_match_skipped', {
    ...about,
    when: 'before',
    seconds: 6,
  });
  await wait(70_000);
  expect(track).not.toHaveBeenCalledWith('trial_match_finished', expect.anything());
});

it.each(['de-from-es', 'ja-from-es'])('%s: el cartel también ofrece la Ranked', async (code) => {
  mockCourse = code;
  await render(<Tutorial userId="u1" />, { wrapper });
  await fireEvent.press(screen.getByText('Saltar'));
  await wait(12_000);
  expect(screen.getByText('Empezar lección')).toBeTruthy();
  expect(screen.getByText('Jugar una Ranked')).toBeTruthy();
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

describe('prueba «permiso-al-registro»', () => {
  const ASK = '¿A qué hora vas a defender tu racha?';
  const skip = async () => {
    await render(<Tutorial userId="u1" />, { wrapper });
    await wait(10);
    await fireEvent.press(screen.getByText('Saltar'));
    await wait(10);
  };

  it('elegir guarda la hora, después abre el permiso y sigue con el cartel', async () => {
    mockVariant = 'test';
    const order: string[] = [];
    mockSave.mockImplementation(() => order.push('hora'));
    mockRequest.mockImplementation(() => (order.push('permiso'), 'denied'));
    await skip();
    expect(screen.getByText(ASK)).toBeTruthy();
    await fireEvent.press(screen.getByText('Tarde'));
    await wait(10);
    expect(order).toEqual(['hora', 'permiso']);
    expect(mockSave).toHaveBeenCalledWith({ enabled: true, hour: 18, minute: 0, chosen: true });
    expect(track).toHaveBeenCalledWith('push_permission', {
      result: 'denied',
      source: 'signup',
      hour: 18,
    });
    expect(screen.queryByText(ASK)).toBeNull();
    await wait(12_000);
    expect(screen.getByText('Empezar lección')).toBeTruthy();
  });

  it('«Ahora no» no gasta el permiso y cuenta una vez', async () => {
    mockVariant = 'test';
    await skip();
    await fireEvent.press(screen.getByText('Ahora no'));
    await wait(10);
    expect(mockRequest).not.toHaveBeenCalled();
    expect(await loadPushHistory()).toMatchObject({ times: 1, deniedAt: null });
    expect(screen.queryByText(ASK)).toBeNull();
  });

  it('no aparece sin la prueba, con el permiso dado ni al rehacer el tutorial', async () => {
    await skip();
    expect(screen.queryByText(ASK)).toBeNull();
    await screen.unmount();
    mockVariant = 'test';
    mockGranted = true;
    await skip();
    expect(screen.queryByText(ASK)).toBeNull();
    await screen.unmount();
    mockGranted = false;
    mockDone = '2026-01-01T00:00:00Z';
    await skip();
    expect(screen.queryByText(ASK)).toBeNull();
    expect((await loadPushHistory()).times).toBe(0);
  });
});
