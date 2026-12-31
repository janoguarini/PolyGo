import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { Text } from '@/design-system';
import { coachPlanStrings } from '@/i18n/screens/coachPlan';
import { coachWeekStrings } from '@/i18n/screens/coachWeek';

import { chestLine, pathLine } from '../ChestPrize';
import type { SaveState } from '../DayFinal';
import { sampleChest, sampleReview, simulatedHome, type Simulation } from '../simulate';
import { TodayCard } from '../TodayCard';
import { WeekEnd } from '../WeekEnd';
import { WeekFinal } from '../WeekFinal';
import { WeekPath } from '../WeekPath';

const mockOpen = jest.fn();
const mockReview = jest.fn();
const mockWear = jest.fn();
const mockTrack = jest.fn();
const mockPush = jest.fn();
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: jest.requireActual('react-native').View,
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));
jest.mock('expo-router', () => ({ router: { push: (h: unknown) => mockPush(h) } }));
// El simulador de reanimated no trae Keyframe (softPop).
jest.mock('@/design-system/motion', () => ({
  ...jest.requireActual('@/design-system/motion'),
  softPop: () => undefined,
}));
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn() }));
jest.mock('../events', () => ({
  trackCoach: (...a: unknown[]) => mockTrack(...a),
  useSeen: jest.fn(),
}));
jest.mock('../api', () => {
  const openCoachChest = (plan: string) => mockOpen(plan);
  return {
    openCoachChest,
    fetchWeekReview: (plan: string) => mockReview(plan),
    wearPrize: (...a: unknown[]) => mockWear(...a),
  };
});
const mockNext = jest.fn();
jest.mock('../nextStep', () => ({
  useNextStep: () => ({ label: 'Sigue con tu próxima lección', open: mockNext, finished: false }),
}));
jest.mock('../train', () => ({ trainDoor: () => null, extraHref: () => 'extra' }));
jest.mock('@/features/profile/hooks', () => ({
  useMyProfile: () => ({
    data: { profile: { id: 'yo', avatar_id: 'skin-classic', avatar_path: null }, rating: null },
  }),
}));
jest.mock('@/features/cosmetics/FramedAvatar', () => {
  const { Text: T } = jest.requireActual('react-native');
  return { FramedAvatar: ({ frameId }: { frameId: string }) => <T>{`marco:${frameId}`}</T> };
});
jest.mock('@/features/profile/components/ProfileHeader', () => {
  const { Text: T } = jest.requireActual('react-native');
  return {
    ProfileHeader: ({ profile }: { profile: { background_id: string } }) => (
      <T>{`tarjeta:${profile.background_id}`}</T>
    ),
  };
});
jest.mock('@/features/welcomeRewards/LegendaryChest', () => ({
  LegendaryChest: () => null,
  ChestArt: () => null,
}));

const w = coachWeekStrings.es;
const FRAME = 'frame_coach_week_1';
const t = coachPlanStrings.es;
const FIRST = { week: 1, chest: 1, polys: 50, item: 'frame_coach_week_1', duplicate: false };
/** Lo que entrega el cofre `n`, de la primera semana de un curso. */
const opened = (n: number, unknown = false) => ({
  ...sampleChest(n, unknown).next,
  week: 1,
  duplicate: false,
});
let client: QueryClient;
const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={client}>{children}</QueryClientProvider>
);
const end = (saved: SaveState = 'saved') => (
  <WeekEnd
    plan="p1"
    language="en"
    saved={saved}
    fallback={sampleReview(false)}
    footer={<Text>Salir</Text>}
  />
);
const home = (sim: Partial<Simulation>) =>
  simulatedHome({ day: 1, doneToday: false, free: 2, plus: false, ...sim });

beforeEach(() => {
  jest.clearAllMocks();
  client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  mockOpen.mockResolvedValue(FIRST);
  mockReview.mockResolvedValue(sampleReview(true));
});
afterEach(() => client.clear());

describe('el cofre', () => {
  it('trae el marco y 50 Polys, y después el informe', async () => {
    await render(end(), { wrapper });
    await fireEvent.press(screen.getByText(w.open));
    expect(
      await screen.findByText('marco:frame_coach_week_1', { includeHiddenElements: true }),
    ).toBeTruthy();
    expect(screen.getByText('+50 Polys')).toBeTruthy();
    expect(mockOpen).toHaveBeenCalledWith('p1');
    expect(mockTrack).toHaveBeenCalledWith('coach_chest_opened', {
      week: 1,
      frame: true,
      chest: 1,
      item: 'frame_coach_week_1',
    });
    await fireEvent.press(screen.getByText(w.report));
    expect(await screen.findByText('Inglés, semana 1')).toBeTruthy();
    expect(screen.getByText('11')).toBeTruthy();
    expect(screen.getByText('Salir')).toBeTruthy();
  });

  it('la segunda semana, sólo Polys', async () => {
    mockOpen.mockResolvedValue({ week: 2, polys: 50, item: null, duplicate: false });
    await render(end(), { wrapper });
    await fireEvent.press(screen.getByText(w.open));
    expect(await screen.findByText('+50 Polys')).toBeTruthy();
    expect(screen.queryByText(w.exclusive)).toBeNull();
    // No hay nada que ponerse: un solo botón.
    expect(screen.queryByText(w.use)).toBeNull();
  });

  it.each([
    [4, 'Fondo Amanecer', 'tarjeta:bg_coach_sunrise', 'su primer mes con el Coach.'],
    [8, 'Poly Entrenador', null, 'completan dos meses con el Coach.'],
    [16, 'Marco Ola', 'marco:frame_coach_wave', 'completan cuatro meses con el Coach.'],
    [24, 'Fondo Luna', 'tarjeta:bg_coach_moon', 'completan seis meses con el Coach.'],
  ])('el cofre %i: %s, puesto en lo suyo', async (n, title, art, body) => {
    mockOpen.mockResolvedValue(opened(n));
    await render(end(), { wrapper });
    await fireEvent.press(screen.getByText(w.open));
    expect(await screen.findByText(title)).toBeTruthy();
    expect(screen.getByText(w.exclusive)).toBeTruthy();
    expect(screen.getByText(new RegExp(body.replace(/\./g, '\\.')))).toBeTruthy();
    if (art) expect(screen.getByText(art, { includeHiddenElements: true })).toBeTruthy();
  });

  it('«Usarlo ahora» lo pone, lo dice y deja seguir; si falla, se reintenta sin contarlo dos veces', async () => {
    mockOpen.mockResolvedValue(opened(8));
    mockWear.mockRejectedValueOnce(new Error('x'));
    await render(end(), { wrapper });
    await fireEvent.press(screen.getByText(w.open));
    await fireEvent.press(await screen.findByText(w.use));
    expect(await screen.findByText(w.useError)).toBeTruthy();
    await fireEvent.press(screen.getByText(w.use));
    expect(await screen.findByText(w.used)).toBeTruthy();
    expect(screen.queryByText(w.use)).toBeNull();
    expect(mockWear).toHaveBeenCalledTimes(2);
    expect(mockWear).toHaveBeenLastCalledWith(
      expect.objectContaining({ id: 'skin-coach', kind: 'skin' }),
      expect.objectContaining({ id: 'yo' }),
    );
    expect(mockTrack.mock.calls.filter(([e]) => e === 'coach_prize_equipped')).toEqual([
      ['coach_prize_equipped', { item: 'skin-coach' }],
    ]);
    await fireEvent.press(screen.getByText(w.report));
    expect(await screen.findByText('Inglés, semana 1')).toBeTruthy();
  });

  it('un premio que esta versión no conoce no rompe nada: pide actualizar', async () => {
    mockOpen.mockResolvedValue(opened(28, true));
    await render(end(), { wrapper });
    await fireEvent.press(screen.getByText(w.open));
    expect(await screen.findByText(w.unknown)).toBeTruthy();
    expect(screen.getByText(w.unknownBody)).toBeTruthy();
    expect(screen.queryByText(w.use)).toBeNull();
  });

  it('con una base anterior (sin número ni próximo) sigue como antes', async () => {
    mockOpen.mockResolvedValue({ week: 1, polys: 50, item: FRAME, duplicate: false });
    await render(end(), { wrapper });
    await fireEvent.press(screen.getByText(w.open));
    expect(await screen.findByText('Marco Semana 1')).toBeTruthy();
    expect(screen.getByText(w.prizeBody(1))).toBeTruthy();
  });

  it('antes de abrirlo muestra qué trae, con el número de la persona, y su mes', async () => {
    await render(
      <WeekEnd
        plan="p1"
        saved="saved"
        fallback={sampleReview(false)}
        chest={sampleChest(6)}
        footer={null}
      />,
      { wrapper },
    );
    expect(screen.getByText('Terminaste tu semana 6')).toBeTruthy();
    expect(screen.getByText('Trae 50 Polys. En 2 semanas, un personaje exclusivo')).toBeTruthy();
    expect(screen.getByLabelText('Semana 5. +50 Polys. Abierto')).toBeTruthy();
    expect(screen.getByLabelText('Semana 6. +50 Polys. El de ahora')).toBeTruthy();
    expect(screen.getByLabelText('Semana 8. Poly Entrenador. +50 Polys')).toBeTruthy();
    // El primer toque muestra el cofre; el segundo lo abre.
    await fireEvent.press(screen.getByText(w.open));
    expect(screen.getByText(w.tap)).toBeTruthy();
    expect(mockOpen).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByText(w.open));
    await waitFor(() => expect(mockOpen).toHaveBeenCalledTimes(1));
  });

  it('abierto en otro teléfono: muestra lo mismo y no se cuenta otra vez', async () => {
    mockOpen.mockResolvedValue({ ...FIRST, duplicate: true });
    await render(end(), { wrapper });
    await fireEvent.press(screen.getByText(w.open));
    expect(await screen.findByText('Marco Semana 1')).toBeTruthy();
    expect(mockTrack).not.toHaveBeenCalled();
  });

  it('mientras se guarda el día, el cofre espera', async () => {
    const view = await render(end('saving'), { wrapper });
    expect(screen.getByText(w.saving)).toBeTruthy();
    expect(mockOpen).not.toHaveBeenCalled();
    await view.rerender(end('saved'));
    await fireEvent.press(screen.getByText(w.open));
    await waitFor(() => expect(mockOpen).toHaveBeenCalledTimes(1));
  });

  it('sin conexión: el informe, y dice que el cofre espera', async () => {
    await render(end('later'), { wrapper });
    expect(screen.getByText(w.waits)).toBeTruthy();
    expect(screen.getByText('Salir')).toBeTruthy();
    expect(mockReview).not.toHaveBeenCalled();
  });

  it('si falla, lo dice, deja reintentar y seguir', async () => {
    mockOpen.mockRejectedValueOnce(new Error('x'));
    await render(end(), { wrapper });
    await fireEvent.press(screen.getByText(w.open));
    expect(await screen.findByText(w.error)).toBeTruthy();
    await fireEvent.press(screen.getByText(w.open));
    expect(await screen.findByText('Marco Semana 1')).toBeTruthy();
  });

  it('si el informe no carga, muestra lo que sabe el teléfono', async () => {
    mockReview.mockRejectedValue(new Error('x'));
    await render(end(), { wrapper });
    await fireEvent.press(screen.getByText(w.report));
    expect(await screen.findByText(w.noneBeaten, {}, { timeout: 4000 })).toBeTruthy();
  });
});

describe('lo que dice de cada cofre', () => {
  const line = (n: number, unknown = false) => {
    const { next, month } = sampleChest(n, unknown);
    return chestLine(w, next, month);
  };
  it('con exclusivo, sin él y después del mes 6', () => {
    expect([1, 2, 3, 4, 8, 25, 28].map((n) => line(n))).toEqual([
      'Trae un marco que solo sale aquí y 50 Polys',
      'Trae 50 Polys. En 2 semanas, un fondo exclusivo',
      'Trae 50 Polys. El próximo trae un fondo exclusivo',
      'Trae un fondo que solo sale aquí y 50 Polys',
      'Trae un personaje que solo sale aquí y 50 Polys',
      'Trae 50 Polys',
      'Trae 150 Polys',
    ]);
    expect(line(28, true)).toBe('Trae un premio exclusivo y 50 Polys'.replace('50', '150'));
  });

  it('el camino de la semana, con los datos del servidor o con los de antes', () => {
    expect(pathLine(w, sampleChest(4))).toBe('Tu informe y un fondo que solo sale aquí');
    expect(pathLine(w, sampleChest(28))).toBe('Tu informe y 150 Polys');
    expect(pathLine(w, { ...sampleChest(4), pending: { plan: 'p', week: 1 } })).toBe(w.chestAfter);
    expect(pathLine(w, { polys: 50, frame: false, pending: null })).toBe('Tu informe y 50 Polys');
    expect(pathLine(w, null)).toBe(w.chestFrame);
  });
});

describe('el informe', () => {
  it('por tema, cuántos eran y cuántos quedan; el que no mejoró, lo dice', async () => {
    await render(<WeekFinal review={sampleReview(true)} language="en" footer={null} />);
    expect(screen.getByText('Eran 7, quedan 2')).toBeTruthy();
    expect(screen.getByText('Eran 3, quedan 3')).toBeTruthy();
    expect(screen.getAllByText(w.same)).toHaveLength(1);
    expect(screen.getByText(w.next(13))).toBeTruthy();
  });

  it('una semana sin ninguno superado no lo disimula', async () => {
    await render(<WeekFinal review={sampleReview(false)} language="en" footer={null} />);
    expect(screen.getByText(w.noneBeaten)).toBeTruthy();
    expect(screen.getAllByText(w.same)).toHaveLength(2);
  });
});

describe('el camino', () => {
  it.each([
    [{ day: 1, free: 2 }, 'Desde el día 3, con Plus'],
    [{ day: 1, free: 1 }, 'Desde el día 2, con Plus'],
    [{ day: 2, free: 1, doneToday: true }, 'Desde el día 3, con Plus'],
    [{ day: 3, free: 0 }, 'Desde el día 3, con Plus'],
  ] as const)('una sola marca, donde se terminan las gratis: %j', async (sim, mark) => {
    await render(<WeekPath home={home(sim)} />);
    expect(screen.getAllByText(/^Desde el día/)).toHaveLength(1);
    expect(screen.getByText(mark)).toBeTruthy();
  });

  it('con Plus no hay marca, y el cofre está a la vista', async () => {
    await render(<WeekPath home={home({ day: 4, plus: true, free: 0 })} />);
    expect(screen.queryByText(/^Desde el día/)).toBeNull();
    expect(screen.getByText(w.chestDay)).toBeTruthy();
    expect(screen.getByText(w.chestFrame)).toBeTruthy();
  });

  it('un día cerrado abre Plus; uno con tema, su historial', async () => {
    await render(<WeekPath home={home({ day: 1, free: 2 })} />);
    await fireEvent.press(screen.getByLabelText(/^Día 4, con Plus/));
    expect(mockPush).toHaveBeenLastCalledWith(
      expect.objectContaining({ params: { source: 'coach_locked_day' } }),
    );
    await fireEvent.press(screen.getByLabelText(/^Día 1\./));
    expect(mockPush).toHaveBeenLastCalledWith(
      expect.objectContaining({ pathname: '/coach-topic' }),
    );
  });
});

describe('listo por hoy', () => {
  it('sin Plus ofrece seguir hoy con Plus, y lo mide', async () => {
    await render(<TodayCard home={home({ day: 2, free: 1, doneToday: true })} />);
    expect(screen.queryByText(t.advance(2))).toBeNull();
    await fireEvent.press(screen.getByText(w.plusToday));
    expect(mockTrack).toHaveBeenCalledWith('plus_offer_tapped', { place: 'continue_today' });
    expect(mockPush).toHaveBeenCalledWith(
      expect.objectContaining({ params: { source: 'coach_continue_today' } }),
    );
  });

  it('con Plus adelanta el que sigue', async () => {
    await render(<TodayCard home={home({ day: 2, free: 0, plus: true, doneToday: true })} />);
    expect(screen.getByText(t.advance(2))).toBeTruthy();
    expect(screen.queryByText(w.plusToday)).toBeNull();
    await fireEvent.press(screen.getByText(w.more));
    expect(mockPush).toHaveBeenLastCalledWith('extra');
  });

  it('con Plus y nada para hoy, sigue con su próxima lección', async () => {
    const plus = home({ day: 2, free: 0, plus: true, doneToday: true });
    await render(<TodayCard home={{ ...plus, extra: null }} />);
    expect(screen.queryByText(w.more)).toBeNull();
    await fireEvent.press(screen.getByText(w.nextLesson));
    expect(mockNext).toHaveBeenCalledWith('push');
    await render(<TodayCard home={{ ...plus, extra: 'words' }} />);
    expect(screen.getByText(w.more)).toBeTruthy();
  });

  it('«Seguir entrenando» es sólo con Plus y con el día hecho', async () => {
    await render(<TodayCard home={home({ day: 2, free: 1, doneToday: true })} />);
    expect(screen.queryByText(w.more)).toBeNull();
    await render(<TodayCard home={home({ day: 2, free: 0, plus: true })} />);
    expect(screen.queryByText(w.more)).toBeNull();
  });
});
