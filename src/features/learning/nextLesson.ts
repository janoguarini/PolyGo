import { router } from 'expo-router';

import { useLanguageStartLevel } from '@/features/courses/hooks';
import { useMyProfile } from '@/features/profile/hooks';

import { pathLevel } from './curriculum';
import { useDailyLoop } from './dailyLoop';
import { useCurriculum } from './hooks';
import { lessonStars } from './path';

/**
 * La lección que sigue en el camino (la misma que ofrece Aprender); con el curso terminado, la que toca del
 * repaso diario. undefined si no se sabe o no queda.
 */
export function useNextLessonId(): string | undefined {
  const curriculum = useCurriculum().data;
  const profileLevel = useMyProfile().data?.profile.start_level;
  const startLevel = useLanguageStartLevel() ?? profileLevel ?? 'A1';
  const daily = useDailyLoop();
  if (!curriculum) return undefined;
  const { level } = pathLevel(curriculum.units, startLevel);
  return (curriculum.currentByLevel[level] ?? daily?.current)?.id;
}

/**
 * Dónde sumar estrellas: la lección completada a la que más le faltan (si empatan, la más avanzada). Si
 * todas tienen 3, la que sigue.
 */
export function useStarLessonId(): string | undefined {
  const units = useCurriculum().data?.units;
  const next = useNextLessonId();
  const best = units
    ?.flatMap((u) => u.lessons)
    .filter((l) => l.status === 'completed' && lessonStars(l.bestAccuracy) < 3)
    .reduce<{ id: string; stars: number } | null>((top, l) => {
      const stars = lessonStars(l.bestAccuracy);
      return !top || stars <= top.stars ? { id: l.id, stars } : top;
    }, null);
  return best?.id ?? next;
}

/** Abre esa lección; sin ella, Aprender. */
export function openLesson(id: string | undefined) {
  if (id) router.push({ pathname: '/lesson/[id]', params: { id } });
  else router.navigate('/');
}

/** La práctica libre: palabras ya vistas, para todos, y cuenta para las misiones de repasar. */
export function openPractice() {
  router.push({ pathname: '/review', params: { mode: 'practice' } });
}
