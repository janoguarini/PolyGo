/** Largo de los códigos de desafío (friend_challenges / servidor de partidas). */
export const CHALLENGE_CODE_LENGTH = 6;

/** Letras de los códigos que genera la base (sin I, L, O, 0 ni 1, que se confunden). */
const CODE_WORD = /^[A-HJKMNP-Z2-9]{6}$/;

/**
 * Lo que el usuario escribió o pegó → el código, en mayúsculas. Acepta el código solo («abc234»,
 * «ABC 234»), el link (…/challenge/ABC234) o el mensaje entero que se comparte («… Entra con el código
 * ABC234 (…) …»). Si no lo reconoce, devuelve lo tipeado limpio (hasta 6 caracteres, puede quedar corto).
 */
export function parseChallengeCode(raw: string): string {
  const link = /challenge\/([A-Za-z0-9]+)/.exec(raw)?.[1];
  if (link && link.length === CHALLENGE_CODE_LENGTH) return link.toUpperCase();
  const clean = raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (clean.length <= CHALLENGE_CODE_LENGTH) return clean;
  // Texto largo (el mensaje pegado): la palabra escrita como código (6 mayúsculas/números válidos).
  const word = raw.split(/[^A-Za-z0-9]+/).find((w) => CODE_WORD.test(w));
  return word ?? clean.slice(0, CHALLENGE_CODE_LENGTH);
}
