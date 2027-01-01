/**
 * Lo pendiente de los avisos del servidor: solicitudes de amistad que ya pueden sonar, «Salva tu racha» en la
 * pantalla de bloqueo y recibos por leer.
 */
import { friendRequestPushes, type FriendRequestClaim } from './friendRequestPush';
import { readReceipts, sendPushes, type PushDeps } from './pushSend';
import { sendStreakAlerts, type StreakAlertDeps } from './streakAlertPush';

async function sendFriendRequests(deps: PushDeps, random: () => number): Promise<number> {
  const { data, error } = await deps.admin.rpc('push_claim_friend_requests', { p_limit: 100 });
  if (error) throw new Error(error.message);
  const claims = (data ?? []) as FriendRequestClaim[];
  for (const claim of claims) {
    const result = await sendPushes(
      deps,
      'friend_request',
      friendRequestPushes(claim, random() < 0.5 ? 'a' : 'b'),
    );
    if (!result.reached) {
      await deps.admin.rpc('push_retry_friend_request', {
        p_requester: claim.requester,
        p_addressee: claim.addressee,
      });
    }
  }
  return claims.length;
}

/** Corre todos los pasos: si uno falla, los otros siguen, y al final se informa cuál fue. */
export async function runPushWorker(
  deps: StreakAlertDeps,
  random: () => number = Math.random,
): Promise<{ requests: number; started: number; ended: number; receipts: number }> {
  const done = { requests: 0, started: 0, ended: 0, receipts: 0 };
  const failed: string[] = [];
  const step = async (name: string, run: () => Promise<Partial<typeof done>>) => {
    try {
      Object.assign(done, await run());
    } catch (e) {
      failed.push(`${name}: ${e instanceof Error ? e.message : 'error'}`);
    }
  };
  // Primero lo que tiene hora: el aviso de la racha.
  await step('streak_alert', () => sendStreakAlerts(deps));
  await step('friend_requests', async () => ({ requests: await sendFriendRequests(deps, random) }));
  await step('receipts', async () => ({ receipts: (await readReceipts(deps)).read }));
  if (failed.length > 0) throw new Error(failed.join(' · '));
  return done;
}
