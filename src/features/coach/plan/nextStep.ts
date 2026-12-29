import { router, type Href } from 'expo-router';

import { useCurriculum } from '@/features/learning/hooks';
import { useNextLessonId } from '@/features/onboarding/tour';
import { useStrings } from '@/i18n';
import { coachWeekStrings } from '@/i18n/screens/coachWeek';

import { usePlanCopy } from './copy';

const go = (href: Href) => (how: 'push' | 'replace') => router[how](href);

/** Cuando hoy no queda nada con el Coach: la lección que marca el camino o, con el curso terminado, Práctica libre. */
export function useNextStep(): {
  label: string;
  /** `replace` desde el final de una sesión: volver no la muestra de nuevo. */
  open: (how: 'push' | 'replace') => void;
  finished: boolean;
} {
  const w = useStrings(coachWeekStrings);
  const t = usePlanCopy();
  const lesson = useNextLessonId();
  const known = useCurriculum().data !== undefined;
  if (lesson) {
    return {
      label: w.nextLesson,
      open: go({ pathname: '/lesson/[id]', params: { id: lesson } }),
      finished: false,
    };
  }
  // Todavía sin el camino (o sin conexión): Aprender.
  if (!known) {
    return { label: w.nextLesson, open: () => router.navigate('/'), finished: false };
  }
  return {
    label: t.freePractice,
    open: go({ pathname: '/review', params: { mode: 'practice' } }),
    finished: true,
  };
}
