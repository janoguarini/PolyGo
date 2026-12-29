/**
 * Por qué falló, justo después de responder. En este orden, y sólo si es seguro:
 * 1. La explicación que ya trae el ejercicio de la lección, entera.
 * 2. La regla del tema del error de AHORA (coachRules.ts): el clasificador, sin conexión, tiene que dar un
 *    único tema y con confianza alta.
 * 3. Vocabulario: qué significa cada palabra.
 * 4. Un hecho de la correcta que se ve (coachFacts.ts): qué dice el audio, qué va después, qué faltó.
 * 5. Nada: se ven lo que puso y la correcta, con lo que faltaba marcado. Mejor callar que explicar mal.
 */
import { errorInputFromRow } from './coachPatterns';
import { factFor, isFunctionWord, spellingFact, spellingSlip } from './coachFacts';
import { asWritten, RULE_MAX, ruleFor } from './coachRules';
import { align, classifyError, words, type ErrorTag } from './errorPatterns';
import type { Exercise, UserAnswer } from './exercises';
import { HAN } from './languages';

export type WhyType = 'lesson' | 'topic' | 'vocab' | 'fact' | 'mark';

export interface Why {
  type: WhyType;
  /** null: no se explica, se marca. */
  text: string | null;
  /** El tema, si salió de una regla (para saber cuáles se usan; nunca la frase). */
  pattern?: string;
}

/** Palabras de su curso: qué significa cada una, y cuál es la única que significa algo. */
export interface Gloss {
  meaningOf: (word: string) => string | null;
  wordFor: (meaning: string) => string | null;
}

export interface GlossRow {
  text: string;
  translation: string;
  accepted: readonly string[];
}

const plain = (s: string) =>
  s
    .toLowerCase()
    .replace(/\([^)]*\)/g, '')
    .replace(/[¿?¡!.,;:«»"“”]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
const parts = (s: string) => s.split(/[/,;]/).map(plain).filter(Boolean);

/** Sin dudas: una palabra con un solo significado guardado, un significado con una sola palabra. */
export function buildGloss(rows: readonly GlossRow[]): Gloss {
  const byText = new Map<string, Set<string>>();
  const byMeaning = new Map<string, Set<string>>();
  const show = new Map<string, string>();
  for (const { text, translation, accepted } of rows) {
    const t = plain(text);
    show.set(t, text);
    byText.set(t, (byText.get(t) ?? new Set()).add(translation.trim()));
    for (const m of [translation, ...accepted].flatMap(parts)) {
      byMeaning.set(m, (byMeaning.get(m) ?? new Set()).add(t));
    }
  }
  return {
    meaningOf: (word) => {
      const all = byText.get(plain(word));
      return all?.size === 1 ? [...all][0]! : null;
    },
    wordFor: (meaning) => {
      const all = byMeaning.get(plain(meaning));
      return all?.size === 1 ? show.get([...all][0]!)! : null;
    },
  };
}
export const NO_GLOSS: Gloss = buildGloss([]);

/** Lo que se busca en el curso para poder hablar de vocabulario: opciones, y las palabras de cada respuesta. */
export function glossTerms(exercises: readonly Exercise[]): string[] {
  const out = new Set<string>();
  for (const { payload: p, answer } of exercises) {
    if (p.type === 'context_choice') continue;
    if ('options' in p) for (const o of p.options) out.add(o);
    if ('word' in p) out.add(p.word);
    if ('audioText' in p) out.add(p.audioText);
    if (!HAN.test(answer)) for (const w of words(answer)) out.add(w);
  }
  return [...out].filter((x) => x.length > 0 && x.length <= 40);
}

type Say = (a: string, b: string) => string;
const IS: Record<string, Say> = {
  es: (a, b) => `«${a}» es «${b}»`,
  en: (a, b) => `“${a}” is “${b}”`,
  pt: (a, b) => `“${a}” é “${b}”`,
  it: (a, b) => `«${a}» è «${b}»`,
  fr: (a, b) => `« ${a} », c’est « ${b} »`,
};

const fits = (text: string) => [...text].length <= RULE_MAX;
/** Las dos si entran en una línea; si no, sólo la que importa. */
const joined = (main: string, other: string | null) =>
  other && fits(`${main}. ${other}.`) ? `${main}. ${other}.` : fits(`${main}.`) ? `${main}.` : null;

/** Lo que ese ejercicio dice en el idioma de la persona. */
function meaningOfExercise({ payload: p }: Exercise): string {
  if (p.type === 'fill_blank' || p.type === 'order_words') return p.translation;
  if (p.type === 'translate_write') return p.source;
  return p.type === 'complete_word' ? p.hint : '';
}
const ARTICLE =
  /^(?:(?:el|la|los|las|un|una|the|an?|to|os?|as|uma?|il|lo|gli|i|le|les|uno|une|des) |l['’])/;
/** Ese significado es el que tiene acá: «mean» es «significar», pero no en «I didn’t mean to». */
function meantHere(meaning: string, exercise: Exercise): boolean {
  const here = ` ${plain(meaningOfExercise(exercise))} `;
  return parts(meaning).some((m) =>
    [m, m.replace(ARTICLE, '')].some((x) => x && here.includes(` ${x} `)),
  );
}
/** Una palabra de verdad de la frase, no un pedazo de «weren’t» (el clasificador lo separa). */
const wholeWord = (word: string, text: string) =>
  plain(text.replace(/’/g, "'")).split(' ').includes(plain(word));

function vocabulary(
  exercise: Exercise,
  given: string,
  found: { tag: ErrorTag; givenText: string; expectedText: string } | null,
  course: { target: string; source: string },
  gloss: Gloss,
): string | null {
  const { source } = course;
  const is = IS[source];
  if (!is) return null;
  const p = exercise.payload;
  if (p.type === 'translation_choice' || p.type === 'listen_choice') {
    const word = p.type === 'translation_choice' ? p.word : p.audioText;
    // Escuchar y elegir la misma frase escrita no habla de significado.
    if (plain(word) === plain(exercise.answer)) return null;
    const other = gloss.wordFor(given);
    return joined(
      is(word, exercise.answer),
      other && plain(other) !== plain(word) && plain(other) !== plain(given)
        ? is(other, given)
        : null,
    );
  }
  if (p.type === 'image_choice') {
    const chosen = gloss.meaningOf(given);
    const right = gloss.meaningOf(exercise.answer);
    if (!right || plain(right) === plain(exercise.answer)) return null;
    return joined(
      is(exercise.answer, right),
      chosen && chosen !== right && plain(chosen) !== plain(given) ? is(given, chosen) : null,
    );
  }
  // Una palabra por otra, las dos del curso y con un solo significado.
  const tag = found?.tag;
  if (!tag || !/^(confusion|sound_alike|vocab_meaning)$/.test(tag.pattern)) return null;
  const [a, b] = [gloss.meaningOf(tag.given), gloss.meaningOf(tag.expected)];
  if (!b || (a && parts(a).some((m) => parts(b).includes(m)))) return null;
  // Sin saber qué es la otra, sólo la correcta; y nunca una palabra suelta como «on» o «has».
  if (!a && isFunctionWord(tag.expected)) return null;
  if (!meantHere(b, exercise) || plain(b) === plain(tag.expected)) return null;
  if (
    course.target === 'en' &&
    !(wholeWord(tag.expected, found.expectedText) && wholeWord(tag.given, found.givenText))
  ) {
    return null;
  }
  return joined(
    asWritten(is(tag.expected, b), found.expectedText),
    !a || plain(a) === plain(tag.given) ? null : asWritten(is(tag.given, a), found.givenText),
  );
}

/** Lo que respondió, en texto. */
export const answerText = (a: UserAnswer): string =>
  a.kind === 'tokens' ? a.value.join(' ') : a.kind === 'pairs' ? '' : a.value;

export function whyWrong(input: {
  exercise: Exercise;
  answer: UserAnswer;
  /** Viene de una lección suya: su explicación habla de esa frase. */
  fromLesson: boolean;
  course: { target: string; source: string };
  gloss: Gloss;
  /** ¿Esa palabra existe en el curso o en su idioma? undefined: todavía no se sabe, y entonces se calla. */
  isWord?: (word: string) => boolean | undefined;
}): Why {
  const { exercise, answer, course, gloss } = input;
  // Leer un texto se explica siempre con su evidencia, como en las lecciones.
  const own =
    input.fromLesson || exercise.type === 'context_choice'
      ? (exercise.explanation?.trim() ?? '')
      : '';
  if (own) return { type: 'lesson', text: own };

  const row = errorInputFromRow({
    target_language: course.target,
    source_language: course.source,
    payload: exercise.payload,
    answer: exercise.answer,
    accepted_answers: exercise.acceptedAnswers,
    response: answer,
  } as Parameters<typeof errorInputFromRow>[0]);
  // Lo que puede estar bien no se explica.
  if (row && classifyError(row).ignored === 'possibly_valid') return { type: 'mark', text: null };
  // Se explica la correcta que ve en pantalla, no otra aceptada más parecida a la suya.
  const found = row ? classifyError({ ...row, accepted: [] }) : null;
  const tags = found && !found.ignored ? found.tags : [];
  // Con varios errores a la vez, de a uno: el primero que tenga una regla segura.
  for (const tag of tags) {
    if (tag.confidence !== 'high') continue;
    const text = ruleFor(`${course.target}<${course.source}`, {
      tag,
      given: words(found!.givenText, course.target),
      expected: words(found!.expectedText, course.target),
      right: found!.expectedText,
    });
    if (text) return { type: 'topic', text, pattern: tag.pattern };
  }
  // Un tono sin regla segura («nǐ hǎo») no se explica de otra forma: «dice «nǐ», no «ní»» tampoco es lo que suena.
  if (tags.some((t) => t.pattern === 'zh.tone')) return { type: 'mark', text: null };
  const only = tags.length === 1 ? tags[0]! : null;
  const text = vocabulary(
    exercise,
    answerText(answer),
    found && only
      ? { tag: only, givenText: found.givenText, expectedText: found.expectedText }
      : null,
    course,
    gloss,
  );
  if (text) return { type: 'vocab', text };

  const slip = spellingSlip(input);
  const fact =
    factFor({
      ...input,
      meaningHere: (word) => {
        const m = gloss.meaningOf(word);
        return m && plain(m) !== plain(word) && meantHere(m, exercise) ? m : null;
      },
    }) ??
    (slip && input.isWord?.(slip.given) === false
      ? spellingFact(slip.expected, course.source)
      : null);
  return fact ? { type: 'fact', text: fact } : { type: 'mark', text: null };
}

// ---------------------------------------------------------------------------------------------
// La marca
// ---------------------------------------------------------------------------------------------

export interface MarkedPart {
  text: string;
  /** Lo que estaba mal (en lo que puso) o lo que iba (en la correcta). */
  marked: boolean;
}

const cjk = (s: string) => /[\u3040-\u30ff\u3400-\u9fff]/.test(s);
const units = (s: string, chars: boolean) =>
  chars ? [...s].filter((c) => c.trim()) : s.split(/\s+/).filter(Boolean);

function group(list: readonly string[], marked: readonly boolean[], chars: boolean): MarkedPart[] {
  const out: MarkedPart[] = [];
  list.forEach((text, i) => {
    const last = out.at(-1);
    const glue = chars || i === 0 ? '' : ' ';
    if (last && last.marked === marked[i]) last.text += glue + text;
    else {
      if (last) last.text += glue;
      out.push({ text, marked: marked[i]! });
    }
  });
  return out;
}

/** Lo que puso y lo correcto, con lo distinto marcado. Mismas palabras en otro orden: el tramo que se movió. */
export function markDiff(
  given: string,
  right: string,
): { given: MarkedPart[]; right: MarkedPart[] } {
  const chars = cjk(right) || cjk(given);
  const [a, b] = [units(given, chars), units(right, chars)];
  const [x, y] = [a.map(plain), b.map(plain)];
  const same = [...x].sort().join(' ') === [...y].sort().join(' ');
  const badA = x.map(() => false);
  const badB = y.map(() => false);
  if (same) {
    const first = x.findIndex((w, i) => w !== y[i]);
    const last = x.findLastIndex((w, i) => w !== y[i]);
    for (let i = first; i >= 0 && i <= last; i++) badA[i] = badB[i] = true;
  } else {
    let i = 0;
    for (const o of align(x, y)) {
      if (o.op === 'del') badB[o.at] = true;
      else {
        if (o.op !== 'eq') badA[i] = true;
        if (o.op === 'sub') badB[o.at] = true;
        i++;
      }
    }
  }
  return { given: group(a, badA, chars), right: group(b, badB, chars) };
}
