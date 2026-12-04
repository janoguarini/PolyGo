import { QueryClient } from '@tanstack/react-query';

import {
  CACHE_VERSION,
  MAX_AGE_MS,
  clearDiskCache,
  hydrateFromDisk,
  isPersistedKey,
  persistToDisk,
  type DiskStore,
} from '../queryDiskCache';

function memoryStore() {
  const files = new Map<string, string>();
  const store: DiskStore = {
    read: (n) => files.get(n) ?? null,
    write: async (n, c) => void files.set(n, c),
    remove: (n) => void files.delete(n),
  };
  return { files, store };
}

const NOW = 1_800_000_000_000;
const POOL = ['learning', 'pool', 'en-es'] as const;
const CURR = ['learning', 'curriculum', 'en-es'] as const;

const snapshot = (userId: string, entries: unknown[], version = CACHE_VERSION) =>
  JSON.stringify({ version, userId, savedAt: NOW, entries });

describe('qué se guarda', () => {
  it('lo necesario para abrir al instante: perfil, camino, progreso y banco de palabras', () => {
    for (const k of [
      POOL,
      CURR,
      ['learning', 'progress', 'u1'],
      ['profile', 'me', 'u1'],
    ])
      expect(isPersistedKey(k)).toBe(true);
    // El resumen (racha) no: el festejo de racha compara el de antes de la lección con el de después.
    for (const k of [
      ['learning', 'summary', 'u1'],
      ['learning', 'words', 'u1', 'en-es'],
      ['learning', 'lesson', 'l1'],
      ['profile', 'matches', 'u1'],
      ['pool'],
    ])
      expect(isPersistedKey(k)).toBe(false);
  });
});

describe('hydrateFromDisk', () => {
  it('carga con su fecha real: React Query decide si refrescar (stale-while-revalidate)', () => {
    const { files, store } = memoryStore();
    const qc = new QueryClient();
    const updatedAt = NOW - 60_000;
    files.set(
      `query-cache-v${CACHE_VERSION}-u1.json`,
      snapshot('u1', [{ key: POOL, data: [{ id: 'w1' }], updatedAt }]),
    );
    expect(hydrateFromDisk(qc, 'u1', store, NOW)).toBe(1);
    expect(qc.getQueryData(POOL)).toEqual([{ id: 'w1' }]);
    expect(qc.getQueryState(POOL)?.dataUpdatedAt).toBe(updatedAt);
  });

  it('nunca carga el archivo de otra cuenta, ni claves que no son contenido', () => {
    const { files, store } = memoryStore();
    const qc = new QueryClient();
    files.set(
      `query-cache-v${CACHE_VERSION}-u1.json`,
      snapshot('u2', [{ key: POOL, data: [1], updatedAt: NOW }]),
    );
    expect(hydrateFromDisk(qc, 'u1', store, NOW)).toBe(0);
    files.set(
      `query-cache-v${CACHE_VERSION}-u1.json`,
      snapshot('u1', [{ key: ['learning', 'lesson', 'l1'], data: [1], updatedAt: NOW }]),
    );
    expect(hydrateFromDisk(qc, 'u1', store, NOW)).toBe(0);
    expect(qc.getQueryData(['learning', 'lesson', 'l1'])).toBeUndefined();
  });

  it('ignora versiones viejas, entradas vencidas, JSON roto y no pisa lo que ya está en memoria', () => {
    const { files, store } = memoryStore();
    const qc = new QueryClient();
    const name = `query-cache-v${CACHE_VERSION}-u1.json`;
    files.set(name, snapshot('u1', [{ key: POOL, data: [1], updatedAt: NOW }], CACHE_VERSION + 1));
    expect(hydrateFromDisk(qc, 'u1', store, NOW)).toBe(0);
    files.set(name, snapshot('u1', [{ key: POOL, data: [1], updatedAt: NOW - MAX_AGE_MS - 1 }]));
    expect(hydrateFromDisk(qc, 'u1', store, NOW)).toBe(0);
    files.set(name, '{roto');
    expect(hydrateFromDisk(qc, 'u1', store, NOW)).toBe(0);
    qc.setQueryData(CURR, ['red']);
    files.set(name, snapshot('u1', [{ key: CURR, data: ['disco'], updatedAt: NOW }]));
    expect(hydrateFromDisk(qc, 'u1', store, NOW)).toBe(0);
    expect(qc.getQueryData(CURR)).toEqual(['red']);
  });

  it('sin disco (web) o con el disco fallando, la app sigue igual', () => {
    const qc = new QueryClient();
    expect(hydrateFromDisk(qc, 'u1', null, NOW)).toBe(0);
    const broken: DiskStore = {
      read: () => {
        throw new Error('EIO');
      },
      write: async () => {},
      remove: () => {},
    };
    expect(hydrateFromDisk(qc, 'u1', broken, NOW)).toBe(0);
  });
});

describe('persistToDisk', () => {
  afterEach(() => jest.useRealTimers());

  it('guarda (agrupado) sólo el contenido que llegó de la red, y se puede volver a cargar', async () => {
    jest.useFakeTimers();
    const { files, store } = memoryStore();
    const qc = new QueryClient();
    const stop = persistToDisk(qc, 'u1', store, 1_000);
    await qc.fetchQuery({ queryKey: POOL, queryFn: async () => [{ id: 'w1' }] });
    await qc.fetchQuery({ queryKey: CURR, queryFn: async () => [{ id: 'u01' }] });
    await qc.fetchQuery({ queryKey: ['learning', 'lesson', 'l1'], queryFn: async () => ['l'] });
    expect(files.size).toBe(0);
    jest.advanceTimersByTime(1_001);
    await Promise.resolve();
    const saved = JSON.parse(files.get(`query-cache-v${CACHE_VERSION}-u1.json`)!);
    expect(saved.entries.map((e: { key: string[] }) => e.key[1]).sort()).toEqual([
      'curriculum',
      'pool',
    ]);
    stop();

    const fresh = new QueryClient();
    expect(hydrateFromDisk(fresh, 'u1', store, Date.now())).toBe(2);
    expect(fresh.getQueryData(POOL)).toEqual([{ id: 'w1' }]);
  });

  it('clearDiskCache borra el archivo de la cuenta', () => {
    const { files, store } = memoryStore();
    files.set(`query-cache-v${CACHE_VERSION}-u1.json`, '{}');
    clearDiskCache('u1', store);
    expect(files.size).toBe(0);
  });
});
