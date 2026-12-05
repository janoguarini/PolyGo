import { HAN } from '@shared/languages';
import { splitPinyin, toneless } from '@shared/pinyinSyllables';
import type { ReadingDictionary } from '@shared/readings';

/**
 * Teclado de pinyin (como el de un teléfono chino o Duolingo): se escribe el pinyin sin tonos ni
 * números («zaijian») y arriba aparecen los caracteres que se leen así (再见). Tocar uno reemplaza el
 * pinyin que usa. Las palabras salen del diccionario de lecturas del curso (shared/readings.ts: todo
 * el vocabulario chino más los nombres y el vocabulario de apoyo), así que cubre cualquier respuesta.
 * La corrección ya acepta los caracteres (content/path.ts, pinyinVariants); el pinyin con números o
 * marcas sigue valiendo para quien lo prefiera.
 */

export interface ImeEntry {
  hanzi: string;
  /** Pinyin con tonos, para mostrar debajo del carácter. */
  reading: string;
  /** Pinyin sin tonos ni espacios: «zaijian». */
  key: string;
}

export interface ImeIndex {
  byKey: ReadonlyMap<string, readonly ImeEntry[]>;
  /** Claves ordenadas, para buscar las que empiezan con lo escrito. */
  keys: readonly string[];
  longestKey: number;
}

export interface ImeCandidate extends ImeEntry {
  /** Letras de lo escrito (normalizado) que reemplaza. */
  consumes: number;
}

/** Pinyin escrito → letras sin tonos («Zài jiàn», «zai4jian4», «lv» → «zaijian», «lü»). */
export const imeKey = (typed: string): string =>
  toneless(typed.toLowerCase().replace(/v/g, 'ü')).replace(/[^a-zü]/g, '');

const isAllHan = (text: string) => [...text].every((ch) => HAN.test(ch));

const indexCache = new WeakMap<ReadingDictionary, ImeIndex>();

/** El índice de un diccionario, armado una sola vez (cada ejercicio de escribir lo vuelve a pedir). */
export function buildImeIndex(dict: ReadingDictionary): ImeIndex {
  let index = indexCache.get(dict);
  if (!index) {
    index = makeImeIndex(dict);
    indexCache.set(dict, index);
  }
  return index;
}

function makeImeIndex(dict: ReadingDictionary): ImeIndex {
  const byKey = new Map<string, ImeEntry[]>();
  const seen = new Set<string>();
  const add = (hanzi: string, reading: string) => {
    const key = imeKey(reading);
    if (!key || seen.has(`${key}|${hanzi}`)) return;
    seen.add(`${key}|${hanzi}`);
    const list = byKey.get(key) ?? [];
    list.push({ hanzi, reading, key });
    byKey.set(key, list);
  };
  // Cuántas palabras usan cada carácter: lo más común va primero entre los que suenan igual.
  const freq = new Map<string, number>();
  for (const hanzi of dict.keys())
    for (const ch of new Set(hanzi)) freq.set(ch, (freq.get(ch) ?? 0) + 1);

  for (const [hanzi, reading] of dict) {
    if (!isAllHan(hanzi)) continue;
    add(hanzi, reading);
    // Cada carácter suelto, con su sílaba (si el pinyin tiene una sílaba por carácter), para poder
    // armar palabras y frases que no están enteras en el diccionario.
    const chars = [...hanzi];
    if (chars.length < 2) continue;
    const syllables = reading.split(/[\s'’-]+/).flatMap((part) => splitPinyin(part) ?? [null]);
    if (syllables.length !== chars.length || syllables.some((s) => s === null)) continue;
    chars.forEach((ch, i) => add(ch, syllables[i]!));
  }

  const score = (e: ImeEntry) => {
    const chars = [...e.hanzi];
    return chars.reduce((sum, ch) => sum + (freq.get(ch) ?? 0), 0) / chars.length;
  };
  for (const list of byKey.values()) list.sort((a, b) => score(b) - score(a));
  const keys = [...byKey.keys()].sort();
  return { byKey, keys, longestKey: Math.max(0, ...keys.map((k) => k.length)) };
}

const MAX_CANDIDATES = 40;

/**
 * Candidatos para lo que se está escribiendo, en orden: los que se leen exactamente así, las palabras
 * que empiezan así (para no tener que escribirlas enteras) y los que usan sólo el principio
 * («laoshizaijian» → 老师, y queda «zaijian» para seguir).
 */
export function imeCandidates(index: ImeIndex, typed: string): ImeCandidate[] {
  const key = imeKey(typed);
  if (!key) return [];
  const out: ImeCandidate[] = [];
  const used = new Set<string>();
  const push = (entries: readonly ImeEntry[] | undefined, consumes: number) => {
    for (const e of entries ?? []) {
      if (out.length >= MAX_CANDIDATES || used.has(e.hanzi)) continue;
      used.add(e.hanzi);
      out.push({ ...e, consumes });
    }
  };

  push(index.byKey.get(key), key.length);

  // Palabras que empiezan con lo escrito, de la más corta a la más larga (máx. 6).
  const completions: ImeEntry[] = [];
  for (let i = lowerBound(index.keys, key); i < index.keys.length; i++) {
    const k = index.keys[i]!;
    if (!k.startsWith(key)) break;
    if (k !== key) completions.push(...index.byKey.get(k)!);
  }
  completions.sort((a, b) => a.key.length - b.key.length);
  push(completions.slice(0, 6), key.length);

  for (let len = Math.min(index.longestKey, key.length - 1); len > 0; len--)
    push(index.byKey.get(key.slice(0, len)), len);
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

/**
 * Lo que se está escribiendo: el pinyin al final del texto, después del último carácter chino o
 * signo (puede tener espacios y números: «zai jian», «ni3 hao3»).
 */
export function composition(value: string): { start: number; text: string } {
  const match = /[a-zA-ZüÜvV0-9'’\s\p{M}āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜĀÁǍÀĒÉĚÈĪÍǏÌŌÓǑÒŪÚǓÙ]*$/u.exec(
    value,
  );
  let start = match ? match.index : value.length;
  while (start < value.length && /\s/.test(value[start]!)) start++;
  return { start, text: value.slice(start) };
}

/** Reemplaza por `hanzi` las primeras `consumes` letras de lo que se está escribiendo. */
export function applyCandidate(value: string, candidate: ImeCandidate): string {
  const { start, text } = composition(value);
  let letters = 0;
  let cut = 0;
  for (const ch of text) {
    if (letters >= candidate.consumes) {
      // Lo que sigue pegado a la última letra (número de tono, apóstrofo, espacio) también se va.
      if (/[0-9'’\s]/.test(ch)) {
        cut += ch.length;
        continue;
      }
      break;
    }
    if (imeKey(ch)) letters++;
    cut += ch.length;
  }
  return value.slice(0, start) + candidate.hanzi + text.slice(cut).trimStart();
}
