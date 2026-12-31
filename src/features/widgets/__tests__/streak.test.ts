import {
  ALL_STREAK_BACKGROUNDS,
  STREAK_BACKGROUNDS,
  STREAK_FIGURES,
  buildStreakTimeline,
  localDateOf,
  nextDayWithoutActivity,
  nextLocalMidnight,
  streakBackground,
  streakFigure,
  streakProps,
  streakSyncKey,
  type StreakSummary,
  type StreakWidgetInput,
} from '../streak';

const FILES = Object.fromEntries(
  [...ALL_STREAK_BACKGROUNDS, 'flame', 'flame-off'].map((n) => [n, `file:///widgets/${n}`]),
) as StreakWidgetInput['files'];

const label = (n: number) => (n === 1 ? 'día de racha' : 'días de racha');
const sad = new Set<string>(STREAK_BACKGROUNDS.pending.map((n) => FILES[n]));
const happy = new Set<string>(STREAK_BACKGROUNDS.done.map((n) => FILES[n]));

const summary = (over: Partial<StreakSummary> = {}): StreakSummary => ({
  streak_days: 5,
  active_today: false,
  streak_freezes: 0,
  freeze_pending: 0,
  ...over,
});

const input = (s: StreakSummary, now: Date, userId = 'user-1'): StreakWidgetInput => ({
  userId,
  summary: s,
  now,
  files: FILES,
  label,
});

/** 28 nov 2026, 15:00 hora del teléfono. */
const NOW = new Date(2026, 10, 28, 15, 0, 0);
const at = (days: number, hour = 15) => new Date(2026, 10, 28 + days, hour, 0, 0);
const props = (s: StreakSummary, now: Date, userId = 'user-1') =>
  streakProps(input(s, now, userId), s, localDateOf(now));

describe('widget «Racha»: estado y fondo', () => {
  it('1. racha de 5 sin la actividad de hoy → triste, 5 días, llama apagada', () => {
    const p = props(summary(), NOW);
    expect(p).toMatchObject({ state: 'pending', days: 5, label: 'días de racha' });
    expect(sad.has(p.image)).toBe(true);
    expect(p.flame).toBe(FILES['flame-off']);
  });

  it('2. el mismo usuario completa una lección → feliz (lo dice el servidor: active_today)', () => {
    const p = props(summary({ streak_days: 6, active_today: true }), NOW);
    expect(p).toMatchObject({ state: 'done', days: 6 });
    expect(happy.has(p.image)).toBe(true);
    expect(p.flame).toBe(FILES.flame);
  });

  it('3 y 8. muchas actualizaciones el mismo día → siempre el mismo fondo', () => {
    for (const state of [false, true]) {
      const images = new Set(
        Array.from(
          { length: 24 },
          (_, h) => props(summary({ active_today: state }), at(0, h)).image,
        ),
      );
      expect(images.size).toBe(1);
    }
  });

  it('4 y 5. al día siguiente: triste si no estudió (el fondo cambia), feliz si estudió', () => {
    const today = props(summary(), NOW).image;
    const tomorrowSad = props(summary(), at(1)).image;
    expect(sad.has(tomorrowSad)).toBe(true);
    expect(tomorrowSad).not.toBe(today);
    const tomorrowHappy = props(summary({ active_today: true, streak_days: 6 }), at(1));
    expect(tomorrowHappy.state).toBe('done');
    expect(happy.has(tomorrowHappy.image)).toBe(true);
  });

  it('nunca un fondo feliz pendiente ni uno triste hecho; nunca repite el del día anterior', () => {
    for (const user of ['a', 'b', 'c', 'user-1', 'ñandú']) {
      let previous: Record<string, string> = {};
      for (let d = 0; d < 120; d++) {
        const date = at(d);
        for (const active of [false, true]) {
          const p = props(summary({ active_today: active }), date, user);
          expect((active ? happy : sad).has(p.image)).toBe(true);
          expect(p.image).not.toBe(previous[String(active)]);
          previous = { ...previous, [String(active)]: p.image };
        }
      }
    }
  });

  it('cada usuario tiene su propia secuencia y en 30 días salen todos los fondos', () => {
    for (const state of ['pending', 'done'] as const) {
      const seq = (user: string) =>
        Array.from({ length: 30 }, (_, d) => streakBackground(user, localDateOf(at(d)), state));
      expect(seq('ana')).not.toEqual(seq('beto'));
      expect(new Set(seq('ana'))).toEqual(new Set(STREAK_BACKGROUNDS[state]));
      expect(new Set(seq('ana')).size).toBe(6);
    }
  });

  it('en cada bloque de 6 días salen los 6 fondos, en los dos estados', () => {
    const MS_PER_DAY = 86_400_000;
    const start = Math.ceil(Date.UTC(2027, 0, 1) / MS_PER_DAY / 6) * 6;
    const dateOf = (day: number) => new Date(day * MS_PER_DAY).toISOString().slice(0, 10);
    for (const state of ['pending', 'done'] as const) {
      for (let block = 0; block < 20; block++) {
        const days = Array.from({ length: 6 }, (_, k) => dateOf(start + block * 6 + k));
        expect(new Set(days.map((d) => streakBackground('ana', d, state))).size).toBe(6);
      }
    }
  });

  it('Android: una figura por día según el estado, salen todas y nunca se repite la de ayer', () => {
    for (const user of ['ana', 'beto', 'ñandú']) {
      for (const state of ['pending', 'done'] as const) {
        const seq = Array.from({ length: 60 }, (_, d) =>
          streakFigure(user, localDateOf(at(d)), state),
        );
        expect(new Set(seq)).toEqual(new Set(STREAK_FIGURES[state]));
        seq.forEach((figure, d) => d > 0 && expect(figure).not.toBe(seq[d - 1]));
      }
    }
    const p = props(summary({ active_today: true }), NOW);
    expect(STREAK_FIGURES.done).toContain(p.figure);
    expect(props(summary({ active_today: true }), at(0, 23)).figure).toBe(p.figure);
  });

  it('6. sin racha → triste y 0', () => {
    const p = props(summary({ streak_days: 0 }), NOW);
    expect(p).toMatchObject({ state: 'pending', days: 0, label: 'días de racha' });
    expect(sad.has(p.image)).toBe(true);
  });

  it('10. cerrar y abrir la app (otra instancia, misma fecha) → mismo fondo', () => {
    const before = props(summary(), at(0, 9)).image;
    jest.isolateModules(() => {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const fresh = require('../streak') as typeof import('../streak');
      const s = summary();
      expect(fresh.streakProps(input(s, at(0, 21)), s, localDateOf(at(0, 21))).image).toBe(before);
    });
  });
});

describe('widget «Racha»: cambio de día sin abrir la app (timeline de iOS)', () => {
  it('hoy hecho → a la medianoche pasa a triste con el mismo número', () => {
    const timeline = buildStreakTimeline(
      input(summary({ active_today: true, streak_days: 6 }), NOW),
    );
    expect(timeline[0]!.props).toMatchObject({ state: 'done', days: 6 });
    expect(timeline[1]!.date).toEqual(new Date(2026, 10, 29, 0, 0, 0));
    expect(timeline[1]!.props).toMatchObject({ state: 'pending', days: 6 });
    expect(sad.has(timeline[1]!.props.image)).toBe(true);
    // Un día más sin estudiar y sin protectores: se corta.
    expect(timeline[2]!.props).toMatchObject({ state: 'pending', days: 0 });
  });

  it('hoy pendiente sin protectores → a la medianoche la racha se corta (como el servidor)', () => {
    const timeline = buildStreakTimeline(input(summary(), NOW));
    expect(timeline.map((e) => e.props.days)).toEqual([5, 0, 0, 0]);
    expect(timeline.every((e) => e.props.state === 'pending')).toBe(true);
  });

  it('con protectores: la racha sigue mientras alcancen (freeze_pending + 1 ≤ protectores)', () => {
    expect(nextDayWithoutActivity(summary({ streak_freezes: 2 }))).toMatchObject({
      streak_days: 5,
      freeze_pending: 1,
    });
    const timeline = buildStreakTimeline(input(summary({ streak_freezes: 2 }), NOW));
    expect(timeline.map((e) => e.props.days)).toEqual([5, 5, 5, 0]);
    // Ya cubriendo un hueco de 1 con 1 protector: el día siguiente no alcanza.
    expect(
      nextDayWithoutActivity(summary({ streak_freezes: 1, freeze_pending: 1 })).streak_days,
    ).toBe(0);
  });

  it('las medianoches son locales y no dependen de la hora de la sincronización', () => {
    expect(nextLocalMidnight(new Date(2026, 10, 28, 23, 59))).toEqual(new Date(2026, 10, 29));
    expect(nextLocalMidnight(new Date(2026, 10, 30, 0, 0))).toEqual(new Date(2026, 11, 1));
    expect(nextLocalMidnight(new Date(2026, 11, 31, 12, 0))).toEqual(new Date(2027, 0, 1));
  });
});

describe('widget «Racha»: zona horaria y publicaciones', () => {
  it('7. el estado de hoy sale sólo de active_today del servidor: un cambio de hora no lo inventa', () => {
    // Estudió "ayer a la noche" según la zona vieja; el servidor (zona nueva) dice que hoy no: triste.
    const p = props(summary({ active_today: false }), at(0, 1));
    expect(p.state).toBe('pending');
    // Y ninguna entrada futura de la timeline aparece como hecha.
    const timeline = buildStreakTimeline(input(summary({ active_today: true }), at(0, 23)));
    expect(timeline.slice(1).every((e) => e.props.state === 'pending')).toBe(true);
  });

  it('la clave de publicación no cambia con la hora, sí con el día, el estado o el número', () => {
    const key = (s: StreakSummary, now: Date) => streakSyncKey(input(s, now), 'es');
    expect(key(summary(), at(0, 8))).toBe(key(summary(), at(0, 22)));
    expect(key(summary(), at(0, 8))).not.toBe(key(summary(), at(1, 8)));
    expect(key(summary(), NOW)).not.toBe(key(summary({ active_today: true }), NOW));
    expect(key(summary(), NOW)).not.toBe(key(summary({ streak_days: 6 }), NOW));
    expect(streakSyncKey(input(summary(), NOW), 'es')).not.toBe(
      streakSyncKey(input(summary(), NOW), 'en'),
    );
  });

  it('sin archivos copiados: número y estado igual, sin imagen', () => {
    const empty = Object.fromEntries(Object.keys(FILES).map((k) => [k, ''])) as typeof FILES;
    const s = summary();
    const p = streakProps({ ...input(s, NOW), files: empty }, s, localDateOf(NOW));
    expect(p).toMatchObject({ state: 'pending', days: 5, image: '', flame: '' });
  });
});
