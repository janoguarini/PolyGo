/**
 * Patrones del inglés para quien habla italiano (curso en<it): el núcleo del inglés
 * (errorPatternsEnglish.ts) con los falsos amigos del italiano y las palabras que sólo existen en
 * italiano. Se registra solo al importarse.
 */
import { registerRulePack } from './errorPatterns';
import { englishRulePack, type EnglishL1 } from './errorPatternsEnglish';

/** Falso amigo usado → palabra correcta, con la palabra italiana que lo provoca. */
const FALSE_FRIENDS: EnglishL1['falseFriends'] = {
  actually: { right: ['currently', 'now', 'nowadays'], word: 'attualmente' },
  library: { right: ['bookstore', 'bookshop'], word: 'libreria' },
  camera: { right: ['room', 'bedroom'], word: 'camera' },
  argument: { right: ['topic', 'subject'], word: 'argomento' },
  eventually: { right: ['possibly', 'maybe'], word: 'eventualmente' },
  sensible: { right: ['sensitive'], word: 'sensibile' },
  parents: { right: ['relatives'], word: 'parenti' },
  morbid: { right: ['soft'], word: 'morbido' },
  factory: { right: ['farm'], word: 'fattoria' },
  fabric: { right: ['factory'], word: 'fabbrica' },
  educated: { right: ['polite'], word: 'educato' },
  annoyed: { right: ['bored'], word: 'annoiato' },
  lecture: { right: ['reading'], word: 'lettura' },
  magazine: { right: ['warehouse', 'storeroom'], word: 'magazzino' },
  romance: { right: ['novel'], word: 'romanzo' },
  sympathetic: { right: ['friendly', 'nice'], word: 'simpatico' },
  notice: { right: ['news'], word: 'notizia' },
  convenient: { right: ['cheap'], word: 'conveniente' },
  delusion: { right: ['disappointment'], word: 'delusione' },
  crude: { right: ['raw'], word: 'crudo' },
  rumor: { right: ['noise'], word: 'rumore' },
  rumour: { right: ['noise'], word: 'rumore' },
  pretend: { right: ['expect'], word: 'pretendere' },
  assist: { right: ['attend', 'watch'], word: 'assistere' },
};

/**
 * Palabras que sólo existen en italiano (nunca en una respuesta en inglés). Ninguna puede ser
 * también inglesa: «come», «a», «e» (la letra), «mia» (Mia), «ed» (Ed), «per», «ma», «lo», «al»,
 * «ha», «si», «no» no van (shared/__tests__/errorPatternsEnIt.test.ts lo verifica contra el curso).
 */
const ITALIAN_ONLY: ReadonlySet<string> = new Set([
  'il',
  'gli',
  'della',
  'dello',
  'delle',
  'nel',
  'nella',
  'alla',
  'sono',
  'è',
  'con',
  'molto',
  'di',
  'che',
  'non',
  'mio',
  'miei',
  'mie',
  'tuo',
  'tua',
  'suo',
  'sua',
  'nostro',
  'nostra',
  'io',
  'lui',
  'lei',
  'noi',
  'voi',
  'loro',
  'ho',
  'hai',
  'abbiamo',
  'hanno',
  'sei',
  'siamo',
  'sta',
  'sto',
  'ciao',
  'grazie',
  'anche',
  'perché',
  'perche',
  'quando',
  'dove',
  'questo',
  'questa',
  'quello',
  'quella',
  'bene',
  'buongiorno',
  'sì',
  'più',
  'oggi',
  'ieri',
  'domani',
  'sempre',
  'mai',
  'ancora',
  'tutto',
  'cosa',
  'una',
  'uno',
]);

registerRulePack('en', 'it', englishRulePack({ falseFriends: FALSE_FRIENDS, leak: ITALIAN_ONLY }));

/** Para el catálogo: la palabra italiana detrás de un falso amigo. */
export const falseFriendSourceIt = (word: string): string | null =>
  FALSE_FRIENDS[word]?.word ?? null;

/** Para los tests: las palabras que se cuentan como italiano colado. */
export const ITALIAN_LEAK: ReadonlySet<string> = ITALIAN_ONLY;
