/**
 * Detector de patrones de error del Coach (fase 1, sin IA).
 *
 * Toma UN error (lo que se esperaba y lo que respondió la persona) y le pone etiquetas de patrón:
 * «confundes was con were», «con have/has usas otra forma del verbo», «se te cuela el español»…
 * Todo es determinista y barato: comparar palabras, tablas de verbos irregulares y de falsos amigos.
 *
 * Capas:
 * - Este archivo: lo común a cualquier idioma (alinear respuesta y esperado palabra por palabra,
 *   ortografía, palabras de más o de menos, orden, confusiones entre opciones, pares de vocabulario).
 * - Un paquete de reglas por curso (errorPatternsEnEs.ts: inglés para hispanohablantes…) que reconoce
 *   los patrones propios de ese curso antes que los genéricos.
 * - summarizePatterns: agrupa los errores de una persona y ordena los patrones por peso.
 *
 * Si una respuesta no se puede leer como intento (letras sueltas, otra frase entera) o pudo estar
 * bien (orden alternativo válido), se descarta con `ignored`: el Coach nunca afirma un patrón dudoso.
 */
import { canonicalForm, editDistance } from './answers';
import type { ExerciseType, UserAnswer } from './exercises';
import { HAN } from './languages';
import { zhUnits } from './pinyinSyllables';

/** Un error para clasificar (una respuesta incorrecta en primer intento). */
export interface ErrorInput {
  /** Curso: idioma que se aprende y el de la persona. */
  target: string;
  source: string;
  type: ExerciseType;
  /** Lo que vio: la frase con ___ (fill_blank), el texto a traducir, la palabra, la pregunta… */
  stimulus: string | null;
  expected: string;
  accepted: readonly string[];
  /** Opciones (ejercicios de elegir). */
  options?: readonly string[];
  /** Parejas correctas (match_pairs). */
  pairs?: readonly { left: string; right: string }[];
  response: UserAnswer;
}

/** Una etiqueta de patrón sobre un error. */
export interface ErrorTag {
  /** Clave del catálogo («en.was_were», «confusion», «spelling»…). */
  pattern: string;
  /** Lo que puso la persona y lo que correspondía (palabras o fragmento). */
  given: string;
  expected: string;
  /** Las dos cosas que confunde (para el duelo «¿A o B?»); misma forma que given/expected. */
  pair?: readonly [string, string];
  /** high: la regla es inequívoca. medium: probable (p. ej. ortografía). */
  confidence: 'high' | 'medium';
}

export type IgnoreReason =
  /** No es un intento de respuesta (letras sueltas, sólo lo que faltaba de la palabra). */
  | 'not_an_answer'
  /** Otra frase, sin relación suficiente con lo esperado: no se puede decir qué falló. */
  | 'off_target'
  /** Lo que respondió puede ser correcto (orden alternativo válido): no es error de la persona. */
  | 'possibly_valid';

/** Lo que vio la persona en el ejercicio donde se equivocó (para «Corrige tu error» con contexto). */
export interface ErrorContext {
  exerciseType: string;
  /** La pregunta, la frase en español a traducir o la frase con ___. */
  stimulus: string | null;
  /** Todas las respuestas válidas (la canónica primero). */
  accepted: string[];
}

export interface Classification {
  tags: ErrorTag[];
  ignored?: IgnoreReason;
  /** La respuesta completa tal como quedó comparada (para «Corrige tu error»). */
  givenText: string;
  expectedText: string;
  context?: ErrorContext;
}

// ---------------------------------------------------------------------------------------------
// Alineación palabra por palabra
// ---------------------------------------------------------------------------------------------

export type AlignOp =
  | { op: 'eq'; given: string; expected: string; at: number }
  | { op: 'sub'; given: string; expected: string; at: number }
  /** Faltó una palabra que se esperaba. */
  | { op: 'del'; expected: string; at: number }
  /** Sobró una palabra. */
  | { op: 'ins'; given: string; at: number };

/**
 * Palabras de una respuesta para comparar: normalizadas como el corrector (minúsculas, sin
 * puntuación, contracciones expandidas). Las contracciones sin apóstrofo («didnt», «im») también se
 * expanden: el apóstrofo es otro tema y no debe ocultar el patrón de fondo.
 */
export function words(raw: string, target?: string): string[] {
  const text = canonicalForm(raw);
  if (!text) return [];
  // Chino: un carácter por unidad y el pinyin en sílabas («shǒujī» = «shǒu jī» = «shou3ji1»). Sin
  // esto «我是很高» sería UNA palabra (el corrector quita los espacios junto a los caracteres).
  if (target === 'zh') return text.split(' ').flatMap(zhUnits);
  const ws = text.split(' ').flatMap((w) => (NO_APOSTROPHE[w] ?? w).split(' '));
  // Italiano y francés: el artículo o pronombre elidido es otra palabra («l'amico» → «l'» «amico»),
  // así «il amico» frente a «l'amico» se ve como un artículo cambiado y no como dos palabras raras.
  if (target === 'it' || target === 'fr') {
    return ws.flatMap((w) => {
      const m = /^(\p{L}{1,5}')(\p{L}.*)$/u.exec(w);
      return m ? [m[1]!, m[2]!] : [w];
    });
  }
  return ws;
}

const NO_APOSTROPHE: Record<string, string> = {
  im: 'i am',
  ive: 'i have',
  dont: 'do not',
  doesnt: 'does not',
  didnt: 'did not',
  isnt: 'is not',
  arent: 'are not',
  wasnt: 'was not',
  werent: 'were not',
  cant: 'can not',
  couldnt: 'could not',
  wont: 'will not',
  wouldnt: 'would not',
  havent: 'have not',
  hasnt: 'has not',
  shouldnt: 'should not',
  youre: 'you are',
  theyre: 'they are',
  thats: 'that is',
  whats: 'what is',
  lets: 'let us',
};

/** ¿Dos palabras son la misma con un error de tipeo? (tolerancia según el largo) */
export function looksLikeTypo(given: string, expected: string): boolean {
  if (given === expected) return false;
  // En chino un carácter distinto es otra palabra («我» / «你»), nunca un tipeo.
  if (HAN.test(given) || HAN.test(expected)) return false;
  const limit = expected.length <= 4 ? 1 : expected.length <= 8 ? 2 : 3;
  return editDistance(given, expected) <= limit;
}

/**
 * Alineación de mínima edición entre palabras (Levenshtein por palabras). Una sustitución entre
 * palabras parecidas cuesta menos que una entre palabras distintas, así «messege» queda frente a
 * «message» y no frente a la palabra de al lado.
 */
export function align(given: readonly string[], expected: readonly string[]): AlignOp[] {
  const n = given.length;
  const m = expected.length;
  const subCost = (a: string, b: string) => (a === b ? 0 : looksLikeTypo(a, b) ? 0.6 : 1);
  const d: number[][] = Array.from({ length: n + 1 }, (_, i) =>
    Array.from({ length: m + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)),
  );
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      d[i]![j] = Math.min(
        d[i - 1]![j]! + 1,
        d[i]![j - 1]! + 1,
        d[i - 1]![j - 1]! + subCost(given[i - 1]!, expected[j - 1]!),
      );
    }
  }
  const ops: AlignOp[] = [];
  let i = n;
  let j = m;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0) {
      const g = given[i - 1]!;
      const e = expected[j - 1]!;
      if (d[i]![j] === d[i - 1]![j - 1]! + subCost(g, e)) {
        ops.push({ op: g === e ? 'eq' : 'sub', given: g, expected: e, at: j - 1 });
        i--;
        j--;
        continue;
      }
    }
    if (j > 0 && (i === 0 || d[i]![j] === d[i]![j - 1]! + 1)) {
      ops.push({ op: 'del', expected: expected[j - 1]!, at: j - 1 });
      j--;
    } else {
      ops.push({ op: 'ins', given: given[i - 1]!, at: j });
      i--;
    }
  }
  return ops.reverse();
}

/** Distancia en palabras (cantidad de operaciones que no son iguales). */
const opCost = (ops: readonly AlignOp[]) => ops.filter((o) => o.op !== 'eq').length;

/** De la respuesta canónica y las aceptadas, la más cercana a lo que respondió. */
export function closestExpected(
  given: string,
  candidates: readonly string[],
  target?: string,
): string {
  const g = words(given, target);
  let best = candidates[0] ?? '';
  let bestCost = Infinity;
  for (const c of candidates) {
    const cost = opCost(align(g, words(c, target)));
    if (cost < bestCost) {
      best = c;
      bestCost = cost;
    }
  }
  return best;
}

// ---------------------------------------------------------------------------------------------
// Reglas por curso
// ---------------------------------------------------------------------------------------------

/** Lo que recibe un paquete de reglas: el error ya llevado a frases comparables. */
export interface RuleContext {
  input: ErrorInput;
  /** Frase que respondió y la esperada más cercana (fill_blank: la frase con la opción puesta). */
  givenText: string;
  expectedText: string;
  given: string[];
  expected: string[];
  ops: AlignOp[];
  /** Palabras del esperado que son nombres propios (no se cuentan errores de ortografía en ellas). */
  properNouns: ReadonlySet<string>;
}

export interface RulePack {
  /** Patrones propios del curso. Devuelve las etiquetas y qué operaciones ya explicó. */
  classify(ctx: RuleContext): { tags: ErrorTag[]; used: ReadonlySet<AlignOp> };
  /**
   * La respuesta entera reconocida antes de descartarla como «otra frase»: p. ej. una expresión del
   * curso escrita en lugar de otra («prego» por «a presto»). null: sigue el camino normal.
   */
  wholeAnswer?(ctx: RuleContext): ErrorTag[] | null;
  /** Un motivo propio del curso para descartar la respuesta (p. ej. no recordaba la expresión). */
  ignore?(ctx: RuleContext): IgnoreReason | null;
  /**
   * Afina una etiqueta genérica con lo que sabe el curso: la pareja «sei / sono» intercambiada es la
   * persona del verbo, no una confusión cualquiera.
   */
  retag?(tag: ErrorTag, input: ErrorInput): ErrorTag;
  /** ¿Esta respuesta puede ser correcta? (p. ej. una expresión de tiempo al principio o al final) */
  possiblyValid?(ctx: RuleContext): boolean;
}

const RULE_PACKS: Record<string, RulePack> = {};

/** Registra el paquete de reglas de un curso («en<es»). */
export function registerRulePack(target: string, source: string, pack: RulePack): void {
  RULE_PACKS[`${target}<${source}`] = pack;
}

/** ¿El curso («en<es») tiene reglas propias? */
export const hasRulePack = (course: string): boolean => course in RULE_PACKS;

// ---------------------------------------------------------------------------------------------
// Clasificar un error
// ---------------------------------------------------------------------------------------------

const BLANK = /_{2,}/;
const MAX_TAGS = 3;

/** Frases comparables según el tipo de ejercicio. */
function sentences(input: ErrorInput): { given: string; expected: string } | null {
  const r = input.response;
  if (r.kind === 'pairs') return null;
  const answer = r.kind === 'tokens' ? r.value.join(' ') : r.value;
  // Completar la frase: se compara la frase entera con cada opción puesta (así hay contexto: «She
  // has went» frente a «She has gone»).
  if (input.type === 'fill_blank' && input.stimulus && BLANK.test(input.stimulus)) {
    return {
      given: input.stimulus.replace(BLANK, answer),
      expected: input.stimulus.replace(BLANK, input.expected),
    };
  }
  if (r.kind === 'option') return { given: answer, expected: input.expected };
  return {
    given: answer,
    expected: closestExpected(answer, [input.expected, ...input.accepted], input.target),
  };
}

/** Nombres propios del esperado: palabras con mayúscula que no van al principio. */
function properNounsOf(expectedText: string): Set<string> {
  const raw = expectedText
    .replace(/[.,!?¿¡;:«»"]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  return new Set(
    raw
      .slice(1)
      .filter((w) => /^\p{Lu}/u.test(w) && w !== 'I')
      .map((w) => w.toLowerCase()),
  );
}

/** Relacionar parejas: dos que se intercambiaron = confusión entre ellas; si no, significado. */
/** Las etiquetas genéricas pasadas por el curso (retag). */
function retagged(tags: ErrorTag[], input: ErrorInput): ErrorTag[] {
  const pack = RULE_PACKS[`${input.target}<${input.source}`];
  return pack?.retag ? tags.map((t) => pack.retag!(t, input)) : tags;
}

function classifyPairs(input: ErrorInput): Classification {
  const correct = new Map((input.pairs ?? []).map((p) => [p.left, p.right]));
  const chosen = input.response.kind === 'pairs' ? input.response.value : [];
  const wrong = chosen.filter((p) => correct.has(p.left) && correct.get(p.left) !== p.right);
  const tags: ErrorTag[] = [];
  const done = new Set<string>();
  for (const p of wrong) {
    if (done.has(p.left)) continue;
    // ¿La otra palabra se quedó con el significado de esta? Se intercambiaron.
    const other = wrong.find((q) => q.left !== p.left && correct.get(q.left) === p.right);
    if (other && correct.get(p.left) === other.right) {
      tags.push({
        pattern: 'confusion',
        given: p.left,
        expected: other.left,
        pair: [p.left, other.left],
        confidence: 'high',
      });
      done.add(other.left);
    } else {
      tags.push({
        pattern: 'vocab_meaning',
        given: p.right,
        expected: correct.get(p.left)!,
        pair: [p.left, p.right],
        confidence: 'high',
      });
    }
    done.add(p.left);
  }
  return { tags: retagged(tags, input).slice(0, MAX_TAGS), givenText: '', expectedText: '' };
}

/** Elegir el significado de una palabra («please» → «perdón»): significado, no forma. */
function classifyMeaning(input: ErrorInput, chosen: string): Classification {
  const word = input.stimulus ?? '';
  return {
    tags: retagged(
      [
        {
          pattern: 'vocab_meaning',
          given: chosen,
          expected: input.expected,
          pair: [word, chosen],
          confidence: 'high',
        },
      ],
      input,
    ),
    givenText: chosen,
    expectedText: input.expected,
  };
}

/** El contexto de un error (lo que vio y lo que valía). */
export const contextOf = (input: ErrorInput): ErrorContext => ({
  exerciseType: input.type,
  stimulus: input.stimulus,
  accepted: [input.expected, ...input.accepted].filter(Boolean),
});

export function classifyError(input: ErrorInput): Classification {
  if (input.type === 'match_pairs') return classifyPairs(input);
  if (input.type === 'translation_choice' && input.response.kind === 'option') {
    return classifyMeaning(input, input.response.value);
  }

  const texts = sentences(input);
  if (!texts) return { tags: [], ignored: 'not_an_answer', givenText: '', expectedText: '' };
  const given = words(texts.given, input.target);
  const expected = words(texts.expected, input.target);
  const base = {
    givenText: texts.given,
    expectedText: texts.expected,
    context: contextOf(input),
  };

  // Completar la palabra: escribir sólo las letras que faltaban («oo» para «g__dbye») no es un
  // error de inglés sino de cómo se entendió el ejercicio.
  if (input.type === 'complete_word') {
    const g = given.join('');
    const e = expected.join('');
    if (g.length > 0 && g.length < e.length / 2 && e.includes(g)) {
      return { tags: [], ignored: 'not_an_answer', ...base };
    }
  }
  if (given.length === 0) return { tags: [], ignored: 'not_an_answer', ...base };

  const ops = align(given, expected);
  const ctx: RuleContext = {
    input,
    givenText: texts.given,
    expectedText: texts.expected,
    given,
    expected,
    ops,
    properNouns: properNounsOf(texts.expected),
  };
  const pack = RULE_PACKS[`${input.target}<${input.source}`];

  // Mismas palabras en otro orden que el curso considera válido: no es error de la persona.
  if (pack?.possiblyValid?.(ctx)) return { tags: [], ignored: 'possibly_valid', ...base };

  // Una respuesta que el curso reconoce entera (otra expresión del curso): antes de descartarla.
  const whole = pack?.wholeAnswer?.(ctx);
  if (whole && whole.length > 0) return { tags: whole.slice(0, MAX_TAGS), ...base };
  const ignored = pack?.ignore?.(ctx);
  if (ignored) return { tags: [], ignored, ...base };

  // Escrito y casi nada en común con lo esperado (contando las palabras mal escritas como
  // propias): otra frase. No se adivina qué falló, y ninguna regla se aplica por casualidad. Las
  // opciones no pasan por acá: las armamos nosotros y siempre son comparables.
  if (input.response.kind !== 'option') {
    const near = ops.filter(
      (o) => o.op === 'eq' || (o.op === 'sub' && looksLikeTypo(o.given, o.expected)),
    ).length;
    if (near < Math.ceil(expected.length * 0.4)) {
      return { tags: [], ignored: 'off_target', ...base };
    }
    // Falta la mitad de la frase o más («il trem» por «Ho preso il treno»): no la terminó, y lo
    // que falta no es un patrón («te olvidas de ho» sería engañoso).
    const missing = ops.filter((o) => o.op === 'del').length;
    if (expected.length >= 3 && missing * 2 >= expected.length) {
      return { tags: [], ignored: 'off_target', ...base };
    }
    // Cortada a mitad de palabra («come te ch» por «Come ti chiami?»): no la terminó.
    const last = ops.filter((o) => o.op !== 'ins').at(-1);
    if (
      last?.op === 'sub' &&
      last.at === expected.length - 1 &&
      last.given.length * 2 <= last.expected.length &&
      last.expected.startsWith(last.given)
    ) {
      return { tags: [], ignored: 'not_an_answer', ...base };
    }
  }

  // Escuchar y elegir una frase por otra («tu sei» por «lui è»): es UNA confusión de lo que oyó,
  // no un «suenan parecido» por cada palabra.
  if (input.type === 'listen_choice' && input.response.kind === 'option' && expected.length > 1) {
    return {
      tags: [
        {
          pattern: 'sound_alike',
          given: texts.given,
          expected: texts.expected,
          pair: [texts.given, texts.expected],
          confidence: 'high',
        },
      ],
      ...base,
    };
  }

  const fromPack = pack?.classify(ctx) ?? { tags: [], used: new Set<AlignOp>() };
  const tags = [...fromPack.tags];
  tags.push(...retagged(genericTags(ctx, fromPack.used), input));
  return { tags: dedupe(tags).slice(0, MAX_TAGS), ...base };
}

/** Lo que ninguna regla del curso explicó: ortografía, confusión, palabras de más o de menos. */
function genericTags(ctx: RuleContext, used: ReadonlySet<AlignOp>): ErrorTag[] {
  const tags: ErrorTag[] = [];
  const pending = ctx.ops.filter((o) => o.op !== 'eq' && !used.has(o));
  const choice = ctx.input.response.kind === 'option';

  // Mismas palabras, otro orden (armar la frase): orden. Sólo si el curso no lo explicó ya.
  if (
    pending.length > 0 &&
    ctx.input.response.kind === 'tokens' &&
    ctx.given.length === ctx.expected.length &&
    [...ctx.given].sort().join(' ') === [...ctx.expected].sort().join(' ')
  ) {
    return [
      {
        pattern: 'word_order',
        given: ctx.given.join(' '),
        expected: ctx.expected.join(' '),
        confidence: 'high',
      },
    ];
  }

  for (const o of pending) {
    if (o.op === 'sub') {
      if (ctx.properNouns.has(o.expected)) continue;
      const typo = !choice && looksLikeTypo(o.given, o.expected);
      tags.push({
        pattern: typo
          ? 'spelling'
          : ctx.input.type === 'listen_choice'
            ? 'sound_alike'
            : 'confusion',
        given: o.given,
        expected: o.expected,
        pair: [o.given, o.expected],
        confidence: typo ? 'medium' : choice ? 'high' : 'medium',
      });
    } else if (o.op === 'del' && !choice) {
      tags.push({ pattern: 'missing_word', given: '', expected: o.expected, confidence: 'medium' });
    }
    // Palabras de más: casi siempre son saludos o relleno («hi I'm Ana, nice to meet you»). No se
    // cuentan como patrón.
  }
  return tags;
}

function dedupe(tags: ErrorTag[]): ErrorTag[] {
  const seen = new Set<string>();
  return tags.filter((t) => {
    const key = `${t.pattern}|${t.given}|${t.expected}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// ---------------------------------------------------------------------------------------------
// Resumen por persona
// ---------------------------------------------------------------------------------------------

/** Peso de cada patrón al ordenar: la gramática que se repite importa más que un tipeo. */
export const PATTERN_WEIGHT: Record<string, number> = {
  spelling: 0.4,
  missing_word: 0.5,
  word_order: 0.8,
  vocab_meaning: 0.9,
  confusion: 1,
  sound_alike: 0.9,
};
const weightOf = (pattern: string) => PATTERN_WEIGHT[pattern] ?? 1.2;

export interface PatternSummary {
  /** Clave de agrupación: el patrón y, en confusiones, el par (ordenado). */
  key: string;
  pattern: string;
  /** Cuántos errores muestran el patrón. */
  count: number;
  score: number;
  /** Los ejemplos reales (lo que puso y lo que iba), del más reciente al más viejo. */
  examples: {
    given: string;
    expected: string;
    givenText: string;
    expectedText: string;
    context?: ErrorContext;
  }[];
  pair?: readonly [string, string];
}

/** Patrones de los que el resumen agrupa por par (cada par es un patrón distinto). */
const BY_PAIR = new Set(['confusion', 'sound_alike', 'vocab_meaning', 'spelling', 'missing_word']);

/** La clave del tema de una etiqueta: la misma con la que agrupa summarizePatterns. */
export function topicKeyOf(t: Pick<ErrorTag, 'pattern' | 'expected' | 'pair'>): string {
  if (!BY_PAIR.has(t.pattern)) return t.pattern;
  const pair = t.pair ? [...t.pair].sort().join('↔') : t.expected;
  return `${t.pattern}:${pair}`;
}

/**
 * Agrupa los errores de una persona (del más reciente al más viejo) y ordena los patrones: primero
 * los que más se repiten, pesados por tipo (gramática > vocabulario > ortografía).
 */
export function summarizePatterns(errors: readonly Classification[]): PatternSummary[] {
  const groups = new Map<string, PatternSummary>();
  for (const c of errors) {
    if (c.ignored) continue;
    for (const t of c.tags) {
      const key = topicKeyOf(t);
      const g =
        groups.get(key) ??
        ({
          key,
          pattern: t.pattern,
          count: 0,
          score: 0,
          examples: [],
          pair: t.pair,
        } as PatternSummary);
      g.count += 1;
      g.score += weightOf(t.pattern) * (t.confidence === 'high' ? 1 : 0.7);
      if (g.examples.length < 3) {
        g.examples.push({
          given: t.given,
          expected: t.expected,
          givenText: c.givenText,
          expectedText: c.expectedText,
          ...(c.context ? { context: c.context } : {}),
        });
      }
      groups.set(key, g);
    }
  }
  return [...groups.values()].sort((a, b) => b.score - a.score || b.count - a.count);
}
