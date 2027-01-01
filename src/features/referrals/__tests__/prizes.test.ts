import { REFERRALS } from '@shared/referrals';

import type { ReferralInvite, ReferralStatus } from '../api';
import {
  inviteSteps,
  nextPrize,
  pathFill,
  prizesOf,
  prizeWithItem,
  waitingPrizes,
} from '../prizes';

const NOW = Date.parse('2027-01-31T12:00:00Z');
const ago = (days: number) => new Date(NOW - days * 86_400_000).toISOString();

const status = (
  granted: Record<number, string> = {},
  first = true,
): Pick<ReferralStatus, 'first' | 'milestones'> => ({
  first: first ? { ...REFERRALS.first, granted_at: granted[1] ?? null } : null,
  milestones: REFERRALS.milestones.map((m) => ({
    ...m,
    items: [...m.items],
    granted_at: granted[m.at] ?? null,
  })),
});

describe('el camino de premios', () => {
  it('arranca en 1, o en 3 si el servidor no manda el primero', () => {
    expect(prizesOf(status()).map((p) => p.at)).toEqual([1, 3, 5, 10]);
    expect(prizesOf(status({}, false)).map((p) => p.at)).toEqual([3, 5, 10]);
    const { milestones } = status();
    expect(prizesOf({ milestones }).map((p) => p.at)).toEqual([3, 5, 10]);
  });

  it('el próximo y cuánto del camino está lleno, por tramos iguales', () => {
    const prizes = prizesOf(status());
    expect(nextPrize(prizes, 0)?.at).toBe(1);
    expect(nextPrize(prizes, 4)?.at).toBe(5);
    expect(nextPrize(prizes, 10)).toBeNull();
    expect(pathFill(prizes, 0)).toBe(0);
    expect(pathFill(prizes, 1)).toBe(0);
    expect(pathFill(prizes, 2)).toBeCloseTo(1 / 6);
    expect(pathFill(prizes, 5)).toBeCloseTo(2 / 3);
    expect(pathFill(prizes, 14)).toBe(1);
  });

  it('por abrir: lo entregado que este teléfono no abrió, del más chico al más grande', () => {
    const prizes = prizesOf(status({ 1: ago(2), 3: ago(1), 5: ago(0) }));
    expect(waitingPrizes(prizes, new Set(), NOW).map((p) => p.at)).toEqual([1, 3, 5]);
    expect(waitingPrizes(prizes, new Set([1, 3]), NOW).map((p) => p.at)).toEqual([5]);
    expect(waitingPrizes(prizesOf(status()), new Set(), NOW)).toEqual([]);
  });

  it('un premio de más de 30 días cuenta como abierto', () => {
    const prizes = prizesOf(status({ 1: ago(31), 3: ago(29) }));
    expect(waitingPrizes(prizes, new Set(), NOW).map((p) => p.at)).toEqual([3]);
  });

  it('el artículo lleva a su premio; uno que no es de invitaciones, a ninguno', () => {
    const prizes = prizesOf(status());
    expect(prizeWithItem(prizes, 'skin-social-explorer')).toBe(5);
    expect(prizeWithItem(prizes, 'frame_referral_legend')).toBe(10);
    expect(prizeWithItem(prizes, 'skin-pirate')).toBeNull();
    expect(prizeWithItem(prizes, undefined)).toBeNull();
  });
});

describe('los pasos de un amigo', () => {
  const invite = (over: Partial<ReferralInvite>): ReferralInvite => ({
    username: 'sofi',
    status: 'pending',
    joined_at: ago(1),
    qualified_at: null,
    missing: 'first_activity',
    ...over,
  });
  const friend = { userId: 'u1', avatarId: null, photoUrl: null };
  const done = (w: Parameters<typeof inviteSteps>[0]) =>
    inviteSteps(w).map((s) => `${s.id}:${s.done}`);

  it('lo que hizo y lo que falta', () => {
    expect(done({ invite: invite({}), friend })).toEqual([
      'signup:true',
      'friends:true',
      'lesson:false',
    ]);
    expect(done({ invite: invite({ missing: 'verify_email' }), friend })[0]).toBe('signup:false');
  });

  it('si ya no son amigos, ese paso no aparece como pendiente', () => {
    expect(done({ invite: invite({ status: 'qualified', missing: null }), friend: null })).toEqual([
      'signup:true',
      'lesson:true',
    ]);
  });
});
