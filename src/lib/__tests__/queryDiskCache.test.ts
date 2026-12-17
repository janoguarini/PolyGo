import { QueryClient } from '@tanstack/react-query';

import {
  CACHE_VERSION,
  LEGACY_VERSION,
  MAX_AGE_MS,
  clearDiskCache,
  entryFileName,
  hydrateFromDisk,
  isPersistedKey,
  persistToDisk,
  type DiskStore,
} from '../queryDiskCache';

function memoryStore() {
  const files = new Map<string, string>();
  const writes: string[] = [];
  const store: DiskStore = {
    read: (n) => files.get(n) ?? null,
    write: async (n, c) => {
      writes.push(n);
      files.set(n, c);
    },
    remove: (n) => void files.delete(n),
    list: () => [...files.keys()],
  };
  return { files, store, writes };
}

const NOW = 1_800_000_000_000;
const POOL = ['learning', 'pool', 'en-es'] as const;
const CURR = ['learning', 'curriculum', 'en-es'] as const;
const PROGRESS = ['learning', 'progress', 'u1'] as const;

const entry = (
  userId: string,
  key: readonly unknown[],
  data: unknown,
  updatedAt = NOW,
  version = CACHE_VERSION,
) => JSON.stringify({ version, userId, key, data, updatedAt });

const put = (
  files: Map<string, string>,
  userId: string,
  key: readonly unknown[],
  data: unknown,
  updatedAt = NOW,
  version = CACHE_VERSION,
) => files.set(entryFileName(userId, key), entry(userId, key, data, updatedAt, version));

const legacySnapshot = (userId: string, entries: unknown[]) =>
  JSON.stringify({ version: LEGACY_VERSION, userId, savedAt: NOW, entries });

describe('qué se guarda', () => {
  it('lo necesario para abrir al instante: perfil, camino, progreso y banco de palabras', () => {
    for (const k of [POOL, CURR, PROGRESS, ['profile', 'me', 'u1']])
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
    put(files, 'u1', POOL, [{ id: 'w1' }], updatedAt);
    put(files, 'u1', CURR, [{ id: 'u01' }], updatedAt);
    expect(hydrateFromDisk(qc, 'u1', store, NOW)).toBe(2);
    expect(qc.getQueryData(POOL)).toEqual([{ id: 'w1' }]);
    expect(qc.getQueryState(POOL)?.dataUpdatedAt).toBe(updatedAt);
  });

  it('nunca carga los archivos de otra cuenta, ni claves que no son contenido', () => {
    const { files, store } = memoryStore();
    const qc = new QueryClient();
    put(files, 'u2', POOL, [1]);
    // Un archivo con el nombre de u1 pero de otra cuenta adentro.
    files.set(entryFileName('u1', CURR), entry('u2', CURR, [1]));
    expect(hydrateFromDisk(qc, 'u1', store, NOW)).toBe(0);
    put(files, 'u1', ['learning', 'lesson', 'l1'], [1]);
    expect(hydrateFromDisk(qc, 'u1', store, NOW)).toBe(0);
    expect(qc.getQueryData(['learning', 'lesson', 'l1'])).toBeUndefined();
  });

  it('ignora versiones viejas, entradas vencidas, JSON roto y no pisa lo que ya está en memoria', () => {
    const { files, store } = memoryStore();
    const qc = new QueryClient();
    put(files, 'u1', POOL, [1], NOW, CACHE_VERSION + 1);
    expect(hydrateFromDisk(qc, 'u1', store, NOW)).toBe(0);
    put(files, 'u1', POOL, [1], NOW - MAX_AGE_MS - 1);
    expect(hydrateFromDisk(qc, 'u1', store, NOW)).toBe(0);
    files.set(entryFileName('u1', POOL), '{roto');
    put(files, 'u1', PROGRESS, [{ lessonId: 'l1' }]);
    // Un archivo roto no frena a los demás.
    expect(hydrateFromDisk(qc, 'u1', store, NOW)).toBe(1);
    qc.setQueryData(CURR, ['red']);
    put(files, 'u1', CURR, ['disco']);
    expect(hydrateFromDisk(new QueryClient(), 'u1', store, NOW)).toBe(2);
    expect(hydrateFromDisk(qc, 'u1', store, NOW)).toBe(0);
    expect(qc.getQueryData(CURR)).toEqual(['red']);
  });

  it('migra el archivo único de v1: lo carga, lo reparte por consulta y lo borra', async () => {
    const { files, store } = memoryStore();
    const legacy = `query-cache-v${LEGACY_VERSION}-u1.json`;
    files.set(
      legacy,
      legacySnapshot('u1', [
        { key: POOL, data: [{ id: 'w1' }], updatedAt: NOW },
        { key: CURR, data: [{ id: 'u01' }], updatedAt: NOW },
      ]),
    );
    const qc = new QueryClient();
    expect(hydrateFromDisk(qc, 'u1', store, NOW)).toBe(2);
    expect(qc.getQueryData(CURR)).toEqual([{ id: 'u01' }]);
    await Promise.resolve();
    expect(files.has(legacy)).toBe(false);
    expect(hydrateFromDisk(new QueryClient(), 'u1', store, NOW)).toBe(2);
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
      list: () => {
        throw new Error('EIO');
      },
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
    expect([...files.keys()].sort()).toEqual(
      [entryFileName('u1', CURR), entryFileName('u1', POOL)].sort(),
    );
    stop();

    const fresh = new QueryClient();
    expect(hydrateFromDisk(fresh, 'u1', store, Date.now())).toBe(2);
    expect(fresh.getQueryData(POOL)).toEqual([{ id: 'w1' }]);
  });

  it('al cambiar el progreso reescribe sólo el progreso, no el banco ni el camino', async () => {
    jest.useFakeTimers();
    const { store, writes } = memoryStore();
    const qc = new QueryClient();
    const stop = persistToDisk(qc, 'u1', store, 1_000);
    await qc.fetchQuery({ queryKey: POOL, queryFn: async () => [{ id: 'w1' }] });
    await qc.fetchQuery({ queryKey: PROGRESS, queryFn: async () => [] });
    jest.advanceTimersByTime(1_001);
    await Promise.resolve();
    writes.length = 0;
    await qc.fetchQuery({
      queryKey: PROGRESS,
      queryFn: async () => [{ lessonId: 'l1' }],
      staleTime: 0,
    });
    jest.advanceTimersByTime(1_001);
    await Promise.resolve();
    expect(writes).toEqual([entryFileName('u1', PROGRESS)]);
    stop();
  });

  it('clearDiskCache borra los archivos de la cuenta (y el de v1), no los de otra', () => {
    const { files, store } = memoryStore();
    put(files, 'u1', POOL, [1]);
    put(files, 'u1', CURR, [1]);
    put(files, 'u2', POOL, [1]);
    files.set(`query-cache-v${LEGACY_VERSION}-u1.json`, '{}');
    clearDiskCache('u1', store);
    expect([...files.keys()]).toEqual([entryFileName('u2', POOL)]);
  });
});
