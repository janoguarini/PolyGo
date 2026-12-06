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

  it('sin lecciones hechas: la primera unidad del camino', () => {
    expect(practiceUnitIds([unit('u1', 0), unit('u2', 0)], new Map())).toEqual(['u1']);
  });

  it('sin unidades: nada', () => {
    expect(practiceUnitIds([], new Map())).toEqual([]);
  });
});

const poolWords = (unitId: string, n: number) =>
  Array.from({ length: n }, (_, i) => ({ id: `${unitId}-${i}`, unit_id: unitId }));

describe('practiceWords', () => {
  it('sólo las palabras de esas unidades', () => {
    const units = [unit('u1', 10), unit('u2', 2), unit('u3', 0)];
    const entries = [...words('u1', 20), ...words('u2', 10)];
    const picked = practiceWords(entries, [], units, 10, 's');
    expect(picked).toHaveLength(10);
    expect(picked.every((w) => w.unit_id === 'u2')).toBe(true);
  });

  it('sin lecciones hechas: palabras de la primera unidad, del banco', () => {
    const units = [unit('u1', 0), unit('u2', 0)];
    const pool = [...poolWords('u1', 15), ...poolWords('u2', 15)];
    const picked = practiceWords([], pool, units, 10, 's');
    expect(picked).toHaveLength(10);
    expect(picked.every((w) => w.unit_id === 'u1')).toBe(true);
  });

  it('pocas aprendidas: primero esas y completa con el resto de la unidad', () => {
    const picked = practiceWords(words('u1', 3), poolWords('u1', 12), [unit('u1', 1)], 10, 's');
    expect(picked).toHaveLength(10);
    expect(new Set(picked.map((w) => w.id)).size).toBe(10);
    expect(
      picked
        .slice(0, 3)
        .map((w) => w.id)
        .sort(),
    ).toEqual(['u1-0', 'u1-1', 'u1-2']);
  });

  it('tema elegido (Repaso por tema, sin empezar): sólo palabras de esa unidad, del banco', () => {
    const units = [unit('u1', 3), unit('u2', 0), unit('u3', 0)];
    const pool = [...poolWords('u1', 15), ...poolWords('u3', 15)];
    const picked = practiceWords(words('u1', 12), pool, units, 10, 's', 'u3');
    expect(picked).toHaveLength(10);
    expect(picked.every((w) => w.unit_id === 'u3')).toBe(true);
  });

  it('si ninguna palabra cae en esas unidades, las aprendidas (como antes)', () => {
    expect(practiceWords(words('otra', 5), [], [unit('u1', 1)], 10, 's')).toHaveLength(5);
  });
});
