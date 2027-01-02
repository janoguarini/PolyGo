import {
  RATING_CONFIG,
  TIERS,
  computeRatingChange,
  expectedScore,
  getRank,
  isPlaced,
  repeatOpponentMultiplier,
  tierMultiplier,
} from '../ranking';

const tierOf = (id: string) => TIERS.find((t) => t.id === id)!;

describe('expectedScore', () => {
  it('es 0.5 con ratings iguales', () => {
    expect(expectedScore(1000, 1000)).toBeCloseTo(0.5);
  });

  it('las expectativas de ambos jugadores suman 1', () => {
    expect(expectedScore(1200, 1000) + expectedScore(1000, 1200)).toBeCloseTo(1);
  });

  it('400 puntos de diferencia ≈ 0.909', () => {
    expect(expectedScore(1400, 1000)).toBeCloseTo(10 / 11, 3);
  });
});

describe('escalera: ganar menos y perder más al subir', () => {
  it('300 puntos por rango hasta Oro y 600 desde Platino', () => {
    const widths = TIERS.slice(0, -1).map((t, i) => {
      const from = t.id === 'bronze' ? RATING_CONFIG.ratingFloor : t.minRating;
      return TIERS[i + 1]!.minRating - from;
    });
    expect(widths).toEqual([300, 300, 300, 600, 600, 600, 600]);
  });

  it('al subir, el multiplicador de victoria baja y el de derrota sube', () => {
    for (let i = 1; i < TIERS.length; i++) {
      expect(TIERS[i]!.winMultiplier).toBeLessThan(TIERS[i - 1]!.winMultiplier);
      expect(TIERS[i]!.lossMultiplier).toBeGreaterThan(TIERS[i - 1]!.lossMultiplier);
    }
  });

  it('partida pareja: Bronce +26/−8 … Gran Maestro +13/−24', () => {
    const swing = (rating: number) => ({
      win: computeRatingChange({ rating, opponentRating: rating, outcome: 'win' }).delta,
      loss: computeRatingChange({ rating, opponentRating: rating, outcome: 'loss' }).delta,
    });
    expect(swing(250)).toEqual({ win: 26, loss: -8 });
    expect(swing(550)).toEqual({ win: 21, loss: -12 });
    expect(swing(900)).toEqual({ win: 18, loss: -15 });
    expect(swing(1300)).toEqual({ win: 16, loss: -17 });
    expect(swing(1800)).toEqual({ win: 14, loss: -22 });
    expect(swing(2300)).toEqual({ win: 12, loss: -30 });
    expect(swing(2900)).toEqual({ win: 9, loss: -35 });
    expect(swing(3400)).toEqual({ win: 7, loss: -36 });
  });

  it('el % de victorias para sostenerse sube con el rango (24 % en Bronce, 83 % en GM)', () => {
    const breakEven = TIERS.map((t) => t.lossMultiplier / (t.winMultiplier + t.lossMultiplier));
    for (let i = 1; i < breakEven.length; i++)
      expect(breakEven[i]!).toBeGreaterThan(breakEven[i - 1]!);
    expect(breakEven[0]).toBeCloseTo(0.24, 2);
    expect(breakEven.at(-1)).toBeCloseTo(0.83, 2);
  });

  it('el multiplicador es el del rango de ANTES de la partida', () => {
    expect(tierMultiplier(399, 1)).toBe(tierOf('bronze').winMultiplier);
    expect(tierMultiplier(400, 1)).toBe(tierOf('silver').winMultiplier);
    expect(tierMultiplier(400, -1)).toBe(tierOf('silver').lossMultiplier);
    expect(tierMultiplier(400, 0)).toBe(1);
  });
});

describe('computeRatingChange', () => {
  it('victoria entre iguales: 16 × multiplicador del rango', () => {
    const r = computeRatingChange({ rating: 900, opponentRating: 900, outcome: 'win' });
    expect(r).toMatchObject({
      before: 900,
      after: 900 + Math.round(16 * tierOf('gold').winMultiplier),
      kFactor: 32,
      tierMultiplier: tierOf('gold').winMultiplier,
    });
  });

  it('derrota entre iguales: −16 × multiplicador de derrota', () => {
    const r = computeRatingChange({ rating: 900, opponentRating: 900, outcome: 'loss' });
    expect(r.delta).toBe(-Math.round(16 * tierOf('gold').lossMultiplier));
  });

  it('empate entre iguales: 0', () => {
    const r = computeRatingChange({ rating: 1000, opponentRating: 1000, outcome: 'draw' });
    expect(r.delta).toBe(0);
  });

  it('empate contra un rival superior suma rating', () => {
    const r = computeRatingChange({ rating: 1000, opponentRating: 1200, outcome: 'draw' });
    expect(r.delta).toBeGreaterThan(0);
  });

  it('ganar contra un rival superior da más que contra uno inferior', () => {
    const vsHigher = computeRatingChange({ rating: 1000, opponentRating: 1200, outcome: 'win' });
    const vsLower = computeRatingChange({ rating: 1000, opponentRating: 800, outcome: 'win' });
    expect(vsHigher.delta).toBeGreaterThan(vsLower.delta);
  });

  it('perder contra un rival inferior castiga más', () => {
    const vsLower = computeRatingChange({ rating: 1200, opponentRating: 1000, outcome: 'loss' });
    const vsHigher = computeRatingChange({ rating: 1200, opponentRating: 1400, outcome: 'loss' });
    expect(vsLower.delta).toBeLessThan(vsHigher.delta);
  });

  it('dentro de Platino (×1 / ×1,05) queda casi de suma cero', () => {
    const a = computeRatingChange({ rating: 1337, opponentRating: 1242, outcome: 'win' });
    const b = computeRatingChange({ rating: 1242, opponentRating: 1337, outcome: 'loss' });
    expect(Math.abs(a.delta + b.delta)).toBeLessThanOrEqual(1);
  });

  it('sin posicionar: perder o empatar no mueve el rating; la primera victoria sí', () => {
    const base = { rating: 100, opponentRating: 110, placed: false };
    expect(computeRatingChange({ ...base, outcome: 'loss' }).delta).toBe(0);
    expect(computeRatingChange({ ...base, outcome: 'draw' }).delta).toBe(0);
    const win = computeRatingChange({ ...base, outcome: 'win' });
    expect(win.delta).toBe(26);
    expect(getRank(win.after).label).toBe('Bronce III');
  });

  it('nunca baja del piso de rating', () => {
    const r = computeRatingChange({
      rating: RATING_CONFIG.ratingFloor + 3,
      opponentRating: 100,
      outcome: 'loss',
    });
    expect(r.after).toBe(RATING_CONFIG.ratingFloor);
    expect(r.delta).toBe(-3);
  });

  it('diferencias extremas siguen acotadas por K × multiplicador', () => {
    const r = computeRatingChange({ rating: 100, opponentRating: 3000, outcome: 'win' });
    expect(r.delta).toBeLessThanOrEqual(Math.ceil(32 * tierOf('bronze').winMultiplier));
    expect(r.delta).toBeGreaterThan(0);
  });

  it('anti-farming: reduce y luego anula el rating contra el mismo rival', () => {
    const base = { rating: 1300, opponentRating: 1300, outcome: 'win' as const };
    expect(computeRatingChange({ ...base, matchesAgainstOpponentInWindow: 2 }).delta).toBe(16);
    expect(computeRatingChange({ ...base, matchesAgainstOpponentInWindow: 3 }).delta).toBe(8);
    expect(computeRatingChange({ ...base, matchesAgainstOpponentInWindow: 5 }).delta).toBe(0);
  });
});

describe('repeatOpponentMultiplier', () => {
  it('sigue la tabla configurada', () => {
    expect(repeatOpponentMultiplier(1)).toBe(1);
    expect(repeatOpponentMultiplier(4)).toBe(0.5);
    expect(repeatOpponentMultiplier(9)).toBe(0);
  });
});

describe('getRank', () => {
  it('el rating inicial es Bronce III, al principio del escalón', () => {
    const r = getRank(RATING_CONFIG.initialRating);
    expect(r.label).toBe('Bronce III');
    expect(r.progress).toBe(0);
  });

  const STEPS: [from: number, label: string][] = [
    [0, 'Bronce III'],
    [200, 'Bronce II'],
    [300, 'Bronce I'],
    [400, 'Plata III'],
    [500, 'Plata II'],
    [600, 'Plata I'],
    [700, 'Oro III'],
    [800, 'Oro II'],
    [900, 'Oro I'],
    [1000, 'Platino III'],
    [1200, 'Platino II'],
    [1400, 'Platino I'],
    [1600, 'Esmeralda III'],
    [1800, 'Esmeralda II'],
    [2000, 'Esmeralda I'],
    [2200, 'Diamante III'],
    [2400, 'Diamante II'],
    [2600, 'Diamante I'],
    [2800, 'Maestro'],
    [3400, 'Gran Maestro'],
  ];

  it.each(STEPS.slice(1).map(([from, label], i) => [from - 1, STEPS[i]![1], from, label] as const))(
    '%i es %s y %i es %s',
    (last, before, from, label) => {
      expect(getRank(last).label).toBe(before);
      expect(getRank(last).nextStepMin).toBe(from);
      expect(getRank(from)).toMatchObject({ label, stepMin: from });
    },
  );

  it('una victoria que cruza cada límite sube de escalón', () => {
    for (const [i, [from, label]] of STEPS.entries()) {
      if (i === 0) continue;
      const rating = from - 1;
      const { after } = computeRatingChange({ rating, opponentRating: rating, outcome: 'win' });
      expect([getRank(rating).label, getRank(after).label]).toEqual([STEPS[i - 1]![1], label]);
    }
  });

  it('1014 es Platino III y 812 es Oro II', () => {
    expect(getRank(1014).label).toBe('Platino III');
    expect(getRank(812).label).toBe('Oro II');
  });

  it('progreso dentro de la división', () => {
    const r = getRank(1100); // Platino III: 1000–1200
    expect(r.stepMin).toBe(1000);
    expect(r.nextStepMin).toBe(1200);
    expect(r.progress).toBeCloseTo(0.5);
  });

  it('Gran Maestro no tiene siguiente escalón', () => {
    const r = getRank(3400);
    expect(r.nextStepMin).toBeNull();
    expect(r.progress).toBe(1);
  });

  it('el progreso siempre está entre 0 y 1', () => {
    for (let rating = 0; rating <= 3600; rating += 7) {
      const { progress } = getRank(rating);
      expect(progress).toBeGreaterThanOrEqual(0);
      expect(progress).toBeLessThanOrEqual(1);
    }
  });
});

describe('isPlaced', () => {
  it('se posiciona con la primera victoria', () => {
    expect(isPlaced({ wins: 0 })).toBe(false);
    expect(isPlaced({ wins: 1 })).toBe(true);
  });
});
