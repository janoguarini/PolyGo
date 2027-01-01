import { fireEvent, render, screen } from '@testing-library/react-native';

import ShopScreen from '../shop';

const mockBuy = jest.fn();
const mockPush = jest.fn();
let mockBalance = 10_000;
let mockParams: { item?: string; visit?: string } = {};

jest.mock('@/lib/sounds', () => ({ playSound: jest.fn() }));
jest.mock('@/features/profile/components/MyPlayerCard', () => ({ MyPlayerCard: () => null }));
jest.mock('@/features/polys/DailyEarningsCard', () => ({ DailyEarningsCard: () => null }));
jest.mock('expo-router', () => ({
  router: { back: jest.fn(), push: (...a: unknown[]) => mockPush(...a) },
  useLocalSearchParams: () => mockParams,
}));
jest.mock('expo-haptics', () => ({
  notificationAsync: jest.fn(),
  selectionAsync: jest.fn(),
  NotificationFeedbackType: { Success: 'success' },
}));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return {
    SafeAreaView: View,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  };
});
jest.mock('@/features/profile/hooks', () => ({
  useMyProfile: () => ({
    data: {
      profile: { id: 'me', username: 'yo', avatar_id: 'x', frame_id: null, background_id: null },
      rating: null,
    },
  }),
}));
const { visibleCosmetics: mockVisible } =
  jest.requireActual<typeof import('@shared/cosmetics')>('@shared/cosmetics');
jest.mock('@/features/cosmetics/api', () => ({
  useOwnedCosmetics: () => ({ data: [], refetch: jest.fn() }),
  useVisibleCosmetics: (...a: Parameters<typeof mockVisible>) => mockVisible(...a),
  useBuyCosmetic: () => ({ mutate: (...a: unknown[]) => mockBuy(...a), isPending: false }),
  useEquipCosmetic: () => ({ mutate: jest.fn(), isPending: false }),
}));
jest.mock('@/features/coach/plan/api', () => ({ useCoachEnabled: () => false }));
jest.mock('@/features/missions/api', () => ({ useDailyMissions: () => ({ data: null }) }));
jest.mock('@/features/polys/api', () => ({
  usePolys: () => ({ data: { balance: mockBalance, granted: [] }, refetch: jest.fn() }),
  useStreakRepair: () => ({ data: null, refetch: jest.fn() }),
  useBuyStreakFreeze: jest.fn(),
  useRepairStreak: jest.fn(),
}));
jest.mock('@/features/plus/api', () => ({ usePlus: () => false }));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'me' } } }),
}));
jest.mock('@/features/cosmetics/rewards', () => ({ useCosmeticRewards: () => ({ data: null }) }));
jest.mock('@/features/xp/api', () => ({ useXp: () => ({ data: null }) }));
jest.mock('@/features/xp/previewGate', () => ({ qaReadOnly: false }));

/** El botón del ítem elegido va en la barra fija de abajo: fuera de lo que se desplaza. */
describe('tienda: barra fija de compra', () => {
  it('elegir un avatar de la grilla deja su botón abajo y compra ese', async () => {
    mockBalance = 10_000;
    await render(<ShopScreen />);
    await fireEvent.press(screen.getByText('Explorador'));
    const button = screen.getByText('Desbloquear por 250');
    for (let n = button.parent; n; n = n.parent) expect(n.type).not.toBe('RCTScrollView');
    await fireEvent.press(button);
    expect(mockBuy).toHaveBeenCalledWith('skin-explorer', expect.anything());
  });

  it('si no alcanza, lleva a conseguir Polys', async () => {
    mockBalance = 10;
    await render(<ShopScreen />);
    await fireEvent.press(screen.getByText('Explorador'));
    await fireEvent.press(screen.getByText('Conseguir Polys'));
    expect(mockPush).toHaveBeenCalledWith('/buy-polys?item=skin-explorer');
  });

  it('al volver de Comprar Polys queda elegido el artículo que trae', async () => {
    mockBalance = 10_000;
    mockParams = {};
    const view = await render(<ShopScreen />);
    mockParams = { item: 'skin-dj', visit: '1' };
    await view.rerender(<ShopScreen />);
    await fireEvent.press(screen.getByText('Desbloquear por 500'));
    expect(mockBuy).toHaveBeenCalledWith('skin-dj', expect.anything());
  });
});
