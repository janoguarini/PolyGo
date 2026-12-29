/**
 * La regla en una línea que el Coach dice justo después de un error (unos 70 caracteres, con un ejemplo).
 * No son los textos «explain» de los kits: esos presentan un tema y pueden decir «casi siempre»; estas
 * tienen que ser ciertas siempre, así que:
 *
 * - Sólo hay regla para temas que se pueden decir sin excepciones, y casi todas hablan de la frase que
 *   acaba de ver («Con «they» va «were»»).
 * - Cada una mira la frase antes de hablar: si el caso no es exactamente ése, devuelve null.
 * - Temas sin regla a propósito: los que tienen excepciones (artículos del inglés, pretérito o
 *   imperfecto, 的, 了) y los que no dicen qué falló («word_order» sólo habla de colores).
 *
 * Mejor callar que explicar mal. La usa shared/coachWhy.ts; no cambia temas guardados ni el clasificador.
 */
import { FORM_TO_BASE, IRREGULAR_PASTS } from './englishForms';
import type { ErrorTag } from './errorPatterns';
import { falseFriendSource } from './errorPatternsEnEs';
import { falseFriendSourceFr } from './errorPatternsEnFr';
import { falseFriendSourceIt } from './errorPatternsEnIt';
import { falseFriendSourcePt } from './errorPatternsEnPt';
import { falseFriendOf as esFalseFriend } from './errorPatternsEsEn';
import { FR_FALSE_FRIENDS } from './errorPatternsFrEs';
import { IT_FALSE_FRIENDS } from './errorPatternsItEs';
import { PT_GENDER_ES, falseFriendOf as ptFalseFriend } from './errorPatternsPtEs';
import { toneless, toneOf, zhUnits } from './pinyinSyllables';

/** Más largo que esto no es una línea. */
export const RULE_MAX = 84;

export interface RuleCase {
  tag: ErrorTag;
  /** Las palabras de su respuesta y de la correcta, como las compara el clasificador. */
  given: readonly string[];
  expected: readonly string[];
  /** La correcta tal como se ve en la pantalla. */
  right: string;
  /** Dónde está en la correcta lo que iba (-1: no está, o está más de una vez). */
  at: number;
}

type Rule = (c: RuleCase) => string | null;

const set = (words: string) => new Set(words.split(' '));

/** Dónde está `part` (una o más palabras) dentro de la frase, si está una sola vez. */
export function placeOf(part: string, expected: readonly string[]): number {
  const p = part.toLowerCase().split(' ').filter(Boolean);
  if (p.length === 0) return -1;
  const found = expected.flatMap((_, i) => (p.every((w, k) => expected[i + k] === w) ? [i] : []));
  return found.length === 1 ? found[0]! : -1;
}

/** La palabra que va antes, y si ahí empieza la frase (o una parte: «que», «pero», «cuando»). */
const CLAUSE = set(
  'that when but because if que qué cuando pero porque si dónde quand mais qu’ parce comment où quando ma perché se mas dove come onde como',
);
/** El sujeto que está pegado adelante. Con «Ana y yo» o «para ella» no se sabe: null. */
function subjectAt(c: RuleCase, subjects: ReadonlySet<string>): string | null {
  const s = c.expected[c.at - 1];
  if (c.at < 1 || s === undefined || !subjects.has(s)) return null;
  const before = c.expected[c.at - 2];
  return before === undefined || CLAUSE.has(before) ? s : null;
}

/** «wasn't» se compara como «was not»: acá vuelve a lo que se ve, con su negación. */
function negated(c: RuleCase, word: string, at: number): string {
  if (at < 0 || c.expected[at + 1] !== 'not') return word;
  return new RegExp(`\\b${word}n['’‘]?t\\b`, 'i').test(c.right) ? `${word}n't` : `${word} not`;
}

/**
 * Las palabras citadas, como están escritas en la frase: el clasificador compara en minúsculas («an English
 * teacher»). La mayúscula del comienzo de una frase no cuenta: ahí no se sabe si es suya.
 */
export function asWritten(text: string, sentence: string): string {
  const seen = new Map<string, string | null>();
  for (const part of sentence.split(/[.!?¡¿…:\n]+/)) {
    const tokens = part.match(/[\p{L}\p{M}]+/gu) ?? [];
    tokens.forEach((w, i) => {
      if (i === 0 && w !== 'I') return;
      const low = w.toLowerCase();
      // Escrita de dos formas en la misma frase: queda como estaba.
      seen.set(low, seen.has(low) && seen.get(low) !== w ? null : w);
    });
  }
  return text.replace(/[«“][^»”]*[»”]/g, (quoted) =>
    quoted.replace(/[\p{L}\p{M}]+/gu, (w) => (w === w.toLowerCase() ? (seen.get(w) ?? w) : w)),
  );
}

// ---------------------------------------------------------------------------------------------
// Inglés, desde cuatro idiomas
// ---------------------------------------------------------------------------------------------

interface EnglishText {
  participle: (aux: string, e: string) => string;
  finished: string;
  past: (base: string, e: string) => string;
  subject: (s: string, e: string) => string;
  subjectPast: (s: string, e: string) => string;
  thirdS: (s: string, e: string) => string;
  falseFriend: (g: string, mine: string) => string;
  sameLooks: (g: string) => string;
  leak: (g: string, e: string) => string;
  twice: string;
  an: (example: string) => string;
  a: (example: string) => string;
  too: string;
  color: (example: string) => string;
}

const EN_TEXT: Record<'es' | 'pt' | 'it' | 'fr', EnglishText> = {
  es: {
    participle: (aux, e) => `Después de have, has y had va el participio: «${aux} ${e}».`,
    finished: 'Con «ago» va el pasado, sin have: «I went two days ago».',
    past: (base, e) => `El pasado de «${base}» es «${e}».`,
    subject: (s, e) => `Con «${s}» va «${e}»: «${s} ${e}».`,
    subjectPast: (s, e) => `En pasado, con «${s}» va «${e}»: «${s} ${e}».`,
    thirdS: (s, e) => `Con «${s}» va «${e}», con -s: «${s} ${e}».`,
    falseFriend: (g, mine) => `Falso amigo: «${g}» no quiere decir «${mine}».`,
    sameLooks: (g) => `En inglés, «${g}» no quiere decir lo mismo que en español.`,
    leak: (g, e) => `«${g}» es español. En inglés se dice «${e}».`,
    twice: '«once» es «una vez» y «twice» es «dos veces».',
    an: (x) => `Antes de un sonido de vocal, «a» pasa a «an»: «${x}».`,
    a: (x) => `«an» va sólo antes de un sonido de vocal. Aquí va «a»: «${x}».`,
    too: 'Al final de la frase, «too» es «también»: «You too».',
    color: (x) => `En inglés el color va antes de la cosa: «${x}».`,
  },
  pt: {
    participle: (aux, e) => `Depois de have, has e had vem o particípio: “${aux} ${e}”.`,
    finished: 'Com “ago” vai o passado, sem have: “I went two days ago”.',
    past: (base, e) => `O passado de “${base}” é “${e}”.`,
    subject: (s, e) => `Com “${s}” vai “${e}”: “${s} ${e}”.`,
    subjectPast: (s, e) => `No passado, com “${s}” vai “${e}”: “${s} ${e}”.`,
    thirdS: (s, e) => `Com “${s}” vai “${e}”, com -s: “${s} ${e}”.`,
    falseFriend: (g, mine) => `Falso amigo: “${g}” não quer dizer “${mine}”.`,
    sameLooks: (g) => `Em inglês, “${g}” não quer dizer o mesmo que em português.`,
    leak: (g, e) => `“${g}” é português. Em inglês se diz “${e}”.`,
    twice: '“once” é “uma vez” e “twice” é “duas vezes”.',
    an: (x) => `Antes de um som de vogal, “a” vira “an”: “${x}”.`,
    a: (x) => `“an” vai só antes de um som de vogal. Aqui vai “a”: “${x}”.`,
    too: 'No fim da frase, “too” é “também”: “You too”.',
    color: (x) => `Em inglês a cor vem antes da coisa: “${x}”.`,
  },
  it: {
    participle: (aux, e) => `Dopo have, has e had va il participio: «${aux} ${e}».`,
    finished: 'Con «ago» va il passato, senza have: «I went two days ago».',
    past: (base, e) => `Il passato di «${base}» è «${e}».`,
    subject: (s, e) => `Con «${s}» va «${e}»: «${s} ${e}».`,
    subjectPast: (s, e) => `Al passato, con «${s}» va «${e}»: «${s} ${e}».`,
    thirdS: (s, e) => `Con «${s}» va «${e}», con la -s: «${s} ${e}».`,
    falseFriend: (g, mine) => `Falso amico: «${g}» non vuol dire «${mine}».`,
    sameLooks: (g) => `In inglese «${g}» non vuol dire la stessa cosa che in italiano.`,
    leak: (g, e) => `«${g}» è italiano. In inglese si dice «${e}».`,
    twice: '«once» è «una volta» e «twice» è «due volte».',
    an: (x) => `Davanti a un suono di vocale, «a» diventa «an»: «${x}».`,
    a: (x) => `«an» va solo davanti a un suono di vocale. Qui va «a»: «${x}».`,
    too: 'Alla fine della frase, «too» è «anche»: «You too».',
    color: (x) => `In inglese il colore va prima della cosa: «${x}».`,
  },
  fr: {
    participle: (aux, e) => `Après have, has et had vient le participe passé : « ${aux} ${e} ».`,
    finished: 'Avec « ago », le prétérit, sans have : « I went two days ago ».',
    past: (base, e) => `Le prétérit de « ${base} » est « ${e} ».`,
    subject: (s, e) => `Avec « ${s} », c’est « ${e} » : « ${s} ${e} ».`,
    subjectPast: (s, e) => `Au passé, avec « ${s} », c’est « ${e} » : « ${s} ${e} ».`,
    thirdS: (s, e) => `Avec « ${s} », c’est « ${e} », avec un -s : « ${s} ${e} ».`,
    falseFriend: (g, mine) => `Faux ami : « ${g} » ne veut pas dire « ${mine} ».`,
    sameLooks: (g) => `En anglais, « ${g} » ne veut pas dire la même chose qu’en français.`,
    leak: (g, e) => `« ${g} » est français. En anglais, on dit « ${e} ».`,
    twice: '« once », c’est « une fois » et « twice », « deux fois ».',
    an: (x) => `Devant un son de voyelle, « a » devient « an » : « ${x} ».`,
    a: (x) => `« an » va seulement devant un son de voyelle. Ici, « a » : « ${x} ».`,
    too: 'À la fin de la phrase, « too » veut dire « aussi » : « You too ».',
    color: (x) => `En anglais, la couleur se place avant la chose : « ${x} ».`,
  },
};

const BE: Record<string, string> = {
  i: 'am',
  you: 'are',
  we: 'are',
  they: 'are',
  he: 'is',
  she: 'is',
  it: 'is',
};
const WAS: Record<string, string> = {
  i: 'was',
  he: 'was',
  she: 'was',
  it: 'was',
  you: 'were',
  we: 'were',
  they: 'were',
};
const EN_SUBJECTS = new Set(Object.keys(BE));
/** Lo que puede ir entre have y el participio: «have you ever seen», «has already gone». */
const EN_BETWEEN = set('i you he she it we they not never ever already just always also');
/** Colores que no son también una cosa («orange»). Lista cerrada: sólo con ellos se habla del orden. */
export const EN_COLORS = set('red blue green yellow black white pink brown gray grey purple');

/** Falsos amigos que NUNCA quieren decir esa palabra. Afuera: «introduce», «career», «attend»… */
const EN_NEVER: Record<'es' | 'pt' | 'it' | 'fr', { never: Set<string>; mine: Mine }> = {
  es: {
    never: set(
      'large actually embarrassed realize library carpet exit lecture constipated fabric parents eventually compromise notice receipt costume pretend',
    ),
    mine: falseFriendSource,
  },
  pt: {
    never: set(
      'pretend push parents exquisite actually library eventually lunch intend prejudice notice realize fabric resume cigar policy exit',
    ),
    mine: falseFriendSourcePt,
  },
  it: {
    never: set(
      'actually library camera eventually parents morbid factory fabric educated annoyed lecture magazine romance notice delusion rumor rumour pretend',
    ),
    mine: falseFriendSourceIt,
  },
  fr: {
    never: set(
      'actually library sensible eventually deception injury lecture coin journey location prevent attend resume crayon cave rest',
    ),
    mine: falseFriendSourceFr,
  },
};
type Mine = (word: string) => string | null;

/** Palabras de su idioma con una sola traducción posible: lo demás no se traduce. */
const EN_LEAK: Record<'es' | 'pt' | 'it' | 'fr', Record<string, string>> = {
  es: { mi: 'my', mis: 'my', y: 'and', con: 'with', pero: 'but', muy: 'very', porque: 'because' },
  pt: { meu: 'my', minha: 'my', e: 'and', com: 'with', mas: 'but', porque: 'because' },
  it: { mio: 'my', mia: 'my', e: 'and', con: 'with', ma: 'but', perché: 'because' },
  fr: { mon: 'my', ma: 'my', et: 'and', avec: 'with', mais: 'but', très: 'very' },
};

const VOWEL = /^[aeiou]/;

/** Después de un color, lo que no es una cosa: «white and big», «blue too», «red small». */
const EN_NOT_THING = set(
  'and or but nor too also as than then so very now today yesterday tomorrow again here there in on at of to for with from by about like when if because is are was were be am been has have had do does did can will would not always never one ones big small large little tall short long new old young good bad nice beautiful pretty ugly happy sad cold hot warm cheap expensive clean dirty heavy light dark bright',
);
/** Con una de éstas adelante viene una cosa: «a red car», «my blue shirt». */
const EN_BEFORE_THING = set(
  'a an the my your his her its our their this that these those some any no two three four five six seven eight nine ten many every',
);
const EN_LINKING = set('am is are was were be been being look looks looked turn turns turned');
const isThing = (before: string | undefined, next: string) =>
  !EN_NOT_THING.has(next) &&
  !EN_COLORS.has(next) &&
  (EN_BEFORE_THING.has(before ?? '') || (!EN_LINKING.has(before ?? '') && /[^s]s$/.test(next)));

/**
 * «red car» cuando puso «car red» y todo lo demás está igual. Si después del color no viene una cosa («The house
 * is white and big»), la regla no es ésta.
 */
export function swappedColor(given: readonly string[], expected: readonly string[]): string | null {
  if (given.length !== expected.length) return null;
  const i = expected.findIndex((w, k) => w !== given[k]);
  if (i < 0 || !EN_COLORS.has(expected[i]!)) return null;
  const rest = expected.slice(i + 2).every((w, k) => w === given[i + 2 + k]);
  const swapped = given[i] === expected[i + 1] && given[i + 1] === expected[i];
  return swapped && rest && isThing(expected[i - 1], expected[i + 1]!)
    ? `${expected[i]} ${expected[i + 1]}`
    : null;
}

function englishRules(source: 'es' | 'pt' | 'it' | 'fr'): Record<string, Rule> {
  const t = EN_TEXT[source];
  const show = (s: string) => (s === 'i' ? 'I' : s);
  return {
    'en.perfect_participle': (c) => {
      const { tag, expected, at } = c;
      if (!tag.given || at < 1) return null;
      let k = at - 1;
      while (k > 0 && EN_BETWEEN.has(expected[k]!)) k--;
      return /^(have|has|had)$/.test(expected[k]!)
        ? t.participle(negated(c, expected[k]!, k), tag.expected)
        : null;
    },
    'en.perfect_time': ({ tag }) => (tag.given === 'ago' ? t.finished : null),
    'en.past_tense': ({ tag: { given: g, expected: e }, expected, at }) => {
      // «is called», «was written»: ahí no es el pasado.
      if (/^(am|is|are|was|were|be|been|get|got|have|has|had)$/.test(expected[at - 1] ?? '')) {
        return null;
      }
      if (IRREGULAR_PASTS.has(e)) {
        const base = FORM_TO_BASE.get(e);
        return base && base !== e && base !== 'be' ? t.past(base, e) : null;
      }
      const regular = [`${g}ed`, `${g}d`, `${g}${g.at(-1)}ed`, `${g.slice(0, -1)}ied`];
      return regular.includes(e) ? t.past(g, e) : null;
    },
    'en.was_were': (c) => {
      const s = subjectAt(c, EN_SUBJECTS);
      return s && WAS[s] === c.tag.expected
        ? t.subjectPast(show(s), negated(c, c.tag.expected, c.at))
        : null;
    },
    'en.be_agreement': (c) => {
      const s = subjectAt(c, EN_SUBJECTS);
      return s && BE[s] === c.tag.expected
        ? t.subject(show(s), negated(c, c.tag.expected, c.at))
        : null;
    },
    'en.third_person_s': (c) => {
      const s = subjectAt(c, set('he she it'));
      return s ? t.thirdS(s, negated(c, c.tag.expected, c.at)) : null;
    },
    'en.false_friend': ({ tag: { given: g } }) => {
      const mine = EN_NEVER[source].never.has(g) ? EN_NEVER[source].mine(g) : null;
      if (!mine) return null;
      return mine === g ? t.sameLooks(g) : t.falseFriend(g, mine);
    },
    'en.l1_leak': ({ tag }) =>
      EN_LEAK[source][tag.given] === tag.expected ? t.leak(tag.given, tag.expected) : null,
    'en.twice': () => t.twice,
    'en.a_an': ({ tag, expected, at }) => {
      const next = expected[at + 1];
      if (at < 0 || !next) return null;
      return tag.expected === 'an' ? t.an(`an ${next}`) : t.a(`a ${next}`);
    },
    'en.too': ({ expected }) => (expected.at(-1) === 'too' ? t.too : null),
    word_order: ({ given, expected }) => {
      const right = swappedColor(given, expected);
      return right ? t.color(right) : null;
    },
  };
}

// ---------------------------------------------------------------------------------------------
// Español, desde inglés
// ---------------------------------------------------------------------------------------------

const ES_SUBJECTS = set(
  'yo tú él ella usted nosotros nosotras vosotros vosotras ellos ellas ustedes',
);
const ES_JOBS = set(
  'profesor profesora médico médica doctor doctora enfermero enfermera abogado abogada estudiante ingeniero ingeniera cocinero cocinera',
);
const ES_FEELING = set(
  'cansado cansada cansados cansadas enfermo enferma contento contenta triste tristes ocupado ocupada enojado enojada',
);
const ES_ESTAR = set('estoy estás está estamos están');
const ES_SER = set('soy eres es somos son');
/** Van antes del nombre: con ellas adelante no se sabe cuál es el nombre. */
const ES_NOT_NOUN = set(
  'gran buen buena mal mala nuevo nueva nuevos nuevas primer primera segundo segunda último última próximo próxima mejor mejores peor otro otra otros otras mismo misma mismos mismas pequeño pequeña viejo vieja de del que más dos tres cuatro cinco poco agua aula alma águila hambre arma área hacha ala',
);
const ES_BEFORE_ARTICLE = set('de en con por para es son a hay tengo tiene tenemos');
const ES_ACCENT: Record<string, string> = {
  si: 'if',
  sí: 'yes',
  tu: 'your',
  tú: 'you',
  el: 'the',
  él: 'he',
  esta: 'this',
  está: 'is',
  mi: 'my',
  mí: 'me',
};
const ES_LEAK: Record<string, string> = {
  and: 'y',
  but: 'pero',
  with: 'con',
  because: 'porque',
  my: 'mi',
  very: 'muy',
};
const ES_PART: Record<string, string> = {
  mañana: 'In the morning',
  tarde: 'In the afternoon',
  noche: 'At night',
};
const ES_WANT = /^(quiero|quieres|quiere|queremos|quieren|necesito|necesita|necesitamos)$/;

const spanishRules: Record<string, Rule> = {
  'es.ser_estar': ({ tag: { expected: e }, expected, at }) => {
    if (at < 0) return null;
    const next = expected[at + 1] ?? '';
    const what = expected[at + 1] === 'muy' ? (expected[at + 2] ?? '') : next;
    if (ES_ESTAR.has(e) && ES_FEELING.has(what)) {
      return `Use estar for how someone feels right now: “${e} ${what}”.`;
    }
    if (ES_SER.has(e) && ES_JOBS.has(next)) return `Use ser for someone’s job: “${e} ${next}”.`;
    if (ES_SER.has(e) && next === 'de' && /^(soy|eres|somos)$/.test(e)) {
      return `Use ser for where someone is from: “${e} de ${expected[at + 2] ?? ''}”.`;
    }
    return null;
  },
  'es.gender': ({ tag: { given: g, expected: e }, expected, at }) => {
    const noun = expected[at + 1];
    const pair = /^(el|la|los|las|un|una)$/;
    if (at < 0 || !noun || !pair.test(g) || !pair.test(e) || ES_NOT_NOUN.has(noun)) return null;
    // «la veo», «los conozco»: ahí no es un artículo.
    if (/^(la|los|las)$/.test(e) && !ES_BEFORE_ARTICLE.has(expected[at - 1] ?? '')) return null;
    return `“${noun}” is ${/^(la|las|una)$/.test(e) ? 'feminine' : 'masculine'}: “${e} ${noun}”.`;
  },
  'es.por_para': ({ tag: { expected: e }, expected, at }) => {
    if (at < 0) return null;
    if (e === 'por') {
      if (expected[at - 1] === 'gracias')
        return 'After “gracias” it’s always “por”: “gracias por todo”.';
      if (expected[at + 1] === 'teléfono') return '“By phone” is “por teléfono”.';
      const part = /^(mañana|tarde|noche)$/.exec(expected[at + 2] ?? '')?.[0];
      return expected[at + 1] === 'la' && part && at + 3 === expected.length
        ? `“${ES_PART[part]}” is “por la ${part}”.`
        : null;
    }
    return null;
  },
  'es.subjunctive': ({ tag: { expected: e }, expected, at }) => {
    const que = expected.lastIndexOf('que', at - 1);
    if (at < 1 || que < 0 || at - que > 3) return null;
    const verb = expected[que - 1] ?? '';
    return ES_WANT.test(verb) || verb === 'para'
      ? `After “${verb} que”, use the subjunctive: “${verb} que ${e}”.`
      : null;
  },
  'es.verb_person': (c) => {
    const s = subjectAt(c, ES_SUBJECTS);
    return s ? `With “${s}” it’s “${c.tag.expected}”: “${s} ${c.tag.expected}”.` : null;
  },
  'es.gustar': ({ tag }) => {
    const [g, e] = [tag.given, tag.expected].map((x) => x.split(' ').at(-1)!) as [string, string];
    if (/^(gusta|encanta)$/.test(g) && e === `${g}n`) {
      return `More than one thing: “${e}”, as in “me ${e} los perros”.`;
    }
    return null;
  },
  'es.false_friend': ({ tag }) => {
    const ff = esFalseFriend(tag.given) ?? (tag.pair ? esFalseFriend(tag.pair[0]) : undefined);
    return ff ? `False friend: “${ff.word}” means “${ff.means}”.` : null;
  },
  'es.english_leak': ({ tag }) =>
    ES_LEAK[tag.given] === tag.expected
      ? `“${tag.given}” is English. In Spanish it’s “${tag.expected}”.`
      : null,
  'es.accent': ({ tag: { given: g, expected: e } }) =>
    ES_ACCENT[g] && ES_ACCENT[e]
      ? `The accent changes the word: “${e}” is “${ES_ACCENT[e]}”, “${g}” is “${ES_ACCENT[g]}”.`
      : null,
  'es.spelling_english': ({ tag: { given: g, expected: e } }) => {
    if (e === g.replace(/ph/g, 'f')) return `Spanish has no “ph”, it’s “f”: “${e}”.`;
    const twice = /([sfpmt])\1/.exec(g);
    return twice && e === g.replace(twice[0], twice[1]!)
      ? `Spanish doesn’t double the “${twice[1]}”: “${e}”.`
      : null;
  },
};

// ---------------------------------------------------------------------------------------------
// Francés, italiano y portugués, desde español
// ---------------------------------------------------------------------------------------------

const con = (s: string, e: string) => `Con «${s}» va «${e}»: «${s} ${e}».`;
const falseFriend = (word: string, means: string) =>
  `Falso amigo: «${word}» quiere decir «${means}».`;
const isSpanish = (g: string, e: string, lang: string) =>
  `«${g}» es español. En ${lang} se dice «${e}».`;
const goesWith = (verb: string, aux: string, x: string) =>
  `El pasado de «${verb}» va con «${aux}»: «${x}».`;

/** Participio → infinitivo, sólo de verbos que siempre usan el mismo auxiliar. */
const FR_ETRE: Record<string, string> = {
  allé: 'aller',
  allée: 'aller',
  venu: 'venir',
  venue: 'venir',
  arrivé: 'arriver',
  arrivée: 'arriver',
  parti: 'partir',
  partie: 'partir',
  né: 'naître',
  née: 'naître',
  resté: 'rester',
  restée: 'rester',
};
const FR_AVOIR: Record<string, string> = {
  mangé: 'manger',
  dormi: 'dormir',
  travaillé: 'travailler',
  étudié: 'étudier',
  acheté: 'acheter',
  regardé: 'regarder',
  écouté: 'écouter',
  visité: 'visiter',
  été: 'être',
  eu: 'avoir',
};
const FR_LEAK: Record<string, string> = { y: 'et', pero: 'mais', con: 'avec', muy: 'très' };
const FR_AFTER = set('vais vas va allons allez vont pour veux veut voudrais peux peut dois doit');
const FR_NOT_NOUN = set('petit petite grand grande bon bonne beau belle nouveau nouvelle autre');

const frenchRules: Record<string, Rule> = {
  'fr.aux_choice': ({ tag: { expected: e }, expected, at }) => {
    const next = expected[at + 1] ?? '';
    if (at < 0) return null;
    if (/^(suis|es|est|sont|sommes)$/.test(e) && FR_ETRE[next]) {
      return goesWith(FR_ETRE[next], 'être', `${e} ${next}`);
    }
    // «je me suis lavé»: con se, hasta estos van con être.
    return /^(ai|as|a|ont|avons|avez)$/.test(e) && FR_AVOIR[next]
      ? goesWith(FR_AVOIR[next], 'avoir', `${e} ${next}`)
      : null;
  },
  'fr.aux_missing': ({ tag: { expected: e }, expected, at }) =>
    at >= 0 && expected[at + 1]
      ? `Este pasado lleva dos palabras: «${e} ${expected[at + 1]}».`
      : null,
  'fr.participle': ({ tag: { expected: e }, expected, at }) =>
    /^(ai|as|a|ont|avons|avez)$/.test(expected[at - 1] ?? '')
      ? `El passé composé termina en participio: «${expected[at - 1]} ${e}».`
      : null,
  'fr.e_er': ({ tag: { expected: e }, expected, at }) => {
    const before = expected[at - 1] ?? '';
    if (/er$/.test(e) && FR_AFTER.has(before)) {
      return `Después de «${before}» va el infinitivo, con -er: «${before} ${e}».`;
    }
    return /é$/.test(e) && /^(ai|as|a|ont|avons|avez)$/.test(before)
      ? `Después de «${before}» va el participio, con -é: «${before} ${e}».`
      : null;
  },
  'fr.verb_person': (c) => {
    const s = subjectAt(c, set('je tu il elle on nous vous ils elles'));
    return s ? con(s, c.tag.expected) : null;
  },
  'fr.gender': ({ tag: { given: g, expected: e }, expected, at }) => {
    const noun = expected[at + 1];
    if (at < 0 || !noun || !/^une?$/.test(g) || !/^une?$/.test(e) || FR_NOT_NOUN.has(noun)) {
      return null;
    }
    return `«${noun}» es ${e === 'une' ? 'femenino' : 'masculino'}: «${e} ${noun}».`;
  },
  'fr.elision': ({ tag: { given: g, expected: e }, expected, at }) => {
    const next = expected[at + 1];
    return at >= 0 && next && /^\p{L}+['’]$/u.test(e)
      ? `«${g}» y «${next}» se unen con apóstrofo: «${e}${next}».`
      : null;
  },
  'fr.contraction': ({ tag: { given: g, expected: e } }) => {
    const parts = g.split(' ');
    return parts.length === 2 && /^(au|aux|du|des)$/.test(e)
      ? `«${parts[0]}» + «${parts[1]}» se dice «${e}».`
      : null;
  },
  'fr.negation': ({ expected }) => {
    const ne = expected.findIndex((w) => /^n(e|['’])$/.test(w));
    const pas = expected.indexOf('pas');
    return ne >= 0 && pas === ne + 2
      ? `La negación va a los dos lados del verbo: «${expected[ne]}${/e$/.test(expected[ne]!) ? ' ' : ''}${expected[ne + 1]} pas».`
      : null;
  },
  'fr.spanish_leak': ({ tag }) =>
    FR_LEAK[tag.given] === tag.expected ? isSpanish(tag.given, tag.expected, 'francés') : null,
  'fr.spelling_sounds': ({ tag: { given: g, expected: e } }) => {
    if (e === g.replace(/ñ/g, 'gn') && g.includes('ñ')) return `La ñ se escribe «gn»: «${e}».`;
    return !g.includes('ou') && e === g.replace(/u/, 'ou')
      ? `El sonido «u» del español se escribe «ou»: «${e}».`
      : null;
  },
  'fr.accent': ({ tag: { given: g, expected: e } }) => {
    const both = set(`${g} ${e}`);
    if (both.has('a') && both.has('à')) return '«a» es «tiene». Con acento, «à» es «a» o «en».';
    if (both.has('ou') && both.has('où')) return '«ou» es «o». Con acento, «où» es «dónde».';
    return null;
  },
  'fr.false_friend': ({ tag }) => {
    const word = FR_FALSE_FRIENDS[tag.given] ? tag.given : (tag.pair?.[0] ?? '');
    const ff = FR_FALSE_FRIENDS[word];
    return ff ? falseFriend(word, ff.means) : null;
  },
};

const IT_ESSERE: Record<string, string> = {
  andato: 'andare',
  andata: 'andare',
  venuto: 'venire',
  venuta: 'venire',
  arrivato: 'arrivare',
  arrivata: 'arrivare',
  partito: 'partire',
  partita: 'partire',
  nato: 'nascere',
  nata: 'nascere',
  rimasto: 'rimanere',
  rimasta: 'rimanere',
  tornato: 'tornare',
  tornata: 'tornare',
};
const IT_AVERE: Record<string, string> = {
  mangiato: 'mangiare',
  dormito: 'dormire',
  parlato: 'parlare',
  lavorato: 'lavorare',
  studiato: 'studiare',
  comprato: 'comprare',
  letto: 'leggere',
  visto: 'vedere',
  fatto: 'fare',
};
const IT_LEAK: Record<string, string> = { y: 'e', pero: 'ma', muy: 'molto', bueno: 'buono' };
const IT_AVERE_FORM = /^(ho|hai|ha|hanno|abbiamo|avete)$/;
const IT_FAMILY = set(
  'madre padre sorella fratello moglie marito figlio figlia nonno nonna zio zia',
);
const IT_NOT_NOUN = set(
  'buon buona bel bella nuovo nuova piccolo piccola grande altro altra mia mio',
);

const italianRules: Record<string, Rule> = {
  'it.aux_choice': ({ tag: { expected: e }, expected, at }) => {
    const next = expected[at + 1] ?? '';
    if (at < 0) return null;
    if (/^(sono|sei|è|siamo)$/.test(e) && IT_ESSERE[next]) {
      return goesWith(IT_ESSERE[next], 'essere', `${e} ${next}`);
    }
    return IT_AVERE_FORM.test(e) && IT_AVERE[next]
      ? goesWith(IT_AVERE[next], 'avere', `${e} ${next}`)
      : null;
  },
  'it.aux_missing': ({ tag: { expected: e }, expected, at }) =>
    at >= 0 && expected[at + 1]
      ? `Este pasado lleva dos palabras: «${e} ${expected[at + 1]}».`
      : null,
  'it.participle': ({ tag: { expected: e }, expected, at }) =>
    IT_AVERE_FORM.test(expected[at - 1] ?? '')
      ? `El passato prossimo termina en participio: «${expected[at - 1]} ${e}».`
      : null,
  'it.verb_person': (c) => {
    const s = subjectAt(c, set('io tu lui lei noi voi loro'));
    return s ? con(s, c.tag.expected) : null;
  },
  'it.lui_lei': () => '«lui» es «él» y «lei» es «ella».',
  'it.spanish_leak': ({ tag }) =>
    IT_LEAK[tag.given] === tag.expected ? isSpanish(tag.given, tag.expected, 'italiano') : null,
  'it.double_consonant': ({ tag: { given: g, expected: e } }) => {
    const twice = /([a-z])\1/.exec(e);
    return twice && e.replace(twice[0], twice[1]!) === g
      ? `«${e}» lleva doble «${twice[1]}», y se pronuncia más larga.`
      : null;
  },
  'it.spelling_gn_gli': ({ tag: { given: g, expected: e } }) =>
    g.includes('ñ') && e === g.replace(/ñ/g, 'gn') ? `La ñ se escribe «gn»: «${e}».` : null,
  'it.gender': ({ tag: { given: g, expected: e }, expected, at }) => {
    const noun = expected[at + 1];
    if (at < 0 || !noun || !/^una?$/.test(g) || !/^una?$/.test(e) || IT_NOT_NOUN.has(noun)) {
      return null;
    }
    return `«${noun}» es ${e === 'una' ? 'femenino' : 'masculino'}: «${e} ${noun}».`;
  },
  'it.article_form': ({ tag: { expected: e }, expected, at }) => {
    const next = expected[at + 1] ?? '';
    if (at < 0) return null;
    if ((e === 'lo' || e === 'uno') && /^(s[bcdfgklmnpqrtv]|z)/.test(next)) {
      return `En masculino, antes de s + consonante o z va «${e}»: «${e} ${next}».`;
    }
    return /^l['’]$/.test(e) && /^[aeou]/.test(next)
      ? `En singular, antes de «${next[0]}» va «l’»: «l’${next}».`
      : null;
  },
  'it.possessive_article': ({ tag: { given: g, expected: e }, expected, at }) => {
    if (g && !e) {
      const i = expected.findIndex((w) => IT_FAMILY.has(w));
      const own = expected[i - 1] ?? '';
      return i > 0 && /^(mio|mia|tuo|tua|suo|sua)$/.test(own)
        ? `Con «${expected[i]}» no va artículo: «${own} ${expected[i]}».`
        : null;
    }
    const [own, noun] = [expected[at + 1], expected[at + 2]];
    return at >= 0 && own && noun && !IT_FAMILY.has(noun)
      ? `El posesivo lleva artículo: «${e} ${own} ${noun}». Con familia, no: «mia madre».`
      : null;
  },
  'it.false_friend': ({ tag }) => {
    const word = IT_FALSE_FRIENDS[tag.given] ? tag.given : (tag.pair?.[0] ?? '');
    const ff = IT_FALSE_FRIENDS[word];
    return ff ? falseFriend(word, ff.means) : null;
  },
};

const PT_LEAK: Record<string, string> = {
  y: 'e',
  pero: 'mas',
  con: 'com',
  muy: 'muito',
  hay: 'tem',
};
const PT_NOT_NOUN = set('bom boa grande novo nova pequeno pequena outro outra dia');

const portugueseRules: Record<string, Rule> = {
  'pt.verb_person': (c) => {
    const s = subjectAt(c, set('eu tu você ele ela nós vocês eles elas'));
    return s ? con(s, c.tag.expected) : null;
  },
  'pt.gostar_de': ({ expected }) => {
    const i = expected.findIndex((w) => /^gost/.test(w));
    return i >= 0 && /^d(e|o|a|os|as|isso|isto|ele|ela)$/.test(expected[i + 1] ?? '')
      ? `Lo que gusta va con «de»: «${expected[i]} ${expected[i + 1]}${expected[i + 2] ? ` ${expected[i + 2]}` : ''}».`
      : null;
  },
  'pt.contraction': ({ tag: { given: g, expected: e } }) => {
    const parts = g.split(' ');
    return parts.length === 2 && !e.includes(' ')
      ? `«${parts[0]}» + «${parts[1]}» se dice «${e}».`
      : null;
  },
  'pt.gender_es': ({ tag: { expected: e }, expected, at }) => {
    const noun = expected.find((w) => PT_GENDER_ES[w] && e.includes(w)) ?? expected[at + 1] ?? '';
    const gender = PT_GENDER_ES[noun];
    const article = e.split(' ')[0]!;
    return at >= 0 && gender
      ? `En portugués «${noun}» es ${gender === 'f' ? 'femenino' : 'masculino'}: «${article} ${noun}».`
      : null;
  },
  'pt.gender': ({ tag: { given: g, expected: e }, expected, at }) => {
    const noun = expected[at + 1];
    if (at < 0 || !noun || !/^uma?$/.test(g) || !/^uma?$/.test(e) || PT_NOT_NOUN.has(noun)) {
      return null;
    }
    return `«${noun}» es ${e === 'uma' ? 'femenino' : 'masculino'}: «${e} ${noun}».`;
  },
  'pt.spanish_leak': ({ tag }) =>
    PT_LEAK[tag.given] === tag.expected ? isSpanish(tag.given, tag.expected, 'portugués') : null,
  'pt.spelling_es': ({ tag: { given: g, expected: e } }) => {
    if (g.includes('ñ') && e === g.replace(/ñ/g, 'nh')) return `La ñ se escribe «nh»: «${e}».`;
    if (/ci[oó]n$/.test(g) && /ção$/.test(e)) return `La terminación -ción es «-ção»: «${e}».`;
    return /dad$/.test(g) && e === `${g}e` ? `La terminación -dad es «-dade»: «${e}».` : null;
  },
  'pt.accent': ({ tag: { given: g, expected: e } }) => {
    const both = set(`${g} ${e}`);
    if (both.has('e') && both.has('é')) return '«e» es «y». Con tilde, «é» es «es».';
    return both.has('esta') && both.has('está')
      ? '«está», con tilde, es del verbo «estar». Sin tilde, «esta» es «esta».'
      : null;
  },
  'pt.false_friend': ({ tag }) => {
    const ff = ptFalseFriend(tag.given) ?? (tag.pair ? ptFalseFriend(tag.pair[0]) : undefined);
    return ff ? falseFriend(ff.word, ff.means) : null;
  },
};

// ---------------------------------------------------------------------------------------------
// Chino, desde español
// ---------------------------------------------------------------------------------------------

/** Cosa → su clasificador de siempre. */
const ZH_MEASURE: Record<string, { word: string; measure: string; means: string }> = {
  书: { word: '书', measure: '本', means: 'libros' },
  茶: { word: '茶', measure: '杯', means: 'tazas y vasos' },
  水: { word: '水', measure: '杯', means: 'tazas y vasos' },
  衣: { word: '衣服', measure: '件', means: 'ropa' },
};
const ZH_LEAK: Record<string, string> = { y: '和', pero: '但是', muy: '很' };

/** Cómo suena cada tono (1 a 4). El neutro no lleva marca: no se explica. */
const ZH_TONES: Record<number, string> = {
  1: 'es alto y parejo',
  2: 'sube',
  3: 'baja y sube',
  4: 'cae',
};

const chineseRules: Record<string, Rule> = {
  'zh.measure_word': ({ tag: { expected: e }, expected }) => {
    const i = expected.findIndex((w, k) => ZH_MEASURE[expected[k + 1] ?? '']?.measure === w);
    const m = ZH_MEASURE[expected[i + 1] ?? ''];
    return i > 0 && m && e.includes(m.measure)
      ? `Para contar ${m.means} va ${m.measure}: «${expected[i - 1]}${m.measure}${m.word}».`
      : null;
  },
  'zh.shi_adjective': () => 'En chino, «soy alto» no lleva 是: se dice «我很高».',
  'zh.bu_mei': ({ expected }) =>
    expected.join('').includes('没有') ? '有 se niega con 没, no con 不: «没有».' : null,
  'zh.ma_question': ({ given, expected }) =>
    expected.at(-1) === '吗' && !given.includes('吗')
      ? 'Con 吗 al final, la frase pasa a ser una pregunta: «你好吗？»'
      : null,
  'zh.er_liang': ({ tag: { expected: e }, expected }) => {
    const i = expected.indexOf('两');
    return e.includes('两') && i >= 0 && /^[个本杯件]$/.test(expected[i + 1] ?? '')
      ? `Para contar dos cosas va 两, no 二: «两${expected[i + 1]}».`
      : null;
  },
  'zh.adverb_order': ({ expected }) => {
    const i = expected.findIndex((w) => w === '也' || w === '都');
    return i > 0 && expected[i + 1] && expected[i + 1] !== '很'
      ? `${expected[i]} va antes del verbo: «${expected.slice(Math.max(0, i - 1), i + 2).join('')}».`
      : null;
  },
  'zh.tone': ({ given, expected }) => {
    const [a, b] = [given, expected].map((x) => x.flatMap((w) => zhUnits(w.toLowerCase()))) as [
      string[],
      string[],
    ];
    if (a.length !== b.length) return null;
    // La primera sílaba que cambió de tono, salvo un tercer tono delante de otro: «nǐ hǎo» suena «ní hǎo», y
    // decir que «nǐ» baja y sube no es lo que se escucha.
    const syllable = b.find(
      (x, i) =>
        x !== a[i] &&
        toneless(x) === toneless(a[i]!) &&
        !(toneOf(x) === 3 && b[i + 1] !== undefined && toneOf(b[i + 1]!) === 3),
    );
    const tone = syllable ? ZH_TONES[toneOf(syllable)] : null;
    return tone ? `El tono de «${syllable}» ${tone}.` : null;
  },
  'zh.spanish_leak': ({ tag }) =>
    ZH_LEAK[tag.given] === tag.expected ? isSpanish(tag.given, tag.expected, 'chino') : null,
};

/** Las reglas de cada curso con kit. Los demás cursos no tienen: vocabulario o la marca. */
export const COACH_RULES: Readonly<Record<string, Readonly<Record<string, Rule>>>> = {
  'en<es': englishRules('es'),
  'en<pt': englishRules('pt'),
  'en<it': englishRules('it'),
  'en<fr': englishRules('fr'),
  'es<en': spanishRules,
  'fr<es': frenchRules,
  'it<es': italianRules,
  'pt<es': portugueseRules,
  'zh<es': chineseRules,
};

/** La regla de un tema para este caso, o null si no hay una que sea cierta aquí. */
export function ruleFor(course: string, c: Omit<RuleCase, 'at'>): string | null {
  const rule = COACH_RULES[course]?.[c.tag.pattern];
  const text = rule?.({ ...c, at: placeOf(c.tag.expected, c.expected) }) ?? null;
  return text && [...text].length <= RULE_MAX ? asWritten(text, c.right) : null;
}
