import { adDue, createAdPacer, parseCounts, type ShowOutcome } from '../pacing';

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
