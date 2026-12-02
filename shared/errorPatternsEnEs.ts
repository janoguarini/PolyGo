/**
 * Patrones del inglés para hispanohablantes (curso en<es): el núcleo del inglés
 * (errorPatternsEnglish.ts) con los falsos amigos del español y las palabras que sólo existen en
 * español. Se registra solo al importarse.
 */
import { registerRulePack } from './errorPatterns';
import { englishRulePack, type EnglishL1 } from './errorPatternsEnglish';

export { sameVerb } from './errorPatternsEnglish';

/** Falso amigo usado → palabra correcta, con la palabra española que lo provoca. */
const FALSE_FRIENDS: EnglishL1['falseFriends'] = {
  large: { right: ['long'], word: 'largo' },
  actually: { right: ['currently', 'now', 'nowadays'], word: 'actualmente' },
  embarrassed: { right: ['pregnant'], word: 'embarazada' },
  assist: { right: ['attend', 'go'], word: 'asistir' },
  realize: { right: ['carry', 'do', 'make'], word: 'realizar' },
  sensible: { right: ['sensitive'], word: 'sensible' },
  library: { right: ['bookstore', 'bookshop'], word: 'librería' },
  carpet: { right: ['folder'], word: 'carpeta' },
  exit: { right: ['success'], word: 'éxito' },
  career: { right: ['degree', 'race'], word: 'carrera' },
  lecture: { right: ['reading'], word: 'lectura' },
  constipated: { right: ['cold'], word: 'constipado' },
  introduce: { right: ['insert', 'put'], word: 'introducir' },
  discussion: { right: ['argument', 'fight'], word: 'discusión' },
  fabric: { right: ['factory'], word: 'fábrica' },
  parents: { right: ['relatives'], word: 'parientes' },
  eventually: { right: ['possibly', 'maybe'], word: 'eventualmente' },
  compromise: { right: ['commitment'], word: 'compromiso' },
  notice: { right: ['news'], word: 'noticia' },
  attend: { right: ['help', 'serve'], word: 'atender' },
  sympathetic: { right: ['friendly', 'nice'], word: 'simpático' },
  receipt: { right: ['recipe'], word: 'receta' },
  remember: { right: ['remind'], word: 'recordar' },
  costume: { right: ['custom', 'habit'], word: 'costumbre' },
  pretend: { right: ['intend', 'plan'], word: 'pretender' },
};

/** Palabras que sólo existen en español (nunca en una respuesta en inglés). */
const SPANISH_ONLY: ReadonlySet<string> = new Set([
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

registerRulePack('en', 'es', englishRulePack({ falseFriends: FALSE_FRIENDS, leak: SPANISH_ONLY }));

/** Para el catálogo: la palabra española detrás de un falso amigo. */
export const falseFriendSource = (word: string): string | null => FALSE_FRIENDS[word]?.word ?? null;
