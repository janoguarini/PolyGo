import type { TierId } from './ranking';

type Language = 'es' | 'en' | 'pt-BR' | 'it' | 'fr';

/** Nombres de rango en cada idioma: los usan la app y los avisos del servidor. */
export const TIER_NAMES: Record<Language, Record<TierId, string>> = {
  es: {
    bronze: 'Bronce',
    silver: 'Plata',
    gold: 'Oro',
    platinum: 'Platino',
    emerald: 'Esmeralda',
    diamond: 'Diamante',
    master: 'Maestro',
    grandmaster: 'Gran Maestro',
  },
  en: {
    bronze: 'Bronze',
    silver: 'Silver',
    gold: 'Gold',
    platinum: 'Platinum',
    emerald: 'Emerald',
    diamond: 'Diamond',
    master: 'Master',
    grandmaster: 'Grandmaster',
  },
  'pt-BR': {
    bronze: 'Bronze',
    silver: 'Prata',
    gold: 'Ouro',
    platinum: 'Platina',
    emerald: 'Esmeralda',
    diamond: 'Diamante',
    master: 'Mestre',
    grandmaster: 'Grão-Mestre',
  },
  it: {
    bronze: 'Bronzo',
    silver: 'Argento',
    gold: 'Oro',
    platinum: 'Platino',
    emerald: 'Smeraldo',
    diamond: 'Diamante',
    master: 'Maestro',
    grandmaster: 'Gran Maestro',
  },
  fr: {
    bronze: 'Bronze',
    silver: 'Argent',
    gold: 'Or',
    platinum: 'Platine',
    emerald: 'Émeraude',
    diamond: 'Diamant',
    master: 'Maître',
    grandmaster: 'Grand Maître',
  },
};
