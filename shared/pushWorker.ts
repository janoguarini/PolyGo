/** Lo pendiente de los avisos del servidor: solicitudes de amistad que ya pueden sonar y recibos por leer. */
import { friendRequestPushes, type FriendRequestClaim } from './friendRequestPush';
import { readReceipts, sendPushes, type PushDeps } from './pushSend';

export async function runPushWorker(
  deps: PushDeps,
  random: () => number = Math.random,
): Promise<{ requests: number; receipts: number }> {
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
  const { read } = await readReceipts(deps);
  return { requests: claims.length, receipts: read };
}
