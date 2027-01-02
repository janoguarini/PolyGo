import type { AchievementFamilyDef } from '@shared/achievements';

import { useStarChests } from '@/features/starChests/api';
import { useLocale, useStrings } from '@/i18n';

import { isRankFamily, levelPolys, ringOf, type Medal } from './families';
import { medalStrings } from './medalStrings';
import { achievementStrings } from './strings';

/** Los textos de una medalla, en el idioma de la app. */
export function useMedalText() {
  const t = useStrings(medalStrings);
  const a = useStrings(achievementStrings);
  const format = new Intl.NumberFormat(useLocale());
  // Desde el primer cofre abierto, Coleccionista no paga Polys: los pagan ellos. Hasta ahí sí, igual que la
  // base (20270521120000_collector_first_chest).
  const chests = Boolean(useStarChests().data?.opened.length);
  const inChests = (m: Medal) => chests && m.family.metric === 'stars_earned';
  const number = (n: number) => format.format(n);
  const amount = (family: AchievementFamilyDef, n: number) =>
    t.amount[family.metric]?.(n, number(n)) ?? number(n);
  /** Lo que hizo: en la mía, el número real; en la de otro, la meta de su nivel. */
  const what = (m: Medal) =>
    amount(m.family, m.value ?? m.family.tiers[m.level - 1]?.threshold ?? 0);
  const ringId = (family: AchievementFamilyDef, level: number) => {
    const ring = ringOf(family, level);
    return ring === 'locked' ? 'bronze' : ring;
  };
  return {
    number,
    amount,
    what,
    ringId,
    title: (family: AchievementFamilyDef) => a.familyTitle(family),
    /** Debajo de la medalla: «68 victorias», «Rango Oro»; sin nivel, cuánto lleva o «Todavía no». */
    got: (m: Medal) => {
      if (m.level === 0)
        return m.value !== null && m.next
          ? t.of(number(m.value), number(m.next.threshold))
          : t.notYet;
      return isRankFamily(m.family) ? t.rank(ringId(m.family, m.level)) : what(m);
    },
    inChests,
    /** Polys del próximo nivel. */
    reward: (m: Medal) => (m.next && !inChests(m) ? levelPolys(m.level + 1) : 0),
  };
}
