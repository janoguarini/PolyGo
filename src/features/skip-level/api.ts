import type { Exercise } from '@shared/exercises';

import { parseExercise } from '@/features/learning/schema';
import { requireSupabase } from '@/lib/supabase';

import { SKIP_TYPES } from './questions';

/** Ejercicios de las lecciones de las que sale la prueba (sólo los tipos que se usan). */
export async function fetchSkipExercises(lessonIds: readonly string[]): Promise<Exercise[]> {
  const { data, error } = await requireSupabase()
    .from('exercises')
    .select('*')
    .in('lesson_id', [...lessonIds])
    .in('type', [...SKIP_TYPES])
    .order('id');
  if (error) throw error;
  return data.map((row) => parseExercise(row, []));
}
