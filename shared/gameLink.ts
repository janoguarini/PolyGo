/**
 * Enlace de partida para compartir (WhatsApp, etc.): https://polygoidiomas.com/jugar/?c=CÓDIGO.
 * WhatsApp sólo deja tocar enlaces https. Con la app instalada, iOS (Universal Links) y Android (App
 * Links) abren la app directo en la ruta /jugar; si no, la página web muestra el código, intenta
 * abrir la app y ofrece la tienda (website/src/jugar/index.html).
 *
 * El dominio y la ruta están también en app.json (associatedDomains, intentFilters) y en
 * website/site.config.json (appLinks): cambiarlos exige un build nuevo.
 */
export const GAME_LINK_HOST = 'polygoidiomas.com';
export const GAME_LINK_PATH = '/jugar';

export function gameLink(code: string): string {
  return `https://${GAME_LINK_HOST}${GAME_LINK_PATH}/?c=${encodeURIComponent(code.toUpperCase())}`;
}

/** Código de 6 letras/números (desafío o sala) o null. */
export function parseGameCode(raw: string | string[] | undefined | null): string | null {
  const value = Array.isArray(raw) ? raw[0] : raw;
  const code = (value ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  return /^[A-Z0-9]{6}$/.test(code) ? code : null;
}
