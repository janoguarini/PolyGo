import type { PhonePermission } from './permission';
import { getPhonePermission } from './permission';
import { loadPushHistory, updatePushHistory, type PushHistory } from './history';

/**
 * El único lugar que decide si corresponde pedir los avisos: así nadie recibe dos pedidos el mismo día.
 *
 * - signup: al terminar el registro. streak_lost, rank_up: al perder la racha y al subir de rango.
 * - prompt: la ventana al volver de una práctica, sólo para quien nunca vio un pedido.
 * - streak: la prueba «avisos-en-racha».
 * - trial: al empezar los días gratis de Plus, para el aviso antes del cobro. Es lo único que no espera: sale
 *   siempre que el teléfono deje preguntar, y ese día ya no va otro.
 * - reminder, friends: ofrecimientos al pasar (un botón o una tarjeta dentro de otra pantalla).
 */
export type PushAskSource =
  'signup' | 'streak_lost' | 'rank_up' | 'prompt' | 'streak' | 'trial' | 'reminder' | 'friends';

const PASSIVE = new Set<PushAskSource>(['reminder', 'friends']);

/** Tres veces en total, desde el día siguiente. */
export const ASK_MAX = 3;

const sameDay = (a: number | null | undefined, b: number) =>
  Boolean(a) && new Date(a!).toDateString() === new Date(b).toDateString();

export function decidePushAsk(input: {
  source: PushAskSource;
  permission: PhonePermission;
  history: PushHistory;
  now: number;
  /** Prácticas terminadas en este teléfono. */
  practiceTimes?: readonly number[];
}): boolean {
  const { source, permission, history: h, now, practiceTimes = [] } = input;
  // Manda el teléfono; y si ahí dijo que no, no se insiste.
  if (permission.granted || !permission.canAskAgain) return false;
  if (source === 'trial') return true;
  if (h.deniedAt) return false;
  if (sameDay(h.sharedAt, now) || sameDay(h.lastAt, now)) return false;
  if (h.passive && h.passive.source !== source && sameDay(h.passive.at, now)) return false;
  switch (source) {
    case 'reminder':
    case 'friends':
      return true;
    case 'streak':
      return h.times === 0;
    case 'prompt':
      return h.times === 0 && practiceTimes.length > 0;
    default:
      return h.times < ASK_MAX;
  }
}

/** Lee el permiso y el historial y decide. Ante un error, no se pide. */
export async function mayAskForPush(
  source: PushAskSource,
  extra: { practiceTimes?: readonly number[] } = {},
): Promise<boolean> {
  try {
    const [permission, history] = await Promise.all([getPhonePermission(), loadPushHistory()]);
    return decidePushAsk({ source, permission, history, now: Date.now(), ...extra });
  } catch {
    return false;
  }
}

/** Se anota al mostrarlo: aunque cierre la app, cuenta como ofrecido. Devuelve qué vez es. */
export async function recordPushAsk(source: PushAskSource, now = Date.now()): Promise<number> {
  if (PASSIVE.has(source)) {
    await updatePushHistory({ passive: { source, at: now } });
  } else {
    await updatePushHistory((h) => ({ times: h.times + 1, lastAt: now }));
  }
  return (await loadPushHistory()).times;
}

/** Compartió un logro: ese día no se le piden los avisos. */
export const recordShared = (now = Date.now()) => updatePushHistory({ sharedAt: now });
