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

describe('escalera v2: rangos más anchos, ganar menos y perder más al subir', () => {
  it('cada rango es más ancho que el anterior', () => {
    const widths = TIERS.slice(0, -1).map((t, i) => {
      const from = t.id === 'bronze' ? RATING_CONFIG.ratingFloor : t.minRating;
      return TIERS[i + 1]!.minRating - from;
    });
    expect(widths).toEqual([300, 350, 400, 450, 500, 550, 600]);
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
    expect(swing(1800)).toEqual({ win: 15, loss: -18 });
    expect(swing(2300)).toEqual({ win: 14, loss: -20 });
    expect(swing(2900)).toEqual({ win: 14, loss: -22 });
    expect(swing(3400)).toEqual({ win: 13, loss: -24 });
  });

  it('el % de victorias para sostenerse sube con el rango (24 % en Bronce, 65 % en GM)', () => {
    const breakEven = TIERS.map((t) => t.lossMultiplier / (t.winMultiplier + t.lossMultiplier));
    for (let i = 1; i < breakEven.length; i++)
      expect(breakEven[i]!).toBeGreaterThan(breakEven[i - 1]!);
    expect(breakEven[0]).toBeCloseTo(0.24, 2);
    expect(breakEven.at(-1)).toBeCloseTo(0.65, 2);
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
    const r = computeRatingChange({ rating: 1000, opponentRating: 1000, outcome: 'win' });
    expect(r).toMatchObject({
      before: 1000,
      after: 1000 + Math.round(16 * tierOf('gold').winMultiplier),
      kFactor: 32,
      tierMultiplier: tierOf('gold').winMultiplier,
    });
  });

  it('derrota entre iguales: −16 × multiplicador de derrota', () => {
    const r = computeRatingChange({ rating: 1000, opponentRating: 1000, outcome: 'loss' });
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

  it('respeta los límites exactos de tier', () => {
    expect(getRank(399).tier.id).toBe('bronze');
    expect(getRank(400).label).toBe('Plata III');
    expect(getRank(749).tier.id).toBe('silver');
    expect(getRank(750).label).toBe('Oro III');
    expect(getRank(1150).label).toBe('Platino III');
    expect(getRank(1600).label).toBe('Esmeralda III');
    expect(getRank(2100).label).toBe('Diamante III');
    expect(getRank(2649).tier.id).toBe('diamond');
    expect(getRank(2650).label).toBe('Maestro');
    expect(getRank(3249).label).toBe('Maestro');
    expect(getRank(3250).label).toBe('Gran Maestro');
  });

  it('divisiones de Bronce de 100 puntos', () => {
    expect(getRank(199).label).toBe('Bronce III');
    expect(getRank(200).label).toBe('Bronce II');
    expect(getRank(300).label).toBe('Bronce I');
  });

  it('las divisiones se agrandan con el rango', () => {
    // Plata 400–750: divisiones de ~117; Diamante 2100–2650: de ~183.
    expect(getRank(516).label).toBe('Plata III');
    expect(getRank(517).label).toBe('Plata II');
    expect(getRank(2283).label).toBe('Diamante II');
  });

  it('progreso dentro de la división', () => {
    const r = getRank(1225); // Platino III: 1150–1300
    expect(r.stepMin).toBe(1150);
    expect(r.nextStepMin).toBe(1300);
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
