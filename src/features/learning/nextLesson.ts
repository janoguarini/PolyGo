import { router } from 'expo-router';

import { useLanguageStartLevel } from '@/features/courses/hooks';

import { pathLevel } from './curriculum';
import { useCurriculum } from './hooks';

/** La lección que sigue en el camino (la misma que ofrece Aprender); undefined si no se sabe o no queda. */
export function useNextLessonId(): string | undefined {
  const curriculum = useCurriculum().data;
  const startLevel = useLanguageStartLevel();
  if (!curriculum) return undefined;
  return curriculum.currentByLevel[pathLevel(curriculum.units, startLevel ?? 'A1').level]?.id;
}

/** Abre esa lección; sin ella, Aprender. */
export function openLesson(id: string | undefined) {
  if (id) router.push({ pathname: '/lesson/[id]', params: { id } });
  else router.navigate('/');
}
