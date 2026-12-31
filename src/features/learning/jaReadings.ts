import { HAN } from '@shared/languages';
import { hasKana, kanaToRomaji } from '@shared/japanese';

import { JA_RANKED_READINGS } from './jaRankedReadings.generated';

/**
 * Romaji encima del japonés (como el pinyin del chino). El contenido se escribe con espacios entre
 * palabras y partículas (docs/JA_A1_A2.md §2), así que cada palabra lleva su romaji:
 *
 * - la palabra está en el diccionario de la sesión (banco de palabras + jaExtraReadings.generated.ts):
 *   su romaji (学生 → gakusei, 東京 → Tōkyō, 3時 → sanji);
 * - si no, y es del banco de Ranked, la que trae ese banco (jaRankedReadings.generated.ts);
 * - si no, se arma por partes: el kana se convierte solo y cada grupo de kanji toma la lectura que tiene
 *   en las palabras del banco (食べました = 食 «ta» + べました, 行って = 行 «i» + って);
 * - las partículas sueltas は / へ / を se leen wa / e / o.
 *
 * Si alguna parte no se puede leer, la palabra va sin romaji (mejor nada que uno equivocado).
 */

export type JaDictionary = ReadonlyMap<string, string>;

export interface JaSegment {
  /** La palabra tal como está escrita, con sus signos pegados («です。»). */
  text: string;
  reading: string | null;
}

const KANJI_RUN = new RegExp(`(?:${HAN.source})+`, 'gu');
const PUNCT = /[。、！？・「」『』（）()〜~…,.!?¿¡:;"“”‘’«»]/g;
const PARTICLES: Record<string, string> = { は: 'wa', へ: 'e', を: 'o' };
const flat = (romaji: string) => romaji.toLowerCase().replace(/[\s'’]+/g, '');

/** Kanji de verbos irregulares: la lectura depende de lo que sigue (来ます ki, 来る ku, 来ない ko). */
const IRREGULAR: Record<string, (after: string) => string> = {
  来: (after) => (/^る|^れ/.test(after) ? 'ku' : /^な|^よ|^させ|^られ/.test(after) ? 'ko' : 'ki'),
};

interface Lookup {
  words: JaDictionary;
  /** Lectura de cada grupo de kanji, sacada de las palabras del banco (食べます → 食 «ta»). */
  stems: Map<string, string>;
}

const cache = new WeakMap<JaDictionary, Lookup>();

function lookupFor(dict: JaDictionary): Lookup {
  let found = cache.get(dict);
  if (found) return found;
  const stems = new Map<string, string>();
  for (const [text, romaji] of dict) {
    const runs = [...text.matchAll(KANJI_RUN)];
    if (runs.length !== 1) continue;
    const run = runs[0]!;
    if (run[0] === text) {
      stems.set(text, flat(romaji));
      continue;
    }
    const b = flat(kanaToRomaji(text.slice(0, run.index)));
    const a = flat(kanaToRomaji(text.slice(run.index! + run[0].length)));
    const whole = flat(romaji);
    if (/[^a-z]/.test(b + a) || !whole.startsWith(b) || !whole.endsWith(a)) continue;
    const stem = whole.slice(b.length, whole.length - a.length);
    if (stem && !stems.has(run[0])) stems.set(run[0], stem);
  }
  found = { words: dict, stems };
  cache.set(dict, found);
  return found;
}

/** Romaji de una palabra sin signos; null si tiene kanji que no se pueden leer. */
export function jaWordReading(word: string, dict: JaDictionary): string | null {
  if (!word) return null;
  const { words, stems } = lookupFor(dict);
  const known = words.get(word) ?? JA_RANKED_READINGS.get(word);
  if (known) return known;
  const particle = PARTICLES[word];
  if (particle) return particle;
  if (!HAN.test(word)) return hasKana(word) ? kanaToRomaji(word) : null;
  let out = '';
  let at = 0;
  for (const run of word.matchAll(KANJI_RUN)) {
    const before = word.slice(at, run.index);
    const after = word.slice(run.index! + run[0].length);
    const reading = IRREGULAR[run[0]]?.(after) ?? stems.get(run[0]) ?? words.get(run[0]);
    if (!reading) return null;
    out += kanaToRomaji(before) + flat(reading);
    at = run.index! + run[0].length;
  }
  const rest = word.slice(at);
  // Lo que queda tiene que ser kana: un número suelto u otra cosa sin lectura conocida no se adivina.
  if (rest && !hasKana(rest)) return null;
  return out + kanaToRomaji(rest);
}

/** El texto en palabras (separadas por espacios, con sus signos) y el romaji de cada una. */
export function jaDisplaySegments(text: string, dict: JaDictionary): JaSegment[] {
  return text
    .split(/[\s　]+/)
    .filter(Boolean)
    .map((chunk) => ({ text: chunk, reading: jaWordReading(chunk.replace(PUNCT, ''), dict) }));
}
