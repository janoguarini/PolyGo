import type { QueryClient } from '@tanstack/react-query';

import { registerForPush } from '@/features/friends/push';
import { track } from '@/lib/analytics';

import { permissionKey } from './hooks';
import { requestReminderPermission } from './notifications';
import { markPushAsked } from './pushOffer';

/** Dónde se preguntó: la pantalla de racha (prueba «avisos-en-racha») o la ventana de siempre. */
export type PushOfferSource = 'streak' | 'prompt';

/** «Sí» a los avisos: abre el permiso del sistema y, si lo da, registra el teléfono para los desafíos. */
export async function acceptPushOffer(qc: QueryClient, source: PushOfferSource): Promise<void> {
  track('push_prompt_accepted', { source });
  try {
    await markPushAsked();
    const result = await requestReminderPermission();
    track('push_permission', { result, source });
    // Con permiso: useReminderSync programa los avisos ya mismo.
    void qc.invalidateQueries({ queryKey: permissionKey });
    // Sin esperar: la red no demora a quien sigue desde la pantalla de racha.
    if (result === 'granted') void registerForPush({ ask: false }).catch(() => {});
  } catch {
    // Nunca rompe la app.
  }
}
