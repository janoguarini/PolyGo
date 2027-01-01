import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import { DAILY_LOOP } from '@shared/dailyLoop';

import { useAuth } from '@/features/auth/AuthProvider';
import { useLanguageStartLevel } from '@/features/courses/hooks';
import { useUnconfirmed } from '@/features/plus/unconfirmed';
import { useMyProfile } from '@/features/profile/hooks';

import { fetchLessonsDoneOn, localDateString } from './api';
import { useNow } from './components/StreakRiskBanner';
import { pathLevel, type LessonWithStatus, type UnitWithStatus } from './curriculum';
import { useCurriculum, useStudyCourse } from './hooks';
import { shuffle } from './random';

/**
 * Repaso diario: con el curso terminado, un círculo de 5 lecciones que cambia cada día. Son lecciones del
 * curso que ya hiciste, así que se juegan, se guardan y suman (racha, XP, misiones) como al repetirlas.
 */
export interface DailyLoop {
  /** Código del curso. */
  course: string;
  /** Día local al que corresponde (AAAA-MM-DD). */
  day: string;
  lessons: LessonWithStatus[];
  /** Cuáles ya hiciste hoy. */
  done: ReadonlySet<string>;
  /** La que toca; ausente con las 5 hechas o mientras no se sabe cuáles hiciste. */
  current?: LessonWithStatus;
  /** Las 5 hechas y guardadas en el servidor: el cofre se puede abrir. */
  saved: boolean;
}

/** ¿No queda ninguna lección por hacer desde el nivel donde empezaste? */
export function courseFinished(units: readonly UnitWithStatus[], startLevel: string): boolean {
  const { level } = pathLevel(units, startLevel);
  const last = units.filter((u) => u.level === level);
  return last.length > 0 && last.every((u) => u.completedCount >= u.lessons.length);
}

const dayNumber = (day: string) => Math.floor(Date.parse(`${day}T00:00:00Z`) / 86_400_000);

/**
 * Las lecciones de un día. El curso se parte en 5 tramos y sale una de cada uno: cada día toca todo el
 * curso. Dentro de su tramo ninguna se repite hasta que salieron todas, y ahí se vuelve a mezclar. Es la
 * misma cuenta en cualquier teléfono.
 */
export function dailyLessons<L extends { id: string }>(
  lessons: readonly L[],
  day: string,
  seed: string,
): L[] {
  const size = Math.min(DAILY_LOOP.lessons, lessons.length);
  const today = dayNumber(day);
  return Array.from({ length: size }, (_, i) => {
    const part = lessons.slice(
      Math.floor((i * lessons.length) / size),
      Math.floor(((i + 1) * lessons.length) / size),
    );
    const round = Math.floor(today / part.length);
    return shuffle(part, `${seed}:${i}:${round}`)[today % part.length]!;
  });
}

/** El repaso diario del curso que estudias; null si todavía te quedan lecciones por hacer. */
export function useDailyLoop(): DailyLoop | null {
  const day = localDateString(useNow());
  const userId = useAuth().session?.user.id;
  const course = useStudyCourse()?.code;
  const profileLevel = useMyProfile().data?.profile.start_level;
  const startLevel = useLanguageStartLevel() ?? profileLevel ?? 'A1';
  const units = useCurriculum().data?.units;

  const lessons = useMemo(() => {
    if (!units || !course || !courseFinished(units, startLevel)) return null;
    const completed = units.flatMap((u) => u.lessons).filter((l) => l.status === 'completed');
    return dailyLessons(completed, day, course);
  }, [units, course, startLevel, day]);

  const saved = useQuery({
    queryKey: ['learning', 'done-on', userId ?? 'anonymous', day] as const,
    queryFn: () => fetchLessonsDoneOn(userId!, day),
    enabled: Boolean(userId && lessons),
  });
  // Las que terminaste y todavía se están guardando (un texto: el selector tiene que ser estable).
  const saving = useUnconfirmed((all) =>
    all
      .filter(
        (e) =>
          e.userId === userId &&
          e.lessonId !== null &&
          e.startedAt !== null &&
          e.state !== 'rejected' &&
          localDateString(new Date(e.startedAt)) === day,
      )
      .map((e) => e.lessonId)
      .join(','),
  );

  // Sin conexión no se sabe cuáles hiciste: se puede jugar igual.
  const known = saved.data !== undefined || saved.isError;
  return useMemo(() => {
    if (!lessons || !course) return null;
    const done = new Set([...(saved.data ?? []), ...saving.split(',')]);
    return {
      course,
      day,
      lessons,
      done: new Set(lessons.filter((l) => done.has(l.id)).map((l) => l.id)),
      current: known ? lessons.find((l) => !done.has(l.id)) : undefined,
      saved: lessons.every((l) => saved.data?.includes(l.id)),
    };
  }, [lessons, course, saved.data, saving, known, day]);
}
