import {
  RequestTimeoutError,
  createFetchWithTimeout,
  isPermanentError,
  retryDelayWithJitter,
  shouldRetry,
  timeoutFor,
} from '../network';

describe('timeoutFor', () => {
  it('da más tiempo a Storage y a Edge Functions', () => {
    expect(timeoutFor('https://x.supabase.co/rest/v1/words')).toBe(20_000);
    expect(timeoutFor('https://x.supabase.co/storage/v1/object/avatars/a.jpg')).toBe(120_000);
    expect(timeoutFor('https://x.supabase.co/functions/v1/learning-session')).toBe(30_000);
  });
});

describe('createFetchWithTimeout', () => {
  afterEach(() => jest.useRealTimers());

  /** fetch falso que nunca responde y rechaza al abortarse, como el real. */
  const hangingFetch = jest.fn(
    (_input: unknown, init?: RequestInit) =>
      new Promise<Response>((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => reject(new Error('Aborted')));
      }),
  ) as unknown as typeof fetch;

  it('rechaza con RequestTimeoutError al vencer el tope', async () => {
    jest.useFakeTimers();
    const f = createFetchWithTimeout(hangingFetch, () => 1_000);
    const p = f('https://x/rest/v1/a');
    jest.advanceTimersByTime(1_001);
    await expect(p).rejects.toBeInstanceOf(RequestTimeoutError);
  });

  it('respeta la cancelación de quien llama (no la disfraza de timeout)', async () => {
    const f = createFetchWithTimeout(hangingFetch, () => 60_000);
    const outer = new AbortController();
    const p = f('https://x/rest/v1/a', { signal: outer.signal });
    outer.abort();
    await expect(p).rejects.toThrow('Aborted');
  });

  it('deja pasar la respuesta normal', async () => {
    const ok = { ok: true } as Response;
    const f = createFetchWithTimeout((async () => ok) as unknown as typeof fetch, () => 1_000);
    await expect(f('https://x/rest/v1/a')).resolves.toBe(ok);
  });
});

describe('reintentos', () => {
  it('espera exponencial con tope y jitter del 50 al 100 %', () => {
    expect(retryDelayWithJitter(0, undefined, () => 0)).toBe(500);
    expect(retryDelayWithJitter(0, undefined, () => 1)).toBe(1_000);
    expect(retryDelayWithJitter(3, undefined, () => 1)).toBe(8_000);
    expect(retryDelayWithJitter(20, undefined, () => 1)).toBe(30_000);
  });

  it('no reintenta errores permanentes', () => {
    for (const code of ['P0001', '42501', '42883', '23505', '22P02', 'PGRST116', 'PGRST301'])
      expect(isPermanentError({ code })).toBe(true);
    for (const code of ['40001', '40P01', '53300', '57014', '08006', 'PGRST000', undefined])
      expect(isPermanentError({ code })).toBe(false);
    expect(isPermanentError(new TypeError('Network request failed'))).toBe(false);
    // Sin error reconocible: ante la duda no se reintenta (shared/retryPolicy).
    expect(isPermanentError(null)).toBe(true);
    expect(retryDelayWithJitter(0, { code: '57014' }, () => 1)).toBe(4_000);
  });

  it('shouldRetry corta en el máximo', () => {
    const r = shouldRetry(2);
    expect(r(0, new Error('red'))).toBe(true);
    expect(r(2, new Error('red'))).toBe(false);
    expect(r(0, { code: 'P0001' })).toBe(false);
  });
});
