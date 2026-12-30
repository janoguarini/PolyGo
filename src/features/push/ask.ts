import type { PhonePermission } from './permission';
import { getPhonePermission } from './permission';
import { loadPushHistory, updatePushHistory, type PushHistory } from './history';

/**
 * El único lugar que decide si corresponde pedir los avisos: así nadie recibe dos pedidos el mismo día.
 *
 * - signup, streak_lost, rank_up: la prueba «permiso-al-registro».
 * - prompt: la ventana al volver de una práctica. streak: la prueba «avisos-en-racha».
 * - trial: al empezar los días gratis de Plus, para el aviso antes del cobro. Es lo único que no espera: sale
 *   siempre que el teléfono deje preguntar, y ese día ya no va otro.
 * - reminder, friends: ofrecimientos al pasar (un botón o una tarjeta dentro de otra pantalla).
 */
export type PushAskSource =
  'signup' | 'streak_lost' | 'rank_up' | 'prompt' | 'streak' | 'trial' | 'reminder' | 'friends';

const PASSIVE = new Set<PushAskSource>(['reminder', 'friends']);

/** La ventana de siempre: dos veces, con tres días de por medio y una práctica nueva. */
export const PROMPT_MAX = 2;
export const PROMPT_AGAIN_MS = 3 * 86_400_000;
/** Con la prueba «permiso-al-registro»: tres veces en total, desde el día siguiente. */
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
  /** Está en la prueba «permiso-al-registro»: la ventana queda sólo para quien nunca vio un pedido. */
  signupTest?: boolean;
}): boolean {
  const { source, permission, history: h, now, practiceTimes = [], signupTest = false } = input;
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
      if (!practiceTimes.some((t) => t > h.lastAt)) return false;
      if (h.times === 0) return true;
      return !signupTest && h.times < PROMPT_MAX && now - h.lastAt >= PROMPT_AGAIN_MS;
    default:
      return h.times < ASK_MAX;
  }
}

/** Lee el permiso y el historial y decide. Ante un error, no se pide. */
export async function mayAskForPush(
  source: PushAskSource,
  extra: { practiceTimes?: readonly number[]; signupTest?: boolean } = {},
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
