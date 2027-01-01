import type { ReferralBadgeId } from '@shared/referrals';

import type { ReferralInvite, ReferralStatus } from './api';

/** Un premio del camino. El del primer amigo viene aparte del servidor y no trae insignia. */
export interface InvitePrize {
  /** Amigos que cuentan, necesarios. */
  at: number;
  polys: number;
  plusDays: number;
  badge: ReferralBadgeId | null;
  items: readonly string[];
  grantedAt: string | null;
}

/** El camino, del primero al último. Sin `first` (apagado o servidor anterior) arranca en 3. */
export function prizesOf(status: Pick<ReferralStatus, 'first' | 'milestones'>): InvitePrize[] {
  const { first } = status;
  return [
    ...(first
      ? [
          {
            at: first.at,
            polys: first.polys,
            plusDays: 0,
            badge: null,
            items: [],
            grantedAt: first.granted_at,
          },
        ]
      : []),
    ...status.milestones.map((m) => ({
      at: m.at,
      polys: m.polys,
      plusDays: m.plus_days ?? 0,
      badge: m.badge,
      items: m.items,
      grantedAt: m.granted_at,
    })),
  ];
}

/** Pasado este tiempo, un premio cuenta como abierto: un teléfono nuevo no festeja lo de antes. */
const CHEST_DAYS = 30;

/** Los entregados que este teléfono todavía no abrió, del más chico al más grande. */
export function waitingPrizes(
  prizes: readonly InvitePrize[],
  opened: ReadonlySet<number>,
  now: number,
): InvitePrize[] {
  return prizes.filter(
    (p) =>
      p.grantedAt !== null &&
      !opened.has(p.at) &&
      now - Date.parse(p.grantedAt) <= CHEST_DAYS * 86_400_000,
  );
}

export const nextPrize = (prizes: readonly InvitePrize[], qualified: number): InvitePrize | null =>
  prizes.find((p) => p.at > qualified) ?? null;

/** Cuánto del camino está lleno (0 a 1): cada tramo mide lo mismo, tenga los amigos que tenga. */
export function pathFill(prizes: readonly InvitePrize[], qualified: number): number {
  const steps = prizes.slice(1).map((p, i) => {
    const from = prizes[i]!.at;
    return Math.max(0, Math.min(1, (qualified - from) / (p.at - from)));
  });
  return steps.length ? steps.reduce((a, b) => a + b, 0) / steps.length : 0;
}

/** El premio que trae ese artículo; null si no es de invitaciones. */
export const prizeWithItem = (
  prizes: readonly InvitePrize[],
  itemId: string | undefined,
): number | null => (itemId ? (prizes.find((p) => p.items.includes(itemId))?.at ?? null) : null);

/** Un amigo que vino con la invitación. */
export interface InvitedFriend {
  invite: ReferralInvite;
  /** Si siguen siendo amigos: su cuenta y su cara. null si ya no está en la lista. */
  friend: { userId: string; avatarId: string | null; photoUrl: string | null } | null;
}

export type InviteStep = 'signup' | 'friends' | 'lesson';

/**
 * Lo que hizo y lo que le falta. Ser amigos no hace falta para que cuente: si ya no lo son, ese paso no
 * aparece como pendiente.
 */
export function inviteSteps({
  invite,
  friend,
}: InvitedFriend): { id: InviteStep; done: boolean }[] {
  const counts = invite.status === 'qualified';
  const signed = counts || invite.missing === 'first_activity';
  return [
    { id: 'signup', done: signed },
    ...(friend ? [{ id: 'friends' as const, done: true }] : []),
    { id: 'lesson', done: counts },
  ];
}
