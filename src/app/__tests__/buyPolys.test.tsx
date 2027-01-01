import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react-native';
import type { ComponentProps } from 'react';

import type { PolysStore } from '@/features/polys/store/PolysStore';

import BuyPolysScreen from '../buy-polys';

type Props = ComponentProps<typeof PolysStore>;
let mockProps: Props;
let mockParams: Record<string, string> = {};
const mockDismissTo = jest.fn();
const mockBuyItem = jest.fn();
const mockRepairStreak = jest.fn();
const mockRefetchPolys = jest.fn();
const mockRefetchOwned = jest.fn();
let mockBalance = 140;

jest.mock('@/features/polys/store/PolysStore', () => ({
  PolysStore: (p: Props) => {
    mockProps = p;
    return null;
  },
}));
jest.mock('expo-router', () => ({
  router: { back: jest.fn(), dismissTo: (...a: unknown[]) => mockDismissTo(...a) },
  useLocalSearchParams: () => mockParams,
  useFocusEffect: (fn: () => void) => jest.requireActual('react').useEffect(fn, [fn]),
}));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'me' } } }),
}));
jest.mock('@/features/profile/hooks', () => ({
  useMyProfile: () => ({
    data: {
      profile: { avatar_id: 'avatar_01', avatar_path: null, frame_id: null, background_id: null },
      rating: null,
    },
  }),
}));
jest.mock('@/lib/avatarPhoto', () => ({ avatarPhotoUrl: () => null }));
jest.mock('@/features/polys/buyPolys', () => ({}));
jest.mock('@/lib/metaEvents', () => ({ metaPurchase: jest.fn() }));
jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));
jest.mock('@/features/cosmetics/api', () => ({
  useOnSale: () => null,
  useOwnedCosmetics: () => ({ data: ['skin-dj'], refetch: mockRefetchOwned }),
  useBuyCosmetic: () => ({ mutateAsync: mockBuyItem }),
}));
jest.mock('@/features/polys/api', () => ({
  polysKeys: { wallet: (id: string) => ['learning', 'polys', id] },
  setPolysBalance: jest.fn(),
  usePolys: () => ({ data: { balance: mockBalance }, refetch: mockRefetchPolys }),
  useStreakRepair: () => ({ data: { lost_streak: 12, price: 250 }, refetch: jest.fn() }),
  useRepairStreak: () => ({ mutateAsync: mockRepairStreak }),
}));

async function open(params: Record<string, string>, balance = 140) {
  mockParams = params;
  mockBalance = balance;
  const qc = new QueryClient();
  qc.setQueryData(['learning', 'polys', 'me'], { balance: 1290, granted: [] });
  await render(
    <QueryClientProvider client={qc}>
      <BuyPolysScreen />
    </QueryClientProvider>,
  );
}
beforeEach(() => jest.clearAllMocks());

describe('ruta de Comprar Polys', () => {
  it('la meta sale del catálogo y del servidor, no de la ruta', async () => {
    await open({ item: 'skin-pirate', price: '1' });
    expect(mockProps.goal).toMatchObject({ kind: 'item', price: 850 });
    expect(mockRefetchOwned).toHaveBeenCalled(); // se revisa al volver a la pantalla
    await open({ goal: 'streak', days: '99' });
    expect(mockProps.goal).toEqual({ kind: 'streak', days: 12, price: 250 });
  });

  it('sin meta si ya lo tiene, si no existe o si ya le alcanza', async () => {
    for (const [params, balance] of [
      [{ item: 'skin-dj' }, 140],
      [{ item: 'nada' }, 140],
      [{ item: 'skin-pirate' }, 850],
      [{}, 140],
    ] as const) {
      await open(params, balance);
      expect(mockProps.goal).toBeNull();
    }
  });

  it('vuelve a la misma Tienda con el artículo elegido', async () => {
    await open({});
    mockProps.onShop('skin-dj');
    expect(mockDismissTo).toHaveBeenCalledWith({
      pathname: '/shop',
      params: { item: 'skin-dj', visit: expect.any(String) },
    });
  });

  it('usa las compras de siempre; si falla sin haber cobrado, falla', async () => {
    await open({ item: 'skin-pirate' });
    const goal = mockProps.goal!;
    mockBuyItem.mockResolvedValueOnce({ balance: 440, equipped: true });
    await expect(mockProps.port.use(goal)).resolves.toMatchObject({ balance: 440 });
    expect(mockBuyItem).toHaveBeenCalledWith('skin-pirate');

    mockBuyItem.mockRejectedValue(new Error('red'));
    mockRefetchPolys.mockResolvedValue({ data: { balance: 1290 } });
    await expect(mockProps.port.use(goal)).rejects.toThrow('red');
    // Se cortó la respuesta, pero el servidor ya había cobrado.
    mockRefetchPolys.mockResolvedValue({ data: { balance: 440 } });
    await expect(mockProps.port.use(goal)).resolves.toEqual({ balance: 440 });
  });
});
