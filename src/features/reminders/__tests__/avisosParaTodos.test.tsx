import { act, render, renderHook, screen } from '@testing-library/react-native';

import { __forgetPushHistory } from '@/features/push/history';
import { openPushAsk, releasePushAsk } from '@/features/push/openAsk';
import { Tutorial } from '@/features/onboarding/Tutorial';
import { __setInterfaceLanguageForTests } from '@/i18n';
import { __resetAnalyticsClient, peekExperiment } from '@/lib/analytics';
import { __resetPromptGate } from '@/lib/promptGate';

import { ReminderSettings } from '../ReminderSettings';
import { useReminderSync } from '../hooks';
import { syncReminders } from '../notifications';

/**
 * La pantalla de la hora, los pedidos al perder la racha y al subir de rango, el calendario nuevo y el aviso
 * de último momento son para todos: sin PostHog, sin EXPO_PUBLIC_EXPERIMENTS_FORCE y aunque el teléfono
 * tenga guardado otro grupo de cuando eran pruebas.
 */
let mockGranted = false;
let mockReady = true;
let mockLockAlert: boolean | null = false;
const mockStore = new Map<string, string>();
const mockFiles = new Map<string, string>();
const mockNoon = { hour: 12, minute: 0, enabled: true, chosen: true };
const mockCtx = { streakDays: 5, activeToday: false };
const mockSmart = { ctx: mockCtx, practiceTimes: [] };
jest.mock('@/lib/secureStorage', () => ({
  deviceStorage: {
    getItem: async (k: string) => mockStore.get(k) ?? null,
    setItem: async (k: string, v: string) => void mockStore.set(k, v),
    removeItem: async (k: string) => void mockStore.delete(k),
  },
}));
jest.mock('@/lib/installFile', () => ({
  installedAt: async () => 0,
  readInstallFile: async (k: string) => JSON.parse(mockFiles.get(k) ?? 'null'),
  writeInstallFile: async (k: string, v: unknown) => void mockFiles.set(k, JSON.stringify(v)),
}));
jest.mock('expo-notifications', () => ({
  AndroidImportance: { DEFAULT: 3, HIGH: 4 },
  getPermissionsAsync: async () => ({ granted: mockGranted, canAskAgain: true }),
}));
jest.mock('expo-router', () => ({ router: {} }));
jest.mock('@tanstack/react-query', () => ({
  useQuery: () => ({ data: mockNoon }),
  useQueryClient: jest.fn(),
  useMutation: () => ({ mutate: jest.fn() }),
}));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'ana' } } }),
}));
jest.mock('@/features/profile/hooks', () => ({
  useMyProfile: () => ({ data: { profile: { tutorial_completed_at: null } } }),
}));
jest.mock('@/features/learning/hooks', () => ({
  useStudyCourse: () => undefined,
  useLearningSummary: () => ({
    data: { streak_days: 5, active_today: false, streak_freezes: 0, freeze_pending: 0 },
  }),
}));
jest.mock('@/features/push/permission', () => ({
  getPhonePermission: async () => ({ granted: mockGranted, canAskAgain: true }),
  usePhonePermission: () => ({ granted: mockGranted, canAskAgain: true }),
}));
jest.mock('@/features/plus/useTrial', () => ({ useTrialState: () => null }));
jest.mock('@/features/widgets/streakAlertDevice', () => ({
  useStreakAlertOn: () => mockLockAlert,
}));
jest.mock('@/features/onboarding/tour', () => ({
  useFinishTour: () => ({ mutate: jest.fn() }),
  useNextLessonId: () => 'leccion-1',
}));
jest.mock('@/features/onboarding/AppTour', () => ({ AppTour: () => null }));
jest.mock('@/features/onboarding/trial/TrialMatchScreen', () => ({
  TrialMatchScreen: ({ onDone }: { onDone: (played: boolean) => void }) => {
    const { Text } = jest.requireActual<typeof import('react-native')>('react-native');
    return <Text onPress={() => onDone(false)}>partida</Text>;
  },
}));
jest.mock('@/features/push/components/SignupPushScreen', () => ({
  SignupPushScreen: () => {
    const { Text } = jest.requireActual<typeof import('react-native')>('react-native');
    return <Text>la hora</Text>;
  },
}));
jest.mock('../planContext', () => ({
  useDayKey: () => 'hoy',
  usePlanContext: (enabled: boolean) => (enabled && mockReady ? mockCtx : null),
}));
jest.mock('../smartContext', () => ({ useSmartInput: () => mockSmart }));
jest.mock('../notifications', () => ({
  remindersSupported: true,
  syncReminders: jest.fn(async () => {}),
}));

beforeEach(() => {
  delete process.env.EXPO_PUBLIC_EXPERIMENTS_FORCE;
  __resetAnalyticsClient(undefined);
  __resetPromptGate();
  __forgetPushHistory();
  __setInterfaceLanguageForTests('es');
  mockFiles.clear();
  mockStore.clear();
  for (const flag of ['avisos-nuevos', 'permiso-al-registro', 'ultimo-momento']) {
    mockStore.set(`polygo.exp.${flag}.ana`, 'control');
  }
  jest.mocked(syncReminders).mockClear();
  mockGranted = false;
  mockReady = true;
  mockLockAlert = false;
});

const calendar = async () => {
  await renderHook(() => useReminderSync());
  return jest.mocked(syncReminders).mock.calls.at(-1)![4];
};

it('PostHog no está: no hay ninguna prueba que leer', () => {
  expect(peekExperiment('avisos-en-racha')).toBeNull();
});

it('al terminar el registro sale la pantalla de la hora', async () => {
  await render(<Tutorial userId="ana" />);
  await act(async () => {});
  await act(async () => void screen.getByText('partida').props.onPress());
  expect(screen.getByText('la hora')).toBeTruthy();
});

it.each(['streak_lost', 'rank_up'] as const)('%s: se pide', async (source) => {
  expect(await openPushAsk(source, () => false)).toBe(true);
  releasePushAsk();
});

it('con permiso y datos: calendario nuevo con último momento', async () => {
  mockGranted = true;
  expect(await calendar()).toEqual({ ctx: mockCtx, lastMoment: true });
});

it('con «Salva tu racha» del servidor, o sin saberlo todavía: nunca los dos', async () => {
  mockGranted = true;
  for (const on of [true, null]) {
    mockLockAlert = on;
    expect(await calendar()).toEqual({ ctx: mockCtx, lastMoment: false });
  }
});

it('sin permiso o mientras faltan datos: el calendario de siempre', async () => {
  expect(await calendar()).toBeNull();
  mockGranted = true;
  mockReady = false;
  expect(await calendar()).toBeNull();
});

it('Configuración ofrece las horas del calendario que vale', async () => {
  mockGranted = true;
  await render(<ReminderSettings />);
  expect(screen.getByText('09:00')).toBeTruthy();
  expect(screen.queryByText('22:00')).toBeNull();
  await screen.unmount();
  mockReady = false;
  await render(<ReminderSettings />);
  expect(screen.queryByText('09:00')).toBeNull();
  expect(screen.getByText('22:00')).toBeTruthy();
});
