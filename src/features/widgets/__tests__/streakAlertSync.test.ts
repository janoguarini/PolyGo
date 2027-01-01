import type * as Device from '../streakAlertDevice';
import type * as Sync from '../streakAlertSync';

/** Un iPhone de mentira: sus actividades, los archivos de la instalación y lo que contesta el servidor. */
interface FakeActivity {
  id: string;
  props: { days: number } | null;
  token: string | null;
  listeners: ((e: { activityId: string; pushToken: string }) => void)[];
}
let mockRunning: FakeActivity[] = [];
let mockStarted = 0;
let mockFiles = new Map<string, unknown>();
let mockStartListeners: ((e: { activityPushToStartToken: string }) => void)[] = [];
const mockRpc = jest.fn();
const mockFetch = jest.fn();

const mockActivity = (a: FakeActivity) => ({
  getId: () => a.id,
  update: async (props: never) => void (a.props = props),
  end: async () => void (mockRunning = mockRunning.filter((x) => x !== a)),
  getPushToken: async () => a.token,
  addPushTokenListener: (l: never) => (a.listeners.push(l), { remove: () => {} }),
});
const mockNew = (id: string, token: string | null = null): FakeActivity => ({
  id,
  props: null,
  token,
  listeners: [],
});

jest.mock('../sync', () => ({ widgetsSupported: true, widgetsDirectory: () => 'file:///g' }));
jest.mock('@/widgets/PolygoStreakAlert', () => ({ default: null }));
jest.mock('@/widgets/StreakAlertActivity', () => ({
  default: {
    getInstances: () => mockRunning.map(mockActivity),
    start: (props: never) => {
      const a = { ...mockNew(`app-${++mockStarted}`), props };
      mockRunning.push(a);
      return mockActivity(a);
    },
  },
}));
jest.mock('expo-widgets', () => ({
  addPushToStartTokenListener: (l: never) => (
    mockStartListeners.push(l),
    { remove: () => (mockStartListeners = mockStartListeners.filter((x) => x !== l)) }
  ),
}));
jest.mock('expo-crypto', () => ({ randomUUID: () => 'telefono-1' }));
jest.mock('@/lib/env', () => ({
  env: { supabaseUrl: 'https://base.test', supabaseAnonKey: 'publica' },
}));
jest.mock('@/lib/installFile', () => ({
  readInstallFile: async (name: string) => mockFiles.get(name) ?? null,
  writeInstallFile: async (name: string, data: unknown) => void mockFiles.set(name, data),
}));
jest.mock('@/lib/pendingRpc', () => ({
  callPendingRpc: (...args: unknown[]) => mockRpc(...args),
  isMissingRpc: (e: { code?: string }) => e?.code === 'PGRST202',
}));

const texts = {
  messages: ['m0', 'm1', 'm2', 'm3', 'm4'],
  calmDone: '',
  calmPending: '',
  calmStart: '',
  expired: 'x',
  days: (n: number) => `${n}`,
};
const NIGHT = new Date(2027, 5, 1, 22, 10);
const RISK = { active_today: false, streak_days: 5, streak_freezes: 0, freeze_pending: 0 };
const input = (over: object = {}, now = NIGHT) => ({
  summary: { ...RISK, ...over },
  now,
  texts,
  files: null,
});
const PHONE = {
  account: 'ana',
  token: 'aa',
  timeZone: 'America/Montevideo',
  environment: 'production' as const,
  images: { 'sad-panic': 'file:///g/p.png' },
};
const flush = async () => {
  for (let i = 0; i < 30; i++) await Promise.resolve();
};
/** Lo que se le mandó sin sesión: [función, cuerpo]. */
const direct = () =>
  mockFetch.mock.calls.map(([url, init]) => [url.split('/').at(-1), JSON.parse(init.body)]);

let sync: typeof Sync;
let device: typeof Device;
beforeEach(() => {
  jest.resetModules();
  // La app se abre de cero, con lo que haya quedado en el teléfono.
  /* eslint-disable @typescript-eslint/no-require-imports */
  sync = require('../streakAlertSync');
  device = require('../streakAlertDevice');
  (require('react-native') as typeof import('react-native')).AppState.currentState = 'active';
  /* eslint-enable @typescript-eslint/no-require-imports */
  mockRunning = [];
  mockStarted = 0;
  mockFiles = new Map();
  mockStartListeners = [];
  mockRpc.mockReset().mockResolvedValue(true);
  mockFetch.mockReset().mockResolvedValue({ ok: true, status: 204 });
  globalThis.fetch = mockFetch as never;
});

const options = { remindersOn: true, serverOn: true as boolean | null };

describe('una sola por noche, entre la app y el servidor', () => {
  it('pregunta antes de mostrarla y no la muestra si esa noche ya salió', async () => {
    mockRpc.mockResolvedValue(false);
    await sync.syncStreakAlertActivity(input(), options);
    expect(mockRpc).toHaveBeenCalledWith('claim_streak_alert', { p_device: 'telefono-1' });
    expect(mockStarted).toBe(0);
    mockRpc.mockResolvedValue(true);
    await sync.syncStreakAlertActivity(input(), options);
    expect(mockStarted).toBe(1);
  });

  it('dos pasadas seguidas arrancan una sola', async () => {
    await Promise.all([
      sync.syncStreakAlertActivity(input(), options),
      sync.syncStreakAlertActivity(input(), options),
    ]);
    expect(mockStarted).toBe(1);
  });

  it('sin red no la muestra: el servidor puede estar mandándola', async () => {
    mockRpc.mockRejectedValue(new Error('network'));
    await sync.syncStreakAlertActivity(input(), options).catch(() => {});
    expect(mockStarted).toBe(0);
  });

  it('con el aviso del servidor apagado, como siempre; sin saberlo, espera', async () => {
    await sync.syncStreakAlertActivity(input(), { ...options, serverOn: null });
    expect(mockStarted).toBe(0);
    await sync.syncStreakAlertActivity(input(), { ...options, serverOn: false });
    expect(mockStarted).toBe(1);
    expect(mockRpc).not.toHaveBeenCalled();
  });

  it('si llega la del servidor mientras pregunta, usa esa', async () => {
    mockRpc.mockImplementation(async () => {
      mockRunning.push(mockNew('servidor'));
      return true;
    });
    await sync.syncStreakAlertActivity(input(), options);
    expect(mockStarted).toBe(0);
    expect(mockRunning.map((a) => [a.id, a.props?.days])).toEqual([['servidor', 5]]);
  });
});

describe('cuándo se cierra', () => {
  it.each([
    ['lección hecha', { active_today: true }, true],
    ['un protector cubre el día', { streak_freezes: 1 }, true],
    ['recordatorios apagados', {}, false],
  ])('%s: al instante, y le avisa al servidor', async (_name, over, remindersOn) => {
    mockRunning = [mockNew('servidor')];
    await sync.syncStreakAlertActivity(input(over), { ...options, remindersOn });
    expect(mockRunning).toEqual([]);
    expect(direct()).toEqual([
      ['save_streak_alert_activity', { p_device: 'telefono-1', p_token: null }],
    ]);
  });

  it('la de otra noche se saca al abrir; la de esta noche, no', async () => {
    mockRunning = [mockNew('servidor')];
    await sync.endOldStreakAlert(NIGHT);
    expect(mockRunning).toHaveLength(1);
    await sync.endOldStreakAlert(new Date(2027, 5, 2, 8));
    expect(mockRunning).toHaveLength(0);
  });
});

describe('el token de cierre', () => {
  it('lo toma de la que arrancó el servidor, sin sesión y sin repetir', async () => {
    mockRunning = [mockNew('servidor', 'cierre-1')];
    sync.captureActivityTokens();
    sync.captureActivityTokens();
    await flush();
    mockRunning[0]!.listeners.forEach((l) => l({ activityId: 'servidor', pushToken: 'cierre-1' }));
    await flush();
    expect(mockRunning[0]!.listeners).toHaveLength(1);
    expect(direct()).toEqual([
      ['save_streak_alert_activity', { p_device: 'telefono-1', p_token: 'cierre-1' }],
    ]);
    expect(mockFetch.mock.calls[0][1].headers).toEqual({
      apikey: 'publica',
      'content-type': 'application/json',
    });
    expect(mockRpc).not.toHaveBeenCalled();
    // Cambió: se guarda el nuevo.
    mockRunning[0]!.listeners[0]!({ activityId: 'servidor', pushToken: 'cierre-2' });
    await flush();
    expect(direct().at(-1)![1].p_token).toBe('cierre-2');
  });

  it('el token de arranque llega a quien escuche después', () => {
    sync.watchStartToken();
    mockStartListeners[0]!({ activityPushToStartToken: 'inicio' });
    const seen = jest.fn();
    sync.onStartToken(seen);
    expect(seen).toHaveBeenCalledWith('inicio');
  });
});

describe('el teléfono en el servidor', () => {
  const saved = () => mockFiles.get('streak-alert.json') as Record<string, unknown>;

  it('se registra con todo y guarda si está prendido; sin cambios no repite', async () => {
    await device.registerStreakAlertDevice(PHONE);
    await device.registerStreakAlertDevice(PHONE);
    expect(mockRpc.mock.calls).toEqual([
      [
        'register_streak_alert_device',
        {
          p_device: 'telefono-1',
          p_token: 'aa',
          p_time_zone: 'America/Montevideo',
          p_environment: 'production',
          p_images: PHONE.images,
        },
      ],
    ]);
    expect(saved()).toMatchObject({ account: 'ana', on: true, forget: false });
    await device.registerStreakAlertDevice({ ...PHONE, timeZone: 'Europe/Madrid' });
    expect(mockRpc).toHaveBeenCalledTimes(2);
  });

  it('base sin la migración: apagado, y todo sigue como hoy', async () => {
    mockRpc.mockRejectedValue({ code: 'PGRST202' });
    await device.registerStreakAlertDevice(PHONE);
    expect(saved()).toMatchObject({ on: false });
    expect(await device.claimStreakAlert()).toBe(true);
  });

  it('olvidar sin red queda pendiente y se termina después', async () => {
    await device.registerStreakAlertDevice(PHONE);
    mockFetch.mockRejectedValueOnce(new TypeError('network'));
    await device.forgetBeforeSignOut();
    expect(saved()).toMatchObject({ account: null, on: false, forget: true });
    await device.finishForgetting();
    expect(direct().at(-1)).toEqual(['forget_streak_alert_device', { p_device: 'telefono-1' }]);
    expect(saved()).toMatchObject({ forget: false });
    mockFetch.mockClear();
    await device.forgetStreakAlertDevice();
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it('un servidor que no contesta no traba el cierre de sesión', async () => {
    await device.registerStreakAlertDevice(PHONE);
    jest.useFakeTimers();
    try {
      mockFetch.mockReturnValue(new Promise(() => {}));
      const done = jest.fn();
      void device.forgetBeforeSignOut().then(done);
      await jest.advanceTimersByTimeAsync(6_000);
      expect(done).toHaveBeenCalled();
    } finally {
      jest.useRealTimers();
    }
  });
});
