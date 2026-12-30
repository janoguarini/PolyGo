import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import { ASK_MAX, PROMPT_AGAIN_MS, decidePushAsk, mayAskForPush, recordPushAsk } from '../ask';
import { __forgetPushHistory, loadPushHistory, type PushHistory } from '../history';
import { requestPhonePermission, refreshPermission } from '../permission';

/** Lo que sobrevive a desinstalar en iPhone (llavero) y lo que no (carpeta de documentos). */
const mockKeychain = new Map<string, string>();
const mockDisk = new Map<string, string>();
let mockInstalledAt = 0;
jest.mock('@/lib/secureStorage', () => ({
  deviceStorage: {
    getItem: async (k: string) => mockKeychain.get(k) ?? null,
    setItem: async (k: string, v: string) => void mockKeychain.set(k, v),
    removeItem: async (k: string) => void mockKeychain.delete(k),
  },
}));
jest.mock('expo-application', () => ({
  getInstallationTimeAsync: async () => new Date(mockInstalledAt),
}));
jest.mock('expo-file-system', () => ({
  Paths: { document: 'doc' },
  File: function (_dir: string, file: string) {
    return {
      get exists() {
        return mockDisk.has(file);
      },
      text: async () => mockDisk.get(file)!,
      write: async (v: string) => void mockDisk.set(file, v),
    };
  },
}));
jest.mock('expo-notifications', () => ({
  getPermissionsAsync: jest.fn(),
  requestPermissionsAsync: jest.fn(),
}));
const mockTrack = jest.fn();
jest.mock('@/lib/analytics', () => ({ track: (...a: unknown[]) => mockTrack(...a) }));

const phone = (granted: boolean, canAskAgain = true) =>
  (Notifications.getPermissionsAsync as jest.Mock).mockResolvedValue({ granted, canAskAgain });
const DAY = 86_400_000;
const T0 = new Date(2027, 4, 10, 12).getTime();
const onOS = (os: 'ios' | 'android') => jest.replaceProperty(Platform, 'OS', os);

beforeEach(() => {
  jest.useFakeTimers({ now: T0 });
  jest.clearAllMocks();
  mockKeychain.clear();
  mockDisk.clear();
  mockInstalledAt = T0 - 30 * DAY;
  __forgetPushHistory();
  phone(false);
});
afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

const EMPTY: PushHistory = {
  times: 0,
  lastAt: 0,
  passive: null,
  deniedAt: null,
  sharedAt: null,
  granted: null,
};
const ask = (over: Partial<Parameters<typeof decidePushAsk>[0]> = {}) =>
  decidePushAsk({
    source: 'signup',
    permission: { granted: false, canAskAgain: true },
    history: EMPTY,
    now: T0,
    ...over,
  });
const h = (over: Partial<PushHistory>) => ({ history: { ...EMPTY, ...over } });

describe('cuándo se pide', () => {
  it('nunca con el permiso dado, bloqueado o negado', () => {
    expect(ask()).toBe(true);
    expect(ask({ permission: { granted: true, canAskAgain: true } })).toBe(false);
    expect(ask({ permission: { granted: false, canAskAgain: false } })).toBe(false);
    expect(ask(h({ deniedAt: T0 - 9 * DAY }))).toBe(false);
  });

  it('nunca dos pedidos el mismo día, de donde vengan', () => {
    for (const source of ['streak_lost', 'rank_up', 'prompt', 'friends', 'reminder'] as const) {
      const practiceTimes = [T0];
      expect(ask({ source, practiceTimes, ...h({ times: 1, lastAt: T0 - 3600_000 }) })).toBe(false);
      expect(ask({ source, practiceTimes, ...h({ sharedAt: T0 - 60_000 }) })).toBe(false);
    }
    const passive = { source: 'friends', at: T0 - 3600_000 };
    expect(ask({ source: 'rank_up', ...h({ passive }) })).toBe(false);
    // La misma tarjeta no se esconde sola.
    expect(ask({ source: 'friends', ...h({ passive }) })).toBe(true);
  });

  it('tres veces en total, desde el día siguiente', () => {
    const lastAt = new Date(2027, 4, 9, 23, 50).getTime();
    expect(ask({ source: 'rank_up', ...h({ times: 1, lastAt }) })).toBe(true);
    expect(ask({ source: 'rank_up', ...h({ times: ASK_MAX, lastAt }) })).toBe(false);
  });

  it('la ventana de siempre: después de practicar, dos veces y a los 3 días', () => {
    const base = { source: 'prompt' as const, practiceTimes: [T0 - 1] };
    const lastAt = T0 - PROMPT_AGAIN_MS;
    expect(ask(base)).toBe(true);
    expect(ask({ ...base, practiceTimes: [] })).toBe(false);
    expect(ask({ ...base, ...h({ times: 1, lastAt }) })).toBe(true);
    expect(ask({ ...base, ...h({ times: 1, lastAt: lastAt + 1 }) })).toBe(false);
    expect(ask({ ...base, practiceTimes: [lastAt - 1], ...h({ times: 1, lastAt }) })).toBe(false);
    expect(ask({ ...base, ...h({ times: 2, lastAt }) })).toBe(false);
    // En la prueba nueva sólo la ve quien nunca vio un pedido.
    expect(ask({ ...base, signupTest: true })).toBe(true);
    expect(ask({ ...base, signupTest: true, ...h({ times: 1, lastAt }) })).toBe(false);
  });
});

describe('historial', () => {
  it('iPhone: reinstaló; el llavero dice que ya se pidió, pero manda el teléfono', async () => {
    onOS('ios');
    mockKeychain.set('polygo.push-permission-asked', '1');
    mockKeychain.set('polygo.push-offer', JSON.stringify({ times: 2, lastAt: T0 - 40 * DAY }));
    mockInstalledAt = T0 - 60_000;
    expect(await mayAskForPush('signup')).toBe(true);
    expect(await mayAskForPush('prompt', { practiceTimes: [T0] })).toBe(true);
  });

  it('iPhone: sólo actualizó; se respeta lo que ya vio', async () => {
    onOS('ios');
    mockKeychain.set('polygo.push-offer', JSON.stringify({ times: 2, lastAt: T0 - 10 * DAY }));
    expect(await mayAskForPush('prompt', { practiceTimes: [T0] })).toBe(false);
    expect((await loadPushHistory()).times).toBe(2);
  });

  it('Android: actualizó y antes había dicho que no; no se insiste', async () => {
    onOS('android');
    mockKeychain.set('polygo.push-permission-asked', '1');
    expect(await mayAskForPush('rank_up')).toBe(false);
  });

  it('se guarda entre aperturas y no vuelve con una copia de seguridad', async () => {
    await recordPushAsk('signup');
    __forgetPushHistory();
    expect(await loadPushHistory()).toMatchObject({ times: 1, lastAt: T0 });
    // Desinstaló y Android devolvió el archivo viejo.
    mockInstalledAt = T0 + DAY;
    __forgetPushHistory();
    expect((await loadPushHistory()).times).toBe(0);
  });
});

describe('permiso', () => {
  it('dijo que no: queda anotado; si lo da en los ajustes, se mide y se olvida', async () => {
    await refreshPermission();
    (Notifications.requestPermissionsAsync as jest.Mock).mockResolvedValue({ granted: false });
    expect(await requestPhonePermission('signup')).toBe('denied');
    expect((await loadPushHistory()).deniedAt).toBe(T0);
    expect(mockTrack).not.toHaveBeenCalled();
    phone(true);
    await refreshPermission();
    expect(mockTrack).toHaveBeenCalledWith('push_opt_in', { source: 'phone' });
    expect((await loadPushHistory()).deniedAt).toBeNull();
    phone(false);
    await refreshPermission();
    await refreshPermission();
    expect(mockTrack.mock.calls.slice(1)).toEqual([['push_opt_out', { source: 'phone' }]]);
  });
});

it('el de la prueba de Plus sale siempre que el teléfono deje preguntar', () => {
  const history = { times: ASK_MAX, lastAt: T0, deniedAt: T0 - DAY } as PushHistory;
  const ask = (granted: boolean, canAskAgain: boolean) =>
    decidePushAsk({ source: 'trial', permission: { granted, canAskAgain }, history, now: T0 });
  expect(ask(false, true)).toBe(true);
  expect(ask(false, false)).toBe(false);
  expect(ask(true, true)).toBe(false);
});
