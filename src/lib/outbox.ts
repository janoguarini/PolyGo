import { deviceStorage, type KeyValueStorage } from '@/lib/secureStorage';

/**
 * Bandeja de salida en el dispositivo: lo que terminó la persona se guarda ANTES de mandarlo y se borra
 * cuando el servidor lo confirma. Lo pendiente se reenvía al abrir la app o al volver a primer plano.
 * La usan las lecciones (lessonOutbox) y las sesiones del Coach (coachFinish).
 *
 * - Seguro de repetir: el servidor es idempotente por id.
 * - Por cuenta: cada envío guarda su userId y sólo se reenvía con esa misma sesión iniciada.
 * - Rechazo definitivo: se descarta. Tope de tamaño y de antigüedad: nunca crece sin límite.
 */
export interface Outbox<T> {
  /** Guarda el envío antes de mandarlo. Si el dispositivo no puede guardar, el envío sigue igual. */
  put(userId: string, id: string, input: T): Promise<void>;
  remove(id: string): Promise<void>;
  /** El envío en vivo terminó sin guardarse: ya se puede reenviar, sin esperar REPLAY_AFTER_MS. */
  release(id: string): void;
  pending(): Promise<string[]>;
  /** Lo que `userId` tiene pendiente en este teléfono, en orden. */
  entries(userId: string): Promise<{ id: string; input: T }[]>;
  /**
   * Reenvía lo pendiente de `userId`, en orden. Para en el primer error pasajero (sin red no tiene
   * sentido seguir); descarta los rechazos definitivos y lo vencido. Devuelve cuántos se guardaron.
   */
  replay(userId: string, send: (input: T) => Promise<unknown>): Promise<number>;
}

/** Más que esto pendiente es otra cosa (cuenta rota, servidor caído días): lo más viejo se descarta. */
export const MAX_ENTRIES = 20;
export const MAX_AGE_MS = 7 * 24 * 3600_000;
/** El envío en vivo reintenta ~1-2 min (3 reintentos × timeout): el reenvío no se le adelanta. */
export const REPLAY_AFTER_MS = 3 * 60_000;

export function createOutbox<T>(
  key: string,
  isTransient: (err: unknown) => boolean,
  storage: KeyValueStorage = deviceStorage,
  now: () => number = () => Date.now(),
): Outbox<T> {
  interface Entry {
    userId: string;
    savedAt: number;
    input: T;
  }
  const entryKey = (id: string) => `${key}.${id}`;

  // Los que se están mandando ahora mismo desde esta misma app abierta. Lo que quedó de antes de cerrarla
  // no tiene ningún envío en marcha.
  const live = new Set<string>();

  // Una operación a la vez sobre el índice (guardar y reenviar pueden cruzarse).
  let chain: Promise<unknown> = Promise.resolve();
  const serial = <R>(fn: () => Promise<R>): Promise<R> => {
    const run = chain.then(fn, fn);
    chain = run.catch(() => {});
    return run;
  };

  const readIndex = async (): Promise<string[]> => {
    try {
      const raw = await storage.getItem(key);
      const ids: unknown = raw ? JSON.parse(raw) : [];
      return Array.isArray(ids) ? ids.filter((x): x is string => typeof x === 'string') : [];
    } catch {
      return [];
    }
  };
  const writeIndex = (ids: string[]) => storage.setItem(key, JSON.stringify(ids));

  const readEntry = async (id: string): Promise<Entry | null> => {
    try {
      const raw = await storage.getItem(entryKey(id));
      return raw ? (JSON.parse(raw) as Entry) : null;
    } catch {
      return null;
    }
  };

  const removeUnlocked = async (id: string) => {
    const ids = await readIndex();
    await storage.removeItem(entryKey(id));
    if (ids.includes(id)) await writeIndex(ids.filter((x) => x !== id));
  };

  return {
    put: (userId, id, input) => {
      live.add(id);
      return serial(async () => {
        try {
          const entry: Entry = { userId, savedAt: now(), input };
          await storage.setItem(entryKey(id), JSON.stringify(entry));
          const ids = (await readIndex()).filter((x) => x !== id);
          ids.push(id);
          const drop = ids.splice(0, Math.max(0, ids.length - MAX_ENTRIES));
          await Promise.all(drop.map((old) => storage.removeItem(entryKey(old))));
          await writeIndex(ids);
        } catch {
          // Sin almacenamiento: queda el reintento en memoria de siempre.
        }
      });
    },

    release: (id) => void live.delete(id),

    remove: (id) => {
      live.delete(id);
      return serial(async () => {
        try {
          await removeUnlocked(id);
        } catch {
          // Peor caso: se reenvía y el servidor responde duplicate.
        }
      });
    },

    pending: () => serial(readIndex),

    entries: (userId) =>
      serial(async () => {
        const found: { id: string; input: T }[] = [];
        for (const id of await readIndex()) {
          const entry = await readEntry(id);
          if (entry?.userId === userId) found.push({ id, input: entry.input });
        }
        return found;
      }),

    replay: (userId, send) =>
      serial(async () => {
        let sent = 0;
        for (const id of await readIndex()) {
          const entry = await readEntry(id);
          if (!entry || now() - entry.savedAt > MAX_AGE_MS) {
            await removeUnlocked(id);
            continue;
          }
          const inFlight = live.has(id) && now() - entry.savedAt < REPLAY_AFTER_MS;
          if (entry.userId !== userId || inFlight) continue;
          try {
            await send(entry.input);
            await removeUnlocked(id);
            sent++;
          } catch (err) {
            if (isTransient(err)) break;
            await removeUnlocked(id);
          }
        }
        return sent;
      }),
  };
}
