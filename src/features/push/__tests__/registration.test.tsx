import { act, renderHook } from '@testing-library/react-native';
import * as Notifications from 'expo-notifications';
import { AppState } from 'react-native';

import { accountChanged } from '@/lib/accountChange';

import { usePushRegistration } from '../registration';

jest.mock('@/lib/installFile', () => {
  const files = new Map<string, unknown>();
  return {
    installedAt: async () => 0,
    readInstallFile: async (n: string) => files.get(n) ?? null,
    writeInstallFile: async (n: string, v: unknown) => void files.set(n, v),
  };
});
jest.mock('@/lib/secureStorage', () => ({ deviceStorage: { getItem: async () => null } }));
const mockChannel = jest.fn();
jest.mock('@/features/friends/push', () => ({ ensureChallengeChannel: () => mockChannel() }));
jest.mock('@/features/friends/pushToken', () => ({ rememberPushToken: async () => {} }));
jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));
let mockUser: string | null = 'u1';
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: mockUser ? { user: { id: mockUser } } : null }),
}));
let mockTokenListener: (t: { data: string }) => void = () => {};
jest.mock('expo-notifications', () => ({
  getPermissionsAsync: jest.fn(),
  getExpoPushTokenAsync: jest.fn(),
  addPushTokenListener: (l: typeof mockTokenListener) => {
    mockTokenListener = l;
    return { remove: () => {} };
  },
}));
const mockNew = jest.fn();
const mockOld = jest.fn();
jest.mock('@/lib/pendingRpc', () => ({
  callPendingRpc: (...a: unknown[]) => mockNew(...a),
  isMissingRpc: (e: { code?: string }) => e.code === 'PGRST202',
}));
jest.mock('@/lib/supabase', () => ({
  requireSupabase: () => ({ rpc: (...a: unknown[]) => mockOld(...a) }),
}));

let onState: (s: string) => void;
const phone = (granted: boolean) =>
  (Notifications.getPermissionsAsync as jest.Mock).mockResolvedValue({
    granted,
    canAskAgain: true,
  });
const pass = (ms = 0) => act(async () => void (await jest.advanceTimersByTimeAsync(ms)));
const comeBack = async () => {
  onState('active');
  await pass();
};
let hook: Awaited<ReturnType<typeof start>>;
const start = async () => {
  const r = await renderHook(() => usePushRegistration());
  await pass();
  return r;
};

beforeEach(async () => {
  jest.useFakeTimers();
  jest.clearAllMocks();
  mockUser = 'u1';
  jest.spyOn(AppState, 'addEventListener').mockImplementation((_e, l) => {
    onState = l as typeof onState;
    return { remove: () => {} } as never;
  });
  phone(true);
  mockChannel.mockResolvedValue(undefined);
  mockNew.mockResolvedValue(null);
  mockOld.mockResolvedValue({ error: null });
  (Notifications.getExpoPushTokenAsync as jest.Mock).mockResolvedValue({ data: 'tok' });
});
afterEach(async () => {
  await hook.unmount();
  accountChanged();
  phone(false);
  jest.useRealTimers();
});

it('registra al iniciar sesión y no repite al volver si nada cambió', async () => {
  hook = await start();
  expect(mockNew).toHaveBeenCalledWith('register_push_device', {
    p_token: 'tok',
    p_platform: 'ios',
    p_time_zone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  });
  await comeBack();
  await comeBack();
  expect(mockNew).toHaveBeenCalledTimes(1);
});

it('el canal de los desafíos se crea al registrar, sin que nadie pida el permiso', async () => {
  const order: string[] = [];
  mockChannel.mockImplementation(async () => void order.push('canal'));
  mockNew.mockImplementation(async () => void order.push('registro'));
  hook = await start();
  expect(Notifications.getPermissionsAsync).toHaveBeenCalled();
  expect(order).toEqual(['canal', 'registro']);
});

it('si el canal falla, el teléfono se registra igual', async () => {
  mockChannel.mockRejectedValue(new Error('canal'));
  hook = await start();
  expect(mockNew).toHaveBeenCalledTimes(1);
});

it('permiso negado y dado después en los ajustes: se registra al volver', async () => {
  phone(false);
  hook = await start();
  expect(mockNew).not.toHaveBeenCalled();
  phone(true);
  await comeBack();
  expect(mockNew).toHaveBeenCalledTimes(1);
});

it('sin red reintenta solo; agotados los intentos, al volver', async () => {
  mockNew.mockRejectedValue(new Error('red'));
  hook = await start();
  expect(mockNew).toHaveBeenCalledTimes(1);
  await pass(5_000);
  await pass(30_000);
  await pass(120_000);
  await pass(600_000);
  expect(mockNew).toHaveBeenCalledTimes(4);
  mockNew.mockResolvedValue(null);
  await comeBack();
  expect(mockNew).toHaveBeenCalledTimes(5);
  await pass(600_000);
  await comeBack();
  expect(mockNew).toHaveBeenCalledTimes(5);
});

it('cambió el token: se registra el nuevo; el aviso del mismo token no hace nada', async () => {
  hook = await start();
  mockTokenListener({ data: 'nativo-1' });
  mockTokenListener({ data: 'nativo-1' });
  await pass();
  expect(mockNew).toHaveBeenCalledTimes(1);
  mockTokenListener({ data: 'nativo-2' });
  await pass();
  expect(mockNew).toHaveBeenCalledTimes(2);
});

it('otra cuenta en el mismo teléfono: se registra para ella; sin sesión, nada', async () => {
  hook = await start();
  accountChanged();
  mockUser = null;
  await hook.rerender({});
  await comeBack();
  expect(mockNew).toHaveBeenCalledTimes(1);
  mockUser = 'u2';
  await hook.rerender({});
  await pass();
  expect(mockNew).toHaveBeenCalledTimes(2);
});

it('con la base de antes usa el registro de siempre', async () => {
  mockNew.mockRejectedValue({ code: 'PGRST202' });
  hook = await start();
  expect(mockOld).toHaveBeenCalledWith('register_push_token', {
    p_token: 'tok',
    p_platform: 'ios',
  });
  await comeBack();
  expect(mockOld).toHaveBeenCalledTimes(1);
});
