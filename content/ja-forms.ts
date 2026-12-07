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

/**
 * Última kana de la raíz de un godan y el romaji sin ella. Los honoríficos en -aru (いらっしゃいます,
 * おっしゃいます, くださいます) tienen la raíz en い pero se conjugan con ら / る: いらっしゃらない, いらっしゃる.
 */
function godanTail(stem: string, stemRomaji: string): [string, string | null] {
  if (/(しゃ|ださ)い$/.test(stem) && stemRomaji.endsWith('ai')) return ['り', stemRomaji.slice(0, -1)];
  const last = stem.at(-1)!;
  return [last, stripTail(stemRomaji, last)];
}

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
    const [last, base] = godanTail(stem, stemRomaji);
    const g = GODAN[last];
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
    for (const f of jaB1WordForms(w)) this.add(f.text, f.romaji);
    for (const alt of w.acceptedTexts ?? [])
      if (jaTokens(alt).length === 1 && w.romanization) this.add(alt, w.romanization);
  }
  /** Una palabra con un número delante («3時», «20さい»): la lectura declarada o la del número. */
  get = (token: string): string | undefined => this.map.get(token);
  has = (token: string) => this.map.has(token);
  keys = () => this.map.keys();
}

/** Filas -e y -o del godan (potencial, ば y volitiva), según la última kana de la raíz. */
const GODAN_EO: Record<string, { e: string; o: string }> = {
  い: { e: 'え', o: 'お' },
  き: { e: 'け', o: 'こ' },
  ぎ: { e: 'げ', o: 'ご' },
  し: { e: 'せ', o: 'そ' },
  ち: { e: 'て', o: 'と' },
  に: { e: 'ね', o: 'の' },
  び: { e: 'べ', o: 'ぼ' },
  み: { e: 'め', o: 'も' },
  り: { e: 'れ', o: 'ろ' },
};

/**
 * Formas del B1 (docs/JA_B1.md), además de las de jaWordForms: sólo cuentan como enseñadas en las
 * unidades B1 (content/ja-checks.ts), así el A1/A2 no cambia.
 *
 * - Verbos: potencial (飲める, 食べられる, できる, 来られる) con ます / ません / ない / なかった / た / て;
 *   volitiva (飲もう, 食べよう, しよう, 来よう); pasiva (飲まれる, 食べられる, される, 来られる) y causativa
 *   (飲ませる, 食べさせる, させる, 来させる) con ます / ました / た / て / ない; condicional ば (飲めば,
 *   食べれば, すれば, 来れば, あれば) y su negativo なければ; なくて, なくても, ても, ちゃ (てしまう
 *   coloquial no); raíz suelta (飲み: 飲みに 行く, 飲みやすい) y raíz + そう (ふりそう).
 * - Adjetivos -i: raíz + そう (おいしそう; いい → よさそう), くなる → く + なります ya se escribe aparte.
 */
export function jaB1WordForms(w: WordDef): JaForm[] {
  if (jaTokens(w.text).length !== 1) return [];
  const romaji = (w.romanization ?? '').toLowerCase();
  const out: JaForm[] = [];
  const add = (t: string, r: string) => out.push({ text: t, romaji: r });

  if (w.tags.includes('i-adjective') && w.text.endsWith('い') && romaji.endsWith('i')) {
    if (w.text === 'いい') add('よさそう', 'yosasou');
    else add(`${w.text.slice(0, -1)}そう`, `${romaji.slice(0, -1)}sou`);
    return out;
  }
  if (!w.tags.some((t) => t.startsWith('verb-')) || !MASU.test(w.text) || !romaji.endsWith('masu'))
    return out;
  const stem = w.text.slice(0, -2);
  const sr = romaji.slice(0, -4);
  add(stem, sr);
  add(`${stem}そう`, `${sr}sou`);

  // Base de cada forma: [texto, romaji] de la raíz a la que se pegan los sufijos.
  let pot: [string, string] | null; // 飲め / 食べられ (+ る, ます…)
  let vol: [string, string]; // 飲もう
  let pas: [string, string]; // 飲まれ
  let cau: [string, string]; // 飲ませ
  let ba: [string, string]; // 飲めば
  let naiStem: [string, string]; // 飲ま (+ なければ, なくて…)
  let te: [string, string] | null = null; // para ても (sólo si no es irregular raro)

  const godan = (last: string, p: string, base: string) => {
    const g = GODAN[last]!;
    const eo = GODAN_EO[last]!;
    const r = (k: string) => base + kanaToRomaji(k);
    pot = [p + eo.e, r(eo.e)];
    vol = [`${p + eo.o}う`, r(`${eo.o}う`)];
    pas = [`${p + g.a}れ`, r(`${g.a}れ`)];
    cau = [`${p + g.a}せ`, r(`${g.a}せ`)];
    ba = [`${p + eo.e}ば`, r(`${eo.e}ば`)];
    naiStem = [p + g.a, r(g.a)];
    te = [p + g.te, r(g.te)];
  };

  if (w.tags.includes('verb-irregular')) {
    if (stem.endsWith('し') && sr.endsWith('shi')) {
      const p = stem.slice(0, -1);
      const pr = sr.slice(0, -3);
      pot = [`${p}でき`, `${pr}deki`];
      vol = [`${p}しよう`, `${pr}shiyou`];
      pas = [`${p}され`, `${pr}sare`];
      cau = [`${p}させ`, `${pr}sase`];
      ba = [`${p}すれば`, `${pr}sureba`];
      naiStem = [`${p}し`, `${pr}shi`];
      te = [`${p}して`, `${pr}shite`];
    } else if (stem === '来' || stem === 'き') {
      const k = stem === '来' ? '来' : 'こ';
      const kb = stem === '来' ? '来' : 'く';
      pot = [`${k}られ`, 'korare'];
      vol = [`${k}よう`, 'koyou'];
      pas = [`${k}られ`, 'korare'];
      cau = [`${k}させ`, 'kosase'];
      ba = [`${kb}れば`, 'kureba'];
      naiStem = [k, 'ko'];
      te = [`${stem}て`, 'kite'];
    } else if (stem.endsWith('あり') && sr.endsWith('ari')) {
      const p = stem.slice(0, -2);
      const pr = sr.slice(0, -3);
      add(`${p}あれば`, `${pr}areba`);
      add('なければ', 'nakereba');
      add('なくて', 'nakute');
      add('なくても', 'nakutemo');
      add(`${p}あっても`, `${pr}attemo`);
      return out;
    } else if (stem.endsWith('行き') || stem.endsWith('いき')) {
      const p = stem.slice(0, -1);
      godan('き', p, sr.slice(0, -2));
      te = [`${p}って`, `${sr.slice(0, -2)}tte`];
    } else return out;
  } else if (w.tags.includes('verb-ichidan')) {
    pot = [`${stem}られ`, `${sr}rare`];
    vol = [`${stem}よう`, `${sr}you`];
    pas = [`${stem}られ`, `${sr}rare`];
    cau = [`${stem}させ`, `${sr}sase`];
    ba = [`${stem}れば`, `${sr}reba`];
    naiStem = [stem, sr];
    te = [`${stem}て`, `${sr}te`];
  } else if (w.tags.includes('verb-godan')) {
    const [last, base] = godanTail(stem, sr);
    if (!GODAN[last] || !GODAN_EO[last] || base === null) return out;
    godan(last, stem.slice(0, -1), base);
  } else return out;

  // TypeScript no sigue las asignaciones dentro de godan(): ya están todas definidas.
  const P = pot!;
  const V = vol!;
  const S = pas!;
  const C = cau!;
  const B = ba!;
  const N = naiStem!;
  const ichidanLike = (base: [string, string]) => {
    for (const suf of ['る', 'ます', 'ました', 'ません', 'ませんでした', 'ない', 'なかった', 'た', 'て'])
      add(base[0] + suf, base[1] + kanaToRomaji(suf));
  };
  ichidanLike(P);
  add(V[0], V[1]);
  ichidanLike(S);
  ichidanLike(C);
  add(B[0], B[1]);
  for (const suf of ['なければ', 'なくて', 'なくても', 'なきゃ'])
    add(N[0] + suf, N[1] + kanaToRomaji(suf));
  const T = te as [string, string] | null;
  if (T) add(`${T[0]}も`, `${T[1]}mo`);
  return out;
}
