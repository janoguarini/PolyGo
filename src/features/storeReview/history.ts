import { deviceStorage } from '@/lib/secureStorage';

import { EMPTY_HISTORY, type ReviewHistory } from './rules';

const KEY = 'polygo.storeReview.history';
/** Hasta la 1.0.1: la fecha del único pedido. */
const OLD_KEY = 'polygo.storeReview.asked';

const isTime = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
const times = (v: unknown) => (Array.isArray(v) ? v.filter(isTime) : []);

function parse(raw: string): ReviewHistory | null {
  try {
    const h = JSON.parse(raw) as Partial<Record<keyof ReviewHistory, unknown>>;
    return {
      asks: times(h.asks),
      storeAt: isTime(h.storeAt) ? h.storeAt : null,
      cardClosedAt: isTime(h.cardClosedAt) ? h.cardClosedAt : null,
      cardSeen: times(h.cardSeen),
    };
  } catch {
    return null;
  }
}

/** Falla si el almacenamiento falla: quien llama no pide ni muestra nada. */
export async function loadReviewHistory(now = Date.now()): Promise<ReviewHistory> {
  const raw = await deviceStorage.getItem(KEY);
  const saved = raw ? parse(raw) : null;
  if (saved) return saved;
  const old = await deviceStorage.getItem(OLD_KEY);
  if (!raw && !old) return EMPTY_HISTORY;
  // Ya se le pidió. Si no se entiende cuándo, hoy; y queda guardado, para que la espera corra.
  const at = old ? Date.parse(old) : NaN;
  const history = { ...EMPTY_HISTORY, asks: [at <= now ? at : now] };
  await saveReviewHistory(history);
  return history;
}

const saveReviewHistory = (h: ReviewHistory) => deviceStorage.setItem(KEY, JSON.stringify(h));

let queue: Promise<unknown> = Promise.resolve();

/** De a un cambio por vez. `change` devuelve null para no guardar nada. Devuelve lo que guardó. */
export function updateReviewHistory(
  change: (h: ReviewHistory) => ReviewHistory | null,
): Promise<ReviewHistory | null> {
  const next = queue.then(async () => {
    const changed = change(await loadReviewHistory());
    if (changed) await saveReviewHistory(changed);
    return changed;
  });
  queue = next.catch(() => {});
  return next;
}

/** Panel interno: como si nunca se hubiera pedido. */
export async function resetReviewHistory(): Promise<void> {
  await deviceStorage.removeItem(KEY);
  await deviceStorage.removeItem(OLD_KEY);
}
