import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import * as Notifications from 'expo-notifications';

import { __setInterfaceLanguageForTests } from '@/i18n';
import { claimPrompt, releasePrompt } from '@/lib/promptGate';

import { PushOfferPrompt } from '../PushOfferPrompt';
import { __forgetPushHistory, loadPushHistory } from '@/features/push/history';

const mockStore = new Map<string, string>();
jest.mock('@/lib/secureStorage', () => ({
  deviceStorage: {
    getItem: async (k: string) => mockStore.get(k) ?? null,
    setItem: async (k: string, v: string) => void mockStore.set(k, v),
    removeItem: async (k: string) => void mockStore.delete(k),
  },
}));
jest.mock('expo-notifications', () => ({
  AndroidImportance: { DEFAULT: 3, HIGH: 4 },
  getPermissionsAsync: jest.fn(),
}));
let mockSegment = '(tabs)';
jest.mock('expo-router', () => ({ useSegments: () => [mockSegment] }));
const mockTrack = jest.fn();
jest.mock('@/lib/analytics', () => ({ track: (...a: unknown[]) => mockTrack(...a) }));
jest.mock('@/lib/installFile', () => ({
  installedAt: async () => 0,
  readInstallFile: async (k: string) => JSON.parse(mockStore.get(k) ?? 'null'),
  writeInstallFile: async (k: string, v: unknown) => void mockStore.set(k, JSON.stringify(v)),
}));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } } }),
}));
let mockVariant: 'control' | 'test' | null = null;
jest.mock('@/features/experiments/enter', () => ({
  enterExperiment: async () => ({ variant: mockVariant, forced: false }),
}));
const mockRequest = jest.fn();
jest.mock('../notifications', () => ({
  remindersSupported: true,
  requestReminderPermission: () => mockRequest(),
}));

const TITLE = '¿Te avisamos para que no pierdas tu racha?';
const practiced = (at = Date.now()) => mockStore.set('polygo.practice-times', JSON.stringify([at]));

async function show(enabled = true) {
  const client = new QueryClient();
  await render(
    <QueryClientProvider client={client}>
      <PushOfferPrompt enabled={enabled} />
    </QueryClientProvider>,
  );
  await act(async () => {
    await jest.advanceTimersByTimeAsync(1500);
  });
}

beforeEach(() => {
  jest.useFakeTimers();
  jest.clearAllMocks();
  mockStore.clear();
  __forgetPushHistory();
  mockSegment = '(tabs)';
  mockVariant = null;
  __setInterfaceLanguageForTests('es');
  (Notifications.getPermissionsAsync as jest.Mock).mockResolvedValue({
    granted: false,
    canAskAgain: true,
  });
  mockRequest.mockResolvedValue('granted');
});
afterEach(() => jest.useRealTimers());

describe('PushOfferPrompt', () => {
  it('sin prácticas, con el tutorial abierto o fuera de las pestañas no aparece', async () => {
    await show();
    expect(screen.queryByText(TITLE)).toBeNull();
    practiced();
    await show(false);
    expect(screen.queryByText(TITLE)).toBeNull();
    mockSegment = 'lesson';
    await show();
    expect(screen.queryByText(TITLE)).toBeNull();
    expect(mockRequest).not.toHaveBeenCalled();
  });

  it('«Sí» pide el permiso del sistema', async () => {
    practiced();
    await show();
    expect(screen.getByText(TITLE)).toBeTruthy();
    expect(mockRequest).not.toHaveBeenCalled();
    await act(async () => {
      await fireEvent.press(screen.getByText('Sí, avísenme'));
      await jest.advanceTimersByTimeAsync(10);
    });
    expect(mockRequest).toHaveBeenCalledTimes(1);
    expect(mockTrack).toHaveBeenCalledWith('push_permission', {
      result: 'granted',
      source: 'prompt',
    });
  });

  it('«Ahora no» no gasta el permiso del sistema', async () => {
    practiced();
    await show();
    await fireEvent.press(screen.getByText('Ahora no'));
    expect(mockRequest).not.toHaveBeenCalled();
    expect(await loadPushHistory()).toMatchObject({ times: 1, deniedAt: null });
    expect(screen.queryByText(TITLE)).toBeNull();
  });

  it('en la prueba «permiso-al-registro» no nombra el máximo y no vuelve a quien ya vio un pedido', async () => {
    mockVariant = 'test';
    practiced();
    await show();
    expect(screen.getByText(/^Ninguno si ya practicaste/)).toBeTruthy();
    expect(screen.queryByText(/Como máximo 2/)).toBeNull();
    await fireEvent.press(screen.getByText('Ahora no'));
    await screen.unmount();
    jest.setSystemTime(Date.now() + 4 * 86_400_000);
    practiced();
    await show();
    expect(screen.queryByText(TITLE)).toBeNull();
    // Fuera de la prueba, como hoy: la segunda vez sí.
    mockVariant = 'control';
    await screen.unmount();
    await show();
    expect(screen.getByText(TITLE)).toBeTruthy();
  });

  it('con otro aviso abierto espera, sin gastar el ofrecimiento', async () => {
    practiced();
    claimPrompt('otro');
    await show();
    releasePrompt('otro');
    expect(screen.queryByText(TITLE)).toBeNull();
    expect((await loadPushHistory()).times).toBe(0);
  });
});
