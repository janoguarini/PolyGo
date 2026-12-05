import { HAN } from './languages';
import { ZH_B1_READINGS } from './zh-b1-readings';
import { ZH_COURSE_READINGS } from './zh-course-readings';

/**
 * Pinyin encima de los caracteres chinos. El texto se segmenta con el diccionario de palabras del
 * curso (texto → romanización), tomando siempre la palabra más larga que coincide. Lo que no está
 * en el diccionario (nombres propios, ejemplos de tonos) va en EXTRA_READINGS; un test verifica que
 * todo el contenido en chino tenga lectura.
 */

export const EXTRA_READINGS: Readonly<Record<string, string>> = {
  王明: 'Wáng Míng',
  妈: 'mā',
  麻: 'má',
  马: 'mǎ',
  骂: 'mà',
  // Partícula que aparece suelta como opción (en el vocabulario va dentro de 你呢).
  呢: 'ne',
  // Partícula de 太…了 (en el vocabulario va dentro de 太贵了 y 太好了).
  了: 'le',
  // Suelto como opción (en el vocabulario va dentro de 没有 y 没关系).
  没: 'méi',
  // Chino A1 U13–U16 y A2 (docs/ZH_A1_A2.md): nombres y vocabulario de apoyo.
  ...ZH_COURSE_READINGS,
  // Chino B1 (docs/ZH_B1.md): nombres y vocabulario de apoyo.
  ...ZH_B1_READINGS,
};

export interface ReadingSegment {
  text: string;
  /** Pinyin del segmento; null si no es chino o no se conoce. */
  reading: string | null;
}

export type ReadingDictionary = ReadonlyMap<string, string>;

export function readingDictionary(
  words: readonly { text: string; romanization?: string | null }[],
): ReadingDictionary {
  const dict = new Map(Object.entries(EXTRA_READINGS));
  for (const w of words) if (w.romanization && HAN.test(w.text)) dict.set(w.text, w.romanization);
  return dict;
}

export const hasHan = (text: string) => HAN.test(text);

const longestKeys = new WeakMap<ReadingDictionary, number>();
const longestKey = (dict: ReadingDictionary) => {
  let n = longestKeys.get(dict);
  if (n === undefined) {
    n = Math.max(1, ...[...dict.keys()].map((k) => k.length));
    longestKeys.set(dict, n);
  }
  return n;
};

/**
 * `fallback`: lecturas de respaldo (la app usa las de Ranked, src/features/learning/zhFallbackReadings):
 * sólo se miran donde el diccionario no encuentra nada, así no cambia cómo se separa lo que ya se leía.
 * El contenido y sus validaciones no lo pasan (tienen que tener todo en el diccionario).
 */
export function segmentReadings(
  text: string,
  dict: ReadingDictionary,
  fallback?: ReadingDictionary,
): ReadingSegment[] {
  const longest = longestKey(dict);
  const out: ReadingSegment[] = [];
  const pushPlain = (s: string) => {
    const last = out.at(-1);
    if (last && last.reading === null) last.text += s;
    else out.push({ text: s, reading: null });
  };
  let i = 0;
  while (i < text.length) {
    if (!HAN.test(text[i]!)) {
      pushPlain(text[i]!);
      i += 1;
      continue;
    }
    let matched = false;
    for (let len = Math.min(longest, text.length - i); len > 0; len--) {
      const piece = text.slice(i, i + len);
      const reading = dict.get(piece);
      if (reading) {
        out.push({ text: piece, reading });
        i += len;
        matched = true;
        break;
      }
    }
    if (!matched && fallback) {
      for (let len = Math.min(longestKey(fallback), text.length - i); len > 0; len--) {
        const piece = text.slice(i, i + len);
        const reading = fallback.get(piece);
        if (reading) {
          out.push({ text: piece, reading });
          i += len;
          matched = true;
          break;
        }
      }
    }
    if (!matched) {
      out.push({ text: text[i]!, reading: null });
      i += 1;
    }
  }
  return out;
}

/** Caracteres chinos del texto que el diccionario no sabe leer. */
export function unreadHan(text: string, dict: ReadingDictionary): string[] {
  return segmentReadings(text, dict)
    .filter((s) => s.reading === null && hasHan(s.text))
    .map((s) => s.text);
}

/**
 * Sílabas (una por carácter) → lectura de una palabra, como las escribe el curso: «dá àn» → «dá'àn»
 * (apóstrofo antes de a, o, e) y «chà diǎn r» → «chàdiǎnr» («r» = erhua, pegada a la anterior).
 */
export function joinSyllables(syllables: readonly string[]): string {
  let out = '';
  for (const s of syllables) {
    if (s === 'r') out += 'r';
    else out += (out && /^[aoeāáǎàōóǒòēéěè]/.test(s) ? "'" : '') + s;
  }
  return out;
}
