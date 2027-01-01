import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';

import { FriendActivityFeed } from '../../components/FriendActivityFeed';

const mockPush = jest.fn();
jest.mock('expo-router', () => ({ router: { push: (...a: unknown[]) => mockPush(...a) } }));
const mockRpc = jest.fn();
jest.mock('@/lib/supabase', () => ({
  requireSupabase: () => ({ rpc: (...a: unknown[]) => mockRpc(...a) }),
}));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'me' } } }),
}));
const mockSound = jest.fn();
jest.mock('@/lib/sounds', () => ({ playSound: (...a: unknown[]) => mockSound(...a) }));
const mockTrack = jest.fn();
jest.mock('@/lib/analytics', () => ({ track: (...a: unknown[]) => mockTrack(...a) }));
jest.mock('expo-haptics', () => ({
  impactAsync: jest.fn().mockResolvedValue(undefined),
  ImpactFeedbackStyle: { Light: 'light' },
}));

const NOW = Date.parse('2027-01-01T18:00:00Z');
type Raw = Record<string, unknown>;
const raw = (name: string, hours: number, more: Raw = {}): Raw => ({
  user_id: name,
  username: name,
  avatar_id: 'bolt',
  avatar_path: null,
  frame_id: null,
  kind: 'wins_week',
  value: 5,
  value2: null,
  label: null,
  happened_at: new Date(NOW - hours * 3_600_000).toISOString(),
  ...more,
});
const keyed = (name: string, hours: number, more: Raw = {}): Raw =>
  raw(name, hours, { event_key: `wins_week:${name}`, cheered: false, thanked: false, ...more });
const MISSING = { code: 'PGRST202', message: 'no existe' };

/** Lo que contesta la base; una función se llama con los argumentos. */
let replies: Record<string, unknown>;
const calls = (fn: string) => mockRpc.mock.calls.filter(([name]) => name === fn);

let client: QueryClient;
const ui = (props: { visit?: number; focused?: boolean; seen?: boolean } = {}) => (
  <QueryClientProvider client={client}>
    <FriendActivityFeed
      now={NOW}
      focused={props.focused ?? true}
      visit={props.visit ?? 0}
      seen={props.seen ?? false}
      onLayout={() => {}}
    />
  </QueryClientProvider>
);
const settle = () => act(async () => void (await new Promise((r) => setTimeout(r, 20))));
const cheerButton = (name: string) =>
  screen.getByRole('button', { name: `Felicitar a ${name} por: 5 victorias` });

beforeEach(() => {
  jest.clearAllMocks();
  client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: Infinity } } });
  replies = { get_friend_feed: [keyed('Sofi', 1)], send_friend_cheer: null };
  mockRpc.mockImplementation(async (fn: string, args: unknown) => {
    const reply = replies[fn];
    const got = typeof reply === 'function' ? await reply(args) : reply;
    const failed = Boolean(got && typeof got === 'object' && 'message' in got);
    return failed ? { data: null, error: got } : { data: got, error: null };
  });
});
afterEach(() => client.clear());

describe('la 1.1.0 sale antes que la base', () => {
  it('sin la migración: las filas de siempre, sin botón ni aviso', async () => {
    replies = { get_friend_feed: MISSING, get_friend_activity: [raw('Sofi', 1)] };
    await render(ui());
    expect(await screen.findByText('Sofi')).toBeTruthy();
    expect(screen.getByText('5 victorias')).toBeTruthy();
    expect(screen.queryByText('Felicitar')).toBeNull();
    expect(screen.queryByText(/No se pudo/)).toBeNull();
  });

  it('con el interruptor apagado: lo mismo, con una sola consulta', async () => {
    replies.get_friend_feed = [keyed('Sofi', 1, { event_key: null })];
    await render(ui());
    expect(await screen.findByText('Sofi')).toBeTruthy();
    expect(screen.queryByText('Felicitar')).toBeNull();
    expect(mockRpc).toHaveBeenCalledTimes(1);
  });

  it('prendido: Felicitar manda el logro y queda el sticker', async () => {
    await render(ui());
    await screen.findByText('Sofi');
    await fireEvent.press(cheerButton('Sofi'));
    expect(screen.getByLabelText('Felicitación enviada a Sofi')).toBeTruthy();
    expect(screen.queryByText('Felicitar')).toBeNull();
    await waitFor(() =>
      expect(mockTrack).toHaveBeenCalledWith('friend_cheer_sent', { kind: 'wins_week' }),
    );
    expect(calls('send_friend_cheer')).toEqual([
      ['send_friend_cheer', { p_user_id: 'Sofi', p_event_key: 'wins_week:Sofi' }],
    ]);
    expect(mockPush).not.toHaveBeenCalled();
    // En la visita siguiente sigue felicitado, sin volver a preguntar.
    await screen.rerender(ui({ visit: 1 }));
    expect(screen.getByLabelText('Felicitación enviada a Sofi')).toBeTruthy();
  });
});

it('otro error de red no se disfraza de «sin botón»: queda lo último que había', async () => {
  await render(ui());
  await screen.findByText('Felicitar');
  replies.get_friend_feed = { message: 'Network request failed' };
  await act(async () => void (await client.refetchQueries({ queryKey: ['friends', 'feed'] })));
  expect(screen.getByText('Felicitar')).toBeTruthy();
  expect(calls('get_friend_activity')).toHaveLength(0);
});

it('doble toque: una sola felicitación', async () => {
  await render(ui());
  await screen.findByText('Felicitar');
  const press = cheerButton('Sofi');
  await act(async () => {
    press.props.onClick?.({ stopPropagation() {} });
    press.props.onClick?.({ stopPropagation() {} });
  });
  await settle();
  expect(calls('send_friend_cheer')).toHaveLength(1);
  expect(mockSound).toHaveBeenCalledTimes(1);
});

it('si la base la rechaza, vuelve el botón con el error, y se puede intentar de nuevo', async () => {
  replies.send_friend_cheer = { message: 'Network request failed' };
  await render(ui());
  await screen.findByText('Felicitar');
  await fireEvent.press(cheerButton('Sofi'));
  expect(await screen.findByText('No se pudo enviar. Intenta de nuevo.')).toBeTruthy();
  expect(mockTrack).not.toHaveBeenCalled();
  replies.send_friend_cheer = null;
  await fireEvent.press(cheerButton('Sofi'));
  expect(screen.queryByText('No se pudo enviar. Intenta de nuevo.')).toBeNull();
  expect(screen.getByLabelText('Felicitación enviada a Sofi')).toBeTruthy();
  await settle();
});

it.each(['cheer_gone', 'cheers_off'])(
  '%s: se pide la lista de nuevo, sin mostrar nada',
  async (message) => {
    replies.send_friend_cheer = () => {
      replies.get_friend_feed = [keyed('Sofi', 1, { event_key: null })];
      return { message };
    };
    await render(ui());
    await screen.findByText('Felicitar');
    await fireEvent.press(cheerButton('Sofi'));
    await waitFor(() => expect(calls('get_friend_feed')).toHaveLength(2));
    await settle();
    expect(screen.queryByText(/No se pudo/)).toBeNull();
    expect(screen.queryByText('Felicitar')).toBeNull();
    expect(screen.getByText('Sofi')).toBeTruthy();
  },
);

it('tres a la vista, «Ver todos» abre el resto; el sonido sube hasta el tercero', async () => {
  const names = ['Ana', 'Beto', 'Cami', 'Dani', 'Eli'];
  replies.get_friend_feed = names.map((n, i) => keyed(n, i + 1));
  await render(ui());
  await screen.findByText('Ana');
  expect(screen.getAllByText('Felicitar')).toHaveLength(3);
  await fireEvent.press(screen.getByRole('button', { name: 'Ver todos' }));
  expect(screen.getAllByText('Felicitar')).toHaveLength(5);
  for (const n of names.slice(0, 4)) await fireEvent.press(cheerButton(n));
  expect(mockSound.mock.calls.flat()).toEqual(['star1', 'star2', 'star3', 'star3']);
  await settle();
  await fireEvent.press(screen.getByRole('button', { name: 'Ver menos' }));
  expect(screen.queryByText('Eli')).toBeNull();
});

it('te dio las gracias: el tilde es un corazón', async () => {
  replies.get_friend_feed = [keyed('Sofi', 1, { cheered: true, thanked: true })];
  await render(ui());
  expect(await screen.findByLabelText('Sofi te dio las gracias')).toBeTruthy();
  expect(screen.getByTestId('badge-heart')).toBeTruthy();
});

it.each([
  ['cargando', () => new Promise(() => {})],
  ['con error', () => ({ message: 'Network request failed' })],
  ['sin nada para mostrar', () => [keyed('Sofi', 1, { kind: 'new_friend', event_key: null })]],
])('%s: no aparece nada, tampoco el título', async (_, reply) => {
  replies.get_friend_feed = reply;
  await render(ui());
  await settle();
  expect(screen.toJSON()).toBeNull();
});

it('tocar la fila abre el perfil', async () => {
  await render(ui());
  await fireEvent.press(
    await screen.findByRole('button', { name: /^Sofi 5 victorias, esta semana/ }),
  );
  expect(mockPush).toHaveBeenCalledWith({ pathname: '/player/[id]', params: { id: 'Sofi' } });
  expect(mockTrack).toHaveBeenCalledWith('friend_feed_opened', { kind: 'wins_week' });
});

it('se mide una vez por visita, cuando entra en la pantalla', async () => {
  replies.get_friend_feed = [keyed('Sofi', 1), keyed('Ana', 2, { cheered: true })];
  await render(ui());
  await screen.findByText('Sofi');
  expect(mockTrack).not.toHaveBeenCalled();
  await screen.rerender(ui({ seen: true }));
  await screen.rerender(ui({ seen: true }));
  expect(mockTrack.mock.calls).toEqual([['friend_feed_viewed', { rows: 2, with_button: 1 }]]);
  await screen.rerender(ui({ visit: 1 }));
  await screen.rerender(ui({ visit: 1, seen: true }));
  expect(mockTrack).toHaveBeenCalledTimes(2);
});

it('al volver a la pestaña se pide de nuevo, como mucho cada 5 minutos', async () => {
  await render(ui());
  await screen.findByText('Sofi');
  const back = async () => {
    await screen.rerender(ui({ focused: false }));
    await screen.rerender(ui({ focused: true }));
    await settle();
  };
  await back();
  expect(calls('get_friend_feed')).toHaveLength(1);
  client.setQueryData(['friends', 'feed', 'me'], (d: unknown) => d, {
    updatedAt: Date.now() - 301_000,
  });
  await back();
  expect(calls('get_friend_feed')).toHaveLength(2);
});
