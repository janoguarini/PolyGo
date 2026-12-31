/**
 * Recompensas de catálogo por progresión (no se venden). Fuente única: la base las replica en
 * public.cosmetic_reward_rules() (supabase/migrations/20270121120000_catalog_rewards.sql) y un test compara
 * ambos lados. Agregar un idioma, un nivel o un hito = agregar una fila acá y en la función.
 *
 * - Racha: según la MEJOR racha de la vida que calcula el servidor (achievement_metrics, la misma de los
 *   hitos de Polys, que no cambian). Se entregan una vez (user_cosmetics: PK usuario + ítem).
 * - Idioma: llegar a COURSE_SKIN_TIER (Diamante) en el Ranked de ese idioma; cuenta el mejor rating, así
 *   que bajar después no la quita (20270508120000).
 *   Apps 1.0.x: UNITS_PER_LEVEL (12) unidades publicadas del nivel en UN mismo curso, cada una con todas sus
 *   lecciones terminadas (como claim_share_reward). Un idioma puede tener varios cursos (inglés desde
 *   es/pt/it/fr): mezclar unidades de cursos distintos no suma. Si el nivel tiene más de 12 (Francés A2
 *   tiene 13), alcanzan 12 cualesquiera: la meta es igual para todos (20270212120000). Elegir o empezar
 *   un curso no alcanza.
 * - Temporada: por el RANGO FINAL al cerrar la temporada (close_season), nunca durante.
 */
import type { TierId } from './ranking';

export const STREAK_FRAME_REWARDS = [
  { item: 'frame_streak_30', days: 30 },
  { item: 'frame_streak_100', days: 100 },
  { item: 'frame_streak_365', days: 365 },
] as const;

/** Rango que da el avatar de cada idioma. */
export const COURSE_SKIN_TIER = 'diamond' satisfies TierId;

/** `level`: sólo para la regla de las apps 1.0.x (12 unidades de ese nivel). */
export const COURSE_SKIN_REWARDS = [
  { item: 'skin-french', language: 'fr', level: 'A2' },
  { item: 'skin-british', language: 'en', level: 'B2' },
  { item: 'skin-italian', language: 'it', level: 'A2' },
  { item: 'skin-chinese', language: 'zh', level: 'A2' },
  { item: 'skin-portuguese', language: 'pt', level: 'A2' },
  { item: 'skin-spanish', language: 'es', level: 'A2' },
  // Alemán (oculto hasta que una versión de la app lo habilite: visibleCosmetics no la muestra antes).
  { item: 'skin-german', language: 'de', level: 'A2' },
  // Japonés (oculto como el alemán).
  { item: 'skin-japanese', language: 'ja', level: 'A2' },
] as const;

/**
 * Exclusivos del cofre del Coach, por número de cofre de la persona. Los entrega la base (public.coach_rewards,
 * 20270504120000); acá, para decir en Personalizar cómo se consigue cada uno. Un test compara ambos lados.
 */
export const COACH_CHEST_REWARDS = [
  { chest: 1, item: 'frame_coach_week_1' },
  { chest: 4, item: 'bg_coach_sunrise' },
  { chest: 8, item: 'skin-coach' },
  { chest: 12, item: 'bg_coach_harbor' },
  { chest: 16, item: 'frame_coach_wave' },
  { chest: 20, item: 'skin-astronaut' },
  { chest: 24, item: 'bg_coach_moon' },
] as const;

/** Unidades que pide la regla de las apps 1.0.x (espejo de la base). */
export const UNITS_PER_LEVEL = 12;

/** Insignias de temporada (además de las de invitaciones de shared/referrals.ts). */
export const SEASON_BADGES = ['season_1_gold', 'season_1_diamond', 'season_1_grandmaster'] as const;
export type SeasonBadgeId = (typeof SEASON_BADGES)[number];

/**
 * Premios de la Temporada 1 por rango FINAL: se toma la fila de mayor rango alcanzado al cierre.
 * Oro, Platino y Esmeralda → Oro; Diamante y Maestro → Diamante; Gran Maestro → Gran Maestro.
 * Debajo de Oro, nada.
 */
export const SEASON_1_REWARDS: readonly {
  minTier: TierId;
  items: string[];
  badge: SeasonBadgeId;
}[] = [
  { minTier: 'gold', items: ['frame_season_1'], badge: 'season_1_gold' },
  { minTier: 'diamond', items: ['frame_season_1'], badge: 'season_1_diamond' },
  { minTier: 'grandmaster', items: ['frame_season_1'], badge: 'season_1_grandmaster' },
];

export const STREAK_DAYS_FOR = (item: string): number | undefined =>
  STREAK_FRAME_REWARDS.find((r) => r.item === item)?.days;

/** Con cuántas semanas terminadas con el Coach se consigue. */
export const COACH_WEEKS_FOR = (item: string): number | undefined =>
  COACH_CHEST_REWARDS.find((r) => r.item === item)?.chest;

export const COURSE_FOR = (item: string): { language: string } | undefined =>
  COURSE_SKIN_REWARDS.find((r) => r.item === item);
