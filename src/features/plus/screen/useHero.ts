import { useEffect, useState } from 'react';

import { useCoachHome } from '@/features/coach/plan/api';

import { pickHero, type Hero, type HeroInput } from './hero';

/** Lo que se espera al Coach; después se elige con lo que haya. */
const WAIT_MS = 1200;

/**
 * El caso de la tarjeta, elegido una sola vez: lo que llegue después no la cambia. null: todavía no se sabe
 * y la tarjeta guarda su lugar. `coach` definido: el de ejemplo del panel interno.
 */
export function useHero({
  source,
  missed,
  energy,
  ready,
  coach,
}: Pick<HeroInput, 'source' | 'missed'> & {
  energy: number | null;
  ready: boolean;
  coach: HeroInput['coach'] | undefined;
}): Hero | null {
  const home = useCoachHome();
  const [late, setLate] = useState(false);
  const [hero, setHero] = useState<Hero | null>(null);
  useEffect(() => {
    const timer = setTimeout(() => setLate(true), WAIT_MS);
    return () => clearTimeout(timer);
  }, []);
  const settled = ready && (coach !== undefined || home.data !== undefined || !home.isLoading);
  if (!hero && energy !== null && (settled || late))
    setHero(
      pickHero({
        source,
        missed,
        energy,
        coach: coach !== undefined ? coach : (home.data ?? home.known ?? null),
      }),
    );
  return hero;
}
