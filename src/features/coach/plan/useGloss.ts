import { useQuery } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';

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

/** Cuánto espera el motivo a que el curso conteste; después se dice lo que haya. */
const KNOWN_WAIT_MS = 1500;

/** ¿Está en el curso, o es de su idioma? Mira las palabras, lo que significan y sus ejemplos. */
async function fetchIsWord(target: string, word: string): Promise<boolean> {
  const inside = ['translation_es', 'example_en', 'example_es'].map((c) => `${c}.ilike.*${word}*`);
  const { data, error } = await requireSupabase()
    .from('words')
    .select('text, translation_es, example_en, example_es')
    .eq('language_code', target)
    .or([`text.ilike.*${word}*`, ...inside].join(','))
    .limit(200);
  if (error) throw error;
  const whole = new RegExp(`(^|[^\\p{L}])${word}([^\\p{L}]|$)`, 'iu');
  // Con el tope lleno puede haber quedado afuera: se toma por palabra.
  return (
    data.length === 200 ||
    data.some((w) =>
      [w.text, w.translation_es, w.example_en, w.example_es].some((x) => x && whole.test(x)),
    )
  );
}

/**
 * Para decir «se escribe…» hace falta saber que lo que puso no es una palabra. `known`: undefined mientras no se
 * sabe o sin conexión. `settled`: ya no hay nada que esperar.
 */
export function useIsWord(
  target: string,
  word: string | null,
): { known: boolean | undefined; settled: boolean } {
  const { data, isError } = useQuery({
    queryKey: ['coach', 'is-word', target, word],
    queryFn: () => fetchIsWord(target, word!),
    enabled: word !== null,
    staleTime: Infinity,
    retry: 0,
  });
  const [late, setLate] = useState(false);
  useEffect(() => {
    if (word === null) return;
    const timer = setTimeout(() => setLate(true), KNOWN_WAIT_MS);
    return () => clearTimeout(timer);
  }, [word]);
  return { known: data, settled: word === null || data !== undefined || isError || late };
}
