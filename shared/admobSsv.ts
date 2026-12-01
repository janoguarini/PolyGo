/**
 * Verificación del lado del servidor (SSV) de los anuncios recompensados de AdMob.
 *
 * Cuando un usuario termina un video, Google hace un GET a nuestra Edge Function admob-ssv con la
 * recompensa en la query y una firma ECDSA (P-256, SHA-256) del resto de la query. Sólo si la firma
 * es válida con una de las claves públicas de Google se acredita algo (grant_ad_energy). La app nunca
 * acredita energía: lo que dice el SDK del teléfono no cuenta.
 *
 * Formato (https://developers.google.com/admob/android/ssv):
 *   …?ad_network=…&ad_unit=…&custom_data=…&reward_amount=…&reward_item=…&timestamp=…
 *     &transaction_id=…&user_id=…&signature=…&key_id=…
 * - Lo firmado es la query desde el principio hasta antes de «&signature=» (tal como llegó, sin
 *   decodificar). signature y key_id van siempre al final.
 * - signature: base64url de una firma ECDSA en DER. WebCrypto verifica el formato «r‖s» (64 bytes),
 *   así que se convierte.
 * - Claves: https://www.gstatic.com/admob/reward/verifier-keys.json → {keys: [{keyId, pem, base64}]}.
 *
 * Sin dependencias: sólo WebCrypto (Deno en la Edge Function, Node ≥ 20 en los tests).
 */

/** Espejo de public.ad_energy_config() (un test compara ambos). */
export const AD_ENERGY = {
  /** Tope de seguridad por día UTC: en la práctica no hay límite (migración 20270202120000). */
  dailyLimit: 1000,
  /** Unidades de energía por video. */
  units: 1,
} as const;

/** URL oficial de las claves públicas de verificación de Google. */
export const ADMOB_VERIFIER_KEYS_URL = 'https://www.gstatic.com/admob/reward/verifier-keys.json';

/** custom_data que manda la app con el video de energía. */
export const ENERGY_CUSTOM_DATA = 'energy';

/**
 * Bloques recompensados de energía que se aceptan: sólo los reales de la cuenta de PolyGo. Los de
 * prueba de Google no dan energía (auditoría 2026-12-01: cualquiera con una build de desarrollo podía
 * sumarse energía con anuncios de prueba). Un callback de otro bloque (p. ej. el de marcos) tampoco.
 */
export const ENERGY_AD_UNITS: readonly string[] = [
  'ca-app-pub-6557649928705174/4446039596', // polygo_ios_rewarded_energy
  'ca-app-pub-6557649928705174/1141007378', // polygo_android_rewarded_energy
];

export interface SsvCallback {
  /** Lo firmado: la query cruda hasta antes de «&signature=». */
  signedContent: string;
  signature: string;
  keyId: string;
  adUnit: string;
  customData: string;
  rewardAmount: number;
  rewardItem: string;
  timestamp: number;
  transactionId: string;
  userId: string;
}

/** Lee el callback a partir de la query cruda (sin el «?»). null si falta algo o está mal formado. */
export function parseSsvQuery(rawQuery: string): SsvCallback | null {
  const query = rawQuery.startsWith('?') ? rawQuery.slice(1) : rawQuery;
  const cut = query.indexOf('&signature=');
  if (cut <= 0) return null;
  const params = new URLSearchParams(query);
  const get = (k: string) => params.get(k) ?? '';
  const signature = get('signature');
  const keyId = get('key_id');
  const transactionId = get('transaction_id');
  const userId = get('user_id');
  const timestamp = Number(get('timestamp'));
  const rewardAmount = Number(get('reward_amount'));
  // user_id es opcional para Google: la prueba de la consola de AdMob (firmada de verdad) no lo trae.
  // Sin él no hay premio, pero el callback es válido: checkEnergyReward lo rechaza con 200 «ignored».
  const timestampOk = get('timestamp') !== '' && Number.isFinite(timestamp);
  if (!signature || !keyId || !transactionId || !timestampOk) return null;
  return {
    signedContent: query.slice(0, cut),
    signature,
    keyId,
    adUnit: get('ad_unit'),
    customData: get('custom_data'),
    rewardAmount: Number.isFinite(rewardAmount) ? rewardAmount : 0,
    rewardItem: get('reward_item'),
    timestamp,
    transactionId,
    userId,
  };
}

function base64ToBytes(b64: string): Uint8Array<ArrayBuffer> {
  const normal = b64.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normal + '='.repeat((4 - (normal.length % 4)) % 4);
  const bin = atob(padded);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/** Firma ECDSA en DER (SEQUENCE{INTEGER r, INTEGER s}) → r‖s de 32 + 32 bytes. null si no es DER. */
export function derToRawSignature(der: Uint8Array): Uint8Array<ArrayBuffer> | null {
  let i = 0;
  if (der[i++] !== 0x30) return null;
  let len = der[i++]!;
  if (len & 0x80) {
    const n = len & 0x7f;
    len = 0;
    for (let k = 0; k < n; k++) len = (len << 8) | der[i++]!;
  }
  if (i + len !== der.length) return null;
  const readInt = (): Uint8Array | null => {
    if (der[i++] !== 0x02) return null;
    const l = der[i++]!;
    let v = der.slice(i, i + l);
    i += l;
    while (v.length > 32 && v[0] === 0) v = v.slice(1);
    if (v.length > 32) return null;
    const out = new Uint8Array(32);
    out.set(v, 32 - v.length);
    return out;
  };
  const r = readInt();
  const s = readInt();
  if (!r || !s || i !== der.length) return null;
  const raw = new Uint8Array(64);
  raw.set(r, 0);
  raw.set(s, 32);
  return raw;
}

export interface VerifierKey {
  keyId: number | string;
  /** Clave pública SPKI en base64 (sin encabezados PEM). */
  base64: string;
}

/** ¿La firma del callback es válida con la clave de Google que indica key_id? */
export async function verifySsvSignature(
  callback: Pick<SsvCallback, 'signedContent' | 'signature' | 'keyId'>,
  keys: readonly VerifierKey[],
): Promise<boolean> {
  const key = keys.find((k) => String(k.keyId) === callback.keyId);
  if (!key) return false;
  const raw = derToRawSignature(base64ToBytes(callback.signature));
  if (!raw) return false;
  try {
    const publicKey = await crypto.subtle.importKey(
      'spki',
      base64ToBytes(key.base64),
      { name: 'ECDSA', namedCurve: 'P-256' },
      false,
      ['verify'],
    );
    return await crypto.subtle.verify(
      { name: 'ECDSA', hash: 'SHA-256' },
      publicKey,
      raw,
      new TextEncoder().encode(callback.signedContent),
    );
  } catch {
    return false;
  }
}

/** Antigüedad máxima aceptada de un callback (Google reintenta durante un rato). */
export const SSV_MAX_AGE_MS = 24 * 60 * 60 * 1000;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type EnergyRewardCheck =
  | { ok: true; userId: string; transactionId: string; adUnit: string }
  | { ok: false; reason: 'ad_unit' | 'custom_data' | 'user_id' | 'stale' };

/**
 * ¿Es uno de nuestros bloques de energía? Google manda en el callback sólo el número del bloque
 * («1141007378»), no el id completo («ca-app-pub-…/1141007378»): se aceptan las dos formas.
 * (Hasta 2026-12-01 sólo se aceptaba el id completo y ningún video daba energía.)
 */
export function isEnergyAdUnit(adUnit: string): boolean {
  return ENERGY_AD_UNITS.some((id) => id === adUnit || id.endsWith(`/${adUnit}`));
}

/** Reglas de un callback ya firmado para dar energía (bloque, custom_data, usuario y antigüedad). */
export function checkEnergyReward(callback: SsvCallback, now: number): EnergyRewardCheck {
  if (!callback.adUnit || !isEnergyAdUnit(callback.adUnit)) return { ok: false, reason: 'ad_unit' };
  if (callback.customData !== ENERGY_CUSTOM_DATA) return { ok: false, reason: 'custom_data' };
  if (!UUID.test(callback.userId)) return { ok: false, reason: 'user_id' };
  if (Math.abs(now - callback.timestamp) > SSV_MAX_AGE_MS) return { ok: false, reason: 'stale' };
  return {
    ok: true,
    userId: callback.userId.toLowerCase(),
    transactionId: callback.transactionId,
    adUnit: callback.adUnit,
  };
}
