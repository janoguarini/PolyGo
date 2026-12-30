import { act, fireEvent, render, screen } from '@testing-library/react-native';
import type { ComponentProps } from 'react';
import * as Reanimated from 'react-native-reanimated';

import { __setInterfaceLanguageForTests, INTERFACE_LANGUAGES } from '@/i18n';
import { coachPlanStrings } from '@/i18n/screens/coachPlan';
import { playSound } from '@/lib/sounds';

import type { CoachHomeOn } from '../api';
import { CASES } from '../CoachDevPanel';
import { CoachTab } from '../CoachTab';
import { launch } from '../flight';
import { PlanIntro } from '../PlanIntro';
import { sampleRows, simulatedHome, type Simulation } from '../simulate';
import { TodayCard } from '../TodayCard';

const mockTrack = jest.fn();
const mockPush = jest.fn();
const mockSeen = jest.fn();
let mockReader = false;
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: jest.requireActual('react-native').View,
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));
jest.mock('expo-router', () => ({
  router: { push: (h: unknown) => mockPush(h), navigate: jest.fn() },
  useIsFocused: () => true,
  useScrollToTop: jest.fn(),
}));
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn() }));
jest.mock('@/lib/useScreenReader', () => ({ useScreenReader: () => mockReader }));
jest.mock('@/lib/useTabPressScroll', () => ({ useTabPressScroll: jest.fn() }));
jest.mock('@/lib/supabase', () => ({ requireSupabase: jest.fn() }));
jest.mock('@tanstack/react-query', () => ({
  ...jest.requireActual('@tanstack/react-query'),
  useMutation: () => ({}),
  useQueryClient: () => ({}),
}));
jest.mock('../events', () => {
  const { useEffect } = jest.requireActual('react');
  return {
    trackCoach: (...a: unknown[]) => mockTrack(...a),
    useSeen: (event: string, props: object | null) => {
      const json = JSON.stringify(props);
      useEffect(() => {
        if (json !== 'null') mockTrack(event, JSON.parse(json));
      }, [event, json]);
    },
  };
});
jest.mock('../api', () => ({ useIntroSeen: () => mockSeen }));
jest.mock('../flight', () => ({ ...jest.requireActual('../flight'), launch: jest.fn() }));
jest.mock('../nextStep', () => ({ useNextStep: () => ({ label: 'Sigue', open: jest.fn() }) }));
jest.mock('../WordCard', () => {
  const { Text } = jest.requireActual('react-native');
  return { WordCard: () => <Text>Palabra del día</Text> };
});
jest.mock('@/features/onboarding/tour', () => ({ useNextLessonId: () => null }));

const t = coachPlanStrings.es;
const calm = (reduced: boolean) =>
  jest.spyOn(Reanimated, 'useReducedMotion').mockReturnValue(reduced);
const DAY: Simulation = { day: 1, doneToday: false, free: 2, plus: false };
const home = (sim: Partial<Simulation>) => simulatedHome({ ...DAY, ...sim });
const intro = (over: Partial<ComponentProps<typeof PlanIntro>> = {}) => {
  const props = {
    kind: 'first' as const,
    errors: 24,
    rows: sampleRows(),
    freeLeft: 2,
    plus: false,
    onWeek: jest.fn(),
    onPlus: jest.fn(),
    ...over,
  };
  return { props, ui: <PlanIntro {...props} /> };
};

beforeEach(() => {
  jest.clearAllMocks();
  mockReader = false;
  calm(false);
  __setInterfaceLanguageForTests('es');
});

describe('lo que más se le escapa', () => {
  beforeEach(() => {
    mockReader = true;
  });

  it('la primera vez: el número, los temas con su frase y cuántas veces', async () => {
    await render(intro().ui);
    expect(screen.getByText('24')).toBeTruthy();
    expect(screen.getByText(t.introMine)).toBeTruthy();
    expect(screen.getByText(t.introMost)).toBeTruthy();
    expect(screen.getByText('I have a car red')).toBeTruthy();
    expect(screen.getByText('5')).toBeTruthy();
    expect(mockTrack).toHaveBeenCalledWith('coach_intro_shown', {
      type: 'first',
      errors: 24,
      free_left: 2,
      plus: false,
    });
  });

  it('«1 vez» no se dice', async () => {
    const rows = sampleRows().map((r) => ({ ...r, times: 1 }));
    await render(intro({ rows }).ui);
    expect(screen.queryByText(t.times(1))).toBeNull();
    expect(screen.queryByText(t.times(2))).toBeNull();
  });

  it('después de las preguntas, con menos de 3 errores no hay número', async () => {
    await render(intro({ kind: 'quiz', errors: 2, rows: sampleRows().slice(0, 2) }).ui);
    expect(screen.getByText(t.introFound)).toBeTruthy();
    expect(screen.queryByText(t.introMine)).toBeNull();
    expect(screen.queryByText(t.introMost)).toBeNull();
    expect(screen.getByText('I have a car red')).toBeTruthy();
  });

  it('las 6 bien: festeja, y dice qué le quedaba o que empieza con palabras nuevas', async () => {
    const win = { right: 6, of: 6 };
    const view = await render(
      intro({ kind: 'quiz', errors: 1, rows: sampleRows().slice(0, 1), win }).ui,
    );
    expect(screen.getByText('6 de 6')).toBeTruthy();
    expect(screen.getByText(t.introLeft)).toBeTruthy();
    await view.unmount();
    await render(intro({ kind: 'quiz', errors: 0, rows: [], win }).ui);
    expect(screen.getByText('6 de 6')).toBeTruthy();
    expect(screen.getByText(t.introFresh)).toBeTruthy();
  });

  it('cuando vuelve: «10 errores nuevos»', async () => {
    await render(intro({ kind: 'news', errors: 10, rows: sampleRows('news') }).ui);
    expect(screen.getByText('10')).toBeTruthy();
    expect(screen.getByText(t.introNew)).toBeTruthy();
    expect(screen.queryByText(t.lockedCta)).toBeNull();
  });

  it('sin días gratis: el botón principal es Plus, y «Ver mi semana» sigue', async () => {
    const { props, ui } = intro({ kind: 'news', errors: 10, offer: true, freeLeft: 0 });
    await render(ui);
    await fireEvent.press(screen.getByText(t.lockedCta));
    expect(props.onPlus).toHaveBeenCalledTimes(1);
    await fireEvent.press(screen.getByText(t.introCta));
    expect(props.onWeek).toHaveBeenCalledWith([]);
    expect(mockTrack).toHaveBeenCalledWith('plus_offer_shown', { place: 'intro', type: 'news' });
  });

  it('con «Reducir movimiento» o lector de pantalla sale el final, sin sonidos', async () => {
    mockReader = false;
    calm(true);
    await render(intro().ui);
    expect(screen.getByText('24')).toBeTruthy();
    expect(playSound).not.toHaveBeenCalled();
    expect(screen.queryByTestId('fox-thinking')).toBeNull();
  });
});

describe('la animación', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('el zorro piensa, cuenta en menos de un segundo y los temas entran de a uno, con su sonido', async () => {
    await render(intro().ui);
    expect(screen.getByTestId('fox-thinking')).toBeTruthy();
    expect(screen.queryByText('24')).toBeNull();
    await act(() => jest.advanceTimersByTimeAsync(990));
    expect(screen.getByText('24')).toBeTruthy();
    expect(screen.getByTestId('fox-pointUp')).toBeTruthy();
    expect(playSound).not.toHaveBeenCalled();
    await act(() => jest.advanceTimersByTimeAsync(2000));
    expect(jest.mocked(playSound).mock.calls.map(([s]) => s)).toEqual(['star1', 'star2', 'star3']);
  });

  it('tocar la pantalla muestra el final', async () => {
    await render(intro().ui);
    await fireEvent.press(screen.getByTestId('intro-skip'));
    expect(screen.getByText('24')).toBeTruthy();
    expect(screen.getByTestId('fox-pointUp')).toBeTruthy();
    await act(() => jest.advanceTimersByTimeAsync(3000));
    expect(playSound).not.toHaveBeenCalled();
  });

  it('«Ver mi semana» sirve desde el principio', async () => {
    const { props, ui } = intro();
    await render(ui);
    await fireEvent.press(screen.getByText(t.introCta));
    await act(() => jest.advanceTimersByTimeAsync(1000));
    expect(props.onWeek).toHaveBeenCalledTimes(1);
  });
});

describe('la tarjeta de hoy', () => {
  it('nunca muestra la respuesta correcta, aunque llegara', async () => {
    const h = home({});
    const focus = { ...h.focus!, expected: 'I have a red car', accepted: ['I have a red car'] };
    await render(<TodayCard home={{ ...h, focus } as CoachHomeOn} />);
    expect(screen.getByText('I have a car red')).toBeTruthy();
    expect(screen.getByText(t.was)).toBeTruthy();
    expect(screen.queryByText(/red car/)).toBeNull();
  });

  it('dice si se le escapó ayer, y si es de otro día no dice «ayer»', async () => {
    const h = home({ day: 2, free: 1, slipped: true });
    const view = await render(<TodayCard home={h} />);
    expect(screen.getByText('Ayer se te escapó')).toBeTruthy();
    await view.unmount();
    await render(<TodayCard home={{ ...h, focus: { ...h.focus!, on: '2026-01-01' } }} />);
    expect(screen.getByText('Se te escapó')).toBeTruthy();
  });

  it('para ver si se quedó, «¿Todavía te sale?»; un tema de hoy, sin etiqueta', async () => {
    const view = await render(<TodayCard home={home({ day: 3, plus: true })} />);
    expect(screen.getByText(t.still)).toBeTruthy();
    await view.unmount();
    await render(<TodayCard home={home({})} />);
    expect(screen.queryByText(/se te escapó/i)).toBeNull();
  });

  it('con menos de 3 errores, primero las 6 preguntas', async () => {
    await render(<TodayCard home={home({ ask: true, errors: 1 })} />);
    expect(screen.getByText(t.askTitle)).toBeTruthy();
    expect(screen.getByText(t.askBody)).toBeTruthy();
    expect(screen.getByText('1 min')).toBeTruthy();
    expect(screen.queryByText(t.was)).toBeNull();
    await fireEvent.press(screen.getByText(t.start));
    expect(mockPush).toHaveBeenCalledWith({ pathname: '/coach-day', params: { day: '1' } });
  });

  it('tocar la tira baja hasta «Tu semana»', async () => {
    const onWeek = jest.fn();
    await render(<TodayCard home={home({})} onWeek={onWeek} />);
    await fireEvent.press(screen.getByLabelText(t.toWeek(1)));
    expect(onWeek).toHaveBeenCalledTimes(1);
  });
});

describe('la pestaña', () => {
  beforeEach(() => {
    mockReader = true;
  });

  it('el zorro se asoma a la tarjeta con el día listo o con candado; con el día hecho festeja', async () => {
    const tab = (h: CoachHomeOn) => <CoachTab home={h} refreshing={false} onRefresh={jest.fn()} />;
    const ready = await render(tab(home({})));
    expect(screen.getByTestId('lean-fox')).toBeTruthy();
    await ready.rerender(tab(home({ day: 3, free: 0 })));
    expect(screen.getByTestId('lean-fox')).toBeTruthy();
    await ready.rerender(tab(home({ day: 2, doneToday: true })));
    expect(screen.queryByTestId('lean-fox')).toBeNull();
  });

  it('con las 6 preguntas, Palabra del día sigue y la semana todavía no', async () => {
    await render(
      <CoachTab home={home({ ask: true, errors: 1 })} refreshing={false} onRefresh={jest.fn()} />,
    );
    expect(screen.getByText('Palabra del día')).toBeTruthy();
    expect(screen.queryByText(t.week)).toBeNull();
  });

  it('«Ver mi semana» la marca vista y manda los temas a su día', async () => {
    await render(<CoachTab home={home({ news: true })} refreshing={false} onRefresh={jest.fn()} />);
    expect(screen.queryByText(t.week)).toBeNull();
    await fireEvent.press(screen.getByText(t.introCta));
    expect(launch).toHaveBeenCalledTimes(1);
    expect(mockSeen).toHaveBeenCalledWith(home({}).plan!.id);
  });

  it('«Seguir con Plus» también la marca vista, y abre Plus', async () => {
    await render(
      <CoachTab
        home={home({ day: 3, free: 0, news: true })}
        refreshing={false}
        onRefresh={jest.fn()}
      />,
    );
    await fireEvent.press(screen.getByText(t.lockedCta));
    expect(mockSeen).toHaveBeenCalledTimes(1);
    expect(mockPush).toHaveBeenCalledWith(expect.objectContaining({ pathname: '/plus' }));
    expect(mockTrack).toHaveBeenCalledWith('plus_offer_tapped', { place: 'intro', type: 'news' });
  });
});

it.each(INTERFACE_LANGUAGES)('los 12 casos se dibujan en %s', async (lang) => {
  mockReader = true;
  __setInterfaceLanguageForTests(lang);
  for (const { sim } of CASES) {
    const view = await render(
      <CoachTab home={simulatedHome(sim)} refreshing={false} onRefresh={jest.fn()} />,
    );
    expect(screen.toJSON()).not.toBeNull();
    await view.unmount();
  }
});
