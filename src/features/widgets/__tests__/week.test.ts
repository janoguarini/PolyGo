import type { WordRow } from '@/features/learning/api';

import { buildWeekTimeline } from '../content';

const word = (id: string) =>
  ({ id, text: id, translation_es: `${id}-es`, is_published: true }) as unknown as WordRow;
const now = new Date(2026, 11, 30, 15);
const week = ['30', '31', '01', '02', '03', '04', '05'].map((d, i) => ({
  day: i < 2 ? `2026-12-${d}` : `2027-01-${d}`,
  word: word(`w${i}`),
}));

describe('widget gratis con las 7 palabras del servidor', () => {
  it('cada día muestra la de ese día, aunque no abra la app', () => {
    const timeline = buildWeekTimeline(week, now)!;
    expect(timeline).toHaveLength(7);
    expect(timeline.map((e) => e.props.text)).toEqual(week.map((d) => d.word.text.toUpperCase()));
    expect(timeline[2]!.date).toEqual(new Date(2027, 0, 1));
  });

  it('datos de ayer: arranca por la de hoy, no por la primera', () => {
    const later = new Date(2026, 11, 31, 9);
    expect(buildWeekTimeline(week, later)![0]!.props.text).toBe('W1');
  });

  it('sin palabra para hoy: la agenda de siempre', () => {
    expect(buildWeekTimeline(week, new Date(2027, 5, 1))).toBeNull();
  });
});
