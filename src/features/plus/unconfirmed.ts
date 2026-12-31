import { createStore, useStore } from 'zustand';

import type { EnergySnapshot, EnergyView } from '@shared/energy';

/**
 * Lo terminado que gasta energía y el servidor todavía no confirmó: lecciones en vuelo o guardadas en el
 * teléfono (lessonOutbox) y cobros de Práctica libre y de saltar de nivel.
 *
 * Es la única fuente de «cuánta energía queda» entre que terminas y que vuelve la lectura del servidor:
 * useEnergy muestra esa lectura MENOS lo que está acá. Una lectura pedida antes de la confirmación no
 * cuenta todavía ese gasto, así que se sigue descontando hasta que llega una pedida después.
 */
export type SaveState =
  /** Mandándose. */
  | 'sending'
  /** El servidor la rechazó por falta de energía: queda en el teléfono hasta que haya. */
  | 'no_energy'
  /** No llegó por la red, o el servidor falló: queda en el teléfono y se reenvía. */
  | 'network'
  | 'server'
  | 'saved'
  /** Rechazo definitivo: no se guardó ni gastó energía. */
  | 'rejected';

export interface Unconfirmed {
  id: string;
  userId: string;
  /** Sólo en lecciones. */
  lessonId: string | null;
  /** Hora del teléfono a la que empezó (ms). El servidor no guarda lecciones de hace más de 3 horas. */
  startedAt: number | null;
  state: SaveState;
  /** El servidor la rechazó alguna vez por falta de energía: se avisa hasta que se guarda, y al guardarse. */
  owed?: boolean;
  /** Momento del último cambio, en el orden de energyTick(). */
  at: number;
}

let ticks = 0;
/** Orden de los hechos en esta sesión de la app: no depende del reloj del teléfono. */
export const energyTick = (): number => ++ticks;

type Entries = readonly Unconfirmed[];
export const unconfirmedStore = createStore<{ entries: Entries }>(() => ({ entries: [] }));

const withState = (e: Omit<Unconfirmed, 'at'>, state: SaveState): Unconfirmed => ({
  ...e,
  state,
  owed: e.owed || state === 'no_energy',
  at: energyTick(),
});

export function putUnconfirmed(entry: Omit<Unconfirmed, 'at'>): void {
  unconfirmedStore.setState(({ entries }) => {
    const before = entries.find((e) => e.id === entry.id);
    // Reenviar una que espera energía no la saca de la espera: sale cuando el servidor contesta.
    const state =
      before?.state === 'no_energy' && entry.state === 'sending' ? before.state : entry.state;
    return {
      entries: [
        ...entries.filter((e) => e.id !== entry.id),
        withState({ ...entry, owed: before?.owed }, state),
      ],
    };
  });
}

export function setUnconfirmed(id: string, state: SaveState): void {
  unconfirmedStore.setState(({ entries }) => ({
    entries: entries.map((e) => (e.id === id ? withState(e, state) : e)),
  }));
}

export const isUnsaved = (e: Unconfirmed): boolean => e.state !== 'saved' && e.state !== 'rejected';

/** Cuántos gastos le faltan a una lectura pedida en el momento `askedAt`. */
export function missingCharges(
  entries: Entries,
  userId: string | undefined,
  askedAt: number,
): number {
  return entries.filter(
    (e) => e.userId === userId && (isUnsaved(e) || (e.state === 'saved' && e.at > askedAt)),
  ).length;
}

export function useUnconfirmed<T>(select: (entries: Entries) => T): T {
  return useStore(unconfirmedStore, (s) => select(s.entries));
}

/** La energía que se muestra; `reserved`: lo que se le descontó a la lectura del servidor. */
export type EnergyNow = EnergyView & { reserved?: number };

/** Lectura del servidor menos `charges` gastos sin confirmar. Con Plus no se descuenta nada. */
export function withUnconfirmed(
  view: EnergyView,
  snapshot: EnergySnapshot,
  charges: number,
): EnergyNow {
  const reserved = Math.min(view.energy, charges * snapshot.lesson_cost);
  if (view.plus || reserved <= 0) return view;
  const energy = view.energy - reserved;
  const regenMs = snapshot.regen_seconds * 1000;
  // Si estaba llena, la recarga arranca con este gasto.
  const msToNext = view.msToNext ?? regenMs;
  return {
    ...view,
    energy,
    reserved,
    msToNext,
    msToFull: msToNext + (view.max - energy - 1) * regenMs,
    canStartLesson: energy >= snapshot.lesson_cost,
  };
}

/** Cuándo se llena contando lo sin confirmar (fecha fija: no cambia con cada segundo). */
export function fullAtWith(snapshot: EnergySnapshot, reserved: number): string | null {
  if (snapshot.plus || reserved <= 0) return snapshot.full_at;
  const base = Date.parse(snapshot.full_at ?? snapshot.server_now);
  return new Date(base + reserved * snapshot.regen_seconds * 1000).toISOString();
}

/** Sólo para tests. */
export function __resetUnconfirmed() {
  unconfirmedStore.setState({ entries: [] });
}
