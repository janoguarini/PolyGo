import type { ImageSourcePropType } from 'react-native';

import type { TierId } from '@shared/ranking';

/** El dibujo de cada logro (por métrica) y el aro de cada nivel: misma caja, uno sobre otro. */
type Art = Record<string, ImageSourcePropType>;

export const ART: Art = {
  best_streak_days: require('../../../assets/profile/achievements/best_streak_days.webp'),
  goal_days: require('../../../assets/profile/achievements/goal_days.webp'),
  lessons_completed: require('../../../assets/profile/achievements/lessons_completed.webp'),
  perfect_lessons: require('../../../assets/profile/achievements/perfect_lessons.webp'),
  stars_earned: require('../../../assets/profile/achievements/stars_earned.webp'),
  fast_answers: require('../../../assets/profile/achievements/fast_answers.webp'),
  words_seen: require('../../../assets/profile/achievements/words_seen.webp'),
  words_mastered: require('../../../assets/profile/achievements/words_mastered.webp'),
  reviews_completed: require('../../../assets/profile/achievements/reviews_completed.webp'),
  games_played: require('../../../assets/profile/achievements/games_played.webp'),
  wins: require('../../../assets/profile/achievements/wins.webp'),
  best_win_streak: require('../../../assets/profile/achievements/best_win_streak.webp'),
  peak_rating: require('../../../assets/profile/achievements/peak_rating.webp'),
};

/** 128 px, para medallas de menos de 44. */
export const ART_SMALL: Art = {
  best_streak_days: require('../../../assets/profile/achievements/small/best_streak_days.webp'),
  goal_days: require('../../../assets/profile/achievements/small/goal_days.webp'),
  lessons_completed: require('../../../assets/profile/achievements/small/lessons_completed.webp'),
  perfect_lessons: require('../../../assets/profile/achievements/small/perfect_lessons.webp'),
  stars_earned: require('../../../assets/profile/achievements/small/stars_earned.webp'),
  fast_answers: require('../../../assets/profile/achievements/small/fast_answers.webp'),
  words_seen: require('../../../assets/profile/achievements/small/words_seen.webp'),
  words_mastered: require('../../../assets/profile/achievements/small/words_mastered.webp'),
  reviews_completed: require('../../../assets/profile/achievements/small/reviews_completed.webp'),
  games_played: require('../../../assets/profile/achievements/small/games_played.webp'),
  wins: require('../../../assets/profile/achievements/small/wins.webp'),
  best_win_streak: require('../../../assets/profile/achievements/small/best_win_streak.webp'),
  peak_rating: require('../../../assets/profile/achievements/small/peak_rating.webp'),
};

/** Sin nivel: el mismo dibujo, gris y apagado (iOS no tiene filtro de grises; va hecho en la imagen). */
export const ART_GRAY: Art = {
  best_streak_days: require('../../../assets/profile/achievements/gray/best_streak_days.webp'),
  goal_days: require('../../../assets/profile/achievements/gray/goal_days.webp'),
  lessons_completed: require('../../../assets/profile/achievements/gray/lessons_completed.webp'),
  perfect_lessons: require('../../../assets/profile/achievements/gray/perfect_lessons.webp'),
  stars_earned: require('../../../assets/profile/achievements/gray/stars_earned.webp'),
  fast_answers: require('../../../assets/profile/achievements/gray/fast_answers.webp'),
  words_seen: require('../../../assets/profile/achievements/gray/words_seen.webp'),
  words_mastered: require('../../../assets/profile/achievements/gray/words_mastered.webp'),
  reviews_completed: require('../../../assets/profile/achievements/gray/reviews_completed.webp'),
  games_played: require('../../../assets/profile/achievements/gray/games_played.webp'),
  wins: require('../../../assets/profile/achievements/gray/wins.webp'),
  best_win_streak: require('../../../assets/profile/achievements/gray/best_win_streak.webp'),
  peak_rating: require('../../../assets/profile/achievements/gray/peak_rating.webp'),
};

type Rings = Record<TierId | 'locked', ImageSourcePropType>;

export const RING_ART: Rings = {
  bronze: require('../../../assets/profile/achievements/rings/bronze.webp'),
  silver: require('../../../assets/profile/achievements/rings/silver.webp'),
  gold: require('../../../assets/profile/achievements/rings/gold.webp'),
  platinum: require('../../../assets/profile/achievements/rings/platinum.webp'),
  emerald: require('../../../assets/profile/achievements/rings/emerald.webp'),
  diamond: require('../../../assets/profile/achievements/rings/diamond.webp'),
  master: require('../../../assets/profile/achievements/rings/master.webp'),
  grandmaster: require('../../../assets/profile/achievements/rings/grandmaster.webp'),
  locked: require('../../../assets/profile/achievements/rings/locked.webp'),
};

export const RING_ART_SMALL: Rings = {
  bronze: require('../../../assets/profile/achievements/small/rings/bronze.webp'),
  silver: require('../../../assets/profile/achievements/small/rings/silver.webp'),
  gold: require('../../../assets/profile/achievements/small/rings/gold.webp'),
  platinum: require('../../../assets/profile/achievements/small/rings/platinum.webp'),
  emerald: require('../../../assets/profile/achievements/small/rings/emerald.webp'),
  diamond: require('../../../assets/profile/achievements/small/rings/diamond.webp'),
  master: require('../../../assets/profile/achievements/small/rings/master.webp'),
  grandmaster: require('../../../assets/profile/achievements/small/rings/grandmaster.webp'),
  locked: require('../../../assets/profile/achievements/small/rings/locked.webp'),
};
