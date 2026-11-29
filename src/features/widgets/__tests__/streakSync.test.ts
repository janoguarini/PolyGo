import { Platform } from 'react-native';

import { ALL_STREAK_BACKGROUNDS, type StreakWidgetInput } from '../streak';
import { clearWidgets, resetWidgetSyncForTests, syncStreakWidget } from '../sync';

const mockStreak = { updateSnapshot: jest.fn(), updateTimeline: jest.fn(), reload: jest.fn() };

jest.mock('expo-constants', () => ({
  __esModule: true,
  default: { executionEnvironment: 'bare' },
  ExecutionEnvironment: { Bare: 'bare', Standalone: 'standalone', StoreClient: 'storeClient' },
}));
jest.mock('@/widgets/PolygoWord', () => ({
  __esModule: true,
  default: { updateSnapshot: jest.fn() },
}));
jest.mock('@/widgets/PolygoQuiz', () => ({
  __esModule: true,
  default: { updateSnapshot: jest.fn() },
}));
jest.mock('@/widgets/PolygoStreak', () => ({ __esModule: true, default: mockStreak }));

const FILES = Object.fromEntries(
  [...ALL_STREAK_BACKGROUNDS, 'flame', 'flame-off'].map((n) => [n, `file:///w/${n}`]),
) as StreakWidgetInput['files'];

const input = (over: Partial<StreakWidgetInput> = {}): StreakWidgetInput => ({
  userId: 'user-1',
  summary: { streak_days: 5, active_today: false, streak_freezes: 0, freeze_pending: 0 },
  now: new Date(2026, 10, 28, 10, 0, 0),
  files: FILES,
  label: (n) => `${n} días`,
  ...over,
});

const setOS = (os: 'ios' | 'android') =>
  Object.defineProperty(Platform, 'OS', { get: () => os, configurable: true });

beforeEach(() => {
  jest.clearAllMocks();
  resetWidgetSyncForTests();
});

it('iOS: publica la timeline (ahora + 3 medianoches)', () => {
  setOS('ios');
  expect(syncStreakWidget(input(), 'es')).toBe(true);
  const timeline = mockStreak.updateTimeline.mock.calls[0]![0] as { props: { state: string } }[];
  expect(timeline).toHaveLength(4);
  expect(timeline[0]!.props.state).toBe('pending');
  expect(mockStreak.updateSnapshot).not.toHaveBeenCalled();
});

it('Android: sólo el estado actual (sin timeline)', () => {
  setOS('android');
  syncStreakWidget(input({ summary: { ...input().summary, active_today: true } }), 'es');
  expect(mockStreak.updateTimeline).not.toHaveBeenCalled();
  expect(mockStreak.updateSnapshot).toHaveBeenCalledWith(
    expect.objectContaining({ state: 'done', days: 5 }),
  );
});

it('3 y 8. varias sincronizaciones el mismo día sin cambios → una sola publicación', () => {
  setOS('ios');
  for (let h = 10; h < 20; h++) syncStreakWidget(input({ now: new Date(2026, 10, 28, h) }), 'es');
  expect(mockStreak.updateTimeline).toHaveBeenCalledTimes(1);
});

it('2. completar una lección (active_today pasa a true) → se publica el estado feliz', () => {
  setOS('ios');
  syncStreakWidget(input(), 'es');
  syncStreakWidget(
    input({
      summary: { streak_days: 6, active_today: true, streak_freezes: 0, freeze_pending: 0 },
    }),
    'es',
  );
  expect(mockStreak.updateTimeline).toHaveBeenCalledTimes(2);
  const latest = mockStreak.updateTimeline.mock.calls[1]![0] as {
    props: { state: string; days: number };
  }[];
  expect(latest[0]!.props).toMatchObject({ state: 'done', days: 6 });
});

it('cerrar sesión: el widget queda en 0, sin fondo, y la próxima sesión vuelve a publicar', () => {
  setOS('ios');
  syncStreakWidget(input(), 'es');
  clearWidgets();
  expect(mockStreak.updateSnapshot).toHaveBeenCalledWith(
    expect.objectContaining({ days: 0, image: '', flame: '', state: 'pending' }),
  );
  syncStreakWidget(input(), 'es');
  expect(mockStreak.updateTimeline).toHaveBeenCalledTimes(2);
});
