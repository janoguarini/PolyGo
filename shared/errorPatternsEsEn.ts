/**
 * Patrones de error del español para angloparlantes (curso es<en). Se registra solo al importarse.
 *
 * Hay un solo error real todavía (shared/__tests__/fixtures/errorPatternsRealEs.ts: «gracias» por
 * «por favor»); el resto sale de lo que el inglés le hace al español, y cada regla exige una señal
 * inequívoca:
 * - es.ser_estar: una forma de ser por una de estar o al revés («es cansada» por «está cansada»).
 * - es.gender: el género del artículo o del adjetivo («el casa», «la casa es blanco»); el adjetivo
 *   sólo con muy, tan o ser/estar delante (así «hablo / habla» nunca pasa por género, ni «el niña»
 *   por «el niño», que es otra palabra).
 * - es.por_para: por en lugar de para o al revés.
 * - es.subjunctive: después de «quiero que», «espero que», «ojalá», «para que»… va el subjuntivo
 *   («quiero que vienes» por «quiero que vengas»).
 * - es.past_aspect: pretérito por imperfecto o al revés, sólo con verbos de acción y una marca fuerte que
 *   lo decide («ayer», «anoche», «de repente» / «todos los días», «de niño»…). Con verbos de estado
 *   («ayer estaba cansado») o marcas débiles («el año pasado», «siempre») valen los dos: no se afirma.
 * - es.verb_person: otra persona del mismo verbo («tú es», «nosotros tiene»); los regulares sólo con el
 *   sujeto delante («yo habla»).
 * - es.gustar: «gustar» al revés («yo gusto el café» por «me gusta el café») o sin concordar con lo que
 *   gusta («me gusta los perros»).
 * - es.article: el artículo que falta («me gusta café») o el «un» de más con una profesión («soy un
 *   profesor»).
 * - es.false_friend: falsos amigos («embarazada» por «avergonzada», «librería» por «biblioteca»).
 * - es.english_leak: palabras del inglés («and», «the», «very»).
 * - es.accent: sólo cambia la tilde (si / sí, tu / tú, el / él, esta / está). Sólo al elegir: escrito,
 *   el corrector de la app perdona las tildes, y el Coach no puede marcar lo que la app dio por bueno.
 * - es.spelling_english: la palabra escrita como en inglés («photo», «professor», «information»).
 * Las expresiones del curso escritas una por otra («gracias» por «por favor») son una confusión entre
 * ellas (`confusion`). Quitar el sujeto («hablo» por «yo hablo») o mover una expresión de tiempo es
 * español válido: se descarta (possibly_valid).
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

/** yo, tú, él/ella, nosotros, ellos/ellas (español de Latinoamérica: sin vosotros). */
const PERSONS = ['yo', 'tú', 'él/ella', 'nosotros', 'ellos/ellas'];

/** Tablas de verbos irregulares frecuentes: «verbo tiempo» → formas por persona. */
export const ES_CONJUGATIONS: Readonly<Record<string, readonly string[]>> = {
  'ser present': ['soy', 'eres', 'es', 'somos', 'son'],
  'estar present': ['estoy', 'estás', 'está', 'estamos', 'están'],
  'tener present': ['tengo', 'tienes', 'tiene', 'tenemos', 'tienen'],
  'ir present': ['voy', 'vas', 'va', 'vamos', 'van'],
  'hacer present': ['hago', 'haces', 'hace', 'hacemos', 'hacen'],
  'poder present': ['puedo', 'puedes', 'puede', 'podemos', 'pueden'],
  'querer present': ['quiero', 'quieres', 'quiere', 'queremos', 'quieren'],
  'venir present': ['vengo', 'vienes', 'viene', 'venimos', 'vienen'],
  'decir present': ['digo', 'dices', 'dice', 'decimos', 'dicen'],
  'saber present': ['sé', 'sabes', 'sabe', 'sabemos', 'saben'],
  'salir present': ['salgo', 'sales', 'sale', 'salimos', 'salen'],
  'poner present': ['pongo', 'pones', 'pone', 'ponemos', 'ponen'],
  'conocer present': ['conozco', 'conoces', 'conoce', 'conocemos', 'conocen'],
  'jugar present': ['juego', 'juegas', 'juega', 'jugamos', 'juegan'],
  'dormir present': ['duermo', 'duermes', 'duerme', 'dormimos', 'duermen'],
  'preferir present': ['prefiero', 'prefieres', 'prefiere', 'preferimos', 'prefieren'],
  'pedir present': ['pido', 'pides', 'pide', 'pedimos', 'piden'],
  'ser preterite': ['fui', 'fuiste', 'fue', 'fuimos', 'fueron'],
  'tener preterite': ['tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvieron'],
  'estar preterite': ['estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvieron'],
  'hacer preterite': ['hice', 'hiciste', 'hizo', 'hicimos', 'hicieron'],
  'poder preterite': ['pude', 'pudiste', 'pudo', 'pudimos', 'pudieron'],
  'querer preterite': ['quise', 'quisiste', 'quiso', 'quisimos', 'quisieron'],
  'venir preterite': ['vine', 'viniste', 'vino', 'vinimos', 'vinieron'],
  'decir preterite': ['dije', 'dijiste', 'dijo', 'dijimos', 'dijeron'],
  'ver preterite': ['vi', 'viste', 'vio', 'vimos', 'vieron'],
  'ser imperfect': ['era', 'eras', 'era', 'éramos', 'eran'],
  'ir imperfect': ['iba', 'ibas', 'iba', 'íbamos', 'iban'],
  'ver imperfect': ['veía', 'veías', 'veía', 'veíamos', 'veían'],
};

/** «ir» comparte el pretérito con «ser» (fui, fue…). */
const PRETERITE_ALSO: Readonly<Record<string, string>> = { 'ser preterite': 'ir' };

/**
 * Las tablas de una forma. En lo que ESCRIBIÓ la persona (loose), «esta», «estas», «estan» sin tilde
 * cuentan como estar; en lo esperado (bien escrito) «esta» es el demostrativo.
 */
function tablesOf(w: string, loose = false): string[] {
  const form = loose && /^est(a|as|an)$/.test(w) ? w.replace(/a(s|n)?$/, 'á$1') : w;
  return Object.entries(ES_CONJUGATIONS)
    .filter(([, forms]) => forms.includes(form))
    .map(([key]) => key);
}
const lemmaOf = (table: string) => table.split(' ')[0]!;
const tenseOf = (table: string) => table.split(' ')[1]!;

/** Las formas regulares por tiempo: terminación por persona. */
const REGULAR: Readonly<Record<string, readonly string[]>> = {
  'ar present': ['o', 'as', 'a', 'amos', 'an'],
  'er present': ['o', 'es', 'e', 'emos', 'en'],
  'ir present': ['o', 'es', 'e', 'imos', 'en'],
  'ar preterite': ['é', 'aste', 'ó', 'amos', 'aron'],
  'erir preterite': ['í', 'iste', 'ió', 'imos', 'ieron'],
  'ar imperfect': ['aba', 'abas', 'aba', 'ábamos', 'aban'],
  'erir imperfect': ['ía', 'ías', 'ía', 'íamos', 'ían'],
};

/** Raíz + paradigma + persona de una forma regular (todas las lecturas posibles). */
function regularReadings(w: string): { stem: string; paradigm: string; person: number }[] {
  const out: { stem: string; paradigm: string; person: number }[] = [];
  for (const [paradigm, endings] of Object.entries(REGULAR)) {
    endings.forEach((ending, person) => {
      if (!w.endsWith(ending)) return;
      let stem = w.slice(0, -ending.length);
      // «jugué», «busqué», «empecé»: la raíz se escribe distinto sólo delante de la é.
      if (paradigm === 'ar preterite' && ending === 'é') {
        stem = /qu$/.test(stem)
          ? stem.replace(/qu$/, 'c')
          : stem.replace(/gu$/, 'g').replace(/c$/, 'z');
      }
      if (stem.length >= 3) out.push({ stem, paradigm, person });
    });
  }
  return out;
}

const SUBJECTS = new Set([
  'yo',
  'tú',
  'él',
  'ella',
  'usted',
  'nosotros',
  'nosotras',
  'ellos',
  'ellas',
  'ustedes',
]);

/** ¿El sujeto está justo delante (o delante de un «no»)? */
function subjectBefore(expected: readonly string[], at: number): boolean {
  const b = expected[at - 1];
  if (b !== undefined && SUBJECTS.has(b)) return true;
  return b === 'no' && SUBJECTS.has(expected[at - 2] ?? '');
}

/** ¿Otra persona del mismo verbo y tiempo? Los regulares sólo con el sujeto delante. */
function otherPerson(g: string, e: string, withSubject: boolean): boolean {
  if (g === e) return false;
  const te = new Set(tablesOf(e));
  if (tablesOf(g, true).some((t) => te.has(t))) return true;
  if (!withSubject) return false;
  const re = regularReadings(e);
  return regularReadings(g).some((a) =>
    re.some((b) => a.stem === b.stem && a.paradigm === b.paradigm && a.person !== b.person),
  );
}

/** «verbo tiempo» de las formas irregulares y regulares (sin persona): para comparar tiempos. */
function tensesOf(w: string): { verb: string; tense: string }[] {
  // Misma clave que los regulares (raíz-conjugación): «tuve» y «tenía» son los dos «ten-erir».
  const key = (lemma: string) => `${lemma.slice(0, -2)}-${lemma.endsWith('ar') ? 'ar' : 'erir'}`;
  const out = tablesOf(w).flatMap((t) => {
    const main = { verb: key(lemmaOf(t)), tense: tenseOf(t) };
    const also = PRETERITE_ALSO[t];
    return also ? [main, { verb: key(also), tense: tenseOf(t) }] : [main];
  });
  for (const r of regularReadings(w)) {
    out.push({ verb: `${r.stem}-${r.paradigm.split(' ')[0]}`, tense: r.paradigm.split(' ')[1]! });
  }
  return out;
}

/** ¿Pretérito por imperfecto (o al revés) del mismo verbo? El tiempo que se esperaba y el verbo. */
function aspectSwap(
  g: string,
  e: string,
): { tense: 'preterite' | 'imperfect'; verb: string } | null {
  const tg = tensesOf(g);
  for (const b of tensesOf(e)) {
    if (b.tense !== 'preterite' && b.tense !== 'imperfect') continue;
    const other = b.tense === 'preterite' ? 'imperfect' : 'preterite';
    // Regulares: la raíz es la misma en los dos tiempos (habl-é / habl-aba).
    if (tg.some((a) => a.tense === other && a.verb === b.verb)) {
      // «hablamos» también es presente: si g puede ser el mismo tiempo, no es este error.
      if (!tg.some((a) => a.tense === b.tense && a.verb === b.verb)) {
        return { tense: b.tense, verb: b.verb };
      }
    }
  }
  return null;
}

/**
 * Pretérito / imperfecto: 'tag' si la frase lo decide (verbo de acción, marca fuerte, una sola
 * oración); 'doubtful' si los dos tiempos pueden valer («ayer tenía fiebre», «comía una pizza»): no
 * se afirma nada; null si no es este cambio.
 */
function aspectVerdict(
  g: string,
  e: string,
  expected: readonly string[],
): 'tag' | 'doubtful' | null {
  const swap = aspectSwap(g, e);
  if (!swap) return null;
  // Verbos de estado: «ayer estaba cansado», «de niño fui feliz» también valen.
  if (STATE_VERBS.has(swap.verb)) return 'doubtful';
  const text = expected.join(' ');
  const wanted = swap.tense === 'preterite' ? PRETERITE_MARKERS : IMPERFECT_MARKERS;
  const other = swap.tense === 'preterite' ? IMPERFECT_MARKERS : PRETERITE_MARKERS;
  if (!hasMarker(text, wanted) || hasMarker(text, other)) return 'doubtful';
  // «Ayer caminaba por el parque cuando…»: con otra oración, el imperfecto de fondo vale.
  if (swap.tense === 'preterite' && /(^| )(cuando|mientras)( |$)/.test(text)) return 'doubtful';
  return 'tag';
}

/** Verbos de estado (clave raíz-conjugación): con ellos los dos tiempos suelen valer. */
const STATE_VERBS = new Set([
  's-erir',
  'est-ar',
  'ten-erir',
  'quer-erir',
  'pod-erir',
  'sab-erir',
  'conoc-erir',
  'hab-erir',
  'hac-erir',
  'viv-erir',
  'gust-ar',
]);

/**
 * Marcas de tiempo que deciden entre pretérito e imperfecto. Sólo las fuertes: «el año pasado» o
 * «siempre» admiten los dos tiempos («el año pasado vivía en Lima», «siempre fui tímido»).
 */
const PRETERITE_MARKERS = ['ayer', 'anoche', 'anteayer', 'de repente'];
const IMPERFECT_MARKERS = [
  'todos los días',
  'todas las semanas',
  'todos los veranos',
  'cada día',
  'cada semana',
  'cada verano',
  'de niño',
  'de niña',
  'de pequeño',
  'de pequeña',
  'cuando era',
  'normalmente',
  'a menudo',
];
const hasMarker = (text: string, markers: readonly string[]) =>
  markers.some((m) => ` ${text} `.includes(` ${m}`));

// Subjuntivo ----------------------------------------------------------------------------------

/** Subjuntivos irregulares → su verbo. */
const IRREGULAR_SUBJUNCTIVE: Record<string, string> = {};
for (const [verb, forms] of Object.entries({
  ser: ['sea', 'seas', 'seamos', 'sean'],
  estar: ['esté', 'estés', 'estemos', 'estén'],
  tener: ['tenga', 'tengas', 'tengamos', 'tengan'],
  ir: ['vaya', 'vayas', 'vayamos', 'vayan'],
  hacer: ['haga', 'hagas', 'hagamos', 'hagan'],
  poder: ['pueda', 'puedas', 'podamos', 'puedan'],
  querer: ['quiera', 'quieras', 'queramos', 'quieran'],
  venir: ['venga', 'vengas', 'vengamos', 'vengan'],
  decir: ['diga', 'digas', 'digamos', 'digan'],
  saber: ['sepa', 'sepas', 'sepamos', 'sepan'],
  salir: ['salga', 'salgas', 'salgamos', 'salgan'],
  poner: ['ponga', 'pongas', 'pongamos', 'pongan'],
  conocer: ['conozca', 'conozcas', 'conozcamos', 'conozcan'],
  dormir: ['duerma', 'duermas', 'durmamos', 'duerman'],
  pedir: ['pida', 'pidas', 'pidamos', 'pidan'],
  jugar: ['juegue', 'juegues', 'juguemos', 'jueguen'],
  llegar: ['llegue', 'llegues', 'lleguemos', 'lleguen'],
  pagar: ['pague', 'pagues', 'paguemos', 'paguen'],
  buscar: ['busque', 'busques', 'busquemos', 'busquen'],
  ver: ['vea', 'veas', 'veamos', 'vean'],
})) {
  for (const f of forms) IRREGULAR_SUBJUNCTIVE[f] = verb;
}

/** Formas no subjuntivas de un verbo irregular (presente, pretérito, infinitivo). */
const indicativeOf = (verb: string): string[] => [
  verb,
  ...Object.entries(ES_CONJUGATIONS)
    .filter(([t]) => lemmaOf(t) === verb || PRETERITE_ALSO[t] === verb)
    .flatMap(([, forms]) => forms),
  ...(verb === 'llegar' ? ['llego', 'llegas', 'llega', 'llegamos', 'llegan'] : []),
  ...(verb === 'pagar' ? ['pago', 'pagas', 'paga', 'pagamos', 'pagan'] : []),
  ...(verb === 'buscar' ? ['busco', 'buscas', 'busca', 'buscamos', 'buscan'] : []),
];

/** ¿`e` es el subjuntivo y `g` el indicativo o el infinitivo del mismo verbo? */
function indicativeForSubjunctive(g: string, e: string): boolean {
  const verb = IRREGULAR_SUBJUNCTIVE[e];
  if (verb) return indicativeOf(verb).includes(g);
  // Regulares: -ar → -e; -er/-ir → -a (hable / habla, coma / come, viva / vive).
  const subj = /^(.{3,}?)(e|es|emos|en|a|as|amos|an)$/.exec(e);
  if (!subj) return false;
  const [, stem, ending] = subj;
  const ar = ending!.startsWith('e');
  const indicative = ar
    ? ['o', 'as', 'a', 'amos', 'an', 'ar']
    : ['o', 'es', 'e', 'emos', 'imos', 'en', 'er', 'ir'];
  return indicative.some((x) => g === `${stem}${x}`);
}

/** Lo que pide subjuntivo delante de «que» (o solo: «ojalá»). */
const SUBJUNCTIVE_TRIGGERS = new Set([
  'quiero',
  'quieres',
  'quiere',
  'queremos',
  'quieren',
  'espero',
  'esperas',
  'espera',
  'esperamos',
  'esperan',
  'necesito',
  'necesitas',
  'necesita',
  'prefiero',
  'prefieres',
  'prefiere',
  'pido',
  'pide',
  'importante',
  'necesario',
  'mejor',
  'posible',
  'para',
  'ojalá',
]);

/** ¿La frase esperada pide subjuntivo en la posición `at`? («quiero que [tú] ___», «ojalá ___») */
function subjunctiveSlot(expected: readonly string[], at: number): boolean {
  let i = at - 1;
  if (SUBJECTS.has(expected[i] ?? '') || expected[i] === 'no') i--;
  if (expected[i] === 'ojalá') return true;
  if (expected[i] !== 'que') return false;
  return SUBJUNCTIVE_TRIGGERS.has(expected[i - 1] ?? '');
}

// ---------------------------------------------------------------------------------------------
// ser / estar, género, por / para
// ---------------------------------------------------------------------------------------------

const SER = new Set([
  ...ES_CONJUGATIONS['ser present']!,
  ...ES_CONJUGATIONS['ser imperfect']!,
  'ser',
  'sido',
  'siendo',
  'sea',
  'seas',
  'sean',
  'seamos',
]);
/** Lo que la persona escribe sin tilde y sólo puede ser estar en ese lugar. */
const ESTAR_LOOSE = new Set(['esta', 'estas', 'estan']);
const ESTAR = new Set([
  ...ES_CONJUGATIONS['estar present']!,
  ...ES_CONJUGATIONS['estar preterite']!,
  'estaba',
  'estabas',
  'estábamos',
  'estaban',
  'estar',
  'estado',
  'estando',
  'esté',
  'estés',
  'estén',
  'estemos',
]);

const GENDER_PAIRS = new Set([
  'el|la',
  'un|una',
  'los|las',
  'unos|unas',
  'este|esta',
  'ese|esa',
  'estos|estas',
  'esos|esas',
  'aquel|aquella',
  'nuestro|nuestra',
  'nuestros|nuestras',
  'mucho|mucha',
  'muchos|muchas',
  'otro|otra',
  'otros|otras',
  'todo|toda',
  'todos|todas',
  'ninguno|ninguna',
  'ningún|ninguna',
  'algún|alguna',
  'buen|buena',
  'primer|primera',
]);
const pairIn = (set: ReadonlySet<string>, a: string, b: string) =>
  set.has(`${a}|${b}`) || set.has(`${b}|${a}`);

/**
 * Delante de un ADJETIVO, donde el cambio -o/-a sólo puede ser la concordancia: «es alto / alta», «muy
 * bonito / bonita». Detrás de un artículo no: «el niño / el niña» es otra palabra, no el género.
 */
const ADJECTIVE_CONTEXT = new Set(['muy', 'tan', 'más', 'menos', ...SER, ...ESTAR, ...ESTAR_LOOSE]);

/** Dos formas del mismo verbo regular o de una misma tabla (incluido el infinitivo). */
function sameVerb(g: string, e: string): boolean {
  if (g === e) return false;
  const verbs = (w: string) => {
    const out = new Set(tensesOf(w).map((t) => t.verb.replace(/-(ar|er|ir|erir)$/, '')));
    const inf = /^(.{3,})(ar|er|ir)$/.exec(w);
    if (inf) out.add(inf[1]!);
    return out;
  };
  const ve = verbs(e);
  return [...verbs(g)].some((v) => ve.has(v));
}

/** ¿El mismo adjetivo o sustantivo en otro género? («blanco» / «blanca», «inglés» / «inglesa») */
function genderSwap(g: string, e: string): boolean {
  const a = withoutAccents(g);
  const b = withoutAccents(e);
  if (a === b || a.length < 3 || b.length < 3) return false;
  const swap = (x: string, y: string) =>
    (x.endsWith('o') && `${x.slice(0, -1)}a` === y) ||
    (x.endsWith('os') && `${x.slice(0, -2)}as` === y) ||
    (x.endsWith('es') && `${x.slice(0, -2)}as` === y) ||
    (/[lnrsz]$/.test(x) && `${x}a` === y);
  return swap(a, b) || swap(b, a);
}

const isVerbForm = (w: string) => tablesOf(w).length > 0 || w in IRREGULAR_SUBJUNCTIVE;

/** Verbos en tercera persona: ahí el sujeto (ella, la casa, Lucas) dice el género del adjetivo. */
const THIRD_PERSON = new Set([
  'es',
  'está',
  'son',
  'están',
  'era',
  'eran',
  'fue',
  'fueron',
  'estaba',
  'estaban',
  'estuvo',
  'estuvieron',
]);
const SECOND_PERSON = new Set(['tú', 'usted', 'ustedes']);
/** Palabras que concuerdan con quien habla o con quien escucha («encantado» / «encantada», «bienvenido» / «bienvenida»). */
const SPEAKER_WORDS = /^encantad[oa]s?$|^bienvenid[oa]s?$/;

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
    if (SER_OR_ESTAR.has(w))
      return !THIRD_PERSON.has(w) || expected.some((x) => SECOND_PERSON.has(x));
  }
  return true;
}
const SER_OR_ESTAR = new Set([...SER, ...ESTAR, ...ESTAR_LOOSE]);

// ---------------------------------------------------------------------------------------------
// gustar
// ---------------------------------------------------------------------------------------------

const CLITICS = new Set(['me', 'te', 'le', 'nos', 'les']);
const GUSTAR = /^(gust|encant)/;

// ---------------------------------------------------------------------------------------------
// Artículos
// ---------------------------------------------------------------------------------------------

const ARTICLES = new Set(['el', 'la', 'los', 'las', 'un', 'una']);

// ---------------------------------------------------------------------------------------------
// El inglés que se cuela, falsos amigos y expresiones
// ---------------------------------------------------------------------------------------------

/** Palabras del inglés que no son también palabras del español («a», «no», «me», «he» sí lo son). */
const ENGLISH_ONLY = new Set([
  'and',
  'the',
  'is',
  'are',
  'am',
  'was',
  'were',
  'very',
  'but',
  'with',
  'of',
  'to',
  'in',
  'on',
  'at',
  'for',
  'from',
  'i',
  'you',
  'my',
  'your',
  'his',
  'her',
  'our',
  'it',
  'this',
  'that',
  'yes',
  'please',
  'thanks',
  'thank',
  'hello',
  'hi',
  'what',
  'where',
  'how',
  'because',
  'have',
  'has',
  'too',
  'also',
  'not',
  'do',
  'does',
  'we',
  'they',
  'she',
  'or',
  'so',
  'good',
  'friend',
  'friends',
]);

/** Falso amigo: la palabra española (como raíz), lo que significa, la inglesa a la que se parece, y
 * lo que se esperaba en su lugar. */
export interface EsFalseFriend {
  /** La palabra como se muestra. */
  word: string;
  given: RegExp;
  means: string;
  looksLike: string;
  /** Las palabras de lo correcto (cualquiera vale). */
  right: RegExp;
  /** Lo correcto, para la explicación. */
  rightShow: string;
}

export const ES_FALSE_FRIENDS: readonly EsFalseFriend[] = [
  {
    word: 'embarazada',
    given: /^embarazad[oa]s?$/,
    means: 'pregnant',
    looksLike: 'embarrassed',
    right: /^(avergonzad|apenad)[oa]s?$/,
    rightShow: 'avergonzado / avergonzada',
  },
  {
    word: 'actualmente',
    given: /^actualmente$/,
    means: 'currently',
    looksLike: 'actually',
    right: /^(realidad|realmente|hecho)$/,
    rightShow: 'en realidad',
  },
  {
    word: 'asistir',
    given: /^asist/,
    means: 'to attend',
    looksLike: 'to assist',
    right: /^ayud/,
    rightShow: 'ayudar',
  },
  {
    word: 'realizar',
    given: /^reali[zc]/,
    means: 'to carry out',
    looksLike: 'to realize',
    right: /^cuenta$/,
    rightShow: 'darse cuenta',
  },
  {
    word: 'librería',
    given: /^librer[ií]as?$/,
    means: 'bookstore',
    looksLike: 'library',
    right: /^bibliotecas?$/,
    rightShow: 'biblioteca',
  },
  {
    word: 'carpeta',
    given: /^carpetas?$/,
    means: 'folder',
    looksLike: 'carpet',
    right: /^alfombras?$/,
    rightShow: 'alfombra',
  },
  {
    word: 'éxito',
    given: /^[eé]xitos?$/,
    means: 'success',
    looksLike: 'exit',
    right: /^salidas?$/,
    rightShow: 'salida',
  },
  {
    word: 'sopa',
    given: /^sopas?$/,
    means: 'soup',
    looksLike: 'soap',
    right: /^jab[oó]n(es)?$/,
    rightShow: 'jabón',
  },
  {
    word: 'ropa',
    given: /^ropas?$/,
    means: 'clothes',
    looksLike: 'rope',
    right: /^cuerdas?$/,
    rightShow: 'cuerda',
  },
  {
    word: 'largo',
    given: /^larg[oa]s?$/,
    means: 'long',
    looksLike: 'large',
    right: /^grandes?$/,
    rightShow: 'grande',
  },
  {
    word: 'colegio',
    given: /^colegios?$/,
    means: 'school',
    looksLike: 'college',
    right: /^universidad(es)?$/,
    rightShow: 'universidad',
  },
  {
    word: 'lectura',
    given: /^lecturas?$/,
    means: 'reading',
    looksLike: 'lecture',
    right: /^(conferencias?|clases?)$/,
    rightShow: 'conferencia',
  },
  {
    word: 'recordar',
    given: /^recuerd|^record/,
    means: 'to remember',
    looksLike: 'to record',
    right: /^grab/,
    rightShow: 'grabar',
  },
  {
    word: 'sensible',
    given: /^sensibles?$/,
    means: 'sensitive',
    looksLike: 'sensible',
    right: /^sensat[oa]s?$/,
    rightShow: 'sensato',
  },
  {
    word: 'introducir',
    given: /^introduc|^introduj/,
    means: 'to insert',
    looksLike: 'to introduce',
    right: /^present/,
    rightShow: 'presentar',
  },
  {
    word: 'pariente',
    given: /^parientes?$/,
    means: 'relative',
    looksLike: 'parent',
    right: /^padres?$/,
    rightShow: 'padres',
  },
  {
    word: 'fábrica',
    given: /^f[aá]bricas?$/,
    means: 'factory',
    looksLike: 'fabric',
    right: /^telas?$/,
    rightShow: 'tela',
  },
];

export const falseFriendOf = (w: string): EsFalseFriend | undefined =>
  ES_FALSE_FRIENDS.find((f) => f.given.test(w));

/** Expresiones del curso (saludos y fórmulas). */
export const ES_EXPRESSIONS = [
  'hola',
  'adiós',
  'buenos días',
  'buenas tardes',
  'buenas noches',
  'gracias',
  'muchas gracias',
  'por favor',
  'de nada',
  'perdón',
  'lo siento',
  'con permiso',
  'disculpe',
  'mucho gusto',
  'encantado',
  'encantada',
  'hasta luego',
  'hasta mañana',
  'hasta pronto',
  'bienvenido',
  'bienvenida',
];
const EXPRESSION_WORDS = ES_EXPRESSIONS.map((e) => words(e, 'es'));

/** La expresión del curso dentro de una frase (exacta o con un tipeo), y dónde está. */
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
      if (!exact && !(fuzzy && withoutAccents(chunk) === withoutAccents(target))) {
        if (!(fuzzy && target.length >= 5 && looksLikeTypo(chunk, target))) continue;
      }
      const d = exact ? 0 : editDistance(chunk, target);
      // La más larga primero («muchas gracias» antes que «gracias»), después la más parecida.
      if (!best || expr.length > best.len || (expr.length === best.len && d < best.d)) {
        best = { expr: ES_EXPRESSIONS[k]!, start: i, len: expr.length, d };
      }
    }
  });
  return best;
}

const containsExpression = (ws: readonly string[], expr: string) =>
  ` ${ws.join(' ')} `.includes(` ${words(expr, 'es').join(' ')} `);

// ---------------------------------------------------------------------------------------------
// Ortografía con hábitos del inglés
// ---------------------------------------------------------------------------------------------

/** La palabra con los hábitos del inglés deshechos (ph → f, th → t, ss → s, -tion → -ción…). */
function spanishSpelling(g: string): string {
  let out = g
    .replace(/ph/g, 'f')
    .replace(/th/g, 't')
    .replace(/tions$/, 'ciones')
    .replace(/tion$/, 'ción')
    .replace(/sion$/, 'sión')
    .replace(/([bdfgmpstz])\1/g, '$1');
  // «special» → «especial»: el español no empieza con s + consonante.
  if (/^s[bcdfgklmnpqtv]/.test(out)) out = `e${out}`;
  return out;
}

function englishSpelling(g: string, e: string): 'high' | 'medium' | null {
  const fixed = spanishSpelling(g);
  if (fixed === g) return null;
  const a = withoutAccents(fixed);
  const b = withoutAccents(e);
  if (a === b) return 'high';
  // «important» → «importante», «class» → «clase»: falta la -e final.
  if (`${a}e` === b) return 'medium';
  return null;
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

  // «gustar» al revés: lo esperado tiene «me gusta» y la respuesta no tiene ese «me» + gustar.
  for (let i = 0; i + 1 < expected.length; i++) {
    const clitic = expected[i]!;
    const verb = expected[i + 1]!;
    if (!CLITICS.has(clitic) || !GUSTAR.test(verb)) continue;
    const at = given.findIndex((w) => GUSTAR.test(w));
    if (at < 0) break;
    if (given[at - 1] === clitic && given[at] === verb) break;
    const before = given[at - 1];
    const phrase =
      before !== undefined && (SUBJECTS.has(before) || CLITICS.has(before) || before === 'tu')
        ? `${before} ${given[at]}`
        : given[at]!;
    // «A mí me gusta»: el «a mí» va con el mismo error.
    const aMi = / a (mí|ti|él|ella|usted|nosotros|nosotras|ellos|ellas|ustedes) /.test(
      ` ${expected.join(' ')} `,
    );
    const ops_ = touching(
      (w) =>
        w === clitic ||
        GUSTAR.test(w) ||
        SUBJECTS.has(w) ||
        w === 'tu' ||
        w === 'mí' ||
        w === 'ti' ||
        (aMi && w === 'a'),
    );
    if (ops_.length > 0) {
      tag(span(ops_), {
        pattern: 'es.gustar',
        given: phrase,
        expected: `${clitic} ${verb}`,
        pair: [phrase, `${clitic} ${verb}`],
        confidence: 'high',
      });
    }
    break;
  }

  // Falsos amigos (también de varias palabras: «actualmente» por «en realidad»).
  for (const w of given) {
    const ff = falseFriendOf(w);
    if (!ff || expected.includes(w) || !expected.some((x) => ff.right.test(x))) continue;
    // Lo correcto de varias palabras («en realidad») va entero con el falso amigo.
    const rightWords = new Set(words(ff.rightShow, 'es'));
    const ops_ = touching((x) => x === w || ff.right.test(x) || rightWords.has(x));
    if (ops_.length === 0) continue;
    const right = expected.filter((x) => ff.right.test(x)).join(' ');
    tag(span(ops_), {
      pattern: 'es.false_friend',
      given: w,
      expected: right,
      pair: [ff.word, ff.looksLike],
      confidence: 'high',
    });
  }

  for (const [k, o] of ops.entries()) {
    if (used.has(o)) continue;
    if (o.op === 'sub') {
      const { given: g, expected: e } = o;
      const pair = [g, e] as const;
      const before = expected[o.at - 1];

      // Sólo la tilde: al elegir, es el patrón; escrito, la app ya lo perdona (no se cuenta).
      if (withoutAccents(g) === withoutAccents(e)) {
        tag(
          o,
          choice ? { pattern: 'es.accent', given: g, expected: e, pair, confidence: 'high' } : null,
        );
        continue;
      }
      if (subjunctiveSlot(expected, o.at) && indicativeForSubjunctive(g, e)) {
        tag(o, { pattern: 'es.subjunctive', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      if ((SER.has(g) && ESTAR.has(e)) || ((ESTAR.has(g) || ESTAR_LOOSE.has(g)) && SER.has(e))) {
        tag(o, { pattern: 'es.ser_estar', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      if (pairIn(new Set(['por|para']), g, e)) {
        tag(o, { pattern: 'es.por_para', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      const aspect = aspectVerdict(g, e, expected);
      if (aspect) {
        // Dudoso: los dos tiempos pueden valer; no se cuenta ni como confusión.
        tag(
          o,
          aspect === 'tag'
            ? { pattern: 'es.past_aspect', given: g, expected: e, pair, confidence: 'high' }
            : null,
        );
        continue;
      }
      if (otherPerson(g, e, subjectBefore(expected, o.at))) {
        tag(o, { pattern: 'es.verb_person', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      // «Estoy cansada», «você é brasileira?»: el género depende de quién habla; las dos valen.
      if (genderUnknown(g, e, expected, o.at)) {
        tag(o, null);
        continue;
      }
      if (
        pairIn(GENDER_PAIRS, g, e) ||
        (genderSwap(g, e) &&
          before !== undefined &&
          ADJECTIVE_CONTEXT.has(before) &&
          !isVerbForm(g) &&
          !isVerbForm(e))
      ) {
        tag(o, { pattern: 'es.gender', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      if (ENGLISH_ONLY.has(g)) {
        tag(o, { pattern: 'es.english_leak', given: g, expected: e, pair, confidence: 'high' });
        continue;
      }
      if (!choice && !ctx.properNouns.has(e)) {
        const spelled = englishSpelling(g, e);
        if (spelled) {
          tag(o, {
            pattern: 'es.spelling_english',
            given: g,
            expected: e,
            pair,
            confidence: spelled,
          });
          continue;
        }
      }
      // Otra forma del mismo verbo («como» por «comer», «coma» por «come»): no es un tipeo, pero
      // tampoco se puede decir cuál regla falló. Una confusión entre las dos.
      if (!choice && sameVerb(g, e)) {
        tag(o, { pattern: 'confusion', given: g, expected: e, pair, confidence: 'medium' });
        continue;
      }
    } else if (o.op === 'del') {
      // Falta el artículo y el sustantivo sí está: «me gusta café».
      const next = ops.slice(k + 1).find((p) => p.op !== 'ins');
      if (
        !choice &&
        ARTICLES.has(o.expected) &&
        next !== undefined &&
        (next.op === 'eq' || (next.op === 'sub' && looksLikeTypo(next.given, next.expected)))
      ) {
        tag(o, { pattern: 'es.article', given: '', expected: o.expected, confidence: 'medium' });
      }
    } else if (o.op === 'ins') {
      if (ENGLISH_ONLY.has(o.given)) {
        tag(o, { pattern: 'es.english_leak', given: o.given, expected: '', confidence: 'high' });
        continue;
      }
      // «Soy un profesor»: con ser y una profesión, sin artículo.
      const prev = ops[k - 1];
      const next = ops[k + 1];
      if (
        (o.given === 'un' || o.given === 'una') &&
        prev?.op === 'eq' &&
        SER.has(prev.expected) &&
        next?.op === 'eq' &&
        expected.length - next.at <= 2
      ) {
        tag(o, { pattern: 'es.article', given: o.given, expected: '', confidence: 'high' });
      }
    }
  }
  return { tags, used };
}

/** Una expresión del curso escrita en lugar de otra («gracias» por «por favor»). */
function wholeAnswer(ctx: RuleContext): ErrorTag[] | null {
  if (ctx.input.response.kind !== 'text') return null;
  const wanted = findExpression(ctx.expected, false);
  const wrote = findExpression(ctx.given, true);
  if (!wanted || !wrote || wanted.expr === wrote.expr) return null;
  // La que escribió no puede estar también en lo esperado («hola, buenos días»).
  if (containsExpression(ctx.expected, wrote.expr)) return null;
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
  // Escribió en inglés («my house is big»): «my» y «is» se parecen a «mi» y «es», pero es otra frase.
  const english = ctx.given.filter((w) => ENGLISH_ONLY.has(w)).length;
  if (ctx.given.length >= 3 && english * 2 >= ctx.given.length) return 'off_target';
  const wanted = findExpression(ctx.expected, false);
  if (!wanted || wanted.len !== ctx.expected.length) return null;
  return findExpression(ctx.given, true) ? null : 'off_target';
}

/** Expresiones de tiempo que en español pueden ir al principio o al final. */
const MOVABLE = new Set([
  'ayer',
  'hoy',
  'mañana',
  'siempre',
  'también',
  'ahora',
  'luego',
  'después',
  'anoche',
  'normalmente',
  'aquí',
  'allí',
]);

/**
 * Español válido que la respuesta esperada no cubre: el sujeto que se quita o se pone («hablo» /
 * «yo hablo») o una expresión de tiempo en otro lugar («ayer fui» / «fui ayer»).
 */
function possiblyValid(ctx: RuleContext): boolean {
  const nonEq = ctx.ops.filter((o) => o.op !== 'eq');
  if (nonEq.length === 0) return false;
  if (
    nonEq.every(
      (o) =>
        (o.op === 'del' && SUBJECTS.has(o.expected)) ||
        (o.op === 'ins' && SUBJECTS.has(o.given)) ||
        (o.op === 'sub' && genderUnknown(o.given, o.expected, ctx.expected, o.at)) ||
        // «Ayer tenía fiebre» por «Ayer tuve fiebre»: los dos tiempos valen.
        (o.op === 'sub' && aspectVerdict(o.given, o.expected, ctx.expected) === 'doubtful'),
    )
  ) {
    return true;
  }
  if (ctx.input.response.kind !== 'text' || ctx.given.length !== ctx.expected.length) return false;
  const sorted = (ws: readonly string[]) => [...ws].sort().join(' ');
  if (sorted(ctx.given) !== sorted(ctx.expected)) return false;
  const rest = (ws: readonly string[]) => ws.filter((w) => !MOVABLE.has(w)).join(' ');
  return rest(ctx.given) === rest(ctx.expected);
}

/** Lo genérico afinado con lo que se sabe del español. */
function retag(t: ErrorTag): ErrorTag {
  if (t.pattern === 'vocab_meaning' && t.pair) {
    const [word, chosen] = t.pair.map((x) => x.toLowerCase().trim()) as [string, string];
    const ff = falseFriendOf(word);
    if (ff && words(chosen).join(' ') === words(ff.looksLike.replace(/^to /, '')).join(' ')) {
      return { ...t, pattern: 'es.false_friend', pair: [ff.word, ff.looksLike] };
    }
  }
  if (t.pattern === 'confusion' && t.pair) {
    const [a, b] = t.pair;
    if ((SER.has(a) && ESTAR.has(b)) || (ESTAR.has(a) && SER.has(b))) {
      return { ...t, pattern: 'es.ser_estar' };
    }
    if (pairIn(new Set(['por|para']), a, b)) return { ...t, pattern: 'es.por_para' };
    if (otherPerson(a, b, false)) return { ...t, pattern: 'es.verb_person' };
  }
  return t;
}

registerRulePack('es', 'en', { classify, wholeAnswer, ignore, retag, possiblyValid });

// Para la explicación de la persona del verbo.
/** «yo soy · tú eres · él/ella es · …» del verbo de alguna de estas formas (en el mismo tiempo). */
export function esConjugationOf(...forms: string[]): string | null {
  for (const f of forms) {
    const [table] = tablesOf(f.toLowerCase());
    if (table) {
      return ES_CONJUGATIONS[table]!.map((x, i) => `${PERSONS[i]} ${x}`).join(' · ');
    }
  }
  return null;
}
