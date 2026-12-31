import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';

import type { EnergyView } from '@shared/energy';

import { AdEnergyButton } from '../components/AdEnergyButton';

const mockShow = jest.fn();
const mockAd = { lastError: null as string | null, failedInARow: 0 };
jest.mock('@/features/ads', () => ({
  adsEnabled: true,
  adsCanServe: () => true,
  useAdsState: () => true,
  rewardedEnergyAd: {
    preload: jest.fn(),
    show: (...a: unknown[]) => mockShow(...a),
    get lastError() {
      return mockAd.lastError;
    },
    get failedInARow() {
      return mockAd.failedInARow;
    },
  },
}));
const mockStart = jest.fn();
const mockClaim = jest.fn();
const mockRpc = jest.fn();
jest.mock('@/lib/supabase', () => ({
  requireSupabase: () => ({ rpc: (...a: unknown[]) => mockRpc(...a) }),
}));
jest.mock('../adEnergy', () => ({
  ...jest.requireActual('../adEnergy'),
  CLAIM_RETRY_MS: 0,
  startAdWatch: () => mockStart(),
  claimAdEnergy: (t: string) => mockClaim(t),
}));
const mockTrack = jest.fn();
jest.mock('@/lib/analytics', () => ({ track: (...a: unknown[]) => mockTrack(...a) }));

const view: EnergyView = {
  plus: false,
  energy: 2,
  max: 5,
  msToNext: 1000,
  msToFull: 5000,
  canStartLesson: true,
} as EnergyView;

const renderButton = () =>
  render(
    <QueryClientProvider client={new QueryClient()}>
      <AdEnergyButton view={view} />
    </QueryClientProvider>,
  );

beforeEach(() => {
  mockShow.mockReset();
  mockStart.mockReset().mockResolvedValue('ticket-1');
  mockClaim.mockReset();
  mockRpc.mockReset();
  mockTrack.mockReset();
  Object.assign(mockAd, { lastError: null, failedInARow: 0 });
});

it('con una lección sin guardar: ve llegar la energía del video, y al usarse en ella ofrece otro', async () => {
  mockShow.mockResolvedValue({ outcome: 'watched' });
  // El canje no contesta: la energía llega por el aviso de Google.
  mockClaim.mockResolvedValue('pending');
  const client = new QueryClient();
  const at = (energy: number, reserved: number) => (
    <QueryClientProvider client={client}>
      <AdEnergyButton view={{ ...view, energy, reserved }} />
    </QueryClientProvider>
  );
  const button = await render(at(0, 0));
  await act(async () => void fireEvent.press(screen.getByRole('button')));
  await waitFor(() => expect(screen.getByText('Sumando tu energía…')).toBeTruthy());
  await button.rerender(at(0, 1));
  expect(screen.getByText('¡+1 de energía!')).toBeTruthy();
  await button.rerender(at(0, 0));
  expect(screen.getByText('Ver video · +1 de energía')).toBeTruthy();
});

describe('sin video', () => {
  const press = () =>
    act(async () => {
      fireEvent.press(screen.getByRole('button'));
    });
  const CODE = 'googleMobileAds/internal-error';
  const USUAL = 'Ahora no hay videos disponibles. Prueba de nuevo más tarde.';
  const AGAIN = 'El video no cargó. Prueba una vez más.';
  const GIFT = 'Ahora no hay videos, así que esta va por nuestra cuenta: +1 de energía.';
  const fail = (times: number) => {
    mockShow.mockImplementation(async () => {
      Object.assign(mockAd, { lastError: CODE, failedInARow: times });
      return { outcome: 'not_ready' };
    });
  };
  const gifts = () => mockTrack.mock.calls.filter(([e]) => e === 'ad_gift').map(([, p]) => p);
  const answer = (status: string) => ({ data: { status }, error: null });

  it('primera falla: prueba una vez más; segunda: +1 de regalo', async () => {
    mockRpc.mockImplementation(async (fn: string) =>
      fn === 'start_ad_gift'
        ? { data: { status: 'ready', ticket: 't1' }, error: null }
        : answer('granted'),
    );
    fail(1);
    await renderButton();
    await press();
    expect(screen.getByText(AGAIN)).toBeTruthy();
    expect(mockRpc).toHaveBeenCalledTimes(1);
    fail(2);
    await press();
    expect(screen.getByText(GIFT)).toBeTruthy();
    expect(mockRpc).toHaveBeenLastCalledWith(
      'claim_ad_gift',
      expect.objectContaining({ p_ticket: 't1', p_cause: CODE }),
    );
    expect(gifts()).toEqual([
      { result: 'ready', code: CODE },
      { result: 'granted', code: CODE },
    ]);
    expect(mockClaim).not.toHaveBeenCalled();
  });

  it.each(['used', 'full', 'plus', 'ad_free'])('%s: el mensaje de siempre', async (status) => {
    mockRpc.mockResolvedValue(answer(status));
    fail(2);
    await renderButton();
    await press();
    expect(screen.getByText(USUAL)).toBeTruthy();
    expect(gifts()).toEqual([{ result: status, code: CODE }]);
  });

  it('apagado o con la base vieja: como siempre, sin medir nada', async () => {
    fail(2);
    await renderButton();
    for (const res of [answer('off'), { data: null, error: { code: 'PGRST202' } }]) {
      mockRpc.mockResolvedValue(res);
      await press();
      expect(screen.getByText(USUAL)).toBeTruthy();
    }
    expect(gifts()).toEqual([]);
  });

  describe('con mala señal', () => {
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => jest.useRealTimers());
    const pass = (ms: number) => act(async () => void (await jest.advanceTimersByTimeAsync(ms)));
    const slow = (ms: number, value: unknown) =>
      new Promise((resolve) => setTimeout(() => resolve(value), ms));
    const ready = { data: { status: 'ready', ticket: 't1' }, error: null };

    it('a los 3 segundos deja de esperar y no cobra el regalo a espaldas de la persona', async () => {
      mockRpc.mockImplementation(() => slow(20_000, ready));
      fail(2);
      await renderButton();
      await press();
      await pass(2_900);
      expect(screen.getByText('Cargando el video…')).toBeTruthy();
      await pass(200);
      expect(screen.getByText(USUAL)).toBeTruthy();
      await pass(20_000);
      expect(mockRpc).toHaveBeenCalledTimes(1);
      expect(screen.getByText(USUAL)).toBeTruthy();
    });

    it('si el regalo se dio justo ahí, se vuelve a leer la energía cuando contesta', async () => {
      const reread = jest.spyOn(QueryClient.prototype, 'invalidateQueries');
      mockRpc.mockImplementation((fn: string) =>
        fn === 'start_ad_gift' ? Promise.resolve(ready) : slow(8_000, answer('granted')),
      );
      fail(2);
      await renderButton();
      await press();
      await pass(3_100);
      expect(screen.getByText(USUAL)).toBeTruthy();
      expect(reread).not.toHaveBeenCalled();
      await pass(6_000);
      expect(reread).toHaveBeenCalledWith({ queryKey: ['learning', 'energy'] });
      expect(gifts()).toEqual([{ result: 'granted', code: CODE }]);
      reread.mockRestore();
    });
  });

  it('sin red: el mensaje de siempre y ningún regalo prometido', async () => {
    mockRpc.mockResolvedValue({ data: null, error: { message: 'network' } });
    fail(2);
    await renderButton();
    await press();
    expect(screen.getByText(USUAL)).toBeTruthy();
    expect(gifts()).toEqual([{ result: 'error', code: CODE }]);
  });
});

describe('AdEnergyButton (energía por video)', () => {
  it('video completo: canjea el ticket y la energía aparece al instante', async () => {
    mockShow.mockResolvedValue({ outcome: 'watched', clientReward: { type: 'energy', amount: 1 } });
    mockClaim.mockResolvedValue('granted');
    await renderButton();
    await act(async () => {
      fireEvent.press(screen.getByRole('button'));
    });
    expect(mockClaim).toHaveBeenCalledWith('ticket-1');
    expect(screen.getByText('¡+1 de energía!')).toBeTruthy();
  });

  it('video cerrado antes de terminar: no se canjea nada', async () => {
    mockShow.mockResolvedValue({ outcome: 'dismissed' });
    await renderButton();
    await act(async () => {
      fireEvent.press(screen.getByRole('button'));
    });
    expect(mockClaim).not.toHaveBeenCalled();
    expect(screen.queryByText('¡+1 de energía!')).toBeNull();
  });

  it('video muy corto: reintenta el canje una vez', async () => {
    mockShow.mockResolvedValue({ outcome: 'watched', clientReward: { type: 'energy', amount: 1 } });
    mockClaim.mockResolvedValueOnce('too_soon').mockResolvedValueOnce('granted');
    await renderButton();
    await act(async () => {
      fireEvent.press(screen.getByRole('button'));
    });
    await waitFor(() => expect(screen.getByText('¡+1 de energía!')).toBeTruthy());
    expect(mockClaim).toHaveBeenCalledTimes(2);
  });

  it('sin red para el canje: espera el aviso de Google (no muestra éxito falso)', async () => {
    mockShow.mockResolvedValue({ outcome: 'watched', clientReward: { type: 'energy', amount: 1 } });
    mockClaim.mockRejectedValue(new Error('network'));
    await renderButton();
    await act(async () => {
      fireEvent.press(screen.getByRole('button'));
    });
    expect(screen.queryByText('¡+1 de energía!')).toBeNull();
    expect(screen.getByText('Sumando tu energía…')).toBeTruthy();
  });
});
