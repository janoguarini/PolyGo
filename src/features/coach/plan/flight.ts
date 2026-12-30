import { useSyncExternalStore } from 'react';
import type { ViewInstance } from 'react-native';

/** Un tema de «lo que más se te escapa», en el lugar de la pantalla de donde sale hacia su día. */
export interface Tile {
  /** Su lugar en la lista: de ahí salen el color y el sonido. */
  index: number;
  day: number;
  x: number;
  y: number;
  size: number;
}

export interface Flight {
  tiles: Tile[];
  /** Cuánto espera antes de salir: si viene de otra pantalla, a que esa termine de cerrarse. */
  delay: number;
  /** Los que ya llegaron. */
  landed: number[];
}

/** Lo que tarda en cerrarse la pantalla de las 6 preguntas. */
export const CLOSE_MS = 350;
/** Si la tira de los días no llega a aparecer, el vuelo se descarta: nunca queda un día escondido. */
const GIVE_UP_MS = 5000;

let current: Flight | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

function set(next: Flight | null) {
  current = next;
  listeners.forEach((l) => l());
}

export function launch(tiles: Tile[], delay = 0) {
  clearTimeout(timer);
  if (tiles.length === 0) return;
  set({ tiles, delay, landed: [] });
  timer = setTimeout(() => set(null), GIVE_UP_MS);
}

export function land(index: number) {
  if (!current) return;
  const landed = [...current.landed, index];
  if (landed.length < current.tiles.length) return set({ ...current, landed });
  clearTimeout(timer);
  set(null);
}

/** El vuelo en curso entre la presentación y la tira de 7 días. */
export const useFlight = () =>
  useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => current,
    () => null,
  );

/** Los días que esperan su tema: se ven recién cuando llega el primero. */
export const waitingDays = (f: Flight | null): number[] => {
  const arrived = new Set(f?.tiles.filter((t) => f.landed.includes(t.index)).map((t) => t.day));
  return [...new Set(f?.tiles.map((t) => t.day))].filter((d) => !arrived.has(d));
};

export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Dónde está en la ventana. null si ya no está dibujado. */
export const boxOf = (view: ViewInstance | null | undefined): Promise<Box | null> =>
  new Promise((done) => {
    if (!view) return done(null);
    setTimeout(() => done(null), 200);
    view.measureInWindow((x, y, width, height) => done(width > 0 ? { x, y, width, height } : null));
  });
