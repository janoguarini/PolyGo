/**
 * Catálogo de cosméticos: skins (avatares), marcos y fondos del perfil. Fuente única: la base lo
 * replica en public.cosmetic_items (migraciones 20261101025309_polys_shop y
 * 20261222120000_profile_customization) y supabase/tests/shop.test.mjs compara ambos lados. El arte
 * de cada ítem se resuelve en la app (src/features/cosmetics/assets.ts y visuals.ts).
 *
 * Reglas:
 * - Sólo lo que tiene `source: 'polys'` tiene precio. Lo exclusivo (Plus, invitaciones) jamás se
 *   vende, ni por Polys ni por dinero.
 * - `available: false` = falta el arte aprobado: el ítem existe en el catálogo pero no se vende ni se
 *   equipa hasta que llegue (docs/PROFILE_CUSTOMIZATION.md, "Assets faltantes").
 * - `retired: true` = catálogo anterior (dibujado en código): no se vende ni se muestra, pero quien
 *   lo tiene lo conserva y lo puede seguir usando.
 * - Los marcos competitivos no son ítems sueltos: `frame_rank` se dibuja con el tier del ELO real del
 *   jugador (shared/ranking.ts). Nunca se elige un rango: sale del rating.
 */

import { COACH_WEEKS_FOR, COURSE_FOR, STREAK_DAYS_FOR } from './cosmeticRewards';
import { levelForItem } from './levelRewards';
import { VISIBLE_LANGUAGES } from './languages';

export type CosmeticKind = 'skin' | 'frame' | 'background';
export type CosmeticRarity =
  'free' | 'common' | 'rare' | 'epic' | 'legendary' | 'mythic' | 'exclusive' | 'limited';
/** Cómo se consigue. */
export type CosmeticSource =
  | 'free'
  | 'polys'
  | 'season'
  | 'premium'
  | 'plus'
  | 'referral'
  | 'event'
  | 'rank'
  /** Hito de racha (shared/cosmeticRewards.ts). */
  | 'streak'
  /** Nivel de idioma completado (shared/cosmeticRewards.ts). */
  | 'course'
  /** Nivel de XP alcanzado (shared/levelRewards.ts). */
  | 'level'
  /** Cofre de una semana terminada con el Coach (shared/cosmeticRewards.ts). */
  | 'coach';

export interface CosmeticItem {
  id: string;
  kind: CosmeticKind;
  rarity: CosmeticRarity;
  name: string;
  /** Precio en Polys; null = no se vende por Polys. */
  price: number | null;
  source: CosmeticSource;
  /** El arte está aprobado y en la app. */
  available: boolean;
  /** Catálogo anterior: sólo lo ve quien lo tiene. */
  retired: boolean;
}

type Row = readonly [
  id: string,
  kind: CosmeticKind,
  rarity: CosmeticRarity,
  name: string,
  price: number | null,
  source: CosmeticSource,
  flag?: 'missing-art' | 'retired',
];

// Orden = cosmetic_items.position.
const ROWS = [
  // ---------- skins ----------
  ['skin-classic', 'skin', 'free', 'Clásico', null, 'free'],
  ['skin-ninja', 'skin', 'common', 'Ninja', 250, 'polys'],
  ['skin-explorer', 'skin', 'common', 'Explorador', 250, 'polys'],
  ['skin-academic', 'skin', 'rare', 'Académico', 500, 'polys'],
  ['skin-samurai', 'skin', 'epic', 'Samurái', 850, 'polys'],
  ['skin-cyber', 'skin', 'epic', 'Cyber', 850, 'polys'],
  ['skin-guardian', 'skin', 'legendary', 'Guardián', 1300, 'polys'],
  ['skin-omega', 'skin', 'mythic', 'Omega', 2000, 'polys'],
  ['skin-social-explorer', 'skin', 'exclusive', 'Explorador Social', null, 'referral'],
  ['skin-team-legend', 'skin', 'exclusive', 'Leyenda del Equipo', null, 'referral'],
  // ---------- marcos ----------
  ['frame_basic', 'frame', 'free', 'Básico', null, 'free'],
  ['frame_leaf', 'frame', 'common', 'Hoja', 150, 'polys'],
  ['frame_stellar', 'frame', 'common', 'Estelar', 250, 'polys'],
  ['frame_crystal', 'frame', 'rare', 'Cristal', 400, 'polys'],
  ['frame_elite', 'frame', 'epic', 'Élite', 700, 'polys'],
  // 1.300 (aprobado 2026-11-29): mismo escalón que los demás legendarios. Nunca se vendió a 1.100.
  ['frame_diamond', 'frame', 'legendary', 'Diamante', 1300, 'polys'],
  ['frame_master', 'frame', 'legendary', 'Maestro', 1500, 'polys'],
  ['frame_plus', 'frame', 'exclusive', 'PolyGo Plus', null, 'plus'],
  ['frame_referral_legend', 'frame', 'exclusive', 'Leyenda', null, 'referral'],
  ['frame_event', 'frame', 'limited', 'Evento', null, 'event'],
  ['frame_rank', 'frame', 'free', 'Marco de rango', null, 'rank'],
  // ---------- fondos ----------
  ['bg_solid', 'background', 'free', 'Sólido', null, 'free'],
  ['bg_mountain', 'background', 'common', 'Montaña', 150, 'polys'],
  ['bg_forest', 'background', 'common', 'Bosque', 200, 'polys'],
  ['bg_aurora', 'background', 'rare', 'Aurora', 400, 'polys'],
  ['bg_neon', 'background', 'epic', 'Ciudad Neón', 650, 'polys'],
  ['bg_space', 'background', 'epic', 'Espacial', 850, 'polys'],
  // 1.300 (aprobado 2026-11-29), como el marco Diamante. Nunca se vendió a 1.100.
  ['bg_temple', 'background', 'legendary', 'Templo', 1300, 'polys'],
  ['bg_galaxy', 'background', 'legendary', 'Galaxia', 1400, 'polys'],
  ['bg_dimension', 'background', 'mythic', 'Dimensión', 2000, 'polys'],
  // ---------- skins de la colección 2 (posiciones 32–36) ----------
  ['skin-aztec', 'skin', 'epic', 'Azteca', 850, 'polys'],
  ['skin-dragon', 'skin', 'legendary', 'Dragón', 1300, 'polys'],
  ['skin-king', 'skin', 'legendary', 'Rey', 1300, 'polys'],
  ['skin-titan', 'skin', 'mythic', 'Titán', 2000, 'polys'],
  ['skin-diamond', 'skin', 'exclusive', 'Diamante', null, 'plus'],
  // ---------- colección 3: recompensas (posiciones 37–46). No se venden. ----------
  ['skin-french', 'skin', 'exclusive', 'Zorro Francés', null, 'course'],
  ['skin-british', 'skin', 'exclusive', 'Zorro Británico', null, 'course'],
  ['skin-italian', 'skin', 'exclusive', 'Zorro Italiano', null, 'course'],
  ['skin-chinese', 'skin', 'exclusive', 'Zorro Chino', null, 'course'],
  ['skin-portuguese', 'skin', 'exclusive', 'Zorro Portugués', null, 'course'],
  ['frame_streak_30', 'frame', 'exclusive', 'Racha 30', null, 'streak'],
  ['frame_streak_100', 'frame', 'exclusive', 'Racha 100', null, 'streak'],
  ['frame_streak_365', 'frame', 'exclusive', 'Racha 365', null, 'streak'],
  ['frame_season_1', 'frame', 'exclusive', 'Temporada 1', null, 'season'],
  ['bg_plus_diamond', 'background', 'exclusive', 'Plus Diamante', null, 'plus'],
  // Posición 47 (20270212120000_spanish_fox_skin): Español A2, para los que aprenden español.
  ['skin-spanish', 'skin', 'exclusive', 'Zorro Español', null, 'course'],
  // Posición 48 (20270308120000_german_fox_skin): Alemán A2. Oculta mientras el alemán esté oculto.
  ['skin-german', 'skin', 'exclusive', 'Zorro Alemán', null, 'course'],
  // Posición 49 (20270311120000_japanese_fox_skin): Japonés A2. Oculta mientras el japonés esté oculto.
  ['skin-japanese', 'skin', 'exclusive', 'Zorro Japonés', null, 'course'],
  // ---------- premios por nivel de XP (posiciones 50–64; shared/levelRewards.ts). No se venden. ----------
  ['frame_level_10', 'frame', 'exclusive', 'Violeta', null, 'level'],
  ['frame_level_20', 'frame', 'exclusive', 'Turquesa', null, 'level'],
  ['frame_level_30', 'frame', 'exclusive', 'Rosa', null, 'level'],
  ['frame_level_40', 'frame', 'exclusive', 'Rubí', null, 'level'],
  ['frame_level_50', 'frame', 'exclusive', 'Ónix', null, 'level'],
  ['frame_level_60', 'frame', 'exclusive', 'Jade', null, 'level'],
  ['frame_level_70', 'frame', 'exclusive', 'Zafiro', null, 'level'],
  ['frame_level_80', 'frame', 'exclusive', 'Orquídea', null, 'level'],
  ['frame_level_90', 'frame', 'exclusive', 'Perla', null, 'level'],
  ['frame_level_100', 'frame', 'exclusive', 'Políglota', null, 'level'],
  ['bg_level_15', 'background', 'exclusive', 'Amatista', null, 'level'],
  ['bg_level_25', 'background', 'exclusive', 'Laguna', null, 'level'],
  ['bg_level_45', 'background', 'exclusive', 'Brasa', null, 'level'],
  ['bg_level_65', 'background', 'exclusive', 'Jungla', null, 'level'],
  ['bg_level_85', 'background', 'exclusive', 'Nebulosa', null, 'level'],
  // ---------- cofres del Coach (posiciones 65–71; shared/cosmeticRewards.ts). No se venden. ----------
  ['frame_coach_week_1', 'frame', 'exclusive', 'Semana 1', null, 'coach'],
  ['bg_coach_sunrise', 'background', 'exclusive', 'Amanecer', null, 'coach'],
  ['skin-coach', 'skin', 'exclusive', 'Entrenador', null, 'coach'],
  ['bg_coach_harbor', 'background', 'exclusive', 'Puerto', null, 'coach'],
  ['frame_coach_wave', 'frame', 'exclusive', 'Ola', null, 'coach'],
  ['skin-astronaut', 'skin', 'exclusive', 'Astronauta', null, 'coach'],
  ['bg_coach_moon', 'background', 'exclusive', 'Luna', null, 'coach'],
  // ---------- colección 4 (posiciones 72–85; 20270511120000_shop_collection_4). ----------
  ['skin-footballer', 'skin', 'common', 'Futbolista', 250, 'polys'],
  ['skin-dj', 'skin', 'rare', 'DJ', 500, 'polys'],
  ['skin-arctic', 'skin', 'rare', 'Ártico', 500, 'polys'],
  ['skin-pirate', 'skin', 'epic', 'Pirata', 850, 'polys'],
  ['skin-viking', 'skin', 'epic', 'Vikingo', 850, 'polys'],
  // «Cosmonauta»: el Astronauta es el exclusivo del cofre del Coach.
  ['skin-cosmonaut', 'skin', 'epic', 'Cosmonauta', 850, 'polys'],
  ['skin-pharaoh', 'skin', 'legendary', 'Faraón', 1300, 'polys'],
  ['skin-phoenix', 'skin', 'mythic', 'Fénix', 2000, 'polys'],
  ['frame_sakura', 'frame', 'rare', 'Sakura', 400, 'polys'],
  ['frame_tide', 'frame', 'epic', 'Marea', 700, 'polys'],
  ['frame_flames', 'frame', 'legendary', 'Llamas', 1300, 'polys'],
  ['bg_beach', 'background', 'common', 'Playa', 200, 'polys'],
  ['bg_underwater_city', 'background', 'epic', 'Ciudad submarina', 650, 'polys'],
  ['bg_sky_castle', 'background', 'legendary', 'Castillo en las nubes', 1300, 'polys'],
  // ---------- catálogo anterior: retirado, lo conserva quien lo tiene ----------
  ['frame_mint', 'frame', 'common', 'Menta', 150, 'polys', 'retired'],
  ['frame_coral', 'frame', 'common', 'Coral', 150, 'polys', 'retired'],
  ['frame_sky', 'frame', 'common', 'Cielo', 200, 'polys', 'retired'],
  ['frame_sun', 'frame', 'common', 'Sol', 250, 'polys', 'retired'],
  ['frame_sunset', 'frame', 'rare', 'Atardecer', 400, 'polys', 'retired'],
  ['frame_ocean', 'frame', 'rare', 'Océano', 450, 'polys', 'retired'],
  ['frame_aurora', 'frame', 'rare', 'Aurora clásica', 600, 'polys', 'retired'],
  ['frame_galaxy', 'frame', 'epic', 'Galaxia clásica', 1000, 'polys', 'retired'],
  ['frame_fire', 'frame', 'epic', 'Fuego', 1200, 'polys', 'retired'],
  ['frame_crown', 'frame', 'epic', 'Realeza', 1500, 'polys', 'retired'],
  ['frame_legend', 'frame', 'legendary', 'Leyenda de temporada', null, 'season', 'retired'],
  ['frame_founder', 'frame', 'legendary', 'Fundador', null, 'premium', 'retired'],
  ['bg_ocean', 'background', 'common', 'Mar profundo', 200, 'polys', 'retired'],
  ['bg_wine', 'background', 'common', 'Vino', 250, 'polys', 'retired'],
  ['bg_sunset', 'background', 'rare', 'Atardecer clásico', 500, 'polys', 'retired'],
  ['bg_gold', 'background', 'legendary', 'Oro', null, 'season', 'retired'],
] as const satisfies readonly Row[];

export type CosmeticId = (typeof ROWS)[number][0];
export type SkinId = Extract<CosmeticId, `skin-${string}`>;

/** Catálogo completo en orden de presentación. */
export const COSMETICS: readonly (CosmeticItem & { id: CosmeticId })[] = ROWS.map((r) => {
  const row = r as Row;
  return {
    id: r[0],
    kind: row[1],
    rarity: row[2],
    name: row[3],
    price: row[4],
    source: row[5],
    available: row[6] !== 'missing-art',
    retired: row[6] === 'retired',
  };
});

export const RARITY_LABEL: Record<CosmeticRarity, string> = {
  free: 'Gratis',
  common: 'Común',
  rare: 'Rara',
  epic: 'Épica',
  legendary: 'Legendaria',
  mythic: 'Mítica',
  exclusive: 'Exclusiva',
  limited: 'Limitada',
};

export function cosmeticById(id: string | null | undefined): CosmeticItem | undefined {
  return COSMETICS.find((c) => c.id === id);
}

export function isSkinId(id: string | null | undefined): id is SkinId {
  return typeof id === 'string' && id.startsWith('skin-');
}

/**
 * Skin de un idioma que esta versión de la app todavía no muestra (status 'hidden' en
 * shared/languages.ts, como el alemán): no aparece en Personalizar hasta que el idioma se habilite.
 */
export function isHiddenCourseItem(item: Pick<CosmeticItem, 'id' | 'source'>): boolean {
  if (item.source !== 'course') return false;
  const course = COURSE_FOR(item.id);
  return !!course && !VISIBLE_LANGUAGES.some((l) => l.code === course.language);
}

/** Lo que se muestra en Personalizar: lo vigente y, de lo retirado o de un idioma oculto, sólo lo propio. */
export function visibleCosmetics(
  kind: CosmeticKind,
  owned: ReadonlySet<string>,
  /** El Coach nuevo está encendido para esta persona: si no, sus premios no se podrían ganar. */
  coach = false,
): CosmeticItem[] {
  const shown = (c: CosmeticItem) =>
    !c.retired && !isHiddenCourseItem(c) && (c.source !== 'coach' || coach);
  const items = COSMETICS.filter((c) => c.kind === kind && (shown(c) || owned.has(c.id)));
  // Primero lo gratis y lo que se compra; después, lo que sólo se gana.
  return [...items.filter((c) => !isEarnedOnly(c)), ...items.filter(isEarnedOnly)];
}

/** Se gana, no se compra: Plus, invitaciones, eventos, rango o temporada. */
export function isEarnedOnly(item: CosmeticItem): boolean {
  return item.price === null && item.source !== 'free';
}

/** Cómo se consigue un ítem (etiqueta corta). */
export function cosmeticSourceLabel(source: CosmeticSource): string {
  switch (source) {
    case 'free':
      return 'Gratis';
    case 'polys':
      return 'En la tienda';
    case 'season':
      return 'Premio de temporada';
    case 'premium':
      return 'Edición especial';
    case 'plus':
      return 'Exclusivo PolyGo Plus';
    case 'referral':
      return 'Recompensa de invitación';
    case 'event':
      return 'Recompensa de evento';
    case 'rank':
      return 'Progresión competitiva';
    case 'streak':
      return 'Recompensa de racha';
    case 'course':
      return 'Recompensa de idioma';
    case 'level':
      return 'Recompensa de nivel';
    case 'coach':
      return 'Recompensa del Coach';
  }
}

/**
 * «Francés», «Inglés»… para las pistas de las skins de idioma, con el nombre del idioma en el de la
 * interfaz (`names`; por defecto, español): «French», «Inglês»…
 */
export function courseLanguage(
  id: string,
  names: Record<string, string> = LANGUAGE_NAMES_ES,
): string {
  const c = COURSE_FOR(id);
  return c ? (names[c.language] ?? c.language) : '';
}

export const LANGUAGE_NAMES_ES: Record<string, string> = {
  en: 'Inglés',
  fr: 'Francés',
  it: 'Italiano',
  pt: 'Portugués',
  zh: 'Chino',
  es: 'Español',
  de: 'Alemán',
  ja: 'Japonés',
};

/** Requisito de invitaciones de cada premio (shared/referrals.ts lo usa para los hitos). */
export const REFERRAL_ITEM_MILESTONE: Partial<Record<CosmeticId, number>> = {
  'skin-social-explorer': 5,
  'skin-team-legend': 10,
  frame_referral_legend: 10,
};

/** Qué tiene que hacer el jugador para conseguir un ítem que todavía no puede usar. */
export function unlockHint(item: CosmeticItem): string {
  if (!item.available) return 'Arte en producción: llega pronto.';
  switch (item.source) {
    case 'free':
      return 'Disponible para todos.';
    case 'polys':
      return `Desbloquéalo por ${item.price} Polys.`;
    case 'plus':
      return 'Disponible para suscriptores PolyGo Plus.';
    case 'referral': {
      const n = REFERRAL_ITEM_MILESTONE[item.id as CosmeticId] ?? 10;
      return `Invita a ${n} amigos a PolyGo para desbloquearlo.`;
    }
    case 'rank':
      return 'Gana una partida ranked para estrenar tu marco de rango.';
    case 'event':
      return 'Se gana en un evento por tiempo limitado.';
    case 'season':
      return 'Premio por el rango final de una temporada de Ranked.';
    case 'streak':
      return `Alcanza una racha de ${STREAK_DAYS_FOR(item.id) ?? 30} días.`;
    case 'course':
      return `Llega a Diamante en el Ranked de ${courseLanguage(item.id).toLowerCase()}.`;
    case 'level':
      return `Llega al nivel ${levelForItem(item.id) ?? 10}.`;
    case 'coach': {
      const weeks = COACH_WEEKS_FOR(item.id) ?? 1;
      return weeks === 1
        ? 'Termina tu primera semana con el Coach.'
        : `Completa ${weeks} semanas con el Coach.`;
    }
    case 'premium':
      return 'Edición especial.';
  }
}
