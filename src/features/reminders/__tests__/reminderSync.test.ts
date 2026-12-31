import * as Notifications from 'expo-notifications';

import { accountChanged } from '@/lib/accountChange';

import { scheduleTrialNotice, syncReminders } from '../notifications';
import { recordPractice } from '../practiceLog';
import { loadPushTrack, markPushOpened } from '../pushTrack';
import type { TrialReminder } from '../schedule';

/** El teléfono de mentira: lo programado de verdad y lo guardado, entre una apertura y otra. */
const mockPhone = new Map<string, Notifications.NotificationRequestInput>();
const mockStore = new Map<string, string>();
let mockGranted = true;
jest.mock('expo-notifications', () => ({
  AndroidImportance: { DEFAULT: 3, HIGH: 4 },
  SchedulableTriggerInputTypes: { DATE: 'date', TIME_INTERVAL: 'timeInterval' },
  getAllScheduledNotificationsAsync: async () =>
    [...mockPhone.keys()].map((identifier) => ({ identifier })),
  cancelScheduledNotificationAsync: async (id: string) => void mockPhone.delete(id),
  scheduleNotificationAsync: jest.fn(async (n: { identifier: string }) => {
    mockPhone.set(n.identifier, n as never);
    return n.identifier;
  }),
  getPermissionsAsync: async () => ({ granted: mockGranted, canAskAgain: true }),
}));
jest.mock('@/lib/secureStorage', () => ({
  deviceStorage: {
    getItem: async (k: string) => mockStore.get(k) ?? null,
    setItem: async (k: string, v: string) => void mockStore.set(k, v),
    removeItem: async (k: string) => void mockStore.delete(k),
  },
}));
jest.mock('@/lib/supabase', () => ({ requireSupabase: jest.fn() }));
jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));

const NOW = new Date(2027, 4, 11, 10);
const at = (day: number, hour = 10) => new Date(2027, 4, 11 + day, hour);
const trial: TrialReminder = {
  date: at(2),
  title: 'Tu prueba termina',
  body: '…',
  endsAt: at(4).toISOString(),
};
const PREFS = { enabled: true, hour: 20, minute: 0 };
const STATE = { streakDays: 5, activeToday: false, streakFreezes: 0, freezePending: 0 };
const NEW_CALENDAR = {
  lastMoment: false,
  ctx: {
    streakDays: 5,
    activeToday: false,
    missionLeft: null,
    chestReady: false,
    rankGap: null,
    nextLesson: null,
    wordOfDay: null,
    coachItem: null,
    language: { name: 'inglés', flag: '🇬🇧' },
    neverPracticed: false,
    signedUpAt: null,
    energyFullAt: null,
    energyMax: 5,
    lastRanked: null,
    prefersRanked: false,
    nextLessonId: null,
    words: [],
  },
};
const sync = (known: TrialReminder | null | undefined, calendar: typeof NEW_CALENDAR | null) =>
  syncReminders(PREFS, STATE, null, known, calendar);
/** Los avisos programados para ese día: identificador y hora. */
const on = (day: number) =>
  [...mockPhone]
    .map(([id, n]) => ({ id, date: (n.trigger as unknown as { date: Date }).date }))
    .filter((n) => n.date.toDateString() === at(day).toDateString())
    .map((n) => `${n.id} ${n.date.getHours()}`);

beforeEach(() => {
  jest.useFakeTimers({ now: NOW });
  mockPhone.clear();
  mockStore.clear();
  mockGranted = true;
});
afterEach(() => jest.useRealTimers());

describe.each([
  ['el de siempre', null],
  ['el nuevo', NEW_CALENDAR],
])('calendario: %s', (_name, calendar) => {
  it('con la prueba, ese día es sólo suyo', async () => {
    await sync(null, calendar);
    expect(on(2).length).toBeGreaterThan(0);
    await sync(trial, calendar);
    expect(on(2)).toEqual(['trial-ending 10']);
    expect(on(1).length).toBeGreaterThan(0);
  });

  it('todavía no se sabe (sin red, la tienda falla o tarda): no se toca y nadie más entra en su día', async () => {
    await sync(trial, calendar);
    const planned = mockPhone.get('trial-ending');
    // La app se cerró y se abre al día siguiente, sin saber.
    jest.setSystemTime(at(1, 9));
    await sync(undefined, calendar);
    await sync(undefined, calendar);
    expect(mockPhone.get('trial-ending')).toBe(planned);
    expect(on(2)).toEqual(['trial-ending 10']);
    expect(on(3).length).toBeGreaterThan(0);
    // Contesta la tienda: sigue ahí, una sola vez.
    await sync(trial, calendar);
    expect(on(2)).toEqual(['trial-ending 10']);
  });

  it('el que se programó al dar el permiso también se recuerda', async () => {
    await scheduleTrialNotice(trial);
    await sync(undefined, calendar);
    expect(on(2)).toEqual(['trial-ending 10']);
  });

  it('canceló la prueba: se borra y su día vuelve a ser como los demás', async () => {
    await sync(trial, calendar);
    await sync(null, calendar);
    expect(mockPhone.has('trial-ending')).toBe(false);
    expect(on(2).length).toBeGreaterThan(0);
    await sync(undefined, calendar);
    expect(on(2).length).toBeGreaterThan(0);
  });

  it('ya sonó: el resto del día no sale ningún otro, y no se vuelve a mandar', async () => {
    await sync(trial, calendar);
    mockPhone.delete('trial-ending'); // sonó a las 10
    for (const known of [trial, undefined, null]) {
      jest.setSystemTime(at(2, 11));
      await sync(known, calendar);
      expect(on(2)).toEqual([]);
      expect(on(3).length).toBeGreaterThan(0);
    }
    // Al día siguiente todo vuelve a la normalidad.
    jest.setSystemTime(at(3, 9));
    await sync(trial, calendar);
    expect(on(3).length).toBeGreaterThan(0);
    expect(mockPhone.has('trial-ending')).toBe(false);
  });

  it('viajó y la hora se corrió para adelante: no suena dos veces', async () => {
    await sync(trial, calendar);
    mockPhone.delete('trial-ending');
    jest.setSystemTime(at(2, 11));
    await sync({ ...trial, date: at(2, 15) }, calendar);
    expect(on(2)).toEqual([]);
  });

  it('dio el permiso ese mismo día, pasada la hora: el día también es suyo', async () => {
    mockGranted = false;
    await sync(trial, calendar);
    mockGranted = true;
    jest.setSystemTime(at(2, 11));
    await sync(trial, calendar);
    expect(on(2)).toEqual([]);
  });

  it('cambió de cuenta: no queda nada de la anterior', async () => {
    await sync(trial, calendar);
    accountChanged();
    await sync(undefined, calendar);
    expect(mockPhone.has('trial-ending')).toBe(false);
    expect(on(2).length).toBeGreaterThan(0);
  });
});

it('nunca hubo prueba y no se sabe: los avisos de siempre salen igual', async () => {
  await sync(undefined, null);
  expect(on(0)).toEqual(['daily-reminder-0 20']);
});

describe('avisos ignorados, de una apertura a la otra', () => {
  const minutes = (m: number) => new Date(NOW.getTime() + m * 60_000);
  /** Sin racha: por día sale sólo el de las 20. */
  const again = () => syncReminders(PREFS, { ...STATE, streakDays: 0 }, null, null, null);
  /** Programó uno para las 20 y lo abrió por el ícono 5 minutos después de que sonó. */
  const reopened = async () => {
    await again();
    jest.setSystemTime(minutes(10 * 60 + 5));
    await again();
    return loadPushTrack();
  };

  it('entró y practicó dentro de la hora: no es ignorado, aunque se sepa al día siguiente', async () => {
    const waiting = await reopened();
    expect(waiting.ignored).toBe(0);
    expect(waiting.pending).toHaveLength(1);
    jest.setSystemTime(minutes(10 * 60 + 20));
    await recordPractice();
    await again();
    expect((await loadPushTrack()).pending).toHaveLength(1);
    jest.setSystemTime(minutes(24 * 60));
    await again();
    expect(await loadPushTrack()).toMatchObject({ ignored: 0, pending: [] });
  });

  it('entró y no practicó: cuenta cuando pasó la hora', async () => {
    await reopened();
    jest.setSystemTime(minutes(11 * 60 + 1));
    await again();
    expect(await loadPushTrack()).toMatchObject({ ignored: 1, pending: [] });
  });

  it('tocar el aviso y reprogramar a la vez no se pisan', async () => {
    await again();
    const due = minutes(10 * 60).getTime();
    jest.setSystemTime(minutes(10 * 60 + 5));
    await Promise.all([
      markPushOpened({ kind: 'daily', type: 'daily', variant: 'a', due }),
      again(),
    ]);
    const now = await loadPushTrack();
    expect(now.pending).toHaveLength(1);
    expect(now.opened?.due).toBe(due);
  });

  it('otra cuenta no hereda lo que salió para la anterior', async () => {
    await again();
    accountChanged();
    jest.setSystemTime(minutes(12 * 60));
    await again();
    expect(await loadPushTrack()).toMatchObject({ ignored: 0, pending: [] });
  });
});
