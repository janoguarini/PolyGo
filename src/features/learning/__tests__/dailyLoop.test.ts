import { DAILY_LOOP } from '@shared/dailyLoop';

import { courseFinished, dailyLessons } from '../dailyLoop';
import type { UnitWithStatus } from '../curriculum';

jest.mock('@/lib/supabase', () => ({ requireSupabase: jest.fn(), supabase: null }));

const lessons = (n: number) => Array.from({ length: n }, (_, i) => ({ id: `l${i}` }));
const addDays = (day: string, n: number) =>
  new Date(Date.parse(`${day}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);
const ids = (all: { id: string }[], day: string, seed = 'en') =>
  dailyLessons(all, day, seed).map((l) => l.id);

describe('lecciones del repaso diario', () => {
  const all = lessons(503);

  it('5 distintas, una de cada tramo del curso, iguales en cualquier teléfono', () => {
    const today = ids(all, '2027-01-01');
    expect(new Set(today).size).toBe(DAILY_LOOP.lessons);
    today.forEach((id, i) => {
      const n = Number(id.slice(1));
      expect(n).toBeGreaterThanOrEqual(Math.floor((i * 503) / 5));
      expect(n).toBeLessThan(Math.floor(((i + 1) * 503) / 5));
    });
    expect(ids(all, '2027-01-01')).toEqual(today);
  });

  it('cambian cada día y según el curso', () => {
    const today = ids(all, '2027-01-01');
    expect(ids(all, '2027-01-02').filter((id) => today.includes(id))).toEqual([]);
    expect(ids(all, '2027-01-01', 'fr')).not.toEqual(today);
  });

  it('repasan el curso ENTERO: en dos vueltas salen todas, y sigue para siempre', () => {
    const seen = new Set<string>();
    for (let d = 0; d < 202; d++) ids(all, addDays('2027-01-01', d)).forEach((id) => seen.add(id));
    expect(seen.size).toBe(503);
    expect(ids(all, '2040-06-15')).toHaveLength(5);
  });

  it('con menos de 5 lecciones, las que haya', () => {
    expect(ids(lessons(3), '2027-01-01').sort()).toEqual(['l0', 'l1', 'l2']);
    expect(ids([], '2027-01-01')).toEqual([]);
  });
});

describe('curso terminado', () => {
  const unit = (level: string, done: number, total: number) =>
    ({ id: level, level, completedCount: done, lessons: Array(total).fill({}) }) as UnitWithStatus;

  it('sólo sin lecciones por hacer desde tu nivel de inicio', () => {
    expect(courseFinished([unit('A1', 2, 2), unit('A2', 2, 2)], 'A1')).toBe(true);
    expect(courseFinished([unit('A1', 2, 2), unit('A2', 1, 2)], 'A1')).toBe(false);
    // Empezó en A2: el A1 que no hizo no cuenta.
    expect(courseFinished([unit('A1', 0, 2), unit('A2', 2, 2)], 'A2')).toBe(true);
    expect(courseFinished([], 'A1')).toBe(false);
  });
});
