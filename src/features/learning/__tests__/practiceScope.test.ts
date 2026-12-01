import type { UnitWithStatus } from '../curriculum';
import { PRACTICE_MIN_WORDS, practiceUnitIds, practiceWords } from '../practiceScope';

const unit = (id: string, completedCount: number, level = 'A1'): UnitWithStatus =>
  ({
    id,
    level,
    position: Number(id.slice(1)),
    completedCount,
    lessons: [],
  }) as unknown as UnitWithStatus;

const words = (unitId: string, n: number) =>
  Array.from({ length: n }, (_, i) => ({ word: { id: `${unitId}-${i}`, unit_id: unitId } }));

describe('practiceUnitIds', () => {
  it('la unidad que está estudiando (la última con lecciones hechas)', () => {
    const units = [unit('u1', 10), unit('u2', 3), unit('u3', 0)];
    expect(practiceUnitIds(units, new Map([['u2', PRACTICE_MIN_WORDS]]))).toEqual(['u2']);
  });

  it('recién empieza una unidad nueva (0 lecciones): repasa la anterior', () => {
    const units = [unit('u1', 10), unit('u2', 10), unit('u3', 0)];
    expect(practiceUnitIds(units, new Map([['u2', 30]]))).toEqual(['u2']);
  });

  it('con pocas palabras aprendidas en la unidad, suma la anterior', () => {
    const units = [unit('u1', 10), unit('u2', 1)];
    expect(
      practiceUnitIds(
        units,
        new Map([
          ['u2', 3],
          ['u1', 40],
        ]),
      ),
    ).toEqual(['u2', 'u1']);
  });

  it('sin lecciones hechas: nada', () => {
    expect(practiceUnitIds([unit('u1', 0)], new Map())).toEqual([]);
  });
});

describe('practiceWords', () => {
  it('sólo las palabras de esas unidades', () => {
    const units = [unit('u1', 10), unit('u2', 2), unit('u3', 0)];
    const entries = [...words('u1', 20), ...words('u2', 10)];
    const picked = practiceWords(entries, units);
    expect(picked).toHaveLength(10);
    expect(picked.every((e) => e.word.unit_id === 'u2')).toBe(true);
  });

  it('si ninguna palabra cae en esas unidades, todas (como antes)', () => {
    const entries = words('otra', 5);
    expect(practiceWords(entries, [unit('u1', 1)])).toHaveLength(5);
  });
});
