/**
 * Patrones de error del portugués (de Brasil) para hispanohablantes (curso pt<es). Se registra solo al
 * importarse.
 *
 * Al 2026-12-02 no hay errores reales del curso: las reglas salen de lo que el español le hace al
 * portugués, y cada una exige una señal inequívoca:
 * - pt.verb_person: otra persona del mismo verbo («eu é», «nós tem»); los regulares sólo con el sujeto
 *   delante («eu fala»).
 * - pt.gostar_de: gostar sin su «de» («eu gosto chocolate») o armado como «gustar» («me gusta»).
 * - pt.contraction: em/de/a/por + artículo sin contraer («em o», «de a», «en la» por «no», «da»).
 * - pt.gender_es: el artículo con el género del español en una palabra que lo cambia («a leite», «o
 *   viagem»).
 * - pt.gender: el género del artículo o del adjetivo («o casa», «ela é brasileiro»); el adjetivo sólo
 *   con ser/estar, muito o tão delante (detrás de un artículo «o menino / o menina» es otra palabra).
 * - pt.spanish_leak: palabras del español («y», «muy», «pero», «con», «hay»).
 * - pt.spelling_es: la palabra escrita como en español («canción», «ciudad», «mañana», «falan»).
 * - pt.accent: sólo cambia la tilde (e / é, nao / não). Sólo al elegir: escrito, el corrector de la
 *   app perdona las tildes, y el Coach no marca lo que la app dio por bueno.
 * - pt.false_friend: falsos amigos («apelido» no es apellido, «oficina» no es oficina).
 * Las expresiones del curso escritas una por otra («obrigado» por «por favor») son una confusión
 * entre ellas (`confusion`). Quitar el sujeto («falo» / «eu falo»), el artículo delante de un
 * posesivo o de un nombre («meus amigos» / «os meus amigos», «Lucas» / «o Lucas») es portugués válido:
 * se descarta (possibly_valid).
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

const withoutAccents = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').normalize('NFC');

// ---------------------------------------------------------------------------------------------
// Verbos
// ---------------------------------------------------------------------------------------------

/** eu, você/ele/ela, nós, vocês/eles/elas (Brasil: «você» en lugar de «tu»). */
const PERSONS = ['eu', 'você/ele/ela', 'nós', 'vocês/eles/elas'];

/** Tablas de verbos irregulares frecuentes: «verbo tiempo» → formas por persona. */
export const PT_CONJUGATIONS: Readonly<Record<string, readonly string[]>> = {
  'ser present': ['sou', 'é', 'somos', 'são'],
  'estar present': ['estou', 'está', 'estamos', 'estão'],
  'ter present': ['tenho', 'tem', 'temos', 'têm'],
  'ir present': ['vou', 'vai', 'vamos', 'vão'],
  'fazer present': ['faço', 'faz', 'fazemos', 'fazem'],
  'poder present': ['posso', 'pode', 'podemos', 'podem'],
  'querer present': ['quero', 'quer', 'queremos', 'querem'],
  'saber present': ['sei', 'sabe', 'sabemos', 'sabem'],
  'dizer present': ['digo', 'diz', 'dizemos', 'dizem'],
  'vir present': ['venho', 'vem', 'vimos', 'vêm'],
  'dar present': ['dou', 'dá', 'damos', 'dão'],
  'ver present': ['vejo', 'vê', 'vemos', 'veem'],
  'ser preterite': ['fui', 'foi', 'fomos', 'foram'],
  'ter preterite': ['tive', 'teve', 'tivemos', 'tiveram'],
  'estar preterite': ['estive', 'esteve', 'estivemos', 'estiveram'],
  'fazer preterite': ['fiz', 'fez', 'fizemos', 'fizeram'],
};

const tablesOf = (w: string): string[] =>
  Object.entries(PT_CONJUGATIONS)
    .filter(([, forms]) => forms.includes(w))
    .map(([key]) => key);

/** Terminaciones regulares por tiempo y persona. */
const REGULAR: Readonly<Record<string, readonly string[]>> = {
  'ar present': ['o', 'a', 'amos', 'am'],
  'er present': ['o', 'e', 'emos', 'em'],
  'ir present': ['o', 'e', 'imos', 'em'],
  'ar preterite': ['ei', 'ou', 'amos', 'aram'],
  'er preterite': ['i', 'eu', 'emos', 'eram'],
  'ir preterite': ['i', 'iu', 'imos', 'iram'],
};

function regularReadings(w: string): { stem: string; paradigm: string; person: number }[] {
  const out: { stem: string; paradigm: string; person: number }[] = [];
  for (const [paradigm, endings] of Object.entries(REGULAR)) {
    endings.forEach((ending, person) => {
      if (!w.endsWith(ending)) return;
      const stem = w.slice(0, -ending.length);
      if (stem.length >= 3) out.push({ stem, paradigm, person });
    });
  }
  return out;
}

const SUBJECTS = new Set(['eu', 'você', 'ele', 'ela', 'nós', 'vocês', 'eles', 'elas', 'tu']);

/** ¿El sujeto está justo delante (o delante de un «não»)? */
function subjectBefore(expected: readonly string[], at: number): boolean {
  const b = expected[at - 1];
  if (b !== undefined && SUBJECTS.has(b)) return true;
  return b === 'não' && SUBJECTS.has(expected[at - 2] ?? '');
}

/** ¿Otra persona del mismo verbo y tiempo? Los regulares sólo con el sujeto delante. */
function otherPerson(g: string, e: string, withSubject: boolean): boolean {
  if (g === e) return false;
  const te = new Set(tablesOf(e));
  if (tablesOf(g).some((t) => te.has(t))) return true;
  if (!withSubject) return false;
  const re = regularReadings(e);
  return regularReadings(g).some((a) =>
    re.some((b) => a.stem === b.stem && a.paradigm === b.paradigm && a.person !== b.person),
  );
}

/** «eu sou · você/ele/ela é · …» del verbo de alguna de estas formas (para la explicación). */
export function ptConjugationOf(...forms: string[]): string | null {
  for (const f of forms) {
    const [table] = tablesOf(f.toLowerCase());
    if (table) return PT_CONJUGATIONS[table]!.map((x, i) => `${PERSONS[i]} ${x}`).join(' · ');
  }
  return null;
}

const SER_ESTAR = new Set([
  ...PT_CONJUGATIONS['ser present']!,
  ...PT_CONJUGATIONS['estar present']!,
  ...PT_CONJUGATIONS['ser preterite']!,
  ...PT_CONJUGATIONS['estar preterite']!,
  'era',
  'eram',
  'estava',
  'estavam',
  'ficou',
  'fica',
]);

// ---------------------------------------------------------------------------------------------
// gostar de
// ---------------------------------------------------------------------------------------------

const GOSTAR = /^gost/;
/** Lo que va después de gostar: de y sus contracciones. */
const DE_FORMS = new Set([
  'de',
  'do',
  'da',
  'dos',
  'das',
  'dele',
  'dela',
  'deles',
  'delas',
  'disso',
]);
/** «me gusta» / «me gosta»: la construcción del español. */
const GUSTA = /^gust/;

// ---------------------------------------------------------------------------------------------
// Contracciones, artículos y género
// ---------------------------------------------------------------------------------------------

/** em/de/a/por + artículo → contracción (y «en», el «em» del español). */
const CONTRACTIONS: readonly { parts: readonly string[]; into: string }[] = [
  ...(['em', 'en'] as const).flatMap((p) => [
    { parts: [p, 'o'], into: 'no' },
    { parts: [p, 'a'], into: 'na' },
    { parts: [p, 'os'], into: 'nos' },
    { parts: [p, 'as'], into: 'nas' },
    { parts: [p, 'el'], into: 'no' },
    { parts: [p, 'la'], into: 'na' },
    { parts: [p, 'este'], into: 'neste' },
    { parts: [p, 'esta'], into: 'nesta' },
  ]),
  { parts: ['de', 'o'], into: 'do' },
  { parts: ['de', 'a'], into: 'da' },
  { parts: ['de', 'os'], into: 'dos' },
  { parts: ['de', 'as'], into: 'das' },
  { parts: ['de', 'ele'], into: 'dele' },
  { parts: ['de', 'ela'], into: 'dela' },
  { parts: ['de', 'este'], into: 'deste' },
  { parts: ['de', 'esta'], into: 'desta' },
  { parts: ['a', 'o'], into: 'ao' },
  { parts: ['a', 'os'], into: 'aos' },
  { parts: ['a', 'a'], into: 'à' },
  { parts: ['a', 'as'], into: 'às' },
  { parts: ['por', 'o'], into: 'pelo' },
  { parts: ['por', 'a'], into: 'pela' },
  { parts: ['por', 'os'], into: 'pelos' },
  { parts: ['por', 'as'], into: 'pelas' },
];

const GENDER_PAIRS = new Set([
  'o|a',
  'os|as',
  'um|uma',
  'uns|umas',
  'meu|minha',
  'meus|minhas',
  'teu|tua',
  'seu|sua',
  'seus|suas',
  'nosso|nossa',
  'este|esta',
  'esse|essa',
  'aquele|aquela',
  'do|da',
  'dos|das',
  'no|na',
  'nos|nas',
  'ao|à',
  'pelo|pela',
  'muito|muita',
  'todo|toda',
  'outro|outra',
]);
const pairIn = (set: ReadonlySet<string>, a: string, b: string) =>
  set.has(`${a}|${b}`) || set.has(`${b}|${a}`);

/**
 * Palabras con otro género que en español (y su género en portugués): la persona pone el artículo
 * del español.
 */
export const PT_GENDER_ES: Readonly<Record<string, 'm' | 'f'>> = {
  leite: 'm',
  sangue: 'm',
  nariz: 'm',
  mel: 'm',
  costume: 'm',
  legume: 'm',
  viagem: 'f',
  árvore: 'f',
  ponte: 'f',
  dor: 'f',
  cor: 'f',
  mensagem: 'f',
  garagem: 'f',
  paisagem: 'f',
  origem: 'f',
  ordem: 'f',
  equipe: 'f',
  análise: 'f',
  bagagem: 'f',
  passagem: 'f',
};

/** Delante de un ADJETIVO, donde -o/-a sólo puede ser la concordancia. */
const ADJECTIVE_CONTEXT = new Set([...SER_ESTAR, 'muito', 'muita', 'tão', 'mais', 'menos']);

/** ¿El mismo adjetivo en otro género? («brasileiro» / «brasileira», «inglês» / «inglesa») */
function genderSwap(g: string, e: string): boolean {
  const a = withoutAccents(g);
  const b = withoutAccents(e);
  if (a === b || a.length < 3 || b.length < 3) return false;
  const swap = (x: string, y: string) =>
    (x.endsWith('o') && `${x.slice(0, -1)}a` === y) ||
    (x.endsWith('os') && `${x.slice(0, -2)}as` === y) ||
    (x.endsWith('ao') && `${x.slice(0, -2)}a` === y) ||
    (x.endsWith('es') && `${x.slice(0, -2)}esa` === y) ||
    (/[lr]$/.test(x) && `${x}a` === y);
  return swap(a, b) || swap(b, a);
}

const isVerbForm = (w: string) => tablesOf(w).length > 0;

/** Verbos en tercera persona: ahí el sujeto (ella, la casa, Lucas) dice el género del adjetivo. */
const THIRD_PERSON = new Set([
  'é',
  'está',
  'são',
  'estão',
  'era',
  'eram',
  'foi',
  'foram',
  'estava',
  'estavam',
  'fica',
  'ficou',
  'ficam',
]);
const SECOND_PERSON = new Set(['você', 'vocês', 'tu']);
/** Palabras que concuerdan con quien habla o con quien escucha («obrigado» / «obrigada», «bem-vindo» / «bem-vinda»). */
const SPEAKER_WORDS = /^obrigad[oa]s?$|^bem-vind[oa]s?$/;

/**
 * ¿El género de este adjetivo depende de quién habla o a quién se habla? Entonces las dos formas
 * pueden valer y no se afirma nada. Sólo con un sujeto en tercera persona se sabe el género.
 */
function genderUnknown(g: string, e: string, expected: readonly string[], at: number): boolean {
  if (!genderSwap(g, e)) return false;
  if (SPEAKER_WORDS.test(e)) return true;
  if (!ADJECTIVE_CONTEXT.has(expected[at - 1] ?? '')) return false;
  // El ser/estar más cercano hacia atrás («ela é muito alta»).
  for (let i = at - 1; i >= Math.max(0, at - 3); i--) {
    const w = expected[i]!;
    if (SER_ESTAR.has(w)) return !THIRD_PERSON.has(w) || expected.some((x) => SECOND_PERSON.has(x));
  }
  return true;
}

/** Dos formas del mismo verbo (tabla, regulares o infinitivo). */
function sameVerb(g: string, e: string): boolean {
  if (g === e) return false;
  const te = new Set(tablesOf(e).map((t) => t.split(' ')[0]));
  if (tablesOf(g).some((t) => te.has(t.split(' ')[0]))) return true;
  const stems = (w: string) => {
    const out = new Set(regularReadings(w).map((r) => r.stem));
    const inf = /^(.{3,})(ar|er|ir)$/.exec(w);
    if (inf) out.add(inf[1]!);
    return out;
  };
  const se = stems(e);
  return [...stems(g)].some((x) => se.has(x));
}

// ---------------------------------------------------------------------------------------------
// El español que se cuela, falsos amigos y expresiones
// ---------------------------------------------------------------------------------------------

/** Palabras del español que no existen en portugués («no», «que», «me», «a» sí existen). */
const SPANISH_ONLY = new Set([
  'y',
  'el',
  'los',
  'las',
  'la',
  'lo',
  'le',
  'del',
  'al',
  'muy',
  'pero',
  'con',
  'yo',
  'soy',
  'eres',
  'es',
  'son',
  'estoy',
  'una',
  'un',
  'hay',
  'también',
  'hola',
  'gracias',
  'bueno',
  'buena',
  'mucho',
  'mucha',
  'hoy',
  'ahora',
  'donde',
  'dónde',
  'cuando',
  'entonces',
  'usted',
  'ustedes',
  'nosotros',
  'ellos',
  'ellas',
  'ella',
  'él',
  'mi',
  'mis',
  'su',
  'sus',
  'tengo',
  'tiene',
  'quiero',
  'puedo',
  'en',
  'llamo',
  'llama',
]);

/** Falso amigo: la palabra portuguesa (como raíz), lo que significa, la española a la que se parece,
 * y lo que se esperaba en su lugar. */
export interface PtFalseFriend {
  word: string;
  given: RegExp;
  means: string;
  looksLike: string;
  right: RegExp;
  rightShow: string;
}

export const PT_FALSE_FRIENDS: readonly PtFalseFriend[] = [
  {
    word: 'apelido',
    given: /^apelidos?$/,
    means: 'apodo',
    looksLike: 'apellido',
    right: /^sobrenomes?$/,
    rightShow: 'sobrenome',
  },
  {
    word: 'oficina',
    given: /^oficinas?$/,
    means: 'taller mecánico',
    looksLike: 'oficina',
    right: /^escrit[oó]rios?$/,
    rightShow: 'escritório',
  },
  {
    word: 'cena',
    given: /^cenas?$/,
    means: 'escena',
    looksLike: 'cena',
    right: /^jantar(es)?$/,
    rightShow: 'jantar',
  },
  {
    word: 'vaso',
    given: /^vasos?$/,
    means: 'maceta o inodoro',
    looksLike: 'vaso',
    right: /^copos?$/,
    rightShow: 'copo',
  },
  {
    word: 'largo',
    given: /^larg[oa]s?$/,
    means: 'ancho',
    looksLike: 'largo',
    right: /^(comprid|long)[oa]s?$/,
    rightShow: 'comprido',
  },
  {
    word: 'esquisito',
    given: /^esquisit[oa]s?$/,
    means: 'raro',
    looksLike: 'exquisito',
    right: /^(delicios|gostos)[oa]s?$/,
    rightShow: 'delicioso / gostoso',
  },
  {
    word: 'borracha',
    given: /^borrachas?$/,
    means: 'goma de borrar',
    looksLike: 'borracha',
    right: /^b[eê]bad[oa]s?$/,
    rightShow: 'bêbada',
  },
  {
    word: 'propina',
    given: /^propinas?$/,
    means: 'soborno',
    looksLike: 'propina',
    right: /^gorjetas?$/,
    rightShow: 'gorjeta',
  },
  {
    word: 'acordar',
    given: /^acord/,
    means: 'despertar',
    looksLike: 'acordar(se)',
    right: /^lembr/,
    rightShow: 'lembrar',
  },
  {
    word: 'brincar',
    given: /^brinc/,
    means: 'jugar (los niños)',
    looksLike: 'brincar',
    right: /^pul/,
    rightShow: 'pular',
  },
  {
    word: 'rato',
    given: /^ratos?$/,
    means: 'ratón',
    looksLike: 'rato',
    right: /^(momentos?|pouco)$/,
    rightShow: 'momento',
  },
  {
    word: 'logo',
    given: /^logo$/,
    means: 'enseguida',
    looksLike: 'luego',
    right: /^depois$/,
    rightShow: 'depois',
  },
  {
    word: 'polvo',
    given: /^polvos?$/,
    means: 'pulpo',
    looksLike: 'polvo',
    right: /^p[oó]$/,
    rightShow: 'pó',
  },
];

export const falseFriendOf = (w: string): PtFalseFriend | undefined =>
  PT_FALSE_FRIENDS.find((f) => f.given.test(w));

/** Expresiones del curso (saludos y fórmulas). */
export const PT_EXPRESSIONS = [
  'oi',
  'olá',
  'tchau',
  'bom dia',
  'boa tarde',
  'boa noite',
  'obrigado',
  'obrigada',
  'muito obrigado',
  'muito obrigada',
  'por favor',
  'de nada',
  'desculpa',
  'desculpe',
  'com licença',
  'prazer',
  'muito prazer',
  'até logo',
  'até amanhã',
  'até mais',
  'tudo bem',
  'bem-vindo',
  'bem-vinda',
];
const EXPRESSION_WORDS = PT_EXPRESSIONS.map((e) => words(e, 'pt'));

/** La expresión del curso dentro de una frase (exacta, sin tildes o con un tipeo), y dónde está. */
function findExpression(
  ws: readonly string[],
  fuzzy: boolean,
): { expr: string; start: number; len: number } | null {
  let best: { expr: string; start: number; len: number; d: number } | null = null;
  EXPRESSION_WORDS.forEach((expr, k) => {
    for (let i = 0; i + expr.length <= ws.length; i++) {
      const chunk = ws.slice(i, i + expr.length).join(' ');
      const target = expr.join(' ');
      const exact = chunk === target;
      const close =
        fuzzy &&
        (withoutAccents(chunk) === withoutAccents(target) ||
          (target.length >= 5 && looksLikeTypo(chunk, target)));
      if (!exact && !close) continue;
      const d = exact ? 0 : editDistance(chunk, target);
      // La más larga primero («muito obrigado» antes que «obrigado»), después la más parecida.
      if (!best || expr.length > best.len || (expr.length === best.len && d < best.d)) {
        best = { expr: PT_EXPRESSIONS[k]!, start: i, len: expr.length, d };
      }
    }
  });
  return best;
}

const containsExpression = (ws: readonly string[], expr: string) =>
  ` ${ws.join(' ')} `.includes(` ${words(expr, 'pt').join(' ')} `);

// ---------------------------------------------------------------------------------------------
// Ortografía con hábitos del español
// ---------------------------------------------------------------------------------------------

/** Cambios del español al portugués; se aplica cada uno sólo si acerca la palabra a la esperada. */
const SPANISH_TO_PT: readonly [RegExp, string][] = [
  [/ñ/g, 'nh'],
  [/ll/g, 'lh'],
  [/ciones$/, 'ções'],
  [/ción$|cion$/, 'ção'],
  [/siones$/, 'sões'],
  [/sión$|sion$/, 'são'],
  [/dad$/, 'dade'],
  [/iud/, 'id'],
  [/j/g, 'lh'],
  [/bles$/, 'veis'],
  [/ble$/, 'vel'],
  [/ón$|on$/, 'ão'],
  [/an$/, 'am'],
  [/z/g, 'ç'],
  [/ue/g, 'o'],
  [/ie/g, 'e'],
];

function spanishSpelling(g: string, e: string): 'high' | 'medium' | null {
  const dist = (x: string) => editDistance(withoutAccents(x), withoutAccents(e));
  let out = g;
  for (const [re, to] of SPANISH_TO_PT) {
    const next = out.replace(re, to);
    if (next !== out && dist(next) < dist(out)) out = next;
  }
  if (out === g) return null;
  if (dist(out) === 0) return 'high';
  return e.length >= 8 && dist(out) <= 1 ? 'medium' : null;
}

// ---------------------------------------------------------------------------------------------
// Reglas
// ---------------------------------------------------------------------------------------------

function classify(ctx: RuleContext): { tags: ErrorTag[]; used: Set<AlignOp> } {
  const tags: ErrorTag[] = [];
  const used = new Set<AlignOp>();
  const tag = (op: AlignOp | AlignOp[], t: ErrorTag | null) => {
    if (t) tags.push(t);
    for (const o of Array.isArray(op) ? op : [op]) used.add(o);
  };
  const choice = ctx.input.response.kind === 'option';
  const { expected, given, ops } = ctx;
  const nonEq = ops.filter((o) => o.op !== 'eq');
  const touching = (test: (w: string) => boolean) =>
    nonEq.filter(
      (o) =>
        !used.has(o) && ((o.op !== 'del' && test(o.given)) || (o.op !== 'ins' && test(o.expected))),
    );
  /** Las operaciones entre la primera y la última de `list` (lo que queda en el medio también). */
  const span = (list: AlignOp[]) => {
    const idx = list.map((o) => ops.indexOf(o)).sort((a, b) => a - b);
    return ops.slice(idx[0], idx.at(-1)! + 1).filter((o) => o.op !== 'eq' && !used.has(o));
  };

  // gostar sin «de», o armado como «gustar» («me gusta», «me gosta»).
  const gi = expected.findIndex((w) => GOSTAR.test(w));
  // El «de» justo después, o con una palabra en el medio («gosta muito de dançar»).
  const di = [gi + 1, gi + 2].find((i) => gi >= 0 && DE_FORMS.has(expected[i] ?? ''));
  if (gi >= 0 && di !== undefined) {
    const de = expected[di]!;
    const at = given.findIndex((w) => GOSTAR.test(w) || GUSTA.test(w));
    // Si puso algún «de» («gosta de rio» por «gosta do Rio»), el «de» no es lo que falló.
    const wroteDe = DE_FORMS.has(given[at + 1] ?? '') || DE_FORMS.has(given[at + 2] ?? '');
    if (at >= 0 && !wroteDe) {
      const spanishWay = GUSTA.test(given[at]!) || given[at - 1] === 'me';
      // Sin «de» o con «de» cambiado por un artículo («gosto o futebol»).
      const near = nonEq.filter(
        (o) =>
          !used.has(o) &&
          ((o.op === 'del' && (o.at === di || o.at === gi - 1)) ||
            (o.op === 'sub' && (o.at === di || o.at === gi || o.at === gi - 1)) ||
            (o.op === 'ins' &&
              (o.at === gi || o.at === gi + 1) &&
              ['me', 'o', 'a', 'os', 'as'].includes(o.given))),
      );
      const missingDe = near.some((o) => (o.op === 'del' || o.op === 'sub') && o.expected === de);
      if (near.length > 0 && (missingDe || spanishWay)) {
        // Lo que escribió alrededor del verbo: «me gusta», «gosto o» (sin la palabra que sigue).
        const phrase = [
          ...(given[at - 1] === 'me' ? ['me'] : []),
          given[at]!,
          ...(ARTICLES.has(given[at + 1] ?? '') ? [given[at + 1]!] : []),
        ];
        tag(span(near), {
          pattern: 'pt.gostar_de',
          given: phrase.join(' '),
          expected: `${expected[gi]} ${de}`,
          pair: [phrase.join(' '), `${expected[gi]} ${de}`],
          confidence: 'high',
        });
      }
    }
  }

  // «em o» por «no», «de a» por «da», «en la» por «na».
  const givenText = ` ${given.join(' ')} `;
  for (const c of CONTRACTIONS) {
    const parts = c.parts.join(' ');
    if (givenText.includes(` ${parts} `) && expected.includes(c.into)) {
      const ops_ = touching((w) => c.parts.includes(w) || w === c.into);
      if (ops_.length > 0) {
        tag(span(ops_), {
          pattern: 'pt.contraction',
          given: parts,
          expected: c.into,
          pair: [parts, c.into],
          confidence: 'high',
        });
      }
    }
  }

  // Falsos amigos (también con lo correcto de varias palabras).
  for (const w of given) {
    const ff = falseFriendOf(w);
    if (!ff || expected.includes(w) || !expected.some((x) => ff.right.test(x))) continue;
    const ops_ = touching((x) => x === w || ff.right.test(x));
    if (ops_.length === 0) continue;
    tag(span(ops_), {
      pattern: 'pt.false_friend',
      given: w,
      expected: expected.filter((x) => ff.right.test(x)).join(' '),
      pair: [ff.word, ff.looksLike],
      confidence: 'high',
    });
  }

  for (const o of ops) {
    if (used.has(o)) continue;
    if (o.op === 'sub') {
      const { given: g, expected: e } = o;
      const pair = [g, e] as const;
      const before = expected[o.at - 1];
      const after = expected[o.at + 1];

      // Sólo la tilde: al elegir, es el patrón; escrito, la app ya lo perdona (no se cuenta).
      if (withoutAccents(g) === withoutAccents(e)) {
        tag(
          o,
          choice ? { pattern: 'pt.accent', given: g, expected: e, pair, confidence: 'high' } : null,
        );
        continue;
      }
      if (otherPerson(g, e, subjectBefore(expected, o.at))) {
        tag(o, { pattern: 'pt.verb_person', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      // «Estoy cansada», «você é brasileira?»: el género depende de quién habla; las dos valen.
      if (genderUnknown(g, e, expected, o.at)) {
        tag(o, null);
        continue;
      }
      if (pairIn(GENDER_PAIRS, g, e)) {
        const differs = after !== undefined && PT_GENDER_ES[after] !== undefined;
        tag(o, {
          pattern: differs ? 'pt.gender_es' : 'pt.gender',
          given: differs ? `${g} ${after}` : g,
          expected: differs ? `${e} ${after}` : e,
          pair: differs ? [`${g} ${after}`, `${e} ${after}`] : pair,
          confidence: 'high',
        });
        continue;
      }
      if (
        genderSwap(g, e) &&
        before !== undefined &&
        ADJECTIVE_CONTEXT.has(before) &&
        !isVerbForm(g) &&
        !isVerbForm(e)
      ) {
        tag(o, { pattern: 'pt.gender', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      // «no» existe en portugués (em + o), pero por «não» es el español.
      if (SPANISH_ONLY.has(g) || (g === 'no' && e === 'não')) {
        tag(o, { pattern: 'pt.spanish_leak', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      if (!choice) {
        // En un nombre propio, sólo si la corrección es exacta («España» → «Espanha»).
        const spelled = spanishSpelling(g, e);
        if (spelled && (spelled === 'high' || !ctx.properNouns.has(e))) {
          tag(o, { pattern: 'pt.spelling_es', given: g, expected: e, pair, confidence: spelled });
          continue;
        }
      }
      // Otra forma del mismo verbo («falo» / «fala») u otra palabra en otro género («menina» /
      // «menino»): no es un tipeo, pero tampoco se puede decir qué regla falló.
      if (!choice && (sameVerb(g, e) || genderSwap(g, e))) {
        tag(o, { pattern: 'confusion', given: g, expected: e, pair, confidence: 'medium' });
        continue;
      }
    } else if (o.op === 'ins') {
      if (SPANISH_ONLY.has(o.given)) {
        tag(o, { pattern: 'pt.spanish_leak', given: o.given, expected: '', confidence: 'high' });
      }
    }
  }
  return { tags, used };
}

/** Una expresión del curso escrita en lugar de otra («obrigado» por «por favor»). */
function wholeAnswer(ctx: RuleContext): ErrorTag[] | null {
  if (ctx.input.response.kind !== 'text') return null;
  const wanted = findExpression(ctx.expected, false);
  const wrote = findExpression(ctx.given, true);
  if (!wanted || !wrote || wanted.expr === wrote.expr) return null;
  // La que escribió no puede estar también en lo esperado («oi, bom dia»).
  if (containsExpression(ctx.expected, wrote.expr)) return null;
  // «obrigado» / «obrigada» es la misma expresión (cambia quién habla), no una confusión.
  if (
    withoutAccents(wrote.expr).replace(/a$/, 'o') === withoutAccents(wanted.expr).replace(/a$/, 'o')
  )
    return null;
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

/** Lo esperado es una expresión entera y no escribió ninguna: no la recordaba. */
function ignore(ctx: RuleContext): IgnoreReason | null {
  if (ctx.input.response.kind !== 'text') return null;
  // Escribió en español («yo soy de Lima»): se parece, pero es otra frase.
  const spanish = ctx.given.filter((w) => SPANISH_ONLY.has(w)).length;
  if (ctx.given.length >= 3 && spanish * 2 > ctx.given.length) return 'off_target';
  const wanted = findExpression(ctx.expected, false);
  if (!wanted || wanted.len !== ctx.expected.length) return null;
  return findExpression(ctx.given, true) ? null : 'off_target';
}

const POSSESSIVES = new Set([
  'meu',
  'minha',
  'meus',
  'minhas',
  'seu',
  'sua',
  'seus',
  'suas',
  'nosso',
  'nossa',
  'nossos',
  'nossas',
  'teu',
  'tua',
]);
const ARTICLES = new Set(['o', 'a', 'os', 'as']);

/**
 * Portugués válido que la respuesta esperada no cubre: el sujeto que se quita o se pone, o el artículo
 * delante de un posesivo o de un nombre («meus amigos» / «os meus amigos», «Lucas» / «o Lucas»).
 */
function possiblyValid(ctx: RuleContext): boolean {
  const nonEq = ctx.ops.filter((o) => o.op !== 'eq');
  if (nonEq.length === 0) return false;
  return nonEq.every((o) => {
    const k = ctx.ops.indexOf(o);
    const next = ctx.ops[k + 1];
    const nextWord = next ? (next.op === 'del' ? next.expected : next.given) : undefined;
    if (o.op === 'del') {
      if (SUBJECTS.has(o.expected)) return true;
      const word = ctx.expected[o.at + 1] ?? '';
      return ARTICLES.has(o.expected) && (POSSESSIVES.has(word) || ctx.properNouns.has(word));
    }
    if (o.op === 'sub') return genderUnknown(o.given, o.expected, ctx.expected, o.at);
    if (o.op === 'ins') {
      if (SUBJECTS.has(o.given)) return true;
      return (
        ARTICLES.has(o.given) &&
        nextWord !== undefined &&
        (POSSESSIVES.has(nextWord) || ctx.properNouns.has(nextWord))
      );
    }
    return false;
  });
}

/** Lo genérico afinado con lo que se sabe del portugués. */
function retag(t: ErrorTag): ErrorTag {
  if (t.pattern === 'vocab_meaning' && t.pair) {
    const [word, chosen] = t.pair.map((x) => x.toLowerCase().trim()) as [string, string];
    const ff = falseFriendOf(word);
    if (ff && withoutAccents(chosen) === withoutAccents(ff.looksLike.replace(/\(.*\)/, ''))) {
      return { ...t, pattern: 'pt.false_friend', pair: [ff.word, ff.looksLike] };
    }
    if (tablesOf(word).length > 0) return { ...t, pattern: 'pt.verb_person' };
  }
  if (t.pattern === 'confusion' && t.pair && otherPerson(t.pair[0], t.pair[1], false)) {
    return { ...t, pattern: 'pt.verb_person' };
  }
  return t;
}

registerRulePack('pt', 'es', { classify, wholeAnswer, ignore, retag, possiblyValid });
