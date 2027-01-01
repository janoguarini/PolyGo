/**
 * Envío directo a Apple (APNs) de las Live Activities: Expo no las cubre. Lo usa push-worker.
 *
 * Apple habla sólo HTTP/2 (el fetch de Deno lo negocia solo) y pide un permiso firmado con la clave .p8, que se
 * reutiliza entre 20 y 60 minutos. Cada corrida de la función empieza sin memoria: el permiso vigente lo
 * guarda quien llama (`store`). Ni la clave, ni el permiso, ni los tokens salen en errores o registros.
 */
const HOSTS = {
  production: 'https://api.push.apple.com',
  development: 'https://api.sandbox.push.apple.com',
} as const;
export type ApnsEnvironment = keyof typeof HOSTS;

export const APP_BUNDLE_ID = 'com.polygoidiomas.app';
const TIMEOUT_MS = 10_000;
/** Apple rechaza un permiso de más de una hora. */
const TOKEN_LIFE_S = 50 * 60;

export interface ApnsKeys {
  /** El archivo .p8 tal cual (secreto APNS_KEY). */
  key: string;
  keyId: string;
  teamId: string;
}

export interface ApnsTokenStore {
  load(signer: string): Promise<{ token: string; issued_at: number } | null>;
  /** Con token nulo, lo borra. */
  save(signer: string, token: string | null, issuedAt: number): Promise<void>;
}

export interface ApnsRequest {
  token: string;
  environment: ApnsEnvironment;
  /** Hasta cuándo puede esperar a un teléfono apagado (segundos). */
  expiration: number;
  payload: unknown;
}

/**
 * sent: aceptado · dead: ese token ya no existe · retry: probar más tarde · problem: configuración nuestra,
 * hay que mirarlo · unknown: Apple no contestó a tiempo y pudo haberlo recibido.
 */
export type ApnsOutcome = 'sent' | 'dead' | 'retry' | 'problem' | 'unknown';
export interface ApnsResult {
  outcome: ApnsOutcome;
  error?: string;
  message?: string;
}

const encoder = new TextEncoder();
const base64url = (data: Uint8Array | string): string => {
  const bytes = typeof data === 'string' ? encoder.encode(data) : data;
  return btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
};

/** Firma ES256 (JWT) con la clave .p8. */
export async function signApnsToken(keys: ApnsKeys, issuedAt: number): Promise<string> {
  // Pegada en un secreto puede venir con los saltos de línea escritos como \n.
  const der = keys.key
    .replace(/\\n/g, '')
    .replace(/-----[^-]+-----/g, '')
    .replace(/\s/g, '');
  const key = await crypto.subtle.importKey(
    'pkcs8',
    Uint8Array.from(atob(der), (c) => c.charCodeAt(0)),
    { name: 'ECDSA', namedCurve: 'P-256' },
    false,
    ['sign'],
  );
  const unsigned = `${base64url(JSON.stringify({ alg: 'ES256', kid: keys.keyId }))}.${base64url(
    JSON.stringify({ iss: keys.teamId, iat: issuedAt }),
  )}`;
  const signature = await crypto.subtle.sign(
    { name: 'ECDSA', hash: 'SHA-256' },
    key,
    encoder.encode(unsigned),
  );
  return `${unsigned}.${base64url(new Uint8Array(signature))}`;
}

function outcomeOf(status: number, reason: string): ApnsOutcome {
  if (status === 200) return 'sent';
  if (status === 410 || reason === 'BadDeviceToken') return 'dead';
  // ExpiredProviderToken: el permiso guardado venció; el próximo se firma de nuevo.
  if (status === 429 || status >= 500 || reason === 'ExpiredProviderToken') return 'retry';
  return 'problem';
}

/** Una sesión de envío: firma una sola vez y, si Apple rechaza la clave, no insiste con los demás. */
export function createApnsSender(deps: {
  keys: ApnsKeys;
  store: ApnsTokenStore;
  fetch?: typeof fetch;
  now?: () => number;
}): (request: ApnsRequest) => Promise<ApnsResult> {
  const doFetch = deps.fetch ?? fetch;
  const now = deps.now ?? Date.now;
  const signer = `${deps.keys.teamId}.${deps.keys.keyId}`;
  let permit: Promise<string> | null = null;
  const refused: Partial<Record<ApnsEnvironment, ApnsResult>> = {};

  const authorize = async (): Promise<string> => {
    const seconds = Math.floor(now() / 1000);
    const saved = await deps.store.load(signer);
    if (saved && seconds - saved.issued_at < TOKEN_LIFE_S) return saved.token;
    const token = await signApnsToken(deps.keys, seconds);
    await deps.store.save(signer, token, seconds);
    return token;
  };

  return async ({ token, environment, expiration, payload }) => {
    const before = refused[environment];
    if (before) return before;
    let bearer: string;
    try {
      bearer = await (permit ??= authorize());
    } catch {
      return { outcome: 'problem', error: 'ApnsBadKey', message: 'APNS_KEY no es una clave .p8' };
    }
    let status: number;
    let reason: string;
    try {
      const res = await doFetch(`${HOSTS[environment]}/3/device/${token}`, {
        method: 'POST',
        headers: {
          authorization: `bearer ${bearer}`,
          'apns-topic': `${APP_BUNDLE_ID}.push-type.liveactivity`,
          'apns-push-type': 'liveactivity',
          'apns-priority': '10',
          'apns-expiration': String(expiration),
          'content-type': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      status = res.status;
      const body = (await res.json().catch(() => null)) as { reason?: unknown } | null;
      reason = typeof body?.reason === 'string' ? body.reason : `apns_http_${status}`;
    } catch (e) {
      const slow = e instanceof Error && (e.name === 'TimeoutError' || e.name === 'AbortError');
      return slow
        ? { outcome: 'unknown', error: 'ApnsTimeout' }
        : { outcome: 'retry', error: 'ApnsUnreachable' };
    }
    const outcome = outcomeOf(status, reason);
    if (outcome === 'sent') return { outcome };
    const result: ApnsResult = { outcome, error: reason, message: `Apple respondió ${status}` };
    if (status === 403) {
      refused[environment] = result;
      await deps.store.save(signer, null, 0).catch(() => {});
    }
    return result;
  };
}
