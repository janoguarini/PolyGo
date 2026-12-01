import { generateKeyPairSync, sign, webcrypto } from 'node:crypto';

import {
  AD_ENERGY,
  ENERGY_CUSTOM_DATA,
  checkEnergyReward,
  derToRawSignature,
  parseSsvQuery,
  verifySsvSignature,
} from '../admobSsv';

// El entorno de jest de la app no siempre trae WebCrypto global: se usa el de Node.
if (!(globalThis as { crypto?: Crypto }).crypto?.subtle) {
  Object.defineProperty(globalThis, 'crypto', { value: webcrypto, configurable: true });
}

// Un par de claves P-256 como las de Google; la pública en SPKI base64 (formato de verifier-keys.json).
const { publicKey, privateKey } = generateKeyPairSync('ec', { namedCurve: 'P-256' });
const KEY_ID = '3335741209';
const keys = [
  {
    keyId: Number(KEY_ID),
    base64: publicKey.export({ type: 'spki', format: 'der' }).toString('base64'),
  },
];

const USER = '267762e4-8145-4e48-900b-9b14ccefb59b';
const NOW = Date.parse('2026-12-01T12:00:00Z');

/** Arma la query como la manda Google: los datos, la firma DER en base64url y el key_id al final. */
function callback(overrides: Record<string, string | null> = {}): string {
  const fields: Record<string, string | null> = {
    ad_network: '5450213213286189855',
    ad_unit: 'ca-app-pub-6557649928705174/4446039596',
    custom_data: ENERGY_CUSTOM_DATA,
    reward_amount: '1',
    reward_item: 'energy',
    timestamp: String(NOW),
    transaction_id: 'tx-123abc',
    user_id: USER,
    ...overrides,
  };
  const content = Object.entries(fields)
    .filter((e): e is [string, string] => e[1] !== null)
    .map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
    .join('&');
  const der = sign('sha256', Buffer.from(content), { key: privateKey, dsaEncoding: 'der' });
  return `${content}&signature=${der.toString('base64url')}&key_id=${KEY_ID}`;
}

describe('verificación SSV de AdMob', () => {
  it('acepta una firma válida de Google y lee los datos del video', async () => {
    const cb = parseSsvQuery(callback())!;
    expect(cb).toMatchObject({
      adUnit: 'ca-app-pub-6557649928705174/4446039596',
      customData: 'energy',
      rewardAmount: 1,
      transactionId: 'tx-123abc',
      userId: USER,
      timestamp: NOW,
    });
    expect(await verifySsvSignature(cb, keys)).toBe(true);
  });

  it('rechaza si se toca cualquier dato firmado, la firma o la clave', async () => {
    const good = callback();
    const tampered = parseSsvQuery(good.replace('user_id=267762e4', 'user_id=367762e4'))!;
    expect(await verifySsvSignature(tampered, keys)).toBe(false);
    const cb = parseSsvQuery(good)!;
    expect(await verifySsvSignature({ ...cb, keyId: '999' }, keys)).toBe(false);
    expect(await verifySsvSignature({ ...cb, signature: 'AAAA' }, keys)).toBe(false);
    const other = generateKeyPairSync('ec', { namedCurve: 'P-256' }).publicKey;
    expect(
      await verifySsvSignature(cb, [
        { keyId: KEY_ID, base64: other.export({ type: 'spki', format: 'der' }).toString('base64') },
      ]),
    ).toBe(false);
  });

  it('la prueba de la consola de AdMob (firmada, sin user_id) es válida pero no da energía', async () => {
    // Así prueba Google la URL antes de guardarla: firma real, bloque ficticio y sin user_id.
    const cb = parseSsvQuery(
      callback({ ad_unit: '1234567890', custom_data: null, user_id: null, reward_item: 'Reward' }),
    )!;
    expect(cb).not.toBeNull();
    expect(cb.userId).toBe('');
    expect(await verifySsvSignature(cb, keys)).toBe(true);
    expect(checkEnergyReward(cb, NOW)).toEqual({ ok: false, reason: 'ad_unit' });
    // Un video de energía real sin user_id (la app no lo mandó): tampoco da energía, sin reintentos.
    const noUser = parseSsvQuery(callback({ user_id: null }))!;
    expect(checkEnergyReward(noUser, NOW)).toEqual({ ok: false, reason: 'user_id' });
  });

  it('sin firma o sin transacción no hay callback', () => {
    expect(parseSsvQuery('ad_unit=x&user_id=y')).toBeNull();
    expect(parseSsvQuery(callback().replace(/transaction_id=[^&]*&/, ''))).toBeNull();
  });

  it('convierte firmas DER (con ceros de relleno) a r‖s de 64 bytes', () => {
    const der = sign('sha256', Buffer.from('x'), { key: privateKey, dsaEncoding: 'der' });
    expect(derToRawSignature(new Uint8Array(der))).toHaveLength(64);
    expect(derToRawSignature(new Uint8Array([1, 2, 3]))).toBeNull();
  });

  it('sólo da energía con el bloque de energía, custom_data «energy», un usuario real y a tiempo', () => {
    const ok = checkEnergyReward(parseSsvQuery(callback())!, NOW);
    expect(ok).toEqual({
      ok: true,
      userId: USER,
      transactionId: 'tx-123abc',
      adUnit: 'ca-app-pub-6557649928705174/4446039596',
    });
    const skin = parseSsvQuery(callback({ ad_unit: 'ca-app-pub-6557649928705174/3224245233' }))!;
    expect(checkEnergyReward(skin, NOW)).toEqual({ ok: false, reason: 'ad_unit' });
    // Lo que manda Google de verdad: sólo el número del bloque.
    const real = parseSsvQuery(callback({ ad_unit: '1141007378' }))!;
    expect(checkEnergyReward(real, NOW)).toMatchObject({ ok: true, adUnit: '1141007378' });
    const otherNumber = parseSsvQuery(callback({ ad_unit: '3224245233' }))!;
    expect(checkEnergyReward(otherNumber, NOW)).toEqual({ ok: false, reason: 'ad_unit' });
    expect(checkEnergyReward(parseSsvQuery(callback({ custom_data: 'skin' }))!, NOW)).toEqual({
      ok: false,
      reason: 'custom_data',
    });
    expect(checkEnergyReward(parseSsvQuery(callback({ user_id: 'alguien' }))!, NOW)).toEqual({
      ok: false,
      reason: 'user_id',
    });
    expect(checkEnergyReward(parseSsvQuery(callback())!, NOW + 2 * 86_400_000)).toEqual({
      ok: false,
      reason: 'stale',
    });
  });

  it('las reglas de energía por video son las decididas (3 por día, +1)', () => {
    expect(AD_ENERGY).toEqual({ dailyLimit: 1000, units: 1 });
  });
});
