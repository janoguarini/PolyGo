import { Platform } from 'react-native';

import { useAuth } from '@/features/auth/AuthProvider';
import { useLearningSummary } from '@/features/learning/hooks';
import { useMyRankedGamesPlayed } from '@/features/profile/hooks';

import { REVIEW_ACTIVITIES } from './rules';

export const hasStore = Platform.OS === 'ios' || Platform.OS === 'android';

/** Ya hizo 3 entre lecciones completadas y partidas de Ranked, contando la que acaba de terminar. */
export function useTriedEnough(): boolean {
  const signedIn = Boolean(useAuth().session);
  const lessons = useLearningSummary().data?.lessons_completed ?? 0;
  const ranked = useMyRankedGamesPlayed(signedIn).data ?? 0;
  return lessons + ranked >= REVIEW_ACTIVITIES;
}
