import * as SecureStore from 'expo-secure-store';
import { useEffect, useSyncExternalStore } from 'react';

/**
 * «👆 Palabra nueva: tócala para ver qué significa» se explica UNA sola vez en el teléfono. Después
 * alcanza con el chip «NUEVA» y el subrayado: el usuario ya entendió que se puede tocar.
 * Queda en pantalla durante ese ejercicio y no vuelve más.
 */
const KEY = 'polygo.newWordTipDone';

let done: boolean | null = null; // null = todavía no se leyó
let loading: Promise<void> | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function load() {
  loading ??= SecureStore.getItemAsync(KEY)
    .then((raw) => {
      done = done === true || raw === '1';
      emit();
    })
    .catch(() => {
      done ??= false;
      emit();
    });
  return loading;
}

/** Marca la explicación como vista (se mostró una vez). */
export function markNewWordTipDone() {
  if (done === true) return;
  done = true;
  emit();
  void SecureStore.setItemAsync(KEY, '1').catch(() => {});
}

/** true = hay que mostrar la explicación. Mientras se lee lo guardado, false (no parpadea). */
export function useShowNewWordTip(): boolean {
  const value = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => done,
  );
  useEffect(() => {
    void load();
  }, []);
  return value === false;
}

/** Sólo para tests. */
export function resetNewWordTip() {
  done = null;
  loading = null;
}
