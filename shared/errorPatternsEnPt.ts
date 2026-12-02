/**
 * Patrones del inglés para quien habla portugués de Brasil (curso en<pt): el núcleo del inglés
 * (errorPatternsEnglish.ts) con los falsos amigos del portugués y las palabras que sólo existen en
 * portugués. Se registra solo al importarse.
 */
import { registerRulePack } from './errorPatterns';
import { englishRulePack, type EnglishL1 } from './errorPatternsEnglish';

/** Falso amigo usado → palabra correcta, con la palabra portuguesa que lo provoca. */
const FALSE_FRIENDS: EnglishL1['falseFriends'] = {
  pretend: { right: ['intend', 'plan'], word: 'pretender' },
  push: { right: ['pull'], word: 'puxar' },
  parents: { right: ['relatives'], word: 'parentes' },
  exquisite: { right: ['strange', 'weird'], word: 'esquisito' },
  actually: { right: ['currently', 'now', 'nowadays'], word: 'atualmente' },
  library: { right: ['bookstore', 'bookshop'], word: 'livraria' },
  eventually: { right: ['possibly', 'maybe', 'occasionally'], word: 'eventualmente' },
  lunch: { right: ['snack'], word: 'lanche' },
  college: { right: ['school'], word: 'colégio' },
  intend: { right: ['understand'], word: 'entender' },
  costume: { right: ['custom', 'habit'], word: 'costume' },
  prejudice: { right: ['damage', 'loss'], word: 'prejuízo' },
  legends: { right: ['subtitles'], word: 'legendas' },
  data: { right: ['date'], word: 'data' },
  notice: { right: ['news'], word: 'notícia' },
  realize: { right: ['carry', 'do', 'make'], word: 'realizar' },
  injury: { right: ['insult'], word: 'injúria' },
  fabric: { right: ['factory'], word: 'fábrica' },
  sensible: { right: ['sensitive'], word: 'sensível' },
  attend: { right: ['answer'], word: 'atender' },
  assist: { right: ['watch'], word: 'assistir' },
  resume: { right: ['summary'], word: 'resumo' },
  cigar: { right: ['cigarette'], word: 'cigarro' },
  comprehensive: { right: ['understanding'], word: 'compreensivo' },
  policy: { right: ['police'], word: 'polícia' },
  exit: { right: ['success'], word: 'êxito' },
};

/**
 * Palabras que sólo existen en portugués (nunca en una respuesta en inglés). Ninguna puede ser
 * también inglesa: «a», «e» (la letra), «as», «do», «no», «more», «oi», «sale», «arm», «fin» no van
 * (shared/__tests__/errorPatternsEnPt.test.ts lo verifica contra el curso).
 */
const PORTUGUESE_ONLY: ReadonlySet<string> = new Set([
  'eu',
  'sou',
  'é',
  'com',
  'muito',
  'muita',
  'meu',
  'minha',
  'meus',
  'minhas',
  'seu',
  'sua',
  'nosso',
  'nossa',
  'os',
  'um',
  'uma',
  'de',
  'da',
  'dos',
  'das',
  'que',
  'para',
  'por',
  'não',
  'nao',
  'sim',
  'obrigado',
  'obrigada',
  'olá',
  'tchau',
  'também',
  'tambem',
  'mas',
  'porque',
  'quando',
  'onde',
  'isso',
  'isto',
  'este',
  'esta',
  'ele',
  'ela',
  'eles',
  'elas',
  'nós',
  'você',
  'voce',
  'vocês',
  'tenho',
  'estou',
  'está',
  'são',
  'bem',
  'hoje',
  'ontem',
  'amanhã',
  'sempre',
  'nunca',
  'em',
  'na',
  'nas',
  'num',
  'numa',
  'mais',
]);

registerRulePack(
  'en',
  'pt',
  englishRulePack({ falseFriends: FALSE_FRIENDS, leak: PORTUGUESE_ONLY }),
);

/** Para el catálogo: la palabra portuguesa detrás de un falso amigo. */
export const falseFriendSourcePt = (word: string): string | null =>
  FALSE_FRIENDS[word]?.word ?? null;

/** Para los tests: las palabras que se cuentan como portugués colado. */
export const PORTUGUESE_LEAK: ReadonlySet<string> = PORTUGUESE_ONLY;
