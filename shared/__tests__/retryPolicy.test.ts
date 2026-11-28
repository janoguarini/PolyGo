import { classifyError, retryDelayMs, shouldRetryError, withinBudget } from '../retryPolicy';

const pg = (code: string) => ({ code, message: code });

describe('classifyError', () => {
  it.each([
    // Red: supabase-js devuelve los fallos de fetch sin código SQL.
    [{ message: 'TypeError: Network request failed', code: '' }, 'transient'],
    [new TypeError('Network request failed'), 'transient'],
    // Timeout propio (app) y de Node (AbortSignal.timeout).
    [Object.assign(new Error('tardó'), { name: 'RequestTimeoutError' }), 'transient'],
    [Object.assign(new Error('timeout'), { name: 'TimeoutError' }), 'transient'],
    // Cancelación explícita de quien llamó: nunca se reintenta.
    [Object.assign(new Error('aborted'), { name: 'AbortError' }), 'cancelled'],
    // PostgREST sin conexión / pool agotado / caché de esquema / interno.
    [pg('PGRST000'), 'transient'],
    [pg('PGRST001'), 'transient'],
    [pg('PGRST002'), 'transient'],
    [pg('PGRST003'), 'transient'],
    [pg('PGRSTX00'), 'transient'],
    // Conexión, serialización, deadlock, lock, failover.
    [pg('08006'), 'transient'],
    [pg('08001'), 'transient'],
    [pg('40001'), 'transient'],
    [pg('40P01'), 'transient'],
    [pg('55P03'), 'transient'],
    [pg('57P01'), 'transient'],
    [pg('57P03'), 'transient'],
    // Sobrecarga: statement_timeout, demasiadas conexiones, sin memoria.
    [pg('57014'), 'overload'],
    [pg('53300'), 'overload'],
    [pg('53200'), 'overload'],
    // Recursos que no se arreglan solos.
    [pg('53100'), 'permanent'],
    [pg('53400'), 'permanent'],
    // Validación, integridad, autenticación, permisos, negocio, no soportado.
    [pg('22P02'), 'permanent'],
    [pg('22023'), 'permanent'],
    [pg('23505'), 'permanent'],
    [pg('28000'), 'permanent'],
    [pg('28P01'), 'permanent'],
    [pg('42501'), 'permanent'],
    [pg('42883'), 'permanent'],
    [pg('P0001'), 'permanent'],
    [pg('0A000'), 'permanent'],
    // PostgREST: solicitud, esquema, JWT.
    [pg('PGRST116'), 'permanent'],
    [pg('PGRST202'), 'permanent'],
    [pg('PGRST301'), 'permanent'],
    [pg('PGRST303'), 'permanent'],
    // Desconocidos: ante la duda, no.
    [pg('XX000'), 'permanent'],
    [{ code: 42 }, 'permanent'],
    [null, 'permanent'],
    [undefined, 'permanent'],
  ])('%p → %s', (error, expected) => {
    expect(classifyError(error)).toBe(expected);
  });
});

describe('shouldRetryError', () => {
  it('transitorio: hasta el máximo', () => {
    const net = new TypeError('Network request failed');
    expect(shouldRetryError(0, net, { maxTransient: 2 })).toBe(true);
    expect(shouldRetryError(1, net, { maxTransient: 2 })).toBe(true);
    expect(shouldRetryError(2, net, { maxTransient: 2 })).toBe(false);
  });

  it('sobrecarga: un solo reintento aunque el máximo sea mayor (evita retry storms)', () => {
    expect(shouldRetryError(0, pg('57014'), { maxTransient: 5 })).toBe(true);
    expect(shouldRetryError(1, pg('57014'), { maxTransient: 5 })).toBe(false);
    expect(shouldRetryError(0, pg('53300'), { maxTransient: 5, maxOverload: 0 })).toBe(false);
  });

  it('cancelado y permanente: nunca', () => {
    const abort = Object.assign(new Error('x'), { name: 'AbortError' });
    expect(shouldRetryError(0, abort, { maxTransient: 5 })).toBe(false);
    expect(shouldRetryError(0, pg('P0001'), { maxTransient: 5 })).toBe(false);
    expect(shouldRetryError(0, pg('42501'), { maxTransient: 5 })).toBe(false);
  });
});

describe('retryDelayMs', () => {
  it('exponencial con tope y jitter del 50 al 100 %', () => {
    expect(retryDelayMs(0, undefined, {}, () => 0)).toBe(500);
    expect(retryDelayMs(0, undefined, {}, () => 1)).toBe(1_000);
    expect(retryDelayMs(3, undefined, {}, () => 1)).toBe(8_000);
    expect(retryDelayMs(30, undefined, {}, () => 1)).toBe(30_000);
  });

  it('sobrecarga: espera al menos 4 s (con jitter, 2–4 s del piso)', () => {
    expect(retryDelayMs(0, pg('57014'), {}, () => 1)).toBe(4_000);
    expect(retryDelayMs(0, pg('57014'), {}, () => 0)).toBe(2_000);
  });

  it('el jitter reparte a los clientes (no todos esperan lo mismo)', () => {
    let seed = 1;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const delays = new Set(Array.from({ length: 50 }, () => retryDelayMs(2, undefined, {}, rnd)));
    expect(delays.size).toBeGreaterThan(40);
  });
});

describe('withinBudget', () => {
  it('corta cuando la próxima espera pasaría el presupuesto', () => {
    expect(withinBudget(0, 1_000, 20_000, 18_000)).toBe(true);
    expect(withinBudget(0, 3_000, 20_000, 18_000)).toBe(false);
  });
});
