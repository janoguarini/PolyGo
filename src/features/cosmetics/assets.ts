import type { ImageSourcePropType } from 'react-native';

import type { TierId } from '@shared/ranking';
import type { BadgeId } from '@shared/referrals';

/**
 * Arte de la colección de perfil (assets/profile, WebP optimizados desde los PNG originales; ver
 * docs/PROFILE_CUSTOMIZATION.md, "Assets"). Van como assets de Metro (no incrustados en el bundle de
 * JS como los zorros de siempre): son ~1,8 MB y sólo se cargan cuando se muestran.
 *
 * Geometría de los marcos: medida sobre cada imagen (ajuste de círculo al borde interior del aro).
 * `cx`, `cy` = centro del hueco en fracción del ancho/alto; `r` = radio del hueco en fracción del
 * ancho; `aspect` = alto / ancho. El avatar se dibuja centrado en ese hueco y el marco encima; a los
 * marcos de rango se les recortó el disco oscuro del centro, así que todos son transparentes adentro.
 */

/** Las skins las resuelve el componente Avatar del design system. */
export { SKIN_IMAGES } from '@/design-system/skinImages';

export interface FrameArt {
  source: ImageSourcePropType;
  aspect: number;
  cx: number;
  cy: number;
  r: number;
}

const art = (source: ImageSourcePropType, cx: number, cy: number, r: number): FrameArt => ({
  source,
  aspect: 0.9139,
  cx,
  cy,
  r,
});

export const FRAME_ART: Record<string, FrameArt> = {
  frame_leaf: art(
    require('../../../assets/profile/frames/cosmetic/leaf.webp'),
    0.4984,
    0.4506,
    0.3306,
  ),
  frame_stellar: art(
    require('../../../assets/profile/frames/cosmetic/stellar.webp'),
    0.4941,
    0.4868,
    0.3365,
  ),
  frame_crystal: art(
    require('../../../assets/profile/frames/cosmetic/crystal.webp'),
    0.5001,
    0.4679,
    0.3296,
  ),
  frame_elite: art(
    require('../../../assets/profile/frames/cosmetic/elite.webp'),
    0.4996,
    0.4565,
    0.3273,
  ),
  frame_master: art(
    require('../../../assets/profile/frames/cosmetic/master.webp'),
    0.4995,
    0.4865,
    0.2969,
  ),
  frame_plus: art(require('../../../assets/profile/frames/exclusive/plus.webp'), 0.497, 0.5, 0.327),
  // Colección 3: hueco medido con scripts/measure-frame-hole.cjs sobre los PNG limpios.
  frame_diamond: art(
    require('../../../assets/profile/frames/cosmetic/diamond-shop.webp'),
    0.4984,
    0.5034,
    0.2943,
  ),
  frame_referral_legend: art(
    require('../../../assets/profile/frames/exclusive/referral-legend.webp'),
    0.4993,
    0.4997,
    0.3032,
  ),
  frame_event: art(
    require('../../../assets/profile/frames/exclusive/event.webp'),
    0.4996,
    0.5172,
    0.3115,
  ),
  frame_streak_30: art(
    require('../../../assets/profile/frames/exclusive/streak-30.webp'),
    0.4998,
    0.5083,
    0.2971,
  ),
  frame_streak_100: art(
    require('../../../assets/profile/frames/exclusive/streak-100.webp'),
    0.4996,
    0.5234,
    0.2973,
  ),
  frame_streak_365: art(
    require('../../../assets/profile/frames/exclusive/streak-365.webp'),
    0.4991,
    0.5114,
    0.282,
  ),
  frame_season_1: art(
    require('../../../assets/profile/frames/exclusive/season-1.webp'),
    0.4992,
    0.5023,
    0.2833,
  ),
  // Los del cofre del Coach. Medidos a mano: el silbato, la espuma y el timón entran un poco en el hueco y le
  // corren la cuenta a measure-frame-hole.cjs.
  frame_coach_week_1: art(
    require('../../../assets/profile/frames/cosmetic/coach-week-1.webp'),
    0.4986,
    0.4723,
    0.3081,
  ),
  frame_coach_wave: art(
    require('../../../assets/profile/frames/cosmetic/coach-wave.webp'),
    0.4996,
    0.4753,
    0.2908,
  ),
  // Colección 4 y premios de nivel: hueco medido sobre los PNG originales (la espuma de Marea entra un poco).
  frame_sakura: art(
    require('../../../assets/profile/frames/cosmetic/sakura.webp'),
    0.5036,
    0.5036,
    0.314,
  ),
  frame_tide: art(
    require('../../../assets/profile/frames/cosmetic/tide.webp'),
    0.4961,
    0.5027,
    0.3209,
  ),
  frame_flames: art(
    require('../../../assets/profile/frames/cosmetic/flames.webp'),
    0.4995,
    0.4999,
    0.311,
  ),
  frame_level_10: art(
    require('../../../assets/profile/frames/level/level-10.webp'),
    0.5001,
    0.5023,
    0.3102,
  ),
  frame_level_20: art(
    require('../../../assets/profile/frames/level/level-20.webp'),
    0.5003,
    0.5008,
    0.311,
  ),
  frame_level_30: art(
    require('../../../assets/profile/frames/level/level-30.webp'),
    0.5003,
    0.5032,
    0.3125,
  ),
  frame_level_40: art(
    require('../../../assets/profile/frames/level/level-40.webp'),
    0.5005,
    0.4998,
    0.3155,
  ),
  frame_level_50: art(
    require('../../../assets/profile/frames/level/level-50.webp'),
    0.4997,
    0.4991,
    0.314,
  ),
  frame_level_60: art(
    require('../../../assets/profile/frames/level/level-60.webp'),
    0.4997,
    0.4986,
    0.3133,
  ),
  frame_level_70: art(
    require('../../../assets/profile/frames/level/level-70.webp'),
    0.5002,
    0.4999,
    0.2988,
  ),
  frame_level_80: art(
    require('../../../assets/profile/frames/level/level-80.webp'),
    0.4988,
    0.4993,
    0.314,
  ),
  frame_level_90: art(
    require('../../../assets/profile/frames/level/level-90.webp'),
    0.4993,
    0.4998,
    0.295,
  ),
  frame_level_100: art(
    require('../../../assets/profile/frames/level/level-100.webp'),
    0.5,
    0.5045,
    0.2797,
  ),
};

export const RANK_FRAME_ART: Record<TierId, FrameArt> = {
  bronze: art(require('../../../assets/profile/frames/elo/bronze.webp'), 0.4898, 0.4433, 0.3098),
  silver: art(require('../../../assets/profile/frames/elo/silver.webp'), 0.491, 0.4393, 0.307),
  gold: art(require('../../../assets/profile/frames/elo/gold.webp'), 0.4902, 0.4371, 0.3058),
  platinum: art(
    require('../../../assets/profile/frames/elo/platinum.webp'),
    0.4973,
    0.4508,
    0.3082,
  ),
  emerald: art(require('../../../assets/profile/frames/elo/emerald.webp'), 0.4993, 0.4454, 0.2998),
  diamond: art(require('../../../assets/profile/frames/elo/diamond.webp'), 0.5021, 0.4457, 0.2941),
  master: art(require('../../../assets/profile/frames/elo/master.webp'), 0.4997, 0.454, 0.3045),
  grandmaster: art(
    require('../../../assets/profile/frames/elo/grandmaster.webp'),
    0.5,
    0.4781,
    0.2828,
  ),
};

export const BACKGROUND_IMAGES: Record<string, ImageSourcePropType> = {
  bg_mountain: require('../../../assets/profile/backgrounds/mountain.webp'),
  bg_forest: require('../../../assets/profile/backgrounds/forest.webp'),
  bg_aurora: require('../../../assets/profile/backgrounds/aurora.webp'),
  bg_neon: require('../../../assets/profile/backgrounds/neon-city.webp'),
  bg_space: require('../../../assets/profile/backgrounds/space.webp'),
  bg_galaxy: require('../../../assets/profile/backgrounds/galaxy.webp'),
  bg_dimension: require('../../../assets/profile/backgrounds/dimension.webp'),
  bg_temple: require('../../../assets/profile/backgrounds/temple.webp'),
  bg_plus_diamond: require('../../../assets/profile/backgrounds/plus-diamond.webp'),
  bg_beach: require('../../../assets/profile/backgrounds/beach.webp'),
  bg_underwater_city: require('../../../assets/profile/backgrounds/underwater-city.webp'),
  bg_sky_castle: require('../../../assets/profile/backgrounds/sky-castle.webp'),
  // Premios por nivel (shared/levelRewards.ts).
  bg_level_15: require('../../../assets/profile/backgrounds/amethyst.webp'),
  bg_level_25: require('../../../assets/profile/backgrounds/lagoon.webp'),
  bg_level_45: require('../../../assets/profile/backgrounds/ember.webp'),
  bg_level_65: require('../../../assets/profile/backgrounds/jungle.webp'),
  bg_level_85: require('../../../assets/profile/backgrounds/nebula.webp'),
  // Los del cofre del Coach.
  bg_coach_sunrise: require('../../../assets/profile/backgrounds/coach-sunrise.webp'),
  bg_coach_harbor: require('../../../assets/profile/backgrounds/coach-harbor.webp'),
  bg_coach_moon: require('../../../assets/profile/backgrounds/coach-moon.webp'),
};

/**
 * Todas las escenas son panorámicas 3:1. Van a 2172 × 724: la tarjeta en un teléfono 3x mide ~1170 × 710 px,
 * y a 1200 × 400 el arte se estira casi al doble.
 */
export const BACKGROUND_ART_SIZE = { width: 1200, height: 400 } as const;

/**
 * Encuadre de cada escena: el punto (en fracciones del arte) que queda en el centro de la tarjeta y
 * cuánto se acerca. La tarjeta es más angosta que el arte, así que sin esto se ve una franja del
 * medio que a veces no tiene lo mejor. Playa, Ciudad submarina, Castillo y Plus están centrados en el arte.
 */
export const BACKGROUND_FOCUS: Record<string, { x: number; y: number; zoom: number }> = {
  // La aurora (arriba, centro-derecha) con el pico nevado y el reflejo en el lago.
  bg_aurora: { x: 0.6, y: 0.4, zoom: 1 },
  // El pico más alto y el sol del atardecer en el mismo cuadro.
  bg_mountain: { x: 0.64, y: 0.4, zoom: 1 },
  // Los rayos de luz y la cascada.
  bg_forest: { x: 0.6, y: 0.5, zoom: 1.1 },
  // La torre más alta, la luna rosa y el puente.
  bg_neon: { x: 0.69, y: 0.5, zoom: 1 },
  // La galaxia espiral y el planeta gigante juntos.
  bg_space: { x: 0.56, y: 0.45, zoom: 1 },
  // El núcleo de la galaxia, más cerca.
  bg_galaxy: { x: 0.53, y: 0.45, zoom: 1.15 },
  // El portal con la luna y las islas flotantes.
  bg_dimension: { x: 0.66, y: 0.5, zoom: 1 },
  // El templo, la luna y las cascadas.
  bg_temple: { x: 0.54, y: 0.5, zoom: 1 },
  // El cristal grande, en el centro.
  bg_level_15: { x: 0.53, y: 0.5, zoom: 1 },
  // La cascada con la luna.
  bg_level_25: { x: 0.58, y: 0.5, zoom: 1 },
  // El volcán y el río de lava.
  bg_level_45: { x: 0.56, y: 0.5, zoom: 1 },
  // El portal con la luna.
  bg_level_65: { x: 0.53, y: 0.5, zoom: 1 },
  // La cabeza de la ballena, su ojo y la galaxia.
  bg_level_85: { x: 0.62, y: 0.5, zoom: 1 },
  bg_coach_sunrise: { x: 0.655, y: 0.42, zoom: 1 },
  bg_coach_harbor: { x: 0.6, y: 0.42, zoom: 1 },
  bg_coach_moon: { x: 0.66, y: 0.4, zoom: 1 },
};

/** Insignias ilustradas del perfil (assets/profile/badges, 256 × 256). */
export const BADGE_IMAGES: Record<BadgeId, ImageSourcePropType> = {
  recruiter: require('../../../assets/profile/badges/recruiter.webp'),
  ambassador: require('../../../assets/profile/badges/ambassador.webp'),
  elite_inviter: require('../../../assets/profile/badges/elite-inviter.webp'),
  season_1_gold: require('../../../assets/profile/badges/season-1-gold.webp'),
  season_1_diamond: require('../../../assets/profile/badges/season-1-diamond.webp'),
  season_1_grandmaster: require('../../../assets/profile/badges/season-1-grandmaster.webp'),
};
