import { fireEvent, render, screen } from '@testing-library/react-native';

import { ACHIEVEMENT_FAMILIES } from '@shared/achievements';

import PlayerAchievementsScreen from '../player-achievements/[id]';

jest.mock('expo-router', () => ({
  router: { back: jest.fn(), push: jest.fn(), navigate: jest.fn() },
  useLocalSearchParams: () => ({ id: 'u1' }),
}));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return {
    SafeAreaView: View,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  };
});

jest.mock('@/features/learning/nextLesson', () => ({
  useNextLessonId: () => undefined,
  useStarLessonId: () => undefined,
  openLesson: jest.fn(),
}));
jest.mock('@/features/starChests/api', () => ({ useStarChests: () => ({ data: null }) }));
const mockTrack = jest.fn();
jest.mock('@/lib/analytics', () => ({ track: (...a: unknown[]) => mockTrack(...a) }));

const streak = ACHIEVEMENT_FAMILIES.find((f) => f.metric === 'best_streak_days')!;
let mockProfile: unknown;
let mockMine: unknown;
jest.mock('@/features/profile/hooks', () => ({
  usePublicProfile: () => ({
    isPending: false,
    isError: false,
    isRefetching: false,
    data: mockProfile,
    refetch: jest.fn(),
  }),
  useMyAchievements: () => ({ data: mockMine }),
}));

const base = { id: 'u1', username: 'ana', is_public: true };

describe('Logros de otro jugador', () => {
  it('tocar una medalla muestra qué consiguió, cuándo, y cómo voy yo', async () => {
    mockProfile = {
      ...base,
      achievements: [
        {
          id: streak.tiers[0]!.id,
          title: '',
          icon: '',
          category: 'streak',
          unlocked_at: '2026-11-03T12:00:00Z',
        },
        {
          id: streak.tiers[1]!.id,
          title: '',
          icon: '',
          category: 'streak',
          unlocked_at: '2026-11-07T12:00:00Z',
        },
      ],
    };
    mockMine = streak.tiers.map((tier) => ({
      id: tier.id,
      threshold: tier.threshold,
      progress: Math.min(27, tier.threshold),
      unlockedAt: tier.threshold <= 27 ? '2026-12-01T12:00:00Z' : null,
    }));
    await render(<PlayerAchievementsScreen />);
    expect(screen.getByText('Logros de ana')).toBeTruthy();
    expect(screen.getByText('1 de 13')).toBeTruthy();
    await fireEvent(screen.getByTestId('medal-grid'), 'layout', {
      nativeEvent: { layout: { width: 360 } },
    });
    await fireEvent.press(screen.getByRole('button', { name: 'En llamas: 7 días seguidos' }));
    expect(screen.getByText('Medalla de Plata: 7 días seguidos')).toBeTruthy();
    expect(screen.getByLabelText('Bronce: 3 días seguidos, conseguido el 3 de noviembre de 2026'));
    expect(screen.getByLabelText('Oro: 14 días seguidos, bloqueado')).toBeTruthy();
    // Cómo voy yo, y nada para hacer.
    expect(
      screen.getByText('Estudia todos los días sin cortar. Tú: 27 días seguidos.'),
    ).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Hacer una lección' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Entendido' })).toBeTruthy();
    expect(mockTrack).toHaveBeenCalledWith('achievement_opened', {
      achievement: 'best_streak_days',
      level: 2,
      owner: 'other',
    });
  });

  it('perfil privado: no muestra logros', async () => {
    mockProfile = { ...base, is_public: false };
    await render(<PlayerAchievementsScreen />);
    expect(screen.getByText('Este perfil es privado.')).toBeTruthy();
  });
});
