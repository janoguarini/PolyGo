/**
 * Etapas del rombo de nivel: cada 10 niveles cambia de color y, desde el 20, suma alas y corona. Sólo
 * presentación: se deriva del nivel que ya calcula el servidor. Los colores no se parecen a los de los
 * rangos competitivos (Bronce, Plata, Oro…) a propósito: el nivel no es el rango.
 */
export interface LevelStage {
  /** Nivel desde el que rige. */
  minLevel: number;
  /** Mitad de arriba del rombo (con luz). */
  light: string;
  /** Mitad de abajo. */
  base: string;
  /** Borde y alas. */
  edge: string;
  /** Número (contraste ≥ 4.5:1 con las dos mitades). */
  ink: string;
  wings: boolean;
  crown: boolean;
}

export const LEVEL_STAGES: readonly LevelStage[] = [
  {
    minLevel: 1,
    light: '#FBCB5C',
    base: '#F59E0B',
    edge: '#C4B5FD',
    ink: '#2A0E02',
    wings: false,
    crown: false,
  },
  {
    minLevel: 10,
    light: '#8B4DF0',
    base: '#6D28D9',
    edge: '#FDE68A',
    ink: '#FFFFFF',
    wings: false,
    crown: false,
  },
  {
    minLevel: 20,
    light: '#67E8F9',
    base: '#22B8D3',
    edge: '#FDE68A',
    ink: '#04242E',
    wings: true,
    crown: false,
  },
  {
    minLevel: 30,
    light: '#D6336C',
    base: '#BE185D',
    edge: '#FDE68A',
    ink: '#FFFFFF',
    wings: true,
    crown: true,
  },
  {
    minLevel: 40,
    light: '#D9381E',
    base: '#B91C1C',
    edge: '#FDBA74',
    ink: '#FFFFFF',
    wings: true,
    crown: true,
  },
  {
    minLevel: 50,
    light: '#2B2540',
    base: '#0F0B1E',
    edge: '#F5C542',
    ink: '#FDE68A',
    wings: true,
    crown: true,
  },
  {
    minLevel: 60,
    light: '#34D399',
    base: '#10B981',
    edge: '#FDE68A',
    ink: '#03251A',
    wings: true,
    crown: true,
  },
  {
    minLevel: 70,
    light: '#2F5FD8',
    base: '#1E3FA8',
    edge: '#BFDBFE',
    ink: '#FFFFFF',
    wings: true,
    crown: true,
  },
  {
    minLevel: 80,
    light: '#F0ABFC',
    base: '#D946EF',
    edge: '#FDE68A',
    ink: '#2B0530',
    wings: true,
    crown: true,
  },
  {
    minLevel: 90,
    light: '#FFFFFF',
    base: '#DCE3F5',
    edge: '#F5C542',
    ink: '#1B1140',
    wings: true,
    crown: true,
  },
  {
    minLevel: 100,
    light: '#FDE68A',
    base: '#F5C542',
    edge: '#FFFFFF',
    ink: '#3B1D00',
    wings: true,
    crown: true,
  },
];

/** Etapa del rombo para un nivel (niveles menores a 1 o no numéricos: la primera). */
export function levelStage(level: number): LevelStage {
  let stage = LEVEL_STAGES[0]!;
  for (const s of LEVEL_STAGES) {
    if (level >= s.minLevel) stage = s;
    else break;
  }
  return stage;
}

/** ¿Llegar a este nivel estrena una etapa nueva del rombo? */
export function startsLevelStage(level: number): boolean {
  return level > 1 && LEVEL_STAGES.some((s) => s.minLevel === level);
}
