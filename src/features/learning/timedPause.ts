import * as SecureStore from 'expo-secure-store';
import { useEffect, useSyncExternalStore } from 'react';

/** Cuánto dura una pausa de «Ahora no puedo hablar / escuchar». */
export const PAUSE_MINUTES = 15;

/**
 * Pausa con vencimiento guardada en el teléfono (vale aunque se cierre la app o se empiece otra
 * lección). Una por cosa: hablar y escuchar se pausan por separado.
 */
export function createTimedPause(key: string) {
  let until = 0;
  let loaded: Promise<void> | null = null;
  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach((l) => l());

  /** Lee la pausa guardada (una vez por arranque de la app). */
  function load(): Promise<void> {
    loaded ??= SecureStore.getItemAsync(key)
      .then((raw) => {
        const value = Number(raw);
        if (Number.isFinite(value) && value > until) {
          until = value;
          emit();
        }
      })
      .catch(() => {});
    return loaded;
  }

  function isPaused(now = Date.now()): boolean {
    return until > now;
  }

  function pause(now = Date.now()): void {
    until = now + PAUSE_MINUTES * 60_000;
    emit();
    void SecureStore.setItemAsync(key, String(until)).catch(() => {});
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  /** true mientras dure la pausa; vuelve a false sola cuando vence. */
  function usePaused(): boolean {
    const paused = useSyncExternalStore(subscribe, () => isPaused());
    useEffect(() => {
      void load();
    }, []);
    useEffect(() => {
      if (!paused) return;
      const timer = setTimeout(emit, Math.max(0, until - Date.now()) + 50);
      return () => clearTimeout(timer);
    }, [paused]);
    return paused;
  }

  /** Sólo para tests. */
  function reset(): void {
    until = 0;
    loaded = null;
  }

  return { load, isPaused, pause, usePaused, reset };
}
