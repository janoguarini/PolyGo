import type { ImageSourcePropType } from 'react-native';

/**
 * Etapas del emblema de nivel: cada 10 niveles estrena uno, cada vez más grande (alas, corona). Sólo
 * presentación: se deriva del nivel que ya calcula el servidor. No se parecen a los rangos competitivos
 * (Bronce, Plata, Oro…) a propósito: el nivel no es el rango.
 */
export interface LevelStage {
  /** Nivel desde el que rige. */
  minLevel: number;
  /** El emblema completo (640 × 640). El centro del rombo es el centro de la imagen. */
  emblem: ImageSourcePropType;
  /** Sólo el rombo, para tamaños chicos (192 × 192): ahí las alas y la corona taparían el número. */
  gem: ImageSourcePropType;
  /** Ancho del rombo dentro del emblema, en fracción: de ahí sale el tamaño del número. */
  gemWidth: number;
}

export const LEVEL_STAGES: readonly LevelStage[] = [
  {
    minLevel: 1,
    emblem: require('../../../assets/profile/levels/emblem-1.webp'),
    gem: require('../../../assets/profile/levels/gem-1.webp'),
    gemWidth: 0.6,
  },
  {
    minLevel: 10,
    emblem: require('../../../assets/profile/levels/emblem-10.webp'),
    gem: require('../../../assets/profile/levels/gem-10.webp'),
    gemWidth: 0.5,
  },
  {
    minLevel: 20,
    emblem: require('../../../assets/profile/levels/emblem-20.webp'),
    gem: require('../../../assets/profile/levels/gem-20.webp'),
    gemWidth: 0.5,
  },
  {
    minLevel: 30,
    emblem: require('../../../assets/profile/levels/emblem-30.webp'),
    gem: require('../../../assets/profile/levels/gem-30.webp'),
    gemWidth: 0.47,
  },
  {
    minLevel: 40,
    emblem: require('../../../assets/profile/levels/emblem-40.webp'),
    gem: require('../../../assets/profile/levels/gem-40.webp'),
    gemWidth: 0.47,
  },
  {
    minLevel: 50,
    emblem: require('../../../assets/profile/levels/emblem-50.webp'),
    gem: require('../../../assets/profile/levels/gem-50.webp'),
    gemWidth: 0.48,
  },
  {
    minLevel: 60,
    emblem: require('../../../assets/profile/levels/emblem-60.webp'),
    gem: require('../../../assets/profile/levels/gem-60.webp'),
    gemWidth: 0.47,
  },
  {
    minLevel: 70,
    emblem: require('../../../assets/profile/levels/emblem-70.webp'),
    gem: require('../../../assets/profile/levels/gem-70.webp'),
    gemWidth: 0.48,
  },
  {
    minLevel: 80,
    emblem: require('../../../assets/profile/levels/emblem-80.webp'),
    gem: require('../../../assets/profile/levels/gem-80.webp'),
    gemWidth: 0.48,
  },
  {
    minLevel: 90,
    emblem: require('../../../assets/profile/levels/emblem-90.webp'),
    gem: require('../../../assets/profile/levels/gem-90.webp'),
    gemWidth: 0.46,
  },
  {
    minLevel: 100,
    emblem: require('../../../assets/profile/levels/emblem-100.webp'),
    gem: require('../../../assets/profile/levels/gem-100.webp'),
    gemWidth: 0.47,
  },
];

/** Etapa del emblema para un nivel (niveles menores a 1 o no numéricos: la primera). */
export function levelStage(level: number): LevelStage {
  let stage = LEVEL_STAGES[0]!;
  for (const s of LEVEL_STAGES) {
    if (level >= s.minLevel) stage = s;
    else break;
  }
  return stage;
}

/** ¿Llegar a este nivel estrena un emblema? */
export function startsLevelStage(level: number): boolean {
  return level > 1 && LEVEL_STAGES.some((s) => s.minLevel === level);
}
