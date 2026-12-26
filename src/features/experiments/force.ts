import { useEffect, useSyncExternalStore } from 'react';

import { deviceStorage } from '@/lib/secureStorage';

import type { ExperimentFlag, ExperimentVariant } from './config';

/**
 * Forzar A o B desde Ajustes, para probar en el teléfono. Sólo existe con EXPO_PUBLIC_EXPERIMENTS_FORCE
 * (eas.json: development y preview; .env.development: «expo start»). app.config.ts corta el build de
 * producción si la variable aparece. Lo forzado nunca se avisa a PostHog.
 */
const KEY = 'polygo.exp-force';

export type Forced = Partial<Record<ExperimentFlag, ExperimentVariant>>;

export function forceAllowed(): boolean {
  return process.env.EXPO_PUBLIC_EXPERIMENTS_FORCE === '1';
}

const NONE: Forced = {};
let forced: Forced | null = null;
let loading: Promise<Forced> | null = null;
const listeners = new Set<() => void>();

function set(next: Forced) {
  forced = next;
  listeners.forEach((l) => l());
}

export async function loadForced(): Promise<Forced> {
  if (!forceAllowed()) return NONE;
  if (forced) return forced;
  loading ??= deviceStorage
    .getItem(KEY)
    .then((raw) => (raw ? (JSON.parse(raw) as Forced) : NONE))
    .catch(() => NONE)
    .then((value) => {
      if (!forced) set(value);
      return forced ?? value;
    });
  return loading;
}

/** null = «Normal» (lo que diga PostHog). */
export async function setForced(flag: ExperimentFlag, variant: ExperimentVariant | null) {
  if (!forceAllowed()) return;
  const next = { ...(await loadForced()) };
  if (variant) next[flag] = variant;
  else delete next[flag];
  set(next);
  await deviceStorage.setItem(KEY, JSON.stringify(next));
}

export async function clearForced() {
  if (!forceAllowed()) return;
  set(NONE);
  await deviceStorage.removeItem(KEY);
}

/** Lo forzado en este teléfono; null mientras se lee. Fuera de development y preview, siempre vacío. */
export function useForced(): Forced | null {
  const value = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => (forceAllowed() ? forced : NONE),
    () => NONE,
  );
  useEffect(() => {
    void loadForced();
  }, []);
  return value;
}

/** Sólo para tests. */
export function __resetForced() {
  forced = null;
  loading = null;
}
