import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { useAuth } from '@/features/auth/AuthProvider';
import { setCourseStartLevel } from '@/features/courses/api';
import { courseKeys } from '@/features/courses/hooks';
import type { CourseEnrollment } from '@/features/courses/level';
import type { UnitWithStatus } from '@/features/learning/curriculum';
import type { MyProfile } from '@/features/profile/api';
import { profileKeys } from '@/features/profile/hooks';
import { consumePracticeEnergy } from '@/features/plus/api';

import { fetchSkipExercises } from './api';
import { pickSkipQuestions, skipSources } from './questions';

/** Preguntas de un intento. Cada intento tiene su clave: al reintentar cambian. */
export function useSkipQuestions(
  courseCode: string | undefined,
  units: readonly UnitWithStatus[] | undefined,
  attempt: number,
) {
  const sources = units ? skipSources(units) : [];
  return useQuery({
    queryKey: ['skip-level', courseCode ?? 'none', units?.[0]?.level ?? 'none', attempt],
    queryFn: async () => pickSkipQuestions(sources, await fetchSkipExercises(sources.flat())),
    enabled: Boolean(courseCode) && sources.length > 0,
    // Nunca cambian solas en medio de la prueba, ni se reutilizan en la próxima.
    staleTime: Infinity,
    gcTime: 0,
  });
}

/**
 * Cobra la energía de un intento al empezarlo (salir a mitad no la devuelve): lo mismo que una lección, y
 * con Plus nada. Usa el cobro de la Práctica libre, idempotente por id: reintentar no cobra dos veces.
 */
export function usePaySkipAttempt() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (attemptId: string) => consumePracticeEnergy(attemptId),
    onSettled: () => void qc.invalidateQueries({ queryKey: ['learning', 'energy'] }),
  });
}

/**
 * Pasar al nivel siguiente: cambia el nivel desde el que empieza el curso. No marca lecciones ni da XP.
 * El caché queda con el nivel nuevo, así Aprender no muestra el anterior al volver.
 */
export function useSkipLevel() {
  const qc = useQueryClient();
  const { session } = useAuth();
  const userId = session?.user.id ?? 'anonymous';
  return useMutation({
    mutationFn: async ({ courseCode, level }: { courseCode: string; level: string }) => {
      const enrollment = await setCourseStartLevel(courseCode, level);
      if (!enrollment) throw new Error('skip_level_unsupported');
      return enrollment;
    },
    onSuccess: (_enrollment, { courseCode, level }) => {
      qc.setQueryData<CourseEnrollment[] | null>(courseKeys.mine(userId), (list) =>
        list?.map((e) => (e.course_code === courseCode ? { ...e, start_level: level } : e)),
      );
      if (level === 'A2') {
        qc.setQueryData<MyProfile>(profileKeys.me(userId), (me) =>
          me ? { ...me, profile: { ...me.profile, start_level: 'A2' } } : me,
        );
      }
      void qc.invalidateQueries({ queryKey: ['profile'] });
    },
  });
}
