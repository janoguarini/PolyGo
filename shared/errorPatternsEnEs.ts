/**
 * Patrones de error del inglés para hispanohablantes (curso en<es). Se registra solo al importarse.
 *
 * Cada regla mira la alineación palabra por palabra (errorPatterns.ts) y reconoce un error típico:
 * - en.perfect_participle: con have/has/had va el participio («has gone», no «has went»).
 * - en.perfect_time: present perfect con un tiempo terminado («have visited… ago»).
 * - en.past_tense / en.verb_form: otra forma del mismo verbo («I write» por «I wrote»).
 * - en.was_were / en.be_agreement: concordancia de «to be».
 * - en.third_person_s: la -s de he/she/it («she play» por «she plays»).
 * - en.false_friend: falsos amigos («large» por «long», de «largo»).
 * - en.spanish_leak: palabras en español dentro del inglés («mi name»).
 * - en.twice: calco de «dos veces» («two times» por «twice»).
 * - en.article / en.a_an: artículos de más, de menos, «a» por «an».
 * - en.too: el «too» de «you too / nice to meet you too».
 */
import { IRREGULAR_PARTICIPLES, IRREGULAR_PASTS, sameVerb } from './englishForms';
import { registerRulePack, type AlignOp, type ErrorTag, type RuleContext } from './errorPatterns';

export { sameVerb };

// ---------------------------------------------------------------------------------------------
// Verbos
// ---------------------------------------------------------------------------------------------

const isParticiple = (w: string) =>
  IRREGULAR_PARTICIPLES.has(w) || (w.length > 4 && w.endsWith('ed'));
const isPast = (w: string) => IRREGULAR_PASTS.has(w) || (w.length > 4 && w.endsWith('ed'));
const AUXILIARIES = new Set(['have', 'has', 'had']);

/** ¿Hay have/has/had hasta 3 palabras antes? («have you ever spoken», «has already gone») */
const perfectAt = (expected: readonly string[], at: number) =>
  expected.slice(Math.max(0, at - 3), at).some((w) => AUXILIARIES.has(w));

const hasPerfect = (expected: readonly string[]) =>
  expected.some((w, i) => isParticiple(w) && perfectAt(expected, i));

// ---------------------------------------------------------------------------------------------
// Tablas
// ---------------------------------------------------------------------------------------------

/** Falso amigo usado → palabra correcta, con la palabra española que lo provoca. */
const FALSE_FRIENDS: Record<string, { right: string[]; spanish: string }> = {
  large: { right: ['long'], spanish: 'largo' },
  actually: { right: ['currently', 'now', 'nowadays'], spanish: 'actualmente' },
  embarrassed: { right: ['pregnant'], spanish: 'embarazada' },
  assist: { right: ['attend', 'go'], spanish: 'asistir' },
  realize: { right: ['carry', 'do', 'make'], spanish: 'realizar' },
  sensible: { right: ['sensitive'], spanish: 'sensible' },
  library: { right: ['bookstore', 'bookshop'], spanish: 'librería' },
  carpet: { right: ['folder'], spanish: 'carpeta' },
  exit: { right: ['success'], spanish: 'éxito' },
  career: { right: ['degree', 'race'], spanish: 'carrera' },
  lecture: { right: ['reading'], spanish: 'lectura' },
  constipated: { right: ['cold'], spanish: 'constipado' },
  introduce: { right: ['insert', 'put'], spanish: 'introducir' },
  discussion: { right: ['argument', 'fight'], spanish: 'discusión' },
  fabric: { right: ['factory'], spanish: 'fábrica' },
  parents: { right: ['relatives'], spanish: 'parientes' },
  eventually: { right: ['possibly', 'maybe'], spanish: 'eventualmente' },
  compromise: { right: ['commitment'], spanish: 'compromiso' },
  notice: { right: ['news'], spanish: 'noticia' },
  attend: { right: ['help', 'serve'], spanish: 'atender' },
  sympathetic: { right: ['friendly', 'nice'], spanish: 'simpático' },
  receipt: { right: ['recipe'], spanish: 'receta' },
  remember: { right: ['remind'], spanish: 'recordar' },
  costume: { right: ['custom', 'habit'], spanish: 'costumbre' },
  pretend: { right: ['intend', 'plan'], spanish: 'pretender' },
};

/** Palabras que sólo existen en español (nunca en una respuesta en inglés). */
const SPANISH_ONLY = new Set([
  'mi',
  'mis',
  'tu',
  'tus',
  'su',
  'sus',
  'y',
  'el',
  'la',
  'los',
  'las',
  'de',
  'del',
  'que',
  'es',
  'con',
  'por',
  'para',
  'una',
  'yo',
  'muy',
  'pero',
  'como',
  'esta',
  'este',
  'eso',
  'esto',
  'nosotros',
  'ella',
  'ellos',
  'hola',
  'gracias',
  'bien',
  'vos',
  'usted',
  'soy',
  'eres',
  'estoy',
  'mas',
  'más',
  'también',
  'tambien',
  'porque',
  'cuando',
  'donde',
  'dónde',
  'qué',
  'sí',
]);

/** Tiempos terminados: no van con present perfect. */
const FINISHED_TIME = new Set([
  'ago',
  'yesterday',
  'last year',
  'last week',
  'last month',
  'last night',
  'in 2010',
  'when',
]);

/** Expresiones de tiempo que pueden ir al principio o al final de la frase. */
const TIME_EXPRESSIONS = [
  'last year',
  'last week',
  'last month',
  'last night',
  'yesterday',
  'today',
  'tomorrow',
  'now',
  'every day',
  'every morning',
  'in the morning',
  'in the evening',
  'at night',
  'on monday',
  'on sunday',
  'this morning',
  'this week',
  'tonight',
  'later',
  'sometimes',
  'usually',
].map((e) => e.split(' '));

const ARTICLES = new Set(['a', 'an', 'the']);
const SUBJECT_3RD = new Set(['he', 'she', 'it']);

// ---------------------------------------------------------------------------------------------
// Reglas
// ---------------------------------------------------------------------------------------------

/** Las palabras que toca una operación de la alineación. */
const opWords = (o: AlignOp): string[] =>
  o.op === 'sub'
    ? [o.given, o.expected]
    : o.op === 'del'
      ? [o.expected]
      : o.op === 'ins'
        ? [o.given]
        : [];

/** Quita una expresión de tiempo de una lista de palabras (y dice dónde estaba). */
function withoutTime(
  ws: readonly string[],
): { rest: string[]; at: 'start' | 'end' | 'middle' } | null {
  for (const expr of TIME_EXPRESSIONS) {
    for (let i = 0; i + expr.length <= ws.length; i++) {
      if (expr.every((w, k) => ws[i + k] === w)) {
        const rest = [...ws.slice(0, i), ...ws.slice(i + expr.length)];
        const at = i === 0 ? 'start' : i + expr.length === ws.length ? 'end' : 'middle';
        return { rest, at };
      }
    }
  }
  return null;
}

function classify(ctx: RuleContext): { tags: ErrorTag[]; used: Set<AlignOp> } {
  const tags: ErrorTag[] = [];
  const used = new Set<AlignOp>();
  const tag = (op: AlignOp | AlignOp[] | null, t: ErrorTag) => {
    tags.push(t);
    for (const o of op === null ? [] : Array.isArray(op) ? op : [op]) used.add(o);
  };
  const r = ctx.input.response;
  const chosen = r.kind === 'option' ? r.value.toLowerCase().trim() : null;
  const nonEq = ctx.ops.filter((o) => o.op !== 'eq');

  // Present perfect con un tiempo terminado: «I have visited five countries ago».
  if (chosen && FINISHED_TIME.has(chosen) && hasPerfect(ctx.expected)) {
    tag(nonEq, {
      pattern: 'en.perfect_time',
      given: chosen,
      expected: ctx.input.expected,
      pair: [chosen, ctx.input.expected],
      confidence: 'high',
    });
    return { tags, used };
  }

  // «Two times» por «twice» (y «one time» por «once»).
  for (const [calque, right] of [
    ['two times', 'twice'],
    ['one time', 'once'],
  ] as const) {
    if (ctx.given.join(' ').includes(calque) && ctx.expected.includes(right)) {
      const parts = new Set<string>([...calque.split(' '), right]);
      tag(
        nonEq.filter((o) => opWords(o).some((w) => parts.has(w))),
        {
          pattern: 'en.twice',
          given: calque,
          expected: right,
          pair: [calque, right],
          confidence: 'high',
        },
      );
    }
  }

  for (const o of ctx.ops) {
    if (used.has(o)) continue;
    if (o.op === 'sub') {
      const { given: g, expected: e } = o;
      const pair = [g, e] as const;
      // «To be» primero: was/were y am/is/are también son «el mismo verbo».
      if ((g === 'was' && e === 'were') || (g === 'were' && e === 'was')) {
        tag(o, { pattern: 'en.was_were', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      if (['am', 'is', 'are'].includes(g) && ['am', 'is', 'are'].includes(e)) {
        tag(o, { pattern: 'en.be_agreement', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      if (sameVerb(g, e)) {
        if (isParticiple(e) && perfectAt(ctx.expected, o.at)) {
          tag(o, {
            pattern: 'en.perfect_participle',
            given: g,
            expected: e,
            pair,
            confidence: 'high',
          });
        } else if (isPast(e) && !isPast(g)) {
          tag(o, { pattern: 'en.past_tense', given: g, expected: e, pair, confidence: 'high' });
        } else if (
          e === `${g}s` ||
          e === `${g}es` ||
          (g.endsWith('y') && e === `${g.slice(0, -1)}ies`)
        ) {
          const subject = ctx.expected[o.at - 1];
          const third =
            subject !== undefined && (SUBJECT_3RD.has(subject) || ctx.properNouns.has(subject));
          tag(o, {
            pattern: third ? 'en.third_person_s' : 'en.verb_form',
            given: g,
            expected: e,
            pair,
            confidence: third ? 'high' : 'medium',
          });
        } else {
          tag(o, { pattern: 'en.verb_form', given: g, expected: e, pair, confidence: 'medium' });
        }
        continue;
      }
      if (FALSE_FRIENDS[g]?.right.includes(e)) {
        tag(o, { pattern: 'en.false_friend', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      if (SPANISH_ONLY.has(g)) {
        tag(o, { pattern: 'en.spanish_leak', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      if ((g === 'a' && e === 'an') || (g === 'an' && e === 'a')) {
        tag(o, { pattern: 'en.a_an', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
    } else if (o.op === 'ins') {
      if (SPANISH_ONLY.has(o.given)) {
        tag(o, { pattern: 'en.spanish_leak', given: o.given, expected: '', confidence: 'high' });
      } else if (ARTICLES.has(o.given) && ctx.input.response.kind !== 'option') {
        tag(o, { pattern: 'en.article', given: o.given, expected: '', confidence: 'medium' });
      }
    } else if (o.op === 'del') {
      if (o.expected === 'too') {
        tag(o, { pattern: 'en.too', given: '', expected: 'too', confidence: 'high' });
      } else if (ARTICLES.has(o.expected) && ctx.input.response.kind !== 'option') {
        tag(o, { pattern: 'en.article', given: '', expected: o.expected, confidence: 'medium' });
      } else if (AUXILIARIES.has(o.expected) && hasPerfect(ctx.expected)) {
        // «I written» / «I write a long email» frente a «I have written»: falta el have.
        tag(o, {
          pattern: 'en.perfect_participle',
          given: '',
          expected: o.expected,
          confidence: 'medium',
        });
      }
    }
  }
  return { tags, used };
}

/**
 * Ordenar palabras: si la diferencia es sólo una expresión de tiempo al principio en vez de al final
 * (o al revés), la frase es correcta en inglés. No se cuenta como error de la persona.
 */
function possiblyValid(ctx: RuleContext): boolean {
  if (ctx.input.response.kind !== 'tokens') return false;
  if ([...ctx.given].sort().join(' ') !== [...ctx.expected].sort().join(' ')) return false;
  const g = withoutTime(ctx.given);
  const e = withoutTime(ctx.expected);
  return Boolean(
    g && e && g.at !== 'middle' && e.at !== 'middle' && g.rest.join(' ') === e.rest.join(' '),
  );
}

registerRulePack('en', 'es', { classify, possiblyValid });

/** Para el catálogo: la palabra española detrás de un falso amigo. */
export const falseFriendSource = (word: string): string | null =>
  FALSE_FRIENDS[word]?.spanish ?? null;
