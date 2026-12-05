import { Platform } from 'react-native';

import { redirectSystemPath } from '@/app/+native-intent';

import { readPendingReferral, savePendingInviteCode } from '../api';
import { captureInstallReferrerOnce, processPendingReferral } from '../smartLinks';

const mockStore = new Map<string, string>();
jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(async (k: string) => mockStore.get(k) ?? null),
  setItemAsync: jest.fn(async (k: string, v: string) => void mockStore.set(k, v)),
  deleteItemAsync: jest.fn(async (k: string) => void mockStore.delete(k)),
}));
const mockReferrer = jest.fn<Promise<string>, []>();
jest.mock('expo-application', () => ({ getInstallReferrerAsync: () => mockReferrer() }));
const mockTrack = jest.fn();
jest.mock('@/lib/analytics', () => ({ track: (...args: unknown[]) => mockTrack(...args) }));
const mockRpc = jest.fn();
jest.mock('@/lib/pendingRpc', () => ({
  callPendingRpc: (...args: unknown[]) => mockRpc(...args),
  isMissingRpc: () => false,
}));
jest.mock('@/features/auth/AuthProvider', () => ({ useAuth: () => ({ session: null }) }));

const KEY = 'polygo.pendingInviteCode';

beforeEach(() => {
  mockStore.clear();
  mockTrack.mockReset();
  mockRpc.mockReset();
  mockReferrer.mockReset();
});

describe('enlaces que abren la app (+native-intent)', () => {
  it('logro: guarda el código de quien compartió y va a /enlace', async () => {
    await expect(
      redirectSystemPath({
        path: 'https://polygoidiomas.com/logro/?a=rank-gold&ref=PG-ABC123',
        initial: true,
      }),
    ).resolves.toBe('/enlace?kind=achievement&ref=PG-ABC123');
    expect(await readPendingReferral()).toMatchObject({
      code: 'PG-ABC123',
      kind: 'achievement',
      source: 'link',
    });
    expect(mockTrack).toHaveBeenCalledWith('referral_code_captured', {
      kind: 'achievement',
      source: 'link',
    });
  });

  it('desafío o sala: directo a la partida, con el código guardado', async () => {
    await expect(
      redirectSystemPath({
        path: 'https://polygoidiomas.com/jugar/?c=hq4rzt&ref=PG-ABC123',
        initial: false,
      }),
    ).resolves.toBe('/jugar?c=HQ4RZT');
    expect((await readPendingReferral())?.code).toBe('PG-ABC123');
  });

  it('sin código de invitación no guarda nada', async () => {
    await expect(
      redirectSystemPath({ path: 'https://polygoidiomas.com/victoria/', initial: true }),
    ).resolves.toBe('/enlace?kind=victory');
    expect(await readPendingReferral()).toBeNull();
  });

  it('cualquier otra ruta sigue igual', async () => {
    for (const path of ['/battle?code=ABC123', 'polygo://invite/PG-ABC123', 'exp+polygo://x']) {
      await expect(redirectSystemPath({ path, initial: false })).resolves.toBe(path);
    }
  });
});

describe('canje del código guardado', () => {
  it('válido: lo canjea una vez y lo borra', async () => {
    await savePendingInviteCode('PG-ABC123', { kind: 'victory', source: 'link' });
    mockRpc.mockResolvedValue({ referrer_username: 'juan', status: 'pending' });
    await Promise.all([processPendingReferral(), processPendingReferral()]);
    expect(mockRpc).toHaveBeenCalledTimes(1);
    expect(mockRpc).toHaveBeenCalledWith('claim_referral', { p_code: 'PG-ABC123' });
    expect(mockStore.has(KEY)).toBe(false);
    expect(mockTrack).toHaveBeenCalledWith('referral_validated', {
      kind: 'victory',
      source: 'link',
      status: 'pending',
    });
  });

  it('rechazo del servidor (cuenta vieja, autorreferido, ya atribuida): se descarta', async () => {
    await savePendingInviteCode('PG-ABC123', { kind: 'invite', source: 'link' });
    mockRpc.mockRejectedValue({ code: '22023', message: 'already_attributed' });
    await processPendingReferral();
    expect(mockStore.has(KEY)).toBe(false);
    expect(mockTrack).toHaveBeenCalledWith('referral_rejected', {
      kind: 'invite',
      source: 'link',
      reason: 'already_attributed',
    });
  });

  it('sin red: queda para el próximo intento', async () => {
    await savePendingInviteCode('PG-ABC123', { kind: 'invite', source: 'link' });
    mockRpc.mockRejectedValue(new TypeError('Network request failed'));
    await processPendingReferral();
    expect((await readPendingReferral())?.code).toBe('PG-ABC123');
  });

  it('lee el formato viejo (sólo el código)', async () => {
    mockStore.set(KEY, 'PG-OLD123');
    expect(await readPendingReferral()).toMatchObject({ code: 'PG-OLD123', kind: 'legacy' });
  });
});

describe('Install Referrer (Android)', () => {
  const original = Platform.OS;
  beforeAll(() => {
    Object.defineProperty(Platform, 'OS', { value: 'android', configurable: true });
  });
  afterAll(() => {
    Object.defineProperty(Platform, 'OS', { value: original, configurable: true });
  });

  it('recupera el código una sola vez por instalación', async () => {
    mockReferrer.mockResolvedValue(
      'utm_source=polygo_share&utm_medium=smart_link&utm_campaign=achievement&ref=PG-ABC123&k=achievement',
    );
    await captureInstallReferrerOnce();
    await captureInstallReferrerOnce();
    expect(mockReferrer).toHaveBeenCalledTimes(1);
    expect(await readPendingReferral()).toMatchObject({
      code: 'PG-ABC123',
      kind: 'achievement',
      source: 'install_referrer',
    });
  });

  it('no pisa un código de un enlace abierto después', async () => {
    await savePendingInviteCode('PG-NEW123', { kind: 'invite', source: 'link' });
    mockReferrer.mockResolvedValue('utm_source=polygo_share&ref=PG-ABC123&k=invite');
    await captureInstallReferrerOnce();
    expect((await readPendingReferral())?.code).toBe('PG-NEW123');
  });

  it('instalación orgánica: nada', async () => {
    mockReferrer.mockResolvedValue('utm_source=google-play&utm_medium=organic');
    await captureInstallReferrerOnce();
    expect(await readPendingReferral()).toBeNull();
  });
});
