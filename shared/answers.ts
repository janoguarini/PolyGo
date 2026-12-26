import type { Exercise, UserAnswer } from './exercises';
import { HAN } from './languages';
import { confusable, sameVerb } from './englishForms';
import { jaFold } from './japanese';

/**
 * Validación determinista de respuestas. Reglas (documentadas en docs/LEARNING_CURRICULUM.md):
 * - Sin distinción de mayúsculas, espacios extra, apóstrofos tipográficos, comas ni puntuación final.
 * - Las tildes SÍ cuentan (no se eliminan diacríticos).
 * - Contracciones del inglés: sólo la lista cerrada CONTRACTIONS es equivalente a su forma larga.
 * - Chino: la puntuación china cuenta como la latina y los espacios junto a caracteres no importan
 *   («我 叫 王明» = «我叫王明»). En pinyin, los números de tono equivalen a las marcas
 *   («ni3 hao3» = «nǐ hǎo»; 5 = tono neutro; «v» = «ü»). Sin tonos es otra respuesta.
 * - Tolerancia a un error de tipeo (distancia de edición 1) sólo en respuestas escritas de
 *   8 caracteres o más, y nunca en ejercicios de ortografía (complete_word). Un apóstrofo que
 *   falta o sobra no es un error de tipeo («wasnt», «oclock», «Lets»): es incorrecto.
 * - Cualquier otra cosa es incorrecta: no se aceptan respuestas "parecidas".
 */

const CONTRACTIONS: Record<string, string> = {
  "i'm": 'i am',
  "you're": 'you are',
  "he's": 'he is',
  "she's": 'she is',
  "it's": 'it is',
  "we're": 'we are',
  "they're": 'they are',
  "isn't": 'is not',
  "aren't": 'are not',
  "don't": 'do not',
  "doesn't": 'does not',
  "what's": 'what is',
  "where's": 'where is',
  "who's": 'who is',
  "how's": 'how is',
  "that's": 'that is',
  "there's": 'there is',
  "can't": 'cannot',
  "wasn't": 'was not',
  "weren't": 'were not',
  "didn't": 'did not',
  "won't": 'will not',
  "shouldn't": 'should not',
  "mustn't": 'must not',
  "haven't": 'have not',
  "hasn't": 'has not',
  "i'll": 'i will',
  "you'll": 'you will',
  "he'll": 'he will',
  "she'll": 'she will',
  "it'll": 'it will',
  "we'll": 'we will',
  "they'll": 'they will',
  "i've": 'i have',
  "you've": 'you have',
  "we've": 'we have',
  "they've": 'they have',
};

const TYPO_MIN_LENGTH = 8;

export function normalizeAnswer(raw: string): string {
  return raw
    .normalize('NFC')
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/[¿¡]/g, '')
    .replace(/[,;:，、；：]/g, ' ')
    .replace(/[.!?]+(\s|$)/g, ' ')
    .replace(/[。！？]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(HAN_SPACES, '$1');
}

/** Espacios junto a un carácter chino (en chino las palabras no se separan). */
const HAN_SPACES = new RegExp(`\\s*(${HAN.source})\\s*`, 'gu');

const TONE_MARKS: Record<string, string> = {
  a: 'āáǎà',
  e: 'ēéěè',
  i: 'īíǐì',
  o: 'ōóǒò',
  u: 'ūúǔù',
  ü: 'ǖǘǚǜ',
};

/** Una o más sílabas de pinyin con el número de tono pegado: «ni3», «ni3hao3», «lv4». */
const NUMBERED_PINYIN = /^(?:[a-zü]*[aeiouü][a-zü]*?[1-5])+$/;

/** Marca de tono en la vocal que corresponde: a/e; si no, la o de «ou»; si no, la última vocal. */
function markSyllable(syllable: string, tone: number): string {
  if (tone === 5) return syllable;
  let at = syllable.search(/[ae]/);
  if (at < 0) at = syllable.indexOf('ou');
  if (at < 0) {
    for (let i = syllable.length - 1; i >= 0 && at < 0; i--) {
      if ('iouü'.includes(syllable[i]!)) at = i;
    }
  }
  const marks = TONE_MARKS[syllable[at]!];
  if (!marks) return syllable;
  return syllable.slice(0, at) + marks[tone - 1] + syllable.slice(at + 1);
}

/** «ni3hao3» → «nǐhǎo». Lo que no es pinyin numerado queda igual. */
export function pinyinFromNumbers(token: string): string {
  const text = token.replace(/v/g, 'ü');
  if (!NUMBERED_PINYIN.test(text)) return token;
  return text.replace(/([a-zü]+?)([1-5])/g, (_, syllable: string, tone: string) =>
    markSyllable(syllable, Number(tone)),
  );
}

/** Expande contracciones para comparar "I'm fine" con "I am fine" (y pasa pinyin numerado a marcas). */
export function canonicalForm(raw: string): string {
  return normalizeAnswer(raw)
    .split(' ')
    .map((token) => CONTRACTIONS[token] ?? pinyinFromNumbers(token))
    .join(' ');
}

export function editDistance(a: string, b: string): number {
  if (a === b) return 0;
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let diagonal = prev[0]!;
    prev[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temp = prev[j]!;
      prev[j] = Math.min(
        prev[j]! + 1,
        prev[j - 1]! + 1,
        diagonal + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      diagonal = temp;
    }
  }
  return prev[b.length]!;
}

/**
 * Las dos formas difieren sólo en apóstrofos («wasnt» / «wasn't», «oclock» / «o'clock»,
 * «lombrello» / «l'ombrello»). El apóstrofo es parte de lo que se enseña: no es un error de tipeo.
 */
export const apostropheOnly = (a: string, b: string) =>
  a !== b && a.replace(/'/g, '') === b.replace(/'/g, '');

export type AnswerVerdict =
  { correct: true; typo: boolean; expected: string } | { correct: false; expected: string };

/**
 * Reglas de texto que cambian entre versiones del corrector (LEARNING_GRADER, shared/learningSession.ts).
 * Sirven para que la app corrija un repaso con la misma regla que el servidor que lo va a corregir
 * (docs/LEARNING_INSTANT_REVIEW.md); el resto de la app usa TEXT_RULES.
 */
export interface TextRules {
  /** Una diferencia sólo de apóstrofos se acepta como error de tipeo (corrector 1.0.0). */
  apostropheTypo: boolean;
  /**
   * Corrección flexible (corrector 1.1.0, ver flexibleVerdict): apóstrofos que faltan («im», «dont»)
   * como tipeo, más tolerancia de tipeo, his/her/their y him/her intercambiables, y en las preguntas
   * abiertas (short_answer) se aceptan palabras de más («I'm fine, and you?»).
   */
  flexible?: boolean;
  /**
   * Tipeo palabra por palabra (corrector 1.2.0). La 1.1.0 perdonaba hasta 2 letras sobre la FRASE
   * entera, y así aceptaba errores de gramática como tipeo («She has write three books» por «written»,
   * «have taking» por «taken», «I write» por «I wrote»). Con esta regla cada palabra tiene su propia
   * tolerancia según su largo (1 letra desde 6, 2 desde 14) y nunca es tipeo cambiar la terminación
   * de una palabra (-s, -es, -ed, -d, -ing: «watches» por «watched»).
   */
  wordTypos?: boolean;
  /**
   * Ortografía alemana sin teclado alemán (corrector 1.3.0): «ss» vale por «ß» y «ae», «oe», «ue» por
   * «ä», «ö», «ü» («Strasse» = «Straße», «schoen» = «schön»). Es la escritura de reemplazo que usan
   * los propios alemanes: cuenta como correcta, sin aviso. La diéresis que FALTA («schon» por «schön»)
   * sigue siendo tipeo con aviso, porque es otra palabra.
   */
  germanSpelling?: boolean;
  /**
   * Japonés sin teclado japonés (corrector 1.3.0, docs/JA_A1_A2.md): vale escribir en romaji o en kana
   * («watashi wa gakusei desu» = «わたし は 学生 です»), con o sin espacios, con largas o sin ellas
   * (tōkyō = toukyou = tokyo) y Kunrei o Hepburn (si = shi). Ver jaFold (shared/japanese.ts).
   */
  japanese?: boolean;
}

/** polygo.answers.v1 tal cual (congelado): la regla por defecto de verdictForText. */
export const TEXT_RULES_V1: TextRules = { apostropheTypo: false };

/**
 * Reglas de la app (Aprender, práctica, nivelación): la corrección flexible (corrector 1.2.0; la 1.3.0 le
 * suma la ortografía alemana sólo en contenido de alemán: rulesForContent).
 */
export const TEXT_RULES: TextRules = { apostropheTypo: true, flexible: true, wordTypos: true };

/**
 * Contenido de alemán: ítems «de.ex.…» y ejercicios / palabras «de-…» (content/de) y sus cursos para
 * angloparlantes, francófonos, lusófonos e italohablantes («dee.…», «def.…», «dep.…», «dei.…», content/from-en).
 */
export const isGermanContent = (id: string | null | undefined) => !!id && /^de[efip]?[.-]/.test(id);

/** Contenido de japonés: «ja.ex.…» / «ja-…» (content/ja) y sus cursos desde otros idiomas («jae», «jaf», «jpt», «jai»). */
export const isJapaneseContent = (id: string | null | undefined) => !!id && /^(?:ja[efi]?|jpt)[.-]/.test(id);

/**
 * Las reglas para un ítem o ejercicio: la ortografía alemana (germanSpelling, corrector 1.3.0) sólo en
 * contenido de alemán y el romaji / kana (japanese, 1.3.0) sólo en contenido de japonés. Así, en los
 * demás idiomas la 1.3.0 corrige exactamente como la 1.2.0.
 */
export function rulesForContent(rules: TextRules, id: string | null | undefined): TextRules {
  const { germanSpelling: _g, japanese: _j, ...rest } = rules;
  if (!rules.flexible) return rest;
  if (isGermanContent(id)) return { ...rest, germanSpelling: true };
  if (isJapaneseContent(id)) return { ...rest, japanese: true };
  return rest;
}

/** «Straße» → «strasse», «schön» → «schoen» (sobre la forma canónica, ya en minúsculas). */
export const germanFold = (s: string) =>
  s.replace(/ß/g, 'ss').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue');

/** Opciones del ejercicio que cambian la corrección flexible. */
export interface TextOptions {
  /** Pregunta abierta (short_answer): se aceptan palabras de más alrededor de una respuesta válida. */
  open?: boolean;
}

/** «su»: en inglés puede ser his/her/their según a quién se refiera; lo mismo «le» (him/her). */
const SWAPPABLE: readonly ReadonlySet<string>[] = [
  new Set(['his', 'her', 'their']),
  new Set(['him', 'her']),
  new Set(['himself', 'herself']),
];
const swappable = (a: string, b: string) => SWAPPABLE.some((g) => g.has(a) && g.has(b));

/** Mismas palabras salvo pronombres intercambiables (his/her/their, him/her). */
function sameUpToPronouns(a: readonly string[], b: readonly string[]): boolean {
  return a.length === b.length && a.every((w, i) => w === b[i] || swappable(w, b[i]!));
}

/** `needle` aparece entera y seguida dentro de `hay` (palabra por palabra). */
function containsRun(hay: readonly string[], needle: readonly string[]): boolean {
  if (needle.length === 0 || needle.length > hay.length) return false;
  for (let i = 0; i + needle.length <= hay.length; i++) {
    if (sameUpToPronouns(hay.slice(i, i + needle.length), needle)) return true;
  }
  return false;
}

/**
 * Contracciones escritas sin apóstrofo («im», «dont», «didnt») → la contracción. Sin las que son otra
 * palabra en inglés (its, were, well, ill, hell, shell): esas se resuelven por el tipeo.
 */
const BARE_CONTRACTIONS: Record<string, string> = Object.fromEntries(
  Object.keys(CONTRACTIONS)
    .map((c) => [c.replace(/'/g, ''), c] as const)
    .filter(([bare]) => !['its', 'were', 'well', 'ill', 'hell', 'shell'].includes(bare)),
);

/** La respuesta con las contracciones sin apóstrofo arregladas, y si hubo que arreglar alguna. */
function repairContractions(given: string): { text: string; repaired: boolean } {
  let repaired = false;
  const text = normalizeAnswer(given)
    .split(' ')
    .map((w) => {
      const fixed = BARE_CONTRACTIONS[w];
      if (!fixed) return w;
      repaired = true;
      return fixed;
    })
    .join(' ');
  return { text, repaired };
}

/** Forma «suelta» para el tipeo: normalizada, sin apóstrofos («I'm» → «im», «don't» → «dont»). */
const looseForm = (raw: string) => normalizeAnswer(raw).replace(/'/g, '');

/** Tonos del pinyin (macrón y carón): ahí la marca cambia la palabra, no es ortografía. */
const PINYIN_TONES = /[āēīōūǖǎěǐǒǔǚ]/;

/** Sin tildes ni diéresis («cómo está» → «como esta»); para el aviso de ortografía. */
const withoutAccents = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').normalize('NFC');

/** Errores de tipeo que se perdonan según el largo: 1 desde 6 letras, 2 desde 14. */
const typoAllowance = (length: number) => (length >= 14 ? 2 : length >= 6 ? 1 : 0);

/** Raíz sin terminación gramatical (-ing, -ed, -es, -s, -d), para no tomarla como tipeo. */
const stemOf = (w: string) => w.replace(/(ing|ed|es|s|d)$/, '');

/** Distancia con transposiciones como un solo error («chiar» por «chair» = 1). */
function typoDistance(a: string, b: string): number {
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)),
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i]![j] = Math.min(d[i - 1]![j]! + 1, d[i]![j - 1]! + 1, d[i - 1]![j - 1]! + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i]![j] = Math.min(d[i]![j]!, d[i - 2]![j - 2]! + 1);
      }
    }
  }
  return d[a.length]![b.length]!;
}

/** Una letra repetida de más o de menos («bigg», «realy»): tipeo aunque la palabra sea corta. */
const doubledLetter = (a: string, b: string) =>
  a.replace(/(.)\1+/g, '$1') === b.replace(/(.)\1+/g, '$1');

/** Tipeos perdonados por palabra: 1 desde 4 letras, 2 desde 14 (como la 1.1.0). */
const wordAllowance = (length: number) => (length >= 14 ? 2 : length >= 4 ? 1 : 0);

/**
 * ¿`given` es `target` mal tipeada (no otra palabra)? Nunca lo es si son otra forma del mismo verbo
 * («write», «wrote», «written»), si sólo cambia la terminación («plays», «watched») o si son un par que
 * se confunde de verdad («than» / «then»).
 */
function wordTypo(target: string, given: string): boolean {
  // En chino un carácter distinto es otra palabra, nunca tipeo.
  if (HAN.test(target) || HAN.test(given)) return false;
  if (sameVerb(target, given) || confusable(target, given)) return false;
  if (stemOf(target) === stemOf(given)) return false;
  if (doubledLetter(target, given)) return true;
  const allowance = wordAllowance(Math.min(target.length, given.length));
  return allowance > 0 && typoDistance(target, given) <= allowance;
}

/** A lo sumo 2 palabras con tipeo por respuesta: más ya no es la frase bien escrita. */
const MAX_WORD_TYPOS = 2;

/**
 * Tipeo del corrector 1.2.0: las mismas palabras, cada una mal tipeada a lo sumo (wordTypo); o la
 * misma frase con espacios o guiones cambiados («goodmorning», «ice-cream»).
 */
function typoByWord(target: string, given: string): boolean {
  // Respuestas cortas (menos de 6 letras, como en la 1.1.0): sin tolerancia («helo» no es «hello»).
  if (Math.min(target.length, given.length) < 6) return false;
  const tw = target.split(' ');
  const gw = given.split(' ');
  if (tw.length !== gw.length) return target.replace(/[ -]/g, '') === given.replace(/[ -]/g, '');
  let typos = 0;
  for (let i = 0; i < tw.length; i++) {
    const t = tw[i]!;
    const g = gw[i]!;
    if (t === g || swappable(t, g)) continue;
    if (!wordTypo(t, g)) return false;
    typos++;
  }
  return typos > 0 && typos <= MAX_WORD_TYPOS;
}

/**
 * Corrección flexible (1.1.0), después de comparar las formas canónicas:
 * 1. Pronombres: «I didn't like her tone» vale por «his tone» (correcta, no tipeo).
 * 2. Preguntas abiertas: una respuesta válida con palabras de más («I'm fine and you», «Good thanks a
 *    lot») o el comienzo de una válida de 3 palabras o más (correcta).
 * 3. Tipeo (con allowTypo): sin apóstrofos («im fine» = «I'm fine», «dont» = «don't»), tildes que
 *    faltan («como estas»; no los tonos del pinyin) y 1 error desde 6 letras o 2 desde 14 → «¡Bien!
 *    Ojo con la ortografía».
 */
function flexibleVerdict(
  given: string,
  expected: readonly string[],
  allowTypo: boolean,
  options: TextOptions,
  rules: TextRules,
): 'correct' | 'typo' | null {
  // «im fine» se corrige como «i'm fine», pero avisa la ortografía (sólo donde se perdona el tipeo).
  const fixed = allowTypo ? repairContractions(given) : { text: given, repaired: false };
  const ok = fixed.repaired ? 'typo' : 'correct';
  const words = canonicalForm(fixed.text).split(' ');
  const candidates = expected.map((e) => canonicalForm(e).split(' '));
  if (candidates.some((c) => sameUpToPronouns(words, c))) return ok;
  // Palabras de más alrededor de una válida, o el comienzo (3+ palabras) de una válida.
  const open = (w: readonly string[], c: readonly string[]) =>
    containsRun(w, c) ||
    (w.length >= 3 && w.length < c.length && sameUpToPronouns(c.slice(0, w.length), w));
  if (options.open && candidates.some((c) => open(words, c))) return ok;
  if (rules.germanSpelling) {
    const folded = germanFold(words.join(' '));
    if (candidates.some((c) => germanFold(c.join(' ')) === folded)) return ok;
  }
  if (rules.japanese) {
    const folded = jaFold(given);
    if (folded && expected.some((e) => jaFold(e) === folded)) return ok;
    // Romaji mal tipeado: 1 letra desde 8 (sin contar kanji, que nunca son tipeo).
    if (
      allowTypo &&
      folded.length >= TYPO_MIN_LENGTH &&
      /^[a-z']+$/.test(folded) &&
      expected.some((e) => {
        const f = jaFold(e);
        return /^[a-z']+$/.test(f) && editDistance(f, folded) === 1;
      })
    )
      return 'typo';
  }
  if (!allowTypo) return null;

  const loose = looseForm(given);
  const looseWords = loose.split(' ');
  for (const e of expected) {
    const target = looseForm(e);
    if (target === loose) return 'typo';
    // Tildes que faltan o sobran («como estas», «perche», «manana»): tipeo, salvo tonos del pinyin.
    if (!PINYIN_TONES.test(target) && withoutAccents(target) === withoutAccents(loose))
      return 'typo';
    if (options.open && open(looseWords, target.split(' '))) return 'typo';
    if (rules.wordTypos) {
      if (typoByWord(target, loose)) return 'typo';
    } else {
      // 1.1.0 (congelada): la tolerancia se medía sobre la frase entera.
      const allowance = typoAllowance(Math.min(target.length, loose.length));
      if (allowance > 0 && editDistance(target, loose) <= allowance) return 'typo';
    }
    // Pronombres + tipeo juntos («I didnt like her tone»).
    const tw = target.split(' ');
    if (
      tw.length === looseWords.length &&
      tw.every((w, i) => w === looseWords[i] || swappable(w, looseWords[i]!))
    ) {
      return 'typo';
    }
  }
  return null;
}

export function verdictForText(
  given: string,
  expected: string[],
  allowTypo: boolean,
  rules: TextRules = TEXT_RULES_V1,
  options: TextOptions = {},
): AnswerVerdict {
  const canonical = canonicalForm(given);
  const display = expected[0] ?? '';
  if (canonical.length === 0) return { correct: false, expected: display };
  const candidates = expected.map(canonicalForm);
  if (candidates.includes(canonical)) return { correct: true, typo: false, expected: display };
  if (rules.flexible) {
    const flexible = flexibleVerdict(given, expected, allowTypo, options, rules);
    if (flexible) return { correct: true, typo: flexible === 'typo', expected: display };
  }
  // 1.0.0/1.1.0: 1 letra de diferencia en la frase entera es tipeo, aunque esa letra cambie la
  // gramática («she play» por «she plays», «a apple», «mi name»). Con wordTypos (1.2.0) el tipeo
  // ya lo resolvió flexibleVerdict palabra por palabra, y esta regla no corre.
  if (allowTypo && !rules.wordTypos) {
    const close = candidates.some(
      (c) =>
        c.length >= TYPO_MIN_LENGTH &&
        editDistance(c, canonical) === 1 &&
        (rules.apostropheTypo || !apostropheOnly(c, canonical)),
    );
    if (close) return { correct: true, typo: true, expected: display };
  }
  return { correct: false, expected: display };
}

export function checkAnswer(exercise: Exercise, answer: UserAnswer): AnswerVerdict {
  const expected = [exercise.answer, ...exercise.acceptedAnswers];
  const display = exercise.answer;

  switch (answer.kind) {
    case 'option':
      // Las opciones se comparan exactas: el usuario no las escribe.
      return answer.value === exercise.answer
        ? { correct: true, typo: false, expected: display }
        : { correct: false, expected: display };

    case 'tokens':
      return verdictForText(
        answer.value.join(' '),
        expected,
        false,
        rulesForContent(TEXT_RULES, exercise.id),
      );

    case 'text':
      // complete_word es de ortografía: ahí no se perdona el tipeo.
      return verdictForText(
        answer.value,
        expected,
        exercise.type !== 'complete_word',
        rulesForContent(TEXT_RULES, exercise.id),
        { open: exercise.type === 'short_answer' },
      );

    case 'pairs': {
      if (exercise.payload.type !== 'match_pairs') return { correct: false, expected: display };
      const solution = new Map(exercise.payload.pairs.map((p) => [p.left, p.right]));
      const ok =
        answer.value.length === solution.size &&
        answer.value.every((p) => solution.get(p.left) === p.right);
      return ok
        ? { correct: true, typo: false, expected: display }
        : { correct: false, expected: display };
    }
  }
}

/** Texto plano de una respuesta para registrarla en la base de datos. */
export function serializeAnswer(answer: UserAnswer): string {
  switch (answer.kind) {
    case 'text':
    case 'option':
      return answer.value;
    case 'tokens':
      return answer.value.join(' ');
    case 'pairs':
      return answer.value.map((p) => `${p.left}=${p.right}`).join('|');
  }
}
