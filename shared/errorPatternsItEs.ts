/**
 * Patrones de error del italiano para hispanohablantes (curso it<es). Se registra solo al importarse.
 *
 * Salen de los errores reales del curso (shared/__tests__/fixtures/errorPatternsRealIt.ts) y de lo
 * que el español le hace al italiano:
 * - it.aux_choice: essere por avere en el passato prossimo («è dormito» por «ho dormito»).
 * - it.aux_missing: el passato prossimo sin auxiliar («parlato» por «ho parlato»: en español es una
 *   sola palabra, «hablé»).
 * - it.participle: con ho/ha… va el participio («ho faccio» por «ho fatto»).
 * - it.passato: presente donde va el passato prossimo, o «ho letto» leído como presente.
 * - it.verb_person: otra persona del mismo verbo («tu sono» por «tu sei», «ha» por «hanno»).
 * - it.lui_lei: «lui» es él y «lei» es ella.
 * - it.spanish_leak: palabras o formas del español («y» por «e», «vos» por «tu», «buena» por «buona»).
 * - it.spelling_c / it.spelling_bv / it.double_consonant / it.spelling_gn_gli: la ortografía del
 *   español aplicada al italiano («arrivederchi», «arribederci», «mama», «familia»).
 * - it.gender: el género de la palabra o del artículo («una amico», «Maria è simpatico»).
 * - it.article_form: il/lo/l', i/gli, un/uno («il studente», «i amici»).
 * - it.possessive_article: el posesivo con artículo («la mia casa», pero «mia sorella»).
 * - it.false_friend: falsos amigos («salire» no es salir, «burro» no es burro).
 * Las expresiones del curso escritas una por otra («prego» por «a presto») son una confusión entre
 * ellas (`confusion`), no un error de ortografía.
 */
import { editDistance } from './answers';
import {
  looksLikeTypo,
  registerRulePack,
  words,
  type AlignOp,
  type ErrorTag,
  type RuleContext,
} from './errorPatterns';

// ---------------------------------------------------------------------------------------------
// Verbos
// ---------------------------------------------------------------------------------------------

/** Presente de los verbos irregulares frecuentes: io, tu, lui/lei, noi, voi, loro. */
export const IT_CONJUGATIONS: Readonly<Record<string, readonly string[]>> = {
  essere: ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'],
  avere: ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'],
  fare: ['faccio', 'fai', 'fa', 'facciamo', 'fate', 'fanno'],
  andare: ['vado', 'vai', 'va', 'andiamo', 'andate', 'vanno'],
  stare: ['sto', 'stai', 'sta', 'stiamo', 'state', 'stanno'],
  venire: ['vengo', 'vieni', 'viene', 'veniamo', 'venite', 'vengono'],
  potere: ['posso', 'puoi', 'può', 'possiamo', 'potete', 'possono'],
  volere: ['voglio', 'vuoi', 'vuole', 'vogliamo', 'volete', 'vogliono'],
  dovere: ['devo', 'devi', 'deve', 'dobbiamo', 'dovete', 'devono'],
  sapere: ['so', 'sai', 'sa', 'sappiamo', 'sapete', 'sanno'],
  dire: ['dico', 'dici', 'dice', 'diciamo', 'dite', 'dicono'],
  uscire: ['esco', 'esci', 'esce', 'usciamo', 'uscite', 'escono'],
  bere: ['bevo', 'bevi', 'beve', 'beviamo', 'bevete', 'bevono'],
  dare: ['do', 'dai', 'dà', 'diamo', 'date', 'danno'],
};

const PERSONS = ['io', 'tu', 'lui/lei', 'noi', 'voi', 'loro'];

/** Los verbos de la tabla a los que pertenece una forma. */
const lemmasOf = (w: string): string[] =>
  Object.entries(IT_CONJUGATIONS)
    .filter(([, forms]) => forms.includes(w))
    .map(([lemma]) => lemma);

/** «io ho · tu hai · lui/lei ha · …» del verbo de alguna de estas formas (para la explicación). */
export function conjugationOf(...forms: string[]): string | null {
  for (const f of forms) {
    const [lemma] = lemmasOf(f.toLowerCase());
    if (lemma) return IT_CONJUGATIONS[lemma]!.map((x, i) => `${PERSONS[i]} ${x}`).join(' · ');
  }
  return null;
}

const ESSERE = new Set(IT_CONJUGATIONS.essere);
const AVERE = new Set(IT_CONJUGATIONS.avere);
const AUX = new Set([...ESSERE, ...AVERE]);

/** Participios irregulares (masculino singular) → su verbo. */
const IRREGULAR_PARTICIPLES: Readonly<Record<string, string>> = {
  fatto: 'fare',
  preso: 'prendere',
  visto: 'vedere',
  letto: 'leggere',
  scritto: 'scrivere',
  detto: 'dire',
  messo: 'mettere',
  stato: 'essere',
  venuto: 'venire',
  aperto: 'aprire',
  chiuso: 'chiudere',
  bevuto: 'bere',
  nato: 'nascere',
  morto: 'morire',
  rimasto: 'rimanere',
  chiesto: 'chiedere',
  risposto: 'rispondere',
  perso: 'perdere',
  scelto: 'scegliere',
  vinto: 'vincere',
  corso: 'correre',
  speso: 'spendere',
  offerto: 'offrire',
  deciso: 'decidere',
  conosciuto: 'conoscere',
  vissuto: 'vivere',
  piaciuto: 'piacere',
  sceso: 'scendere',
  acceso: 'accendere',
  tradotto: 'tradurre',
};

/** Formas de esos verbos que no comparten raíz con el participio («faccio» / «fatto»). */
const IRREGULAR_STEMS: Readonly<Record<string, readonly string[]>> = {
  fare: IT_CONJUGATIONS.fare!,
  bere: IT_CONJUGATIONS.bere!,
  dire: IT_CONJUGATIONS.dire!,
  venire: IT_CONJUGATIONS.venire!,
  essere: IT_CONJUGATIONS.essere!,
  prendere: ['prendo', 'prendi', 'prende', 'prendiamo', 'prendete', 'prendono'],
  vedere: ['vedo', 'vedi', 'vede', 'vediamo', 'vedete', 'vedono'],
  leggere: ['leggo', 'leggi', 'legge', 'leggiamo', 'leggete', 'leggono'],
  scrivere: ['scrivo', 'scrivi', 'scrive', 'scriviamo', 'scrivete', 'scrivono'],
  mettere: ['metto', 'metti', 'mette', 'mettiamo', 'mettete', 'mettono'],
  aprire: ['apro', 'apri', 'apre', 'apriamo', 'aprite', 'aprono'],
  chiudere: ['chiudo', 'chiudi', 'chiude', 'chiudiamo', 'chiudete', 'chiudono'],
  nascere: ['nasco', 'nasci', 'nasce', 'nasciamo', 'nascete', 'nascono'],
  rimanere: ['rimango', 'rimani', 'rimane', 'rimaniamo', 'rimanete', 'rimangono'],
  chiedere: ['chiedo', 'chiedi', 'chiede', 'chiediamo', 'chiedete', 'chiedono'],
  rispondere: ['rispondo', 'rispondi', 'risponde', 'rispondiamo', 'rispondete', 'rispondono'],
  perdere: ['perdo', 'perdi', 'perde', 'perdiamo', 'perdete', 'perdono'],
  scegliere: ['scelgo', 'scegli', 'sceglie', 'scegliamo', 'scegliete', 'scelgono'],
  vincere: ['vinco', 'vinci', 'vince', 'vinciamo', 'vincete', 'vincono'],
  correre: ['corro', 'corri', 'corre', 'corriamo', 'correte', 'corrono'],
  spendere: ['spendo', 'spendi', 'spende', 'spendiamo', 'spendete', 'spendono'],
  decidere: ['decido', 'decidi', 'decide', 'decidiamo', 'decidete', 'decidono'],
  conoscere: ['conosco', 'conosci', 'conosce', 'conosciamo', 'conoscete', 'conoscono'],
  vivere: ['vivo', 'vivi', 'vive', 'viviamo', 'vivete', 'vivono'],
};

/** El participio sin la terminación de género y número («fatte» → «fatto»). */
const participleBase = (w: string) => (/[oaie]$/.test(w) ? `${w.slice(0, -1)}o` : w);

/** Verbo del participio, o null si no es participio. */
function participleLemma(w: string): string | null {
  const base = participleBase(w);
  if (IRREGULAR_PARTICIPLES[base]) return IRREGULAR_PARTICIPLES[base]!;
  const m = /^(\p{L}{2,})(at|ut|it)o$/u.exec(base);
  if (!m || base.length < 5) return null;
  return `${m[1]}${m[2] === 'at' ? 'are' : m[2] === 'ut' ? 'ere' : 'ire'}`;
}

const isParticiple = (w: string) => participleLemma(w) !== null;

/** ¿«g» es otra forma del verbo del participio «e»? («faccio» / «fatto», «parlo» / «parlato») */
function sameVerbAsParticiple(g: string, e: string): boolean {
  const lemma = participleLemma(e);
  if (!lemma) return false;
  if (IRREGULAR_STEMS[lemma]?.includes(g)) return true;
  if (lemma === participleLemma(g)) return true;
  const stem = lemma.slice(0, -3);
  return stem.length >= 3 && g.startsWith(stem) && g !== e;
}

/** Terminaciones del presente regular (-are, -ere, -ire). */
const REGULAR_ENDINGS = [
  ['o', 'i', 'a', 'iamo', 'ate', 'ano'],
  ['o', 'i', 'e', 'iamo', 'ete', 'ono'],
  ['o', 'i', 'e', 'iamo', 'ite', 'ono'],
];

/** ¿Dos personas distintas del mismo verbo regular? («parlo» / «parla») */
function regularPersons(g: string, e: string): boolean {
  for (const ends of REGULAR_ENDINGS) {
    for (const a of ends) {
      for (const b of ends) {
        if (a === b || !g.endsWith(a) || !e.endsWith(b)) continue;
        const stem = g.slice(0, -a.length);
        if (stem.length >= 3 && stem === e.slice(0, -b.length)) return true;
      }
    }
  }
  return false;
}

const SUBJECTS = new Set(['io', 'tu', 'lui', 'lei', 'noi', 'voi', 'loro']);

/** ¿Otra persona del mismo verbo? Los regulares sólo con el sujeto delante (si no, puede ser género). */
function otherPerson(g: string, e: string, before?: string): boolean {
  const lemmas = lemmasOf(e);
  if (lemmas.some((l) => IT_CONJUGATIONS[l]!.includes(g))) return true;
  return before !== undefined && SUBJECTS.has(before) && regularPersons(g, e);
}

// ---------------------------------------------------------------------------------------------
// Lo que se cuela del español
// ---------------------------------------------------------------------------------------------

/** Palabras que sólo existen en español (nunca en una respuesta en italiano). */
const SPANISH_ONLY = new Set([
  'y',
  'vos',
  'usted',
  'yo',
  'él',
  'ella',
  'ellos',
  'nosotros',
  'muy',
  'bueno',
  'buena',
  'buenos',
  'buenas',
  'gracias',
  'hola',
  'adiós',
  'el',
  'los',
  'las',
  'es',
  'soy',
  'eres',
  'estoy',
  'está',
  'están',
  'que',
  'qué',
  'por',
  'pero',
  'también',
  'cuando',
  'donde',
  'dónde',
  'cómo',
  'como',
  'hasta',
  'mucho',
  'muchas',
  'señor',
  'señora',
  'hermano',
  'hermana',
  'ayer',
  'hoy',
  'mañana',
  'noches',
  'días',
  'tengo',
  'tiene',
  'nada',
  'de',
  'mis',
  'tus',
]);

/** Expresiones del curso (saludos y fórmulas): escribir una por otra es confundirlas. */
const EXPRESSIONS = [
  'ciao',
  'buongiorno',
  'buonasera',
  'buonanotte',
  'arrivederci',
  'a presto',
  'a dopo',
  'a domani',
  'prego',
  'grazie',
  'piacere',
  'scusa',
  'scusi',
  'per favore',
  'salve',
];
const EXPRESSION_WORDS = EXPRESSIONS.map((e) => e.split(' '));

/** La expresión del curso que escribió (con algún tipeo), o null. */
function expressionOf(ws: readonly string[]): string | null {
  const joined = ws.join(' ');
  let best: string | null = null;
  let bestDistance = Infinity;
  for (const expr of EXPRESSION_WORDS) {
    const e = expr.join(' ');
    if (joined === e) return e;
    if (looksLikeTypo(joined.replace(/ /g, ''), e.replace(/ /g, ''))) {
      const d = editDistance(joined, e);
      if (d < bestDistance) {
        best = e;
        bestDistance = d;
      }
    }
  }
  return best;
}

/** Falsos amigos: la palabra italiana, lo que significa y la española a la que se parece. */
export const IT_FALSE_FRIENDS: Readonly<
  Record<string, { means: string; looksLike: string; right?: readonly string[] }>
> = {
  salire: { means: 'subir', looksLike: 'salir', right: ['uscire'] },
  salgo: { means: 'subo', looksLike: 'salgo', right: ['esco'] },
  sale: { means: 'sube', looksLike: 'sale', right: ['esce'] },
  guardare: { means: 'mirar', looksLike: 'guardar', right: ['tenere', 'conservare', 'mettere'] },
  burro: { means: 'mantequilla', looksLike: 'burro', right: ['asino'] },
  caldo: { means: 'calor, caliente', looksLike: 'caldo', right: ['brodo'] },
  camera: { means: 'habitación', looksLike: 'cámara', right: ['macchina fotografica'] },
  largo: { means: 'ancho', looksLike: 'largo', right: ['lungo', 'lunga'] },
  subito: { means: 'enseguida', looksLike: 'súbito' },
  aceto: { means: 'vinagre', looksLike: 'aceite', right: ['olio'] },
  gamba: { means: 'pierna', looksLike: 'gamba' },
  topo: { means: 'ratón', looksLike: 'topo', right: ['talpa'] },
  imbarazzata: { means: 'avergonzada', looksLike: 'embarazada', right: ['incinta'] },
  brutto: { means: 'feo', looksLike: 'bruto' },
  tasca: { means: 'bolsillo', looksLike: 'tasca' },
  esposto: { means: 'expuesto', looksLike: 'esposo', right: ['marito'] },
  lampo: { means: 'relámpago', looksLike: 'lámpara', right: ['lampada'] },
};

// ---------------------------------------------------------------------------------------------
// Ortografía del español aplicada al italiano
// ---------------------------------------------------------------------------------------------

/** Un hábito de la ortografía española y cómo deshacerlo (la palabra esperada guía el cambio). */
interface Habit {
  pattern: string;
  fix(g: string, e: string): string;
}

/** Duplica las consonantes que en la esperada van dobles («mama» → «mamma»). */
function doubled(g: string, e: string): string {
  let out = g;
  for (let i = 0; i < out.length; i++) {
    const c = out[i]!;
    if (!/[bcdfglmnpqrstvz]/.test(c) || out[i + 1] === c) continue;
    const candidate = `${out.slice(0, i + 1)}${c}${out.slice(i + 1)}`;
    if (editDistance(candidate, e) < editDistance(out, e)) out = candidate;
  }
  return out;
}

/** Cambia b por v (o al revés) donde la esperada lo pide. */
function bv(g: string, e: string): string {
  let out = g;
  for (let i = 0; i < out.length; i++) {
    const c = out[i]!;
    if (c !== 'b' && c !== 'v') continue;
    const candidate = `${out.slice(0, i)}${c === 'b' ? 'v' : 'b'}${out.slice(i + 1)}`;
    if (editDistance(candidate, e) < editDistance(out, e)) out = candidate;
  }
  return out;
}

const HABITS: Habit[] = [
  // Diptongo del español: bueno → buono, nuevo → nuovo.
  { pattern: 'it.spanish_leak', fix: (g) => g.replace(/ue/g, 'uo') },
  // «chi/che» del español por «ci/ce» (arrivederchi), y «que/qui/ke/ki» por «che/chi» (perqué).
  {
    pattern: 'it.spelling_c',
    fix: (g, e) => {
      const soft = g.replace(/ch([ie])/g, 'c$1');
      const hard = g.replace(/(?:qu|k)([ieéè])/g, 'ch$1');
      return editDistance(soft, e) <= editDistance(hard, e) ? soft : hard;
    },
  },
  { pattern: 'it.spelling_bv', fix: bv },
  { pattern: 'it.double_consonant', fix: doubled },
  // ñ y «ni» por «gn» (spañolo), «li»/«ll» por «gli» (familia, fillo).
  {
    pattern: 'it.spelling_gn_gli',
    fix: (g) =>
      g
        .replace(/ñ/g, 'gn')
        .replace(/(?<!g)ni(?=[aeiou])/g, 'gn')
        .replace(/(?<!g)l{1,2}i?(?=[aeiou])/g, (m) => (m === 'l' ? m : 'gli')),
  },
];

/** Los hábitos que explican una palabra mal escrita, y qué tan bien la explican. */
function spellingHabits(g: string, e: string): { patterns: string[]; exact: boolean } | null {
  let current = g;
  const patterns: string[] = [];
  for (const h of HABITS) {
    const next = h.fix(current, e);
    if (next !== current && editDistance(next, e) < editDistance(current, e)) {
      patterns.push(h.pattern);
      current = next;
    }
  }
  if (patterns.length === 0) return null;
  const left = editDistance(current, e);
  return left <= (e.length >= 8 ? 2 : 1) ? { patterns, exact: left === 0 } : null;
}

// ---------------------------------------------------------------------------------------------
// Género y artículos
// ---------------------------------------------------------------------------------------------

/** Pares de artículo que sólo cambian el género. */
const GENDER_ARTICLES = new Set([
  'il|la',
  'lo|la',
  'un|una',
  'uno|una',
  'i|le',
  'gli|le',
  'del|della',
  'al|alla',
  'nel|nella',
  'dal|dalla',
  'sul|sulla',
  "l'|la",
  "un'|un",
  "un'|uno",
]);
/** Pares de artículo del mismo género con otra forma (il / lo / l', i / gli…). */
const FORM_ARTICLES = new Set([
  'il|lo',
  "il|l'",
  "lo|l'",
  "la|l'",
  'i|gli',
  'un|uno',
  "una|un'",
  'del|dello',
  'dei|degli',
  'al|allo',
  'ai|agli',
  'nel|nello',
  'nei|negli',
]);
const pairIn = (set: ReadonlySet<string>, a: string, b: string) =>
  set.has(`${a}|${b}`) || set.has(`${b}|${a}`);

const DETERMINERS = new Set([
  'il',
  'lo',
  'la',
  "l'",
  'i',
  'gli',
  'le',
  'un',
  'uno',
  'una',
  "un'",
  'questo',
  'questa',
  'quel',
  'quella',
  'molto',
  'molta',
  'tanto',
  'tanta',
]);

/** ¿La misma palabra con otro género o número de género? («amico» / «amica», «studente» / «studentessa») */
function genderSwap(g: string, e: string): boolean {
  if (g.length < 3 || e.length < 3) return false;
  const swap: Record<string, string> = { o: 'a', a: 'o', i: 'e', e: 'i' };
  if (g.slice(0, -1) === e.slice(0, -1) && swap[g.at(-1)!] === e.at(-1)) return true;
  return e === `${g.slice(0, -1)}essa` || g === `${e.slice(0, -1)}essa`;
}

const POSSESSIVES = new Set([
  'mio',
  'mia',
  'miei',
  'mie',
  'tuo',
  'tua',
  'tuoi',
  'tue',
  'suo',
  'sua',
  'suoi',
  'sue',
  'nostro',
  'nostra',
  'nostri',
  'nostre',
  'vostro',
  'vostra',
  'vostri',
  'vostre',
]);
/** Familiares en singular: con ellos el posesivo va sin artículo («mia sorella»). */
const FAMILY = new Set([
  'madre',
  'padre',
  'sorella',
  'fratello',
  'figlio',
  'figlia',
  'marito',
  'moglie',
  'nonno',
  'nonna',
  'zio',
  'zia',
  'cugino',
  'cugina',
]);
const ARTICLES = new Set(['il', 'lo', 'la', "l'", 'i', 'gli', 'le']);

// ---------------------------------------------------------------------------------------------
// Reglas
// ---------------------------------------------------------------------------------------------

/** El passato prossimo leído en una opción («ho letto»). */
const PASSATO = /^(ho|hai|ha|abbiamo|avete|hanno|sono|sei|è|siamo|siete)\s+(\p{L}+)$/u;

function classify(ctx: RuleContext): { tags: ErrorTag[]; used: Set<AlignOp> } {
  const tags: ErrorTag[] = [];
  const used = new Set<AlignOp>();
  const tag = (op: AlignOp, t: ErrorTag) => {
    tags.push(t);
    used.add(op);
  };
  const choice = ctx.input.response.kind === 'option';
  const { expected, given, ops } = ctx;

  // Elegir el presente donde va el passato prossimo («vedo» por «ho visto»): la opción entera.
  const r = ctx.input.response;
  if (r.kind === 'option') {
    const want = words(ctx.input.expected).join(' ');
    const chose = words(r.value).join(' ');
    if (PASSATO.test(want) && !PASSATO.test(chose)) {
      for (const o of ops) if (o.op !== 'eq') used.add(o);
      return {
        tags: [
          {
            pattern: 'it.passato',
            given: chose,
            expected: want,
            pair: [chose, want],
            confidence: 'high',
          },
        ],
        used,
      };
    }
  }

  for (const [k, o] of ops.entries()) {
    if (used.has(o)) continue;
    if (o.op === 'sub') {
      const { given: g, expected: e } = o;
      const pair = [g, e] as const;
      const before = expected[o.at - 1];
      const after = expected[o.at + 1];
      if ((g === 'lui' && e === 'lei') || (g === 'lei' && e === 'lui')) {
        tag(o, { pattern: 'it.lui_lei', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      if (otherPerson(g, e, before)) {
        tag(o, { pattern: 'it.verb_person', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      // essere por avere (o al revés) delante del participio.
      if (
        ((ESSERE.has(g) && AVERE.has(e)) || (AVERE.has(g) && ESSERE.has(e))) &&
        after !== undefined &&
        isParticiple(after)
      ) {
        tag(o, { pattern: 'it.aux_choice', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      // Con el auxiliar delante (que la persona sí puso), otra forma del verbo en lugar del participio.
      const auxBefore = ops
        .slice(Math.max(0, k - 2), k)
        .some((p) => p.op === 'eq' && AUX.has(p.expected));
      if (auxBefore && isParticiple(e) && !isParticiple(g) && sameVerbAsParticiple(g, e)) {
        tag(o, { pattern: 'it.participle', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      const ff = IT_FALSE_FRIENDS[g];
      if (ff?.right?.includes(e)) {
        tag(o, {
          pattern: 'it.false_friend',
          given: g,
          expected: e,
          pair: [g, ff.looksLike],
          confidence: 'high',
        });
        continue;
      }
      if (SPANISH_ONLY.has(g)) {
        tag(o, { pattern: 'it.spanish_leak', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      if (pairIn(FORM_ARTICLES, g, e)) {
        tag(o, { pattern: 'it.article_form', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      if (
        pairIn(GENDER_ARTICLES, g, e) ||
        (genderSwap(g, e) &&
          before !== undefined &&
          (DETERMINERS.has(before) || ESSERE.has(before) || POSSESSIVES.has(before)))
      ) {
        tag(o, { pattern: 'it.gender', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      if (!choice) {
        const habits = spellingHabits(g, e);
        if (habits) {
          for (const pattern of habits.patterns) {
            tags.push({
              pattern,
              given: g,
              expected: e,
              pair,
              confidence: habits.exact ? 'high' : 'medium',
            });
          }
          used.add(o);
          continue;
        }
      }
    } else if (o.op === 'del') {
      const next = ops[k + 1];
      // Falta el auxiliar y el participio sí está: «parlato» por «ho parlato».
      if (AUX.has(o.expected) && next?.op === 'eq' && isParticiple(next.expected)) {
        tag(o, { pattern: 'it.aux_missing', given: '', expected: o.expected, confidence: 'high' });
        continue;
      }
      // Falta el artículo del posesivo: «mia casa» por «la mia casa».
      const following = expected[o.at + 1];
      const noun = expected[o.at + 2];
      if (
        ARTICLES.has(o.expected) &&
        following !== undefined &&
        POSSESSIVES.has(following) &&
        !(noun !== undefined && FAMILY.has(noun))
      ) {
        tag(o, {
          pattern: 'it.possessive_article',
          given: '',
          expected: o.expected,
          confidence: 'high',
        });
        continue;
      }
    } else if (o.op === 'ins') {
      if (SPANISH_ONLY.has(o.given)) {
        tag(o, { pattern: 'it.spanish_leak', given: o.given, expected: '', confidence: 'high' });
        continue;
      }
      // Artículo de más con un familiar: «la mia sorella» por «mia sorella».
      const i = given.indexOf(o.given);
      if (
        ARTICLES.has(o.given) &&
        POSSESSIVES.has(given[i + 1] ?? '') &&
        FAMILY.has(given[i + 2] ?? '')
      ) {
        tag(o, {
          pattern: 'it.possessive_article',
          given: o.given,
          expected: '',
          confidence: 'high',
        });
      }
    }
  }
  return { tags, used };
}

/** Una expresión del curso escrita en lugar de otra («prego» por «a presto»). */
function wholeAnswer(ctx: RuleContext): ErrorTag[] | null {
  if (ctx.input.response.kind !== 'text') return null;
  const wrote = expressionOf(ctx.given);
  const wanted = expressionOf(ctx.expected);
  if (!wrote || !wanted || wrote === wanted) return null;
  return [
    {
      pattern: 'confusion',
      given: wrote,
      expected: wanted,
      pair: [wrote, wanted],
      confidence: ctx.given.join(' ') === wrote ? 'high' : 'medium',
    },
  ];
}

/** Lo genérico afinado con lo que se sabe del italiano. */
function retag(t: ErrorTag): ErrorTag {
  if (t.pattern === 'vocab_meaning' && t.pair) {
    const word = t.pair[0].toLowerCase().trim();
    const chosen = t.pair[1];
    if ((word === 'lei' && /^él$/i.test(chosen)) || (word === 'lui' && /^ella$/i.test(chosen))) {
      return { ...t, pattern: 'it.lui_lei' };
    }
    if (PASSATO.test(word)) return { ...t, pattern: 'it.passato' };
    if (lemmasOf(word).length > 0) return { ...t, pattern: 'it.verb_person' };
    const ff = IT_FALSE_FRIENDS[word];
    if (ff && words(chosen).join(' ') === words(ff.looksLike).join(' ')) {
      return { ...t, pattern: 'it.false_friend' };
    }
  }
  if (t.pattern === 'confusion' && t.pair) {
    const [a, b] = t.pair;
    if ((a === 'lui' && b === 'lei') || (a === 'lei' && b === 'lui')) {
      return { ...t, pattern: 'it.lui_lei' };
    }
    if (otherPerson(a, b)) return { ...t, pattern: 'it.verb_person' };
  }
  return t;
}

registerRulePack('it', 'es', { classify, wholeAnswer, retag });
