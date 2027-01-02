import { EXPERIMENTS } from '@/features/experiments';
import { enterExperiment } from '@/features/experiments/enter';
import { track } from '@/lib/analytics';
import { claimPrompt, releasePrompt } from '@/lib/promptGate';

import { mayAskForPush, recordPushAsk } from './ask';

const PROMPT_ID = 'push-offer';
export const releasePushAsk = () => releasePrompt(PROMPT_ID);

/**
 * Abre un pedido de permiso en ventana, si corresponde: lo decide ask.ts, los de racha y rango son sólo de
 * la prueba «permiso-al-registro» y nunca va junto a otra ventana. Queda anotado al mostrarse.
 * Devuelve si va.
 */
export async function openPushAsk(
  source: 'prompt' | 'streak_lost' | 'rank_up' | 'trial',
  userId: string | undefined,
  cancelled: () => boolean,
  practiceTimes?: readonly number[],
): Promise<boolean> {
  try {
    if (!(await mayAskForPush(source, { practiceTimes }))) return false;
    // El aviso antes de un cobro no es parte de ninguna prueba.
    const { variant } =
      source === 'trial'
        ? { variant: 'test' }
        : await enterExperiment(EXPERIMENTS.signupPermission, userId, cancelled);
    const test = variant === 'test';
    if (source !== 'prompt' && !test) return false;
    if (source === 'prompt' && test) {
      if (!(await mayAskForPush(source, { practiceTimes, signupTest: true }))) return false;
    }
    if (cancelled() || !claimPrompt(PROMPT_ID, { always: source === 'trial' })) return false;
    const times = await recordPushAsk(source);
    track('push_prompt_shown', { times, source });
    return true;
  } catch {
    return false; // Nunca rompe la app.
  }
}
