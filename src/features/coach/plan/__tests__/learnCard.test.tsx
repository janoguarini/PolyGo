import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { router } from 'expo-router';
import { Text } from 'react-native';

import { localDateString } from '@/features/learning/api';
import { track } from '@/lib/analytics';
import { deviceStorage } from '@/lib/secureStorage';

import { useCoachDot } from '../learnCard';
import { LearnCoachCard } from '../LearnCoachCard';
import { ageMoments } from '../moments';

const mockHome = {
  enabled: true,
  supported: true,
  counts: { to_train: 3 },
  today: { status: 'ready', day: 1 },
  plan: { week: 1, days: [{ day: 1, done_on: null }] },
};
let mockCurrent: (typeof mockHome & { check_on?: string | null; news?: object | null }) | null =
  mockHome;
jest.mock('../api', () => ({ useCoachOn: () => mockCurrent }));
jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } } }),
}));
jest.mock('expo-router', () => ({
  router: { navigate: jest.fn(), push: jest.fn() },
  useIsFocused: () => true,
}));
jest.mock('@/lib/secureStorage', () => {
  const data = new Map<string, string>();
  return {
    deviceStorage: {
      getItem: async (k: string) => data.get(k) ?? null,
      setItem: async (k: string, v: string) => void data.set(k, v),
      removeItem: async (k: string) => void data.delete(k),
    },
  };
});

const KEY = 'polygo.coach-learn-card.u1';
const LINE = /Hoy con tu Coach/;
const CLOSE = 'Cerrar el aviso de tu Coach';

/** La memoria compartida avisa a las pantallas en el turno siguiente. */
const settle = () => act(() => new Promise<void>((done) => setTimeout(done, 5)));

async function close() {
  await fireEvent.press(screen.getByLabelText(CLOSE));
  await settle();
}

function Dot() {
  return useCoachDot() ? <Text>punto</Text> : null;
}
/** Como al abrir la app: la memoria empieza vacía y se lee del teléfono. */
async function open() {
  const client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity } } });
  const view = await render(
    <QueryClientProvider client={client}>
      <LearnCoachCard lessonsDone={5} />
      <Dot />
    </QueryClientProvider>,
  );
  await settle();
  return view;
}
const events = () => jest.mocked(track).mock.calls;

beforeEach(async () => {
  mockCurrent = mockHome;
  jest.clearAllMocks();
  await deviceStorage.removeItem(KEY);
});

it('lleva a la pestaña Coach sin abrir el ejercicio', async () => {
  await open();
  await fireEvent.press(screen.getByText(LINE));
  expect(router.navigate).toHaveBeenCalledWith('/practice');
  expect(router.push).not.toHaveBeenCalled();
  expect(events()).toEqual([
    ['coach_card_shown', { place: 'learn' }],
    ['coach_card_tapped', { place: 'learn' }],
  ]);
  expect(screen.queryByText('punto')).toBeNull();
});

it('si hoy se comprueba algo de otro día, lo pregunta', async () => {
  const ago = (n: number) => localDateString(new Date(Date.now() - n * 86_400_000));
  for (const [check_on, line] of [
    [ago(1), 'Coach: ¿todavía te sale lo de ayer?'],
    [ago(4), 'Coach: ¿todavía te sale lo del otro día?'],
    [null, 'Hoy con tu Coach, 5 min'],
  ] as const) {
    mockCurrent = { ...mockHome, check_on };
    const view = await open();
    expect(screen.getByText(line)).toBeTruthy();
    await view.unmount();
  }
});

it('la tarjeta y la X son dos botones, ninguno dentro del otro', async () => {
  await open();
  expect(screen.getAllByRole('button')).toHaveLength(2);
  await fireEvent.press(screen.getByRole('button', { name: CLOSE }));
  expect(router.navigate).not.toHaveBeenCalled();
});

it('cerrarla deja el punto, vuelve al otro día y la segunda vez seguida la pausa 7 días', async () => {
  let view = await open();
  await close();
  expect(screen.queryByText(LINE)).toBeNull();
  expect(screen.getByText('punto')).toBeTruthy();
  expect(events().at(-1)).toEqual(['coach_card_closed', { place: 'learn', paused: false }]);
  await view.unmount();

  await ageMoments('u1');
  view = await open();
  expect(screen.queryByText('punto')).toBeNull();
  await close();
  expect(events().at(-1)).toEqual(['coach_card_closed', { place: 'learn', paused: true }]);
  await view.unmount();

  for (let day = 0; day < 7; day++) await ageMoments('u1');
  view = await open();
  expect(screen.queryByText(LINE)).toBeNull();
  await view.unmount();
  await ageMoments('u1');
  await open();
  expect(screen.getByText(LINE)).toBeTruthy();
});

it('con el día hecho o con el Coach apagado no hay tarjeta ni punto', async () => {
  await deviceStorage.setItem(KEY, JSON.stringify({ day: '2020-01-01', paused: false }));
  for (const home of [{ ...mockHome, today: { status: 'done', day: 1 } }, null]) {
    mockCurrent = home;
    const view = await open();
    expect(screen.queryByText(LINE)).toBeNull();
    expect(screen.queryByText('punto')).toBeNull();
    await view.unmount();
  }
  expect(track).not.toHaveBeenCalled();
});

it('con sus errores sin presentar, la primera vez o con 10 nuevos, hay punto', async () => {
  const intro = { ...mockHome.plan, intro: { errors: 24 } };
  for (const home of [
    { ...mockHome, news: { errors: 10, rows: [] } },
    { ...mockHome, plan: intro },
    { ...mockHome, today: { status: 'locked', day: 3 }, news: { errors: 12, rows: [] } },
  ]) {
    mockCurrent = home;
    const view = await open();
    expect(screen.getByText('punto')).toBeTruthy();
    await view.unmount();
  }
  mockCurrent = { ...mockHome, news: null };
  await open();
  expect(screen.queryByText('punto')).toBeNull();
});
