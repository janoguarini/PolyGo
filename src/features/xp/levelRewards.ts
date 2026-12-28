import { keepPreviousData, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';

import { ENERGY_AS_POLYS, MAX_REWARD_LEVEL, levelReward } from '@shared/levelRewards';

import { useAuth } from '@/features/auth/AuthProvider';
import { cosmeticKeys } from '@/features/cosmetics/api';
import { energyKeys } from '@/features/plus/api';
import { polysKeys } from '@/features/polys/api';
import { callPendingRpc, isMissingRpc } from '@/lib/pendingRpc';

import { useXp } from './api';
import { LEVEL_STAGES, levelStage } from './levelStage';
import { xpPreview } from './previewGate';
import { LEVEL_TITLES } from './titles';

/** Respuesta de sync_level_rewards (20270412120000_level_rewards). */
export interface LevelRewardsSync {
  /** Hasta qué nivel no se pagaron Polys ni energía, por ser anterior a los premios. */
  legacy_level: number;
  granted: { level: number; polys: number; energy: boolean; item: string | null }[];
}

/** null = la base todavía no tiene los premios: la app muestra el camino sin prometerlos. */
export async function syncLevelRewards(): Promise<LevelRewardsSync | null> {
  try {
    return await callPendingRpc<LevelRewardsSync>('sync_level_rewards');
  } catch (error) {
    if (isMissingRpc(error)) return null;
    throw error;
  }
}

const levelRewardKeys = {
  /** Con el nivel en la clave: se pide de nuevo recién cuando sync_xp ya guardó el nivel nuevo. */
  sync: (userId: string, level: number) => ['level-rewards', userId, level] as const,
};

export interface LevelRewardsInfo {
  /** Los premios existen en la base: se pueden mostrar. */
  available: boolean;
  legacyLevel: number;
}

function useServerLevelRewards(): LevelRewardsInfo {
  const userId = useAuth().session?.user.id;
  const level = useXp().data?.level;
  const query = useQuery({
    queryKey: levelRewardKeys.sync(userId ?? 'anonymous', level ?? 0),
    queryFn: syncLevelRewards,
    enabled: Boolean(userId && level),
    staleTime: 5 * 60_000,
    placeholderData: keepPreviousData,
  });
  return { available: Boolean(query.data), legacyLevel: query.data?.legacy_level ?? 1 };
}

const PREVIEW_INFO: LevelRewardsInfo = { available: true, legacyLevel: 1 };
/** Premios por nivel del jugador (con PREVIEW, de ejemplo y sin llamar a la base). */
export const useLevelRewards: () => LevelRewardsInfo = xpPreview
  ? () => PREVIEW_INFO
  : useServerLevelRewards;

/** En el layout raíz: cuando la base entrega un premio, refresca Polys, energía e inventario. */
export function useRefreshOnLevelReward() {
  const qc = useQueryClient();
  const userId = useAuth().session?.user.id;
  useEffect(() => {
    if (!userId) return;
    return qc.getQueryCache().subscribe((event) => {
      if (event.type !== 'updated' || event.action.type !== 'success') return;
      if (event.query.queryKey[0] !== 'level-rewards') return;
      const data = event.query.state.data as LevelRewardsSync | null | undefined;
      if (!data?.granted.length) return;
      void qc.invalidateQueries({ queryKey: polysKeys.wallet(userId) });
      void qc.invalidateQueries({ queryKey: energyKeys.state(userId) });
      void qc.invalidateQueries({ queryKey: cosmeticKeys.owned(userId) });
    });
  }, [qc, userId]);
}

export type Prize =
  | { kind: 'badge'; level: number; feature: 'wings' | 'crown' | 'color' }
  | { kind: 'title'; title: string }
  | { kind: 'item'; id: string }
  | { kind: 'energy' }
  | { kind: 'polys'; amount: number };

const sum = (prizes: Prize[]) =>
  prizes.reduce((n, p) => (p.kind === 'polys' ? n + p.amount : n), 0);

/**
 * Todo lo que da llegar a `level`, de lo más vistoso a lo menos. `rewards: false` (la base sin premios)
 * deja sólo lo que sale del nivel: el rombo y el título.
 */
export function levelPrizes(level: number, opts: { rewards: boolean; plus: boolean }): Prize[] {
  const prizes: Prize[] = [];
  const stage = LEVEL_STAGES.find((s) => s.minLevel === level);
  if (stage && level > 1) {
    const before = levelStage(level - 1);
    const feature =
      stage.crown && !before.crown ? 'crown' : stage.wings && !before.wings ? 'wings' : 'color';
    prizes.push({ kind: 'badge', level, feature });
  }
  const title = level > 1 ? LEVEL_TITLES.find((t) => t.minLevel === level) : undefined;
  if (title) prizes.push({ kind: 'title', title: title.title });
  if (!opts.rewards) return prizes;
  const reward = levelReward(level);
  if (reward.item) prizes.push({ kind: 'item', id: reward.item });
  if (reward.energy && !opts.plus) prizes.push({ kind: 'energy' });
  const polys = reward.polys + (reward.energy && opts.plus ? ENERGY_AS_POLYS : 0);
  if (polys) prizes.push({ kind: 'polys', amount: polys });
  return prizes;
}

/** Lo que se ganó al pasar de `from` a `to` (puede haber saltado varios niveles): Polys sumados. */
export function prizesBetween(
  from: number,
  to: number,
  opts: { rewards: boolean; plus: boolean },
): Prize[] {
  const all: Prize[] = [];
  for (let l = from + 1; l <= Math.min(to, MAX_REWARD_LEVEL); l++)
    all.push(...levelPrizes(l, opts));
  // El rombo no se repite como premio: es el protagonista de la pantalla.
  const rest: Prize[] = all.filter(
    (p) => p.kind !== 'polys' && p.kind !== 'energy' && p.kind !== 'badge',
  );
  if (all.some((p) => p.kind === 'energy')) rest.push({ kind: 'energy' });
  const polys = sum(all);
  if (polys) rest.push({ kind: 'polys', amount: polys });
  return rest;
}

/** Próximo nivel en el que cambia el rombo (null: ya es el último). */
export function nextStageLevel(level: number): number | null {
  return LEVEL_STAGES.find((s) => s.minLevel > level)?.minLevel ?? null;
}
