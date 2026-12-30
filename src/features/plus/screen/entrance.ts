import type { SoundEffect } from '@/lib/sounds';

import { ENERGY } from '@shared/energy';

import { CHEST_DAY, type Hero } from './hero';

/**
 * La entrada de la pantalla: cuenta, cada error cae en su día y la columna de Plus se enciende fila por
 * fila. Lógica pura: qué cambia y en qué momento. Dura menos de 3 segundos.
 */
export interface Stage {
  /** El número grande, mientras sube. */
  count: number;
  /** Rayitas de la batería. */
  cells: number;
  /** La batería llegó a infinito. */
  full: boolean;
  /** Cuántos días de `litDays` ya se encendieron. */
  days: number;
  /** Cuántas filas de la columna de Plus. */
  rows: number;
  over: boolean;
}
export interface Step {
  at: number;
  set: Partial<Stage>;
  sound?: SoundEffect;
  buzz?: boolean;
}

const STARS = ['star1', 'star2', 'star3'] as const;
const ROW_MS = 85;

export const isBattery = (hero: Hero) => hero.id === 'energy' || hero.id === 'plain';

/** Los días que se encienden: los de sus errores o, sin ellos, los que le faltan. */
export const litDays = (hero: Hero): number[] => {
  if (!hero.week) return [];
  const { done, marks } = hero.week;
  if (marks.length > 0) return marks;
  return Array.from({ length: CHEST_DAY - 1 }, (_, i) => i + 1).filter((d) => !done.includes(d));
};

export const endStage = (hero: Hero, rows: number): Stage => ({
  count: hero.big,
  cells: ENERGY.max,
  full: true,
  days: litDays(hero).length,
  rows,
  over: true,
});

export const startStage = (hero: Hero): Stage => ({
  count: 0,
  cells: Math.min(ENERGY.max, Math.max(0, hero.big)),
  full: false,
  days: 0,
  rows: 0,
  over: false,
});

export function entrance(hero: Hero, rows: number): Step[] {
  const steps: Step[] = [];
  let at: number;
  if (isBattery(hero)) {
    at = 350;
    const from = startStage(hero).cells;
    for (let c = from + 1; c <= ENERGY.max; c++, at += 110) {
      const i = c - from - 1;
      steps.push({ at, set: { cells: c }, sound: i % 2 === 0 ? STARS[i / 2] : undefined });
    }
    at += 50;
    steps.push({ at, set: { full: true }, sound: 'star3', buzz: true });
  } else {
    const start = 200;
    const ms = hero.big > 9 ? 750 : 300;
    for (let t = 30; t < ms; t += 45)
      steps.push({
        at: start + t,
        set: { count: Math.round(hero.big * (1 - (1 - t / ms) ** 3)) },
      });
    at = start + ms;
    steps.push({ at, set: { count: hero.big } });
    const lit = litDays(hero).length;
    const marks = (hero.week?.marks.length ?? 0) > 0;
    const gap = marks ? 200 : 90;
    for (let i = 0; i < lit; i++)
      steps.push({
        at: at + 120 + i * gap,
        set: { days: i + 1 },
        sound: marks ? STARS[Math.min(i, 2)] : i % 2 === 0 ? STARS[i / 2] : undefined,
        buzz: true,
      });
    at += 160 + lit * gap;
  }
  for (let i = 0; i < rows; i++)
    steps.push({
      at: at + i * ROW_MS,
      set: { rows: i + 1 },
      sound: i % 3 === 0 ? STARS[i / 3] : undefined,
    });
  steps.push({ at: at + rows * ROW_MS + 120, set: { over: true } });
  return steps;
}
