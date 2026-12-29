import {
  adDue,
  adGraceEnded,
  adNear,
  createAdPacer,
  inAdGrace,
  parseCounts,
  type ShowOutcome,
} from '../pacing';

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
    expect(preload).not.toHaveBeenCalled();
    await pacer.record('ranked', 'r2');
    // Una sesión antes de que toque ya se pide (si está cargado o cargando, preload no hace nada).
    expect(preload).toHaveBeenCalledTimes(1);
    await pacer.record('lesson', 'l1');
    await pacer.record('lesson', 'l2');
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

describe('gracia: 3 entre lecciones y partidas de Ranked', () => {
  it('suma lecciones y Ranked en cualquier combinación', () => {
    expect(inAdGrace(0, 0)).toBe(true);
    expect(inAdGrace(2, 0)).toBe(true);
    expect(inAdGrace(3, 0)).toBe(false);
    expect(inAdGrace(0, 2)).toBe(true);
    expect(inAdGrace(0, 3)).toBe(false);
    expect(inAdGrace(1, 2)).toBe(false);
    expect(inAdGrace(2, 1)).toBe(false);
    expect(inAdGrace(1, 1)).toBe(true);
  });

  it('sin dato sigue en gracia, salvo que las lecciones solas ya alcancen', () => {
    expect(inAdGrace(undefined, undefined)).toBe(true);
    expect(inAdGrace(undefined, 10)).toBe(true);
    expect(inAdGrace(2, undefined)).toBe(true);
    expect(inAdGrace(3, undefined)).toBe(false);
  });

  it('en gracia no cuenta ni muestra; después empieza de cero (cada 2 lecciones)', async () => {
    let lessons = 0;
    const show = jest.fn(async () => ({ outcome: 'closed' as const }));
    let stored: string | null = null;
    const pacer = createAdPacer({
      storage: { get: async () => stored, set: async (v) => void (stored = v) },
      show,
      preload: jest.fn(),
      inGrace: () => inAdGrace(lessons, 0),
    });
    for (let i = 1; i <= 3; i++) {
      await pacer.record('lesson', `l${i}`); // la 3.ª se cuenta con el resumen todavía en 2
      await pacer.showIfDue();
      lessons = i;
    }
    expect(show).not.toHaveBeenCalled();
    expect(await pacer.peek()).toEqual({ lesson: 0, ranked: 0, review: 0 });
    await pacer.record('lesson', 'l4');
    await pacer.showIfDue();
    expect(show).not.toHaveBeenCalled();
    await pacer.record('lesson', 'l5');
    await pacer.showIfDue();
    expect(show).toHaveBeenCalledTimes(1);
  });

  it('quien sólo juega Ranked sale de la gracia y ve uno cada 3 partidas', async () => {
    let ranked = 0;
    const show = jest.fn(async () => ({ outcome: 'closed' as const }));
    let stored: string | null = null;
    const pacer = createAdPacer({
      storage: { get: async () => stored, set: async (v) => void (stored = v) },
      show,
      preload: jest.fn(),
      inGrace: () => inAdGrace(0, ranked),
    });
    for (let i = 1; i <= 3; i++) {
      await pacer.record('ranked', `r${i}`);
      await pacer.showIfDue();
      ranked = i;
    }
    expect(show).not.toHaveBeenCalled();
    for (let i = 4; i <= 6; i++) {
      await pacer.record('ranked', `r${i}`);
      await pacer.showIfDue();
    }
    expect(show).toHaveBeenCalledTimes(1);
  });
});

describe('precarga antes de que toque', () => {
  const at = (stored: string | null, over: { grace?: boolean; excluded?: boolean } = {}) => {
    const preload = jest.fn();
    const pacer = createAdPacer({
      storage: { get: async () => stored, set: async () => {} },
      show: async () => ({ outcome: 'closed' }),
      preload,
      inGrace: () => over.grace ?? false,
      isExcluded: () => over.excluded ?? false,
    });
    return { pacer, preload };
  };

  it('falta una: 1 lección, 2 Ranked o 1 repaso', () => {
    expect(adNear({ lesson: 0, ranked: 1, review: 0 })).toBe(false);
    expect(adNear({ lesson: 1, ranked: 0, review: 0 })).toBe(true);
    expect(adNear({ lesson: 0, ranked: 2, review: 0 })).toBe(true);
    expect(adNear({ lesson: 0, ranked: 0, review: 1 })).toBe(true);
  });

  it.each([
    ['ya toca', '{"lesson":2}', 1],
    ['falta una sesión', '{"ranked":2}', 1],
    ['faltan dos', '{"ranked":1}', 0],
    ['nada contado', null, 0],
  ])('al abrir la app, %s', async (_, stored, times) => {
    const { pacer, preload } = at(stored);
    await pacer.prepare();
    expect(preload).toHaveBeenCalledTimes(times);
  });

  it('en gracia, o con Plus o Sin publicidad, no pide nada', async () => {
    for (const over of [{ grace: true }, { excluded: true }]) {
      const { pacer, preload } = at('{"lesson":2}', over);
      await pacer.prepare();
      expect(preload).not.toHaveBeenCalled();
    }
  });

  it('la gracia termina una sola vez, y abrir la app no cuenta como terminarla', () => {
    const p = (lessons?: number, ranked?: number) => ({ lessons, ranked });
    expect(adGraceEnded(p(2, 0), p(3, 0))).toBe(true);
    expect(adGraceEnded(p(1, 1), p(1, 2))).toBe(true);
    expect(adGraceEnded(p(1, 0), p(2, 0))).toBe(false);
    expect(adGraceEnded(p(3, 0), p(4, 0))).toBe(false);
    expect(adGraceEnded(p(), p(8, 2))).toBe(false);
    expect(adGraceEnded(p(2), p(3, 5))).toBe(false);
  });
});
