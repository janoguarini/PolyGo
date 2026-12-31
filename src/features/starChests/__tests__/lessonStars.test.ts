import { lessonStarGain, starProgress, starsBefore } from '../lessonStars';

describe('lo que suma una lección', () => {
  it('completa el cofre de 50', () => {
    expect(lessonStarGain(48, null, 1)).toEqual({
      before: 48,
      after: 51,
      completed: { stars: 50, polys: 50 },
    });
  });

  it('repetir y sacar lo mismo o menos no suma', () => {
    expect(lessonStarGain(49, 0.7, 0.75)).toEqual({ before: 49, after: 49, completed: null });
    expect(lessonStarGain(49, 1, 0.4).after).toBe(49);
  });

  it('mejorar suma sólo la diferencia', () => {
    expect(lessonStarGain(9, 0.7, 0.95)).toMatchObject({ after: 10, completed: { stars: 10 } });
  });

  it('llegar justo al que ya se tenía no completa nada', () => {
    expect(lessonStarGain(50, null, 1).completed).toBeNull();
  });
});

it('la barra se cuenta desde el cofre anterior', () => {
  expect([10, 25, 50, 100, 150].map(starsBefore)).toEqual([0, 10, 25, 50, 100]);
  expect(starProgress(64, 100)).toBeCloseTo(0.28);
  // El total bajó por debajo del último cofre abierto.
  expect(starProgress(48, 100)).toBe(0);
});
