import type { Query, QueryClient, QueryKey } from '@tanstack/react-query';
import { Platform } from 'react-native';

/**
 * Caché en disco del CONTENIDO del curso (camino y banco de palabras), para no volver a bajarlo en cada
 * arranque en frío: el banco de inglés son ~2,2 MB de JSON y el camino ~570 lecciones.
 *
 * - Sólo ['learning', 'curriculum' | 'pool' | 'progress' | 'coach-home', …] y el perfil propio ['profile', 'me', …]:
 *   lo que hace falta para abrir la app y dibujar el camino. Con eso guardado la app abre AL INSTANTE (sin
 *   «Preparando PolyGo…» ni «Cargando tu camino…») con lo último conocido y lo actualiza por detrás. Las
 *   misiones, la energía, etc. siempre van a la red.
 *   Del Coach, lo de otro día sólo sirve para saber que está encendido (useCoachHome).
 * - Un archivo POR CONSULTA y por usuario (v2): al terminar una lección sólo se reescribe el progreso
 *   (unos KB). En v1 todo iba en un único archivo y cada guardado volvía a serializar el banco de
 *   palabras y los caminos de todos los idiomas (~3 MB de JSON.stringify en el hilo de JS): en Android
 *   eso trababa el scroll de Aprender justo al volver de una lección. Al cambiar de cuenta no se ve el
 *   camino de otra.
 * - Stale-while-revalidate: lo leído del disco entra con su fecha real (`updatedAt`), así React Query
 *   decide con el `staleTime` de cada consulta: si está fresco no sale a la red; si no, se muestra al
 *   instante y se refresca en segundo plano.
 * - Versionado (CACHE_VERSION) y con antigüedad máxima: un formato viejo o una entrada de más de MAX_AGE se
 *   ignora. Cualquier error de disco o de JSON se ignora: la app funciona igual que sin caché. El archivo
 *   único de v1 se migra una vez (se carga, se reparte en archivos v2 y se borra).
 */

export const CACHE_VERSION = 2;
export const LEGACY_VERSION = 1;
export const MAX_AGE_MS = 7 * 24 * 3600_000;
const PERSISTED = new Set<unknown>(['curriculum', 'pool', 'progress', 'coach-home']);
const WRITE_DEBOUNCE_MS = 2_000;

export interface DiskStore {
  read(name: string): string | null;
  write(name: string, content: string): Promise<void>;
  remove(name: string): void;
  /** Nombres de los archivos guardados. */
  list(): string[];
}

/** Una consulta guardada (un archivo). */
interface Entry {
  version: number;
  userId: string;
  key: QueryKey;
  data: unknown;
  updatedAt: number;
}

/** Formato de v1: todo en un archivo. */
interface LegacySnapshot {
  version: number;
  userId: string;
  entries: { key: QueryKey; data: unknown; updatedAt: number }[];
}

export const isPersistedKey = (key: QueryKey) =>
  (key[0] === 'learning' && PERSISTED.has(key[1])) || (key[0] === 'profile' && key[1] === 'me');

const prefix = (userId: string) => `qc${CACHE_VERSION}-${userId}-`;
const legacyName = (userId: string) => `query-cache-v${LEGACY_VERSION}-${userId}.json`;

/** Nombre del archivo de una consulta (la clave real va adentro y se verifica al leer). */
export const entryFileName = (userId: string, key: QueryKey) =>
  `${prefix(userId)}${key
    .map(String)
    .join('.')
    .replace(/[^A-Za-z0-9_.-]/g, '_')}.json`;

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
      list: () => (dir.exists ? dir.list().map((item) => item.name) : []),
    };
  } catch {
    return null;
  }
}

/** Carga una entrada si sirve; true si entró al QueryClient. */
function load(qc: QueryClient, key: unknown, data: unknown, updatedAt: unknown, now: number) {
  if (!Array.isArray(key) || !isPersistedKey(key) || typeof updatedAt !== 'number') return false;
  if (now - updatedAt > MAX_AGE_MS || data === undefined) return false;
  if (qc.getQueryData(key) !== undefined) return false;
  qc.setQueryData(key, data, { updatedAt });
  return true;
}

/** v1 → v2: carga el archivo único, lo reparte en archivos por consulta y lo borra. */
function migrateLegacy(qc: QueryClient, userId: string, store: DiskStore, now: number): number {
  const name = legacyName(userId);
  const raw = store.read(name);
  if (!raw) return 0;
  let n = 0;
  try {
    const snap = JSON.parse(raw) as Partial<LegacySnapshot>;
    if (snap.version === LEGACY_VERSION && snap.userId === userId && Array.isArray(snap.entries)) {
      for (const e of snap.entries) {
        if (!load(qc, e.key, e.data, e.updatedAt, now)) continue;
        n++;
        const entry: Entry = { version: CACHE_VERSION, userId, ...e };
        void store.write(entryFileName(userId, e.key), JSON.stringify(entry)).catch(() => {});
      }
    }
  } catch {
    // JSON roto: se descarta.
  }
  try {
    store.remove(name);
  } catch {
    // Es caché.
  }
  return n;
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
  let n = 0;
  try {
    const mine = store.list().filter((name) => name.startsWith(prefix(userId)));
    for (const name of mine) {
      try {
        const raw = store.read(name);
        if (!raw) continue;
        const e = JSON.parse(raw) as Partial<Entry>;
        if (e.version !== CACHE_VERSION || e.userId !== userId || !Array.isArray(e.key)) continue;
        // El nombre se arma desde la clave: si no coincide, es de otra clave con el mismo nombre.
        if (entryFileName(userId, e.key) !== name) continue;
        if (load(qc, e.key, e.data, e.updatedAt, now)) n++;
      } catch {
        // Un archivo roto no frena a los demás.
      }
    }
    if (mine.length === 0) n += migrateLegacy(qc, userId, store, now);
  } catch {
    return n;
  }
  return n;
}

/**
 * Guarda en disco (agrupado cada WRITE_DEBOUNCE_MS) el contenido que llega de la red: sólo las consultas
 * que cambiaron, cada una en su archivo. Devuelve la función para dejar de escuchar.
 */
export function persistToDisk(
  qc: QueryClient,
  userId: string,
  store: DiskStore | null = defaultStore(),
  debounceMs = WRITE_DEBOUNCE_MS,
): () => void {
  if (!store) return () => {};
  let timer: ReturnType<typeof setTimeout> | null = null;
  const dirty = new Map<string, Query>();
  const flush = () => {
    timer = null;
    const queries = [...dirty.values()];
    dirty.clear();
    for (const q of queries) {
      if (q.state.status !== 'success' || q.state.data === undefined) continue;
      const entry: Entry = {
        version: CACHE_VERSION,
        userId,
        key: q.queryKey,
        data: q.state.data,
        updatedAt: q.state.dataUpdatedAt,
      };
      void store.write(entryFileName(userId, q.queryKey), JSON.stringify(entry)).catch(() => {});
    }
  };
  const unsubscribe = qc.getQueryCache().subscribe((event) => {
    if (event.type !== 'updated' || event.action.type !== 'success') return;
    if (!isPersistedKey(event.query.queryKey)) return;
    dirty.set(event.query.queryHash, event.query);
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
  if (!store) return;
  try {
    for (const name of store.list()) if (name.startsWith(prefix(userId))) store.remove(name);
  } catch {
    // Es caché: si no se puede borrar, la próxima versión o la antigüedad máxima la invalidan.
  }
  try {
    store.remove(legacyName(userId));
  } catch {
    // Ídem.
  }
}
