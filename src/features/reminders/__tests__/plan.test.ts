import { INTERFACE_LANGUAGES, __setInterfaceLanguageForTests } from '@/i18n';

import {
  lastMomentEligible,
  planAvisos,
  turnTime,
  type PlanContext,
  type PlanInput,
} from '../plan';
import { EMPTY_TRACK, IGNORED_MAX, PAUSE_MS, settleDue } from '../pushTrack';
import type { PlannedNotification } from '../schedule';

jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));
jest.mock('@/lib/secureStorage', () => ({ deviceStorage: {} }));

/** Un martes a las 10 de la mañana. */
const NOW = new Date(2027, 4, 11, 10);
const HOUR = 3_600_000;
const DAY = 24 * HOUR;
const CTX: PlanContext = {
  streakDays: 0,
  activeToday: false,
  missionLeft: null,
  chestReady: false,
  rankGap: null,
  nextLesson: 'Saludos',
  wordOfDay: null,
  coachItem: null,
  language: { name: 'inglés', flag: '🇺🇸' },
  neverPracticed: false,
  signedUpAt: NOW.getTime() - 60 * DAY,
  energyFullAt: null,
  energyMax: 5,
  lastRanked: null,
  prefersRanked: false,
  nextLessonId: 'l1',
  words: ['window', 'bread', 'river', 'cloud'].map((text, i) => ({ id: `w${i}`, text, day: null })),
};
type Over = Partial<Omit<PlanInput, 'ctx'>> & { ctx?: Partial<PlanContext> };
const plan = ({ ctx, ...over }: Over = {}) =>
  planAvisos({
    now: NOW,
    prefs: { enabled: true, hour: 18, minute: 0, chosen: true },
    streakDays: 0,
    activeToday: false,
    streakFreezes: 0,
    freezePending: 0,
    practiceTimes: [],
    track: EMPTY_TRACK,
    os: 'ios',
    ...over,
    ctx: { ...CTX, ...ctx },
  });
const two = (n: number) => String(n).padStart(2, '0');
const dayOf = (d: Date, from = NOW) =>
  Math.round((new Date(d).setHours(12, 0, 0, 0) - new Date(from).setHours(12, 0, 0, 0)) / DAY);
/** «día hora tipo», para leer el calendario de un vistazo. */
const list = (p: PlannedNotification[], from = NOW) =>
  p.map(
    (n) => `${dayOf(n.date, from)} ${two(n.date.getHours())}:${two(n.date.getMinutes())} ${n.type}`,
  );

beforeEach(() => __setInterfaceLanguageForTests('es'));

describe('calendario día por día', () => {
  it('se registró y nunca practicó', () => {
    const ctx = { neverPracticed: true, signedUpAt: NOW.getTime() - 3600_000 };
    expect(list(plan({ ctx }))).toEqual([
      '1 18:00 first_lesson',
      '2 18:00 first_lesson',
      '4 18:00 first_lesson',
      '7 18:00 first_lesson',
      '10 18:00 comeback',
      '14 18:00 comeback',
      '21 18:00 comeback',
      '30 18:00 goodbye',
    ]);
  });

  it('practicó hoy por primera vez', () => {
    expect(list(plan({ streakDays: 1, activeToday: true }))).toEqual([
      '1 18:00 second_day',
      '1 21:00 last_call',
      '2 18:00 comeback',
      '3 18:00 word',
      '4 18:00 comeback',
      '5 18:00 word',
      '6 18:00 comeback',
      '7 18:00 word',
      '10 18:00 comeback',
      '14 18:00 comeback',
      '21 18:00 comeback',
      '30 18:00 goodbye',
    ]);
  });

  it('con racha de 12, sin practicar hoy; perdió la última Ranked y está cerca de subir', () => {
    const ctx = {
      rankGap: { points: 18, next: 'Plata III' },
      lastRanked: { at: NOW.getTime() - DAY, lost: true },
    };
    expect(list(plan({ streakDays: 12, ctx }))).toEqual([
      '0 18:00 streak',
      '0 21:00 last_call',
      '1 18:00 streak_lost',
      '2 18:00 rank_near',
      '3 18:00 last_ranked_lost',
      '4 18:00 rank_near',
      '5 18:00 last_ranked_lost',
      '6 18:00 rank_near',
      '7 18:00 last_ranked_lost',
      '10 18:00 rank_near',
      '14 18:00 rank_near',
      '21 18:00 rank_near',
      '30 18:00 goodbye',
    ]);
  });

  it('se fue, sin racha y con la energía en cero', () => {
    const p = plan({ ctx: { energyFullAt: NOW.getTime() + 20 * 3600_000 } });
    expect(list(p).slice(0, 4)).toEqual([
      '2 18:00 energy_full',
      '3 18:00 word',
      '4 18:00 energy_full',
      '5 18:00 word',
    ]);
    expect(list(p).at(-1)).toBe('30 18:00 goodbye');
  });

  it('con Plus, el día del aviso de su prueba es el único', () => {
    const trial = { date: new Date(2027, 4, 12, 11), title: 'T', body: 'B' };
    const p = plan({ streakDays: 5, activeToday: true, trial });
    expect(p.filter((n) => dayOf(n.date) === 1).map((n) => n.type)).toEqual(['trial_ending']);
    expect(p.some((n) => n.type === 'energy_full')).toBe(false);
  });

  it.each([true, false])(
    'con todo encendido, nada tapa ni corre el aviso de la prueba (recordatorios: %s)',
    (enabled) => {
      const trial = { date: new Date(2027, 4, 12, 11), title: 'T', body: 'B' };
      const p = plan({
        trial,
        lastMoment: true,
        streakDays: 9,
        prefs: { enabled, hour: 18, minute: 0, chosen: true },
        ctx: {
          missionLeft: 1,
          chestReady: true,
          coachItem: { text: 'My sister', on: '2027-05-11' },
          energyFullAt: new Date(2027, 4, 12, 15).getTime(),
        },
      });
      const thatDay = p.filter((n) => dayOf(n.date) === 1);
      expect(thatDay).toEqual([expect.objectContaining({ ...trial, kind: 'trial' })]);
    },
  );

  it('un protector cubre el día: no dice que la racha se pierde', () => {
    const p = plan({ streakDays: 9, activeToday: true, streakFreezes: 1 });
    expect(list(p).slice(0, 4)).toEqual([
      '1 18:00 streak',
      '1 21:00 last_call',
      '2 21:00 last_call',
      '3 18:00 streak_lost',
    ]);
    expect(p[1]!.title).toBe('🧊 Un protector cuida tu racha hoy');
    expect(p[2]!.title).toContain('9 días');
  });
});

describe('prioridad', () => {
  it('la frase de ayer va antes que la racha, que conserva la última llamada', () => {
    const p = plan({ streakDays: 4, ctx: { coachItem: { text: 'My sister', on: '2027-05-10' } } });
    expect(list(p).slice(0, 2)).toEqual(['0 18:00 coach_item', '0 21:00 last_call']);
  });
  it('misión y cofre, sólo el mismo día', () => {
    expect(list(plan({ ctx: { missionLeft: 1, chestReady: true } }))[0]).toBe('0 18:00 mission');
    expect(list(plan({ ctx: { chestReady: true } }))[0]).toBe('0 18:00 chest');
    expect(plan({ ctx: { chestReady: true } }).filter((n) => n.type === 'chest')).toHaveLength(1);
  });
  it('racha de 2 cortada no se lamenta; de 3, sí', () => {
    expect(plan({ streakDays: 2 }).some((n) => n.type === 'streak_lost')).toBe(false);
    expect(plan({ streakDays: 3 }).some((n) => n.type === 'streak_lost')).toBe(true);
  });
  it('Ranked: hasta 30 puntos y desde el segundo día sin jugar', () => {
    const rankGap = { points: 31, next: 'Plata III' };
    expect(plan({ ctx: { rankGap } }).some((n) => n.type === 'rank_near')).toBe(false);
    const near = plan({
      ctx: {
        rankGap: { points: 7, next: 'Oro I' },
        lastRanked: { at: NOW.getTime(), lost: false },
      },
    });
    expect(list(near)[0]).toBe('2 18:00 rank_near');
    expect(near[0]!.title).toBe('⚔️ Te faltan 7 de ELO para Oro I');
  });
  it('abre lo que promete', () => {
    const route = (p: PlannedNotification[], type: string) => p.find((n) => n.type === type)?.route;
    const p = plan({ streakDays: 1, activeToday: true });
    expect(route(p, 'second_day')).toBe('/lesson/l1');
    expect(route(p, 'word')).toBe('/practice?word=w3');
    expect(route(plan({ streakDays: 5, ctx: { prefersRanked: true } }), 'last_call')).toBe(
      '/ranked',
    );
  });
});

describe('límites', () => {
  it('la hora: la elegida manda; si no, su costumbre con 3 días distintos o las 14', () => {
    const never = { enabled: true, hour: 20, minute: 0, chosen: false };
    const sameDay = [1, 2, 3].map((h) => new Date(2027, 4, 10, 16, h).getTime());
    const threeDays = [8, 9, 10].map((d) => new Date(2027, 4, d, 16).getTime());
    expect(turnTime(never, sameDay, NOW)).toEqual({ hour: 14, minute: 0 });
    expect(turnTime(never, threeDays, NOW)).toEqual({ hour: 16, minute: 0 });
    expect(turnTime({ ...never, chosen: true }, threeDays, NOW)).toEqual({ hour: 20, minute: 0 });
    expect(turnTime({ ...never, hour: 8, chosen: true }, [], NOW).hour).toBe(9);
    expect(turnTime({ ...never, hour: 22, chosen: true }, [], NOW).hour).toBe(21);
  });
  it('quien elige las 21 recibe uno solo ese día', () => {
    const p = plan({ streakDays: 5, prefs: { enabled: true, hour: 21, minute: 0, chosen: true } });
    expect(list(p).slice(0, 2)).toEqual(['0 21:00 last_call', '1 21:00 streak_lost']);
  });
  it('si ya practicó, hoy no sale nada; con el aviso diario apagado, sólo la última llamada', () => {
    expect(plan({ streakDays: 5, activeToday: true }).every((n) => dayOf(n.date) > 0)).toBe(true);
    const prefs = { enabled: false, hour: 18, minute: 0, chosen: true };
    expect(list(plan({ streakDays: 5, prefs }))).toEqual(['0 21:00 last_call']);
  });
  it('lo que ya pasó hoy no se programa', () => {
    const at = (h: number) => plan({ streakDays: 5, now: new Date(2027, 4, 11, h, 30) });
    expect(list(at(19))[0]).toBe('0 21:00 last_call');
    expect(dayOf(at(21)[0]!.date)).toBe(1);
  });
  it('en pausa: sin el del turno, con la última llamada', () => {
    const track = { ...EMPTY_TRACK, pausedUntil: NOW.getTime() + PAUSE_MS };
    expect(list(plan({ streakDays: 5, track })).slice(0, 2)).toEqual([
      '0 21:00 last_call',
      '7 18:00 word',
    ]);
  });

  const people: Record<string, Over> = {
    nueva: { ctx: { neverPracticed: true, signedUpAt: NOW.getTime() } },
    primerDia: { streakDays: 1, activeToday: true },
    conRacha: { streakDays: 12, ctx: { missionLeft: 1 } },
    conProtectores: { streakDays: 40, activeToday: true, streakFreezes: 2 },
    seFue: { ctx: { energyFullAt: NOW.getTime() + DAY } },
    ranked: {
      streakDays: 3,
      ctx: {
        prefersRanked: true,
        rankGap: { points: 12, next: 'Oro I' },
        lastRanked: { at: NOW.getTime() - DAY, lost: true },
      },
    },
    plus: {
      streakDays: 6,
      activeToday: true,
      trial: { date: new Date(2027, 4, 13, 11), title: 'T', body: 'B' },
    },
  };
  const cases = INTERFACE_LANGUAGES.flatMap((l) =>
    Object.keys(people).flatMap((who) => ['ios', 'android'].map((os) => [l, who, os] as const)),
  );
  it.each(cases)(
    '%s, %s, %s: hasta 2 por día, en hora y sin dos iguales seguidos',
    (l, who, os) => {
      __setInterfaceLanguageForTests(l);
      for (const lastMoment of [false, true]) {
        const p = plan({ ...people[who], os, lastMoment });
        const perDay = new Map<number, number>();
        for (const [i, n] of p.entries()) {
          const d = dayOf(n.date);
          perDay.set(d, (perDay.get(d) ?? 0) + 1);
          const at = n.date.getHours() * 60 + n.date.getMinutes();
          expect(at).toBeGreaterThanOrEqual(9 * 60);
          if (n.type !== 'last_moment') expect(at).toBeLessThanOrEqual(21 * 60 + 30);
          expect(`${n.title}${n.body}`).not.toMatch(/[{}]|undefined|NaN/);
          if (i > 0)
            expect(`${n.title}|${n.body}`).not.toBe(`${p[i - 1]!.title}|${p[i - 1]!.body}`);
          if (os === 'android') expect(n.title).not.toMatch(/3 (hora|hour|ore|heure)|40 min/i);
        }
        for (const [d, count] of perDay) expect(count).toBeLessThanOrEqual(d >= 2 ? 1 : 2);
      }
    },
  );

  it('entrando cada día sin practicar, el texto de la racha cambia de un día al otro', () => {
    let track = EMPTY_TRACK;
    let before = '';
    for (let d = 0; d < 6; d++) {
      const now = new Date(2027, 4, 11 + d, 10);
      const [first] = plan({ now, streakDays: 5 + d, track });
      expect(first!.type).toBe('streak');
      const text = first!.title.replace(/\d+/, 'N');
      expect(text).not.toBe(before);
      before = text;
      const at = first!.date.getTime();
      track = settleDue(track, [{ ...first!, at }], [at + 60_000], at + DAY);
    }
  });
});

describe('último momento', () => {
  const night = (over: Over = {}) =>
    plan({ streakDays: 5, lastMoment: true, ...over }).filter((n) => n.kind === 'streak');
  it('iPhone 23:20 con los minutos; Android 22:50 sin ellos; nunca los dos', () => {
    expect(list(night())).toEqual(['0 23:20 last_moment']);
    expect(night()[0]!.title).toBe('🔥 Tu racha de 5 días muere en 40 minutos');
    expect(list(night({ os: 'android' }))).toEqual(['0 22:50 last_moment']);
    expect(night({ os: 'android' })[0]!.title).toContain('medianoche');
    expect(night({ streakDays: 1 })[0]!.title).toBe('⏳ 40 minutos para tu segundo día');
  });
  it('afuera quien eligió las 21, tiene protector o ignoró dos noches', () => {
    const prefs = { enabled: true, hour: 21, minute: 0, chosen: true };
    expect(list(night({ prefs }))).toEqual(['0 21:00 last_call']);
    expect(list(night({ streakFreezes: 1 }))[0]).toBe('0 21:00 last_call');
    expect(list(night({ track: { ...EMPTY_TRACK, nights: 2 } }))).toEqual(['0 21:00 last_call']);
    const base = { track: EMPTY_TRACK, activeToday: false, streakFreezes: 0, freezePending: 0 };
    expect(lastMomentEligible({ ...base, prefs, streakDays: 0 })).toBe(false);
  });
});

describe('lo que hace con ellos', () => {
  const due = (i: number, type = 'streak') => ({
    kind: 'smart',
    type,
    variant: 'a',
    at: NOW.getTime() + i * DAY,
  });
  it('cinco ignorados seguidos entrando cada día: una semana de pausa', () => {
    let s = EMPTY_TRACK;
    for (let i = 0; i < IGNORED_MAX; i++) {
      expect(s.pausedUntil).toBe(0);
      s = settleDue(s, [due(i)], [], due(i).at + 3600_000);
    }
    expect(s.pausedUntil).toBe(due(4).at + 3600_000 + PAUSE_MS);
  });
  it('practicar dentro de la hora o tocarlo vuelve a cero', () => {
    const ignored = { ...EMPTY_TRACK, ignored: 4 };
    expect(settleDue(ignored, [due(0)], [due(0).at + 60_000], due(1).at).ignored).toBe(0);
    const tapped = [due(0).at];
    expect(settleDue({ ...ignored, tapped }, [due(0)], [], due(1).at).ignored).toBe(0);
  });
  it('hasta que pasa una hora no se decide nada, y lo pendiente no se pierde', () => {
    const first = due(0);
    const { at } = first;
    const opened = settleDue({ ...EMPTY_TRACK, ignored: 4 }, [first], [], at + 5 * 60_000);
    expect(opened).toMatchObject({ ignored: 4, pausedUntil: 0, variants: { streak: 'a' } });
    expect(opened.pending).toHaveLength(1);
    // Se vuelve a mirar antes de la hora, aunque llegue repetido: sigue siendo uno.
    const again = settleDue(opened, [first], [], at + 30 * 60_000);
    expect(again.pending).toHaveLength(1);
    // Pasada la hora manda lo que practicó dentro de esa hora.
    expect(settleDue(again, [], [at + 40 * 60_000], at + HOUR)).toMatchObject({
      ignored: 0,
      pausedUntil: 0,
      pending: [],
    });
    expect(settleDue(again, [], [at + 2 * HOUR], at + 3 * HOUR).pausedUntil).toBeGreaterThan(0);
  });
  it('entrar por el ícono y practicar todos los días: nunca una pausa', () => {
    let s = EMPTY_TRACK;
    const practices: number[] = [];
    for (let i = 0; i < 12; i++) {
      s = settleDue(s, [due(i)], practices, due(i).at + 60_000);
      practices.push(due(i).at + 15 * 60_000);
      s = settleDue(s, [], practices, due(i).at + 16 * 60_000);
      expect(s).toMatchObject({ ignored: 0, pausedUntil: 0 });
    }
  });
  it('último momento: salvar la racha entrando por el ícono no cuenta como noche ignorada', () => {
    let s = EMPTY_TRACK;
    const practices: number[] = [];
    for (let i = 0; i < 4; i++) {
      s = settleDue(s, [due(i, 'last_moment')], practices, due(i).at + 60_000);
      practices.push(due(i).at + 10 * 60_000);
      expect(s.nights).toBe(0);
    }
  });
  it('lo que salió mientras no entraba no cuenta', () => {
    const away = [0, 1, 2, 3, 4, 5].map((i) => due(i));
    expect(settleDue(EMPTY_TRACK, away, [], due(30).at).pausedUntil).toBe(0);
  });
  it('dos noches seguidas', () => {
    const n = (i: number) => due(i, 'last_moment');
    const one = settleDue(EMPTY_TRACK, [n(0)], [], n(0).at + 3600_000);
    expect(one.nights).toBe(1);
    expect(settleDue(one, [n(1)], [n(1).at + 60_000], n(2).at).nights).toBe(0);
    expect(settleDue(one, [n(1)], [], n(2).at).nights).toBe(2);
  });
});
