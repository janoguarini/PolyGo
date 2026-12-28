import { act, fireEvent, render, screen } from '@testing-library/react-native';

import { MAX_REWARD_LEVEL } from '@shared/levelRewards';

import { previewState, scenarioTotal } from '../preview';
import { LevelRoad, roadLayout } from '../LevelRoad';
import { LevelUpMoment } from '../LevelUpMoment';
import { levelPrizes, nextStageLevel, prizesBetween, type LevelRewardsInfo } from '../levelRewards';
import { isBusyRoute } from '../levelUpBus';

let mockInfo: LevelRewardsInfo = { available: true, legacyLevel: 1 };
let mockPlus = false;
jest.mock('../levelRewards', () => ({
  ...jest.requireActual('../levelRewards'),
  useLevelRewards: () => mockInfo,
}));
jest.mock('@/features/plus/api', () => ({
  ...jest.requireActual('@/features/plus/api'),
  usePlus: () => mockPlus,
}));
let mockReduceMotion = false;
jest.mock('react-native-reanimated', () => {
  const { View, Text, ScrollView } = jest.requireActual('react-native');
  const animation = () => {
    const builder: Record<string, () => unknown> = {};
    for (const method of ['duration', 'delay']) builder[method] = () => builder;
    return builder;
  };
  const Animated = { View, Text, ScrollView, createAnimatedComponent: (c: unknown) => c };
  return {
    __esModule: true,
    default: Animated,
    ...Animated,
    useSharedValue: (value: unknown) => ({ value }),
    useAnimatedStyle: (fn: () => object) => fn(),
    useReducedMotion: () => mockReduceMotion,
    withTiming: (value: unknown) => value,
    withSequence: (...values: unknown[]) => values[values.length - 1],
    withDelay: (_: number, value: unknown) => value,
    Easing: { out: (f: unknown) => f, cubic: () => 0 },
    FadeIn: animation(),
    ZoomIn: animation(),
    Keyframe: class {
      duration = () => this;
      delay = () => this;
    },
  };
});
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn() }));
jest.mock('react-native-safe-area-context', () => ({
  ...jest.requireActual('react-native-safe-area-context'),
  useSafeAreaInsets: () => ({ top: 47, bottom: 34, left: 0, right: 0 }),
}));

const on = { rewards: true, plus: false };
const xpAt = (level: number) => previewState(scenarioTotal(level, 0.3), level, []);

beforeEach(() => {
  mockInfo = { available: true, legacyLevel: 1 };
  mockPlus = false;
  mockReduceMotion = false;
});

describe('premios de cada nivel', () => {
  it('todos los niveles del 2 al 100 dan algo', () => {
    for (let l = 2; l <= MAX_REWARD_LEVEL; l++)
      expect(levelPrizes(l, on).length).toBeGreaterThan(0);
  });

  it('nivel 10: rombo nuevo, título, marco y 50 Polys; con Plus, la energía se vuelve Polys', () => {
    expect(levelPrizes(10, on).map((p) => p.kind)).toEqual(['badge', 'title', 'item', 'polys']);
    expect(levelPrizes(11, on)).toEqual([{ kind: 'energy' }]);
    expect(levelPrizes(11, { rewards: true, plus: true })).toEqual([{ kind: 'polys', amount: 20 }]);
  });

  it('si salta varios niveles suma los Polys; sin premios en la base no promete ninguno', () => {
    expect(prizesBetween(11, 14, on)).toEqual([{ kind: 'polys', amount: 60 }]);
    expect(prizesBetween(11, 14, { rewards: false, plus: false })).toEqual([]);
    expect(prizesBetween(9, 10, { rewards: false, plus: false }).map((p) => p.kind)).toEqual([
      'title',
    ]);
  });

  it('próximo cambio de rombo', () => {
    expect([1, 10, 47, 100].map(nextStageLevel)).toEqual([10, 20, 50, null]);
  });
});

describe('subida de nivel', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('se rompe al tocar, muestra los premios, después el camino y al final cierra', async () => {
    const onClose = jest.fn();
    await render(<LevelUpMoment from={9} to={10} xp={xpAt(10)} onClose={onClose} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Toca para romperlo' }));
    await act(async () => jest.advanceTimersByTime(600));
    expect(screen.getByText('Nivel 10')).toBeTruthy();
    expect(screen.getByText('Tu rombo ahora es violeta')).toBeTruthy();
    expect(screen.getByText('Título «Aprendiz»')).toBeTruthy();
    expect(screen.getByText('Marco Violeta')).toBeTruthy();
    expect(screen.getByText('+50 Polys')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Ver mi camino' }));
    expect(screen.getByText('Tu camino')).toBeTruthy();
    expect(onClose).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByRole('button', { name: 'Seguir' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('sin tocar se rompe solo, también en un nivel común', async () => {
    await render(<LevelUpMoment from={12} to={13} xp={xpAt(13)} onClose={jest.fn()} />);
    await act(async () => jest.advanceTimersByTime(1_900));
    await act(async () => jest.advanceTimersByTime(600));
    expect(screen.getByText('Nivel 13')).toBeTruthy();
    expect(screen.getByText('Tu rombo cambia en el nivel 20')).toBeTruthy();
    expect(screen.getByText('+20 Polys')).toBeTruthy();
  });
});

it('con «Reducir movimiento» va directo al premio', async () => {
  mockReduceMotion = true;
  await render(<LevelUpMoment from={9} to={10} xp={xpAt(10)} onClose={jest.fn()} />);
  expect(screen.queryByRole('button', { name: 'Toca para romperlo' })).toBeNull();
  expect(screen.getByText('Nivel 10')).toBeTruthy();
});

describe('Tu camino', () => {
  it('se abre en tu nivel y separa lo cobrado, lo anterior a los premios y lo próximo', async () => {
    mockInfo = { available: true, legacyLevel: 10 };
    await render(<LevelRoad xp={xpAt(11)} />);
    expect(screen.getByLabelText(/^Nivel 10\. .*Alcanzado$/)).toBeTruthy();
    expect(screen.getByLabelText(/^Nivel 11\. Energía completa\. Cobrado$/)).toBeTruthy();
    expect(screen.getByLabelText(/^Nivel 12\. \+20 Polys\. Tu próximo premio$/)).toBeTruthy();
  });

  it('sin los premios en la base muestra el camino, pero no los promete', async () => {
    mockInfo = { available: false, legacyLevel: 1 };
    await render(<LevelRoad xp={xpAt(11)} />);
    expect(screen.queryByText(/Polys/)).toBeNull();
    expect(screen.queryByText('Cobrado')).toBeNull();
    expect(screen.getByText('Tu próximo nivel')).toBeTruthy();
  });

  it('el camino llega al 100 y las filas no se pisan', () => {
    for (let i = 1; i < 99; i++) {
      const prev = roadLayout(i - 1);
      expect(roadLayout(i).offset).toBe(prev.offset + prev.length);
    }
  });
});

it('no interrumpe partidas ni lecciones', () => {
  expect(['/battle', '/lesson/abc', '/review', '/room/X1'].every(isBusyRoute)).toBe(true);
  expect(['/', '/profile', '/leaderboard', '/levels'].some(isBusyRoute)).toBe(false);
});
