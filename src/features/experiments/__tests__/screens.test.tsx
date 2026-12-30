import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen, within } from '@testing-library/react-native';
import * as Notifications from 'expo-notifications';
import type { ReactElement } from 'react';

import type { EnergyView } from '@shared/energy';

import PlusScreen from '@/app/plus';
import WelcomeRewardsScreen from '@/app/welcome-rewards';
import { DailyCelebration } from '@/features/learning/components/DailyCelebration';
import { __forgetPushHistory, loadPushHistory, updatePushHistory } from '@/features/push/history';
import { NoEnergyState } from '@/features/plus/components/NoEnergyState';
import { PLUS_SOURCES } from '@/features/plus/plusLink';
import { __setInterfaceLanguageForTests } from '@/i18n';
import { __resetAnalyticsClient, identifyUser } from '@/lib/analytics';

import { EXPERIMENTS } from '../config';
import { __resetForced, setForced } from '../force';

import { fakePostHog } from './fixtures/fakePostHog';

const mockStore = new Map<string, string>();
jest.mock('@/lib/secureStorage', () => ({
  deviceStorage: {
    getItem: async (k: string) => mockStore.get(k) ?? null,
    setItem: async (k: string, v: string) => void mockStore.set(k, v),
    removeItem: async (k: string) => void mockStore.delete(k),
  },
}));
const mockRouter = {
  push: jest.fn(),
  back: jest.fn(),
  replace: jest.fn(),
  dismissTo: jest.fn(),
  canGoBack: () => true,
};
let mockParams: Record<string, string> = {};
jest.mock('expo-router', () => ({
  get router() {
    return mockRouter;
  },
  useLocalSearchParams: () => mockParams,
}));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return {
    SafeAreaView: View,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  };
});
jest.mock('expo-haptics', () => ({
  notificationAsync: jest.fn(),
  impactAsync: jest.fn(),
  selectionAsync: jest.fn(),
  NotificationFeedbackType: { Success: 'success' },
  ImpactFeedbackStyle: { Heavy: 'heavy' },
}));
jest.mock('expo-notifications', () => ({
  AndroidImportance: { DEFAULT: 3, HIGH: 4 },
  getPermissionsAsync: jest.fn(),
}));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } } }),
}));
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn() }));
jest.mock('@/lib/metaEvents', () => ({ metaPurchase: jest.fn(), metaTrial: jest.fn() }));
jest.mock('@/features/battle/components/Confetti', () => ({ Confetti: () => null }));

// Racha
const mockRequest = jest.fn();
jest.mock('@/features/reminders/notifications', () => ({
  remindersSupported: true,
  requestReminderPermission: () => mockRequest(),
}));
jest.mock('@/lib/installFile', () => ({
  installedAt: async () => 0,
  readInstallFile: async (k: string) => JSON.parse(mockStore.get(k) ?? 'null'),
  writeInstallFile: async (k: string, v: unknown) => void mockStore.set(k, JSON.stringify(v)),
}));
jest.mock('@/features/reminders/hooks', () => ({
  useReminderPrefs: () => ({ data: { enabled: true } }),
  useSetReminderPrefs: () => ({ mutate: jest.fn(), isPending: false }),
}));
jest.mock('@/features/learning/hooks', () => ({ useLearningSummary: () => ({ data: undefined }) }));
jest.mock('@/features/profile/hooks', () => ({ useMyProfile: () => ({ data: undefined }) }));
jest.mock('@/features/share/ShareAchievement', () => ({
  ShareAchievementModal: () => null,
  canShareImages: false,
}));

// Sin energía y /plus
let mockOffer: () => Promise<unknown>;
let mockHasStore = true;
const mockPurchase = jest.fn();
jest.mock('@/features/plus/purchases', () => ({
  storeSupported: () => mockHasStore,
  plusOfferQuery: (id: string) => ({
    queryKey: ['plus', 'offer', id],
    queryFn: () => mockOffer(),
    enabled: mockHasStore,
    retry: false,
  }),
  purchase: (...a: unknown[]) => mockPurchase(...a),
}));
jest.mock('@/features/plus/entitlements', () => ({
  useEntitlementsQuery: () => ({ data: undefined }),
}));
jest.mock('@/features/plus/api', () => ({
  useEnergy: () => ({ view: { plus: false }, isPending: false, isError: false }),
}));
jest.mock('@/features/plus/applyPlusNow', () => ({ applyPlusNow: jest.fn() }));
jest.mock('@/features/plus/components/PlusWelcomeCelebration', () => ({
  PlusWelcomeCelebration: () => null,
}));
jest.mock('@/features/plus/components/RetentionOfferSheet', () => ({
  RetentionOfferSheet: () => null,
}));
jest.mock('@/features/plus/components/Energy', () => {
  const { Text } = jest.requireActual('react-native');
  return { EnergyPanel: () => <Text>PANEL DE HOY</Text> };
});
jest.mock('@/features/plus/components/AdEnergyButton', () => {
  const { Text } = jest.requireActual('react-native');
  return { AdEnergyButton: () => <Text>VIDEO</Text> };
});

// Recompensa
jest.mock('@/features/learning/api', () => ({ userTimeZone: () => 'America/Bogota' }));
let mockRewards: unknown;
let mockClaim: Record<string, unknown>;
const mockMutate = jest.fn();
jest.mock('@/features/welcomeRewards/api', () => ({
  useWelcomeRewards: () => ({
    data: mockRewards,
    dataUpdatedAt: Date.now(),
    isPending: false,
    isError: false,
  }),
  useClaimWelcomeReward: () => ({ ...mockClaim, mutate: mockMutate }),
}));
jest.mock('@/features/welcomeRewards/LegendaryChest', () => ({
  LEGEND: jest.requireActual('@/features/welcomeRewards/LegendaryChest').LEGEND,
  LegendaryChest: () => null,
}));
jest.mock('@/features/welcomeRewards/RewardUnlock', () => {
  const { Text } = jest.requireActual('react-native');
  return { RewardUnlock: () => <Text>DESBLOQUEO</Text> };
});

const { streakPush, noEnergyPlus, nextReward } = EXPERIMENTS;
const plan = (id: string, priceString: string, price: number) => ({
  packageId: id,
  productId: id,
  priceString,
  price,
  currencyCode: 'USD',
});
const OFFER = {
  status: 'available',
  offer: {
    monthly: plan('m', 'US$ 7,77', 7.77),
    annual: plan('y', 'US$ 46,62', 46.62),
    removeAds: null,
  },
};
/** Qué plan está marcado en /plus. */
const chosen = () => {
  const on = (price: string) =>
    screen.getAllByRole('radio', { selected: true }).some((b) => within(b).queryByText(price));
  return { annual: on('US$ 46,62/año'), monthly: on('US$ 7,77/mes') };
};
const EMPTY = {
  plus: false,
  energy: 0,
  max: 5,
  msToNext: 60_000,
  msToFull: 1,
  canStartLesson: false,
} as EnergyView;

const wait = (ms: number) => act(async () => void (await jest.advanceTimersByTimeAsync(ms)));

async function signIn(flags: Record<string, string>) {
  const ph = fakePostHog(flags);
  __resetAnalyticsClient(ph.client);
  identifyUser('u1');
  await jest.advanceTimersByTimeAsync(5);
  return ph;
}
async function show(ui: ReactElement, ms = 50) {
  const client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity } } });
  await render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
  await wait(ms);
}

const onContinue = jest.fn();
const streak = (days = 1) => (
  <DailyCelebration
    celebration={{ streakDays: days, streakExtended: true, goalMet: false, goalMinutes: 10 }}
    onContinue={onContinue}
  />
);
const noEnergy = <NoEnergyState view={EMPTY} source="lesson" />;

function rewards(claimedDay: number, claimedAt: string | null) {
  const { WELCOME_REWARDS } = jest.requireActual('@shared/welcomeRewards');
  return {
    date: '2026-12-26',
    claimed: claimedDay,
    total: 7,
    completed: claimedDay === 7,
    claimable_today: false,
    next_day: Math.min(claimedDay + 1, 7),
    days: WELCOME_REWARDS.map((d: { day: number }) => ({
      ...d,
      claimed_at: d.day <= claimedDay ? claimedAt : null,
      granted_polys: null,
      granted_item: null,
    })),
  };
}
/** Pantalla con el día `day` recién cobrado (lo confirmó el servidor). */
async function claimed(day: number, item: string | null = null, ms = 50) {
  const at = new Date().toISOString();
  mockRewards = rewards(day, at);
  mockClaim = {
    isPending: false,
    isSuccess: true,
    isError: false,
    submittedAt: Date.now(),
    data: { day, polys: item ? 0 : 20, item, balance: 100, completed: day === 7 },
  };
  await show(<WelcomeRewardsScreen />, ms);
}

beforeEach(() => {
  jest.useFakeTimers({ now: Date.parse('2026-12-26T16:59:30Z') });
  jest.clearAllMocks();
  mockStore.clear();
  __resetForced();
  delete process.env.EXPO_PUBLIC_EXPERIMENTS_FORCE;
  __setInterfaceLanguageForTests('es');
  mockParams = {};
  mockHasStore = true;
  mockOffer = async () => OFFER;
  mockPurchase.mockReturnValue(new Promise(() => {}));
  mockStore.set('polygo.practice-times', JSON.stringify([Date.now()]));
  (Notifications.getPermissionsAsync as jest.Mock).mockResolvedValue({
    granted: false,
    canAskAgain: true,
  });
  mockRequest.mockResolvedValue('granted');
  __forgetPushHistory();
});
afterEach(() => {
  jest.useRealTimers();
  __resetAnalyticsClient(undefined);
});

describe('prueba 1: avisos-en-racha', () => {
  const QUESTION = '¿Te recordamos mañana?';

  it.each([
    ['A', { [streakPush]: 'control' }, [[streakPush, 'control']]],
    ['sin flag', {}, []],
  ] as [string, Record<string, string>, string[][]][])('%s: como hoy', async (_, flags, seen) => {
    const ph = await signIn(flags);
    await show(streak());
    expect(screen.getByText('¡Empezaste tu racha!')).toBeTruthy();
    expect(screen.queryByText(QUESTION)).toBeNull();
    await fireEvent.press(screen.getByText('Continuar'));
    expect(onContinue).toHaveBeenCalledTimes(1);
    expect(ph.exposures()).toEqual(seen);
    expect(ph.events('streak_start_shown')).toEqual([{ first: true, can_ask: true }]);
    // La ventana de siempre sigue disponible.
    expect((await loadPushHistory()).times).toBe(0);
  });

  it('B, «Sí, avísame»: permiso del sistema y sigue', async () => {
    const ph = await signIn({ [streakPush]: 'test' });
    await show(streak());
    expect(screen.getByText(QUESTION)).toBeTruthy();
    expect(screen.queryByText('Continuar')).toBeNull();
    expect(mockRequest).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByText('Sí, avísame'));
    await wait(10);
    expect(mockRequest).toHaveBeenCalledTimes(1);
    expect(ph.events('push_permission')).toEqual([{ result: 'granted', source: 'streak' }]);
    expect(onContinue).toHaveBeenCalledTimes(1);
    expect(ph.exposures()).toEqual([[streakPush, 'test']]);
  });

  it('B, «Ahora no»: no abre el permiso y cuenta como un ofrecimiento', async () => {
    await signIn({ [streakPush]: 'test' });
    await show(streak());
    await fireEvent.press(screen.getByText('Ahora no'));
    expect(onContinue).toHaveBeenCalledTimes(1);
    expect(mockRequest).not.toHaveBeenCalled();
    const history = await loadPushHistory();
    expect(history).toMatchObject({ times: 1, deniedAt: null });
    expect(Date.now() - history.lastAt).toBeLessThan(1000);
  });

  it('no entra quien ya decidió, no puede aceptar, vuelve a empezar o lleva más días', async () => {
    const ph = await signIn({ [streakPush]: 'test' });
    const noQuestion = async (days?: number) => {
      await show(streak(days));
      expect(screen.queryByText(QUESTION)).toBeNull();
      expect(screen.getByText('Continuar')).toBeTruthy();
      await screen.unmount();
    };
    await noQuestion(2);
    await updatePushHistory({ deniedAt: 1 });
    await noQuestion();
    await updatePushHistory({ deniedAt: null });
    // Ya la vio en el paso anterior.
    await noQuestion();
    mockStore.delete('polygo.streak-start-seen.u1');
    mockStore.set('polygo.practice-times', JSON.stringify([Date.now() - 5 * 86_400_000]));
    await noQuestion();
    mockStore.delete('polygo.streak-start-seen.u1');
    mockStore.delete('polygo.practice-times');
    (Notifications.getPermissionsAsync as jest.Mock).mockResolvedValue({
      granted: false,
      canAskAgain: false,
    });
    await noQuestion();
    expect(ph.exposures()).toEqual([]);
  });
});

describe('prueba 2: plus-sin-energia', () => {
  it.each([
    ['A', { [noEnergyPlus]: 'control' }, [[noEnergyPlus, 'control']]],
    ['sin flag', {}, []],
  ] as [string, Record<string, string>, string[][]][])('%s: como hoy', async (_, flags, seen) => {
    const ph = await signIn(flags);
    await show(noEnergy);
    expect(screen.getByText('PANEL DE HOY')).toBeTruthy();
    expect(screen.queryByText('Seguir ahora con Plus')).toBeNull();
    expect(ph.exposures()).toEqual(seen);
    expect(ph.events('energy_empty_shown')).toEqual([{ source: 'lesson' }]);
  });

  it('B: Plus con su precio mensual real, video y Ranked', async () => {
    const ph = await signIn({ [noEnergyPlus]: 'test' });
    await show(noEnergy);
    expect(screen.getByText('US$ 7,77/mes')).toBeTruthy();
    expect(screen.getByText('VIDEO')).toBeTruthy();
    expect(screen.getByText('Jugar ranked')).toBeTruthy();
    expect(screen.queryByText('PANEL DE HOY')).toBeNull();
    await fireEvent.press(screen.getByText('Seguir ahora con Plus'));
    expect(mockRouter.push).toHaveBeenCalledWith({
      pathname: '/plus',
      params: { source: 'no_energy', focus: 'energy' },
    });
    expect(ph.exposures()).toEqual([[noEnergyPlus, 'test']]);
    expect(ph.events('energy_empty_shown')).toEqual([{ source: 'lesson' }]);
  });

  it('el precio no llega en 1 segundo: la de hoy, sin contar, y no cambia después', async () => {
    const ph = await signIn({ [noEnergyPlus]: 'test' });
    mockOffer = () => new Promise((r) => setTimeout(() => r(OFFER), 1500));
    await show(noEnergy, 900);
    expect(screen.queryByText('PANEL DE HOY')).toBeNull();
    await wait(200);
    expect(screen.getByText('PANEL DE HOY')).toBeTruthy();
    await wait(1000);
    expect(screen.queryByText('Seguir ahora con Plus')).toBeNull();
    expect(ph.exposures()).toEqual([]);
  });

  it('con la prueba apagada no espera el precio', async () => {
    await signIn({});
    mockOffer = () => new Promise(() => {});
    await show(noEnergy, 0);
    expect(screen.getByText('PANEL DE HOY')).toBeTruthy();
  });

  it('forzada en B y sin precios: «precio de prueba», sin contar', async () => {
    process.env.EXPO_PUBLIC_EXPERIMENTS_FORCE = '1';
    const ph = await signIn({ [noEnergyPlus]: 'control' });
    await setForced(noEnergyPlus, 'test');
    mockHasStore = false;
    await show(noEnergy);
    expect(screen.getByText(/precio de prueba/)).toBeTruthy();
    expect(ph.exposures()).toEqual([]);
  });

  it('/plus desde ahí: el anual elegido, energía primero, el mensual a la vista', async () => {
    const ph = await signIn({});
    mockParams = { source: 'no_energy', focus: 'energy' };
    await show(<PlusScreen />);
    expect(ph.events('plus_viewed')).toEqual([{ source: 'no_energy' }]);
    expect(screen.getByText('US$ 7,77/mes')).toBeTruthy();
    expect(screen.getByText(/US\$ 46,62/)).toBeTruthy();
    expect(screen.getByText('AHORRA 50%')).toBeTruthy();
    const { plusStrings } = jest.requireActual('@/i18n/screens/plus');
    const f = plusStrings.es.features;
    const rows = screen.getAllByText(new RegExp(`^(${[f.energy, f.coach].join('|')})$`));
    expect(rows[0]).toHaveTextContent(f.energy);
    await fireEvent.press(screen.getByText(plusStrings.es.cta));
    expect(mockPurchase.mock.calls[0][0].productId).toBe('y');
    expect(ph.events('purchase_started')).toMatchObject([{ product_id: 'y', source: 'no_energy' }]);
  });

  it.each([...PLUS_SOURCES, 'un-lugar-nuevo', undefined])(
    '/plus desde %s: el anual elegido y el mensual a un toque',
    async (source) => {
      await signIn({});
      mockParams = source ? { source } : {};
      await show(<PlusScreen />);
      const { plusStrings } = jest.requireActual('@/i18n/screens/plus');
      expect(chosen()).toEqual({ annual: true, monthly: false });
      await fireEvent.press(screen.getByText('US$ 7,77/mes'));
      expect(chosen()).toEqual({ annual: false, monthly: true });
      await fireEvent.press(screen.getByText(plusStrings.es.cta));
      expect(mockPurchase.mock.calls[0][0].productId).toBe('m');
    },
  );
});

describe('/plus con 7 días gratis', () => {
  const { metaPurchase, metaTrial } = jest.requireMock('@/lib/metaEvents');
  const plans = [OFFER.offer.monthly, OFFER.offer.annual] as { trialDays?: number | null }[];
  const setTrial = (monthly: number | null, annual: number | null) => {
    plans[0]!.trialDays = monthly;
    plans[1]!.trialDays = annual;
  };
  afterEach(() => setTrial(null, null));

  it('el precio, la línea de tiempo y el botón son siempre los del plan elegido', async () => {
    setTrial(14, 7);
    await signIn({});
    mockParams = { source: 'profile' };
    await show(<PlusScreen />);
    // Cada plan con sus días y su fecha de cobro, a la vista a la vez.
    expect(screen.getByText('7 días gratis')).toBeTruthy();
    expect(screen.getByText('14 días gratis')).toBeTruthy();
    expect(screen.getByText('En 7 días')).toBeTruthy();
    expect(screen.queryByText('En 14 días')).toBeNull();
    // En la tarjeta y en el cobro de la línea de tiempo; el otro, sólo en su tarjeta.
    expect(screen.getAllByText('US$ 46,62/año')).toHaveLength(2);
    expect(screen.getAllByText('US$ 7,77/mes')).toHaveLength(1);
    expect(screen.getByText(/después.*US\$ 46,62\/año/i)).toBeTruthy();

    await fireEvent.press(screen.getByText('US$ 7,77/mes'));
    expect(screen.getByText('En 14 días')).toBeTruthy();
    expect(screen.queryByText('En 7 días')).toBeNull();
    expect(screen.getAllByText('US$ 7,77/mes')).toHaveLength(2);
    expect(screen.getAllByText('US$ 46,62/año')).toHaveLength(1);
    expect(screen.getByText(/después.*US\$ 7,77\/mes/i)).toBeTruthy();
    expect(screen.getByText('Empezar mis 14 días gratis')).toBeTruthy();
  });

  it('muestra los días, el aviso y el cobro; empezar la prueba no cuenta como venta', async () => {
    setTrial(7, 7);
    mockPurchase.mockResolvedValue({ outcome: 'success', trial: true });
    const ph = await signIn({});
    mockParams = { source: 'coach_day_two' };
    await show(<PlusScreen />);
    expect(screen.getAllByText('7 días gratis')).toHaveLength(2);
    expect(screen.getByText('En 5 días')).toBeTruthy();
    expect(screen.getByText('En 7 días')).toBeTruthy();
    await fireEvent.press(screen.getByText('Empezar mis 7 días gratis'));
    await wait(10);
    expect(ph.events('trial_started')).toEqual([
      { product_id: 'y', plan: 'annual', source: 'coach_day_two' },
    ]);
    expect(ph.events('purchase_completed')).toEqual([]);
    expect(metaTrial).toHaveBeenCalledWith('y');
    expect(metaPurchase).not.toHaveBeenCalled();
  });

  it('sin prueba no la promete, y una compra pagada queda como siempre', async () => {
    mockPurchase.mockResolvedValue({ outcome: 'success', trial: false });
    const ph = await signIn({});
    mockParams = { source: 'profile' };
    await show(<PlusScreen />);
    expect(screen.queryByText(/gratis$/)).toBeNull();
    const { plusStrings } = jest.requireActual('@/i18n/screens/plus');
    await fireEvent.press(screen.getByText(plusStrings.es.cta));
    await wait(10);
    expect(ph.events('purchase_completed')).toMatchObject([{ product_id: 'y' }]);
    expect(ph.events('trial_started')).toEqual([]);
    expect(metaPurchase).toHaveBeenCalledTimes(1);
    expect(metaTrial).not.toHaveBeenCalled();
  });
});

describe('prueba 3: premio-manana', () => {
  it.each([
    ['A', { [nextReward]: 'control' }, [[nextReward, 'control']]],
    ['sin flag', {}, []],
  ] as [string, Record<string, string>, string[][]][])(
    '%s: se cierra sola',
    async (_, flags, seen) => {
      const ph = await signIn(flags);
      await claimed(1);
      expect(screen.queryByText('Listo')).toBeNull();
      expect(mockRouter.back).not.toHaveBeenCalled();
      await wait(1400);
      expect(mockRouter.back).toHaveBeenCalledTimes(1);
      expect(ph.exposures()).toEqual(seen);
    },
  );

  it('B: queda abierta con el próximo premio, la hora y lo que falta', async () => {
    const ph = await signIn({ [nextReward]: 'test' });
    await claimed(1);
    await wait(5000);
    expect(mockRouter.back).not.toHaveBeenCalled();
    expect(screen.getByText('Tu próximo premio: 30 Polys')).toBeTruthy();
    // Cobró a las 16:59 UTC (11:59 en Bogotá): 20 horas después ya es otro día. En la hora del teléfono.
    const time = new Date('2026-12-27T13:00:00Z').toLocaleTimeString('es', {
      hour: '2-digit',
      minute: '2-digit',
    });
    expect(screen.getByText(new RegExp(`desde las ${time}`))).toBeTruthy();
    expect(screen.getByText('Te faltan 4 premios para Zorro Ninja')).toBeTruthy();
    await fireEvent.press(screen.getByText('Listo'));
    expect(mockRouter.back).toHaveBeenCalledTimes(1);
    expect(ph.exposures()).toEqual([[nextReward, 'test']]);
    expect(ph.events('welcome_reward_viewed')).toHaveLength(1);
  });

  it('B: el día 4 anuncia al Zorro Ninja; el 6, el marco Élite', async () => {
    await signIn({ [nextReward]: 'test' });
    await claimed(4);
    expect(screen.getByText('Tu próximo premio: Zorro Ninja')).toBeTruthy();
    await screen.unmount();
    await claimed(6);
    expect(screen.getByText('Tu próximo premio: Marco Élite')).toBeTruthy();
  });

  it('un cosmético no entra: se ve el desbloqueo de siempre', async () => {
    const ph = await signIn({ [nextReward]: 'test' });
    await claimed(5, 'skin-ninja', 800);
    expect(screen.getByText('DESBLOQUEO')).toBeTruthy();
    expect(ph.exposures()).toEqual([]);
  });

  it('manda welcome_reward_viewed con el día que toca', async () => {
    const ph = await signIn({});
    mockRewards = { ...rewards(1, '2026-12-25T10:00:00Z'), claimable_today: true };
    mockClaim = { isPending: false, isSuccess: false, isError: false, submittedAt: 0 };
    await show(<WelcomeRewardsScreen />);
    expect(ph.events('welcome_reward_viewed')).toEqual([{ day: 2 }]);
  });
});

it('las tres en B para la misma persona', async () => {
  const ph = await signIn({ [streakPush]: 'test', [noEnergyPlus]: 'test', [nextReward]: 'test' });
  await show(streak());
  expect(screen.getByText('Sí, avísame')).toBeTruthy();
  await screen.unmount();
  await show(noEnergy);
  expect(screen.getByText('Seguir ahora con Plus')).toBeTruthy();
  await screen.unmount();
  await claimed(2);
  expect(screen.getByText('Listo')).toBeTruthy();
  expect(ph.exposures()).toEqual([
    [streakPush, 'test'],
    [noEnergyPlus, 'test'],
    [nextReward, 'test'],
  ]);
});

it('apagadas, las tres pantallas vuelven a ser las de hoy aunque haya grupo guardado', async () => {
  for (const f of [streakPush, noEnergyPlus, nextReward])
    mockStore.set(`polygo.exp.${f}.u1`, 'test');
  const ph = await signIn({});
  await show(streak());
  expect(screen.getByText('Continuar')).toBeTruthy();
  await screen.unmount();
  await show(noEnergy);
  expect(screen.getByText('PANEL DE HOY')).toBeTruthy();
  await screen.unmount();
  await claimed(2);
  expect(screen.queryByText('Listo')).toBeNull();
  await wait(1400);
  expect(mockRouter.back).toHaveBeenCalledTimes(1);
  expect(ph.exposures()).toEqual([]);
});
