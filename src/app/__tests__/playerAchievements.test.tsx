import { fireEvent, render, screen } from '@testing-library/react-native';

import { ACHIEVEMENT_FAMILIES } from '@shared/achievements';

import PlayerAchievementsScreen from '../player-achievements/[id]';

jest.mock('expo-router', () => ({
  router: { back: jest.fn(), push: jest.fn() },
  useLocalSearchParams: () => ({ id: 'u1' }),
}));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return {
    SafeAreaView: View,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  };
});

const streak = ACHIEVEMENT_FAMILIES.find((f) => f.metric === 'best_streak_days')!;
let mockProfile: unknown;
jest.mock('@/features/profile/hooks', () => ({
  usePublicProfile: () => ({
    isPending: false,
    isError: false,
    isRefetching: false,
    data: mockProfile,
    refetch: jest.fn(),
  }),
}));

const base = { id: 'u1', username: 'ana', is_public: true };

describe('Logros de otro jugador', () => {
  it('tocar un logro muestra qué consiguió (con fecha) y el próximo nivel', async () => {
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
    await render(<PlayerAchievementsScreen />);
    expect(screen.getByText('Logros de @ana')).toBeTruthy();
    expect(screen.queryByText('LOGRADO')).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: /^En llamas, nivel 2/ }));
    expect(screen.getByText('LOGRADO')).toBeTruthy();
    expect(screen.getByText(streak.tiers[0]!.description)).toBeTruthy();
    expect(screen.getByText(streak.tiers[1]!.description)).toBeTruthy();
    expect(screen.getByText(/NIV 1 el 3 nov/)).toBeTruthy();
    expect(screen.getByText('PRÓXIMO')).toBeTruthy();
    expect(screen.getByText(streak.tiers[2]!.description)).toBeTruthy();
  });

  it('perfil privado: no muestra logros', async () => {
    mockProfile = { ...base, is_public: false };
    await render(<PlayerAchievementsScreen />);
    expect(screen.getByText('Este perfil es privado.')).toBeTruthy();
  });
});
