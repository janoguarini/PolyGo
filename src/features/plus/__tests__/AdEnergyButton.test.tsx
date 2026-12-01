import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';

import type { EnergyView } from '@shared/energy';

import { AdEnergyButton } from '../components/AdEnergyButton';

const mockShow = jest.fn();
jest.mock('@/features/ads', () => ({
  adsEnabled: true,
  adsCanServe: () => true,
  useAdsState: () => true,
  rewardedEnergyAd: {
    preload: jest.fn(),
    show: (...a: unknown[]) => mockShow(...a),
    lastError: null,
  },
}));
const mockStart = jest.fn();
const mockClaim = jest.fn();
jest.mock('../adEnergy', () => ({
  CLAIM_RETRY_MS: 0,
  startAdWatch: () => mockStart(),
  claimAdEnergy: (t: string) => mockClaim(t),
}));
jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));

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
