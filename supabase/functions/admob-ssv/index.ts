// admob-ssv: verificación del lado del servidor (SSV) de los videos recompensados de AdMob.
//
// Google llama a esta URL (GET) cuando un usuario termina un video recompensado. La URL se configura
// en AdMob → la app → Bloques de anuncios → polygo_*_rewarded_energy → Configuración avanzada →
// «Verificación del lado del servidor»:
//   https://wtymosvsymzoosxscnxi.supabase.co/functions/v1/admob-ssv
//
// Reglas (shared/admobSsv.ts, migración 20270126120000_ad_energy_rewards.sql):
//   1. La firma ECDSA de Google tiene que ser válida con sus claves públicas (verifier-keys.json).
//      Sin firma válida → 403 y no se toca nada. Lo que diga la app nunca cuenta.
//   2. Bloque de energía, custom_data «energy», user_id = UUID de la cuenta, timestamp reciente.
//   3. grant_ad_energy (service_role) decide: +1 energía si no es Plus / Sin publicidad, si le quedan
//      videos hoy (3 por día UTC) y si la energía no está llena. Idempotente por transaction_id.
//
// La consola de AdMob prueba la URL con un callback firmado de verdad, pero sin user_id
// (ad_unit 1234567890): firma válida, sin premio → 200 «ignored», y la URL se acepta.
//
// Responde 200 a todo callback con firma válida (aunque no dé premio), para que Google no reintente
// algo que ya se decidió. Un error de la base responde 500: Google reintenta y la transacción no se
// cuenta dos veces.
//
// Desplegar con --no-verify-jwt: Google no manda un JWT de Supabase.
import { createClient } from 'npm:@supabase/supabase-js@2';

import {
  ADMOB_VERIFIER_KEYS_URL,
  checkEnergyReward,
  parseSsvQuery,
  verifySsvSignature,
} from './ssv.generated.js';

type VerifierKey = { keyId: number | string; base64: string };

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

function secretKey(): string {
  const keys = Deno.env.get('SUPABASE_SECRET_KEYS');
  if (keys) {
    const parsed = JSON.parse(keys) as Record<string, string>;
    if (parsed.default) return parsed.default;
  }
  return Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
}

// Las claves de Google cambian poco: se guardan en memoria una hora. Si llega un key_id que no
// está, se vuelven a pedir (Google pudo haber rotado las claves).
let cachedKeys: { keys: VerifierKey[]; at: number } | null = null;
const KEYS_TTL_MS = 60 * 60 * 1000;

async function verifierKeys(force = false): Promise<VerifierKey[]> {
  if (!force && cachedKeys && Date.now() - cachedKeys.at < KEYS_TTL_MS) return cachedKeys.keys;
  const res = await fetch(ADMOB_VERIFIER_KEYS_URL);
  if (!res.ok) throw new Error(`verifier_keys_${res.status}`);
  const body = (await res.json()) as { keys?: VerifierKey[] };
  const keys = body.keys ?? [];
  cachedKeys = { keys, at: Date.now() };
  return keys;
}

Deno.serve(async (req) => {
  if (req.method !== 'GET') return json({ error: 'method_not_allowed' }, 405);
  const url = new URL(req.url);
  // La query cruda: lo firmado es el texto tal como llegó, sin decodificar.
  const callback = parseSsvQuery(url.search);
  if (!callback) return json({ error: 'bad_request' }, 400);

  let keys: VerifierKey[];
  try {
    keys = await verifierKeys();
    if (!keys.some((k) => String(k.keyId) === callback.keyId)) keys = await verifierKeys(true);
  } catch (e) {
    console.error('admob-ssv keys', e);
    return json({ error: 'keys_unavailable' }, 500);
  }
  if (!(await verifySsvSignature(callback, keys))) return json({ error: 'bad_signature' }, 403);

  const check = checkEnergyReward(callback, Date.now());
  if (!check.ok) {
    // Firma válida pero no es un video de energía nuestro (o es viejo): se acepta sin premio.
    console.warn('admob-ssv ignored', check.reason, callback.transactionId);
    return json({ ok: true, status: 'ignored', reason: check.reason });
  }

  const db = createClient(Deno.env.get('SUPABASE_URL') ?? '', secretKey(), {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await db.rpc('grant_ad_energy', {
    p_user: check.userId,
    p_transaction: check.transactionId,
    p_ad_unit: check.adUnit,
    p_placement: 'energy',
  });
  if (error) {
    // Cuenta inexistente: no tiene sentido que Google reintente.
    if (error.message.includes('unknown_user')) {
      return json({ ok: true, status: 'unknown_user' });
    }
    console.error('admob-ssv grant', error.message);
    return json({ error: 'grant_failed' }, 500);
  }
  return json({ ok: true, ...(data as Record<string, unknown>) });
});
