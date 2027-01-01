/**
 * Identidades de los rivales de práctica de Ranked (los bots de shared/bots.ts): nombre y apellido
 * ficticios, avatar, marco y fondo. Sólo es presentación: el rating, la dificultad, el matchmaking y
 * la liquidación no las miran.
 *
 * El servidor de partidas elige una al crear el bot (pickBotIdentity) y la manda como `username` del
 * rival; la base la guarda en battle_players.bot_name (máx. 20 caracteres). El cliente la reconoce por
 * ese nombre (botIdentityByName) en el lobby, la partida, los resultados y el historial, así que es la
 * misma en todos lados sin campos nuevos en el protocolo. Un jugador real puede llamarse igual:
 * por eso siempre se mira antes que el jugador sea un bot (isBot, playerLook).
 *
 * Avatares: sólo skins de la colección nueva ('skin-…', shared/cosmetics.ts), nunca los avatares
 * viejos (animales y zorros de shared/profile.ts AVATARS), repartidas para que cada rival se vea
 * distinto. Marcos con arte y fondos de la tienda. Los ids se validan en
 * src/features/battle/__tests__/botIdentities.test.ts. Archivo autocontenido (sin imports) porque el
 * servidor de partidas lo copia tal cual.
 */

/** Estilo visual de la identidad (para elegir arte en próximas fases). */
export type BotIdentityStyle =
  'cyberpunk' | 'futuristic' | 'sport' | 'minimal' | 'fantasy' | 'esports';

/** Personalidad de juego para iteraciones futuras. Hoy NO cambia cómo juega el bot. */
export type BotPersonality = 'fast' | 'precise' | 'steady' | 'risky';

export interface BotIdentity {
  /** Estable: no cambiar un id publicado. */
  id: string;
  /** Nombre y apellido; único en el catálogo y de 20 caracteres como máximo. */
  name: string;
  /** Una skin de la colección nueva ('skin-…'); nunca un avatar viejo de AVATARS. */
  avatarId: string;
  /** Un marco con arte (shared/cosmetics.ts). */
  frameId: string;
  /** Un fondo de perfil (shared/cosmetics.ts). */
  backgroundId: string;
  style: BotIdentityStyle;
  personality: BotPersonality;
  /** País que se muestra (código ISO de dos letras), fijo por identidad. */
  country: string;
}

type Row = readonly [
  id: string,
  name: string,
  avatarId: string,
  frameId: string,
  backgroundId: string,
  style: BotIdentityStyle,
  personality: BotPersonality,
];

const ROWS: readonly Row[] = [
  ['fede-martinez', 'Fede Martínez', 'skin-samurai', 'frame_elite', 'bg_galaxy', 'esports', 'fast'],
  [
    'lucas-fernandez',
    'Lucas Fernández',
    'skin-king',
    'frame_master',
    'bg_aurora',
    'sport',
    'steady',
  ],
  [
    'tomas-herrera',
    'Tomás Herrera',
    'skin-cyber',
    'frame_crystal',
    'bg_neon',
    'cyberpunk',
    'risky',
  ],
  [
    'nicolas-castro',
    'Nicolás Castro',
    'skin-explorer',
    'frame_stellar',
    'bg_space',
    'futuristic',
    'precise',
  ],
  ['mateo-gonzalez', 'Mateo González', 'skin-dragon', 'frame_leaf', 'bg_forest', 'sport', 'steady'],
  [
    'santiago-romero',
    'Santiago Romero',
    'skin-ninja',
    'frame_elite',
    'bg_dimension',
    'fantasy',
    'risky',
  ],
  ['franco-diaz', 'Franco Díaz', 'skin-titan', 'frame_basic', 'bg_mountain', 'minimal', 'precise'],
  ['bruno-acosta', 'Bruno Acosta', 'skin-academic', 'frame_master', 'bg_neon', 'sport', 'steady'],
  ['thiago-lopez', 'Thiago López', 'skin-aztec', 'frame_stellar', 'bg_neon', 'cyberpunk', 'fast'],
  [
    'joaquin-torres',
    'Joaquín Torres',
    'skin-guardian',
    'frame_crystal',
    'bg_galaxy',
    'esports',
    'precise',
  ],
  [
    'valentina-ruiz',
    'Valentina Ruiz',
    'skin-omega',
    'frame_stellar',
    'bg_aurora',
    'futuristic',
    'fast',
  ],
  ['camila-sosa', 'Camila Sosa', 'skin-french', 'frame_leaf', 'bg_mountain', 'minimal', 'steady'],
  ['martina-silva', 'Martina Silva', 'skin-classic', 'frame_elite', 'bg_forest', 'sport', 'risky'],
  [
    'lucia-benitez',
    'Lucía Benítez',
    'skin-british',
    'frame_basic',
    'bg_forest',
    'minimal',
    'precise',
  ],
  [
    'sofia-medina',
    'Sofía Medina',
    'skin-diamond',
    'frame_master',
    'bg_dimension',
    'fantasy',
    'precise',
  ],
  [
    'julieta-rios',
    'Julieta Ríos',
    'skin-italian',
    'frame_crystal',
    'bg_space',
    'futuristic',
    'steady',
  ],
  [
    'agustina-vega',
    'Agustina Vega',
    'skin-social-explorer',
    'frame_stellar',
    'bg_mountain',
    'sport',
    'fast',
  ],
  [
    'emma-navarro',
    'Emma Navarro',
    'skin-chinese',
    'frame_master',
    'bg_galaxy',
    'esports',
    'steady',
  ],
  [
    'isabella-molina',
    'Isabella Molina',
    'skin-team-legend',
    'frame_stellar',
    'bg_space',
    'futuristic',
    'risky',
  ],
  ['renata-paz', 'Renata Paz', 'skin-portuguese', 'frame_elite', 'bg_neon', 'cyberpunk', 'precise'],
  [
    'benjamin-ortiz',
    'Benjamín Ortiz',
    'skin-dragon',
    'frame_basic',
    'bg_aurora',
    'minimal',
    'steady',
  ],
  ['facundo-rojas', 'Facundo Rojas', 'skin-cyber', 'frame_leaf', 'bg_mountain', 'sport', 'risky'],
  ['ignacio-suarez', 'Ignacio Suárez', 'skin-king', 'frame_elite', 'bg_space', 'sport', 'fast'],
  [
    'delfina-correa',
    'Delfina Correa',
    'skin-ninja',
    'frame_master',
    'bg_galaxy',
    'futuristic',
    'steady',
  ],
  [
    'maximiliano-gil',
    'Maximiliano Gil',
    'skin-samurai',
    'frame_master',
    'bg_galaxy',
    'fantasy',
    'risky',
  ],
  [
    'paula-dominguez',
    'Paula Domínguez',
    'skin-aztec',
    'frame_crystal',
    'bg_aurora',
    'minimal',
    'fast',
  ],
  ['gael-morales', 'Gael Morales', 'skin-titan', 'frame_basic', 'bg_solid', 'minimal', 'precise'],
  [
    'abril-cabrera',
    'Abril Cabrera',
    'skin-guardian',
    'frame_crystal',
    'bg_dimension',
    'cyberpunk',
    'fast',
  ],
  [
    'lautaro-peralta',
    'Lautaro Peralta',
    'skin-explorer',
    'frame_stellar',
    'bg_dimension',
    'fantasy',
    'steady',
  ],
  [
    'milagros-aguirre',
    'Milagros Aguirre',
    'skin-omega',
    'frame_master',
    'bg_space',
    'esports',
    'steady',
  ],
];

/**
 * Países posibles de un rival de práctica (códigos ISO de COUNTRIES en shared/profile.ts): los nombres
 * del catálogo son hispanos, así que salen de países hispanohablantes y de EE. UU. Se elige fijo por
 * id (siempre el mismo país para la misma identidad), para que la partida se sienta internacional.
 */
const BOT_COUNTRIES = [
  'AR',
  'MX',
  'ES',
  'CO',
  'CL',
  'UY',
  'PE',
  'US',
  'EC',
  'VE',
  'PY',
  'CR',
  'DO',
  'BO',
  'GT',
  'PA',
] as const;

/**
 * País de un bot para UNA partida: va variando de partida en partida (el servidor lo elige al crear el
 * bot y lo manda en PublicPlayer.country).
 */
export function pickBotCountry(random: () => number): string {
  return BOT_COUNTRIES[
    Math.min(BOT_COUNTRIES.length - 1, Math.floor(random() * BOT_COUNTRIES.length))
  ]!;
}

/**
 * País estable para una semilla (p. ej. id de la partida + nombre del bot): con servidores que todavía
 * no mandan el país, el cliente lo deriva así y también varía de partida en partida.
 */
export function botCountryFor(seed: string): string {
  return countryFor(seed);
}

/** Hash estable (FNV-1a): la misma semilla da siempre el mismo número. */
export function stableHash(seed: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h;
}

function countryFor(id: string): string {
  return BOT_COUNTRIES[stableHash(id) % BOT_COUNTRIES.length]!;
}

export const BOT_IDENTITIES: readonly BotIdentity[] = ROWS.map(
  ([id, name, avatarId, frameId, backgroundId, style, personality]) => ({
    id,
    name,
    avatarId,
    frameId,
    backgroundId,
    style,
    personality,
    country: countryFor(id),
  }),
);

const BY_NAME = new Map(BOT_IDENTITIES.map((identity) => [identity.name, identity]));

/** La identidad de un rival de práctica por su nombre (lo que llega como username o bot_name). */
export function botIdentityByName(name: string | null | undefined): BotIdentity | undefined {
  return name ? BY_NAME.get(name) : undefined;
}

/**
 * Elige la identidad de un bot nuevo: al azar entre las del catálogo, sin repetir la última que vio
 * este jugador (`previousId`) y sin el mismo avatar que tiene puesto el jugador (`playerAvatarId`),
 * para que los dos lados de la partida nunca se vean iguales.
 */
export function pickBotIdentity(
  random: () => number,
  {
    previousId,
    playerAvatarId,
  }: { previousId?: string | null; playerAvatarId?: string | null } = {},
): BotIdentity {
  const fresh = BOT_IDENTITIES.filter((identity) => identity.id !== previousId);
  const distinct = fresh.filter((identity) => identity.avatarId !== playerAvatarId);
  const pool = distinct.length > 0 ? distinct : fresh;
  return pool[Math.min(pool.length - 1, Math.floor(random() * pool.length))]!;
}
