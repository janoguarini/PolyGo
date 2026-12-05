/**
 * Enlace de partida (desafío o sala): https://polygoidiomas.com/jugar/?c=CÓDIGO[&ref=PG-…].
 * Lo arma el generador central de enlaces (shared/smartLinks.ts); acá quedan los nombres que usa el
 * resto de la app.
 */
import {
  APP_HOST,
  SMART_LINK_PATHS,
  generateChallengeLink,
  normalizeGameCode,
} from './smartLinks';

export const GAME_LINK_HOST = APP_HOST;
export const GAME_LINK_PATH = SMART_LINK_PATHS.challenge;

/** Enlace de partida; con `ref`, lleva también el código de invitación de quien comparte. */
export function gameLink(code: string, ref: string | null = null): string {
  return generateChallengeLink(code, ref) ?? `https://${GAME_LINK_HOST}${GAME_LINK_PATH}/`;
}

/** Código de 6 letras/números (desafío o sala) o null. */
export function parseGameCode(raw: string | string[] | undefined | null): string | null {
  return normalizeGameCode(Array.isArray(raw) ? raw[0] : raw);
}
