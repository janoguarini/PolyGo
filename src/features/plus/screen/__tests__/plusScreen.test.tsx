import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen, within } from '@testing-library/react-native';
import { Platform } from 'react-native';

import PlusScreen from '@/app/plus';
import { simulatedHome } from '@/features/coach/plan/simulate';
import { __setInterfaceLanguageForTests } from '@/i18n';

import { PLUS_SOURCES } from '../../plusLink';
import { PLUS_PREVIEWS } from '../previews';

const mockTrack = jest.fn();
jest.mock('@/lib/analytics', () => ({ track: (...a: unknown[]) => mockTrack(...a) }));
jest.mock('@/lib/secureStorage', () => ({
  deviceStorage: { getItem: async () => null, setItem: async () => {}, removeItem: async () => {} },
}));
const mockBack = jest.fn();
let mockParams: Record<string, string> = {};
jest.mock('expo-router', () => ({
  router: { back: () => mockBack(), canGoBack: () => true, push: jest.fn() },
  useLocalSearchParams: () => mockParams,
}));
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));
jest.mock('expo-haptics', () => ({
  impactAsync: jest.fn(),
  selectionAsync: jest.fn(),
  ImpactFeedbackStyle: { Light: 'l' },
}));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } } }),
}));
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn() }));
jest.mock('@/lib/metaEvents', () => ({ metaPurchase: jest.fn(), metaTrial: jest.fn() }));
let mockForce = false;
jest.mock('@/features/experiments/force', () => ({ forceAllowed: () => mockForce }));

let mockHome: { data?: unknown; known?: unknown; isLoading: boolean };
jest.mock('@/features/coach/plan/api', () => ({ useCoachHome: () => mockHome }));
let mockPermission: { granted: boolean; canAskAgain: boolean } | null;
jest.mock('@/features/push/permission', () => ({ usePhonePermission: () => mockPermission }));
let mockAsk: boolean;
const mockOpenAsk = jest.fn();
jest.mock('@/features/push/openAsk', () => ({
  openPushAsk: async (...a: unknown[]) => {
    mockOpenAsk(...a);
    return mockAsk ? { test: true } : null;
  },
  releasePushAsk: jest.fn(),
}));
const mockAccept = jest.fn();
jest.mock('@/features/reminders/acceptPush', () => ({
  acceptPushOffer: (...a: unknown[]) => mockAccept(...a),
}));
const mockSchedule = jest.fn();
jest.mock('@/features/reminders/notifications', () => ({
  remindersSupported: true,
  scheduleTrialNotice: async (...a: unknown[]) => mockSchedule(...a),
}));
jest.mock('@/features/reminders/hooks', () => ({
  trialReminder: (t: { willRenew: boolean } | null) =>
    t?.willRenew ? { date: new Date(2099, 0, 5), title: 'T', body: 'B' } : null,
}));

let mockOffer: () => Promise<unknown>;
let mockHasStore = true;
let mockTrial: unknown;
const mockPurchase = jest.fn();
const mockRestore = jest.fn();
jest.mock('@/features/plus/purchases', () => ({
  storeSupported: () => mockHasStore,
  plusOfferQuery: (id: string) => ({
    queryKey: ['plus', 'offer', id],
    queryFn: () => mockOffer(),
    enabled: mockHasStore,
    retry: false,
  }),
  purchase: (...a: unknown[]) => mockPurchase(...a),
  restore: () => mockRestore(),
  getActiveTrial: async () => mockTrial,
}));
let mockEnt: Record<string, unknown> | undefined;
jest.mock('@/features/plus/entitlements', () => ({
  useEntitlementsQuery: () => ({ data: mockEnt, isLoading: false }),
}));
let mockPlus = false;
jest.mock('@/features/plus/api', () => ({
  useEnergy: () => ({
    view: { plus: mockPlus, energy: 2 },
    plusExpiresAt: mockPlus ? '2027-03-01T12:00:00Z' : null,
    isPending: false,
    isError: false,
  }),
  usePlus: () => mockPlus,
}));
jest.mock('@/features/plus/applyPlusNow', () => ({ applyPlusNow: jest.fn() }));
jest.mock('@/features/plus/components/PlusWelcomeCelebration', () => {
  const { Text } = jest.requireActual('react-native');
  return {
    PlusWelcomeCelebration: ({ onClose }: { onClose: () => void }) => (
      <Text onPress={onClose}>FESTEJO</Text>
    ),
  };
});
jest.mock('@/features/plus/components/RetentionOfferSheet', () => ({
  RetentionOfferSheet: () => null,
}));

const { metaPurchase, metaTrial } = jest.requireMock('@/lib/metaEvents');
const plan = (id: string, priceString: string, price: number, trialDays: number | null = null) => ({
  packageId: id,
  productId: id,
  priceString,
  price,
  currencyCode: 'USD',
  trialDays,
});
const store = (monthly: number | null, annual: number | null) => async () => ({
  status: 'available',
  offer: {
    monthly: plan('m', 'US$ 7,77', 7.77, monthly),
    annual: { ...plan('y', 'US$ 46,62', 46.62, annual), pricePerMonthString: 'US$ 3,88' },
    removeAds: plan('ads', 'US$ 2,99', 2.99),
  },
});
const home = (day = 1, errors = 24) =>
  simulatedHome({ day, doneToday: false, free: 2, plus: false, errors });
const events = (name: string) => mockTrack.mock.calls.filter((c) => c[0] === name).map((c) => c[1]);
const wait = (ms: number) => act(async () => void (await jest.advanceTimersByTimeAsync(ms)));
/** Todo lo escrito en la pantalla, junto. */
const written = () => JSON.stringify(screen.toJSON());

async function show(
  params: Record<string, string> = { source: 'profile' },
  ms = 50,
  { contentFirst = false, content = 700 } = {},
) {
  mockParams = params;
  const client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity } } });
  await render(
    <QueryClientProvider client={client}>
      <PlusScreen />
    </QueryClientProvider>,
  );
  const scroll = screen.getByTestId('plus-scroll');
  if (contentFirst) await fireEvent(scroll, 'contentSizeChange', 393, content);
  await fireEvent(scroll, 'layout', { nativeEvent: { layout: { height: 700 } } });
  if (!contentFirst) await fireEvent(scroll, 'contentSizeChange', 393, content);
  await wait(ms);
}
const option = (name: RegExp) => screen.getByRole('radio', { name });
const chosen = () =>
  screen
    .getAllByRole('radio')
    .map((r) => [r.props.accessibilityState.checked, r.props.accessibilityState.selected]);
const button = (name: RegExp) => screen.getByRole('button', { name });

beforeEach(() => {
  jest.useFakeTimers({ now: new Date(2026, 11, 30, 12) });
  jest.clearAllMocks();
  __setInterfaceLanguageForTests('es');
  mockForce = false;
  mockHasStore = true;
  mockPlus = false;
  mockEnt = undefined;
  mockHome = { data: home(), isLoading: false };
  mockPermission = { granted: false, canAskAgain: true };
  mockAsk = true;
  mockTrial = { endsAt: '2027-01-06T12:00:00Z', willRenew: true, productId: 'y' };
  mockAccept.mockResolvedValue('granted');
  mockOffer = store(null, null);
  mockPurchase.mockReturnValue(new Promise(() => {}));
});
afterEach(() => jest.useRealTimers());

describe('los planes', () => {
  it.each([...PLUS_SOURCES, 'un-lugar-nuevo', ''])(
    'desde «%s»: el anual marcado y el mensual a un toque',
    async (source) => {
      await show({ source });
      expect(chosen()).toEqual([
        [true, true],
        [false, false],
      ]);
      await fireEvent.press(option(/^Mensual/));
      expect(chosen()[1]).toEqual([true, true]);
      await fireEvent.press(button(/^Desbloquear Plus/));
      expect(mockPurchase.mock.calls[0][0].productId).toBe('m');
    },
  );

  it('al cambiar de plan cambian el botón, la fecha y el monto, cada uno con sus días', async () => {
    mockOffer = store(14, 7);
    await show();
    expect(button(/^Empezar mis 7 días gratis\. Después, US\$ 46,62 al año$/)).toBeTruthy();
    expect(written()).toContain('Primer cobro: 6 ene.');
    expect(written()).toContain('Te avisamos 2 días antes.');
    await fireEvent.press(option(/^Mensual/));
    expect(button(/^Empezar mis 14 días gratis\. Después, US\$ 7,77 al mes$/)).toBeTruthy();
    expect(written()).toContain('Primer cobro: 13 ene.');
    expect(events('plus_plan_tapped')).toEqual([{ source: 'profile', plan: 'monthly' }]);
    // Tocar el que ya está no cuenta.
    await fireEvent.press(option(/^Mensual/));
    expect(events('plus_plan_tapped')).toHaveLength(1);
  });

  it('sin días gratis no se prometen', async () => {
    await show();
    expect(written()).toContain('Pagas US$ 46,62 hoy.');
    expect(written()).toContain('Se renueva cada año.');
    expect(button(/^Desbloquear Plus\. US\$ 46,62\/año$/)).toBeTruthy();
    expect(written()).not.toMatch(/días gratis|Primer cobro|Te avisamos/);
    await fireEvent.press(option(/^Mensual/));
    expect(written()).toContain('Se renueva cada mes.');
  });

  it('el ahorro y el precio por mes salen de la tienda', async () => {
    await show();
    expect(option(/^Anual, US\$ 46,62\/año, Son US\$ 3,88 al mes, Ahorras 50%$/)).toBeTruthy();
  });

  it('precio cargando: el lugar guardado y el botón apagado', async () => {
    mockOffer = () => new Promise(() => {});
    await show();
    expect(screen.getByTestId('plans-loading')).toBeTruthy();
    expect(button(/^Cargando precios/)).toBeDisabled();
    expect(events('plus_ready')).toEqual([]);
  });

  it.each([
    ['network', /No pudimos conectar con la tienda/],
    ['store', /Los planes no están disponibles/],
  ])('tienda caída (%s): el mensaje, Reintentar y sin botón de compra', async (reason, text) => {
    mockOffer = async () => ({ status: 'error', reason });
    await show();
    expect(screen.getByText(text)).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Desbloquear|Empezar|Cargando/ })).toBeNull();
    mockOffer = store(null, null);
    await fireEvent.press(button(/^Reintentar$/));
    await wait(20);
    expect(chosen()).toHaveLength(2);
    expect(events('plus_ready')).toMatchObject([{ store: 'error', plan: null, trial_days: null }]);
  });

  it('un solo plan: ocupa todo el ancho y es el que se compra', async () => {
    const offer = await store(null, null)();
    mockOffer = async () => ({ ...offer, offer: { ...offer.offer, annual: null } });
    await show();
    expect(screen.getAllByRole('radio')).toHaveLength(1);
    expect(chosen()).toEqual([[true, true]]);
    await fireEvent.press(button(/^Desbloquear Plus/));
    expect(mockPurchase.mock.calls[0][0].productId).toBe('m');
  });

  it('«Sin anuncios» no aparece si ya lo compró', async () => {
    await show();
    expect(screen.getByText('Sin anuncios US$ 2,99')).toBeTruthy();
    await screen.unmount();
    mockEnt = { adFree: true, detail: null, serverNow: '2026-12-30T12:00:00Z' };
    await show();
    expect(screen.queryByText(/Sin anuncios US/)).toBeNull();
  });
});

describe('el aviso antes del cobro sólo se promete si puede llegar', () => {
  it.each([
    ['negado para siempre', { granted: false, canAskAgain: false }, 7],
    ['todavía no se sabe', null, 7],
    ['prueba de 2 días', { granted: true, canAskAgain: true }, 2],
  ])('%s: sólo la fecha', async (_, permission, days) => {
    mockPermission = permission;
    mockOffer = store(days, days);
    await show();
    expect(written()).toContain('Primer cobro:');
    expect(written()).not.toContain('Te avisamos');
  });

  const startTrial = async () => {
    mockOffer = store(7, 7);
    mockPurchase.mockResolvedValue({ outcome: 'success', trial: true });
    await show();
    await fireEvent.press(button(/^Empezar/));
    await wait(10);
    await fireEvent.press(screen.getByText('FESTEJO'));
    await wait(600);
  };
  const QUESTION = '¿Te avisamos 2 días antes del cobro?';

  it('al cerrar el festejo pregunta; con el sí, queda programado', async () => {
    await startTrial();
    expect(screen.getByText(QUESTION)).toBeTruthy();
    expect(mockBack).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByText('Activar avisos'));
    await wait(10);
    expect(mockAccept).toHaveBeenCalledWith('trial');
    expect(mockSchedule).toHaveBeenCalledTimes(1);
    expect(mockBack).toHaveBeenCalledTimes(1);
  });
  it('«Ahora no» o permiso negado: no programa nada y sigue', async () => {
    await startTrial();
    await fireEvent.press(screen.getByText('Ahora no'));
    expect(mockAccept).not.toHaveBeenCalled();
    expect(mockBack).toHaveBeenCalledTimes(1);
    await screen.unmount();
    mockAccept.mockResolvedValue('denied');
    await startTrial();
    await fireEvent.press(screen.getByText('Activar avisos'));
    await wait(10);
    expect(mockSchedule).not.toHaveBeenCalled();
  });
  it('si ya canceló o el teléfono no deja preguntar, no pregunta', async () => {
    mockTrial = { endsAt: '2027-01-06T12:00:00Z', willRenew: false, productId: 'y' };
    await startTrial();
    expect(mockOpenAsk).not.toHaveBeenCalled();
    expect(mockBack).toHaveBeenCalledTimes(1);
    await screen.unmount();
    mockTrial = { endsAt: '2027-01-06T12:00:00Z', willRenew: true, productId: 'y' };
    mockAsk = false;
    await startTrial();
    expect(screen.queryByText(QUESTION)).toBeNull();
    expect(mockBack).toHaveBeenCalledTimes(2);
  });
});

describe('la tarjeta', () => {
  const HERO = 'plus-hero';
  it('se lee el resultado y un toque termina la animación', async () => {
    const motion = jest
      .spyOn(jest.requireMock('react-native-reanimated'), 'useReducedMotion')
      .mockReturnValue(false);
    await show({ source: 'coach' }, 210);
    const card = screen.getByTestId(HERO);
    expect(card.props.accessibilityLabel).toBe('24 errores tuyos');
    expect(within(card).queryByText('24')).toBeNull();
    await fireEvent.press(card);
    expect(within(card).getByText('24')).toBeTruthy();
    expect(screen.getAllByTestId('day-mark')).toHaveLength(3);
    motion.mockRestore();
  });

  it('con movimiento reducido aparece terminada y en silencio', async () => {
    await show({ source: 'coach' }, 3000);
    expect(screen.getByText('24')).toBeTruthy();
    expect(jest.requireMock('@/lib/sounds').playSound).not.toHaveBeenCalled();
  });

  it('el Coach tarda: guarda el lugar, elige una vez y no cambia después', async () => {
    mockHome = { isLoading: true };
    await show({ source: 'profile' }, 1000);
    expect(screen.queryByText('Aprende sin límites')).toBeNull();
    // Mientras tanto ya se puede comprar.
    expect(button(/^Desbloquear Plus/)).toBeEnabled();
    await wait(300);
    expect(screen.getByText('Aprende sin límites')).toBeTruthy();
    mockHome = { data: home(), isLoading: false };
    await fireEvent.press(option(/^Mensual/));
    expect(screen.getByText('Aprende sin límites')).toBeTruthy();
    expect(screen.queryByTestId('plus-chest')).toBeNull();
  });

  it('desde una partida, los que falló ahí', async () => {
    await show({ source: 'ranked_analysis', missed: '1' }, 3000);
    expect(screen.getByText('Entrena lo que fallaste')).toBeTruthy();
    expect(screen.getByText('fallo en esta partida')).toBeTruthy();
    expect(events('plus_ready')).toMatchObject([{ hero: 'match' }]);
  });

  it('cada fila se lee en una frase, con la suya primero', async () => {
    await show({ source: 'no_energy' });
    const rows = screen.getAllByTestId(/^plus-row-/);
    expect(rows[0]!.props.accessibilityLabel).toBe('Energía ilimitada: gratis 5, Plus sin límite');
    expect(rows).toHaveLength(7);
    expect(screen.queryByText(/Ranked es gratis/)).toBeNull();
  });
});

describe('otros estados', () => {
  it('Android nombra a Google Play y nunca a App Store', async () => {
    const os = jest.replaceProperty(Platform, 'OS', 'android');
    for (const lang of ['es', 'en', 'pt-BR', 'it', 'fr'] as const) {
      __setInterfaceLanguageForTests(lang);
      await show();
      expect(written()).toContain('Google Play');
      expect(written()).not.toMatch(/App\s?Store/i);
      await screen.unmount();
    }
    os.restore();
    __setInterfaceLanguageForTests('es');
    await show();
    expect(written()).toContain('App Store');
  });

  it('Plus vencido: «Vuelve a Plus» y la fecha en un aviso', async () => {
    mockEnt = {
      adFree: false,
      detail: { expiresAt: '2026-12-01T12:00:00Z' },
      serverNow: '2026-12-30T12:00:00Z',
    };
    await show();
    expect(screen.getByText('Vuelve a Plus')).toBeTruthy();
    expect(screen.getByTestId('plus-notice')).toHaveTextContent(/Tu Plus venció el 1\/12\/2026/);
  });

  it('ya es Plus: su información y Gestionar, sin planes ni eventos de venta', async () => {
    mockPlus = true;
    mockEnt = {
      adFree: true,
      detail: { source: 'app_store', willRenew: true, expiresAt: '2027-03-01T12:00:00Z' },
      serverNow: '2026-12-30T12:00:00Z',
    };
    await show();
    expect(screen.getByText('Ya eres PolyGo Plus')).toBeTruthy();
    expect(button(/^Gestionar suscripción$/)).toBeTruthy();
    expect(screen.queryAllByRole('radio')).toHaveLength(0);
    await screen.unmount();
    expect(events('plus_ready')).toEqual([]);
    expect(events('plus_closed')).toEqual([]);
  });

  it('el resultado de restaurar flota y se va solo', async () => {
    mockRestore.mockResolvedValue('nothing');
    await show();
    await fireEvent.press(button(/^Restaurar$/));
    await wait(10);
    expect(screen.getByTestId('plus-notice')).toHaveTextContent(/No encontramos compras/);
    await wait(8100);
    expect(screen.queryByTestId('plus-notice')).toBeNull();
  });
});

describe('qué se mide', () => {
  it('abrir, lo que mostró y cerrar sin comprar', async () => {
    mockOffer = store(7, 7);
    await show({ source: 'coach_day_two' }, 3000);
    expect(events('plus_viewed')).toEqual([{ source: 'coach_day_two', layout: 'short_v1' }]);
    await fireEvent.press(option(/^Mensual/));
    expect(events('plus_ready')).toEqual([
      {
        source: 'coach_day_two',
        layout: 'short_v1',
        hero: 'errors',
        store: 'available',
        trial_days: 7,
        plan: 'annual',
        fits: true,
      },
    ]);
    await screen.unmount();
    expect(events('plus_closed')).toEqual([
      { source: 'coach_day_two', hero: 'errors', plan: 'monthly', seconds: 3 },
    ]);
  });

  it.each([
    [700, true],
    [900, false],
  ])('las medidas pueden llegar al revés (alto %d): se mide igual', async (content, fits) => {
    mockOffer = store(7, 7);
    await show({ source: 'profile' }, 3000, { contentFirst: true, content });
    expect(events('plus_ready')).toMatchObject([{ fits }]);
  });

  it('empezar los días gratis no es una venta, y después no cuenta como cierre', async () => {
    mockOffer = store(7, 7);
    mockPurchase.mockResolvedValue({ outcome: 'success', trial: true });
    await show();
    await fireEvent.press(button(/^Empezar/));
    await wait(10);
    const seen = { source: 'profile', plan: 'annual', hero: 'errors', layout: 'short_v1' };
    expect(events('purchase_started')).toMatchObject([{ product_id: 'y', wants: 'plus', ...seen }]);
    expect(events('trial_started')).toEqual([{ product_id: 'y', ...seen }]);
    expect(events('purchase_completed')).toEqual([]);
    expect(metaTrial).toHaveBeenCalledWith('y');
    expect(metaPurchase).not.toHaveBeenCalled();
    await screen.unmount();
    expect(events('plus_closed')).toEqual([]);
  });

  it('una compra pagada y una que falla', async () => {
    mockPurchase.mockResolvedValue({ outcome: 'store_problem', trial: false });
    await show();
    await fireEvent.press(button(/^Desbloquear/));
    await wait(10);
    expect(events('purchase_failed')).toMatchObject([
      { plan: 'annual', hero: 'errors', layout: 'short_v1', outcome: 'store_problem' },
    ]);
    expect(screen.getByTestId('plus-notice')).toHaveTextContent(/no se te cobró nada/);
    mockPurchase.mockResolvedValue({ outcome: 'success', trial: false });
    await fireEvent.press(button(/^Desbloquear/));
    await wait(10);
    expect(events('purchase_completed')).toMatchObject([{ product_id: 'y', hero: 'errors' }]);
    expect(metaPurchase).toHaveBeenCalledTimes(1);
    expect(metaTrial).not.toHaveBeenCalled();
    // Pagó: vuelve a donde estaba, sin preguntar por ninguna prueba.
    await fireEvent.press(screen.getByText('FESTEJO'));
    await wait(600);
    expect(mockOpenAsk).not.toHaveBeenCalled();
    expect(mockBack).toHaveBeenCalledTimes(1);
  });
});

describe('panel interno', () => {
  const HEROES = ['errors', 'week', 'energy', 'match', 'new', 'week', 'plain'];
  it.each(HEROES.flatMap((h, i) => [[i, h, 'available'] as const, [i, h, 'unavailable'] as const]))(
    'caso %i (%s, %s): se ve y no mide ni compra nada',
    async (i, hero, trial) => {
      mockForce = true;
      await show({ preview: String(i), trial }, 3000);
      const { plusScreenStrings } = jest.requireActual('@/i18n/screens/plusScreen');
      expect(screen.getByText(plusScreenStrings.es.titles[hero])).toBeTruthy();
      await fireEvent.press(button(trial === 'available' ? /^Empezar mis 7/ : /^Desbloquear/));
      expect(screen.getByText('FESTEJO')).toBeTruthy();
      await screen.unmount();
      expect(mockPurchase).not.toHaveBeenCalled();
      expect(mockTrack).not.toHaveBeenCalled();
    },
  );
  it('son los siete casos, y en la app de la tienda no existen', async () => {
    expect(PLUS_PREVIEWS).toHaveLength(HEROES.length);
    await show({ preview: '2', trial: 'available', source: 'profile' });
    expect(events('plus_viewed')).toMatchObject([{ source: 'profile' }]);
  });
});
