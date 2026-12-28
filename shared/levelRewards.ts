/**
 * Premios por nivel de XP (2 al 100). Fuente única: la base los replica en public.level_reward()
 * (20270412120000_level_rewards) y supabase/tests/levelRewards.test.mjs compara ambos lados.
 *
 * - Los entrega sólo la base (sync_level_rewards), una vez por nivel; la app nunca dice qué ganó.
 * - Van fuera del presupuesto diario de Polys, como las misiones de amigos.
 * - Todos los niveles dan `LEVEL_POLYS`; cada 10, además, un marco; el siguiente a cada 10 (11, 21,
 *   31…), energía completa; y cinco niveles del medio, un fondo.
 * - Con Plus la energía no se gasta: ese nivel da `ENERGY_AS_POLYS` Polys en su lugar.
 * - Los niveles que el jugador ya tenía al lanzarse dan sus cosméticos, pero no Polys ni energía.
 * - El rombo (levelStage.ts) y los títulos (titles.ts) salen del nivel: no son premios guardados.
 */
export const MAX_REWARD_LEVEL = 100;
export const LEVEL_POLYS = 20;
export const ENERGY_AS_POLYS = 20;

export interface LevelReward {
  polys: number;
  /** Llena la energía. */
  energy: boolean;
  /** Marco o fondo exclusivo (shared/cosmetics.ts, source 'level'). */
  item: string | null;
}

/** Marcos cada 10 niveles y fondos en el medio. */
export const LEVEL_ITEMS: Readonly<Record<number, string>> = {
  10: 'frame_level_10',
  15: 'bg_level_15',
  20: 'frame_level_20',
  25: 'bg_level_25',
  30: 'frame_level_30',
  40: 'frame_level_40',
  45: 'bg_level_45',
  50: 'frame_level_50',
  60: 'frame_level_60',
  65: 'bg_level_65',
  70: 'frame_level_70',
  80: 'frame_level_80',
  85: 'bg_level_85',
  90: 'frame_level_90',
  100: 'frame_level_100',
};

const NONE: LevelReward = { polys: 0, energy: false, item: null };

/** Lo que da llegar a `level`. */
export function levelReward(level: number): LevelReward {
  if (!Number.isInteger(level) || level < 2 || level > MAX_REWARD_LEVEL) return NONE;
  return {
    polys: LEVEL_POLYS,
    energy: level > 10 && level % 10 === 1,
    item: LEVEL_ITEMS[level] ?? null,
  };
}

/** Nivel que entrega un cosmético (undefined si no es un premio de nivel). */
export function levelForItem(id: string): number | undefined {
  const entry = Object.entries(LEVEL_ITEMS).find(([, item]) => item === id);
  return entry ? Number(entry[0]) : undefined;
}
