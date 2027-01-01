import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';

import ChallengeFriendScreen from '../challenge-friend';

const mockPush = jest.fn();
const mockReplace = jest.fn();
let mockParams: Record<string, string> = {};
jest.mock('expo-router', () => ({
  router: {
    push: (...args: unknown[]) => mockPush(...args),
    replace: (...args: unknown[]) => mockReplace(...args),
    back: jest.fn(),
    canGoBack: () => true,
  },
  useLocalSearchParams: () => mockParams,
}));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return {
    SafeAreaView: View,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  };
});
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn() }));

const friend = (over: Record<string, unknown>) => ({
  userId: 'u1',
  username: 'ana',
  avatarId: 'fox_classic',
  avatarPath: null,
  frameId: null,
  state: 'friends',
  rating: null,
  placed: false,
  streak: 0,
  since: '2026-11-01',
  online: false,
  lastSeenAt: null,
  invitedByMe: false,
  inviteCode: null,
  ...over,
});
let mockFriends: ReturnType<typeof friend>[] = [];
let mockTarget = 'en';
jest.mock('@/features/profile/hooks', () => ({
  useMyProfile: () => ({ data: { profile: { target_language: mockTarget } } }),
}));
jest.mock('@/features/friends/api', () => ({
  useFriends: () => ({ data: mockFriends, isPending: false }),
}));
let mockPlus: boolean | undefined = true;
jest.mock('@/features/plus/api', () => ({ usePlus: () => mockPlus }));
let mockCodeKind: 'party' | 'challenge' | null = 'challenge';
jest.mock('@/features/battle/partyApi', () => ({
  partyApi: { lookup: () => Promise.resolve(mockCodeKind) },
}));

beforeEach(() => {
  mockPush.mockClear();
  mockReplace.mockClear();
  mockParams = {};
  mockFriends = [];
  mockTarget = 'en';
  mockPlus = true;
  mockCodeKind = 'challenge';
});

describe('Desafiar (centro de desafíos)', () => {
  it('«Tengo un código»: al completar las 6 casillas entra solo a la partida', async () => {
    await render(<ChallengeFriendScreen />);
    expect(screen.queryByLabelText('Código de desafío de 6 caracteres')).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: /^Tengo un código/ }));
    const input = screen.getByLabelText('Código de desafío de 6 caracteres');
    await fireEvent.changeText(input, 'hq4');
    expect(mockReplace).not.toHaveBeenCalled();
    await fireEvent.changeText(input, 'hq4rzt');
    await waitFor(() =>
      expect(mockReplace).toHaveBeenCalledWith({ pathname: '/battle', params: { code: 'HQ4RZT' } }),
    );
  });

  it('«Tengo un código» que nadie creó: no sale de la caja y dice que no es válido', async () => {
    mockCodeKind = null;
    await render(<ChallengeFriendScreen />);
    await fireEvent.press(screen.getByRole('button', { name: /^Tengo un código/ }));
    await fireEvent.changeText(
      screen.getByLabelText('Código de desafío de 6 caracteres'),
      'ZZZ999',
    );
    expect(await screen.findByText('Ese código no es válido')).toBeTruthy();
    expect(mockReplace).not.toHaveBeenCalled();
    // Las casillas vuelven vacías para escribir otro; al tipear, el aviso se va.
    await fireEvent.changeText(screen.getByLabelText('Código de desafío de 6 caracteres'), 'a');
    expect(screen.queryByText('Ese código no es válido')).toBeNull();
  });

  it('«Tengo un código» de una sala: entra a la sala', async () => {
    mockCodeKind = 'party';
    await render(<ChallengeFriendScreen />);
    await fireEvent.press(screen.getByRole('button', { name: /^Tengo un código/ }));
    await fireEvent.changeText(
      screen.getByLabelText('Código de desafío de 6 caracteres'),
      'FST234',
    );
    await waitFor(() =>
      expect(mockReplace).toHaveBeenCalledWith({ pathname: '/party', params: { code: 'FST234' } }),
    );
  });

  it('«Crear sala» con Plus abre la sala como anfitrión en el idioma que estudia', async () => {
    await render(<ChallengeFriendScreen />);
    await fireEvent.press(screen.getByRole('button', { name: /^Crear sala/ }));
    expect(mockReplace).toHaveBeenCalledWith({
      pathname: '/party',
      params: { host: '1', language: 'en' },
    });
  });

  it('«Crear sala» sin Plus lleva a PolyGo Plus', async () => {
    mockPlus = false;
    await render(<ChallengeFriendScreen />);
    await fireEvent.press(screen.getByRole('button', { name: /^Crear sala/ }));
    expect(mockPush).toHaveBeenCalledWith({
      pathname: '/plus',
      params: { source: 'challenge_friend' },
    });
    expect(mockReplace).not.toHaveBeenCalled();
  });

  it('«Tengo un código» abre una caja encima; «Cancelar» la cierra', async () => {
    await render(<ChallengeFriendScreen />);
    expect(screen.queryByLabelText('Código de desafío de 6 caracteres')).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: /^Tengo un código/ }));
    expect(screen.getByText('Código de tu amigo')).toBeTruthy();
    expect(screen.getByLabelText('Código de desafío de 6 caracteres')).toBeTruthy();
    await fireEvent.press(screen.getAllByRole('button', { name: 'Cancelar' }).at(-1)!);
    expect(screen.queryByLabelText('Código de desafío de 6 caracteres')).toBeNull();
  });

  it('pegar el mensaje entero que mandó el amigo también sirve', async () => {
    await render(<ChallengeFriendScreen />);
    await fireEvent.press(screen.getByRole('button', { name: /^Tengo un código/ }));
    await fireEvent.changeText(
      screen.getByLabelText('Código de desafío de 6 caracteres'),
      '¡Te desafío en PolyGo! Entra con el código XK7P2M (Amigos → ¡Desafiar! → Tengo un código)',
    );
    await waitFor(() =>
      expect(mockReplace).toHaveBeenCalledWith({ pathname: '/battle', params: { code: 'XK7P2M' } }),
    );
  });

  it('«Crear código» abre la partida como anfitrión', async () => {
    await render(<ChallengeFriendScreen />);
    await fireEvent.press(screen.getByRole('button', { name: /^Crear código/ }));
    expect(mockReplace).toHaveBeenCalledWith({
      pathname: '/battle',
      params: { challenge: 'host', game: 'word_rush', language: 'en' },
    });
  });

  it('el centro no muestra idioma ni dificultad: se eligen al crear el código o en la sala', async () => {
    await render(<ChallengeFriendScreen />);
    expect(screen.queryByRole('radio', { name: 'Francés' })).toBeNull();
    expect(screen.queryByRole('radio', { name: 'Automática' })).toBeNull();
  });

  it('sin amigos: invita a agregarlos', async () => {
    await render(<ChallengeFriendScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Agregar amigos' }));
    expect(mockPush).toHaveBeenCalledWith({
      pathname: '/invite-friends',
      params: { from: 'challenge' },
    });
  });

  it('con amigos: quien te desafió primero, y «Desafiar» abre la elección de idioma', async () => {
    mockFriends = [
      friend({ userId: 'u1', username: 'zoe', online: true }),
      friend({ userId: 'u2', username: 'bruno', inviteCode: 'ABC234' }),
    ];
    await render(<ChallengeFriendScreen />);
    const names = screen.getAllByText(/^(zoe|bruno)$/).map((n) => n.props.children);
    expect(names).toEqual(['bruno', 'zoe']);
    await fireEvent.press(screen.getAllByRole('button', { name: /zoe/ }).at(-1)!);
    expect(mockPush).toHaveBeenCalledWith({
      pathname: '/challenge-friend',
      params: { friend: 'u1', friendName: 'zoe' },
    });
  });

  it('con un amigo elegido: el desafío dirigido con «Enviar desafío»', async () => {
    mockParams = { friend: 'u1', friendName: 'ana' };
    mockFriends = [friend({})];
    await render(<ChallengeFriendScreen />);
    // Arranca en el idioma que estudia (marcado como tal).
    expect(
      screen.getByRole('radio', { name: 'Inglés, Lo estudias' }).props.accessibilityState,
    ).toEqual({ selected: true });
    await fireEvent.press(screen.getByRole('button', { name: 'Enviar desafío' }));
    expect(mockReplace).toHaveBeenCalledWith({
      pathname: '/battle',
      params: {
        challenge: 'host',
        friend: 'u1',
        friendName: 'ana',
        game: 'word_rush',
        language: 'en',
        difficulty: 'auto',
      },
    });
  });

  it('con un amigo elegido: puede desafiarlo en un idioma que ninguno estudia', async () => {
    mockParams = { friend: 'u1', friendName: 'ana' };
    mockFriends = [friend({})];
    await render(<ChallengeFriendScreen />);
    expect(
      screen.getAllByRole('radio', { name: /^(Inglés|Italiano|Portugués|Chino|Francés|Español)/ }),
    ).toHaveLength(6);
    await fireEvent.press(screen.getByRole('radio', { name: 'Italiano' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Enviar desafío' }));
    expect(mockReplace).toHaveBeenCalledWith({
      pathname: '/battle',
      params: {
        challenge: 'host',
        friend: 'u1',
        friendName: 'ana',
        game: 'word_rush',
        language: 'it',
        difficulty: 'auto',
      },
    });
  });
});

it('con amigos, «Agregar amigos» está al lado de «Tus amigos» y abre el buscador', async () => {
  mockParams = {};
  mockFriends = [friend({})];
  await render(<ChallengeFriendScreen />);
  await fireEvent.press(screen.getByText('Agregar amigos'));
  expect(mockPush).toHaveBeenCalledWith('/add-friends');
});
