import { jaTokens, kanaToRomaji } from '../shared/japanese';
import type { WordDef } from './types';

/**
 * Formas que se derivan solas de una palabra del japonés (docs/JA_A1_A2.md §3), con su romaji. Así el
 * contenido puede usar 食べました, 食べて o たかかった sin declararlas: se enseñó 食べます o たかい.
 *
 * - Verbos (enseñados en forma ます, con etiqueta verb-godan / verb-ichidan / verb-irregular):
 *   ます, ました, ません, ませんでした, ましょう, たい (y たく, たかった, たくない, たくなかった),
 *   て, た, ない, なかった, la de diccionario, たら, たり, ないで, ている se escribe て + います.
 * - Adjetivos -i (i-adjective): い, かった, くない, くなかった, く, くて, ければ; いい → よかった…
 * - Adjetivos -na (na-adjective): な, に, で.
 * - です: でした, でしょう, だ, だった.
 * Lo demás (potencial, pasiva, irregulares sueltos) se declara como apoyo o como lectura de la unidad.
 */

export interface JaForm {
  text: string;
  romaji: string;
}

const MASU = /ます$/;

/** Fila -i → -a / -u y la forma て / た del godan, según la última kana de la raíz. */
const GODAN: Record<string, { a: string; u: string; te: string; ta: string }> = {
  い: { a: 'わ', u: 'う', te: 'って', ta: 'った' },
  き: { a: 'か', u: 'く', te: 'いて', ta: 'いた' },
  ぎ: { a: 'が', u: 'ぐ', te: 'いで', ta: 'いだ' },
  し: { a: 'さ', u: 'す', te: 'して', ta: 'した' },
  ち: { a: 'た', u: 'つ', te: 'って', ta: 'った' },
  に: { a: 'な', u: 'ぬ', te: 'んで', ta: 'んだ' },
  び: { a: 'ば', u: 'ぶ', te: 'んで', ta: 'んだ' },
  み: { a: 'ま', u: 'む', te: 'んで', ta: 'んだ' },
  り: { a: 'ら', u: 'る', te: 'って', ta: 'った' },
};

const stripTail = (romaji: string, tail: string) => {
  const r = kanaToRomaji(tail);
  return romaji.endsWith(r) ? romaji.slice(0, -r.length) : null;
};

/** Formas de un verbo en ます: [sufijo de la raíz, texto]. Null si la etiqueta no alcanza. */
function verbForms(w: WordDef): JaForm[] | null {
  const text = w.text;
  const romaji = (w.romanization ?? '').toLowerCase();
  if (!MASU.test(text) || !romaji.endsWith('masu')) return null;
  const stem = text.slice(0, -2);
  const stemRomaji = romaji.slice(0, -4);
  const out: JaForm[] = [];
  const add = (t: string, r: string) => out.push({ text: t, romaji: r });
  // Familia de ます y たい: raíz + sufijo, igual en los tres grupos.
  for (const suf of [
    'ます',
    'ました',
    'ません',
    'ませんでした',
    'ましょう',
    'たい',
    'たく',
    'たかった',
    'たくない',
    'たくなかった',
    'ながら',
  ])
    add(stem + suf, stemRomaji + kanaToRomaji(suf));

  // て, た, ない, なかった, diccionario, たら, たり, ないで.
  let te: JaForm, ta: JaForm, nai: JaForm, dict: JaForm;
  if (w.tags.includes('verb-irregular')) {
    if (stem.endsWith('し') && stemRomaji.endsWith('shi')) {
      const p = stem.slice(0, -1);
      const pr = stemRomaji.slice(0, -3);
      te = { text: `${p}して`, romaji: `${pr}shite` };
      ta = { text: `${p}した`, romaji: `${pr}shita` };
      nai = { text: `${p}しない`, romaji: `${pr}shinai` };
      dict = { text: `${p}する`, romaji: `${pr}suru` };
    } else if (stem === '来' || stem === 'き') {
      te = { text: `${stem}て`, romaji: 'kite' };
      ta = { text: `${stem}た`, romaji: 'kita' };
      nai = { text: stem === '来' ? '来ない' : 'こない', romaji: 'konai' };
      dict = { text: stem === '来' ? '来る' : 'くる', romaji: 'kuru' };
    } else if (stem.endsWith('あり') && stemRomaji.endsWith('ari')) {
      const p = stem.slice(0, -2);
      const pr = stemRomaji.slice(0, -3);
      te = { text: `${p}あって`, romaji: `${pr}atte` };
      ta = { text: `${p}あった`, romaji: `${pr}atta` };
      nai = { text: 'ない', romaji: 'nai' };
      dict = { text: `${p}ある`, romaji: `${pr}aru` };
    } else if (stem.endsWith('行き') || stem.endsWith('いき')) {
      const p = stem.slice(0, -1);
      const pr = stemRomaji.slice(0, -2);
      te = { text: `${p}って`, romaji: `${pr}tte` };
      ta = { text: `${p}った`, romaji: `${pr}tta` };
      nai = { text: `${p}かない`, romaji: `${pr}kanai` };
      dict = { text: `${p}く`, romaji: `${pr}ku` };
    } else return null;
  } else if (w.tags.includes('verb-ichidan')) {
    te = { text: `${stem}て`, romaji: `${stemRomaji}te` };
    ta = { text: `${stem}た`, romaji: `${stemRomaji}ta` };
    nai = { text: `${stem}ない`, romaji: `${stemRomaji}nai` };
    dict = { text: `${stem}る`, romaji: `${stemRomaji}ru` };
  } else if (w.tags.includes('verb-godan')) {
    const last = stem.at(-1)!;
    const g = GODAN[last];
    const base = stripTail(stemRomaji, last);
    if (!g || base === null) return null;
    const p = stem.slice(0, -1);
    te = { text: p + g.te, romaji: base + kanaToRomaji(g.te) };
    ta = { text: p + g.ta, romaji: base + kanaToRomaji(g.ta) };
    nai = { text: `${p + g.a}ない`, romaji: base + kanaToRomaji(`${g.a}ない`) };
    dict = { text: p + g.u, romaji: base + kanaToRomaji(g.u) };
  } else return null;
  out.push(te, ta, nai, dict);
  add(`${ta.text}ら`, `${ta.romaji}ra`);
  add(`${ta.text}り`, `${ta.romaji}ri`);
  add(`${nai.text}で`, `${nai.romaji}de`);
  add(nai.text.replace(/ない$/, 'なかった'), nai.romaji.replace(/nai$/, 'nakatta'));
  return out;
}

function iAdjectiveForms(w: WordDef): JaForm[] | null {
  const romaji = (w.romanization ?? '').toLowerCase();
  if (!w.text.endsWith('い') || !romaji.endsWith('i')) return null;
  const good = w.text === 'いい';
  const stem = good ? 'よ' : w.text.slice(0, -1);
  const stemRomaji = good ? 'yo' : romaji.slice(0, -1);
  const out: JaForm[] = [{ text: w.text, romaji }];
  for (const suf of ['かった', 'くない', 'くなかった', 'く', 'くて', 'ければ', 'さ'])
    out.push({ text: stem + suf, romaji: stemRomaji + kanaToRomaji(suf) });
  return out;
}

function naAdjectiveForms(w: WordDef): JaForm[] {
  const romaji = (w.romanization ?? '').toLowerCase();
  return [
    { text: w.text, romaji },
    ...['な', 'に', 'で'].map((suf) => ({ text: w.text + suf, romaji: romaji + kanaToRomaji(suf) })),
  ];
}

const COPULA: JaForm[] = [
  { text: 'です', romaji: 'desu' },
  { text: 'でした', romaji: 'deshita' },
  { text: 'でしょう', romaji: 'deshō' },
  { text: 'だ', romaji: 'da' },
  { text: 'だった', romaji: 'datta' },
];

/**
 * Formas de una palabra con su romaji: las palabras de la palabra (separadas por espacios) y, si es
 * una sola, sus formas derivadas. `null` si una etiqueta de verbo o adjetivo no se puede conjugar.
 */
export function jaWordForms(w: WordDef): JaForm[] | null {
  const texts = [w.text];
  const romajis = [w.romanization ?? ''];
  const tokens = jaTokens(w.text);
  const roms = romajis[0]!.split(/\s+/).filter(Boolean);
  const out: JaForm[] = [];
  // Cada palabra de una expresión de varias (おはよう ございます) con su romaji, si coinciden en número.
  if (tokens.length > 1 && tokens.length === roms.length)
    tokens.forEach((t, i) => out.push({ text: t, romaji: roms[i]! }));
  else if (tokens.length === 1) out.push({ text: tokens[0]!, romaji: romajis[0]! });
  if (tokens.length !== 1) return out;
  if (w.text === 'です') return COPULA;
  if (w.tags.some((t) => t.startsWith('verb-'))) {
    const v = verbForms(w);
    return v ? [...out, ...v] : null;
  }
  if (w.tags.includes('i-adjective')) {
    const a = iAdjectiveForms(w);
    return a ? [...out, ...a] : null;
  }
  if (w.tags.includes('na-adjective')) return [...out, ...naAdjectiveForms(w)];
  return out;
}

/** Diccionario texto → romaji (el primero que se declara gana). */
export class JaReadings {
  private readonly map = new Map<string, string>();
  add(text: string, romaji: string) {
    if (!this.map.has(text)) this.map.set(text, romaji);
  }
  addWord(w: WordDef) {
    for (const f of jaWordForms(w) ?? []) this.add(f.text, f.romaji);
    for (const alt of w.acceptedTexts ?? [])
      if (jaTokens(alt).length === 1 && w.romanization) this.add(alt, w.romanization);
  }
  /** Una palabra con un número delante («3時», «20さい»): la lectura declarada o la del número. */
  get = (token: string): string | undefined => this.map.get(token);
  has = (token: string) => this.map.has(token);
  keys = () => this.map.keys();
}
