import * as StoreReview from 'expo-store-review';
import { Platform } from 'react-native';

import { track } from '@/lib/analytics';
import { claimReview, releaseReview } from '@/lib/promptGate';

import { updateReviewHistory } from './history';
import { addAsk, canAskReview } from './rules';

/** Lo bueno que acaba de pasar. */
export type ReviewMoment = 'ranked_win' | 'rank_up' | 'lesson_3_stars';

/** Anota el intento. Devuelve cuál es en el año, o null si no corresponde pedir. */
async function recordAsk(cancelled: () => boolean): Promise<number | null> {
  let times = 0;
  const saved = await updateReviewHistory((h) => {
    const now = Date.now();
    if (cancelled() || !canAskReview(h, now)) return null;
    const added = addAsk(h, now);
    times = added.times;
    return added.history;
  });
  if (!saved) return null;
  if (!cancelled()) return times;
  // Tocó un botón mientras se guardaba: ese intento no se usó.
  await updateReviewHistory((h) => ({ ...h, asks: h.asks.slice(0, -1) }));
  return null;
}

/**
 * Pide el cuadro nativo, si se puede. Apple y Google deciden si se ve, y no avisan. En TestFlight
 * isAvailableAsync da false: no gasta el intento. `onAsk`: se está pidiendo ahora.
 */
export async function askReview(
  moment: ReviewMoment,
  cancelled: () => boolean,
  onAsk: () => void,
): Promise<void> {
  let asked = false;
  let claimed = false;
  try {
    if (!(await StoreReview.isAvailableAsync()) || cancelled()) return;
    claimed = claimReview();
    if (!claimed) return;
    const times = await recordAsk(cancelled);
    if (times === null) return;
    asked = true;
    onAsk();
    track('store_review_requested', { moment, times });
    const start = Date.now();
    await StoreReview.requestReview();
    // En iPhone vuelve enseguida: no dice nada.
    if (Platform.OS === 'android') track('store_review_returned', { ms: Date.now() - start });
  } catch (error) {
    if (__DEV__) console.warn('store-review', error);
  } finally {
    if (claimed) releaseReview(asked);
  }
}
