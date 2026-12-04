import type { Query, QueryClient, QueryKey } from '@tanstack/react-query';
import { Platform } from 'react-native';

/**
 * Caché en disco del CONTENIDO del curso (camino y banco de palabras), para no volver a bajarlo en cada
 * arranque en frío: el banco de inglés son ~2,2 MB de JSON y el camino ~570 lecciones.
 *
 * - Sólo ['learning', 'curriculum' | 'pool' | 'progress', …] y el perfil propio ['profile', 'me', …]:
 *   lo que hace falta para abrir la app y dibujar el camino. Con eso guardado la app abre AL INSTANTE (sin
 *   «Preparando PolyGo…» ni «Cargando tu camino…») con lo último conocido y lo actualiza por detrás. Las
 *   misiones, la energía, etc. siempre van a la red.
 * - Un archivo POR USUARIO: el camino depende de la ruta asignada a cada cuenta; al cambiar de cuenta no
 *   se ve el camino de otra.
 * - Stale-while-revalidate: lo leído del disco entra con su fecha real (`updatedAt`), así React Query
 *   decide con el `staleTime` de cada consulta: si está fresco no sale a la red; si no, se muestra al
 *   instante y se refresca en segundo plano.
 * - Versionado (CACHE_VERSION) y con antigüedad máxima: un formato viejo o un archivo de más de MAX_AGE se
 *   ignora. Cualquier error de disco o de JSON se ignora: la app funciona igual que sin caché.
 */

export const CACHE_VERSION = 1;
export const MAX_AGE_MS = 7 * 24 * 3600_000;
const PERSISTED = new Set<unknown>(['curriculum', 'pool', 'progress']);
const WRITE_DEBOUNCE_MS = 2_000;

export interface DiskStore {
  read(name: string): string | null;
  write(name: string, content: string): Promise<void>;
  remove(name: string): void;
}

interface Snapshot {
  version: number;
  userId: string;
  savedAt: number;
  entries: { key: QueryKey; data: unknown; updatedAt: number }[];
}

export const isPersistedKey = (key: QueryKey) =>
  (key[0] === 'learning' && PERSISTED.has(key[1])) || (key[0] === 'profile' && key[1] === 'me');

const fileName = (userId: string) => `query-cache-v${CACHE_VERSION}-${userId}.json`;

/** Disco real (expo-file-system, Paths.cache). En web no hay: null. */
function defaultStore(): DiskStore | null {
  if (Platform.OS === 'web') return null;
  try {
    type FileSystem = typeof import('expo-file-system');
    // Carga diferida: en web y en los tests que no tocan disco no hace falta el módulo nativo.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const fs = require('expo-file-system') as FileSystem;
    const { Directory, File, Paths } = fs;
    const dir = new Directory(Paths.cache, 'query-cache');
    return {
      read: (name) => {
        const f = new File(dir, name);
        return f.exists ? f.textSync() : null;
      },
      write: async (name, content) => {
        dir.create({ intermediates: true, idempotent: true });
        await new File(dir, name).write(content);
      },
      remove: (name) => {
        const f = new File(dir, name);
        if (f.exists) f.delete();
      },
    };
  } catch {
    return null;
  }
}

/**
 * Carga lo guardado de `userId` en el QueryClient (síncrono: hay que llamarlo antes de que monten las
 * pantallas que piden estas consultas). No pisa datos que ya estén en memoria. Devuelve cuántas entró.
 */
export function hydrateFromDisk(
  qc: QueryClient,
  userId: string,
  store: DiskStore | null = defaultStore(),
  now: number = Date.now(),
): number {
  if (!store) return 0;
  try {
    const raw = store.read(fileName(userId));
    if (!raw) return 0;
    const snap = JSON.parse(raw) as Partial<Snapshot>;
    if (snap.version !== CACHE_VERSION || snap.userId !== userId || !Array.isArray(snap.entries))
      return 0;
    let n = 0;
    for (const e of snap.entries) {
      if (!Array.isArray(e.key) || !isPersistedKey(e.key) || typeof e.updatedAt !== 'number')
        continue;
      if (now - e.updatedAt > MAX_AGE_MS || e.data === undefined) continue;
      if (qc.getQueryData(e.key) !== undefined) continue;
      qc.setQueryData(e.key, e.data, { updatedAt: e.updatedAt });
      n++;
    }
    return n;
  } catch {
    return 0;
  }
}

/**
 * Guarda en disco (agrupado cada WRITE_DEBOUNCE_MS) el contenido que llega de la red. Devuelve la función
 * para dejar de escuchar.
 */
export function persistToDisk(
  qc: QueryClient,
  userId: string,
  store: DiskStore | null = defaultStore(),
  debounceMs = WRITE_DEBOUNCE_MS,
): () => void {
  if (!store) return () => {};
  let timer: ReturnType<typeof setTimeout> | null = null;
  const flush = () => {
    timer = null;
    const entries = qc
      .getQueryCache()
      .findAll({ predicate: (q: Query) => isPersistedKey(q.queryKey) })
      .filter((q) => q.state.status === 'success' && q.state.data !== undefined)
      .map((q) => ({ key: q.queryKey, data: q.state.data, updatedAt: q.state.dataUpdatedAt }));
    const snap: Snapshot = { version: CACHE_VERSION, userId, savedAt: Date.now(), entries };
    void store.write(fileName(userId), JSON.stringify(snap)).catch(() => {});
  };
  const unsubscribe = qc.getQueryCache().subscribe((event) => {
    if (event.type !== 'updated' || event.action.type !== 'success') return;
    if (!isPersistedKey(event.query.queryKey)) return;
    if (timer) clearTimeout(timer);
    timer = setTimeout(flush, debounceMs);
  });
  return () => {
    unsubscribe();
    if (timer) {
      clearTimeout(timer);
      flush();
    }
  };
}

/** Al cerrar sesión o borrar la cuenta: nada del contenido de esa cuenta queda en el dispositivo. */
export function clearDiskCache(userId: string, store: DiskStore | null = defaultStore()): void {
  try {
    store?.remove(fileName(userId));
  } catch {
    // Es caché: si no se puede borrar, la próxima versión o la antigüedad máxima la invalidan.
  }
}
