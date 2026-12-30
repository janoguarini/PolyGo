import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { Platform, Share } from 'react-native';

import { __setInterfaceLanguageForTests } from '@/i18n';

import { StoryShareView } from '../story/StoryShareView';

const mockTrack = jest.fn();
const mockClaim = jest.fn();
const mockShared = jest.fn();
const mockOpen = jest.fn();
const mockCapture = jest.fn();
const mockNative = {
  isInstagramAvailable: jest.fn(),
  shareToInstagram: jest.fn(),
  copyText: jest.fn(),
};
let mockModule: typeof mockNative | null = mockNative;
const mockAndroidShare = jest.fn();

jest.mock('../../../../modules/share-story', () => ({
  get ShareStory() {
    return mockModule;
  },
}));
jest.mock('expo-constants', () => ({
  __esModule: true,
  default: { expoConfig: { extra: { metaAppId: '123' } } },
}));
jest.mock('react-native-view-shot', () => ({
  captureRef: (...args: unknown[]) => mockCapture(...args),
}));
jest.mock('expo-sharing', () => ({
  shareAsync: (...args: unknown[]) => mockAndroidShare(...args),
}));
jest.mock('@/lib/analytics', () => ({ track: (...args: unknown[]) => mockTrack(...args) }));
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn() }));
jest.mock('@/features/push/ask', () => ({ recordShared: () => mockShared() }));
jest.mock('@/features/profile/hooks', () => ({
  useMyProfile: () => ({ data: { profile: { username: 'jano' } } }),
}));
jest.mock('@/features/referrals/api', () => ({
  useReferralStatus: () => ({ data: { code: 'ABC123' } }),
}));
jest.mock('@/features/referrals/smartLinks', () => ({
  trackSmartLinkCreated: (...args: unknown[]) => mockTrack('smart_link_created', ...args),
}));
jest.mock('../api', () => ({
  shareRewardOpen: () => mockOpen(),
  useClaimShareReward: () => mockClaim,
}));
jest.mock('../native', () => ({ ...jest.requireActual('../native'), canShareImages: true }));

const achievement = { kind: 'streak', days: 7, language: 'en' } as const;
const onClose = jest.fn();
const menu = jest.spyOn(Share, 'share');
const os = Platform.OS;

async function open() {
  await render(<StoryShareView achievement={achievement} onClose={onClose} />);
  // La foto espera a que carguen las imágenes: el logo, el fuego y Poly.
  for (const image of screen.getAllByTestId('story-image', { includeHiddenElements: true }))
    await fireEvent(image, 'load');
}
const events = () =>
  mockTrack.mock.calls.map(([e, p]) => [e, p?.channel, p?.confirmed ?? p?.reason]);

beforeEach(() => {
  jest.clearAllMocks();
  __setInterfaceLanguageForTests('es');
  mockModule = mockNative;
  mockNative.isInstagramAvailable.mockResolvedValue(true);
  mockNative.shareToInstagram.mockResolvedValue(undefined);
  mockNative.copyText.mockResolvedValue(undefined);
  mockCapture.mockResolvedValue('file:///foto.png');
  mockOpen.mockResolvedValue(true);
  menu.mockResolvedValue({ action: Share.sharedAction, activityType: undefined });
});
afterEach(() => {
  Object.defineProperty(Platform, 'OS', { configurable: true, value: os });
});

describe('StoryShareView', () => {
  it('con Instagram: abre la historia, paga y no pide avisos ese día', async () => {
    await open();
    await fireEvent.press(await screen.findByText('Compartir en Instagram'));
    await waitFor(() => expect(onClose).toHaveBeenCalled());
    expect(mockNative.shareToInstagram).toHaveBeenCalledWith('file:///foto.png', '123');
    expect(menu).not.toHaveBeenCalled();
    expect(mockClaim).toHaveBeenCalledTimes(1);
    expect(mockShared).toHaveBeenCalledTimes(1);
    expect(events()).toEqual([
      ['share_opened', undefined, undefined],
      ['share_tapped', 'instagram', undefined],
      ['share_completed', 'instagram', false],
    ]);
    expect(mockTrack.mock.calls[0]![1]).toMatchObject({ kind: 'streak', value: 7, language: 'en' });
  });

  it('si Instagram falla, abre el menú y no se pierde nada', async () => {
    mockNative.shareToInstagram.mockRejectedValue(new Error('x: not_opened'));
    await open();
    await fireEvent.press(await screen.findByText('Compartir en Instagram'));
    await waitFor(() => expect(onClose).toHaveBeenCalled());
    // Sólo la imagen: ni texto ni enlace.
    expect(menu).toHaveBeenCalledWith({ url: 'file:///foto.png' });
    expect(events()).toContainEqual(['share_failed', 'instagram', 'not_opened']);
    expect(events()).toContainEqual(['share_completed', 'system', true]);
    expect(mockClaim).toHaveBeenCalledTimes(1);
  });

  it('sin Instagram, el botón principal es el menú', async () => {
    mockNative.isInstagramAvailable.mockResolvedValue(false);
    await open();
    await fireEvent.press(await screen.findByText('Compartir'));
    await waitFor(() => expect(onClose).toHaveBeenCalled());
    expect(screen.queryByText('Compartir en Instagram')).toBeNull();
    expect(screen.queryByText('Otras opciones')).toBeNull();
    expect(screen.getByText('Copiar mi link')).toBeTruthy();
  });

  it('sin el módulo (una build anterior): el menú de siempre y nada más', async () => {
    mockModule = null;
    await open();
    expect(await screen.findByText('Compartir')).toBeTruthy();
    expect(screen.queryByText('Compartir en Instagram')).toBeNull();
    expect(screen.queryByText('Copiar mi link')).toBeNull();
  });

  it('en iPhone, cancelar el menú no paga ni cierra', async () => {
    menu.mockResolvedValue({ action: Share.dismissedAction, activityType: undefined });
    await open();
    await fireEvent.press(await screen.findByText('Otras opciones'));
    await waitFor(() => expect(menu).toHaveBeenCalled());
    expect(mockClaim).not.toHaveBeenCalled();
    expect(mockShared).not.toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
  });

  it('en Android, cerrar el menú paga sin darlo por confirmado', async () => {
    Object.defineProperty(Platform, 'OS', { configurable: true, value: 'android' });
    mockAndroidShare.mockResolvedValue(undefined);
    await open();
    await fireEvent.press(await screen.findByText('Otras opciones'));
    await waitFor(() => expect(onClose).toHaveBeenCalled());
    expect(mockClaim).toHaveBeenCalledTimes(1);
    expect(events()).toContainEqual(['share_completed', 'system', false]);
  });

  it('copiar el link lleva el código y no paga', async () => {
    await open();
    await fireEvent.press(screen.getByText('Copiar mi link'));
    expect(await screen.findByText('¡Link copiado!')).toBeTruthy();
    expect(mockNative.copyText.mock.calls[0]![0]).toMatch(/\/logro.*ABC123/);
    expect(mockTrack).toHaveBeenCalledWith('smart_link_created', 'achievement', true);
    expect(mockClaim).not.toHaveBeenCalled();
  });

  it('sólo promete los Polys si la base todavía los paga', async () => {
    await open();
    expect(await screen.findByText(/gana 20 Polys/)).toBeTruthy();
    await screen.unmount();
    mockOpen.mockResolvedValue(false);
    await open();
    await screen.findByText('Compartir en Instagram');
    expect(screen.queryByText(/gana 20 Polys/)).toBeNull();
  });
});
