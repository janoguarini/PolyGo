import {
  MAP_CURRENT_ROW_HEIGHT,
  MAP_CURRENT_SIZE,
  MAP_ROW_HEIGHT,
  lessonKind,
  lessonStars,
  mapLayout,
  mapNodeX,
} from '../path';

describe('camino de lecciones', () => {
  it('serpentea de un lado al otro sin sacar ningún nodo del contenedor', () => {
    for (const width of [280, 335, 361, 640]) {
      const sides = new Set<string>();
      for (let i = 0; i < 12; i++) {
        for (const status of ['completed', 'current', 'locked'] as const) {
          const x = mapNodeX(i, width, status);
          expect(x - MAP_CURRENT_SIZE / 2).toBeGreaterThanOrEqual(0);
          expect(x + MAP_CURRENT_SIZE / 2).toBeLessThanOrEqual(width);
          // Nunca en el centro: el camino siempre serpentea.
          expect(Math.abs(x - width / 2)).toBeGreaterThan(width * 0.1);
          sides.add(x > width / 2 ? 'right' : 'left');
        }
      }
      expect(sides).toEqual(new Set(['left', 'right']));
    }
  });

  it('arranca a la izquierda y cruza hacia la derecha', () => {
    const { points } = mapLayout(0, ['current', 'locked', 'locked', 'locked', 'locked'], 335);
    expect(points.map((p) => (p.x > 335 / 2 ? 'right' : 'left'))).toEqual([
      'left',
      'left',
      'left',
      'right',
      'right',
    ]);
  });

  it('continúa la onda entre unidades y agranda la fila de la lección actual', () => {
    const a = mapLayout(0, ['completed', 'current', 'locked'], 335);
    const b = mapLayout(3, ['locked'], 335);
    expect(b.points[0]?.x).toBe(mapNodeX(3, 335, 'locked'));
    expect(a.points[0]?.y).toBe(MAP_ROW_HEIGHT / 2);
    expect((a.points[1]?.y ?? 0) - (a.points[0]?.y ?? 0)).toBe(
      MAP_ROW_HEIGHT / 2 + MAP_CURRENT_ROW_HEIGHT / 2,
    );
    expect(a.height).toBe(2 * MAP_ROW_HEIGHT + MAP_CURRENT_ROW_HEIGHT);
  });

  it('da estrellas según la mejor precisión', () => {
    expect(lessonStars(null)).toBe(0);
    expect(lessonStars(0.5)).toBe(1);
    expect(lessonStars(0.59)).toBe(1);
    expect(lessonStars(0.6)).toBe(2);
    expect(lessonStars(5 / 7)).toBe(2);
    expect(lessonStars(0.85)).toBe(2);
    expect(lessonStars(0.89)).toBe(2);
    expect(lessonStars(0.9)).toBe(3);
    expect(lessonStars(9 / 10)).toBe(3);
    expect(lessonStars(0.96)).toBe(3);
    expect(lessonStars(1)).toBe(3);
  });

  it('reconoce el tipo de lección por su id', () => {
    expect(lessonKind('a1-u01-l03')).toBe('lesson');
    expect(lessonKind('a1-u01-rev2')).toBe('review');
    expect(lessonKind('a1-u01-listen')).toBe('listening');
    expect(lessonKind('a1-u01-words')).toBe('words');
    expect(lessonKind('a1-u01-final')).toBe('final');
  });
});
