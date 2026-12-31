import { fireEvent, render, screen } from '@testing-library/react-native';

import { DailyMissionsCard } from '../components/DailyMissionsCard';

const mockPush = jest.fn();
jest.mock('expo-router', () => ({ router: { push: (x: unknown) => mockPush(x) } }));
let mockProgress = 0;
const mockClaim = jest.fn();
jest.mock('../social', () => ({
  useClaimFriendMission: () => ({ isPending: false, isError: false, mutate: mockClaim }),
  useFriendDailyMissions: () => ({
    isPending: false,
    isError: false,
    refetch: jest.fn(),
    data: {
      date: '2026-12-31',
      ends_at: 9e15,
      challenges: [
        { id: 'play_3', target: 3, progress: 1 },
        { id: 'review_20', target: 20, progress: mockProgress },
      ].map((c) => ({ ...c, reward: 10, claimed: false, friends_done: 0, friends: [] })),
    },
  }),
}));

beforeEach(() => jest.clearAllMocks());

it('«Repasa 20 palabras» lleva a la práctica libre', async () => {
  mockProgress = 10;
  await render(<DailyMissionsCard now={0} />);
  await fireEvent.press(screen.getByRole('button', { name: /Repasa 20 palabras/ }));
  expect(mockPush).toHaveBeenCalledWith({ pathname: '/review', params: { mode: 'practice' } });
  expect(screen.queryByRole('button', { name: /Juega 3 partidas/ })).toBeNull();
});

it('completa: sólo queda reclamarla', async () => {
  mockProgress = 20;
  await render(<DailyMissionsCard now={0} />);
  expect(screen.queryByRole('button', { name: /Repasa 20 palabras/ })).toBeNull();
  await fireEvent.press(screen.getByRole('button'));
  expect(mockClaim).toHaveBeenCalledWith('review_20', expect.anything());
  expect(mockPush).not.toHaveBeenCalled();
});
