import Purchases from 'react-native-purchases';

import { track } from '@/lib/analytics';
import { requireSupabase } from '@/lib/supabase';

import {
  forgetPurchaser,
  getPlusOffer,
  getRetentionOffer,
  identifyPurchaser,
  purchase,
} from '../purchases';

jest.mock('react-native', () => ({ Platform: { OS: 'ios' }, Linking: { openURL: jest.fn() } }));
jest.mock('expo-constants', () => ({
  __esModule: true,
  default: { executionEnvironment: 'standalone' },
  ExecutionEnvironment: { StoreClient: 'storeClient' },
}));
jest.mock('react-native-purchases', () => ({
  __esModule: true,
  default: {
    configure: jest.fn(),
    logIn: jest.fn(async () => ({})),
    logOut: jest.fn(),
    getOfferings: jest.fn(),
    purchasePackage: jest.fn(),
    getCustomerInfo: jest.fn(),
    checkTrialOrIntroductoryPriceEligibility: jest.fn(),
    getProducts: jest.fn(),
  },
  INTRO_ELIGIBILITY_STATUS: { INTRO_ELIGIBILITY_STATUS_ELIGIBLE: 2 },
}));
jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));
jest.mock('@/lib/supabase', () => ({ requireSupabase: jest.fn() }));
jest.mock('../storeConfig', () => ({
  ...jest.requireActual('../storeConfig'),
  REVENUECAT_PUBLIC_KEYS: { ios: 'appl_test', android: 'goog_test' },
}));

const rc = Purchases as unknown as Record<
  | 'configure'
  | 'logIn'
  | 'getOfferings'
  | 'purchasePackage'
  | 'getCustomerInfo'
  | 'checkTrialOrIntroductoryPriceEligibility'
  | 'getProducts',
  jest.Mock
>;
const invoke = jest.fn();
(requireSupabase as jest.Mock).mockReturnValue({ functions: { invoke } });

const pkg = (identifier: string, product: string) => ({
  identifier,
  product: {
    identifier: product,
    priceString: 'US$39.99',
    price: 39.99,
    currencyCode: 'USD',
    pricePerMonthString: 'US$3.33',
  },
});
const annual = pkg('$rc_annual', 'polygo_plus_annual');
rc.getOfferings.mockResolvedValue({
  current: { identifier: 'default', annual, availablePackages: [annual] },
});
const plan = {
  packageId: '$rc_annual',
  productId: 'polygo_plus_annual',
  priceString: 'US$39.99',
  price: 39.99,
  currencyCode: 'USD',
};

beforeEach(() => {
  rc.purchasePackage.mockReset();
  invoke.mockReset();
  (track as jest.Mock).mockClear();
});

// Estado del módulo: una sola secuencia de cuentas, como en un arranque real.
it('sin sesión no abre la tienda', async () => {
  await identifyPurchaser('user-a');
  await getPlusOffer();
  await forgetPurchaser();
  expect(await purchase(plan, 'plus')).toEqual({ outcome: 'error', trial: false });
  expect(rc.purchasePackage).not.toHaveBeenCalled();
  expect(track).toHaveBeenCalledWith('store_purchase_error', {
    product_id: 'polygo_plus_annual',
    code: 'sdk_not_ready',
  });
});

it('espera a que termine el cambio de cuenta antes de comprar', async () => {
  let finishLogIn: () => void = () => {};
  rc.logIn.mockImplementationOnce(() => new Promise<void>((r) => (finishLogIn = r)));
  rc.purchasePackage.mockResolvedValue({});
  invoke.mockResolvedValue({ data: { plus: true, ad_free: false }, error: null });

  void identifyPurchaser('user-b');
  const result = purchase(plan, 'plus');
  await Promise.resolve();
  expect(rc.purchasePackage).not.toHaveBeenCalled();
  finishLogIn();
  expect(await result).toEqual({ outcome: 'success', trial: false });
  expect(rc.purchasePackage).toHaveBeenCalledTimes(1);
});

it('STORE_PROBLEM de StoreKit: no hubo cobro, se informa con su código exacto', async () => {
  rc.purchasePackage.mockRejectedValue({
    code: '2',
    readableErrorCode: 'STORE_PROBLEM',
    underlyingErrorMessage: 'Unable to Complete Request',
    message: 'There was a problem with the App Store.',
  });
  expect(await purchase(plan, 'plus')).toEqual({ outcome: 'store_problem', trial: false });
  expect(invoke).not.toHaveBeenCalled();
  expect(track).toHaveBeenCalledWith(
    'store_purchase_error',
    expect.objectContaining({ code: '2', underlying: 'Unable to Complete Request' }),
  );
});

it('si la tienda cobró pero el servidor no responde, nunca se muestra como fallo', async () => {
  rc.purchasePackage.mockResolvedValue({});
  invoke.mockResolvedValue({ data: null, error: new Error('timeout') });
  expect(await purchase(plan, 'plus')).toEqual({ outcome: 'confirming', trial: false });
  expect(track).toHaveBeenCalledWith('store_sync_failed', {
    product_id: 'polygo_plus_annual',
    wants: 'plus',
  });
});

const customer = (periodType: string) => ({
  entitlements: {
    active: {
      polygo_pro: {
        periodType,
        expirationDate: '2027-01-04T00:00:00Z',
        willRenew: true,
        productIdentifier: 'polygo_plus_annual',
      },
    },
  },
});

it('dice si empezó la prueba gratis o si fue un pago', async () => {
  invoke.mockResolvedValue({ data: { plus: true, ad_free: false }, error: null });
  rc.purchasePackage.mockResolvedValue({ customerInfo: customer('TRIAL') });
  expect(await purchase(plan, 'plus')).toEqual({ outcome: 'success', trial: true });
  rc.purchasePackage.mockResolvedValue({ customerInfo: customer('NORMAL') });
  expect(await purchase(plan, 'plus')).toEqual({ outcome: 'success', trial: false });
});

it('en la prueba no se ofrece el 50 %', async () => {
  rc.getCustomerInfo.mockResolvedValue(customer('TRIAL'));
  expect(await getRetentionOffer('polygo_plus_annual')).toBeNull();
  expect(rc.getProducts).not.toHaveBeenCalled();
});

it('los días gratis salen de la tienda; si no contesta si le corresponden, no se prometen', async () => {
  const withIntro = {
    ...annual,
    product: {
      ...annual.product,
      introPrice: { price: 0, cycles: 1, periodUnit: 'DAY', periodNumberOfUnits: 7 },
    },
  };
  rc.getOfferings.mockResolvedValue({
    current: { identifier: 'default', annual: withIntro, availablePackages: [withIntro] },
  });
  const days = async () => {
    const o = await getPlusOffer();
    return o.status === 'available' ? o.offer.annual?.trialDays : 'sin oferta';
  };
  const eligible = rc.checkTrialOrIntroductoryPriceEligibility;
  eligible.mockResolvedValue({ polygo_plus_annual: { status: 2 } });
  expect(await days()).toBe(7);
  eligible.mockResolvedValue({ polygo_plus_annual: { status: 0 } });
  expect(await days()).toBeNull();
  eligible.mockRejectedValue(new Error('sin red'));
  expect(await days()).toBeNull();
});
