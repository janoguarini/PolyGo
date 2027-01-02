import { ACHIEVEMENT_FAMILIES, achievementRows } from '@shared/achievements';

import type { Achievement } from '../api';
import {
  byNearness,
  earnedCount,
  familyOfAchievement,
  isRetiredTitle,
  levelPolys,
  myMedals,
  nearestMedal,
  ringOf,
  shownUnlocks,
  theirMedals,
  topMedals,
} from '../families';

/** Simula get_my_achievements para un valor de métrica por familia. */
function mine(values: Record<string, number>, unlockedAt = '2026-10-30T10:00:00Z'): Achievement[] {
  return achievementRows().map((r) => {
    const value = values[r.metric] ?? 0;
    return {
      id: r.id,
      category: r.category,
      title: r.title_es,
      description: r.description_es,
      icon: r.icon,
      threshold: r.threshold,
      progress: Math.min(value, r.threshold),
      unlockedAt: value >= r.threshold ? unlockedAt : null,
    };
  });
}

describe('catálogo compartido', () => {
  it('ids únicos y umbrales crecientes en cada familia', () => {
    const ids = ACHIEVEMENT_FAMILIES.flatMap((f) => f.tiers.map((t) => t.id));
    expect(new Set(ids).size).toBe(ids.length);
    for (const f of ACHIEVEMENT_FAMILIES) {
      const t = f.tiers.map((x) => x.threshold);
      expect([f.metric, t]).toEqual([f.metric, [...t].sort((a, b) => a - b)]);
      expect(new Set(t).size).toBe(t.length);
    }
  });

  it('conserva los ids de los logros que ya existían', () => {
    for (const id of ['first_lesson', 'perfect_lesson', 'golden_25', 'stars_30', 'streak_30']) {
      expect(familyOfAchievement(id)).not.toBeNull();
    }
    for (const id of ['mastered_50', 'placement_done', 'first_win', 'peak_platinum']) {
      expect(familyOfAchievement(id)).not.toBeNull();
    }
  });
});

/** Los números de la muestra. */
const JANITOGAP = {
  wins: 68,
  best_streak_days: 27,
  lessons_completed: 23,
  games_played: 86,
  peak_rating: 828,
  perfect_lessons: 14,
  stars_earned: 64,
  best_win_streak: 9,
  fast_answers: 54,
  words_seen: 58,
  words_mastered: 20,
  reviews_completed: 4,
  goal_days: 0,
};
const names = (medals: { family: { metric: string } }[]) => medals.map((m) => m.family.metric);
const of = (medals: ReturnType<typeof myMedals>, metric: string) =>
  medals.find((m) => m.family.metric === metric)!;

describe('mis medallas', () => {
  it('cuánto llevo sale de la última fila, sin el recorte de cada nivel', () => {
    const wins = of(myMedals(mine(JANITOGAP)), 'wins');
    expect(wins).toMatchObject({ level: 4, value: 68 });
    expect(wins.next?.threshold).toBe(100);
    expect(wins.dates.filter(Boolean)).toHaveLength(4);
  });

  it('cuenta logros, no niveles: 12 de 12', () => {
    const medals = myMedals(mine(JANITOGAP));
    expect([earnedCount(medals), medals.length]).toEqual([12, 12]);
  });

  it('la más cerca es valor / próxima meta, sin contar Escalador ni las completas', () => {
    const medals = myMedals(mine(JANITOGAP));
    expect(nearestMedal(medals)).toMatchObject({
      family: { metric: 'perfect_lessons' },
      value: 14,
    });
    // Escalador a un paso y Repasador completo: ninguno de los dos.
    const other = myMedals(mine({ peak_rating: 1149, reviews_completed: 100, wins: 2 }));
    expect(nearestMedal(other)?.family.metric).toBe('wins');
  });

  it('cuenta nueva, sin avance en nada: Erudito', () => {
    const medals = myMedals(mine({}));
    expect(earnedCount(medals)).toBe(0);
    expect(nearestMedal(medals)).toMatchObject({
      family: { metric: 'lessons_completed' },
      value: 0,
      level: 0,
    });
  });

  it('todo completo: no queda ninguna', () => {
    const all = Object.fromEntries(ACHIEVEMENT_FAMILIES.map((f) => [f.metric, 1e6]));
    const medals = myMedals(mine(all));
    expect(nearestMedal(medals)).toBeNull();
    expect(medals.every((m) => m.next === null)).toBe(true);
  });

  it('las cuatro de nivel más alto; si faltan, las bloqueadas más cercanas', () => {
    expect(names(topMedals(myMedals(mine(JANITOGAP)), 4))).toEqual([
      'wins',
      'best_streak_days',
      'lessons_completed',
      'games_played',
    ]);
    // Una sola ganada; de las bloqueadas, 24 de 25 palabras y 2 de 3 días.
    const few = myMedals(mine({ lessons_completed: 1, words_seen: 24, best_streak_days: 2 }));
    expect(names(topMedals(few, 4)).slice(0, 3)).toEqual([
      'lessons_completed',
      'words_seen',
      'best_streak_days',
    ]);
  });

  it('«Ver todos»: lo más cercano primero, lo completo después y lo sin empezar al final', () => {
    const order = names(
      byNearness(myMedals(mine({ ...JANITOGAP, reviews_completed: 100, wins: 0 }))),
    );
    expect(order[0]).toBe('perfect_lessons');
    expect(order.at(-2)).toBe('reviews_completed');
    expect(order.at(-1)).toBe('wins');
  });
});

describe('«Objetivo cumplido», que ya no se muestra', () => {
  const goal = { id: 'goal_1', unlocked_at: '2026-12-01T12:00:00Z' };

  it('ni en los míos ni en los de otro, aunque lo tenga', () => {
    expect(names(myMedals(mine({ goal_days: 5 })))).not.toContain('goal_days');
    const theirs = theirMedals([goal]);
    expect(names(theirs)).not.toContain('goal_days');
    expect([earnedCount(theirs), theirs.length]).toEqual([0, 12]);
  });

  it('ni como logro nuevo; los demás, sí', () => {
    expect(shownUnlocks([goal, { id: 'first_win' }])).toEqual([{ id: 'first_win' }]);
    expect(shownUnlocks(undefined)).toEqual([]);
  });

  it('ni en la actividad de amigos', () => {
    expect(isRetiredTitle('Objetivo cumplido · Nivel 2')).toBe(true);
    expect(isRetiredTitle('Campeón · Nivel 2')).toBe(false);
  });
});

it('aros: la escalera de Ranked; Escalador empieza en Plata', () => {
  const wins = familyOfAchievement('first_win')!;
  const peak = familyOfAchievement('peak_silver')!;
  expect(ringOf(wins, 0)).toBe('locked');
  expect([1, 2, 3, 4, 5, 6, 7, 8].map((l) => ringOf(wins, l))).toEqual([
    'bronze',
    'silver',
    'gold',
    'platinum',
    'emerald',
    'diamond',
    'master',
    'grandmaster',
  ]);
  // Cada nivel de Escalador lleva el aro de su propio rango.
  expect(peak.tiers.map((t, i) => t.id === `peak_${ringOf(peak, i + 1)}`)).toEqual(
    peak.tiers.map(() => true),
  );
});

it('los Polys de un nivel: 10 por nivel, hasta 50', () => {
  expect([1, 3, 5, 6, 8].map(levelPolys)).toEqual([10, 30, 50, 50, 50]);
});

it('logros de otro: niveles con su fecha, sin cuánto lleva', () => {
  const at = '2026-11-03T12:00:00Z';
  const medals = theirMedals(
    ['first_win', 'wins_10', 'streak_3', 'desconocido'].map((id) => ({ id, unlocked_at: at })),
  );
  expect(medals).toHaveLength(12);
  expect(earnedCount(medals)).toBe(2);
  expect(medals.find((m) => m.family.metric === 'wins')).toMatchObject({
    level: 2,
    value: null,
    dates: [at, at, null, null, null, null],
  });
});
