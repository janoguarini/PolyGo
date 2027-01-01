import { fireEvent, render, screen } from '@testing-library/react-native';

import { INTERFACE_LANGUAGES, __setInterfaceLanguageForTests } from '@/i18n';

import { testNotices } from '../notices';
import { ReleaseDevPanel } from '../ReleaseDevPanel';

const mockSend = jest.fn();
const mockSimulate = jest.fn();
const mockStory = jest.fn();
let mockAllowed = true;
jest.mock('@/features/experiments/force', () => ({ forceAllowed: () => mockAllowed }));
jest.mock('expo-router', () => ({
  router: { navigate: jest.fn() },
  useIsFocused: () => true,
  useFocusEffect: () => {},
}));
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: jest.requireActual('react-native').View,
  useSafeAreaInsets: () => ({ top: 20, bottom: 0, left: 0, right: 0 }),
}));
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn() }));
const mockTrack = jest.fn();
jest.mock('@/lib/analytics', () => ({ track: (...a: unknown[]) => mockTrack(...a) }));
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
    expect(all).toHaveLength(34);
    for (const n of all) {
      expect(n.title && n.body).toBeTruthy();
      expect(n.title + n.body).not.toMatch(/[{}]|undefined/);
    }
  });

  it('la pantalla de Polys de prueba compra de mentira y no mide', async () => {
    await render(<ReleaseDevPanel />);
    await fireEvent.press(screen.getByText('Falta para el Pirata'));
    expect(screen.getByText(/compra simulada, no cobra/)).toBeTruthy();
    const buy = await screen.findByRole('button', { name: /USD 4\.99/ });
    await fireEvent.press(buy);
    await fireEvent.press(
      await screen.findByRole('button', { name: 'Estrenar Pirata' }, { timeout: 3000 }),
    );
    expect(await screen.findByText('Pirata ya es tuyo', {}, { timeout: 3000 })).toBeTruthy();
    expect(mockTrack).not.toHaveBeenCalled();
  });

  it('invitar amigos de prueba: el cofre se abre, no mide; la tira se puede cerrar', async () => {
    await render(<ReleaseDevPanel />);
    await fireEvent.press(screen.getByText('La tira de después de ganar'));
    expect(screen.getByText('¡Ganaste! ¿Tus amigos te ganan?')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Cerrar' }));
    expect(screen.queryByText('¡Ganaste! ¿Tus amigos te ganan?')).toBeNull();
    await fireEvent.press(screen.getByText('Premio de 3 por abrir'));
    await fireEvent.press(screen.getAllByRole('button', { name: 'Abrir mi premio' })[0]!);
    await fireEvent.press(screen.getByRole('button', { name: 'Toca el cofre' }));
    await fireEvent.press(
      await screen.findByRole('button', { name: '¡Genial!' }, { timeout: 3000 }),
    );
    expect(mockTrack).not.toHaveBeenCalled();
  });

  it('actividad de amigos de prueba: se felicita de mentira, no llama al servidor ni mide', async () => {
    await render(<ReleaseDevPanel />);
    await fireEvent.press(screen.getByText('Cinco amigos'));
    expect(screen.getAllByText('Felicitar')).toHaveLength(3);
    await fireEvent.press(screen.getByRole('button', { name: /^Felicitar a Mati/ }));
    expect(screen.getByLabelText('Felicitación enviada a Mati')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Cerrar' }));
    await fireEvent.press(screen.getByText('Sin Felicitar (base sin el cambio)'));
    expect(screen.getByText('Sofi')).toBeTruthy();
    expect(screen.queryByText('Felicitar')).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: 'Cerrar' }));
    await fireEvent.press(screen.getByText('Ya felicitados y uno que agradeció'));
    expect(screen.getByLabelText('Mati te dio las gracias')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Cerrar' }));
    await fireEvent.press(screen.getByText('Te felicitaron tres'));
    await fireEvent.press(screen.getByRole('button', { name: 'Dar las gracias a Nico y 2 más' }));
    expect(screen.getByLabelText('Diste las gracias')).toBeTruthy();
    expect(mockTrack).not.toHaveBeenCalled();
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
