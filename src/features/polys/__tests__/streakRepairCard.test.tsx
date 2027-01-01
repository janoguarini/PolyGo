import { fireEvent, render, screen } from '@testing-library/react-native';

import { __setInterfaceLanguageForTests } from '@/i18n';

import { StreakRepairCard } from '../StreakCards';

const mockPush = jest.fn();
const mockRepair = jest.fn();
let mockBalance: number | undefined = 140;
jest.mock('expo-router', () => ({ router: { push: (...a: unknown[]) => mockPush(...a) } }));
jest.mock('expo-haptics', () => ({ selectionAsync: jest.fn() }));
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn() }));
jest.mock('../api', () => ({
  usePolys: () => ({ data: mockBalance === undefined ? undefined : { balance: mockBalance } }),
  useRepairStreak: () => ({ mutate: mockRepair, isPending: false }),
  useBuyStreakFreeze: jest.fn(),
}));
const OFFER = { lost_streak: 12, missed_days: 1, price: 250, last_chance: '2027-01-02' };

beforeEach(() => {
  jest.clearAllMocks();
  __setInterfaceLanguageForTests('es');
});

it('sin Polys suficientes lleva a conseguirlos con la meta de la racha', async () => {
  mockBalance = 140;
  await render(<StreakRepairCard offer={OFFER} />);
  expect(screen.getByText('Te faltan 110 Polys.')).toBeTruthy();
  await fireEvent.press(screen.getByText('Conseguir Polys'));
  expect(mockPush).toHaveBeenCalledWith('/buy-polys?goal=streak');
  expect(mockRepair).not.toHaveBeenCalled();
});

it('si alcanza, recupera como siempre', async () => {
  mockBalance = 250;
  await render(<StreakRepairCard offer={OFFER} />);
  await fireEvent.press(screen.getByText('Recuperar por 250'));
  expect(mockRepair).toHaveBeenCalledTimes(1);
});
