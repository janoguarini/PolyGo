import { useState } from 'react';

import { REFERRALS } from '@shared/referrals';

import type { ReferralInvite, ReferralStatus } from '@/features/referrals/api';
import { InviteView, type InvitePort } from '@/features/referrals/invite/InviteView';
import type { InvitedFriend } from '@/features/referrals/prizes';

export type InviteCase = 'nobody' | 'one' | 'chest' | 'all' | 'no_first';
export const INVITE_CASES: [InviteCase, string][] = [
  ['nobody', 'Nadie todavía'],
  ['one', 'Uno cuenta y otro viene'],
  ['chest', 'Premio de 3 por abrir'],
  ['all', 'Los 10 amigos'],
  ['no_first', 'Sin el premio del primero'],
];

/** '1' cuenta, '0' le falta la lección. */
const CASES: Record<InviteCase, { friends: string; opened: number[]; first: boolean }> = {
  nobody: { friends: '', opened: [], first: true },
  one: { friends: '10', opened: [1], first: true },
  chest: { friends: '111', opened: [1], first: true },
  all: { friends: '1111111111', opened: [1, 3, 5, 10], first: true },
  no_first: { friends: '10', opened: [], first: false },
};
const PEOPLE: [string, string][] = [
  ['Sofi', 'skin-arctic'],
  ['Nico', 'skin-dj'],
  ['Mati', 'skin-pirate'],
  ['Juli', 'skin-ninja'],
  ['Tomi', 'avatar_01'],
  ['Cami', 'skin-dj'],
  ['Lu', 'skin-arctic'],
  ['Fede', 'skin-pirate'],
  ['Vale', 'skin-ninja'],
  ['Dani', 'avatar_01'],
];
const WHEN = '2027-01-01T12:00:00Z';
const NOW = Date.parse(WHEN);

const invited = (friends: string): InvitedFriend[] =>
  [...friends].map((c, i) => {
    const [username, avatarId] = PEOPLE[i]!;
    const invite: ReferralInvite = {
      username,
      status: c === '1' ? 'qualified' : 'pending',
      joined_at: WHEN,
      qualified_at: c === '1' ? WHEN : null,
      missing: c === '1' ? null : 'first_activity',
    };
    return { invite, friend: { userId: username, avatarId, photoUrl: null } };
  });

function exampleStatus(name: InviteCase): ReferralStatus {
  const { friends, first } = CASES[name];
  const qualified = [...friends].filter((c) => c === '1').length;
  const granted = (at: number) => (qualified >= at ? WHEN : null);
  return {
    code: 'PG-ABC123',
    qualified,
    pending: friends.length - qualified,
    just_granted: [],
    first: first ? { ...REFERRALS.first, granted_at: granted(REFERRALS.first.at) } : null,
    milestones: REFERRALS.milestones.map((m) => ({
      ...m,
      items: [...m.items],
      granted_at: granted(m.at),
    })),
    invites: [],
  };
}

/** «Invita amigos» con sus componentes reales y amigos de ejemplo: no llama al servidor ni mide nada. */
export function InvitePreview({ name, onClose }: { name: InviteCase; onClose: () => void }) {
  const [opened, setOpened] = useState<ReadonlySet<number>>(() => new Set(CASES[name].opened));
  const port: InvitePort = {
    track: () => {},
    linkCreated: () => {},
    challenge: () => {},
    search: () => {},
    back: onClose,
  };
  return (
    <InviteView
      port={port}
      status={exampleStatus(name)}
      now={NOW}
      opened={opened}
      onOpened={(at) => setOpened((had) => new Set([...had, at]))}
      friends={invited(CASES[name].friends)}
      banner="Prueba: amigos de ejemplo, no entrega nada"
    />
  );
}
