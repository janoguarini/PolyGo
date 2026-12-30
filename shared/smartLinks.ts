/**
 * Enlaces inteligentes: TODO lo que PolyGo comparte (invitaciones, logros, victorias, desafíos,
 * salas) sale de acá, con el mismo formato y el código de invitación de quien comparte.
 *
 *   https://polygoidiomas.com/invitar/?ref=PG-ABC123              invitación directa
 *   https://polygoidiomas.com/logro/?a=rank-gold&ref=PG-ABC123    logro (rango, racha, victoria, nivel)
 *   https://polygoidiomas.com/victoria/?ref=PG-ABC123             victoria en una partida
 *   https://polygoidiomas.com/jugar/?c=HQ4RZT&ref=PG-ABC123       desafío o sala (código de partida)
 *
 * - `ref` es SIEMPRE el código de invitación (profiles.public_code). El contenido viaja aparte
 *   (`a`, `c`): un id de contenido nunca reemplaza al código.
 * - Con la app instalada, iOS (Universal Links) y Android (App Links) la abren directo y
 *   src/app/+native-intent.tsx resuelve el enlace. Sin la app, la página web (website/src/enlace)
 *   manda a la tienda que corresponda; en Android el código viaja en el Install Referrer de Google
 *   Play (installReferrerPayload).
 * - El servidor (claim_referral) es quien decide si un código vale: acá sólo se valida la forma.
 *
 * El dominio sale de EXPO_PUBLIC_APP_URL (por defecto https://polygoidiomas.com). app.config.ts lo
 * usa también para associatedDomains e intentFilters, y website/site.config.json (appLinks) para los
 * archivos de asociación: cambiar de dominio exige un build nuevo y publicar el sitio.
 *
 * Sin `URL`/`URLSearchParams`: en React Native están incompletos (URLSearchParams.get no existe).
 */

export const DEFAULT_APP_URL = 'https://polygoidiomas.com';

/** Tipos de contenido que se comparten. `challenge` y `party` comparten la ruta /jugar. */
export type SmartLinkKind = 'invite' | 'achievement' | 'victory' | 'challenge' | 'party';

/** Ruta web de cada tipo (sin barra final). Igual que website/site.config.json → appLinks.paths. */
export const SMART_LINK_PATHS = {
  invite: '/invitar',
  achievement: '/logro',
  victory: '/victoria',
  challenge: '/jugar',
  party: '/jugar',
} as const satisfies Record<SmartLinkKind, string>;

/** Rutas distintas que abren la app (para associatedDomains / intentFilters / AASA). */
export const SMART_LINK_PATH_LIST: readonly string[] = [...new Set(Object.values(SMART_LINK_PATHS))];

/** 'https://polygoidiomas.com' o el valor válido de EXPO_PUBLIC_APP_URL (https, sin ruta). */
export function resolveAppUrl(raw: string | undefined | null): string {
  const value = (raw ?? '').trim().replace(/\/+$/, '');
  return /^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(value) ? value.toLowerCase() : DEFAULT_APP_URL;
}

// Acceso literal: Expo sólo inyecta EXPO_PUBLIC_* así.
export const APP_URL = resolveAppUrl(
  typeof process !== 'undefined' ? process.env.EXPO_PUBLIC_APP_URL : undefined,
);
export const APP_HOST = APP_URL.slice('https://'.length);

// ---------- validación de las piezas ----------

/** 'PG-ABC123', 'pg-abc123' o 'ABC123' → 'PG-ABC123'; null si no tiene forma de código. */
export function normalizeReferralCode(raw: string | null | undefined): string | null {
  const value = (raw ?? '').trim().toUpperCase();
  const match = /^(?:PG-?)?([A-Z0-9]{6})$/.exec(value);
  return match ? `PG-${match[1]}` : null;
}

/** Código de partida (desafío o sala): 6 letras/números. */
export function normalizeGameCode(raw: string | null | undefined): string | null {
  const code = (raw ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  return /^[A-Z0-9]{6}$/.test(code) ? code : null;
}

/** Logro compartido: 'rank-gold', 'streak-30', 'win-first', 'level-a1-en'. Sólo para mostrar y medir. */
export function normalizeAchievementToken(raw: string | null | undefined): string | null {
  const value = (raw ?? '').trim().toLowerCase();
  return /^(rank|streak|level|win)-[a-z0-9-]{1,24}$/.test(value) ? value : null;
}

// ---------- generar ----------

export interface SmartLinkInput {
  kind: SmartLinkKind;
  /** Código de invitación de quien comparte (si tiene). Uno inválido se omite, nunca se rompe el enlace. */
  ref?: string | null;
  /** Código de partida (challenge, party): obligatorio para esos tipos. */
  gameCode?: string | null;
  /** Logro (achievement). */
  achievement?: string | null;
}

/** El generador central. Devuelve null sólo si falta algo obligatorio (código de partida). */
export function generateShareLink(input: SmartLinkInput, base: string = APP_URL): string | null {
  const params: [string, string][] = [];
  if (input.kind === 'challenge' || input.kind === 'party') {
    const code = normalizeGameCode(input.gameCode);
    if (!code) return null;
    params.push(['c', code]);
  }
  if (input.kind === 'achievement') {
    const token = normalizeAchievementToken(input.achievement);
    if (token) params.push(['a', token]);
  }
  const ref = normalizeReferralCode(input.ref);
  if (ref) params.push(['ref', ref]);
  const query = params.map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&');
  return `${base}${SMART_LINK_PATHS[input.kind]}/${query ? `?${query}` : ''}`;
}

/** Invitación directa. null sin código (la pantalla de invitar siempre lo tiene). */
export function generateReferralLink(ref: string): string | null {
  return normalizeReferralCode(ref) ? generateShareLink({ kind: 'invite', ref }) : null;
}

export function generateAchievementLink(achievement: string, ref: string | null): string {
  return generateShareLink({ kind: 'achievement', achievement, ref })!;
}

export function generateVictoryLink(ref: string | null): string {
  return generateShareLink({ kind: 'victory', ref })!;
}

export function generateChallengeLink(gameCode: string, ref: string | null): string | null {
  return generateShareLink({ kind: 'challenge', gameCode, ref });
}

export function generateMatchInvitationLink(gameCode: string, ref: string | null): string | null {
  return generateShareLink({ kind: 'party', gameCode, ref });
}

// ---------- leer ----------

/** Lo que trae un enlace: el contenido y, aparte, el código de quien lo compartió. */
export interface ParsedSmartLink {
  /** `challenge` cubre desafíos y salas (la app averigua cuál es con el código). */
  kind: Exclude<SmartLinkKind, 'party'>;
  ref: string | null;
  gameCode: string | null;
  achievement: string | null;
}

/** 'a=1&b=2' → {a:'1', b:'2'} (sin URLSearchParams; el primer valor gana). */
export function parseQuery(query: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const part of query.replace(/^[?#]/, '').split('&')) {
    if (!part) continue;
    const eq = part.indexOf('=');
    const key = safeDecode(eq < 0 ? part : part.slice(0, eq));
    const value = eq < 0 ? '' : safeDecode(part.slice(eq + 1).replace(/\+/g, ' '));
    if (key && !(key in out)) out[key] = value;
  }
  return out;
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

const KIND_BY_PATH: Record<string, ParsedSmartLink['kind']> = {
  invitar: 'invite',
  logro: 'achievement',
  victoria: 'victory',
  jugar: 'challenge',
};

/**
 * Lee un enlace en cualquiera de sus formas: el https de la web (de este dominio), el esquema
 * propio (polygo://logro?ref=…) o la ruta sola (/logro?ref=…). null si no es un enlace inteligente
 * (por ejemplo, un enlace de notificación o del cliente de desarrollo): esos no se tocan.
 */
export function parseSmartLink(input: string, host: string = APP_HOST): ParsedSmartLink | null {
  const raw = (input ?? '').trim();
  if (!raw) return null;
  let rest: string;
  const https = /^https?:\/\/([^/?#]+)(.*)$/i.exec(raw);
  if (https) {
    const linkHost = https[1]!.toLowerCase().replace(/^www\./, '');
    if (linkHost !== host.toLowerCase()) return null;
    rest = https[2] ?? '';
  } else {
    const scheme = /^[a-z][a-z0-9+.-]*:\/\/(.*)$/i.exec(raw);
    // polygo://logro?… : la «host» del esquema propio es la primera parte de la ruta.
    rest = scheme ? `/${scheme[1]}` : raw.startsWith('/') ? raw : `/${raw}`;
  }
  const hashless = rest.split('#')[0]!;
  const q = hashless.indexOf('?');
  const path = (q < 0 ? hashless : hashless.slice(0, q)).replace(/^\/+|\/+$/g, '').toLowerCase();
  const kind = KIND_BY_PATH[path];
  if (!kind) return null;
  const params = parseQuery(q < 0 ? '' : hashless.slice(q + 1));
  const gameCode = normalizeGameCode(params.c);
  return {
    kind,
    ref: normalizeReferralCode(params.ref),
    gameCode,
    achievement: kind === 'achievement' ? normalizeAchievementToken(params.a) : null,
  };
}

// ---------- Google Play Install Referrer ----------

/**
 * Lo que la página web pone en `referrer=` del enlace a Google Play; Play se lo devuelve a la app
 * recién instalada (getInstallReferrerAsync). utm_* para la consola de Play; ref/k/c para la app.
 */
export function installReferrerPayload(link: ParsedSmartLink): string {
  const parts = ['utm_source=polygo_share', 'utm_medium=smart_link', `utm_campaign=${link.kind}`];
  if (link.ref) parts.push(`ref=${link.ref}`);
  parts.push(`k=${link.kind}`);
  if (link.gameCode) parts.push(`c=${link.gameCode}`);
  return parts.join('&');
}

/** El referrer que devuelve Play → enlace leído (null si no vino de un enlace de PolyGo). */
export function parseInstallReferrer(raw: string | null | undefined): ParsedSmartLink | null {
  if (!raw) return null;
  const params = parseQuery(raw);
  if (params.utm_source !== 'polygo_share') return null;
  const kind = (['invite', 'achievement', 'victory', 'challenge'] as const).find(
    (k) => k === params.k,
  );
  const ref = normalizeReferralCode(params.ref);
  if (!kind || !ref) return null;
  return { kind, ref, gameCode: normalizeGameCode(params.c), achievement: null };
}
