import { track } from '@/lib/analytics';
import { claimPrompt, releasePrompt } from '@/lib/promptGate';

import { mayAskForPush, recordPushAsk } from './ask';

const PROMPT_ID = 'push-offer';
export const releasePushAsk = () => releasePrompt(PROMPT_ID);

/**
 * Abre un pedido de permiso en ventana, si corresponde: lo decide ask.ts y nunca va junto a otra ventana.
 * Queda anotado al mostrarse. Devuelve si va.
 */
export async function openPushAsk(
  source: 'prompt' | 'streak_lost' | 'rank_up' | 'trial',
  cancelled: () => boolean,
  practiceTimes?: readonly number[],
): Promise<boolean> {
  try {
    if (!(await mayAskForPush(source, { practiceTimes }))) return false;
    if (cancelled() || !claimPrompt(PROMPT_ID, { always: source === 'trial' })) return false;
    const times = await recordPushAsk(source);
    track('push_prompt_shown', { times, source });
    return true;
  } catch {
    return false; // Nunca rompe la app.
  }
}
