import {
  ACHIEVEMENT_FAMILIES,
  type AchievementFamilyDef,
  type AchievementTier,
} from '@shared/achievements';
import { POLYS } from '@shared/polys';
import { TIERS, type TierId } from '@shared/ranking';

import type { Achievement } from './api';

/** Un logro (familia) de una persona: hasta qué nivel llegó y, si es mío, cuánto llevo. */
export interface Medal {
  family: AchievementFamilyDef;
  /** Niveles desbloqueados (0 = ninguno). */
  level: number;
  /** Próximo nivel; null si ya está completo. */
  next: AchievementTier | null;
  /** Cuánto lleva; null en el perfil de otro (el servidor sólo dice qué niveles tiene). */
  value: number | null;
  /** Cuándo desbloqueó cada nivel, en orden; null los que faltan. */
  dates: (string | null)[];
}

export type MyMedal = Medal & { value: number };

/**
 * «Objetivo cumplido» no se muestra más (1.1.0): ni en los perfiles ni como logro nuevo. La base lo sigue
 * dando y las versiones anteriores lo muestran, por eso sigue en el catálogo compartido.
 */
const RETIRED = ACHIEVEMENT_FAMILIES.find((f) => f.metric === 'goal_days')!;
const SHOWN = ACHIEVEMENT_FAMILIES.filter((f) => f !== RETIRED);

/** Los logros recién desbloqueados que se muestran. */
export const shownUnlocks = <T extends { id: string }>(unlocked: readonly T[] | undefined): T[] =>
  (unlocked ?? []).filter((a) => familyOfAchievement(a.id) !== RETIRED);

/** El mismo, cuando sólo llega su nombre en español (actividad de amigos). */
export const isRetiredTitle = (title: string) => title.startsWith(RETIRED.title);

const familyByTier = new Map(
  ACHIEVEMENT_FAMILIES.flatMap((family) => family.tiers.map((tier) => [tier.id, family] as const)),
);

export const familyOfAchievement = (id: string) => familyByTier.get(id) ?? null;

/** Escalador: cada nivel es un rango, y el primero ya es Plata. */
export const isRankFamily = (family: Pick<AchievementFamilyDef, 'icon'>) => family.icon === 'gem';

/** El aro de un nivel, en la escalera de Ranked (1 = Bronce… 8 = Gran Maestro). */
export function ringOf(
  family: Pick<AchievementFamilyDef, 'icon'>,
  level: number,
): TierId | 'locked' {
  if (level <= 0) return 'locked';
  const index = level - 1 + (isRankFamily(family) ? 1 : 0);
  return TIERS[Math.min(index, TIERS.length - 1)]!.id;
}

/** Polys que paga llegar a un nivel (shared/polys.ts, la misma cuenta que poly_earnings en la base). */
export const levelPolys = (level: number) =>
  Math.min(level * POLYS.achievement.perLevel, POLYS.achievement.max);

/**
 * Agrupa los niveles (filas de get_my_achievements) por logro, en el orden del catálogo. La base recorta
 * el progreso en la meta de cada fila: cuánto llevo de verdad está en la última.
 */
export function myMedals(achievements: readonly Achievement[]): MyMedal[] {
  const byId = new Map(achievements.map((a) => [a.id, a]));
  return SHOWN.flatMap((family) => {
    const rows = family.tiers.map((tier) => byId.get(tier.id));
    if (rows.every((r) => !r)) return [];
    const level = rows.filter((r) => r?.unlockedAt).length;
    return [
      {
        family,
        level,
        next: family.tiers.find((_, i) => !rows[i]?.unlockedAt) ?? null,
        value: Math.max(0, ...rows.map((r) => r?.progress ?? 0)),
        dates: rows.map((r) => r?.unlockedAt ?? null),
      },
    ];
  });
}

/** Los logros de otro jugador, con los que todavía no tiene en nivel 0. */
export function theirMedals(unlocked: readonly { id: string; unlocked_at: string }[]): Medal[] {
  const dates = new Map(unlocked.map((a) => [a.id, a.unlocked_at]));
  return SHOWN.map((family) => ({
    family,
    level: family.tiers.filter((t) => dates.has(t.id)).length,
    next: family.tiers.find((t) => !dates.has(t.id)) ?? null,
    value: null,
    dates: family.tiers.map((t) => dates.get(t.id) ?? null),
  }));
}

export const earnedCount = (medals: readonly Medal[]) => medals.filter((m) => m.level > 0).length;

/** 0..1 hacia la próxima meta (1 si está completo). */
export const nearness = (m: Medal) => (m.next ? Math.min(1, (m.value ?? 0) / m.next.threshold) : 1);

/**
 * El que tengo más cerca. Escalador no cuenta: su meta es ELO, no cantidad. Sin avance en nada, Erudito
 * (hacer la primera lección); null si no queda ninguno.
 */
export function nearestMedal(medals: readonly MyMedal[]): MyMedal | null {
  const open = medals.filter((m) => m.next && !isRankFamily(m.family));
  const [best] = open.filter((m) => m.value > 0).sort((a, b) => nearness(b) - nearness(a));
  return best ?? open.find((m) => m.family.metric === 'lessons_completed') ?? null;
}

/** Las de nivel más alto; si no alcanzan, se completa con las bloqueadas más cercanas. */
export const topMedals = <T extends Medal>(medals: readonly T[], count: number): T[] =>
  [...medals].sort((a, b) => b.level - a.level || rankLocked(b) - rankLocked(a)).slice(0, count);
const rankLocked = (m: Medal) => (m.level === 0 ? nearness(m) : 0);

/** «Ver todos», en el mío: primero las más cercanas, después las completas y al final las sin empezar. */
export const byNearness = <T extends Medal>(medals: readonly T[]): T[] => {
  const key = (m: Medal) => (!m.next ? 0 : m.value ? nearness(m) : -1);
  return [...medals].sort((a, b) => key(b) - key(a));
};

/** «Ver todos», en el de otro: primero las de nivel más alto. */
export const byLevel = <T extends Medal>(medals: readonly T[]): T[] => topMedals(medals, Infinity);
