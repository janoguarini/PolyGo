import { __setInterfaceLanguageForTests } from '@/i18n';

import { daysAgo, feedRows, type FeedEvent, type FeedRow } from '../feed';
import { feedLine, feedWhen } from '../text';

const ev = (kind: FeedEvent['kind'], at: string, more: Partial<FeedEvent> = {}): FeedEvent => ({
  userId: 'sofi',
  username: 'Sofi',
  avatarId: 'bolt',
  avatarPath: null,
  frameId: null,
  kind,
  value: 7,
  value2: null,
  label: null,
  happenedAt: at,
  eventKey: `${kind}:${at}`,
  cheered: false,
  thanked: false,
  ...more,
});
const kinds = (events: FeedEvent[]) => feedRows(events).map((r) => r.kind);
const streak = ev('streak', '2026-12-28T00:00:00+00:00');
const rank = ev('rank_up', '2026-12-31T10:00:00Z', { value: 695, value2: 710 });
const medal = ev('achievement', '2026-12-31T11:00:00Z', { value: null, label: 'Campeón' });
const wins = ev('wins_week', '2026-12-31T12:00:00Z');
const lessons = ev('lessons_week', '2026-12-31T13:00:00Z');

beforeEach(() => __setInterfaceLanguageForTests('es'));

describe('qué fila se elige', () => {
  it('una por amigo, por importancia y no por fecha', () => {
    const all = [lessons, wins, medal, rank, streak];
    expect(kinds(all)).toEqual(['streak']);
    expect(kinds(all.slice(0, 4))).toEqual(['rank_up']);
    expect(kinds(all.slice(0, 3))).toEqual(['achievement']);
    expect(kinds(all.slice(0, 2))).toEqual(['wins_week']);
  });

  it('de dos medallas, la última', () => {
    const old = { ...medal, label: 'Vieja', happenedAt: '2026-12-29T11:00:00Z' };
    expect(feedRows([old, medal])[0]!.label).toBe('Campeón');
  });

  it('no salen los repasos, las amistades nuevas ni una subida que no cambia el rango que se ve', () => {
    expect(
      feedRows([
        ev('reviews_week', wins.happenedAt),
        ev('new_friend', wins.happenedAt, { value: null }),
        { ...rank, value: 410, value2: 405 },
        { ...medal, label: null },
      ]),
    ).toEqual([]);
  });

  it('lo felicitado sigue, aunque haya algo más importante de antes', () => {
    expect(feedRows([streak, { ...medal, cheered: true }, rank])[0]).toMatchObject({
      kind: 'achievement',
      cheered: true,
    });
  });

  it('hasta que logre algo más nuevo: ahí, lo más importante de lo nuevo', () => {
    expect(feedRows([{ ...rank, cheered: true }, medal, lessons])[0]).toMatchObject({
      kind: 'achievement',
      cheered: false,
    });
  });

  it('la racha del mismo día cuenta como más nueva; la de un día anterior, no', () => {
    const done = { ...medal, cheered: true };
    const at = (day: string) => ev('streak', `${day}T00:00:00+00:00`);
    expect(kinds([done, at('2026-12-31')])).toEqual(['streak']);
    expect(kinds([done, at('2026-12-30')])).toEqual(['achievement']);
  });

  it('una racha ya felicitada no la saca lo del mismo día', () => {
    const today = ev('streak', '2026-12-31T00:00:00+00:00', { cheered: true });
    expect(kinds([today, wins, lessons])).toEqual(['streak']);
    expect(kinds([today, { ...wins, happenedAt: '2027-01-01T08:00:00Z' }])).toEqual(['wins_week']);
  });

  it('entre amigos, lo más reciente primero; lo felicitado en la visita no se mueve', () => {
    const nico = { ...wins, userId: 'nico', username: 'Nico' };
    const [first, second] = feedRows([streak, lessons, nico]);
    expect([first!.username, second!.username]).toEqual(['Nico', 'Sofi']);
    // Felicitar la racha del 28 no trae en su lugar las lecciones del 31.
    const held = new Map<string, FeedRow>([['sofi', second!]]);
    expect(feedRows([streak, lessons, nico], held).map((r) => [r.username, r.kind])).toEqual([
      ['Nico', 'wins_week'],
      ['Sofi', 'streak'],
    ]);
    const thanked = feedRows([{ ...streak, cheered: true, thanked: true }, lessons], held);
    expect(thanked[0]).toMatchObject({ kind: 'streak', cheered: true, thanked: true });
  });
});

describe('textos cortos', () => {
  const now = new Date(2027, 0, 1, 18).getTime();
  const row = (e: FeedEvent) => e as FeedRow;
  const day = (d: string) => row({ ...streak, happenedAt: `${d}T00:00:00+00:00` });

  it('la racha compara el día UTC con el día local de quien mira', () => {
    expect(feedWhen(day('2027-01-01'), now)).toBe('hoy');
    expect(feedWhen(day('2027-01-02'), now)).toBe('hoy');
    expect(feedWhen(day('2026-12-31'), now)).toBe('ayer');
    expect(feedWhen(day('2026-12-29'), now)).toBe('3 d');
    expect(daysAgo('2026-12-31T00:00:00+00:00', new Date(2027, 0, 1, 0, 5).getTime())).toBe(1);
  });

  it('lo semanal y el tiempo corto', () => {
    expect(feedWhen(row(wins), now)).toBe('esta semana');
    const ago = (min: number) =>
      row({ ...rank, happenedAt: new Date(now - min * 60_000).toISOString() });
    expect([0, 12, 300, 3000].map((m) => feedWhen(ago(m), now))).toEqual([
      '1 min',
      '12 min',
      '5 h',
      '2 d',
    ]);
  });

  it('el logro, en el idioma de la app; la medalla, sólo su nombre', () => {
    expect([streak, rank, medal, wins, lessons].map((e) => feedLine(row(e)))).toEqual([
      '7 días de racha',
      'Subió a Oro III',
      'Campeón',
      '7 victorias',
      '7 lecciones',
    ]);
    __setInterfaceLanguageForTests('en');
    expect(feedLine(row(rank))).toBe('Reached Gold III');
  });
});
