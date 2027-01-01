import {
  COSMETICS,
  RARITY_LABEL,
  REFERRAL_ITEM_MILESTONE,
  cosmeticSourceLabel,
  unlockHint,
  type CosmeticId,
  type CosmeticItem,
  type CosmeticKind,
  type CosmeticRarity,
  type CosmeticSource,
} from '@shared/cosmetics';
import { levelForItem } from '@shared/levelRewards';

import { defineStrings } from '@/i18n';

import { COACH_WEEKS_FOR, STREAK_DAYS_FOR } from '@shared/cosmeticRewards';
import { courseLanguage } from '@shared/cosmetics';

import type { CosmeticStatus } from './state';

/** Nombres de los idiomas de los cursos en cada interfaz (las pistas de las skins de idioma). */
const LANGUAGE_NAMES_EN: Record<string, string> = {
  en: 'English',
  fr: 'French',
  it: 'Italian',
  pt: 'Portuguese',
  zh: 'Chinese',
  es: 'Spanish',
  de: 'German',
  ja: 'Japanese',
};
const LANGUAGE_NAMES_PT: Record<string, string> = {
  en: 'Inglês',
  fr: 'Francês',
  it: 'Italiano',
  pt: 'Português',
  zh: 'Chinês',
  es: 'Espanhol',
  de: 'Alemão',
  ja: 'Japonês',
};
const LANGUAGE_NAMES_IT: Record<string, string> = {
  en: 'Inglese',
  fr: 'Francese',
  it: 'Italiano',
  pt: 'Portoghese',
  zh: 'Cinese',
  es: 'Spagnolo',
  de: 'Tedesco',
  ja: 'Giapponese',
};
const LANGUAGE_NAMES_FR: Record<string, string> = {
  en: 'Anglais',
  fr: 'Français',
  it: 'Italien',
  pt: 'Portugais',
  zh: 'Chinois',
  es: 'Espagnol',
  de: 'Allemand',
  ja: 'Japonais',
};
/** «de français», pero «d’anglais» (elisión ante vocal). */
const deFr = (label: string) => (/^[AEIOUÉ]/i.test(label) ? `d’${label}` : `de ${label}`);

/**
 * Textos de los cosméticos. shared/cosmetics.ts es la fuente del catálogo (la base lo replica y un
 * test compara ambos lados): sus nombres quedan en español y acá se traducen por id estable.
 */
const NAMES_EN: Record<CosmeticId, string> = {
  'skin-footballer': 'Footballer',
  'skin-dj': 'DJ',
  'skin-arctic': 'Arctic',
  'skin-pirate': 'Pirate',
  'skin-viking': 'Viking',
  'skin-cosmonaut': 'Cosmonaut',
  'skin-pharaoh': 'Pharaoh',
  'skin-phoenix': 'Phoenix',
  frame_sakura: 'Sakura',
  frame_tide: 'Tide',
  frame_flames: 'Flames',
  bg_beach: 'Beach',
  bg_underwater_city: 'Underwater City',
  bg_sky_castle: 'Sky Castle',
  frame_level_10: 'Violet',
  frame_level_20: 'Turquoise',
  frame_level_30: 'Rose',
  frame_level_40: 'Ruby',
  frame_level_50: 'Onyx',
  frame_level_60: 'Jade',
  frame_level_70: 'Sapphire',
  frame_level_80: 'Orchid',
  frame_level_90: 'Pearl',
  frame_level_100: 'Polyglot',
  bg_level_15: 'Amethyst',
  bg_level_25: 'Lagoon',
  bg_level_45: 'Ember',
  bg_level_65: 'Jungle',
  bg_level_85: 'Nebula',
  frame_coach_week_1: 'Week 1',
  bg_coach_sunrise: 'Sunrise',
  'skin-coach': 'Coach',
  bg_coach_harbor: 'Harbor',
  frame_coach_wave: 'Wave',
  'skin-astronaut': 'Astronaut',
  bg_coach_moon: 'Moon',
  'skin-classic': 'Classic',
  'skin-ninja': 'Ninja',
  'skin-explorer': 'Explorer',
  'skin-academic': 'Scholar',
  'skin-samurai': 'Samurai',
  'skin-cyber': 'Cyber',
  'skin-guardian': 'Guardian',
  'skin-omega': 'Omega',
  'skin-social-explorer': 'Social Explorer',
  'skin-team-legend': 'Team Legend',
  'skin-aztec': 'Aztec',
  'skin-dragon': 'Dragon',
  'skin-king': 'King',
  'skin-titan': 'Titan',
  'skin-diamond': 'Diamond',
  frame_basic: 'Basic',
  frame_leaf: 'Leaf',
  frame_stellar: 'Stellar',
  frame_crystal: 'Crystal',
  frame_elite: 'Elite',
  frame_diamond: 'Diamond',
  frame_master: 'Master',
  frame_plus: 'PolyGo Plus',
  frame_referral_legend: 'Legend',
  frame_event: 'Event',
  frame_rank: 'Rank frame',
  bg_solid: 'Solid',
  bg_mountain: 'Mountain',
  bg_forest: 'Forest',
  bg_aurora: 'Aurora',
  bg_neon: 'Neon City',
  bg_space: 'Space',
  bg_temple: 'Temple',
  bg_galaxy: 'Galaxy',
  bg_dimension: 'Dimension',
  frame_mint: 'Mint',
  frame_coral: 'Coral',
  frame_sky: 'Sky',
  frame_sun: 'Sun',
  frame_sunset: 'Sunset',
  frame_ocean: 'Ocean',
  frame_aurora: 'Classic Aurora',
  frame_galaxy: 'Classic Galaxy',
  frame_fire: 'Fire',
  frame_crown: 'Royalty',
  frame_legend: 'Season Legend',
  frame_founder: 'Founder',
  bg_ocean: 'Deep Sea',
  bg_wine: 'Wine',
  bg_sunset: 'Classic Sunset',
  bg_gold: 'Gold',
  'skin-french': 'French Fox',
  'skin-british': 'British Fox',
  'skin-italian': 'Italian Fox',
  'skin-chinese': 'Chinese Fox',
  'skin-portuguese': 'Portuguese Fox',
  'skin-spanish': 'Spanish Fox',
  'skin-german': 'German Fox',
  'skin-japanese': 'Japanese Fox',
  frame_streak_30: 'Streak 30',
  frame_streak_100: 'Streak 100',
  frame_streak_365: 'Streak 365',
  frame_season_1: 'Season 1',
  bg_plus_diamond: 'Plus Diamond',
};

const NAMES_PT: Record<CosmeticId, string> = {
  'skin-footballer': 'Jogador de Futebol',
  'skin-dj': 'DJ',
  'skin-arctic': 'Ártico',
  'skin-pirate': 'Pirata',
  'skin-viking': 'Viking',
  'skin-cosmonaut': 'Cosmonauta',
  'skin-pharaoh': 'Faraó',
  'skin-phoenix': 'Fênix',
  frame_sakura: 'Sakura',
  frame_tide: 'Maré',
  frame_flames: 'Chamas',
  bg_beach: 'Praia',
  bg_underwater_city: 'Cidade Submarina',
  bg_sky_castle: 'Castelo nas Nuvens',
  frame_level_10: 'Violeta',
  frame_level_20: 'Turquesa',
  frame_level_30: 'Rosa',
  frame_level_40: 'Rubi',
  frame_level_50: 'Ônix',
  frame_level_60: 'Jade',
  frame_level_70: 'Safira',
  frame_level_80: 'Orquídea',
  frame_level_90: 'Pérola',
  frame_level_100: 'Poliglota',
  bg_level_15: 'Ametista',
  bg_level_25: 'Lagoa',
  bg_level_45: 'Brasa',
  bg_level_65: 'Selva',
  bg_level_85: 'Nebulosa',
  frame_coach_week_1: 'Semana 1',
  bg_coach_sunrise: 'Amanhecer',
  'skin-coach': 'Treinador',
  bg_coach_harbor: 'Porto',
  frame_coach_wave: 'Onda',
  'skin-astronaut': 'Astronauta',
  bg_coach_moon: 'Lua',
  'skin-classic': 'Clássico',
  'skin-ninja': 'Ninja',
  'skin-explorer': 'Explorador',
  'skin-academic': 'Acadêmico',
  'skin-samurai': 'Samurai',
  'skin-cyber': 'Cyber',
  'skin-guardian': 'Guardião',
  'skin-omega': 'Ômega',
  'skin-social-explorer': 'Explorador Social',
  'skin-team-legend': 'Lenda da Equipe',
  'skin-aztec': 'Asteca',
  'skin-dragon': 'Dragão',
  'skin-king': 'Rei',
  'skin-titan': 'Titã',
  'skin-diamond': 'Diamante',
  frame_basic: 'Básico',
  frame_leaf: 'Folha',
  frame_stellar: 'Estelar',
  frame_crystal: 'Cristal',
  frame_elite: 'Elite',
  frame_diamond: 'Diamante',
  frame_master: 'Mestre',
  frame_plus: 'PolyGo Plus',
  frame_referral_legend: 'Lenda',
  frame_event: 'Evento',
  frame_rank: 'Moldura de ranking',
  bg_solid: 'Sólido',
  bg_mountain: 'Montanha',
  bg_forest: 'Floresta',
  bg_aurora: 'Aurora',
  bg_neon: 'Cidade Neon',
  bg_space: 'Espaço',
  bg_temple: 'Templo',
  bg_galaxy: 'Galáxia',
  bg_dimension: 'Dimensão',
  frame_mint: 'Menta',
  frame_coral: 'Coral',
  frame_sky: 'Céu',
  frame_sun: 'Sol',
  frame_sunset: 'Pôr do sol',
  frame_ocean: 'Oceano',
  frame_aurora: 'Aurora Clássica',
  frame_galaxy: 'Galáxia Clássica',
  frame_fire: 'Fogo',
  frame_crown: 'Realeza',
  frame_legend: 'Lenda da Temporada',
  frame_founder: 'Fundador',
  bg_ocean: 'Mar Profundo',
  bg_wine: 'Vinho',
  bg_sunset: 'Pôr do Sol Clássico',
  bg_gold: 'Ouro',
  'skin-french': 'Raposa Francesa',
  'skin-british': 'Raposa Britânica',
  'skin-italian': 'Raposa Italiana',
  'skin-chinese': 'Raposa Chinesa',
  'skin-portuguese': 'Raposa Portuguesa',
  'skin-spanish': 'Raposa Espanhola',
  'skin-german': 'Raposa Alemã',
  'skin-japanese': 'Raposa Japonesa',
  frame_streak_30: 'Sequência 30',
  frame_streak_100: 'Sequência 100',
  frame_streak_365: 'Sequência 365',
  frame_season_1: 'Temporada 1',
  bg_plus_diamond: 'Plus Diamante',
};

const NAMES_IT: Record<CosmeticId, string> = {
  'skin-footballer': 'Calciatore',
  'skin-dj': 'DJ',
  'skin-arctic': 'Artico',
  'skin-pirate': 'Pirata',
  'skin-viking': 'Vichingo',
  'skin-cosmonaut': 'Cosmonauta',
  'skin-pharaoh': 'Faraone',
  'skin-phoenix': 'Fenice',
  frame_sakura: 'Sakura',
  frame_tide: 'Marea',
  frame_flames: 'Fiamme',
  bg_beach: 'Spiaggia',
  bg_underwater_city: 'Città Sommersa',
  bg_sky_castle: 'Castello tra le Nuvole',
  frame_level_10: 'Viola',
  frame_level_20: 'Turchese',
  frame_level_30: 'Rosa',
  frame_level_40: 'Rubino',
  frame_level_50: 'Onice',
  frame_level_60: 'Giada',
  frame_level_70: 'Zaffiro',
  frame_level_80: 'Orchidea',
  frame_level_90: 'Perla',
  frame_level_100: 'Poliglotta',
  bg_level_15: 'Ametista',
  bg_level_25: 'Laguna',
  bg_level_45: 'Brace',
  bg_level_65: 'Giungla',
  bg_level_85: 'Nebulosa',
  frame_coach_week_1: 'Settimana 1',
  bg_coach_sunrise: 'Alba',
  'skin-coach': 'Allenatore',
  bg_coach_harbor: 'Porto',
  frame_coach_wave: 'Onda',
  'skin-astronaut': 'Astronauta',
  bg_coach_moon: 'Luna',
  'skin-classic': 'Classico',
  'skin-ninja': 'Ninja',
  'skin-explorer': 'Esploratore',
  'skin-academic': 'Accademico',
  'skin-samurai': 'Samurai',
  'skin-cyber': 'Cyber',
  'skin-guardian': 'Guardiano',
  'skin-omega': 'Omega',
  'skin-social-explorer': 'Esploratore Social',
  'skin-team-legend': 'Leggenda della Squadra',
  'skin-aztec': 'Azteco',
  'skin-dragon': 'Drago',
  'skin-king': 'Re',
  'skin-titan': 'Titano',
  'skin-diamond': 'Diamante',
  frame_basic: 'Base',
  frame_leaf: 'Foglia',
  frame_stellar: 'Stellare',
  frame_crystal: 'Cristallo',
  frame_elite: 'Élite',
  frame_diamond: 'Diamante',
  frame_master: 'Maestro',
  frame_plus: 'PolyGo Plus',
  frame_referral_legend: 'Leggenda',
  frame_event: 'Evento',
  frame_rank: 'Cornice di rango',
  bg_solid: 'Tinta unita',
  bg_mountain: 'Montagna',
  bg_forest: 'Foresta',
  bg_aurora: 'Aurora',
  bg_neon: 'Città Neon',
  bg_space: 'Spazio',
  bg_temple: 'Tempio',
  bg_galaxy: 'Galassia',
  bg_dimension: 'Dimensione',
  frame_mint: 'Menta',
  frame_coral: 'Corallo',
  frame_sky: 'Cielo',
  frame_sun: 'Sole',
  frame_sunset: 'Tramonto',
  frame_ocean: 'Oceano',
  frame_aurora: 'Aurora Classica',
  frame_galaxy: 'Galassia Classica',
  frame_fire: 'Fuoco',
  frame_crown: 'Regalità',
  frame_legend: 'Leggenda della Stagione',
  frame_founder: 'Fondatore',
  bg_ocean: 'Mare Profondo',
  bg_wine: 'Vino',
  bg_sunset: 'Tramonto Classico',
  bg_gold: 'Oro',
  'skin-french': 'Volpe Francese',
  'skin-british': 'Volpe Britannica',
  'skin-italian': 'Volpe Italiana',
  'skin-chinese': 'Volpe Cinese',
  'skin-portuguese': 'Volpe Portoghese',
  'skin-spanish': 'Volpe Spagnola',
  'skin-german': 'Volpe Tedesca',
  'skin-japanese': 'Volpe Giapponese',
  frame_streak_30: 'Serie 30',
  frame_streak_100: 'Serie 100',
  frame_streak_365: 'Serie 365',
  frame_season_1: 'Stagione 1',
  bg_plus_diamond: 'Plus Diamante',
};

const RARITY_PT: Record<CosmeticRarity, string> = {
  free: 'Grátis',
  common: 'Comum',
  rare: 'Raro',
  epic: 'Épico',
  legendary: 'Lendário',
  mythic: 'Mítico',
  exclusive: 'Exclusivo',
  limited: 'Limitado',
};

const RARITY_IT: Record<CosmeticRarity, string> = {
  free: 'Gratis',
  common: 'Comune',
  rare: 'Raro',
  epic: 'Epico',
  legendary: 'Leggendario',
  mythic: 'Mitico',
  exclusive: 'Esclusivo',
  limited: 'Limitato',
};

const SOURCE_PT: Record<CosmeticSource, string> = {
  level: 'Recompensa de nível',
  coach: 'Recompensa do Coach',
  free: 'Grátis',
  polys: 'Na loja',
  season: 'Recompensa de temporada',
  premium: 'Edição especial',
  plus: 'Exclusivo do PolyGo Plus',
  referral: 'Recompensa por convite',
  event: 'Recompensa de evento',
  rank: 'Progressão competitiva',
  streak: 'Recompensa de sequência',
  course: 'Recompensa de idioma',
};

const SOURCE_IT: Record<CosmeticSource, string> = {
  level: 'Ricompensa di livello',
  coach: 'Ricompensa del Coach',
  free: 'Gratis',
  polys: 'Nel negozio',
  season: 'Ricompensa stagionale',
  premium: 'Edizione speciale',
  plus: 'Esclusiva PolyGo Plus',
  referral: 'Ricompensa per inviti',
  event: 'Ricompensa evento',
  rank: 'Progressione competitiva',
  streak: 'Ricompensa della serie',
  course: 'Ricompensa di lingua',
};

function unlockHintPt(item: CosmeticItem): string {
  if (!item.available) return 'Arte em produção: em breve.';
  switch (item.source) {
    case 'free':
      return 'Disponível para todos.';
    case 'polys':
      return `Desbloqueie por ${item.price} Polys.`;
    case 'plus':
      return 'Disponível para assinantes do PolyGo Plus.';
    case 'referral': {
      const n = REFERRAL_ITEM_MILESTONE[item.id as CosmeticId] ?? 10;
      return `Convide ${n} amigos para o PolyGo para desbloquear.`;
    }
    case 'rank':
      return 'Vença uma partida ranqueada para estrear sua moldura de ranking.';
    case 'event':
      return 'Conquistado em um evento por tempo limitado.';
    case 'season':
      return 'Esta foi uma recompensa de temporada.';
    case 'streak':
      return `Alcance uma sequência de ${STREAK_DAYS_FOR(item.id) ?? 30} dias.`;
    case 'course':
      return `Chegue ao Diamante no Ranked de ${courseLanguage(item.id, LANGUAGE_NAMES_PT).toLowerCase()}.`;
    case 'level':
      return `Chegue ao nível ${levelForItem(item.id) ?? 10}.`;
    case 'coach': {
      const weeks = COACH_WEEKS_FOR(item.id) ?? 1;
      return weeks === 1
        ? 'Termine sua primeira semana com o Coach.'
        : `Complete ${weeks} semanas com o Coach.`;
    }
    case 'premium':
      return 'Edição especial.';
  }
}

function unlockHintIt(item: CosmeticItem): string {
  if (!item.available) return 'Grafica in lavorazione: in arrivo.';
  switch (item.source) {
    case 'free':
      return 'Disponibile per tutti.';
    case 'polys':
      return `Sbloccalo per ${item.price} Polys.`;
    case 'plus':
      return 'Disponibile per gli abbonati a PolyGo Plus.';
    case 'referral': {
      const n = REFERRAL_ITEM_MILESTONE[item.id as CosmeticId] ?? 10;
      return `Invita ${n} amici su PolyGo per sbloccarlo.`;
    }
    case 'rank':
      return 'Vinci una partita classificata per sfoggiare la tua cornice di rango.';
    case 'event':
      return 'Si ottiene in un evento a tempo limitato.';
    case 'season':
      return 'Era una ricompensa stagionale.';
    case 'streak':
      return `Raggiungi una serie di ${STREAK_DAYS_FOR(item.id) ?? 30} giorni.`;
    case 'course':
      return `Raggiungi il rango Diamante in Ranked di ${courseLanguage(item.id, LANGUAGE_NAMES_IT).toLowerCase()}.`;
    case 'level':
      return `Raggiungi il livello ${levelForItem(item.id) ?? 10}.`;
    case 'coach': {
      const weeks = COACH_WEEKS_FOR(item.id) ?? 1;
      return weeks === 1
        ? 'Completa la tua prima settimana con il Coach.'
        : `Completa ${weeks} settimane con il Coach.`;
    }
    case 'premium':
      return 'Edizione speciale.';
  }
}

const nameIn = (table: Record<CosmeticId, string>) => (id: string, fallback: string) =>
  table[id as CosmeticId] ?? fallback;
const namePt = nameIn(NAMES_PT);
const nameIt = nameIn(NAMES_IT);

/** Nombre traducido a partir del nombre en español (lo que devuelve skinsCompatibleWith). */
const nameFromEsIn = (lookup: (id: string, fallback: string) => string) => (name: string) => {
  const item = COSMETICS.find((c) => c.name === name);
  return item ? lookup(item.id, name) : name;
};

const RARITY_EN: Record<CosmeticRarity, string> = {
  free: 'Free',
  common: 'Common',
  rare: 'Rare',
  epic: 'Epic',
  legendary: 'Legendary',
  mythic: 'Mythic',
  exclusive: 'Exclusive',
  limited: 'Limited',
};

const SOURCE_EN: Record<CosmeticSource, string> = {
  level: 'Level reward',
  coach: 'Coach reward',
  free: 'Free',
  polys: 'In the shop',
  season: 'Season reward',
  premium: 'Special edition',
  plus: 'PolyGo Plus exclusive',
  referral: 'Invite reward',
  event: 'Event reward',
  rank: 'Competitive progression',
  streak: 'Streak reward',
  course: 'Language reward',
};

function unlockHintEn(item: CosmeticItem): string {
  if (!item.available) return 'Art in progress: coming soon.';
  switch (item.source) {
    case 'free':
      return 'Available to everyone.';
    case 'polys':
      return `Unlock it for ${item.price} Polys.`;
    case 'plus':
      return 'Available to PolyGo Plus subscribers.';
    case 'referral': {
      const n = REFERRAL_ITEM_MILESTONE[item.id as CosmeticId] ?? 10;
      return `Invite ${n} friends to PolyGo to unlock it.`;
    }
    case 'rank':
      return 'Win a ranked match to debut your rank frame.';
    case 'event':
      return 'Earned in a limited-time event.';
    case 'season':
      return 'This was a season reward.';
    case 'streak':
      return `Reach a ${STREAK_DAYS_FOR(item.id) ?? 30}-day streak.`;
    case 'course':
      return `Reach Diamond in ${courseLanguage(item.id, LANGUAGE_NAMES_EN)} Ranked.`;
    case 'level':
      return `Reach level ${levelForItem(item.id) ?? 10}.`;
    case 'coach': {
      const weeks = COACH_WEEKS_FOR(item.id) ?? 1;
      return weeks === 1
        ? 'Finish your first week with the Coach.'
        : `Complete ${weeks} weeks with the Coach.`;
    }
    case 'premium':
      return 'Special edition.';
  }
}

const nameEn = (id: string, fallback: string) => NAMES_EN[id as CosmeticId] ?? fallback;

/** Nombre en inglés a partir del nombre en español (lo que devuelve skinsCompatibleWith). */
const nameEnFromEs = (name: string) => {
  const item = COSMETICS.find((c) => c.name === name);
  return item ? nameEn(item.id, name) : name;
};

const STATUS_ES = {
  level: 'Nivel',
  coach: 'Coach',
  equipped: 'Equipado',
  unlocked: 'Desbloqueado',
  plus: 'Exclusivo Plus',
  referral: 'Invitaciones',
  event: 'Evento',
  rank: 'Ranked',
  missing_art: 'Próximamente',
  season: 'Temporada',
  streak: 'Racha',
  course: 'Diamante',
} as const;

const STATUS_EN: Record<keyof typeof STATUS_ES, string> = {
  level: 'Level',
  coach: 'Coach',
  equipped: 'Equipped',
  unlocked: 'Unlocked',
  plus: 'Plus exclusive',
  referral: 'Invites',
  event: 'Event',
  rank: 'Ranked',
  missing_art: 'Coming soon',
  streak: 'Streak',
  course: 'Diamond',
  season: 'Season',
};

const STATUS_PT: Record<keyof typeof STATUS_ES, string> = {
  level: 'Nível',
  coach: 'Coach',
  equipped: 'Equipado',
  unlocked: 'Desbloqueado',
  plus: 'Exclusivo Plus',
  referral: 'Convites',
  event: 'Evento',
  rank: 'Ranked',
  missing_art: 'Em breve',
  streak: 'Sequência',
  course: 'Diamante',
  season: 'Temporada',
};

const STATUS_IT: Record<keyof typeof STATUS_ES, string> = {
  level: 'Livello',
  coach: 'Coach',
  equipped: 'Equipaggiato',
  unlocked: 'Sbloccato',
  plus: 'Esclusiva Plus',
  referral: 'Inviti',
  event: 'Evento',
  rank: 'Ranked',
  missing_art: 'In arrivo',
  streak: 'Serie',
  course: 'Diamante',
  season: 'Stagione',
};

const NAMES_FR: Record<CosmeticId, string> = {
  'skin-footballer': 'Footballeur',
  'skin-dj': 'DJ',
  'skin-arctic': 'Arctique',
  'skin-pirate': 'Pirate',
  'skin-viking': 'Viking',
  'skin-cosmonaut': 'Cosmonaute',
  'skin-pharaoh': 'Pharaon',
  'skin-phoenix': 'Phénix',
  frame_sakura: 'Sakura',
  frame_tide: 'Marée',
  frame_flames: 'Flammes',
  bg_beach: 'Plage',
  bg_underwater_city: 'Cité Sous-marine',
  bg_sky_castle: 'Château des Nuages',
  frame_level_10: 'Violet',
  frame_level_20: 'Turquoise',
  frame_level_30: 'Rose',
  frame_level_40: 'Rubis',
  frame_level_50: 'Onyx',
  frame_level_60: 'Jade',
  frame_level_70: 'Saphir',
  frame_level_80: 'Orchidée',
  frame_level_90: 'Perle',
  frame_level_100: 'Polyglotte',
  bg_level_15: 'Améthyste',
  bg_level_25: 'Lagon',
  bg_level_45: 'Braise',
  bg_level_65: 'Jungle',
  bg_level_85: 'Nébuleuse',
  frame_coach_week_1: 'Semaine 1',
  bg_coach_sunrise: 'Aube',
  'skin-coach': 'Entraîneur',
  bg_coach_harbor: 'Port',
  frame_coach_wave: 'Vague',
  'skin-astronaut': 'Astronaute',
  bg_coach_moon: 'Lune',
  'skin-classic': 'Classique',
  'skin-ninja': 'Ninja',
  'skin-explorer': 'Explorateur',
  'skin-academic': 'Érudit',
  'skin-samurai': 'Samouraï',
  'skin-cyber': 'Cyber',
  'skin-guardian': 'Gardien',
  'skin-omega': 'Oméga',
  'skin-social-explorer': 'Explorateur social',
  'skin-team-legend': 'Légende de l’équipe',
  'skin-aztec': 'Aztèque',
  'skin-dragon': 'Dragon',
  'skin-king': 'Roi',
  'skin-titan': 'Titan',
  'skin-diamond': 'Diamant',
  frame_basic: 'Basique',
  frame_leaf: 'Feuille',
  frame_stellar: 'Stellaire',
  frame_crystal: 'Cristal',
  frame_elite: 'Élite',
  frame_diamond: 'Diamant',
  frame_master: 'Maître',
  frame_plus: 'PolyGo Plus',
  frame_referral_legend: 'Légende',
  frame_event: 'Événement',
  frame_rank: 'Cadre de rang',
  bg_solid: 'Uni',
  bg_mountain: 'Montagne',
  bg_forest: 'Forêt',
  bg_aurora: 'Aurore',
  bg_neon: 'Ville néon',
  bg_space: 'Espace',
  bg_temple: 'Temple',
  bg_galaxy: 'Galaxie',
  bg_dimension: 'Dimension',
  frame_mint: 'Menthe',
  frame_coral: 'Corail',
  frame_sky: 'Ciel',
  frame_sun: 'Soleil',
  frame_sunset: 'Coucher de soleil',
  frame_ocean: 'Océan',
  frame_aurora: 'Aurore classique',
  frame_galaxy: 'Galaxie classique',
  frame_fire: 'Feu',
  frame_crown: 'Royauté',
  frame_legend: 'Légende de la saison',
  frame_founder: 'Fondateur',
  bg_ocean: 'Grands fonds',
  bg_wine: 'Bordeaux',
  bg_sunset: 'Coucher de soleil classique',
  bg_gold: 'Or',
  'skin-french': 'Renard Français',
  'skin-british': 'Renard Britannique',
  'skin-italian': 'Renard Italien',
  'skin-chinese': 'Renard Chinois',
  'skin-portuguese': 'Renard Portugais',
  'skin-spanish': 'Renard Espagnol',
  'skin-german': 'Renard Allemand',
  'skin-japanese': 'Renard Japonais',
  frame_streak_30: 'Série 30',
  frame_streak_100: 'Série 100',
  frame_streak_365: 'Série 365',
  frame_season_1: 'Saison 1',
  bg_plus_diamond: 'Plus Diamant',
};

const RARITY_FR: Record<CosmeticRarity, string> = {
  free: 'Gratuit',
  common: 'Commun',
  rare: 'Rare',
  epic: 'Épique',
  legendary: 'Légendaire',
  mythic: 'Mythique',
  exclusive: 'Exclusif',
  limited: 'Limité',
};

const SOURCE_FR: Record<CosmeticSource, string> = {
  level: 'Récompense de niveau',
  coach: 'Récompense du Coach',
  free: 'Gratuit',
  polys: 'En boutique',
  season: 'Récompense de saison',
  premium: 'Édition spéciale',
  plus: 'Exclusivité PolyGo Plus',
  referral: 'Récompense de parrainage',
  event: 'Récompense d’événement',
  rank: 'Progression compétitive',
  streak: 'Récompense de série',
  course: 'Récompense de langue',
};

function unlockHintFr(item: CosmeticItem): string {
  if (!item.available) return 'Visuel en préparation : bientôt disponible.';
  switch (item.source) {
    case 'free':
      return 'Disponible pour tout le monde.';
    case 'polys':
      return `Débloque-le pour ${item.price} Polys.`;
    case 'plus':
      return 'Disponible pour les abonnés PolyGo Plus.';
    case 'referral': {
      const n = REFERRAL_ITEM_MILESTONE[item.id as CosmeticId] ?? 10;
      return `Invite ${n} amis sur PolyGo pour le débloquer.`;
    }
    case 'rank':
      return 'Gagne une partie classée pour étrenner ton cadre de rang.';
    case 'event':
      return 'Obtenu lors d’un événement à durée limitée.';
    case 'season':
      return 'C’était une récompense de saison.';
    case 'streak':
      return `Atteins une série de ${STREAK_DAYS_FOR(item.id) ?? 30} jours.`;
    case 'course':
      return `Atteins le rang Diamant en Ranked ${deFr(courseLanguage(item.id, LANGUAGE_NAMES_FR).toLowerCase())}.`;
    case 'level':
      return `Atteins le niveau ${levelForItem(item.id) ?? 10}.`;
    case 'coach': {
      const weeks = COACH_WEEKS_FOR(item.id) ?? 1;
      return weeks === 1
        ? 'Termine ta première semaine avec le Coach.'
        : `Termine ${weeks} semaines avec le Coach.`;
    }
    case 'premium':
      return 'Édition spéciale.';
  }
}

const nameFr = nameIn(NAMES_FR);

const STATUS_FR: Record<keyof typeof STATUS_ES, string> = {
  level: 'Niveau',
  coach: 'Coach',
  equipped: 'Équipé',
  unlocked: 'Débloqué',
  plus: 'Exclusivité Plus',
  referral: 'Parrainages',
  event: 'Événement',
  rank: 'Ranked',
  missing_art: 'Bientôt',
  streak: 'Série',
  course: 'Diamant',
  season: 'Saison',
};

const statusText = (table: Record<keyof typeof STATUS_ES, string>) => (status: CosmeticStatus) => {
  switch (status.kind) {
    case 'equipped':
    case 'unlocked':
      return table[status.kind];
    case 'buy':
      return `${status.price}`;
    case 'locked':
      return table[status.reason];
  }
};

export const cosmeticStrings = defineStrings({
  es: {
    name: (item: Pick<CosmeticItem, 'id' | 'name'>) => item.name,
    nameFromEs: (name: string) => name,
    rarity: (r: CosmeticRarity) => RARITY_LABEL[r],
    source: (s: CosmeticSource) => cosmeticSourceLabel(s),
    unlockHint: (item: CosmeticItem) => unlockHint(item),
    status: statusText(STATUS_ES),
    tileA11y: (name: string, rarity: string, status: string) => `${name}, ${rarity}. ${status}`,
    pricePolys: (price: number) => `${price} Polys`,
    rewardUnlocked: (name: string) => `¡Desbloqueaste ${name}!`,
    none: 'Ninguno',
    noneA11y: (equipped: boolean) => `Ninguno${equipped ? ', equipado' : ''}`,
    combos: (skins: string) => `Combina con Clásico, los avatares básicos y ${skins}.`,
    stored: (name: string) =>
      `¡${name} es tuyo! Quedó en tu inventario: se puede usar con un avatar que combine.`,
    unlockFor: (price: number) => `Desbloquear por ${price}`,
    buyHint: (price: number, balance: number) =>
      `Cuesta ${price} Polys. Tienes ${balance}. Queda equipado al comprarlo si combina con tu avatar.`,
    previewBuy: 'PREVIEW: comprar está deshabilitado.',
    short: (balance: number, missing: number) => `Tienes ${balance} · te faltan ${missing}`,
    getPolys: 'Conseguir Polys',
    /** Aviso al terminar una lección: el saldo ya alcanza para algo de la tienda. */
    affordable: '¡Ya te alcanza!',
    affordableItem: (kind: CosmeticKind, name: string, price: number) =>
      `${{ skin: `Zorro ${name}`, frame: `Marco ${name}`, background: `Fondo ${name}` }[kind]} por ${price} Polys`,
    plusExclusive: 'Exclusivo de PolyGo Plus',
    referralReward: 'Recompensa de invitación',
    plusBody: (name: string) =>
      `${name} es la identidad de quienes aprenden con Plus, y queda tuyo para siempre.`,
    referralBody: (name: string) =>
      `${name} no se compra con Polys, ni con dinero, ni con Plus. Es para quienes suman amigos a PolyGo.`,
    learnPlus: 'Conocer PolyGo Plus',
    inviteFriends: 'Invitar amigos',
    competitiveFrames: 'Marcos competitivos',
    competitiveBody:
      'Se ganan sólo compitiendo. Con el Marco de rango equipado, tu marco cambia solo con tu ELO real.',
    ladderA11y: (tier: string, reached: boolean, current: boolean) =>
      `${tier}: ${reached ? (current ? 'tu rango actual' : 'alcanzado') : `bloqueado. Necesitas alcanzar el rango ${tier}`}`,
  },
  en: {
    name: (item: Pick<CosmeticItem, 'id' | 'name'>) => nameEn(item.id, item.name),
    nameFromEs: (name: string) => nameEnFromEs(name),
    rarity: (r: CosmeticRarity) => RARITY_EN[r],
    source: (s: CosmeticSource) => SOURCE_EN[s],
    unlockHint: (item: CosmeticItem) => unlockHintEn(item),
    status: statusText(STATUS_EN),
    tileA11y: (name: string, rarity: string, status: string) => `${name}, ${rarity}. ${status}`,
    pricePolys: (price: number) => `${price} Polys`,
    rewardUnlocked: (name: string) => `You unlocked ${name}!`,
    none: 'None',
    noneA11y: (equipped: boolean) => `None${equipped ? ', equipped' : ''}`,
    combos: (skins: string) => `Goes with Classic, the basic avatars and ${skins}.`,
    stored: (name: string) =>
      `${name} is yours! It’s in your inventory: you can use it with a matching avatar.`,
    unlockFor: (price: number) => `Unlock for ${price}`,
    buyHint: (price: number, balance: number) =>
      `Costs ${price} Polys. You have ${balance}. It gets equipped when you buy it if it matches your avatar.`,
    previewBuy: 'PREVIEW: buying is disabled.',
    short: (balance: number, missing: number) => `You have ${balance} · ${missing} to go`,
    getPolys: 'Get Polys',
    /** Aviso al terminar una lección: el saldo ya alcanza para algo de la tienda. */
    affordable: 'You can get it now!',
    affordableItem: (kind: CosmeticKind, name: string, price: number) =>
      `${{ skin: `${name} fox`, frame: `${name} frame`, background: `${name} background` }[kind]} for ${price} Polys`,
    plusExclusive: 'PolyGo Plus exclusive',
    referralReward: 'Invite reward',
    plusBody: (name: string) =>
      `${name} is the look of people who learn with Plus, and it’s yours forever.`,
    referralBody: (name: string) =>
      `${name} can’t be bought with Polys, money or Plus. It’s for people who bring friends to PolyGo.`,
    learnPlus: 'Learn about PolyGo Plus',
    inviteFriends: 'Invite friends',
    competitiveFrames: 'Competitive frames',
    competitiveBody:
      'You can only earn these by competing. With the Rank frame equipped, your frame changes on its own with your real ELO.',
    ladderA11y: (tier: string, reached: boolean, current: boolean) =>
      `${tier}: ${reached ? (current ? 'your current rank' : 'reached') : `locked. Reach ${tier} to unlock it`}`,
  },
  'pt-BR': {
    name: (item: Pick<CosmeticItem, 'id' | 'name'>) => namePt(item.id, item.name),
    nameFromEs: (name: string) => nameFromEsIn(namePt)(name),
    rarity: (r: CosmeticRarity) => RARITY_PT[r],
    source: (s: CosmeticSource) => SOURCE_PT[s],
    unlockHint: (item: CosmeticItem) => unlockHintPt(item),
    status: statusText(STATUS_PT),
    tileA11y: (name: string, rarity: string, status: string) => `${name}, ${rarity}. ${status}`,
    pricePolys: (price: number) => `${price} Polys`,
    rewardUnlocked: (name: string) => `Você desbloqueou ${name}!`,
    none: 'Nenhum',
    noneA11y: (equipped: boolean) => `Nenhum${equipped ? ', equipado' : ''}`,
    combos: (skins: string) => `Combina com Clássico, os avatares básicos e ${skins}.`,
    stored: (name: string) =>
      `${name} é seu! Ficou no seu inventário: dá para usar com um avatar que combine.`,
    unlockFor: (price: number) => `Desbloquear por ${price}`,
    buyHint: (price: number, balance: number) =>
      `Custa ${price} Polys. Você tem ${balance}. Ele é equipado ao comprar, se combinar com seu avatar.`,
    previewBuy: 'PREVIEW: comprar está desativado.',
    short: (balance: number, missing: number) => `Você tem ${balance} · faltam ${missing}`,
    getPolys: 'Conseguir Polys',
    /** Aviso al terminar una lección: el saldo ya alcanza para algo de la tienda. */
    affordable: 'Já dá para comprar!',
    affordableItem: (kind: CosmeticKind, name: string, price: number) =>
      `${{ skin: `Avatar ${name}`, frame: `Moldura ${name}`, background: `Fundo ${name}` }[kind]} por ${price} Polys`,
    plusExclusive: 'Exclusivo do PolyGo Plus',
    referralReward: 'Recompensa por convite',
    plusBody: (name: string) =>
      `${name} é a identidade de quem aprende com o Plus, e fica seu para sempre.`,
    referralBody: (name: string) =>
      `${name} não se compra com Polys, nem com dinheiro, nem com o Plus. É para quem traz amigos para o PolyGo.`,
    learnPlus: 'Conhecer o PolyGo Plus',
    inviteFriends: 'Convidar amigos',
    competitiveFrames: 'Molduras competitivas',
    competitiveBody:
      'Só se ganham competindo. Com a Moldura de ranking equipada, sua moldura muda sozinha conforme seu ELO real.',
    ladderA11y: (tier: string, reached: boolean, current: boolean) =>
      `${tier}: ${reached ? (current ? 'seu rank atual' : 'alcançado') : `bloqueado. Você precisa alcançar o rank ${tier}`}`,
  },
  it: {
    name: (item: Pick<CosmeticItem, 'id' | 'name'>) => nameIt(item.id, item.name),
    nameFromEs: (name: string) => nameFromEsIn(nameIt)(name),
    rarity: (r: CosmeticRarity) => RARITY_IT[r],
    source: (s: CosmeticSource) => SOURCE_IT[s],
    unlockHint: (item: CosmeticItem) => unlockHintIt(item),
    status: statusText(STATUS_IT),
    tileA11y: (name: string, rarity: string, status: string) => `${name}, ${rarity}. ${status}`,
    pricePolys: (price: number) => `${price} Polys`,
    rewardUnlocked: (name: string) => `Hai sbloccato ${name}!`,
    none: 'Nessuno',
    noneA11y: (equipped: boolean) => `Nessuno${equipped ? ', equipaggiato' : ''}`,
    combos: (skins: string) => `Si abbina a Classico, agli avatar base e a ${skins}.`,
    stored: (name: string) =>
      `${name} è tuo! È nel tuo inventario: puoi usarlo con un avatar abbinato.`,
    unlockFor: (price: number) => `Sblocca per ${price}`,
    buyHint: (price: number, balance: number) =>
      `Costa ${price} Polys. Ne hai ${balance}. Se si abbina al tuo avatar, viene equipaggiato appena lo compri.`,
    previewBuy: 'PREVIEW: gli acquisti sono disattivati.',
    short: (balance: number, missing: number) => `Ne hai ${balance} · te ne mancano ${missing}`,
    getPolys: 'Ottieni Polys',
    /** Aviso al terminar una lección: el saldo ya alcanza para algo de la tienda. */
    affordable: 'Ora puoi prenderlo!',
    affordableItem: (kind: CosmeticKind, name: string, price: number) =>
      `${{ skin: `Avatar ${name}`, frame: `Cornice ${name}`, background: `Sfondo ${name}` }[kind]} per ${price} Polys`,
    plusExclusive: 'Esclusiva PolyGo Plus',
    referralReward: 'Ricompensa per inviti',
    plusBody: (name: string) => `${name} è il look di chi impara con Plus, ed è tuo per sempre.`,
    referralBody: (name: string) =>
      `${name} non si compra con i Polys, né con soldi, né con Plus. È per chi porta amici su PolyGo.`,
    learnPlus: 'Scopri PolyGo Plus',
    inviteFriends: 'Invita amici',
    competitiveFrames: 'Cornici competitive',
    competitiveBody:
      'Si ottengono solo competendo. Con la Cornice di rango equipaggiata, la tua cornice cambia da sola in base al tuo ELO reale.',
    ladderA11y: (tier: string, reached: boolean, current: boolean) =>
      `${tier}: ${reached ? (current ? 'il tuo rango attuale' : 'raggiunto') : `bloccato. Raggiungi il rango ${tier} per sbloccarlo`}`,
  },
  fr: {
    name: (item: Pick<CosmeticItem, 'id' | 'name'>) => nameFr(item.id, item.name),
    nameFromEs: (name: string) => nameFromEsIn(nameFr)(name),
    rarity: (r: CosmeticRarity) => RARITY_FR[r],
    source: (s: CosmeticSource) => SOURCE_FR[s],
    unlockHint: (item: CosmeticItem) => unlockHintFr(item),
    status: statusText(STATUS_FR),
    tileA11y: (name: string, rarity: string, status: string) => `${name}, ${rarity}. ${status}`,
    pricePolys: (price: number) => `${price} Polys`,
    rewardUnlocked: (name: string) => `Tu as débloqué ${name}!`,
    none: 'Aucun',
    noneA11y: (equipped: boolean) => `Aucun${equipped ? ', équipé' : ''}`,
    combos: (skins: string) => `Va avec Classique, les avatars de base et ${skins}.`,
    stored: (name: string) =>
      `${name} est à toi ! Il est dans ton inventaire : tu peux l’utiliser avec un avatar assorti.`,
    unlockFor: (price: number) => `Débloquer pour ${price}`,
    buyHint: (price: number, balance: number) =>
      `Coûte ${price} Polys. Tu en as ${balance}. S’il va avec ton avatar, il est équipé dès l’achat.`,
    previewBuy: 'PREVIEW : les achats sont désactivés.',
    short: (balance: number, missing: number) => `Tu en as ${balance} · il t’en manque ${missing}`,
    getPolys: 'Obtenir des Polys',
    /** Aviso al terminar una lección: el saldo ya alcanza para algo de la tienda. */
    affordable: 'Tu peux te l’offrir !',
    affordableItem: (kind: CosmeticKind, name: string, price: number) =>
      `${{ skin: `Avatar ${name}`, frame: `Cadre ${name}`, background: `Fond ${name}` }[kind]} pour ${price} Polys`,
    plusExclusive: 'Exclusivité PolyGo Plus',
    referralReward: 'Récompense de parrainage',
    plusBody: (name: string) =>
      `${name} est le look de celles et ceux qui apprennent avec Plus, et il est à toi pour toujours.`,
    referralBody: (name: string) =>
      `${name} ne s’achète ni avec des Polys, ni avec de l’argent, ni avec Plus. Il est réservé à celles et ceux qui font venir des amis sur PolyGo.`,
    learnPlus: 'Découvrir PolyGo Plus',
    inviteFriends: 'Inviter des amis',
    competitiveFrames: 'Cadres compétitifs',
    competitiveBody:
      'Ils se gagnent uniquement en compétition. Avec le Cadre de rang équipé, ton cadre change tout seul selon ton vrai ELO.',
    ladderA11y: (tier: string, reached: boolean, current: boolean) =>
      `${tier} : ${reached ? (current ? 'ton rang actuel' : 'atteint') : `verrouillé. Atteins le rang ${tier} pour le débloquer`}`,
  },
});
