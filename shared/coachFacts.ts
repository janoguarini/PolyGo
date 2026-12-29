/**
 * Lo que se puede afirmar de un error sin regla ni vocabulario, mirando sólo la correcta que ve en pantalla:
 * qué dice el audio, qué palabra va después, qué le faltó o cómo se escribe. Son hechos de ESA frase, no
 * gramática, y nunca dicen que una palabra sobra («eu sou de» está bien). Si hay dudas, null.
 */
import { editDistance } from './answers';
import type { Exercise, UserAnswer } from './exercises';
import { RULE_MAX } from './coachRules';

interface FactText {
  says: (e: string, g: string) => string;
  after: (before: string, next: string) => string;
  first: (start: string) => string;
  missing: (words: string, meaning: string | null) => string;
  spelled: (e: string) => string;
}

const TEXT: Record<string, FactText> = {
  es: {
    says: (e, g) => `Dice «${e}», no «${g}».`,
    after: (b, n) => `En esta frase, después de «${b}» va «${n}».`,
    first: (s) => `En esta frase va primero «${s}».`,
    missing: (w, m) => (m ? `Te faltó «${w}»: es «${m}».` : `Te faltó «${w}».`),
    spelled: (e) => `Se escribe «${e}».`,
  },
  en: {
    says: (e, g) => `It says “${e}”, not “${g}”.`,
    after: (b, n) => `In this sentence, “${n}” comes after “${b}”.`,
    first: (s) => `This sentence starts with “${s}”.`,
    missing: (w, m) => (m ? `You missed “${w}”: it means “${m}”.` : `You missed “${w}”.`),
    spelled: (e) => `It’s spelled “${e}”.`,
  },
  pt: {
    says: (e, g) => `Diz “${e}”, não “${g}”.`,
    after: (b, n) => `Nesta frase, depois de “${b}” vem “${n}”.`,
    first: (s) => `Esta frase começa com “${s}”.`,
    missing: (w, m) => (m ? `Faltou “${w}”: é “${m}”.` : `Faltou “${w}”.`),
    spelled: (e) => `Escreve-se “${e}”.`,
  },
  it: {
    says: (e, g) => `Dice «${e}», non «${g}».`,
    after: (b, n) => `In questa frase, dopo «${b}» viene «${n}».`,
    first: (s) => `Questa frase inizia con «${s}».`,
    missing: (w, m) => (m ? `Mancava «${w}»: è «${m}».` : `Mancava «${w}».`),
    spelled: (e) => `Si scrive «${e}».`,
  },
  fr: {
    says: (e, g) => `On entend « ${e} », pas « ${g} ».`,
    after: (b, n) => `Dans cette phrase, après « ${b} » vient « ${n} ».`,
    first: (s) => `Cette phrase commence par « ${s} ».`,
    missing: (w, m) => (m ? `Il manquait « ${w} » : c’est « ${m} ».` : `Il manquait « ${w} ».`),
    spelled: (e) => `Ça s’écrit « ${e} ».`,
  },
};

/** Palabras que solas no tienen un significado que ayude: «on», «has», «at»… */
const FUNCTION_WORDS = new Set(
  // inglés
  (
    'a an the am is are was were be been do does did have has had will would can could should on in at of to for with from by about into and or but if that this these those it its not no as than so ' +
    // español, portugués, italiano, francés
    'el la los las un una lo le les se me te nos de del al en con por para sin y o que es son está están ha han hay su mi tu más ' +
    'os as um uma do da dos das em no na nos nas com e ou é são foi há seu meu não ' +
    'il i gli uno di da nel nella con su per tra ed che è sono ho hai non ci si ' +
    'du des au aux dans avec sur pour sans et ou qui ne pas est sont ai as une ce ' +
    // alemán
    'der die das den dem ein eine einen ist sind war hat habe mit von zu im am und oder nicht auf für'
  ).split(' '),
);
export const isFunctionWord = (word: string) => FUNCTION_WORDS.has(word.toLowerCase());

const CJK = /[\u3040-\u30ff\u3400-\u9fff]/;
const EDGES = /^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu;
const same = (w: string) => w.toLowerCase().replace(/[’'‘]/g, '');
const wordsOf = (text: string) =>
  text
    .split(/\s+/)
    .map((w) => w.replace(EDGES, ''))
    .filter(Boolean);

/** La correcta partida en las fichas con que la armó (chino y japonés no separan palabras). */
function byTiles(right: string, tiles: readonly string[]): string[] | null {
  const out: string[] = [];
  const left = tiles.map((t) => t.replace(EDGES, '')).filter(Boolean);
  let rest = right.replace(/[^\p{L}\p{N}]/gu, '');
  while (rest) {
    // La más larga primero. Si dos fichas empiezan igual y no alcanza, mejor callar.
    const next = left.filter((t) => rest.startsWith(t)).sort((a, b) => b.length - a.length)[0];
    if (!next) return null;
    left.splice(left.indexOf(next), 1);
    out.push(next);
    rest = rest.slice(next.length);
  }
  return left.length === 0 ? out : null;
}

const joinCjk = (list: readonly string[], cjk: boolean) => list.join(cjk ? '' : ' ');
const bag = (list: readonly string[]) => list.map(same).sort().join(' ');

/** Mismas palabras en otro orden: qué va en el primer lugar donde se separan. */
function order(
  given: readonly string[],
  right: readonly string[],
  accepted: readonly (readonly string[])[],
  cjk: boolean,
  t: FactText,
): string | null {
  if (given.length !== right.length || right.length < 3 || bag(given) !== bag(right)) return null;
  const i = right.findIndex((w, k) => same(w) !== same(given[k]!));
  if (i < 0) return null;
  // Otra respuesta aceptada con las mismas palabras no puede desmentirlo.
  const others = accepted.filter((a) => bag(a) === bag(right));
  if (i === 0) {
    const start = right.slice(0, 2);
    return others.every((a) => start.every((w, k) => same(a[k]!) === same(w)))
      ? t.first(joinCjk(start, cjk))
      : null;
  }
  const [before, next] = [right[i - 1]!, right[i]!];
  const once = (list: readonly string[]) =>
    list.filter((w) => same(w) === same(before)).length === 1;
  const follows = (a: readonly string[]) =>
    same(a[a.findIndex((w) => same(w) === same(before)) + 1] ?? '') === same(next);
  return once(right) && others.every(follows) ? t.after(before, next) : null;
}

/** Lo que falta si todo lo demás está, en su orden: los tramos seguidos. */
function gaps(given: readonly string[], right: readonly string[]): string[][] | null {
  const out: string[][] = [];
  let g = 0;
  let open = false;
  for (const w of right) {
    if (g < given.length && same(given[g]!) === same(w)) {
      g++;
      open = false;
    } else {
      if (open) out.at(-1)!.push(w);
      else out.push([w]);
      open = true;
    }
  }
  return g === given.length && given.length > 0 && out.length > 0 ? out : null;
}

/** Dos letras cambiadas de lugar, o una de más, de menos o distinta. */
function oneSlip(a: string, b: string): boolean {
  if (editDistance(a, b) === 1) return true;
  if (a.length !== b.length) return false;
  const i = [...a].findIndex((c, k) => c !== b[k]);
  return i >= 0 && a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2);
}
const EN_ENDINGS = ['s', 'es', 'd', 'ed', 'ing', 'r', 'er', 'ly', 'n', 'y'];
/** «walk» y «walks», «hablo» y «habla»: es otra forma de la palabra, no una falta de ortografía. */
function otherForm(g: string, e: string, target: string): boolean {
  if (target === 'en') return EN_ENDINGS.some((x) => g + x === e || e + x === g);
  return g.slice(0, -2) === e.slice(0, -2) || g.slice(0, -1) === e || e.slice(0, -1) === g;
}

interface FactInput {
  exercise: Exercise;
  answer: UserAnswer;
  course: { target: string; source: string };
}

/**
 * Una sola falta de ortografía: lo que escribió y lo que iba. Falta saber si lo que escribió es una palabra de
 * verdad: eso lo contesta el curso (spellingFact).
 */
export function spellingSlip({ exercise, answer, course }: FactInput): {
  given: string;
  expected: string;
} | null {
  const type = exercise.payload.type;
  if (answer.kind !== 'text' || (type !== 'translate_write' && type !== 'complete_word'))
    return null;
  if (CJK.test(exercise.answer) || course.target === 'zh') return null;
  const [given, right] = [wordsOf(answer.value), wordsOf(exercise.answer)];
  if (given.length !== right.length) return null;
  const wrong = right.flatMap((w, i) => (same(w) !== same(given[i]!) ? [i] : []));
  if (wrong.length !== 1) return null;
  const [g, e] = [given[wrong[0]!]!, right[wrong[0]!]!];
  const [a, b] = [g.toLowerCase(), e.toLowerCase()];
  return /^\p{L}{4,}$/u.test(b) &&
    /^\p{L}+$/u.test(a) &&
    oneSlip(a, b) &&
    !otherForm(a, b, course.target)
    ? { given: a, expected: e }
    : null;
}

/** Entera como se ve: «Se escribe «goodbye»». */
export const spellingFact = (expected: string, source: string) =>
  TEXT[source]?.spelled(expected) ?? null;

export function factFor(
  input: FactInput & { meaningHere: (word: string) => string | null },
): string | null {
  const { exercise, answer, course } = input;
  const t = TEXT[course.source];
  const p = exercise.payload;
  const right = exercise.answer;
  if (!t || answer.kind === 'pairs') return null;
  const text = answer.kind === 'tokens' ? answer.value.join(' ') : answer.value;
  const cjk = CJK.test(right);
  const fit = (s: string | null) => (s && [...s].length <= RULE_MAX ? s : null);

  const listening = p.type === 'listen_choice';
  if (listening && same(p.audioText.replace(EDGES, '')) !== same(right.replace(EDGES, '')))
    return null;
  if (!listening && p.type !== 'translate_write' && p.type !== 'order_words') return null;

  if (cjk) {
    if (listening) {
      const short = [right, text].every((s) => [...s].length <= 8);
      return short && right !== text
        ? t.says(right.replace(EDGES, ''), text.replace(EDGES, ''))
        : null;
    }
    if (answer.kind !== 'tokens') return null;
    const list = byTiles(right, answer.value);
    const others = exercise.acceptedAnswers.map((a) => byTiles(a, answer.value));
    return list
      ? fit(
          order(
            answer.value,
            list,
            others.filter((a) => a !== null),
            true,
            t,
          ),
        )
      : null;
  }

  const [given, expected] = [wordsOf(text), wordsOf(right)];
  if (given.length === 0) return null;
  if (listening && given.length === expected.length) {
    const wrong = expected.flatMap((w, i) => (same(w) !== same(given[i]!) ? [i] : []));
    if (wrong.length === 1) return fit(t.says(expected[wrong[0]!]!, given[wrong[0]!]!));
  }
  const accepted = exercise.acceptedAnswers.map(wordsOf);
  const moved = order(given, expected, accepted, false, t);
  if (moved) return fit(moved);

  const missing = gaps(given, expected);
  // Una palabra que otra respuesta aceptada no lleva no se puede decir que faltaba.
  const needed = missing
    ?.flat()
    .every((w) => accepted.every((a) => a.some((x) => same(x) === same(w))));
  if (missing?.length !== 1 || !needed) return null;
  const [run] = missing;
  const only = run!.length === 1 && !isFunctionWord(run![0]!) ? input.meaningHere(run![0]!) : null;
  return fit(t.missing(run!.join(' '), only)) ?? fit(t.missing(run!.join(' '), null));
}
