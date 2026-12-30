import { Platform } from 'react-native';

import { installedAt, readInstallFile, writeInstallFile } from '@/lib/installFile';
import { deviceStorage } from '@/lib/secureStorage';

/** Lo que se le ofreció a esta instalación. Se borra al desinstalar (src/lib/installFile.ts). */
export interface PushHistory {
  /** Veces que vio un pedido propio (la ventana, la hora en el registro, la racha, el rango). */
  times: number;
  lastAt: number;
  /** Un ofrecimiento al pasar (el botón de la pantalla de racha, la tarjeta de Amigos): no suma veces. */
  passive: { source: string; at: number } | null;
  /** Dijo que no en el permiso del teléfono. */
  deniedAt: number | null;
  /** Compartió un logro: ese día no se le pide nada. */
  sharedAt: number | null;
  /** El permiso la última vez que se miró, para saber si cambió. */
  granted: boolean | null;
}

const FILE = 'push-history.json';
const EMPTY: PushHistory = {
  times: 0,
  lastAt: 0,
  passive: null,
  deniedAt: null,
  sharedAt: null,
  granted: null,
};

/** Hasta la 1.0.1 esto vivía en el llavero. */
const OLD_ASKED = 'polygo.push-permission-asked';
const OLD_OFFER = 'polygo.push-offer';

/** Lo guardado por la versión anterior, sólo si es de esta misma instalación. */
async function fromKeychain(): Promise<PushHistory> {
  const [asked, raw] = await Promise.all([
    deviceStorage.getItem(OLD_ASKED),
    deviceStorage.getItem(OLD_OFFER),
  ]);
  const offer = raw ? (JSON.parse(raw) as { times?: unknown; lastAt?: unknown }) : {};
  const lastAt = Number(offer.lastAt) || 0;
  const mine = lastAt >= (await installedAt());
  return {
    ...EMPTY,
    times: mine ? Number(offer.times) || 0 : 0,
    lastAt: mine ? lastAt : 0,
    // En iPhone la marca puede ser de otra instalación y el teléfono ya dice si se puede preguntar.
    // Android la borra al desinstalar y, tras un primer «no», todavía deja preguntar: ahí sí cuenta.
    deniedAt: asked && Platform.OS === 'android' ? lastAt || 1 : null,
  };
}

let cached: PushHistory | null = null;
let loading: Promise<PushHistory> | null = null;

export function loadPushHistory(): Promise<PushHistory> {
  if (cached) return Promise.resolve(cached);
  loading ??= (async () => {
    const saved = await readInstallFile<Partial<PushHistory>>(FILE);
    cached = saved
      ? { ...EMPTY, ...saved }
      : await fromKeychain().catch((): PushHistory => ({ ...EMPTY }));
    if (!saved) await writeInstallFile(FILE, cached).catch(() => {});
    return cached;
  })().finally(() => {
    loading = null;
  });
  return loading;
}

/** Cambia una parte. En memoria vale al instante; si el disco falla, hasta cerrar la app. */
export async function updatePushHistory(
  change: Partial<PushHistory> | ((h: PushHistory) => Partial<PushHistory>),
): Promise<void> {
  const now = await loadPushHistory();
  cached = { ...now, ...(typeof change === 'function' ? change(now) : change) };
  await writeInstallFile(FILE, cached).catch(() => {});
}

/** Panel interno y pruebas: como recién instalada. */
export async function resetPushHistory(): Promise<void> {
  cached = { ...EMPTY };
  await writeInstallFile(FILE, cached).catch(() => {});
}

/** Sólo para pruebas: olvida lo que está en memoria, como al cerrar la app. */
export function __forgetPushHistory() {
  cached = null;
  loading = null;
}
