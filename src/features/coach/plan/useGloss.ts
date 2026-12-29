import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import type { PlanSession } from '@shared/coachPlanService';
import { buildGloss, glossTerms, NO_GLOSS, type Gloss, type GlossRow } from '@shared/coachWhy';

import { requireSupabase } from '@/lib/supabase';

const COLUMNS = 'text, translation_es, accepted_translations';

/** Las palabras del curso que aparecen en esta sesión, por cómo se escriben o por lo que significan. */
async function fetchGloss(target: string, terms: string[]): Promise<GlossRow[]> {
  // «Cocina» y «cocina»: el curso las guarda de una de las dos formas.
  const list = [...new Set(terms.flatMap((t) => [t, t.toLowerCase()]))];
  const words = () => requireSupabase().from('words').select(COLUMNS).eq('language_code', target);
  const found = await Promise.all([
    words().in('text', list).limit(300),
    words().in('translation_es', list).limit(300),
  ]);
  return found.flatMap(({ data, error }) => {
    if (error) throw error;
    return data.map((w) => ({
      text: w.text,
      translation: w.translation_es,
      accepted: w.accepted_translations ?? [],
    }));
  });
}

/** Para explicar un error de vocabulario. Mientras no llega, o sin conexión, el Coach explica menos. */
export function useGloss(session: PlanSession | null): Gloss {
  const terms = useMemo(() => (session ? glossTerms(session.exercises) : []), [session]);
  const target = session?.course.target ?? '';
  const { data } = useQuery({
    queryKey: ['coach', 'gloss', target, terms],
    queryFn: () => fetchGloss(target, terms),
    enabled: terms.length > 0,
    staleTime: Infinity,
    retry: 1,
  });
  return useMemo(() => (data ? buildGloss(data) : NO_GLOSS), [data]);
}
