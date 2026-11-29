import type { PolyReason } from '@shared/polys';
import type { PolyBucket } from '@shared/polysDaily';

import { track } from '@/lib/analytics';

import type { PolyGrant } from './api';
import type { PolyDailyBuckets } from './daily';

/**
 * Eventos de la economía v2 para PostHog (docs/POLYS_ECONOMY_V2_DESIGN.md §9). Sólo números y
 * nombres de categoría: nunca refs (ids de lecciones o partidas) ni datos personales. La fuente de
 * verdad sigue siendo la base (admin_economy); esto sirve para cruzar con el resto del embudo.
 */

const BUCKET_OF: Partial<Record<PolyReason, PolyBucket>> = {
  lesson: 'lessons',
  review: 'lessons',
  ranked_match: 'ranked',
  mission: 'missions',
};

/** Suma lo acreditado en una sincronización por categoría (outside = cofre, hitos, etc.). */
export function polysEarnedProps(
  grants: PolyGrant[],
  daily: PolyDailyBuckets,
): Record<string, number> {
  const sums = { lessons: 0, ranked: 0, missions: 0, outside: 0 };
  for (const g of grants) sums[BUCKET_OF[g.reason] ?? 'outside'] += g.amount;
  return {
    ...sums,
    amount: sums.lessons + sums.ranked + sums.missions + sums.outside,
    day_lessons: daily.lessons.earned,
    day_ranked: daily.ranked.earned,
    day_missions: daily.missions.earned,
    day_total: daily.total.earned,
  };
}

/** Sólo con la economía v2 (hay `daily`): polys_earned por sincronización y daily_cap_reached por tope. */
export function trackPolysSync(
  fresh: PolyGrant[],
  daily: PolyDailyBuckets | undefined,
  capped: PolyBucket[],
): void {
  if (!daily) return;
  if (fresh.length) track('polys_earned', polysEarnedProps(fresh, daily));
  for (const bucket of capped) {
    track('daily_cap_reached', { bucket, day_total: daily.total.earned });
  }
}
