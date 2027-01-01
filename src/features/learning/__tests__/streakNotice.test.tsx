import { act, fireEvent, render, screen } from '@testing-library/react-native';

import { __setInterfaceLanguageForTests } from '@/i18n';

import { StreakLostBanner } from '../components/StreakLostBanner';
import { StreakRiskBanner } from '../components/StreakRiskBanner';
import { lostKey, riskKey, useStreakNotice } from '../useStreakNotice';

const mockFiles: Record<string, unknown> = {};
let mockUser = 'me';
jest.mock('@/lib/installFile', () => ({
  readInstallFile: async (f: string) => mockFiles[f] ?? null,
  writeInstallFile: async (f: string, v: unknown) => void (mockFiles[f] = v),
}));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: mockUser } } }),
}));

const LOST = { lost_streak: 5, last_chance: '2027-01-03' };
const mockOpen = jest.fn();

function Notices({ now, offer }: { now?: Date; offer?: typeof LOST }) {
  const notice = useStreakNotice();
  return (
    <>
      {now && notice.shows(riskKey(now)) ? (
        <StreakRiskBanner
          streak={5}
          freezes={0}
          now={now}
          onSave={mockOpen}
          onClose={() => notice.close(riskKey(now))}
        />
      ) : null}
      {offer && notice.shows(lostKey(offer)) ? (
        <StreakLostBanner
          days={offer.lost_streak}
          onOpen={mockOpen}
          onClose={() => notice.close(lostKey(offer))}
        />
      ) : null}
    </>
  );
}
const open = async (props: Parameters<typeof Notices>[0]) => {
  const view = await render(<Notices {...props} />);
  await act(async () => {});
  return view;
};

beforeEach(() => {
  __setInterfaceLanguageForTests('es');
  mockUser = 'me';
  mockOpen.mockClear();
  for (const k of Object.keys(mockFiles)) delete mockFiles[k];
});

it('«la perdiste»: la X lo cierra sin abrir nada y no vuelve por esa racha', async () => {
  const view = await open({ offer: LOST });
  await fireEvent.press(screen.getByLabelText('Cerrar aviso'));
  expect(screen.queryByText(/Perdiste tu racha/)).toBeNull();
  expect(mockOpen).not.toHaveBeenCalled();
  await view.unmount();
  await open({ offer: LOST });
  expect(screen.queryByText(/Perdiste tu racha/)).toBeNull();
  await open({ offer: { ...LOST, last_chance: '2027-02-10' } });
  expect(screen.getByText(/Perdiste tu racha/)).toBeTruthy();
});

it('«en peligro»: cerrado por hoy, vuelve otro día', async () => {
  const view = await open({ now: new Date(2027, 0, 1, 20) });
  await fireEvent.press(screen.getByLabelText('Cerrar aviso'));
  expect(screen.queryByText(/se apaga en/)).toBeNull();
  await view.unmount();
  await open({ now: new Date(2027, 0, 2, 20) });
  expect(screen.getByText(/se apaga en/)).toBeTruthy();
});

it('en otra cuenta del mismo teléfono se ve', async () => {
  mockFiles['streak-notice-closed.json'] = { userId: 'otra', key: lostKey(LOST) };
  await open({ offer: LOST });
  expect(screen.getByText(/Perdiste tu racha/)).toBeTruthy();
});
