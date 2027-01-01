import { useSyncExternalStore } from 'react';
import { Platform } from 'react-native';

import { env } from '@/lib/env';
import { readInstallFile, writeInstallFile } from '@/lib/installFile';
import { callPendingRpc, isMissingRpc } from '@/lib/pendingRpc';

import { widgetsSupported } from './sync';

/**
 * Este iPhone en el servidor, para que «Salva tu racha» salga con la app cerrada (docs/STREAK_LOCK_ALERT.md).
 *
 * Con el iPhone bloqueado, iOS puede despertar la app unos segundos sin dejarle leer el llavero: no hay
 * sesión. Por eso el identificador del teléfono vive en un archivo, y guardar el token de cierre u olvidar el
 * teléfono se hacen sólo con él.
 */
export const streakAlertSupported = widgetsSupported && Platform.OS === 'ios';

const FILE = 'streak-alert.json';
const REQUEST_MS = 5_000;
/** Al cerrar sesión no se espera más que esto: lo que falte se reintenta después. */
const SIGN_OUT_WAIT_MS = 6_000;
/** Sin cambios, cada cuánto se vuelve a registrar (y se relee el interruptor). */
const REFRESH_MS = 10 * 60_000;

interface Saved {
  /** Identificador de esta instalación; secreto. */
  device: string;
  /** Cuenta registrada y si el aviso está prendido para ella. */
  account: string | null;
  on: boolean;
  /** Quedó por avisarle al servidor que se olvide de este teléfono. */
  forget: boolean;
}

export interface StreakAlertDevice {
  account: string;
  token: string;
  timeZone: string;
  environment: 'development' | 'production';
  images: Record<string, string>;
}

let saved: Promise<Saved> | null = null;
/** Lo que ya se sabe de la cuenta, para las pantallas. */
let known: { account: string; on: boolean } | null = null;
let registered: { key: string; at: number } | null = null;
let lastActivityToken: string | null | undefined;
let queue: Promise<unknown> = Promise.resolve();
const listeners = new Set<() => void>();

function setKnown(next: typeof known) {
  known = next;
  listeners.forEach((l) => l());
}

function load(): Promise<Saved> {
  saved ??= (async () => {
    const file = await readInstallFile<Saved>(FILE);
    if (file?.device) {
      if (file.account && !known) setKnown({ account: file.account, on: file.on });
      return file;
    }
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const crypto = require('expo-crypto') as typeof import('expo-crypto');
    const fresh: Saved = { device: crypto.randomUUID(), account: null, on: false, forget: false };
    await writeInstallFile(FILE, fresh);
    return fresh;
  })();
  saved.catch(() => {
    saved = null;
  });
  return saved;
}

async function save(change: Partial<Saved>): Promise<void> {
  const next = { ...(await load()), ...change };
  saved = Promise.resolve(next);
  await writeInstallFile(FILE, next);
}

/** De a uno y en orden: olvidar y volver a registrar no se pueden cruzar. */
function inOrder<T>(run: () => Promise<T>): Promise<T> {
  const result = queue.then(run);
  queue = result.catch(() => {});
  return result;
}

/** Llamada sin sesión, sólo con la clave pública. */
async function callAsDevice(fn: string, args: Record<string, unknown>): Promise<void> {
  if (!env) return;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_MS);
  try {
    const res = await fetch(`${env.supabaseUrl}/rest/v1/rpc/${fn}`, {
      method: 'POST',
      headers: { apikey: env.supabaseAnonKey, 'content-type': 'application/json' },
      body: JSON.stringify(args),
      signal: controller.signal,
    });
    // 404: la base todavía no tiene la función; no hay nada que guardar ni que olvidar.
    if (!res.ok && res.status !== 404) throw new Error(`${fn} ${res.status}`);
  } finally {
    clearTimeout(timer);
  }
}

/** Registra este teléfono en la cuenta y guarda si el aviso está prendido para ella. */
export function registerStreakAlertDevice(d: StreakAlertDevice): Promise<void> {
  return inOrder(async () => {
    const key = JSON.stringify(d);
    if (registered?.key === key && Date.now() - registered.at < REFRESH_MS) return;
    const { device } = await load();
    let on = false;
    try {
      on =
        (await callPendingRpc<boolean>('register_streak_alert_device', {
          p_device: device,
          p_token: d.token,
          p_time_zone: d.timeZone,
          p_environment: d.environment,
          p_images: d.images,
        })) === true;
    } catch (e) {
      // Base sin 20270510120000_streak_lock_alert: todo sigue como antes.
      if (!isMissingRpc(e)) throw e;
    }
    registered = { key, at: Date.now() };
    await save({ account: d.account, on, forget: false });
    setKnown({ account: d.account, on });
  });
}

/** Este iPhone no puede recibirlo (iOS viejo o Actividades en vivo apagadas): no se le manda. */
export async function streakAlertUnavailable(account: string): Promise<void> {
  await forgetStreakAlertDevice();
  setKnown({ account, on: false });
}

/** Apagó los recordatorios o cerró sesión. Sin red queda anotado y lo termina finishForgetting. */
export function forgetStreakAlertDevice(): Promise<void> {
  if (!streakAlertSupported) return Promise.resolve();
  return inOrder(async () => {
    const state = await load();
    registered = null;
    lastActivityToken = undefined;
    if (known) setKnown({ ...known, on: false });
    // Nunca se registró: el servidor no tiene nada.
    if (!state.account && !state.forget) return;
    await save({ account: null, on: false, forget: true });
    await callAsDevice('forget_streak_alert_device', { p_device: state.device });
    await save({ forget: false });
  }).catch(() => {});
}

/** Antes de cerrar la sesión, sin trabarla. */
export function forgetBeforeSignOut(): Promise<void> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return Promise.race([
    forgetStreakAlertDevice(),
    new Promise<void>((done) => (timer = setTimeout(done, SIGN_OUT_WAIT_MS))),
  ]).finally(() => clearTimeout(timer));
}

/** Lo que quedó pendiente por falta de red. */
export async function finishForgetting(): Promise<void> {
  if (!streakAlertSupported) return;
  const state = await load().catch(() => null);
  if (state?.forget) await forgetStreakAlertDevice();
}

/** ¿La app puede mostrarlo ahora? No, si esta noche ya salió en este teléfono. */
export async function claimStreakAlert(): Promise<boolean> {
  const { device } = await load();
  try {
    return (await callPendingRpc<boolean>('claim_streak_alert', { p_device: device })) !== false;
  } catch (e) {
    if (isMissingRpc(e)) return true;
    throw e;
  }
}

/** El token para que el servidor pueda cerrar la actividad en curso; null: ya la cerró la app. */
export async function saveActivityToken(token: string | null): Promise<void> {
  if (token === lastActivityToken) return;
  lastActivityToken = token;
  for (const wait of [0, 1_000, 3_000]) {
    if (wait) await new Promise((done) => setTimeout(done, wait));
    // Mientras se reintentaba llegó otro.
    if (token !== lastActivityToken) return;
    try {
      const { device } = await load();
      await callAsDevice('save_streak_alert_activity', { p_device: device, p_token: token });
      return;
    } catch {
      // Se reintenta.
    }
  }
  if (token === lastActivityToken) lastActivityToken = undefined;
}

/** ¿Está prendido para esta cuenta en este teléfono? null: todavía no se sabe. */
export function useStreakAlertOn(account: string | null): boolean | null {
  const state = useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => known,
    () => known,
  );
  if (!streakAlertSupported) return false;
  return state && state.account === account ? state.on : null;
}

/** Sólo para tests. */
export function resetStreakAlertDeviceForTests(): void {
  saved = null;
  known = null;
  registered = null;
  lastActivityToken = undefined;
  queue = Promise.resolve();
}
