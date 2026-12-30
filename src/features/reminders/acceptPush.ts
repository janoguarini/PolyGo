import type { PushAskSource } from '@/features/push/ask';
import type { PermissionResult } from '@/features/push/permission';
import { track } from '@/lib/analytics';

import { requestReminderPermission } from './notifications';

/**
 * «Sí» a los avisos: abre el permiso del teléfono. Con el sí, los avisos se programan y el teléfono se
 * registra solos (los dos escuchan el permiso). `hour`: la que eligió, en el registro. Nunca falla.
 */
export async function acceptPushOffer(
  source: PushAskSource,
  hour?: number,
): Promise<PermissionResult | null> {
  track('push_prompt_accepted', { source, hour });
  try {
    const result = await requestReminderPermission(source);
    track('push_permission', { result, source, hour });
    return result;
  } catch {
    return null;
  }
}
