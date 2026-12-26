import { z } from 'zod';

import { COUNTRY_ORDER, countryNameIn, type CountryCode } from './countries';

/** Reglas de perfil compartidas entre formularios y backend (el SQL replica estas reglas). */

export const USERNAME_MIN = 2;
export const USERNAME_MAX = 20;

const SPACES =
  /[\u0009-\u000D\u0020\u0085\u00A0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]+/g;
/** Invisibles y de control (no los selectores ni las uniones de emojis: FE0F y 200D). */
const INVISIBLE =
  /[\u0000-\u001F\u007F-\u009F\u00AD\u034F\u061C\u115F\u1160\u17B4\u17B5\u180B-\u180F\u200B\u200C\u200E\u200F\u202A-\u202E\u2060-\u206F\u2800\u3164\uFEFF\uFFA0\uFFF0-\uFFFD]/g;

/**
 * Nombre listo para guardar: sin caracteres invisibles, espacios simples y sin tildes apiladas. Igual
 * que clean_player_name en la base (20270407120000_free_player_names).
 */
export function cleanPlayerName(raw: string): string {
  return raw
    .normalize('NFC')
    .replace(SPACES, ' ')
    .replace(INVISIBLE, '')
    .replace(/([\u0300-\u036F]{2})[\u0300-\u036F]+/g, '$1')
    .replace(/^ +| +$/g, '');
}

/** De 2 a 20 caracteres, con lo que sea: mayúsculas, espacios, tildes, otros alfabetos, emojis. */
export function isValidPlayerName(name: string): boolean {
  const length = [...name].length;
  return (
    name === cleanPlayerName(name) &&
    length >= USERNAME_MIN &&
    length <= USERNAME_MAX &&
    name.replace(/[\u200D\uFE0E\uFE0F]/g, '').trim() !== ''
  );
}

export const usernameSchema = z
  .string()
  .transform(cleanPlayerName)
  .refine(isValidPlayerName, 'Usa de 2 a 20 caracteres.');

/** Palabras que se entienden en todos los idiomas de la app: «NinjaPanda482». */
const RANDOM_FIRST = [
  'Ninja',
  'Turbo',
  'Mega',
  'Super',
  'Cosmic',
  'Neon',
  'Pixel',
  'Magic',
  'Royal',
  'Astro',
  'Poly',
  'Ultra',
] as const;
const RANDOM_SECOND = [
  'Fox',
  'Panda',
  'Tiger',
  'Dragon',
  'Falcon',
  'Koala',
  'Puma',
  'Comet',
  'Rocket',
  'Phoenix',
  'Samurai',
  'Robot',
] as const;

/**
 * Nombres de jugador al azar (p. ej. «NinjaPanda482») para dejar el registro ya completo: quien entra
 * con Apple no tiene que escribir nada (App Store 4: no pedir datos tras Sign in with Apple). Nunca
 * usan el nombre real. `random` es inyectable para los tests.
 */
export function randomUsernames(count = 5, random: () => number = Math.random): string[] {
  const out = new Set<string>();
  for (let i = 0; out.size < count && i < count * 4; i++) {
    const first = RANDOM_FIRST[Math.floor(random() * RANDOM_FIRST.length)]!;
    const second = RANDOM_SECOND[Math.floor(random() * RANDOM_SECOND.length)]!;
    out.add(`${first}${second}${100 + Math.floor(random() * 900)}`);
  }
  return [...out];
}

/**
 * Nombres parecidos a `raw` para sugerir cuando el elegido ya existe: el mismo nombre, como se escribió,
 * con números o un toque de juego (_pro, the_…, _fox). Todos son válidos y ninguno es el nombre pedido.
 * `random` es inyectable para los tests.
 */
export function suggestUsernames(raw: string, random: () => number = Math.random): string[] {
  const original = cleanPlayerName(raw);
  const base = original.length < USERNAME_MIN ? `${original}Poly` : original;
  const fit = (prefix: string, suffix: string) =>
    prefix +
    [...base]
      .slice(0, USERNAME_MAX - prefix.length - suffix.length)
      .join('')
      .trimEnd() +
    suffix;
  const digits = (n: number) => String(10 ** (n - 1) + Math.floor(random() * 9 * 10 ** (n - 1)));
  const candidates = [
    fit('', digits(2)),
    fit('', '_pro'),
    fit('the_', ''),
    fit('', '_fox'),
    fit('', digits(3)),
    fit('poly_', ''),
    fit('', '_go'),
    fit('', `_${digits(2)}`),
    fit('real_', ''),
    fit('', digits(4)),
  ];
  return [...new Set(candidates)].filter((c) => isValidPlayerName(c) && c !== original);
}

export const DAILY_GOALS = [5, 10, 15, 20] as const;
export type DailyGoalMinutes = (typeof DAILY_GOALS)[number];
/** El de toda cuenta nueva: el registro ya no lo pregunta. */
export const DEFAULT_DAILY_GOAL: DailyGoalMinutes = 10;

/** Países seleccionables (profiles.region, ISO 3166-1 alfa-2): todos, con el nombre en español. */
export const COUNTRIES: readonly { code: CountryCode; name: string }[] = COUNTRY_ORDER.es.map(
  (code) => ({
    code,
    name: countryNameIn('es', code)!,
  }),
);

/** Bandera emoji de un código de país de dos letras (indicadores regionales Unicode). */
export function flagEmoji(code: string | null | undefined): string | null {
  if (!code || !/^[A-Z]{2}$/.test(code)) return null;
  return String.fromCodePoint(...[...code].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));
}

/**
 * Niveles MCER del registro: el elegido define qué camino ves primero en Aprender. Los que tienen
 * `available: false` todavía no tienen contenido y se muestran como «Próximamente». Uno habilitado
 * igual sólo se ofrece si el curso elegido lo publica (courseLevels). profiles.start_level sigue en
 * A1 / A2: el nivel de un curso nuevo vive en user_courses (complete_onboarding_v2).
 */
export const START_LEVELS = [
  {
    id: 'A1',
    title: 'Desde cero',
    description: 'Nunca estudié el idioma o recuerdo muy poco.',
    available: true,
  },
  {
    id: 'A2',
    title: 'Sé lo básico',
    description: 'Ya me presento, hablo de mi rutina y hago preguntas simples.',
    available: true,
  },
  {
    id: 'B1',
    title: 'Me defiendo',
    description: 'Me las arreglo de viaje y cuento experiencias y planes.',
    // Se abre sólo en los cursos que publican B1 (onboarding: levelOpen = available y courseLevels del
    // curso): el inglés (desde es, pt, it y fr). Se guarda en user_courses vía complete_onboarding_v2.
    available: true,
  },
  {
    id: 'B2',
    title: 'Hablo con soltura',
    description: 'Sigo series y charlas sin problema y opino sobre muchos temas.',
    // Igual que B1: sólo en los cursos que publican B2 (hoy el inglés para hispanohablantes).
    available: true,
  },
  {
    id: 'C1',
    title: 'Avanzado',
    description: 'Uso el idioma con fluidez en el trabajo o el estudio.',
    available: false,
  },
  {
    id: 'C2',
    title: 'Casi nativo',
    description: 'Entiendo prácticamente todo y me expreso con precisión.',
    available: false,
  },
] as const;

/** Nivel MCER siguiente a `level` (o null si es C2 o no existe). */
export function nextStartLevel(level: string): (typeof START_LEVELS)[number] | null {
  const i = START_LEVELS.findIndex((l) => l.id === level);
  return i >= 0 ? (START_LEVELS[i + 1] ?? null) : null;
}

/**
 * Avatares predefinidos. Los zorros conservan los ids heredados de los primeros avatares:
 * 'bolt' = violeta (predeterminado), 'crown' = amarillo, 'flame' = rojo. El resto son
 * '<animal>-<color>'. La base acepta exactamente estos ids (profiles_avatar_check, migración
 * 20261206120000_avatar_animals): al agregar uno, ampliar también ese CHECK. Las imágenes están en
 * assets/avatars y las resuelve el componente Avatar.
 */
export const AVATARS = [
  { id: 'bolt', name: 'Zorro violeta', color: '#8B5CF6' },
  { id: 'crown', name: 'Zorro amarillo', color: '#F5C542' },
  { id: 'flame', name: 'Zorro rojo', color: '#F43F5E' },
  { id: 'panda-violet', name: 'Panda violeta', color: '#8B5CF6' },
  { id: 'panda-yellow', name: 'Panda amarillo', color: '#F5C542' },
  { id: 'panda-red', name: 'Panda rojo', color: '#F43F5E' },
  { id: 'dog-violet', name: 'Perro violeta', color: '#8B5CF6' },
  { id: 'dog-yellow', name: 'Perro amarillo', color: '#F5C542' },
  { id: 'dog-red', name: 'Perro rojo', color: '#F43F5E' },
  { id: 'cat-violet', name: 'Gato violeta', color: '#8B5CF6' },
  { id: 'cat-yellow', name: 'Gato amarillo', color: '#F5C542' },
  { id: 'cat-red', name: 'Gato rojo', color: '#F43F5E' },
  { id: 'lion-violet', name: 'León violeta', color: '#8B5CF6' },
  { id: 'lion-yellow', name: 'León amarillo', color: '#F5C542' },
  { id: 'lion-red', name: 'León rojo', color: '#F43F5E' },
] as const;

export type AvatarId = (typeof AVATARS)[number]['id'];
export const AVATAR_IDS = AVATARS.map((a) => a.id) as [AvatarId, ...AvatarId[]];
export const DEFAULT_AVATAR: AvatarId = 'bolt';
