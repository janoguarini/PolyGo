import * as Notifications from 'expo-notifications';
import { useEffect, useState } from 'react';

import { useAuth } from '@/features/auth/AuthProvider';
import { EXPERIMENTS, useExperiment, useForced } from '@/features/experiments';
import { track } from '@/lib/analytics';
import { deviceStorage } from '@/lib/secureStorage';

import { remindersSupported } from './notifications';
import { loadPracticeTimes } from './practiceLog';
import { loadOfferHistory, saveOfferHistory, wasPushAsked } from './pushOffer';

/** Lo que se espera a saber el grupo antes de dibujar los botones (en la práctica, milisegundos). */
const MAX_WAIT_MS = 1000;

const seenKey = (userId: string) => `polygo.streak-start-seen.${userId}`;

interface Check {
  /** Primera vez que esta cuenta ve «¡Empezaste tu racha!» en este teléfono. */
  first: boolean;
  /** El teléfono todavía deja preguntar por los avisos. */
  canAsk: boolean;
  /** No aceptó ni se le ofrecieron antes. */
  undecided: boolean;
  times: number;
}

async function check(userId: string | undefined): Promise<Check> {
  const [seen, practice, history, asked, permission] = await Promise.all([
    userId ? deviceStorage.getItem(seenKey(userId)) : null,
    loadPracticeTimes(),
    loadOfferHistory(),
    wasPushAsked(),
    Notifications.getPermissionsAsync(),
  ]);
  // Quien ya practicó otro día está volviendo a empezar una racha, no empezando la primera.
  const today = new Date().setHours(0, 0, 0, 0);
  return {
    first: !seen && !practice.some((at) => at < today),
    canAsk: !permission.granted && permission.canAskAgain,
    undecided: !asked && history.times === 0,
    times: history.times,
  };
}

/**
 * Prueba «avisos-en-racha». `ask`: grupo B, la pregunta va en la pantalla de racha. `settled`: ya se
 * sabe qué botones van. `active` = la pantalla dice «¡Empezaste tu racha!».
 */
export function useStreakPushTest(active: boolean): { ask: boolean; settled: boolean } {
  const userId = useAuth().session?.user.id;
  const enabled = active && remindersSupported;
  const [state, setState] = useState<Check | 'error' | null>(null);
  const forcedAll = useForced();

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    void check(userId)
      .catch(() => 'error' as const)
      .then((c) => {
        if (!cancelled) setState(c);
      });
    return () => {
      cancelled = true;
    };
  }, [enabled, userId]);

  const isForced = Boolean(forcedAll?.[EXPERIMENTS.streakPush]);
  const eligible = !enabled
    ? false
    : state === null || forcedAll === null
      ? null
      : state === 'error'
        ? false
        : state.canAsk && (isForced || (state.first && state.undecided));
  const { variant, settled } = useExperiment(EXPERIMENTS.streakPush, eligible, MAX_WAIT_MS);
  const ask = variant === 'test';

  // Después de decidir: así PostHog ya tiene a la persona en su grupo cuando llega el evento.
  const info = state === 'error' ? null : state;
  const [shown, setShown] = useState(false);
  if (settled && info && !shown) setShown(true);
  useEffect(() => {
    if (!shown || !info) return;
    if (userId) void deviceStorage.setItem(seenKey(userId), '1').catch(() => {});
    track('streak_start_shown', { first: info.first, can_ask: info.canAsk });
    if (!ask) return;
    track('push_prompt_shown', { times: info.times + 1, source: 'streak' });
    // Cuenta como ofrecida desde que se ve: la ventana de siempre no aparece por unos días.
    void saveOfferHistory({ times: info.times + 1, lastAt: Date.now() }).catch(() => {});
  }, [shown, info, ask, userId]);

  return { ask, settled };
}
