/**
 * Cuándo se puede pedir la reseña (el cuadro nativo) y cuándo se ve la tarjeta del perfil. Sólo cuentas: lo
 * guardado está en history.ts.
 */
export const DAY_MS = 86_400_000;
/** Lecciones completadas + partidas de Ranked de la cuenta: ya probó la app lo suficiente para opinar. */
export const REVIEW_ACTIVITIES = 3;
const MAX_ASKS = 3;
const ASKS_WINDOW_MS = 365 * DAY_MS;
const GAP_MS = 30 * DAY_MS;
const CARD_DAYS = 3;
const CARD_REST_MS = 30 * DAY_MS;

export interface ReviewHistory {
  /** Cada vez que se le pidió a la tienda el cuadro nativo (no si se vio: la tienda no lo dice). */
  asks: number[];
  /** Fue a la tienda desde la app. */
  storeAt: number | null;
  /** Cerró la tarjeta. */
  cardClosedAt: number | null;
  /** La última vez que vio la tarjeta en cada día distinto, desde la última pausa. */
  cardSeen: number[];
}

export const EMPTY_HISTORY: ReviewHistory = {
  asks: [],
  storeAt: null,
  cardClosedAt: null,
  cardSeen: [],
};

const recentAsks = (h: ReviewHistory, now: number) =>
  h.asks.filter((at) => now - at < ASKS_WINDOW_MS).length;

/** Como máximo 3 en 365 días, con 30 días o más desde el último o desde que fue a la tienda. */
export function canAskReview(h: ReviewHistory, now: number): boolean {
  const last = Math.max(0, h.storeAt ?? 0, ...h.asks);
  return now - last >= GAP_MS && recentAsks(h, now) < MAX_ASKS;
}

/** Anota un pedido. `times`: cuál es en los últimos 365 días (1, 2 o 3). */
export function addAsk(h: ReviewHistory, now: number): { history: ReviewHistory; times: number } {
  const history = { ...h, asks: [...h.asks, now] };
  return { history, times: recentAsks(history, now) };
}

const sameDay = (a: number, b: number) => new Date(a).toDateString() === new Date(b).toDateString();
const seenOn = (h: ReviewHistory, now: number) => h.cardSeen.some((at) => sameDay(at, now));

/** La cerró o la vio 3 días sin tocarla: vuelve a los 30. Fue a la tienda: nunca más. */
export function cardVisible(h: ReviewHistory, now: number): boolean {
  if (h.storeAt !== null) return false;
  if (h.cardClosedAt !== null && now - h.cardClosedAt < CARD_REST_MS) return false;
  if (h.cardSeen.length < CARD_DAYS || seenOn(h, now)) return true;
  return now - Math.max(...h.cardSeen) >= CARD_REST_MS;
}

/** Anota que hoy la vio. null: ya estaba anotado. */
export function addCardSeen(h: ReviewHistory, now: number): ReviewHistory | null {
  if (seenOn(h, now)) return null;
  // Con los 3 días cumplidos, sólo se vuelve a ver después de la pausa: empieza otra cuenta.
  return { ...h, cardSeen: h.cardSeen.length < CARD_DAYS ? [...h.cardSeen, now] : [now] };
}

export const closeCard = (h: ReviewHistory, now: number): ReviewHistory => ({
  ...h,
  cardClosedAt: now,
  cardSeen: [],
});
