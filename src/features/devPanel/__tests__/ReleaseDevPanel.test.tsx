import { fireEvent, render, screen } from '@testing-library/react-native';

import { INTERFACE_LANGUAGES, __setInterfaceLanguageForTests } from '@/i18n';

import { testNotices } from '../notices';
import { ReleaseDevPanel } from '../ReleaseDevPanel';

const mockSend = jest.fn();
const mockSimulate = jest.fn();
const mockStory = jest.fn();
let mockAllowed = true;
jest.mock('@/features/experiments/force', () => ({ forceAllowed: () => mockAllowed }));
jest.mock('expo-router', () => ({ router: { navigate: jest.fn() } }));
jest.mock('@/features/ads', () => ({ rewardedEnergyAd: { discard: jest.fn() } }));
jest.mock('@/features/ads/simulateFailure', () => ({
  setSimulatedAdFailure: (f: unknown) => mockSimulate(f),
}));
jest.mock('@/features/profile/hooks', () => ({
  useMyProfile: () => ({ data: { profile: { target_language: 'fr' } } }),
}));
jest.mock('@/features/reminders/notifications', () => ({
  sendTestNotice: (...a: unknown[]) => mockSend(...a),
}));
jest.mock('@/features/reminders/PushOfferPrompt', () => ({ PushOfferView: () => null }));
jest.mock('@/features/push/components/SignupPushScreen', () => ({ SignupPushScreen: () => null }));
jest.mock('@/features/push/components/PushAskSheet', () => ({
  RankUpView: () => null,
  StreakLostView: () => null,
}));
jest.mock('@/features/share/story/StoryShareView', () => ({
  StoryShareView: (p: { achievement: unknown; preview: boolean }) => {
    mockStory(p.achievement, p.preview);
    return null;
  },
}));

beforeEach(() => {
  jest.clearAllMocks();
  mockAllowed = true;
  __setInterfaceLanguageForTests('es');
});

describe('panel de pruebas de avisos, energía e historias', () => {
  it.each(INTERFACE_LANGUAGES)('los avisos de ejemplo salen completos (%s)', (ui) => {
    const all = testNotices(ui);
    expect(all).toHaveLength(31);
    for (const n of all) {
      expect(n.title && n.body).toBeTruthy();
      expect(n.title + n.body).not.toMatch(/[{}]|undefined/);
    }
  });

  it('manda el aviso a los 10 segundos, simula el anuncio y abre la historia sin pagarla', async () => {
    mockSend.mockResolvedValue('granted');
    await render(<ReleaseDevPanel />);
    await fireEvent.press(screen.getByText('Racha · a'));
    expect(mockSend).toHaveBeenCalledWith(expect.objectContaining({ type: 'streak' }), 10);
    expect(await screen.findByText(/llega en 10 segundos/)).toBeTruthy();
    await fireEvent.press(screen.getByText('El video falla (error de Google)'));
    expect(mockSimulate).toHaveBeenCalledWith('error');
    await fireEvent.press(screen.getByText('Racha de 1095'));
    expect(mockStory).toHaveBeenCalledWith({ kind: 'streak', days: 1095, language: 'fr' }, true);
  });

  it('en la app de la tienda no existe', async () => {
    mockAllowed = false;
    await render(<ReleaseDevPanel />);
    expect(screen.queryByText('Historias')).toBeNull();
  });
});
