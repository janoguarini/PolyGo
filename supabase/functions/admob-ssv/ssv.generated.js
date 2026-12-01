// GENERADO por scripts/build-functions.ts desde shared/ (npm run functions:build). No editar.
// shared/admobSsv.ts
var AD_ENERGY = {
  /** Tope de seguridad por día UTC: en la práctica no hay límite (migración 20270202120000). */
  dailyLimit: 1e3,
  /** Unidades de energía por video. */
  units: 1
};
var ADMOB_VERIFIER_KEYS_URL = "https://www.gstatic.com/admob/reward/verifier-keys.json";
var ENERGY_CUSTOM_DATA = "energy";
var ENERGY_AD_UNITS = [
  "ca-app-pub-6557649928705174/4446039596",
  // polygo_ios_rewarded_energy
  "ca-app-pub-6557649928705174/1141007378"
  // polygo_android_rewarded_energy
];
function parseSsvQuery(rawQuery) {
  const query = rawQuery.startsWith("?") ? rawQuery.slice(1) : rawQuery;
  const cut = query.indexOf("&signature=");
  if (cut <= 0) return null;
  const params = new URLSearchParams(query);
  const get = (k) => params.get(k) ?? "";
  const signature = get("signature");
  const keyId = get("key_id");
  const transactionId = get("transaction_id");
  const userId = get("user_id");
  const timestamp = Number(get("timestamp"));
  const rewardAmount = Number(get("reward_amount"));
  const timestampOk = get("timestamp") !== "" && Number.isFinite(timestamp);
  if (!signature || !keyId || !transactionId || !timestampOk) return null;
  return {
    signedContent: query.slice(0, cut),
    signature,
    keyId,
    adUnit: get("ad_unit"),
    customData: get("custom_data"),
    rewardAmount: Number.isFinite(rewardAmount) ? rewardAmount : 0,
    rewardItem: get("reward_item"),
    timestamp,
    transactionId,
    userId
  };
}
function base64ToBytes(b64) {
  const normal = b64.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normal + "=".repeat((4 - normal.length % 4) % 4);
  const bin = atob(padded);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function derToRawSignature(der) {
  let i = 0;
  if (der[i++] !== 48) return null;
  let len = der[i++];
  if (len & 128) {
    const n = len & 127;
    len = 0;
    for (let k = 0; k < n; k++) len = len << 8 | der[i++];
  }
  if (i + len !== der.length) return null;
  const readInt = () => {
    if (der[i++] !== 2) return null;
    const l = der[i++];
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
async function verifySsvSignature(callback, keys) {
  const key = keys.find((k) => String(k.keyId) === callback.keyId);
  if (!key) return false;
  const raw = derToRawSignature(base64ToBytes(callback.signature));
  if (!raw) return false;
  try {
    const publicKey = await crypto.subtle.importKey(
      "spki",
      base64ToBytes(key.base64),
      { name: "ECDSA", namedCurve: "P-256" },
      false,
      ["verify"]
    );
    return await crypto.subtle.verify(
      { name: "ECDSA", hash: "SHA-256" },
      publicKey,
      raw,
      new TextEncoder().encode(callback.signedContent)
    );
  } catch {
    return false;
  }
}
var SSV_MAX_AGE_MS = 24 * 60 * 60 * 1e3;
var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function isEnergyAdUnit(adUnit) {
  return ENERGY_AD_UNITS.some((id) => id === adUnit || id.endsWith(`/${adUnit}`));
}
function checkEnergyReward(callback, now) {
  if (!callback.adUnit || !isEnergyAdUnit(callback.adUnit)) return { ok: false, reason: "ad_unit" };
  if (callback.customData !== ENERGY_CUSTOM_DATA) return { ok: false, reason: "custom_data" };
  if (!UUID.test(callback.userId)) return { ok: false, reason: "user_id" };
  if (Math.abs(now - callback.timestamp) > SSV_MAX_AGE_MS) return { ok: false, reason: "stale" };
  return {
    ok: true,
    userId: callback.userId.toLowerCase(),
    transactionId: callback.transactionId,
    adUnit: callback.adUnit
  };
}
export {
  ADMOB_VERIFIER_KEYS_URL,
  AD_ENERGY,
  ENERGY_AD_UNITS,
  ENERGY_CUSTOM_DATA,
  SSV_MAX_AGE_MS,
  checkEnergyReward,
  derToRawSignature,
  isEnergyAdUnit,
  parseSsvQuery,
  verifySsvSignature
};
