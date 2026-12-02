import { adDue, createAdPacer, inAdGrace, parseCounts, type ShowOutcome } from '../pacing';

function setup(outcomes: ShowOutcome[] = ['closed'], excluded = false) {
  let stored: string | null = null;
  const show = jest.fn(async () => ({ outcome: outcomes.shift() ?? 'closed' }));
  const preload = jest.fn();
  const pacer = createAdPacer({
    storage: { get: async () => stored, set: async (v) => void (stored = v) },
    show,
    preload,
    isExcluded: () => excluded,
  });
  return { pacer, show, preload, stored: () => stored };
}

describe('ritmo del intersticial', () => {
  it('toca con 2 lecciones, 3 Ranked o 2 repasos', () => {
    expect(adDue({ lesson: 1, ranked: 2, review: 1 })).toBe(false);
    expect(adDue({ lesson: 2, ranked: 0, review: 0 })).toBe(true);
    expect(adDue({ lesson: 0, ranked: 3, review: 0 })).toBe(true);
    expect(adDue({ lesson: 0, ranked: 0, review: 2 })).toBe(true);
  });

  it('no muestra antes de tiempo', async () => {
    const { pacer, show } = setup();
    await pacer.record('lesson', 'a');
    await pacer.record('ranked', 'b');
    await pacer.record('ranked', 'c');
    await pacer.record('review', 'd');
    await pacer.showIfDue();
    expect(show).not.toHaveBeenCalled();
  });

  it('lo primero que se cumple dispara el anuncio y reinicia todo', async () => {
    const { pacer, show, preload } = setup();
    await pacer.record('ranked', 'r1');
    await pacer.record('ranked', 'r2');
    await pacer.record('lesson', 'l1');
    await pacer.record('lesson', 'l2');
    expect(preload).toHaveBeenCalledTimes(1);
    await pacer.showIfDue();
    expect(show).toHaveBeenCalledTimes(1);
    expect(await pacer.peek()).toEqual({ lesson: 0, ranked: 0, review: 0 });
    // Después del reinicio, una sola Ranked más no alcanza.
    await pacer.record('ranked', 'r3');
    await pacer.showIfDue();
    expect(show).toHaveBeenCalledTimes(1);
  });

  it('la misma sesión no cuenta dos veces', async () => {
    const { pacer } = setup();
    await pacer.record('lesson', 'x');
    await pacer.record('lesson', 'x');
    expect((await pacer.peek()).lesson).toBe(1);
  });

  it('si no había anuncio cargado queda pendiente para la próxima salida', async () => {
    const { pacer, show } = setup(['not_ready', 'closed']);
    await pacer.record('review', 'a');
    await pacer.record('review', 'b');
    await pacer.showIfDue();
    expect((await pacer.peek()).review).toBe(2);
    await pacer.showIfDue();
    expect(show).toHaveBeenCalledTimes(2);
    expect((await pacer.peek()).review).toBe(0);
  });

  it('Plus o Sin publicidad: reinicia sin acumular deuda', async () => {
    const { pacer } = setup(['blocked'], true);
    await pacer.record('lesson', 'a');
    await pacer.record('lesson', 'b');
    await pacer.showIfDue();
    expect((await pacer.peek()).lesson).toBe(0);
  });

  it('persiste los contadores y tolera valores rotos', async () => {
    const { pacer, stored } = setup();
    await pacer.record('ranked', 'a');
    expect(parseCounts(stored())).toEqual({ lesson: 0, ranked: 1, review: 0 });
    expect(parseCounts('{roto')).toEqual({ lesson: 0, ranked: 0, review: 0 });
    expect(parseCounts('{"lesson":-3,"ranked":"x"}')).toEqual({ lesson: 0, ranked: 0, review: 0 });
  });
});

describe('gracia de las primeras 4 lecciones', () => {
  it('sin dato o con menos de 4 lecciones, sigue en gracia', () => {
    expect(inAdGrace(undefined)).toBe(true);
    expect(inAdGrace(0)).toBe(true);
    expect(inAdGrace(3)).toBe(true);
    expect(inAdGrace(4)).toBe(false);
  });

  it('en gracia no cuenta ni muestra; después empieza de cero', async () => {
    let lessons = 0;
    const show = jest.fn(async () => ({ outcome: 'closed' as const }));
    let stored: string | null = null;
    const pacer = createAdPacer({
      storage: { get: async () => stored, set: async (v) => void (stored = v) },
      show,
      preload: jest.fn(),
      inGrace: () => inAdGrace(lessons),
    });
    for (let i = 1; i <= 4; i++) {
      await pacer.record('lesson', `l${i}`); // la 4.ª se cuenta con el resumen todavía en 3
      await pacer.record('ranked', `r${i}`);
      await pacer.showIfDue();
      lessons = i;
    }
    expect(show).not.toHaveBeenCalled();
    expect(await pacer.peek()).toEqual({ lesson: 0, ranked: 0, review: 0 });
    await pacer.record('lesson', 'l5');
    await pacer.showIfDue();
    expect(show).not.toHaveBeenCalled();
    await pacer.record('lesson', 'l6');
    await pacer.showIfDue();
    expect(show).toHaveBeenCalledTimes(1);
  });
});
