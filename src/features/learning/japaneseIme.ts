import { HAN } from '@shared/languages';
import { jaFold, kanaToRomaji, romajiToKana } from '@shared/japanese';

import type { ImeCandidate } from './pinyinIme';

/**
 * Teclado japonés (como el del teléfono y como la barra de pinyin del chino, pinyinIme.ts): se escribe
 * en romaji con el teclado normal («tabemashita») y arriba aparecen las opciones: las palabras del
 * curso que se leen así (食べました se arma con 食 + べました), el hiragana y el katakana de lo escrito.
 * Tocar una reemplaza el romaji que usa y se sigue escribiendo.
 *
 * La corrección (corrector 1.3.0, regla japanese) ya acepta romaji, kana o kanji: elegir el hiragana
 * siempre vale, y quien quiere puede enviar el romaji sin tocar nada.
 */

export interface JaImeEntry {
  text: string;
  /** Romaji para mostrar debajo. */
  reading: string;
  /** Forma plegada (jaFold) de la lectura: la clave de búsqueda. */
  key: string;
}

export interface JaImeIndex {
  byKey: ReadonlyMap<string, readonly JaImeEntry[]>;
  keys: readonly string[];
}

/** Diccionario del curso: texto → romaji (las palabras del banco del idioma). */
export type JaDictionary = ReadonlyMap<string, string>;

const KANJI_RUN = new RegExp(`(?:${HAN.source})+`, 'gu');

/** Kanji de verbos irregulares con más de una lectura en sus formas. */
const IRREGULAR_STEMS: Record<string, string[]> = { 来: ['ku', 'ko'] };

const indexCache = new WeakMap<JaDictionary, JaImeIndex>();

export function buildJaImeIndex(dict: JaDictionary): JaImeIndex {
  let index = indexCache.get(dict);
  if (!index) {
    index = makeIndex(dict);
    indexCache.set(dict, index);
  }
  return index;
}

/** Romaji de una palabra sin espacios ni apóstrofos, para comparar con el kana que la rodea. */
const flat = (romaji: string) => romaji.toLowerCase().replace(/[\s'’]+/g, '');

function makeIndex(dict: JaDictionary): JaImeIndex {
  const byKey = new Map<string, JaImeEntry[]>();
  const seen = new Set<string>();
  const add = (text: string, reading: string) => {
    const key = jaFold(reading);
    if (!key || seen.has(`${key}|${text}`)) return;
    seen.add(`${key}|${text}`);
    const list = byKey.get(key) ?? [];
    list.push({ text, reading, key });
    byKey.set(key, list);
  };
  for (const [text, romaji] of dict) {
    if (!romaji) continue;
    add(text.replace(/[\s　]+/g, ''), romaji);
    // Los kanji de la palabra con su lectura, para armar las formas que no están en el banco:
    // 食べます (tabemasu) → 食 (ta), y «tabemashita» = 食 + べました.
    const runs = [...text.matchAll(KANJI_RUN)];
    if (runs.length !== 1) continue;
    const run = runs[0]!;
    const before = kanaToRomaji(text.slice(0, run.index));
    const after = kanaToRomaji(text.slice(run.index! + run[0].length));
    const whole = flat(romaji);
    const [b, a] = [flat(before), flat(after)];
    if (!before && !after) continue;
    if (/[^a-z]/.test(b + a) || !whole.startsWith(b) || !whole.endsWith(a)) continue;
    const stem = whole.slice(b.length, whole.length - a.length);
    if (stem) add(run[0], stem);
  }
  // 来ます (kimasu) también se lee ku / ko: 来る, 来ない.
  for (const [kanji, readings] of Object.entries(IRREGULAR_STEMS))
    if ([...dict.keys()].some((t) => t.includes(kanji))) readings.forEach((r) => add(kanji, r));
  // Primero lo que tiene kanji, después el katakana y el kana; entre iguales, lo más corto.
  const rank = (e: JaImeEntry) => (HAN.test(e.text) ? 0 : /[ァ-ヺ]/.test(e.text) ? 1 : 2);
  for (const list of byKey.values())
    list.sort((x, y) => rank(x) - rank(y) || x.text.length - y.text.length);
  return { byKey, keys: [...byKey.keys()].sort() };
}

const MAX_CANDIDATES = 40;

const toCandidate = (e: JaImeEntry, consumes: number): ImeCandidate => ({
  hanzi: e.text,
  reading: e.reading,
  key: e.key,
  consumes,
});

/**
 * Opciones para el romaji que se está escribiendo (`typed`, como lo da `jaComposition`): las palabras
 * que se leen exactamente así, el hiragana de todo, las palabras que empiezan así, el katakana de todo
 * y las que usan sólo el principio («tabemashita» → 食, y queda «bemashita» para seguir).
 */
export function jaImeCandidates(index: JaImeIndex, typed: string): ImeCandidate[] {
  const raw = typed.trim();
  const key = jaFold(raw);
  if (!key || !/[a-z]/i.test(raw)) return [];
  const out: ImeCandidate[] = [];
  const used = new Set<string>();
  const push = (c: ImeCandidate) => {
    if (out.length >= MAX_CANDIDATES || used.has(c.hanzi)) return;
    used.add(c.hanzi);
    out.push(c);
  };
  const all = typed.length;

  for (const e of index.byKey.get(key) ?? []) push(toCandidate(e, all));
  const hiragana = romajiToKana(raw);
  if (hiragana) push({ hanzi: hiragana, reading: raw, key, consumes: all });

  // Palabras que empiezan con lo escrito, de la más corta a la más larga (máx. 6).
  const completions: JaImeEntry[] = [];
  for (let i = lowerBound(index.keys, key); i < index.keys.length; i++) {
    const k = index.keys[i]!;
    if (!k.startsWith(key)) break;
    if (k !== key) completions.push(...index.byKey.get(k)!);
  }
  completions.sort((a, b) => a.key.length - b.key.length);
  for (const e of completions.slice(0, 6)) push(toCandidate(e, all));

  const katakana = romajiToKana(raw, true);
  if (katakana) push({ hanzi: katakana, reading: raw, key, consumes: all });

  // Lo que usa sólo el principio: de lo más largo a lo más corto, contando letras de lo escrito.
  for (let len = typed.length - 1; len > 0; len--) {
    const part = typed.slice(0, len);
    if (/[\s'’-]$/.test(part)) continue;
    for (const e of index.byKey.get(jaFold(part)) ?? []) push(toCandidate(e, len));
  }
  return out;
}

function lowerBound(sorted: readonly string[], value: string): number {
  let lo = 0;
  let hi = sorted.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (sorted[mid]! < value) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

/** Lo que se está escribiendo: el romaji al final, después del último kana, kanji o signo. */
export function jaComposition(value: string): { start: number; text: string } {
  const match = /[a-zA-Z'’\-\sāīūēōâîûêôĀĪŪĒŌ]*$/u.exec(value);
  let start = match ? match.index : value.length;
  while (start < value.length && /\s/.test(value[start]!)) start++;
  return { start, text: value.slice(start) };
}

/** Reemplaza por la opción elegida las primeras `consumes` letras de lo que se está escribiendo. */
export function applyJaCandidate(value: string, candidate: ImeCandidate): string {
  const { start, text } = jaComposition(value);
  return value.slice(0, start) + candidate.hanzi + text.slice(candidate.consumes).trimStart();
}
