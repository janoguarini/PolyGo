/**
 * Patrones de error del francés para hispanohablantes (curso fr<es). Se registra solo al importarse.
 *
 * Hay pocos errores reales todavía (shared/__tests__/fixtures/errorPatternsRealFr.ts: saludos); el
 * resto sale de lo que el español le hace al francés, y cada regla exige una señal inequívoca:
 * - fr.aux_choice: avoir por être en el passé composé («j'ai allé» por «je suis allé»).
 * - fr.aux_missing: el passé composé sin auxiliar («parlé» por «j'ai parlé»: en español, «hablé»).
 * - fr.participle: con ai/as/a… va el participio («j'ai fais» por «j'ai fait»).
 * - fr.e_er: -é por -er o al revés («j'ai manger», «je vais mangé»): suenan igual.
 * - fr.verb_person: otra persona del mismo verbo («tu est», «ils parle»).
 * - fr.gender: el género del artículo o del adjetivo («le maison», «elle est petit»).
 * - fr.elision: le/je/de/ne/que sin apóstrofo delante de vocal («le ami», «je aime»).
 * - fr.contraction: «à le» por «au», «de le» por «du», «à les» / «de les».
 * - fr.negation: la negación sin «pas» («je ne parle anglais»).
 * - fr.spanish_leak: palabras del español («y», «muy», «pero», «no»).
 * - fr.spelling_sounds: el sonido escrito como en español («pur» por «pour», «tua» por «toi»,
 *   «español» por «espagnol»).
 * - fr.accent: sólo cambia el acento («ou» por «où», «a» por «à»).
 * - fr.false_friend: falsos amigos («large» no es largo, «entendre» no es entender).
 * Las expresiones del curso escritas una por otra («bonjour» por «au revoir») son una confusión entre
 * ellas (`confusion`).
 */
import { editDistance } from './answers';
import {
  looksLikeTypo,
  registerRulePack,
  words,
  type AlignOp,
  type ErrorTag,
  type IgnoreReason,
  type RuleContext,
} from './errorPatterns';

// ---------------------------------------------------------------------------------------------
// Verbos
// ---------------------------------------------------------------------------------------------

/** Presente de los verbos irregulares frecuentes: je, tu, il/elle, nous, vous, ils/elles. */
export const FR_CONJUGATIONS: Readonly<Record<string, readonly string[]>> = {
  être: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'],
  avoir: ['ai', 'as', 'a', 'avons', 'avez', 'ont'],
  aller: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'],
  faire: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'],
  pouvoir: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'],
  vouloir: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'],
  prendre: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'],
  venir: ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'],
  devoir: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'],
  savoir: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'],
  dire: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'],
  lire: ['lis', 'lis', 'lit', 'lisons', 'lisez', 'lisent'],
  écrire: ['écris', 'écris', 'écrit', 'écrivons', 'écrivez', 'écrivent'],
  boire: ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'],
  voir: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'],
  sortir: ['sors', 'sors', 'sort', 'sortons', 'sortez', 'sortent'],
  partir: ['pars', 'pars', 'part', 'partons', 'partez', 'partent'],
  ouvrir: ['ouvre', 'ouvres', 'ouvre', 'ouvrons', 'ouvrez', 'ouvrent'],
  mettre: ['mets', 'mets', 'met', 'mettons', 'mettez', 'mettent'],
};

const PERSONS = ['je', 'tu', 'il/elle', 'nous', 'vous', 'ils/elles'];

const lemmasOf = (w: string): string[] =>
  Object.entries(FR_CONJUGATIONS)
    .filter(([, forms]) => forms.includes(w))
    .map(([lemma]) => lemma);

/** «je suis · tu es · il/elle est · …» del verbo de alguna de estas formas (para la explicación). */
export function frConjugationOf(...forms: string[]): string | null {
  for (const f of forms) {
    const [lemma] = lemmasOf(f.toLowerCase());
    if (lemma) {
      return FR_CONJUGATIONS[lemma]!.map((x, i) =>
        i === 0 && /^[aeiouéèêh]/.test(x) ? `j’${x}` : `${PERSONS[i]} ${x}`,
      ).join(' · ');
    }
  }
  return null;
}

const ETRE = new Set(FR_CONJUGATIONS['être']);
const AVOIR = new Set(FR_CONJUGATIONS.avoir);
const AUX = new Set([...ETRE, ...AVOIR]);

/** Participios irregulares → su verbo. */
const IRREGULAR_PARTICIPLES: Readonly<Record<string, string>> = {
  été: 'être',
  eu: 'avoir',
  fait: 'faire',
  pris: 'prendre',
  appris: 'apprendre',
  compris: 'comprendre',
  mis: 'mettre',
  dit: 'dire',
  écrit: 'écrire',
  lu: 'lire',
  vu: 'voir',
  bu: 'boire',
  su: 'savoir',
  pu: 'pouvoir',
  voulu: 'vouloir',
  dû: 'devoir',
  venu: 'venir',
  né: 'naître',
  mort: 'mourir',
  ouvert: 'ouvrir',
  offert: 'offrir',
  reçu: 'recevoir',
  connu: 'connaître',
  vécu: 'vivre',
  tenu: 'tenir',
  sorti: 'sortir',
  parti: 'partir',
  dormi: 'dormir',
  fini: 'finir',
  choisi: 'choisir',
};
const IRREGULAR_STEMS: Readonly<Record<string, readonly string[]>> = {
  ...FR_CONJUGATIONS,
  ouvrir: [...FR_CONJUGATIONS.ouvrir!, 'ouvrir'],
  dormir: ['dors', 'dort', 'dormons', 'dormez', 'dorment', 'dormir'],
  finir: ['finis', 'finit', 'finissons', 'finissez', 'finissent', 'finir'],
  choisir: ['choisis', 'choisit', 'choisissons', 'choisissez', 'choisissent', 'choisir'],
};

/** El participio sin la concordancia («allées» → «allé»). */
const participleBase = (w: string) => w.replace(/(e?s|e)$/, '');

/** Verbo del participio, o null si no es participio. */
function participleLemma(w: string): string | null {
  for (const base of [w, participleBase(w)]) {
    if (IRREGULAR_PARTICIPLES[base]) return IRREGULAR_PARTICIPLES[base]!;
    if (base.length >= 3 && base.endsWith('é')) return `${base.slice(0, -1)}er`;
  }
  return null;
}
const isParticiple = (w: string) => participleLemma(w) !== null;

function sameVerbAsParticiple(g: string, e: string): boolean {
  const lemma = participleLemma(e);
  if (!lemma || g === e) return false;
  if (g === lemma || IRREGULAR_STEMS[lemma]?.includes(g)) return true;
  const stem = lemma.slice(0, -2);
  return stem.length >= 3 && g.startsWith(stem) && !isParticiple(g);
}

/** Terminaciones del presente de -er (casi todos los verbos regulares). */
const ER_ENDINGS = ['e', 'es', 'e', 'ons', 'ez', 'ent'];
const SUBJECTS = new Set(['je', "j'", 'tu', 'il', 'elle', 'on', 'nous', 'vous', 'ils', 'elles']);

function regularPersons(g: string, e: string): boolean {
  for (const a of ER_ENDINGS) {
    for (const b of ER_ENDINGS) {
      if (a === b || !g.endsWith(a) || !e.endsWith(b)) continue;
      const stem = g.slice(0, -a.length);
      if (stem.length >= 3 && stem === e.slice(0, -b.length)) return true;
    }
  }
  return false;
}

/** ¿Otra persona del mismo verbo? Los regulares sólo con el sujeto delante. */
function otherPerson(g: string, e: string, before?: string): boolean {
  if (lemmasOf(e).some((l) => FR_CONJUGATIONS[l]!.includes(g) && g !== e)) return true;
  return before !== undefined && SUBJECTS.has(before) && regularPersons(g, e);
}

/** -é / -er / -ez del mismo verbo («mangé» / «manger»): suenan igual. */
function eEr(g: string, e: string): boolean {
  const stem = (w: string) => /^(.{2,})(?:er|ée?s?|ez)$/.exec(w)?.[1] ?? null;
  const sg = stem(g);
  return sg !== null && sg === stem(e) && g !== e && (g.endsWith('er') || e.endsWith('er'));
}

// ---------------------------------------------------------------------------------------------
// Lo que se cuela del español, falsos amigos y expresiones
// ---------------------------------------------------------------------------------------------

const SPANISH_ONLY = new Set([
  'y',
  'es',
  'el',
  'los',
  'las',
  'del',
  'al',
  'una',
  'uno',
  'muy',
  'pero',
  'con',
  'por',
  'para',
  'yo',
  'soy',
  'eres',
  'estoy',
  'está',
  'no',
  'gracias',
  'hola',
  'señor',
  'señora',
  'buenos',
  'buenas',
  'días',
  'noches',
  'adiós',
  'también',
  'cuando',
  'donde',
  'porque',
  'como',
  'mucho',
  'hasta',
  'mi',
  'mis',
]);

/** Falsos amigos: la palabra francesa, lo que significa y la española a la que se parece. */
export const FR_FALSE_FRIENDS: Readonly<
  Record<string, { means: string; looksLike: string; right?: readonly string[] }>
> = {
  large: { means: 'ancho', looksLike: 'largo', right: ['long', 'longue', 'longs', 'longues'] },
  entendre: { means: 'oír', looksLike: 'entender', right: ['comprendre'] },
  entends: { means: 'oigo', looksLike: 'entiendo', right: ['comprends'] },
  entend: { means: 'oye', looksLike: 'entiende', right: ['comprend'] },
  attendre: { means: 'esperar', looksLike: 'atender', right: ['servir'] },
  quitter: { means: 'dejar, irse de', looksLike: 'quitar', right: ['enlever', 'retirer'] },
  quitte: { means: 'dejo, me voy de', looksLike: 'quito', right: ['enlève', 'retire'] },
  rester: { means: 'quedarse', looksLike: 'restar', right: ['soustraire'] },
  embarrassée: { means: 'avergonzada', looksLike: 'embarazada', right: ['enceinte'] },
  constipé: { means: 'estreñido', looksLike: 'constipado', right: ['enrhumé'] },
  salir: { means: 'ensuciar', looksLike: 'salir', right: ['sortir'] },
  salis: { means: 'ensucio', looksLike: 'salgo', right: ['sors'] },
  molester: { means: 'maltratar', looksLike: 'molestar', right: ['déranger', 'embêter'] },
  tirer: { means: 'jalar, disparar', looksLike: 'tirar', right: ['jeter'] },
};

/** Expresiones del curso (saludos y fórmulas). */
export const FR_EXPRESSIONS = [
  'bonjour',
  'bonsoir',
  'bonne nuit',
  'salut',
  'au revoir',
  'à bientôt',
  'à demain',
  'à plus tard',
  'merci',
  'de rien',
  "s'il vous plaît",
  "s'il te plaît",
  'pardon',
  'excusez-moi',
  'enchanté',
  'enchantée',
  'bienvenue',
];
const EXPRESSION_WORDS = FR_EXPRESSIONS.map((e) => words(e, 'fr'));

/** La expresión del curso dentro de una frase (exacta o con un tipeo), y dónde está. */
function findExpression(
  ws: readonly string[],
  fuzzy: boolean,
): { expr: string; start: number; len: number } | null {
  let best: { expr: string; start: number; len: number; d: number } | null = null;
  EXPRESSION_WORDS.forEach((expr, k) => {
    for (let i = 0; i + expr.length <= ws.length; i++) {
      const chunk = ws.slice(i, i + expr.length).join('');
      const target = expr.join('');
      const exact = chunk === target;
      if (!exact && !(fuzzy && looksLikeTypo(chunk, target))) continue;
      const d = exact ? 0 : editDistance(chunk, target);
      // La más larga primero («bonne nuit» antes que nada), después la más parecida.
      if (!best || expr.length > best.len || (expr.length === best.len && d < best.d)) {
        best = { expr: FR_EXPRESSIONS[k]!, start: i, len: expr.length, d };
      }
    }
  });
  return best;
}

// ---------------------------------------------------------------------------------------------
// Ortografía
// ---------------------------------------------------------------------------------------------

const withoutAccents = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').normalize('NFC');

/** El sonido escrito como en español, deshecho donde la esperada lo pide. */
function spanishSounds(g: string, e: string): string {
  let out = g.replace(/ñ/g, 'gn');
  if (editDistance(out.replace(/ua/g, 'oi'), e) < editDistance(out, e))
    out = out.replace(/ua/g, 'oi');
  // «u» por «ou», una por vez (no toda «u» del francés es «ou»).
  for (let i = 0; i < out.length; i++) {
    if (out[i] !== 'u' || out[i - 1] === 'o') continue;
    const candidate = `${out.slice(0, i)}o${out.slice(i)}`;
    if (editDistance(candidate, e) < editDistance(out, e)) out = candidate;
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// Artículos, género, elisión y contracciones
// ---------------------------------------------------------------------------------------------

const GENDER_PAIRS = new Set([
  'le|la',
  'un|une',
  'mon|ma',
  'ton|ta',
  'son|sa',
  'ce|cette',
  'au|à la',
  'du|de la',
]);
const pairIn = (set: ReadonlySet<string>, a: string, b: string) =>
  set.has(`${a}|${b}`) || set.has(`${b}|${a}`);

/** La forma sin elidir de cada palabra elidida. */
const ELIDED: Readonly<Record<string, readonly string[]>> = {
  "l'": ['le', 'la'],
  "j'": ['je'],
  "d'": ['de'],
  "n'": ['ne'],
  "qu'": ['que'],
  "m'": ['me'],
  "t'": ['te'],
  "s'": ['se', 'si'],
  "c'": ['ce'],
};

/** «à le» → «au»… (con y sin acento, como se escribe rápido). */
const CONTRACTIONS: readonly { parts: readonly string[]; into: string }[] = [
  { parts: ['à', 'le'], into: 'au' },
  { parts: ['a', 'le'], into: 'au' },
  { parts: ['à', 'les'], into: 'aux' },
  { parts: ['a', 'les'], into: 'aux' },
  { parts: ['de', 'le'], into: 'du' },
  { parts: ['de', 'les'], into: 'des' },
];

const DETERMINERS = new Set([
  'le',
  'la',
  "l'",
  'un',
  'une',
  'mon',
  'ma',
  'ton',
  'ta',
  'son',
  'sa',
  'ce',
  'cette',
  'très',
]);

/** ¿El mismo adjetivo o sustantivo en otro género? («petit» / «petite», «heureux» / «heureuse») */
function genderSwap(g: string, e: string): boolean {
  if (g.length < 3 || e.length < 3) return false;
  const pairs: [RegExp, string][] = [
    [/eux$/, 'euse'],
    [/ien$/, 'ienne'],
    [/er$/, 'ère'],
    [/f$/, 've'],
    [/on$/, 'onne'],
  ];
  for (const [re, fem] of pairs) {
    if (re.test(g) && g.replace(re, fem) === e) return true;
    if (re.test(e) && e.replace(re, fem) === g) return true;
  }
  return `${g}e` === e || `${e}e` === g;
}

// ---------------------------------------------------------------------------------------------
// Reglas
// ---------------------------------------------------------------------------------------------

function classify(ctx: RuleContext): { tags: ErrorTag[]; used: Set<AlignOp> } {
  const tags: ErrorTag[] = [];
  const used = new Set<AlignOp>();
  const tag = (op: AlignOp | AlignOp[], t: ErrorTag) => {
    tags.push(t);
    for (const o of Array.isArray(op) ? op : [op]) used.add(o);
  };
  const choice = ctx.input.response.kind === 'option';
  const { expected, given, ops } = ctx;
  const nonEq = ops.filter((o) => o.op !== 'eq');
  const touching = (ws: ReadonlySet<string>) =>
    nonEq.filter(
      (o) => (o.op !== 'del' && ws.has(o.given)) || (o.op !== 'ins' && ws.has(o.expected)),
    );

  // «à le» por «au», «de les» por «des».
  const givenText = ` ${given.join(' ')} `;
  for (const c of CONTRACTIONS) {
    const parts = c.parts.join(' ');
    if (givenText.includes(` ${parts} `) && expected.includes(c.into)) {
      const ops_ = touching(new Set([...c.parts, c.into]));
      if (ops_.length > 0) {
        tag(ops_, {
          pattern: 'fr.contraction',
          given: parts,
          expected: c.into,
          pair: [parts, c.into],
          confidence: 'high',
        });
      }
    }
  }

  // Negación sin «pas»: la esperada tiene ne… pas y a la respuesta le falta el «pas».
  const negated = expected.includes('pas') && (expected.includes('ne') || expected.includes("n'"));
  if (negated && !given.includes('pas')) {
    const missingPas = ops.find((o) => o.op === 'del' && o.expected === 'pas' && !used.has(o));
    if (missingPas) {
      tag(missingPas, { pattern: 'fr.negation', given: '', expected: 'pas', confidence: 'high' });
    }
  }

  for (const [k, o] of ops.entries()) {
    if (used.has(o)) continue;
    if (o.op === 'sub') {
      const { given: g, expected: e } = o;
      const pair = [g, e] as const;
      const before = expected[o.at - 1];
      const after = expected[o.at + 1];
      // Con el auxiliar delante (que la persona sí puso).
      const auxBefore = ops
        .slice(Math.max(0, k - 2), k)
        .some((p) => p.op === 'eq' && AUX.has(p.expected));

      if (
        ((ETRE.has(g) && AVOIR.has(e)) || (AVOIR.has(g) && ETRE.has(e))) &&
        after !== undefined &&
        isParticiple(after)
      ) {
        // «j'ai» frente a «je suis»: el sujeto cambia con el auxiliar, es el mismo error.
        const prev = ops[k - 1];
        const subject =
          prev?.op === 'sub' && pairIn(new Set(["j'|je"]), prev.given, prev.expected) ? [prev] : [];
        tag([...subject, o], {
          pattern: 'fr.aux_choice',
          given: g,
          expected: e,
          pair,
          confidence: 'high',
        });
        continue;
      }
      if (eEr(g, e)) {
        tag(o, { pattern: 'fr.e_er', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      if (auxBefore && isParticiple(e) && !isParticiple(g) && sameVerbAsParticiple(g, e)) {
        tag(o, { pattern: 'fr.participle', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      if (otherPerson(g, e, before)) {
        tag(o, { pattern: 'fr.verb_person', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      if (ELIDED[e]?.includes(g)) {
        tag(o, { pattern: 'fr.elision', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      const ff = FR_FALSE_FRIENDS[g];
      if (ff?.right?.includes(e)) {
        tag(o, {
          pattern: 'fr.false_friend',
          given: g,
          expected: e,
          pair: [g, ff.looksLike],
          confidence: 'high',
        });
        continue;
      }
      if (SPANISH_ONLY.has(g)) {
        tag(o, { pattern: 'fr.spanish_leak', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      if (
        pairIn(GENDER_PAIRS, g, e) ||
        (genderSwap(g, e) && before !== undefined && (DETERMINERS.has(before) || ETRE.has(before)))
      ) {
        tag(o, { pattern: 'fr.gender', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      if (withoutAccents(g) === withoutAccents(e)) {
        tag(o, { pattern: 'fr.accent', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      if (!choice) {
        const fixed = spanishSounds(g, e);
        if (fixed !== g && editDistance(fixed, e) <= (e.length >= 8 ? 1 : 0)) {
          tag(o, {
            pattern: 'fr.spelling_sounds',
            given: g,
            expected: e,
            pair,
            confidence: fixed === e ? 'high' : 'medium',
          });
          continue;
        }
      }
    } else if (o.op === 'del') {
      // Falta el auxiliar y el participio sí está: «parlé» por «j'ai parlé».
      const rest = ops.slice(k + 1);
      const next = rest.find((p) => p.op !== 'del');
      if (AUX.has(o.expected) && next?.op === 'eq' && isParticiple(next.expected)) {
        // El sujeto elidido que falta con él («j'») va en la misma etiqueta.
        const prev = ops[k - 1];
        const withSubject = prev?.op === 'del' && prev.expected === "j'" ? [prev, o] : [o];
        tag(withSubject, {
          pattern: 'fr.aux_missing',
          given: '',
          expected: o.expected,
          confidence: 'high',
        });
      }
    } else if (o.op === 'ins') {
      if (SPANISH_ONLY.has(o.given)) {
        tag(o, { pattern: 'fr.spanish_leak', given: o.given, expected: '', confidence: 'high' });
      }
    }
  }
  return { tags, used };
}

/** Una expresión del curso escrita en lugar de otra («bonjour» por «au revoir»). */
function wholeAnswer(ctx: RuleContext): ErrorTag[] | null {
  if (ctx.input.response.kind !== 'text') return null;
  const wanted = findExpression(ctx.expected, false);
  const wrote = findExpression(ctx.given, true);
  if (!wanted || !wrote || wanted.expr === wrote.expr) return null;
  // La que escribió no puede estar también en lo esperado («bonjour madame» sigue siendo bonjour).
  if (findExpressionIn(ctx.expected, wrote.expr)) return null;
  const exact = ctx.given.slice(wrote.start, wrote.start + wrote.len).join(' ') === wrote.expr;
  return [
    {
      pattern: 'confusion',
      given: wrote.expr,
      expected: wanted.expr,
      pair: [wrote.expr, wanted.expr],
      confidence: exact ? 'high' : 'medium',
    },
  ];
}

const findExpressionIn = (ws: readonly string[], expr: string) => {
  const target = words(expr, 'fr').join(' ');
  return ` ${ws.join(' ')} `.includes(` ${target} `);
};

/**
 * Lo esperado es una expresión entera y no escribió ninguna («de foir» por «de rien»): no la
 * recordaba. Una palabra cualquiera no es un patrón.
 */
function ignore(ctx: RuleContext): IgnoreReason | null {
  if (ctx.input.response.kind !== 'text') return null;
  const wanted = findExpression(ctx.expected, false);
  if (!wanted || wanted.len !== ctx.expected.length) return null;
  return findExpression(ctx.given, true) ? null : 'off_target';
}

/** Lo genérico afinado con lo que se sabe del francés. */
function retag(t: ErrorTag): ErrorTag {
  if (t.pattern === 'vocab_meaning' && t.pair) {
    const word = t.pair[0].toLowerCase().trim();
    if (lemmasOf(word).length > 0) return { ...t, pattern: 'fr.verb_person' };
    const ff = FR_FALSE_FRIENDS[word];
    if (ff && words(t.pair[1]).join(' ') === words(ff.looksLike).join(' ')) {
      return { ...t, pattern: 'fr.false_friend' };
    }
  }
  if (t.pattern === 'confusion' && t.pair && otherPerson(t.pair[0], t.pair[1])) {
    return { ...t, pattern: 'fr.verb_person' };
  }
  return t;
}

registerRulePack('fr', 'es', { classify, wholeAnswer, ignore, retag });
