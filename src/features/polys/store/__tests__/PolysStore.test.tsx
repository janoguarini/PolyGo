import { act, fireEvent, render, screen } from '@testing-library/react-native';

import { cosmeticById } from '@shared/cosmetics';

import { __setInterfaceLanguageForTests, getStrings, INTERFACE_LANGUAGES } from '@/i18n';

import { cosmeticStrings } from '@/features/cosmetics/strings';

import type { BuyPolysOutcome, PolyPacksState } from '../../buyPolys';
import type { Goal } from '../goal';
import { PACKS_WITHOUT_PRICES } from '../packs';
import { PolysStore, type StorePort } from '../PolysStore';

jest.mock('expo-router', () => ({
  useIsFocused: () => true,
  useFocusEffect: (fn: () => void) => jest.requireActual('react').useEffect(fn, [fn]),
}));
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 20, bottom: 0, left: 0, right: 0 }),
}));
jest.mock('expo-haptics', () => ({
  impactAsync: jest.fn(),
  notificationAsync: jest.fn(),
  ImpactFeedbackStyle: {},
  NotificationFeedbackType: {},
}));
const mockSound = jest.fn();
jest.mock('@/lib/sounds', () => ({ playSound: (s: string) => mockSound(s) }));

const PRICES = ['USD 0.99', 'USD 2.99', 'USD 4.99', 'USD 9.99', 'USD 19.99'];
const store = (missing: number[] = []): PolyPacksState => ({
  status: 'available',
  packs: PACKS_WITHOUT_PRICES.map((p, i) =>
    missing.includes(p.polys)
      ? p
      : { ...p, price: p.usd, currencyCode: 'USD', priceString: PRICES[i]! },
  ),
});
const MINE = {
  avatarId: 'avatar_01',
  photoUrl: null,
  frameId: null,
  backgroundId: null,
  rating: null,
};
const SHOPPER = { owned: new Set<string>(), onSale: null };

const PIRATE: Goal = { kind: 'item', item: cosmeticById('skin-pirate')!, price: 850 };
const STREAK: Goal = { kind: 'streak', days: 12, price: 250 };

async function open(over: Partial<StorePort> = {}, goal: Goal | null = null) {
  const port = {
    load: jest.fn(async () => store()),
    buy: jest.fn(async (): Promise<BuyPolysOutcome> => ({ status: 'cancelled' })),
    recover: jest.fn(async () => null),
    use: jest.fn(async (g: Goal) => ({ balance: 1290 - g.price })),
    track: jest.fn(),
    ...over,
  };
  const onShop = jest.fn();
  const onDone = jest.fn();
  await render(
    <PolysStore
      port={port}
      balance={140}
      shopper={SHOPPER}
      mine={MINE}
      goal={goal}
      onBack={jest.fn()}
      onDone={onDone}
      onShop={onShop}
    />,
  );
  await act(async () => {});
  return { port, onShop, onDone };
}
const press = async (name: RegExp) => fireEvent.press(screen.getByRole('button', { name }));
/** El toque tal cual llega, sin esperar a que se vuelva a dibujar. */
const tap = (el: { props: Record<string, unknown> }) =>
  (el.props.onClick as (e: object) => void)({
    stopPropagation: () => {},
    preventDefault: () => {},
  });
const pack = (polys: number) => screen.getByTestId(`pack-${polys}`);

beforeEach(() => {
  jest.clearAllMocks();
  __setInterfaceLanguageForTests('es');
});

describe('comprar Polys', () => {
  it('entra con el de 1.150 elegido y con las dos etiquetas', async () => {
    const { port } = await open();
    expect(pack(1150).props.accessibilityState).toMatchObject({ checked: true });
    expect(pack(1150).props.accessibilityLabel).toBe(
      '1.150 Polys, USD 4.99, +15% extra, Recomendado',
    );
    expect(pack(5000).props.accessibilityLabel).toContain('Rinde más');
    expect(screen.getByRole('button', { name: /Comprar 1\.150 Polys, USD 4\.99/ })).toBeTruthy();
    expect(port.track).toHaveBeenCalledWith('polys_store_viewed', { origin: 'balance' });
  });

  it('elegir no compra: cambia la vidriera y el botón', async () => {
    const { port } = await open();
    await fireEvent.press(pack(5000));
    expect(port.buy).not.toHaveBeenCalled();
    expect(screen.getByText('Fénix')).toBeTruthy();
    expect(mockSound).toHaveBeenCalledWith('star3');
    await press(/Comprar 5\.000/);
    expect(port.buy).toHaveBeenCalledTimes(1);
    expect(port.buy).toHaveBeenCalledWith(expect.objectContaining({ polys: 5000 }), 140);
  });

  it('pagando no se cambia de pack ni se paga dos veces; cancelar no dice nada', async () => {
    let finish: (o: BuyPolysOutcome) => void = () => {};
    const buy = jest.fn(() => new Promise<BuyPolysOutcome>((r) => (finish = r)));
    const { port } = await open({ buy });
    const button = screen.getByRole('button', { name: /Comprar 1\.150/ });
    await act(async () => {
      tap(button);
      tap(button);
    });
    expect(buy).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('buying')).toBeTruthy();
    await fireEvent.press(pack(200));
    expect(pack(1150).props.accessibilityState).toMatchObject({ checked: true, disabled: true });
    await act(async () => finish({ status: 'cancelled' }));
    expect(screen.queryByTestId('win')).toBeNull();
    expect(screen.queryByText(/No se pudo/)).toBeNull();
    expect(port.track).toHaveBeenLastCalledWith('polys_purchase_result', {
      origin: 'balance',
      product_id: 'polygo_polys_1150',
      result: 'cancelled',
    });
  });

  it.each([
    ['confirming', /Pago recibido/],
    ['pending', /pendiente de aprobación/],
    ['offline', /Sin conexión/],
    ['error', /No se pudo completar/],
  ] as const)('%s: lo dice y no festeja', async (status, text) => {
    await open({ buy: async () => ({ status }) as BuyPolysOutcome });
    await press(/Comprar 1\.150/);
    expect(await screen.findByText(text)).toBeTruthy();
    expect(screen.queryByTestId('win')).toBeNull();
    expect(mockSound).not.toHaveBeenCalledWith('complete');
  });

  it('acreditada: el saldo del servidor y a la Tienda con el primer artículo', async () => {
    const { onShop } = await open({
      buy: async () => ({ status: 'success', polys: 1150, balance: 1290 }),
    });
    await press(/Comprar 1\.150/);
    expect(await screen.findByTestId('win')).toBeTruthy();
    expect(screen.getByText(/Ya tienes/)).toHaveTextContent('Ya tienes 1.290 Polys.');
    expect(mockSound).toHaveBeenCalledWith('complete');
    await press(/Elegir en la Tienda/);
    expect(onShop).toHaveBeenCalledWith('skin-dj');
  });

  it('lo recuperado al volver se festeja con la cantidad acreditada', async () => {
    await open({ recover: async () => ({ credited: 650, balance: 790 }) });
    expect(screen.getByLabelText('+650')).toBeTruthy();
    expect(screen.getByText(/Ya tienes/)).toHaveTextContent('Ya tienes 790 Polys.');
    await press(/Ahora no/);
    expect(screen.queryByTestId('win')).toBeNull();
  });

  it('un pack sin precio se apaga y no se elige', async () => {
    await open({ load: async () => store([1150]) });
    expect(pack(1150).props.accessibilityLabel).toContain('No disponible');
    expect(pack(1150).props.accessibilityState).toMatchObject({ checked: false, disabled: true });
    await fireEvent.press(pack(1150));
    expect(screen.getByRole('button', { name: /Comprar 200 Polys/ })).toBeTruthy();
    expect(pack(5000).props.accessibilityLabel).not.toContain('Rinde más');
  });

  it('sin precios: el mensaje de siempre y «Reintentar»', async () => {
    const load = jest
      .fn<Promise<PolyPacksState>, []>()
      .mockResolvedValueOnce({
        status: 'error',
        reason: 'network',
        packs: [...PACKS_WITHOUT_PRICES],
      })
      .mockResolvedValue(store());
    const { port } = await open({ load });
    expect(screen.getByText('No pudimos cargar los precios de la tienda.')).toBeTruthy();
    await press(/Comprar 1\.150/);
    expect(port.buy).not.toHaveBeenCalled();
    await press(/Reintentar/);
    expect(await screen.findByRole('button', { name: /USD 4\.99/ })).toBeTruthy();
  });

  it.each(INTERFACE_LANGUAGES)('textos completos (%s)', async (ui) => {
    __setInterfaceLanguageForTests(ui);
    await open();
    expect(JSON.stringify(screen.toJSON())).not.toMatch(/undefined|\[object/);
  });
});

describe('con una meta', () => {
  const paid = async (): Promise<BuyPolysOutcome> => ({
    status: 'success',
    polys: 1150,
    balance: 1290,
  });

  it('elige el más chico que alcanza y sólo esa etiqueta', async () => {
    const { port } = await open({}, PIRATE);
    expect(pack(1150).props.accessibilityLabel).toContain('Te alcanza');
    expect(pack(5000).props.accessibilityLabel).not.toContain('Rinde más');
    expect(screen.getByText('Pirata')).toBeTruthy();
    expect(screen.getByText(/Te sobran/)).toHaveTextContent('¡Te alcanza! Te sobran 440');
    expect(screen.getByLabelText('Tienes 140 Polys. Te faltan 710.')).toBeTruthy();
    expect(port.track).toHaveBeenCalledWith('polys_store_viewed', {
      origin: 'item',
      item_id: 'skin-pirate',
      missing: 710,
    });
  });

  it('con uno que no alcanza: candado, cuánto falta, y se puede comprar igual', async () => {
    const { port, onShop } = await open(
      { buy: jest.fn(async () => ({ status: 'success', polys: 200, balance: 340 }) as const) },
      PIRATE,
    );
    await fireEvent.press(pack(200));
    expect(screen.getByTestId('goal-dim')).toBeTruthy();
    expect(screen.getByText(/todavía te faltan/)).toHaveTextContent(
      'Con este todavía te faltan 510',
    );
    await press(/Comprar 200/);
    expect(port.buy).toHaveBeenCalledTimes(1);
    await screen.findByTestId('win');
    expect(screen.queryByText('Estrenar Pirata')).toBeNull();
    await press(/Elegir en la Tienda/);
    expect(onShop).toHaveBeenCalledWith('skin-pirate');
  });

  it('pagar no gasta nada; estrenar gasta una sola vez aunque se toque dos', async () => {
    let finish: (r: { balance: number; equipped: boolean }) => void = () => {};
    const use = jest.fn(
      () => new Promise<{ balance: number; equipped: boolean }>((r) => (finish = r)),
    );
    const { onDone } = await open({ buy: paid, use }, PIRATE);
    await press(/Comprar 1\.150/);
    const button = await screen.findByRole('button', { name: 'Estrenar Pirata' });
    expect(use).not.toHaveBeenCalled();
    await act(async () => {
      tap(button);
      tap(button);
    });
    expect(use).toHaveBeenCalledTimes(1);
    await act(async () => finish({ balance: 440, equipped: false }));
    expect(screen.getByText('Pirata ya es tuyo')).toBeTruthy();
    expect(screen.getByText(/Te quedan/)).toHaveTextContent('Te quedan 440 Polys.');
    expect(screen.getByText(getStrings(cosmeticStrings).stored('Pirata'))).toBeTruthy();
    await press(/Seguir/);
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it('racha: recuperar gasta una vez y dice los días', async () => {
    const use = jest.fn(async () => ({ balance: 1040 }));
    await open({ buy: paid, use }, STREAK);
    expect(screen.getByText('Recupera tus 12 días')).toBeTruthy();
    expect(pack(200).props.accessibilityState).toMatchObject({ checked: true });
    await press(/Comprar 200/);
    const button = await screen.findByRole('button', { name: 'Recuperar mi racha' });
    await act(async () => {
      tap(button);
      tap(button);
    });
    expect(use).toHaveBeenCalledTimes(1);
    expect(screen.getByText('12 días, a salvo')).toBeTruthy();
  });

  it('si falla, lo dice y se puede reintentar', async () => {
    const use = jest
      .fn<Promise<{ balance: number }>, []>()
      .mockRejectedValueOnce(new Error('x'))
      .mockResolvedValue({ balance: 440 });
    await open({ buy: paid, use }, PIRATE);
    await press(/Comprar 1\.150/);
    await screen.findByText('Estrenar Pirata');
    await press(/Estrenar/);
    expect(await screen.findByText(/Tus Polys siguen en tu saldo/)).toBeTruthy();
    await press(/Estrenar/);
    expect(await screen.findByText('Pirata ya es tuyo')).toBeTruthy();
  });

  it('sin confirmar no festeja ni deja gastar', async () => {
    await open({ buy: async () => ({ status: 'confirming' }) }, PIRATE);
    await press(/Comprar 1\.150/);
    expect(await screen.findByText(/Pago recibido/)).toBeTruthy();
    expect(screen.queryByText(/Estrenar/)).toBeNull();
  });
});
