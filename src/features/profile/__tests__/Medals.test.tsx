import { fireEvent, render, screen } from '@testing-library/react-native';

import { ACHIEVEMENT_FAMILIES } from '@shared/achievements';

import { __setInterfaceLanguageForTests } from '@/i18n';

import { MyAchievementsCard, TheirAchievementsCard } from '../components/Medals';

const mockRouter = { push: jest.fn(), navigate: jest.fn() };
jest.mock('expo-router', () => ({
  router: {
    push: (x: unknown) => mockRouter.push(x),
    navigate: (x: unknown) => mockRouter.navigate(x),
  },
}));
const mockOpenLesson = jest.fn();
jest.mock('@/features/learning/nextLesson', () => ({
  useNextLessonId: () => 'l9',
  useStarLessonId: () => 'l5',
  openLesson: (id: unknown) => mockOpenLesson(id),
}));
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));
jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));
let mockChests: unknown = null;
jest.mock('@/features/starChests/api', () => ({ useStarChests: () => ({ data: mockChests }) }));
jest.mock('../components/ProfileSections', () => {
  const { Text } = jest.requireActual('react-native');
  return {
    SectionTitle: ({ title, note }: { title: string; note?: string }) => (
      <Text>{`${title} ${note ?? ''}`}</Text>
    ),
  };
});
let mockMine: unknown;
jest.mock('../hooks', () => ({ useMyAchievements: () => ({ data: mockMine }) }));

const rows = (values: Record<string, number>) =>
  ACHIEVEMENT_FAMILIES.flatMap((f) =>
    f.tiers.map((t) => ({
      id: t.id,
      threshold: t.threshold,
      progress: Math.min(values[f.metric] ?? 0, t.threshold),
      unlockedAt: (values[f.metric] ?? 0) >= t.threshold ? '2026-12-01T12:00:00Z' : null,
    })),
  );
const layout = () =>
  fireEvent(screen.getByTestId('medal-row'), 'layout', {
    nativeEvent: { layout: { width: 330 } },
  });

afterEach(() => __setInterfaceLanguageForTests('es'));

/** Qué se ve en cada nivel, en orden: el dibujo y el aro. */
const rungs = async () => {
  await fireEvent(screen.getByTestId('medal-ladder'), 'layout', {
    nativeEvent: { layout: { width: 345 } },
  });
  const files = [...JSON.stringify(screen.toJSON()).matchAll(/achievements\/([\w/]+)\.webp/g)];
  const names = files.map((m) => m[1]!.replace('small/', '').replace('rings/', ''));
  // Cada medalla son dos imágenes: dibujo y aro.
  const pairs = names.flatMap((n, k) => (k % 2 ? [] : [`${n} ${names[k + 1]}`]));
  return pairs.slice(-6);
};

describe('mis logros', () => {
  it('la más cerca con lo que falta y sus Polys; las medallas dicen el número real', async () => {
    mockMine = rows({ perfect_lessons: 14, wins: 68 });
    await render(<MyAchievementsCard />);
    await layout();
    expect(screen.getByText('Logros 2 de 12')).toBeTruthy();
    expect(screen.getByText('Suman todos tus idiomas')).toBeTruthy();
    expect(screen.getByText('Te falta 1 para 15 lecciones perfectas')).toBeTruthy();
    expect(screen.getByText('+30')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Campeón: 68 victorias' })).toBeTruthy();
    expect(screen.queryByText(/NIV/)).toBeNull();
  });

  it('su hoja: qué logré, la próxima y el botón que lleva a hacerlo', async () => {
    mockMine = rows({ wins: 68 });
    await render(<MyAchievementsCard />);
    await layout();
    await fireEvent.press(screen.getByRole('button', { name: 'Campeón: 68 victorias' }));
    expect(screen.getByText('Medalla de Platino: 68 victorias')).toBeTruthy();
    expect(screen.getByText('Próxima: Esmeralda')).toBeTruthy();
    expect(screen.getByText('Llevas 68 de 100 victorias')).toBeTruthy();
    // Se ve todo lo que viene: cada aro de su color, en gris lo que falta y el último a color.
    expect(await rungs()).toEqual([
      'wins bronze',
      'wins silver',
      'wins gold',
      'wins platinum',
      'gray/wins emerald',
      'wins diamond',
    ]);
    expect(screen.getByText('Diamante')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Jugar una Ranked' }));
    expect(mockRouter.navigate).toHaveBeenCalledWith('/ranked');
  });

  it('cuenta nueva: Erudito, y su botón abre la lección que sigue', async () => {
    mockMine = rows({});
    await render(<MyAchievementsCard />);
    await layout();
    expect(screen.getByText('Logros 0 de 12')).toBeTruthy();
    await fireEvent.press(
      screen.getByRole('button', { name: 'Erudito. Completa lecciones distintas. +10 Polys' }),
    );
    expect(screen.getAllByText('Completa lecciones distintas')).toHaveLength(2);
    await fireEvent.press(screen.getByRole('button', { name: 'Hacer una lección' }));
    expect(mockOpenLesson).toHaveBeenCalledWith('l9');
  });

  it('Escalador habla de rangos y de ELO', async () => {
    mockMine = rows({ peak_rating: 828 });
    await render(<MyAchievementsCard />);
    await layout();
    await fireEvent.press(screen.getByRole('button', { name: /^Escalador: Rango Oro$/ }));
    expect(screen.getByText('Llegaste a Oro')).toBeTruthy();
    expect(screen.getByText(/^Llega a 1\.?000 de ELO\. Hoy tienes 828\.$/)).toBeTruthy();
  });
});

it('logros de otro: la meta de su nivel, porque el servidor no manda cuánto lleva', async () => {
  mockMine = rows({});
  await render(
    <TheirAchievementsCard
      player={
        {
          id: 'u2',
          achievements: ['first_win', 'wins_10', 'wins_25', 'wins_50'].map((id) => ({
            id,
            unlocked_at: '2026-12-01T12:00:00Z',
          })),
        } as never
      }
    />,
  );
  await layout();
  expect(screen.getByText('Logros 1 de 12')).toBeTruthy();
  await fireEvent.press(screen.getByRole('button', { name: 'Campeón: 50 victorias' }));
  expect(screen.getByText('Gana partidas Ranked. Tú todavía no la tienes.')).toBeTruthy();
});

it('desde el primer cofre abierto, Coleccionista dice dónde están sus Polys y no los promete', async () => {
  mockMine = rows({ stars_earned: 64 });
  mockChests = { total: 64, opened: [10], ready: [], next: { stars: 100, polys: 50 } };
  await render(<MyAchievementsCard />);
  await layout();
  await fireEvent.press(screen.getByRole('button', { name: 'Coleccionista: 64 estrellas' }));
  expect(screen.getByText('Los Polys de tus estrellas están en los cofres')).toBeTruthy();
  expect(screen.queryByText('+30')).toBeNull();
  await fireEvent.press(screen.getByRole('button', { name: 'Sumar estrellas' }));
  expect(mockOpenLesson).toHaveBeenCalledWith('l5');
  mockChests = null;
});

it('con los cofres prendidos pero ninguno abierto, Coleccionista sigue pagando y lo muestra', async () => {
  mockMine = rows({ stars_earned: 64 });
  mockChests = { total: 64, opened: [], ready: [], next: { stars: 100, polys: 50 } };
  await render(<MyAchievementsCard />);
  await layout();
  await fireEvent.press(screen.getByRole('button', { name: 'Coleccionista: 64 estrellas' }));
  // En la tarjeta de la más cerca y en la hoja.
  expect(screen.getAllByLabelText('+30 Polys')).toHaveLength(2);
  expect(screen.queryByText('Los Polys de tus estrellas están en los cofres')).toBeNull();
  mockChests = null;
});
