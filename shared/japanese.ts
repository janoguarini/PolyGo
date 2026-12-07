import { HAN } from './languages';

/**
 * Japonés (docs/JA_A1_A2.md): romaji para leer y para corregir.
 *
 * El contenido se escribe en japonés de verdad (hiragana, katakana y kanji habituales) con ESPACIOS
 * entre palabras y partículas (わかちがき, como los libros para chicos japoneses): «わたし は 学生 です».
 * Así cada palabra lleva su romaji encima, las de ordenar salen solas y el validador cuenta palabras.
 *
 * - Lectura (romaji encima): cada palabra se busca en el diccionario del curso (texto → romaji
 *   Hepburn); el kana que no está se convierte solo. Las partículas sueltas は / へ / を se leen wa / e / o.
 * - Corrección (corrector 1.3.0, sólo en contenido japonés): se acepta lo escrito en romaji o en kana
 *   («watashi wa gakusei desu», «わたしはがくせいです») además del japonés con kanji. Todo se compara
 *   en una forma «plegada» (jaFold): sin espacios, sin largas (ō = ou = oo), Kunrei = Hepburn (si = shi,
 *   tu = tsu) y wo / ha / he = o / wa / e (las partículas que el kana escribe distinto de como suenan).
 */

/** Hiragana, katakana (con ー) o kanji. */
export const JA_CHAR = new RegExp(`[\\u3041-\\u3096\\u30A1-\\u30FAー${HAN.source.slice(1, -1)}]`, 'u');
const KANA_CHAR = /[ぁ-ゖァ-ヺー]/;
export const hasKana = (s: string) => KANA_CHAR.test(s);
export const isJapaneseText = (s: string) => hasKana(s) || HAN.test(s);

/** Katakana → hiragana (ー queda). */
export const toHiragana = (s: string) =>
  s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));

const BASE: Record<string, string> = {
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
  か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko',
  が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so',
  ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to',
  だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no',
  は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
  ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo',
  ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo',
  や: 'ya', ゆ: 'yu', よ: 'yo',
  ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro',
  わ: 'wa', ゐ: 'i', ゑ: 'e', を: 'o', ん: 'n', ゔ: 'vu',
  ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o', ゎ: 'wa',
};

/** Sílabas con ゃ / ゅ / ょ y las combinaciones del katakana (ティ, ファ…), ya en hiragana. */
const DIGRAPH: Record<string, string> = {
  きゃ: 'kya', きゅ: 'kyu', きょ: 'kyo', ぎゃ: 'gya', ぎゅ: 'gyu', ぎょ: 'gyo',
  しゃ: 'sha', しゅ: 'shu', しょ: 'sho', じゃ: 'ja', じゅ: 'ju', じょ: 'jo', しぇ: 'she', じぇ: 'je',
  ちゃ: 'cha', ちゅ: 'chu', ちょ: 'cho', ちぇ: 'che', ぢゃ: 'ja', ぢゅ: 'ju', ぢょ: 'jo',
  にゃ: 'nya', にゅ: 'nyu', にょ: 'nyo', ひゃ: 'hya', ひゅ: 'hyu', ひょ: 'hyo',
  びゃ: 'bya', びゅ: 'byu', びょ: 'byo', ぴゃ: 'pya', ぴゅ: 'pyu', ぴょ: 'pyo',
  みゃ: 'mya', みゅ: 'myu', みょ: 'myo', りゃ: 'rya', りゅ: 'ryu', りょ: 'ryo',
  てぃ: 'ti', でぃ: 'di', とぅ: 'tu', どぅ: 'du', てゅ: 'tyu', でゅ: 'dyu',
  ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo', ふゅ: 'fyu',
  うぃ: 'wi', うぇ: 'we', うぉ: 'wo', ゔぁ: 'va', ゔぃ: 'vi', ゔぇ: 've', ゔぉ: 'vo',
  つぁ: 'tsa', つぃ: 'tsi', つぇ: 'tse', つぉ: 'tso', いぇ: 'ye',
};

const MACRON: Record<string, string> = { a: 'ā', i: 'ī', u: 'ū', e: 'ē', o: 'ō' };

/**
 * Kana → romaji Hepburn. Lo que no es kana (kanji, letras, signos) queda igual. っ duplica la consonante
 * que sigue (ch → tch); ん antes de vocal o y lleva apóstrofo (kin'en); ー alarga la vocal anterior
 * con macrón (コーヒー → kōhī). El hiragana largo se escribe tal cual (おおきい → ookii, とうきょう → toukyou):
 * los nombres y palabras con kanji traen su romaji Hepburn del diccionario (Tōkyō).
 */
export function kanaToRomaji(text: string): string {
  const s = toHiragana(text);
  let out = '';
  let geminate = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i]!;
    if (c === 'っ') {
      geminate = true;
      continue;
    }
    if (c === 'ー') {
      const m = /([aiueo])$/.exec(out);
      if (m) out = out.slice(0, -1) + MACRON[m[1]!]!;
      continue;
    }
    const pair = s.slice(i, i + 2);
    let syl = DIGRAPH[pair];
    if (syl) i++;
    else syl = BASE[c];
    if (syl === undefined) {
      if (geminate) geminate = false;
      out += c;
      continue;
    }
    if (geminate) {
      out += syl.startsWith('ch') ? 't' : /^[aiueon]/.test(syl) ? '' : syl[0]!;
      geminate = false;
    }
    if (c === 'ん') {
      const next = toHiragana(s.slice(i + 1, i + 2));
      const nextSyl = next ? (BASE[next] ?? '') : '';
      out += /^[aiueoy]/.test(nextSyl) ? "n'" : 'n';
      continue;
    }
    out += syl;
  }
  return out;
}

/** Signos que no cuentan al leer ni al corregir (japoneses y latinos). */
const PUNCT = /[。、！？・「」『』（）()〜~…,.!?¿¡:;'"“”‘’\-–—]/g;

/** Las palabras de un texto japonés escrito con espacios, sin signos. */
export const jaTokens = (text: string): string[] =>
  text
    .normalize('NFC')
    .replace(PUNCT, ' ')
    .split(/[\s　]+/)
    .filter(Boolean);

/** Partículas sueltas que se leen distinto de como se escriben. */
const PARTICLE_READING: Record<string, string> = { は: 'wa', へ: 'e', を: 'o' };

/** Lectura de una palabra: el diccionario, si no la partícula, si no el kana convertido. */
export type JaLookup = (token: string) => string | null | undefined;

export function jaTokenReading(token: string, lookup: JaLookup): string | null {
  const known = lookup(token);
  if (known) return known;
  const particle = PARTICLE_READING[token];
  if (particle) return particle;
  if (HAN.test(token)) return null;
  if (!hasKana(token)) return token;
  return kanaToRomaji(token);
}

/** Romaji de una frase (palabra por palabra, sin signos); null si alguna palabra con kanji no se conoce. */
export function jaReading(text: string, lookup: JaLookup): string | null {
  const parts = jaTokens(text).map((t) => jaTokenReading(t, lookup));
  return parts.every((p): p is string => p !== null) ? parts.join(' ') : null;
}

const UNMACRON: Record<string, string> = { ā: 'a', ī: 'i', ū: 'u', ē: 'e', ō: 'o', â: 'a', î: 'i', û: 'u', ê: 'e', ô: 'o' };

/**
 * Forma plegada para corregir: kana a romaji, minúsculas, sin espacios ni signos, Kunrei / wapuro =
 * Hepburn, sin vocales largas ni ん doble, y las partículas como suenan (wo = o, ha = wa, he = e). Los kanji
 * quedan tal cual (sólo coinciden con el mismo kanji). Es generosa a propósito: «hana» y «wana» pliegan
 * igual, pero nadie escribe una palabra japonesa distinta por la partícula.
 */
export function jaFold(text: string): string {
  let s = kanaToRomaji(text.normalize('NFC').toLowerCase())
    .replace(/[āīūēōâîûêô]/g, (c) => UNMACRON[c]!)
    .replace(PUNCT, '')
    .replace(/[\s　]+/g, '');
  s = s
    .replace(/sy/g, 'sh')
    .replace(/zy|jy|dy/g, 'j')
    .replace(/ty/g, 'ch')
    .replace(/c(?=[aueo])/g, 'k')
    .replace(/cch/g, 'tch')
    .replace(/(?<!t)si/g, 'shi')
    .replace(/ti/g, 'chi')
    .replace(/(?<![t])tu/g, 'tsu')
    .replace(/zi|di/g, 'ji')
    .replace(/du/g, 'zu')
    .replace(/hu/g, 'fu')
    .replace(/m(?=[bpm])/g, 'n')
    .replace(/nn/g, 'n')
    .replace(/wo/g, 'o')
    .replace(/(?<![sc])ha/g, 'wa')
    .replace(/(?<![sc])he/g, 'e')
    .replace(/ou|oo/g, 'o')
    .replace(/uu/g, 'u')
    .replace(/aa/g, 'a')
    .replace(/ii/g, 'i')
    .replace(/ee/g, 'e');
  return s;
}

/** Misma respuesta en japonés (romaji, kana o kanji): ver jaFold. */
export const jaSame = (a: string, b: string) => {
  const fa = jaFold(a);
  return fa.length > 0 && fa === jaFold(b);
};

/**
 * Romaji → kana, como un teclado japonés (lo que se escribe con el teclado normal): «tabemashita» →
 * たべました. Hepburn y wapuro: si / shi, tu / tsu, ti / chi, hu / fu, wo = を; consonante doble = っ
 * («kitte», «matcha»); n antes de consonante, al final, «nn» o «n'» = ん; «-» = ー. Con `katakana`, una
 * vocal repetida se alarga con ー («koohii» → コーヒー). null si queda algo que no es kana (una
 * consonante suelta a medio escribir).
 */
export function romajiToKana(romaji: string, katakana = false): string | null {
  const s = romaji
    .normalize('NFC')
    .toLowerCase()
    .replace(/[\s　]+/g, '')
    .replace(/[āâ]/g, katakana ? 'a-' : 'aa')
    .replace(/[īî]/g, katakana ? 'i-' : 'ii')
    .replace(/[ūû]/g, katakana ? 'u-' : 'uu')
    .replace(/[ēê]/g, katakana ? 'e-' : 'ee')
    .replace(/[ōô]/g, katakana ? 'o-' : 'ou');
  if (!s) return null;
  let out = '';
  let lastVowel = '';
  for (let i = 0; i < s.length; ) {
    const c = s[i]!;
    if (c === '-' || c === 'ー') {
      out += 'ー';
      i++;
      continue;
    }
    if (c === "'" || c === '’') {
      i++;
      continue;
    }
    // ん: n al final, antes de consonante (no y) o «nn» al final / antes de consonante.
    if (c === 'n') {
      const next = s[i + 1];
      if (next === undefined || next === "'" || next === '’' || (!/[aiueoy]/.test(next) && next !== 'n')) {
        out += 'ん';
        lastVowel = '';
        i++;
        continue;
      }
      if (next === 'n') {
        out += 'ん';
        lastVowel = '';
        // «nn» + vocal: la segunda n empieza sílaba (konnichiwa); si no, las dos son la ん.
        i += s[i + 2] !== undefined && /[aiueoy]/.test(s[i + 2]!) ? 1 : 2;
        continue;
      }
    }
    // Consonante doble (no n): っ. «tch» también.
    if (/[bcdfghjklmpqrstvwxyz]/.test(c) && (s[i + 1] === c || (c === 't' && s[i + 1] === 'c'))) {
      out += 'っ';
      lastVowel = '';
      i++;
      continue;
    }
    let matched = false;
    for (const len of [4, 3, 2, 1]) {
      if (i + len > s.length) continue;
      const kana = ROMAJI_KANA[s.slice(i, i + len)];
      if (kana === undefined) continue;
      const vowel = s[i + len - 1]!;
      if (katakana && len === 1 && vowel === lastVowel && /[aiueo]/.test(vowel)) out += 'ー';
      else out += kana;
      lastVowel = /[aiueo]/.test(vowel) ? vowel : '';
      i += len;
      matched = true;
      break;
    }
    if (!matched) return null;
  }
  return katakana ? toKatakana(out) : out;
}

/** Hiragana → katakana (ー queda). */
export const toKatakana = (s: string) =>
  s.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));

const ROMAJI_KANA: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (const [kana, romaji] of Object.entries(BASE))
    if (!/[ぁぃぅぇぉゎゐゑをんぢづ]/.test(kana)) map[romaji] ??= kana;
  for (const [kana, romaji] of Object.entries(DIGRAPH)) if (!/[ぢ]/.test(kana)) map[romaji] ??= kana;
  Object.assign(map, {
    // Wapuro / Kunrei y lo que escriben los teclados japoneses.
    si: 'し', ti: 'ち', tu: 'つ', hu: 'ふ', zi: 'じ', di: 'ぢ', du: 'づ', wo: 'を',
    sya: 'しゃ', syu: 'しゅ', syo: 'しょ', tya: 'ちゃ', tyu: 'ちゅ', tyo: 'ちょ',
    cya: 'ちゃ', cyu: 'ちゅ', cyo: 'ちょ', zya: 'じゃ', zyu: 'じゅ', zyo: 'じょ',
    jya: 'じゃ', jyu: 'じゅ', jyo: 'じょ', dya: 'ぢゃ', dyu: 'ぢゅ', dyo: 'ぢょ',
    thi: 'てぃ', dhi: 'でぃ', twu: 'とぅ', dwu: 'どぅ',
    ca: 'か', cu: 'く', co: 'こ', qa: 'くぁ', la: 'ぁ', li: 'ぃ', lu: 'ぅ', le: 'ぇ', lo: 'ぉ',
    xa: 'ぁ', xi: 'ぃ', xu: 'ぅ', xe: 'ぇ', xo: 'ぉ', xtu: 'っ', ltu: 'っ', xtsu: 'っ', ltsu: 'っ',
    xya: 'ゃ', xyu: 'ゅ', xyo: 'ょ', lya: 'ゃ', lyu: 'ゅ', lyo: 'ょ',
    va: 'ゔぁ', vi: 'ゔぃ', vu: 'ゔ', ve: 'ゔぇ', vo: 'ゔぉ',
  });
  return map;
})();
