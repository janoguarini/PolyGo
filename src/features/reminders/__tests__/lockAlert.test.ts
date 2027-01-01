import { renderHook } from '@testing-library/react-native';

import { useReminderSync } from '../hooks';
import { syncReminders } from '../notifications';

/** Quien recibe «Salva tu racha» del servidor no recibe el de último momento ni entra en su prueba. */
let mockOn: boolean | null = null;
const mockExperiment = jest.fn((flag: string, eligible: boolean) => (eligible ? 'test' : null));
const mockCtx = { streakDays: 5, activeToday: false };
const mockPrefs = { enabled: true, hour: 14, minute: 0 };
jest.mock('@/features/widgets/streakAlertDevice', () => ({ useStreakAlertOn: () => mockOn }));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'ana' } } }),
}));
jest.mock('@/features/experiments', () => ({
  EXPERIMENTS: { newPushes: 'avisos-nuevos', lastMoment: 'ultimo-momento' },
  useBackgroundExperiment: (flag: string, eligible: boolean) => mockExperiment(flag, eligible),
}));
jest.mock('@/features/learning/hooks', () => ({
  useLearningSummary: () => ({
    data: { streak_days: 5, active_today: false, streak_freezes: 0, freeze_pending: 0 },
  }),
}));
jest.mock('@/features/push/permission', () => ({ usePhonePermission: () => ({ granted: true }) }));
jest.mock('@/features/plus/useTrial', () => ({ useTrialState: () => null }));
jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));
jest.mock('expo-router', () => ({ router: {} }));
jest.mock('@tanstack/react-query', () => ({
  useQuery: () => ({ data: mockPrefs }),
  useQueryClient: jest.fn(),
  useMutation: jest.fn(),
}));
jest.mock('../planContext', () => ({ useDayKey: () => 'hoy', usePlanContext: () => mockCtx }));
jest.mock('../smartContext', () => ({ useSmartInput: () => null }));
jest.mock('../notifications', () => ({
  remindersSupported: true,
  syncReminders: jest.fn(async () => {}),
}));

const open = async (on: boolean | null) => {
  mockOn = on;
  mockExperiment.mockClear();
  jest.mocked(syncReminders).mockClear();
  await renderHook(() => useReminderSync());
  return {
    eligible: mockExperiment.mock.calls.filter(([f]) => f === 'ultimo-momento').at(-1)![1],
    lastMoment: jest.mocked(syncReminders).mock.calls.at(-1)![4]!.lastMoment,
  };
};

it.each([
  [true, false],
  [null, false],
  [false, true],
])('aviso del servidor %s → último momento %s', async (on, expected) => {
  expect(await open(on)).toEqual({ eligible: expected, lastMoment: expected });
});
