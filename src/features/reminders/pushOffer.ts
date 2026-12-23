import { deviceStorage } from '@/lib/secureStorage';

/**
 * Cuándo ofrecer los avisos: después de la primera lección, repaso o partida (practiceLog), con una
 * pantalla propia antes del permiso del sistema. «Ahora no» no gasta el permiso: se ofrece una vez más,
 * unos días después y también al terminar una práctica.
 */
export const OFFER_MAX = 2;
export const OFFER_AGAIN_MS = 3 * 86_400_000;

/** Ya se pidió el permiso del sistema (la misma marca de las versiones que lo pedían tras el tutorial). */
const ASKED_KEY = 'polygo.push-permission-asked';
const OFFER_KEY = 'polygo.push-offer';

export interface OfferHistory {
  times: number;
  lastAt: number;
}

export function shouldOfferPush(input: {
  asked: boolean;
  history: OfferHistory;
  /** Prácticas terminadas en este teléfono (milisegundos). */
  practiceTimes: readonly number[];
  now: number;
}): boolean {
  const { asked, history, practiceTimes, now } = input;
  if (asked || history.times >= OFFER_MAX) return false;
  // Hace falta una práctica posterior al último ofrecimiento (la primera vez, cualquiera).
  if (!practiceTimes.some((t) => t > history.lastAt)) return false;
  return history.times === 0 || now - history.lastAt >= OFFER_AGAIN_MS;
}

export async function wasPushAsked(): Promise<boolean> {
  return Boolean(await deviceStorage.getItem(ASKED_KEY));
}

export function markPushAsked() {
  return deviceStorage.setItem(ASKED_KEY, '1');
}

export async function loadOfferHistory(): Promise<OfferHistory> {
  const raw = await deviceStorage.getItem(OFFER_KEY);
  if (!raw) return { times: 0, lastAt: 0 };
  const p = JSON.parse(raw) as Partial<OfferHistory>;
  return { times: Number(p.times) || 0, lastAt: Number(p.lastAt) || 0 };
}

export function saveOfferHistory(history: OfferHistory) {
  return deviceStorage.setItem(OFFER_KEY, JSON.stringify(history));
}
