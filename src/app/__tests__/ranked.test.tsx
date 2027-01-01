import { fireEvent, render, screen } from '@testing-library/react-native';

import RankedScreen from '../(tabs)/ranked';

// Disponibilidad de Ranked según la configuración de la build: cada test elige el estado.
let mockDisabled = false;
let mockOpen = true;
jest.mock('@/features/battle/availability', () => ({
  RANKED_UNAVAILABLE_TITLE: 'Ranked no está disponible en esta versión',
  get rankedDisabled() {
    return mockDisabled;
  },
  rankedOpen: () => mockOpen,
}));

const mockPush = jest.fn();
jest.mock('expo-router', () => ({
  router: { push: (...args: unknown[]) => mockPush(...args) },
  useNavigation: () => ({ addListener: () => () => {} }),
  useFocusEffect: jest.fn(),
}));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return {
    SafeAreaView: View,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  };
});
jest.mock('@/features/profile/hooks', () => ({
  useMyProfile: () => ({
    isPending: false,
    isError: false,
    isRefetching: false,
    data: { profile: { target_language: 'en' }, rating: { rating: 100, wins: 0, games_played: 0 } },
    refetch: jest.fn(),
  }),
  useActiveSeason: () => ({ data: null }),
}));
jest.mock('@/features/ranked/api', () => ({
  useMyLeaderboardPosition: () => ({ data: null, refetch: jest.fn() }),
}));
// Errores de Ranked sin entrenar (aviso que lleva al entrenamiento): cada test elige cuántos.
let mockPending = 0;
const mockPendingLanguage = jest.fn();
jest.mock('@/features/coach/plan/api', () => ({
  useCoachHome: () => ({ data: { enabled: false }, isLoading: false }),
}));
jest.mock('@/features/coach/plan/events', () => ({ trackCoach: jest.fn(), useSeen: jest.fn() }));
jest.mock('@/features/coach/rankedMistakes', () => ({
  useRankedMistakesPending: (language: string) => {
    mockPendingLanguage(language);
    return { data: mockPending };
  },
}));
jest.mock('@/features/polys/PolysChip', () => ({ PolysChip: () => null }));
jest.mock('@/lib/useTabPressScroll', () => ({ useTabPressScroll: () => {} }));

const mockAfterWin = { visible: false, hide: jest.fn(), close: jest.fn() };
jest.mock('@/features/referrals/afterWin', () => ({ useAfterWin: () => mockAfterWin }));
const mockTrack = jest.fn();
jest.mock('@/lib/analytics', () => ({ track: (...a: unknown[]) => mockTrack(...a) }));

beforeEach(() => {
  mockPush.mockClear();
  mockTrack.mockClear();
  mockAfterWin.visible = false;
  mockAfterWin.hide.mockClear();
  mockAfterWin.close.mockClear();
  mockDisabled = false;
  mockPending = 0;
});

describe('pestaña Ranked', () => {
  it('disponible: ofrece buscar partida y practicar, y no muestra el aviso', async () => {
    mockDisabled = false;
    await render(<RankedScreen />);

    expect(screen.queryByText('Ranked no está disponible en esta versión')).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: 'Buscar partida' }));
    expect(mockPush).toHaveBeenLastCalledWith({ pathname: '/battle', params: { mode: 'ranked' } });
    await fireEvent.press(screen.getByRole('button', { name: 'Practicar sin ELO' }));
    expect(mockPush).toHaveBeenLastCalledWith({
      pathname: '/battle',
      params: { mode: 'practice' },
    });
  });

  it('idioma que la base todavía no abrió: «llega pronto», sin botón de jugar', async () => {
    mockDisabled = false;
    mockOpen = false;
    await render(<RankedScreen />);
    mockOpen = true;

    expect(screen.getByText(/llega pronto/)).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Buscar partida' })).toBeNull();
  });

  it('un único modo, Word Rush, sin textos explicativos (sin selector ni Arcade)', async () => {
    mockDisabled = false;
    await render(<RankedScreen />);

    expect(screen.getAllByText('Word Rush').length).toBeGreaterThan(0);
    // Ni el resumen de 60 s ni la lista de formatos: sólo el modo y los botones.
    expect(screen.queryByText(/cuatro formatos/)).toBeNull();
    expect(screen.queryByLabelText(/^Formatos de la partida/)).toBeNull();
    expect(screen.queryByText(/Swipe Battle|Connect Battle|Sentence Rush|Audio Blitz/)).toBeNull();
    expect(screen.getByRole('button', { name: 'Buscar partida' })).toBeTruthy();
    // Ni texto visible ni etiqueta de accesibilidad nombran a Arcade como modo.
    expect(screen.queryByText(/arcade/i)).toBeNull();
    expect(screen.queryByLabelText(/arcade/i)).toBeNull();
    expect(screen.queryByHintText(/arcade/i)).toBeNull();
  });

  it('deshabilitado: muestra el aviso y no ofrece Ranked ni Práctica', async () => {
    mockDisabled = true;
    await render(<RankedScreen />);

    expect(screen.getByText('Ranked no está disponible en esta versión')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Buscar partida' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Practicar sin ELO' })).toBeNull();
    expect(mockPush).not.toHaveBeenCalled();
  });

  it.each([false, true])(
    'los desafíos con amigos siguen disponibles (Ranked deshabilitado: %s)',
    async (disabled) => {
      mockDisabled = disabled;
      await render(<RankedScreen />);

      await fireEvent.press(screen.getByRole('button', { name: 'Desafiar a un amigo' }));
      expect(mockPush).toHaveBeenLastCalledWith('/challenge-friend');
      expect(screen.getByRole('button', { name: 'Tengo un código' })).toBeTruthy();
    },
  );

  it('con errores de Ranked sin entrenar: aviso que lleva al Coach', async () => {
    mockDisabled = false;
    mockPending = 9;
    await render(<RankedScreen />);

    expect(mockPendingLanguage).toHaveBeenCalledWith('en');
    expect(screen.getByText('9 errores de Ranked sin entrenar')).toBeTruthy();
    await fireEvent.press(
      screen.getByRole('button', {
        name: '9 errores de Ranked sin entrenar. Abre el Coach',
      }),
    );
    expect(mockPush).toHaveBeenLastCalledWith('/coach');
  });

  describe('la tira de después de ganar', () => {
    /** «Buscar partida» termina 160 más abajo de donde empieza la tarjeta; el teléfono de jest mide 1334. */
    const place = async (top: number) => {
      const layout = (y: number, height: number) => ({ nativeEvent: { layout: { y, height } } });
      await fireEvent(screen.getByTestId('match-mode'), 'layout', layout(top, 300));
      await fireEvent(screen.getByTestId('find-match'), 'layout', layout(104, 56));
    };
    /** En el orden de la pantalla. */
    const order = () =>
      screen.getAllByTestId(/^(after-win|find-match)$/).map((e) => e.props.testID as string);

    it('arriba de la tarjeta si «Buscar partida» sigue a la vista; si no, debajo del botón', async () => {
      mockAfterWin.visible = true;
      const view = await render(<RankedScreen />);
      await place(400);
      expect(order()).toEqual(['after-win', 'find-match']);
      await view.unmount();
      await render(<RankedScreen />);
      await place(1080);
      expect(order()).toEqual(['find-match', 'after-win']);
    });

    it('abre Invitar amigos, se cierra con la X y se va al buscar partida', async () => {
      mockAfterWin.visible = true;
      await render(<RankedScreen />);
      await fireEvent.press(
        screen.getByRole('button', { name: '¡Ganaste! ¿Tus amigos te ganan?' }),
      );
      expect(mockPush).toHaveBeenLastCalledWith({
        pathname: '/invite-friends',
        params: { from: 'after_win' },
      });
      expect(mockTrack).toHaveBeenLastCalledWith('invite_after_win', { action: 'tapped' });
      await fireEvent.press(screen.getByRole('button', { name: 'Cerrar' }));
      expect(mockAfterWin.close).toHaveBeenCalledTimes(1);
      expect(mockTrack).toHaveBeenLastCalledWith('invite_after_win', { action: 'closed' });
      mockAfterWin.hide.mockClear();
      await fireEvent.press(screen.getByRole('button', { name: 'Buscar partida' }));
      expect(mockAfterWin.hide).toHaveBeenCalledTimes(1);
    });
  });

  it('sin errores pendientes no hay aviso', async () => {
    mockDisabled = false;
    await render(<RankedScreen />);
    expect(screen.queryByText(/sin entrenar/)).toBeNull();
  });
});
