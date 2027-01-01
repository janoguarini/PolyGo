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
  const KINDS = ['lesson', 'ranked', 'review'] as const;

  it.each(KINDS.flatMap((a) => KINDS.map((b) => [a, b] as const)))(
    '%s y %s: la primera no muestra, la segunda sí, y vuelve a contar desde cero',
    async (first, second) => {
      const { pacer, show, preload } = setup();
      await pacer.record(first, '1');
      expect(preload).toHaveBeenCalledTimes(1); // ya se pide, para que llegue a la segunda
      await pacer.showIfDue();
      expect(show).not.toHaveBeenCalled();
      await pacer.record(second, '2');
      await pacer.showIfDue();
      expect(show).toHaveBeenCalledTimes(1);
      expect(await pacer.peek()).toEqual({ lesson: 0, ranked: 0, review: 0 });
      await pacer.record(first, '3');
      await pacer.showIfDue();
      expect(show).toHaveBeenCalledTimes(1);
      await pacer.record(second, '4');
      await pacer.showIfDue();
      expect(show).toHaveBeenCalledTimes(2);
    },
  );

  it('lo que guardó una versión anterior se suma', () => {
    expect(adDue(parseCounts('{"lesson":1,"ranked":2,"review":1}'))).toBe(true);
    expect(adDue(parseCounts('{"lesson":0,"ranked":1,"review":0}'))).toBe(false);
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

  it('en gracia no cuenta ni muestra; después empieza de cero', async () => {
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

  it('quien sólo juega Ranked sale de la gracia y ve uno cada 2 partidas', async () => {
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
    for (let i = 4; i <= 7; i++) {
      await pacer.record('ranked', `r${i}`);
      await pacer.showIfDue();
    }
    expect(show).toHaveBeenCalledTimes(2);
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

  it('falta una: con la primera actividad, sea cual sea', () => {
    expect(adNear({ lesson: 0, ranked: 0, review: 0 })).toBe(false);
    expect(adNear({ lesson: 1, ranked: 0, review: 0 })).toBe(true);
    expect(adNear({ lesson: 0, ranked: 1, review: 0 })).toBe(true);
    expect(adNear({ lesson: 0, ranked: 0, review: 1 })).toBe(true);
  });

  it.each([
    ['ya toca', '{"lesson":2}', 1],
    ['toca sumando tipos', '{"lesson":1,"ranked":1}', 1],
    ['falta una sesión', '{"ranked":1}', 1],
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
