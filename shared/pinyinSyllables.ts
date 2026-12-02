/**
 * Pinyin en sílabas, para el detector de patrones del Coach (chino para hispanohablantes). Va en
 * shared/ porque viaja con la Edge Function coach-patterns: no importa nada de content/ (allí está el
 * validador del curso, content/zh-pinyin.ts, con la misma tabla de sílabas).
 *
 * - «shǒujī», «shǒu jī» y «shou3ji1» (ya pasado a marcas por canonicalForm) dan las mismas sílabas.
 * - Se elige la división con menos sílabas: «xian» es una sola (先), y «Xī'ān» se separa en el apóstrofo.
 *   Dentro de una palabra, una sílaba que empieza con a, o, e sólo va después de un apóstrofo.
 * - Erhua: una sílaba con tono más «r» al final de la palabra es una unidad («nǎr», «zhèr»).
 * - Lo que no se puede separar entero no es pinyin y queda como está («pero», «muy», «con»).
 */
import { HAN } from './languages';

const FINALS_BY_INITIAL: Record<string, string> = {
  '': 'a ai an ang ao e ei en eng er o ou',
  b: 'a ai an ang ao ei en eng i ian iao ie in ing o u',
  p: 'a ai an ang ao ei en eng i ian iao ie in ing o ou u',
  m: 'a ai an ang ao e ei en eng i ian iao ie in ing iu o ou u',
  f: 'a an ang ei en eng o ou u',
  d: 'a ai an ang ao e ei en eng i ia ian iao ie ing iu ong ou u uan ui un uo',
  t: 'a ai an ang ao e eng i ian iao ie ing ong ou u uan ui un uo',
  n: 'a ai an ang ao e ei en eng i ian iang iao ie in ing iu ong ou u uan uo ü üe',
  l: 'a ai an ang ao e ei eng i ia ian iang iao ie in ing iu o ong ou u uan un uo ü üe',
  g: 'a ai an ang ao e ei en eng ong ou u ua uai uan uang ui un uo',
  k: 'a ai an ang ao e ei en eng ong ou u ua uai uan uang ui un uo',
  h: 'a ai an ang ao e ei en eng ong ou u ua uai uan uang ui un uo',
  j: 'i ia ian iang iao ie in ing iong iu u uan ue un',
  q: 'i ia ian iang iao ie in ing iong iu u uan ue un',
  x: 'i ia ian iang iao ie in ing iong iu u uan ue un',
  zh: 'a ai an ang ao e ei en eng i ong ou u ua uai uan uang ui un uo',
  ch: 'a ai an ang ao e en eng i ong ou u ua uai uan uang ui un uo',
  sh: 'a ai an ang ao e ei en eng i ou u ua uai uan uang ui un uo',
  r: 'an ang ao e en eng i ong ou u ua uan ui un uo',
  z: 'a ai an ang ao e ei en eng i ong ou u uan ui un uo',
  c: 'a ai an ang ao e en eng i ong ou u uan ui un uo',
  s: 'a ai an ang ao e en eng i ong ou u uan ui un uo',
  y: 'a an ang ao e i in ing o ong ou u uan ue un',
  w: 'a ai an ang ei en eng o u',
};

/** Sílabas válidas sin tono (con ü: lü, lüe, nü, nüe). */
export const PINYIN_SYLLABLES: ReadonlySet<string> = new Set(
  Object.entries(FINALS_BY_INITIAL).flatMap(([initial, finals]) =>
    finals.split(' ').map((f) => initial + f),
  ),
);

/** Una letra sin tono (ǖǘǚǜ → ü; el resto sin marcas). Una letra NFC da siempre una letra. */
const plainChar = (ch: string): string =>
  /[ǖǘǚǜü]/.test(ch) ? 'ü' : ch.normalize('NFD').replace(/\p{M}/gu, '');

/** El texto sin tonos, en minúsculas («Xī'ān» → «xi'an»; «lǜ» → «lü»). */
export const toneless = (s: string): string =>
  [...s.normalize('NFC').toLowerCase()].map(plainChar).join('');

const TONE_OF_MARK: Record<string, number> = { '̄': 1, '́': 2, '̌': 3, '̀': 4 };

/** Tono de una sílaba: 1–4, o 0 si no lleva marca (sin tono o tono neutro). */
export function toneOf(syllable: string): number {
  for (const ch of syllable.normalize('NFD')) {
    const t = TONE_OF_MARK[ch];
    if (t) return t;
  }
  return 0;
}

/** ¿Lleva alguna marca de tono? */
export const hasToneMark = (s: string) => [...s].some((ch) => toneOf(ch) > 0);

/** Divide una palabra sin apóstrofos (ya sin tonos) en la menor cantidad de sílabas; null si no se puede. */
function splitPlain(plain: string, marked: (from: number, to: number) => boolean): number[] | null {
  const n = plain.length;
  // best[i]: menos sílabas para cubrir plain[i..]; cut[i]: largo de la primera.
  const best: number[] = Array.from({ length: n + 1 }, () => Infinity);
  const cut: number[] = Array.from({ length: n + 1 }, () => 0);
  best[n] = 0;
  for (let i = n - 1; i >= 0; i--) {
    for (let len = Math.min(7, n - i); len >= 1; len--) {
      const piece = plain.slice(i, i + len);
      if (i > 0 && /^[aoe]/.test(piece)) continue;
      const atEnd = i + len === n;
      const erhua =
        atEnd &&
        piece.length > 1 &&
        piece.endsWith('r') &&
        PINYIN_SYLLABLES.has(piece.slice(0, -1)) &&
        marked(i, i + len - 1);
      if (!PINYIN_SYLLABLES.has(piece) && !erhua) continue;
      const total = 1 + best[i + len]!;
      if (total < best[i]!) {
        best[i] = total;
        cut[i] = len;
      }
    }
  }
  if (!Number.isFinite(best[0]!)) return null;
  const lengths: number[] = [];
  for (let i = 0; i < n; i += cut[i]!) lengths.push(cut[i]!);
  return lengths;
}

/**
 * Sílabas de una palabra de pinyin (con o sin tonos, en minúsculas), cortadas del original. null si
 * no es pinyin («pero», «muy»).
 */
export function splitPinyin(word: string): string[] | null {
  const text = word.normalize('NFC').toLowerCase();
  if (!text || !/^[\p{L}']+$/u.test(text)) return null;
  const out: string[] = [];
  for (const part of text.split("'")) {
    if (!part) continue;
    const plain = [...part].map(plainChar).join('');
    if (plain.length !== part.length || !/^[a-zü]+$/.test(plain)) return null;
    const marked = (from: number, to: number) => hasToneMark(part.slice(from, to));
    const lengths = splitPlain(plain, marked);
    if (!lengths) return null;
    let at = 0;
    for (const len of lengths) {
      out.push(part.slice(at, at + len));
      at += len;
    }
  }
  return out.length > 0 ? out : null;
}

/** ¿Es pinyin (se separa entero en sílabas válidas)? */
export const isPinyin = (word: string) => splitPinyin(word) !== null;

/**
 * Unidades de una palabra de una respuesta en chino: cada carácter por separado y el pinyin en
 * sílabas. Lo que no es ni una cosa ni la otra (una palabra en español, un número) queda entero.
 */
export function zhUnits(token: string): string[] {
  const out: string[] = [];
  let run = '';
  const flush = () => {
    if (run) out.push(...(splitPinyin(run) ?? [run]));
    run = '';
  };
  for (const ch of token) {
    if (HAN.test(ch)) {
      flush();
      out.push(ch);
    } else {
      run += ch;
    }
  }
  flush();
  return out;
}
