/**
 * Kit del Coach por curso («aprende<habla»): lo que hace falta, además de las reglas del detector
 * (errorPatterns<Target><Source>.ts), para mostrar patrones y armar sesiones en ese curso.
 *
 * - catalog: título y explicación de los patrones propios del curso, en el idioma de la persona
 *   (puede reemplazar a un genérico, p. ej. el orden de las palabras en inglés).
 * - short: nombre corto de cada patrón (la etiqueta sobre cada ejercicio).
 * - drills: banco escrito a mano por patrón: duelos «¿A o B?» y frases para armar.
 * - probes: diagnóstico exprés (6 preguntas trampa por nivel) para quien todavía no tiene errores.
 *
 * Cada kit se registra al importarse (coachPatterns.ts los importa todos). Un curso aparece en el
 * Coach por patrones sólo si tiene reglas Y kit: nunca un patrón sin sus textos ni su sesión.
 */
import type { Copy } from './coachText';

/** Un curso: idioma que se aprende y el de la persona. */
export interface CoachCourse {
  target: string;
  source: string;
}

export const courseKey = (c: CoachCourse) => `${c.target}<${c.source}`;

/** Completar la frase eligiendo entre lo correcto y el error típico (2 o 3 opciones). */
export interface Duel {
  /** Con `___` donde se elige. */
  sentence: string;
  /** La correcta; siempre está en `options`. */
  answer: string;
  options: readonly string[];
  /** Traducción al idioma de la persona, como ayuda. */
  help: string;
}

/** Ordenar las palabras de una frase que usa la regla. */
export interface Build {
  sentence: string;
  help: string;
  /** Otros órdenes válidos (chino: «明天我去北京» además de «我明天去北京»). */
  accepted?: readonly string[];
}

export interface DrillSet {
  duels: readonly Duel[];
  builds: readonly Build[];
}

/** Arma un duelo: la correcta primero, después las trampas. */
export const duel = (sentence: string, answer: string, wrong: string[], help: string): Duel => ({
  sentence,
  answer,
  options: [answer, ...wrong],
  help,
});

export type DiagnosticLevel = 'basic' | 'intermediate';

/** Pregunta de elegir: declara su patrón (más seguro que inferirlo de dos opciones). */
export interface ChoiceProbe {
  kind: 'choice';
  pattern: string;
  sentence: string;
  answer: string;
  wrong: string[];
  help: string;
}

/** Traducir: se clasifica con el detector, que puede encontrar varios patrones. */
export interface WriteProbe {
  kind: 'write';
  /** Frase en el idioma de la persona. */
  source: string;
  answer: string;
  accepted: string[];
}

export type Probe = ChoiceProbe | WriteProbe;

export interface CoachKit {
  catalog: Readonly<Record<string, Copy>>;
  short: Readonly<Record<string, string>>;
  drills: Readonly<Record<string, DrillSet>>;
  probes: Readonly<Record<DiagnosticLevel, readonly Probe[]>>;
}

const KITS: Record<string, CoachKit> = {};

export function registerCoachKit(target: string, source: string, kit: CoachKit): void {
  KITS[`${target}<${source}`] = kit;
}

export const coachKit = (c: CoachCourse): CoachKit | null => KITS[courseKey(c)] ?? null;

/** Cursos con kit («en<es», …). */
export const kitCourses = (): string[] => Object.keys(KITS);
