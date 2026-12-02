/**
 * Patrones del inglés para quien habla francés (curso en<fr): el núcleo del inglés
 * (errorPatternsEnglish.ts) con los falsos amigos del francés y las palabras que sólo existen en
 * francés. Se registra solo al importarse.
 */
import { registerRulePack } from './errorPatterns';
import { englishRulePack, type EnglishL1 } from './errorPatternsEnglish';

/** Falso amigo usado → palabra correcta, con la palabra francesa que lo provoca. */
const FALSE_FRIENDS: EnglishL1['falseFriends'] = {
  actually: { right: ['currently', 'now', 'nowadays'], word: 'actuellement' },
  library: { right: ['bookstore', 'bookshop'], word: 'librairie' },
  sensible: { right: ['sensitive'], word: 'sensible' },
  assist: { right: ['attend'], word: 'assister' },
  eventually: { right: ['possibly', 'maybe'], word: 'éventuellement' },
  deception: { right: ['disappointment'], word: 'déception' },
  injury: { right: ['insult'], word: 'injure' },
  lecture: { right: ['reading'], word: 'lecture' },
  coin: { right: ['corner'], word: 'coin' },
  journey: { right: ['day'], word: 'journée' },
  location: { right: ['rental'], word: 'location' },
  sympathetic: { right: ['friendly', 'nice'], word: 'sympathique' },
  chance: { right: ['luck'], word: 'chance' },
  rest: { right: ['stay'], word: 'rester' },
  prevent: { right: ['warn', 'tell'], word: 'prévenir' },
  demand: { right: ['ask'], word: 'demander' },
  attend: { right: ['wait'], word: 'attendre' },
  resume: { right: ['summary'], word: 'résumé' },
  formation: { right: ['training'], word: 'formation' },
  grand: { right: ['big', 'tall'], word: 'grand' },
  large: { right: ['wide'], word: 'large' },
  crayon: { right: ['pencil'], word: 'crayon' },
  cave: { right: ['cellar'], word: 'cave' },
  reunion: { right: ['meeting'], word: 'réunion' },
  costume: { right: ['suit'], word: 'costume' },
};

/**
 * Palabras que sólo existen en francés (nunca en una respuesta en inglés). Ninguna puede ser también
 * inglesa: «son», «pain», «chat», «pour», «pas», «ma», «la», «a», «me», «on», «sale» no van
 * (shared/__tests__/errorPatternsEnFr.test.ts lo verifica contra el curso).
 */
const FRENCH_ONLY: ReadonlySet<string> = new Set([
  'je',
  "j'ai",
  "j'aime",
  'suis',
  'est',
  "c'est",
  'et',
  'avec',
  'très',
  'mon',
  'mes',
  'ton',
  'tes',
  'sa',
  'ses',
  'notre',
  'votre',
  'le',
  'les',
  'du',
  'des',
  'une',
  'un',
  'que',
  'qui',
  'dans',
  'nous',
  'vous',
  'ils',
  'elle',
  'elles',
  'oui',
  'merci',
  'bonjour',
  'salut',
  'aussi',
  'mais',
  'parce',
  'quand',
  'où',
  'ou',
  'ai',
  'avons',
  'sont',
  'bien',
  'beaucoup',
  "aujourd'hui",
  'hier',
  'demain',
  'toujours',
  'jamais',
  'être',
  'avoir',
  'ne',
  'au',
  'aux',
  'ce',
  'cette',
]);

registerRulePack('en', 'fr', englishRulePack({ falseFriends: FALSE_FRIENDS, leak: FRENCH_ONLY }));

/** Para el catálogo: la palabra francesa detrás de un falso amigo. */
export const falseFriendSourceFr = (word: string): string | null =>
  FALSE_FRIENDS[word]?.word ?? null;

/** Para los tests: las palabras que se cuentan como francés colado. */
export const FRENCH_LEAK: ReadonlySet<string> = FRENCH_ONLY;
