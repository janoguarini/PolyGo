import { render } from '@testing-library/react-native';

import LessonScreen from '../lesson/[id]';

/** `lesson_started` sólo cuenta lecciones que se pueden jugar, no la pantalla «sin energía». */

const mockTrack = jest.fn();
let mockEnergy: unknown;
const mockPending = { data: undefined, isPending: true, isError: false };

jest.mock('@/features/coach/plan/LessonCoachNotice', () => ({ useLessonCoachNotice: () => null }));
jest.mock('expo-router', () => ({
  router: { back: jest.fn() },
  useLocalSearchParams: () => ({ id: 'a1-u01-l01' }),
}));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return { SafeAreaView: View };
});
jest.mock('@tanstack/react-query', () => ({ useQueryClient: () => ({}) }));
jest.mock('@/features/learning/lessonSaves', () => ({
  useHasUnsavedLesson: () => false,
  useLastSaveOf: () => undefined,
  useLessonSave: () => undefined,
  useOnline: () => true,
}));
jest.mock('@/lib/analytics', () => ({ track: (...a: unknown[]) => mockTrack(...a) }));
jest.mock('@/lib/metaEvents', () => ({ metaFirstLesson: jest.fn() }));
jest.mock('@/features/ads', () => ({ withPacedAd: jest.fn() }));
jest.mock('@/features/ads/AdActivity', () => ({ AdActivityRecorder: () => null }));
jest.mock('@/features/auth/AuthProvider', () => ({ useAuth: () => ({ session: null }) }));
jest.mock('@/features/cosmetics/affordable', () => ({ useAffordableNotice: () => null }));
jest.mock('@/features/cosmetics/AffordableNotice', () => ({ AffordableNotice: () => null }));
jest.mock('@/features/learning/dailyLoop', () => ({ useDailyLoop: () => null }));
jest.mock('@/features/learning/hooks', () => ({
  useCurriculum: () => mockPending,
  useLessonContent: () => mockPending,
  useLessonPresentation: () => mockPending,
  useSeenWordIds: () => mockPending,
  useSubmitSession: () => ({ mutate: jest.fn() }),
}));
jest.mock('@/features/learning/components/SessionPlayer', () => ({ SessionPlayer: () => null }));
jest.mock('@/features/learning/components/SessionResults', () => ({ SessionResults: () => null }));
jest.mock('@/features/learning/components/WritingPracticeCard', () => ({
  WritingPracticeCard: () => null,
}));
jest.mock('@/features/learning/lessonWarmup', () => ({
  takeWarmSession: () => undefined,
  WarmLesson: () => null,
}));
jest.mock('@/features/learning/listeningPause', () => ({ loadListeningPause: jest.fn() }));
jest.mock('@/features/learning/speakingPause', () => ({ loadSpeakingPause: jest.fn() }));
jest.mock('@/features/learning/SessionLanguageProvider', () => ({
  SessionLanguageProvider: ({ children }: { children: React.ReactNode }) => children,
}));
jest.mock('@/features/learning/useCelebrationGate', () => ({
  useCelebrationGate: () => ({ guard: (action: () => void) => action }),
}));
jest.mock('@/features/plus/api', () => ({ useEnergy: () => mockEnergy }));
jest.mock('@/features/plus/components/NoEnergyState', () => ({ NoEnergyState: () => null }));
jest.mock('@/features/polys/instantLessonPolys', () => ({ grantLessonPolysInstantly: jest.fn() }));
jest.mock('@/features/starChests/api', () => ({ useStarChests: () => ({ data: null }) }));
jest.mock('@/features/starChests/StarChestOpener', () => ({ StarChestOpener: () => null }));
jest.mock('@/features/starChests/LessonStarsRow', () => ({ LessonStarsRow: () => null }));
jest.mock('@/features/xp/api', () => ({ useXp: () => ({ data: undefined }) }));
jest.mock('@/features/xp/repeatsToday', () => ({ useLessonRepeatsToday: () => 0 }));
jest.mock('@/features/xp/XpRewardCard', () => ({ XpRewardCard: () => null }));
jest.mock('@/features/xp/useLevelUpGate', () => ({ useLevelUpGate: () => ({}) }));

const started = () => mockTrack.mock.calls.filter(([e]) => e === 'lesson_started');
beforeEach(() => mockTrack.mockClear());

it('sin energía no cuenta; al recuperarla, cuenta una vez', async () => {
  mockEnergy = { view: { canStartLesson: false }, isError: false };
  const view = await render(<LessonScreen />);
  expect(started()).toEqual([]);
  mockEnergy = { view: { canStartLesson: true }, isError: false };
  await view.rerender(<LessonScreen />);
  await view.rerender(<LessonScreen />);
  expect(started()).toEqual([['lesson_started', { lesson_id: 'a1-u01-l01' }]]);
});
