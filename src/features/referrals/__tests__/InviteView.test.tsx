import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { Platform, Share } from 'react-native';

import { REFERRALS } from '@shared/referrals';

import { __setInterfaceLanguageForTests, INTERFACE_LANGUAGES, getStrings } from '@/i18n';
import { inviteFriendsStrings } from '@/i18n/screens/invite-friends';

import type { ReferralInvite, ReferralStatus } from '../api';
import { InviteView } from '../invite/InviteView';
import type { InvitedFriend } from '../prizes';

jest.mock('expo-router', () => ({ useIsFocused: () => true }));
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 20, bottom: 0, left: 0, right: 0 }),
}));
jest.mock('expo-haptics', () => ({
  selectionAsync: jest.fn(),
  impactAsync: jest.fn(),
  notificationAsync: jest.fn(),
  ImpactFeedbackStyle: {},
  NotificationFeedbackType: {},
}));
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn() }));
const mockCopy = jest.fn(async (_text: string) => {});
let mockCanCopy = true;
jest.mock('@/features/share/native', () => ({
  canCopyText: () => mockCanCopy,
  copyText: (text: string) => mockCopy(text),
}));
// La hoja avisa que se cerró en el mismo cambio, como en Android.
jest.mock('@/design-system/components/BottomSheet', () => {
  const React = jest.requireActual('react');
  return {
    BottomSheet: (p: { visible: boolean; onClosed?: () => void; children: React.ReactNode }) => {
      const was = React.useRef(p.visible);
      React.useEffect(() => {
        if (was.current && !p.visible) p.onClosed?.();
        was.current = p.visible;
      });
      return p.visible ? p.children : null;
    },
  };
});

const NOW = Date.parse('2027-01-31T12:00:00Z');
const TODAY = new Date(NOW).toISOString();

function status(qualified: number, over: Partial<ReferralStatus> = {}): ReferralStatus {
  const granted = (at: number) => (qualified >= at ? TODAY : null);
  return {
    code: 'PG-ABC123',
    qualified,
    pending: 0,
    just_granted: [],
    first: { ...REFERRALS.first, granted_at: granted(1) },
    milestones: REFERRALS.milestones.map((m) => ({
      ...m,
      items: [...m.items],
      granted_at: granted(m.at),
    })),
    invites: [],
    ...over,
  };
}
const person = (
  over: Partial<ReferralInvite> = {},
  friend: InvitedFriend['friend'] = { userId: 'u1', avatarId: null, photoUrl: null },
): InvitedFriend => ({
  invite: {
    username: 'Sofi',
    status: 'pending',
    joined_at: TODAY,
    qualified_at: null,
    missing: 'first_activity',
    ...over,
  },
  friend,
});

let share: jest.SpyInstance;
const realOS = Platform.OS;
beforeEach(() => {
  jest.useFakeTimers();
  mockCanCopy = true;
  mockCopy.mockClear();
  __setInterfaceLanguageForTests('es');
  share = jest.spyOn(Share, 'share').mockResolvedValue({ action: Share.dismissedAction } as never);
});
afterEach(() => {
  Platform.OS = realOS;
  jest.useRealTimers();
  share.mockRestore();
});

async function open(over: Partial<Parameters<typeof InviteView>[0]> = {}) {
  const port = {
    track: jest.fn(),
    linkCreated: jest.fn(),
    challenge: jest.fn(),
    search: jest.fn(),
    back: jest.fn(),
  };
  const onOpened = jest.fn();
  const base = {
    port,
    status: status(0),
    now: NOW,
    opened: new Set<number>(),
    onOpened,
    friends: [],
  };
  const view = await render(<InviteView {...base} {...over} />);
  return { port, onOpened, view };
}
const press = (name: string | RegExp) => fireEvent.press(screen.getByRole('button', { name }));
const wait = (ms: number) => act(async () => void jest.advanceTimersByTime(ms));

describe('premio grande y camino', () => {
  it('sin amigos: el primero, con los tres pasos; tocar otro lo muestra y se mide', async () => {
    const { port } = await open();
    expect(screen.getByText('Con tu primer amigo')).toBeTruthy();
    expect(screen.getByText('100 Polys')).toBeTruthy();
    expect(screen.getByText('Mandas tu reto')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('prize-5'));
    expect(screen.getByText('Te faltan 5 amigos')).toBeTruthy();
    expect(screen.getByText('Explorador Social')).toBeTruthy();
    expect(screen.getByText('750 Polys')).toBeTruthy();
    expect(port.track).toHaveBeenCalledWith('invite_prize_viewed', { prize: 5 });
  });

  it('sin el premio del primero (producción hasta aplicarlo) arranca en 3', async () => {
    await open({ status: status(0, { first: undefined }) });
    expect(screen.queryByTestId('prize-1')).toBeNull();
    expect(screen.getByText('Te faltan 3 amigos')).toBeTruthy();
    expect(screen.getByText('7 días de Plus')).toBeTruthy();
  });

  it('los números salen del servidor', async () => {
    const s = status(0);
    s.first = { at: 1, polys: 1250, granted_at: null };
    s.milestones[0]!.plus_days = 9;
    await open({ status: s });
    expect(screen.getByText('1.250 Polys')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('prize-3'));
    expect(screen.getByText('9 días de Plus')).toBeTruthy();
  });

  it('desde un artículo abre con su premio; con uno inválido, normal', async () => {
    const { view } = await open({ itemId: 'skin-team-legend' });
    expect(screen.getByText('Te faltan 10 amigos')).toBeTruthy();
    await view.unmount();
    await open({ itemId: 'skin-pirate' });
    expect(screen.getByText('Con tu primer amigo')).toBeTruthy();
  });

  it('el lector dice amigos, qué da y si está ganado', async () => {
    await open({ status: status(3), opened: new Set([1, 3]) });
    expect(
      screen.getByLabelText('3 amigos: 7 días de Plus, Insignia Reclutador. Ya es tuyo'),
    ).toBeTruthy();
  });
});

describe('invitar y código', () => {
  it('manda el reto con el código escrito; cancelar no cuenta como mandado', async () => {
    Platform.OS = 'ios';
    const { port } = await open();
    await press(/Invitar a un amigo/);
    const { message } = share.mock.calls[0]![0];
    expect(message).toContain('¿Me ganas en 60 segundos?');
    expect(message).toContain('Mi código: PG-ABC123');
    expect(message).toContain('/invitar/?ref=PG-ABC123');
    expect(port.linkCreated).toHaveBeenCalledTimes(1);
    expect(port.track).not.toHaveBeenCalledWith('invite_shared', expect.anything());
    share.mockResolvedValue({ action: Share.sharedAction } as never);
    await press(/Invitar a un amigo/);
    expect(port.track).toHaveBeenCalledWith('invite_shared', { counted: 0 });
  });

  it('en Android no se sabe si se mandó: no se mide', async () => {
    Platform.OS = 'android';
    share.mockResolvedValue({ action: Share.sharedAction } as never);
    const { port } = await open();
    await press(/Invitar a un amigo/);
    expect(port.linkCreated).toHaveBeenCalled();
    expect(port.track).not.toHaveBeenCalled();
  });

  it('el código se copia; sin esa función abre el menú', async () => {
    await open();
    await press(/Tu código de invitación/);
    expect(mockCopy).toHaveBeenCalledWith('PG-ABC123');
    expect(screen.getByText('Código copiado')).toBeTruthy();
    await wait(3000);
    expect(screen.queryByText('Código copiado')).toBeNull();
    mockCanCopy = false;
    await press(/Tu código de invitación/);
    expect(share).toHaveBeenCalledWith({ message: 'PG-ABC123' });
  });

  it('¿Te invitó alguien? sólo para quien todavía puede', async () => {
    const { view } = await open();
    expect(screen.queryByText('¿Te invitó alguien?')).toBeNull();
    await view.unmount();
    await open({ canClaim: true });
    expect(screen.getByRole('button', { name: '¿Te invitó alguien?' })).toBeTruthy();
  });
});

describe('abrir un premio', () => {
  it('cofre, premio y «¡Genial!»; el cofre abierto queda marcado al tocarlo', async () => {
    const { port, onOpened } = await open({ status: status(3), opened: new Set([1]) });
    expect(screen.getByText('¡Ya lo ganaste!')).toBeTruthy();
    await fireEvent.press(screen.getAllByRole('button', { name: 'Abrir mi premio' })[0]!);
    expect(onOpened).not.toHaveBeenCalled();
    await press('Toca el cofre');
    expect(onOpened).toHaveBeenCalledWith(3);
    expect(port.track).toHaveBeenCalledWith('invite_reward_opened', { prize: 3 });
    await wait(500);
    expect(screen.getByRole('button', { name: 'Invitar a otro' })).toBeTruthy();
    await press('¡Genial!');
    expect(screen.queryByTestId('prize-opener')).toBeNull();
    expect(share).not.toHaveBeenCalled();
  });

  it('cerrar antes de tocar el cofre lo deja por abrir', async () => {
    const { onOpened } = await open({ status: status(1) });
    await fireEvent.press(screen.getAllByRole('button', { name: 'Abrir mi premio' })[0]!);
    await press('Cerrar');
    expect(onOpened).not.toHaveBeenCalled();
    expect(screen.getAllByRole('button', { name: 'Abrir mi premio' }).length).toBe(2);
  });

  it('varios: del más chico al más grande; invitar a otro, recién en el último', async () => {
    const { onOpened } = await open({ status: status(5) });
    await fireEvent.press(screen.getAllByRole('button', { name: 'Abrir mi premio' })[0]!);
    for (const at of [1, 3, 5]) {
      await press('Toca el cofre');
      await wait(500);
      expect(onOpened).toHaveBeenLastCalledWith(at);
      expect(screen.queryByRole('button', { name: 'Invitar a otro' }) !== null).toBe(at === 5);
      if (at !== 5) await press('¡Genial!');
    }
    await press('Invitar a otro');
    expect(screen.queryByTestId('prize-opener')).toBeNull();
    expect(share).toHaveBeenCalledTimes(1);
  });
});

describe('los amigos', () => {
  it('le falta la lección: su hoja y «Recordárselo»', async () => {
    const { port } = await open({ friends: [person()] });
    await press('Sofi. Falta su lección');
    expect(screen.getByLabelText('Ya son amigos en PolyGo')).toBeTruthy();
    await press('Recordárselo');
    expect(port.track).toHaveBeenCalledWith('invite_nudge', { missing: 'first_activity' });
    expect(share.mock.calls[0]![0].message).toMatch(/primera lección/);
  });

  it('ya cuenta: se lo desafía; si ya no son amigos, no', async () => {
    const counts = { status: 'qualified', missing: null } as const;
    const { port, view } = await open({ friends: [person(counts)] });
    await press('Sofi. ¡Ya cuenta!');
    await press('Desafiar a Sofi');
    expect(port.challenge).toHaveBeenCalledWith({ userId: 'u1', name: 'Sofi' });
    await view.unmount();
    await open({ friends: [person(counts, null)] });
    await press('Sofi. ¡Ya cuenta!');
    expect(screen.queryByText(/Desafiar a/)).toBeNull();
    expect(screen.queryByLabelText('Ya son amigos en PolyGo')).toBeNull();
  });

  it('cuenta nueva sin nombre, rechazada y un paso que esta versión no conoce', async () => {
    await open({
      friends: [
        person({ username: null, missing: 'onboarding' }, null),
        person({ username: 'Beto', status: 'rejected', missing: null }, null),
        person({ username: 'Caro', missing: 'nuevo_paso' as never }),
      ],
    });
    expect(screen.getByLabelText('Cuenta nueva. Falta terminar el registro')).toBeTruthy();
    expect(screen.getByLabelText('Caro. Validando…')).toBeTruthy();
    await press('Beto. No cumple los requisitos');
    expect(screen.queryByText('Recordárselo')).toBeNull();
  });
});

it.each(INTERFACE_LANGUAGES)('textos completos en %s', (ui) => {
  __setInterfaceLanguageForTests(ui);
  const s = getStrings(inviteFriendsStrings);
  const all = [
    s.message(s.challenge, 'PG-ABC123', 'https://x'),
    s.ctaSub(s.challenge),
    s.need(1),
    s.need(4),
    s.friends(1),
    s.friends(3),
    s.badge('X'),
    s.prizePlus(7),
    s.prizePolys('100'),
    s.challengeFriend('Sofi'),
  ];
  for (const text of all) expect(text).not.toMatch(/[{}]|undefined/);
  expect(s.need(1)).not.toBe(s.need(4).replace('4', '1'));
});
