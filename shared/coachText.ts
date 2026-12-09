/**
 * Textos del Coach por patrones en el idioma de la persona (el `source` del curso): los enunciados y
 * etiquetas de la sesión y del diagnóstico, y lo que se dice de los patrones genéricos (confusión,
 * ortografía, palabra que falta…). Los patrones propios de cada curso tienen sus textos en su kit
 * (coachKit<Target><Source>.ts).
 *
 * Va en shared/ (no en src/i18n) porque también lo usa la Edge Function coach-patterns. Español
 * neutro con «tú»; el francés lleva espacio fino ( ) antes de : ! ? y dentro de « ».
 */
import type { PatternSummary } from './errorPatterns';

export interface PatternCopy {
  /** Lo que detectó, en una línea: «Confundes «was» con «were»». */
  title: string;
  /** La regla en una o dos frases. */
  explain: string;
}

/** Texto de un patrón: el resumen y el idioma que se aprende. */
export type Copy = (s: PatternSummary, target: string) => PatternCopy;

/** Lo que puso y lo que iba en el ejemplo más reciente (o el par, si no hay ejemplo). */
export const pairOf = (s: PatternSummary): [string, string] => {
  const ex = s.examples[0];
  return [ex?.given ?? s.pair?.[0] ?? '', ex?.expected ?? s.pair?.[1] ?? ''];
};

/** Patrones genéricos con etiqueta corta propia. */
type GenericShort = 'word_order' | 'missing_word' | 'spelling';

export interface CoachText {
  /** Entre comillas: «x» (es, it), « x » (fr), “x” (en, pt). */
  q: (w: string) => string;
  /** Nombre del idioma dentro de una frase («inglés», «English»). */
  lang: (code: string) => string;
  pick: string;
  build: string;
  spell: string;
  meaning: (word: string) => string;
  /** Preguntas abiertas: «¿Qué responderías en inglés?». */
  answerIn: (code: string) => string;
  /** «Corrige tu error» de traducción. */
  writeFixIn: (code: string) => string;
  /** Traducción del diagnóstico. */
  writeIn: (code: string) => string;
  youAnswered: (given: string) => string;
  badgeError: string;
  badgeBefore: (given: string) => string;
  badgeChose: (given: string) => string;
  /** Error de Ranked: «⚔️ Ranked vs. Fede». */
  badgeRanked: (opponent: string | null) => string;
  /** Escuchar y elegir el significado. */
  hear: string;
  /** Imagen → cómo se dice. */
  sayIt: string;
  /** Fila de resultados de los errores de Ranked. */
  rankedTitle: string;
  spellHint: (given: string) => string;
  yourPattern: string;
  short: Record<GenericShort, string>;
  /** Patrones genéricos (cualquier curso). */
  generic: Record<string, Copy>;
  fallbackTitle: string;
  times: (n: number) => string;
}

type Names = Record<string, string>;
const named = (names: Names) => (code: string) => names[code] ?? code;

const guillemets = (w: string) => `«${w}»`;
const curly = (w: string) => `“${w}”`;
const NNBSP = ' ';
const frQuote = (w: string) => `«${NNBSP}${w}${NNBSP}»`;

/** Los genéricos se arman igual en todos los idiomas: cambian las frases. */
function genericCopies(
  q: (w: string) => string,
  t: {
    confusion: (a: string, b: string) => string;
    confusionExplain: string;
    soundAlike: (heard: string, chosen: string) => string;
    soundAlikeExplain: string;
    /** Una frase entera oída como otra («tu sei» por «lui è»): no es «suenan parecido». */
    soundAlikePhraseExplain: string;
    meaningTitle: (word: string, chosen: string) => string;
    meaningExplain: (word: string, right: string) => string;
    spelling: (given: string, expected: string) => string;
    spellingExplain: string;
    missing: (expected: string) => string;
    missingExplain: string;
    orderTitle: string;
    orderExplain: string;
  },
): Record<string, Copy> {
  return {
    confusion: (s) => {
      const [a, b] = s.pair ?? pairOf(s);
      return { title: t.confusion(q(a), q(b)), explain: t.confusionExplain };
    },
    sound_alike: (s) => {
      const [g, e] = pairOf(s);
      const phrase = g.includes(' ') || e.includes(' ');
      return {
        title: t.soundAlike(q(e), q(g)),
        explain: phrase ? t.soundAlikePhraseExplain : t.soundAlikeExplain,
      };
    },
    vocab_meaning: (s) => {
      const [word, chosen] = s.pair ?? ['', ''];
      const right = s.examples[0]?.expected ?? '';
      return {
        title: t.meaningTitle(q(word), q(chosen)),
        explain: t.meaningExplain(q(word), q(right)),
      };
    },
    spelling: (s) => {
      const [g, e] = pairOf(s);
      return { title: t.spelling(q(g), q(e)), explain: t.spellingExplain };
    },
    missing_word: (s) => {
      const [, e] = pairOf(s);
      return { title: t.missing(q(e)), explain: t.missingExplain };
    },
    word_order: () => ({ title: t.orderTitle, explain: t.orderExplain }),
  };
}

const ES_NAMES: Names = {
  en: 'inglés',
  es: 'español',
  it: 'italiano',
  fr: 'francés',
  pt: 'portugués',
  zh: 'chino',
  de: 'alemán',
  ja: 'japonés',
};

const ES: CoachText = {
  q: guillemets,
  lang: named(ES_NAMES),
  pick: 'Elige la correcta',
  build: 'Arma la frase',
  spell: 'Escríbela bien',
  meaning: (w) => `¿Qué significa ${guillemets(w)}?`,
  answerIn: (c) => `¿Qué responderías en ${named(ES_NAMES)(c)}?`,
  writeFixIn: (c) => `Escríbelo bien en ${named(ES_NAMES)(c)}`,
  writeIn: (c) => `Escríbelo en ${named(ES_NAMES)(c)}`,
  youAnswered: (g) => `Antes respondiste: ${guillemets(g)}`,
  badgeError: '🎯 Tu error real',
  badgeBefore: (g) => `🎯 Antes: ${guillemets(g)}`,
  badgeChose: (g) => `🎯 Antes elegiste ${guillemets(g)}`,
  badgeRanked: (o) => (o ? `⚔️ Fallada en Ranked vs. ${o}` : '⚔️ Fallada en Ranked'),
  hear: '¿Qué escuchaste?',
  sayIt: '¿Cómo se dice?',
  rankedTitle: 'Tus errores de Ranked',
  spellHint: (g) => `escribiste ${guillemets(g)}`,
  yourPattern: 'Tu patrón',
  short: { word_order: 'Orden', missing_word: 'Frase completa', spelling: 'Ortografía' },
  generic: genericCopies(guillemets, {
    confusion: (a, b) => `Confundes ${a} con ${b}`,
    confusionExplain:
      'Son parecidas, pero no significan lo mismo. Vamos a practicarlas una al lado de la otra.',
    soundAlike: (e, g) => `Al escuchar confundes ${e} con ${g}`,
    soundAlikeExplain: 'Suenan parecido. Fíjate en la sílaba fuerte y en cómo termina cada una.',
    soundAlikePhraseExplain:
      'Escucha la frase entera antes de elegir: quién es el sujeto y cómo termina el verbo cambian todo.',
    meaningTitle: (w, c) => `${w} no es ${c}`,
    meaningExplain: (w, r) => `${w} significa ${r}.`,
    spelling: (g, e) => `Escribes ${g} en lugar de ${e}`,
    spellingExplain:
      'Es la palabra correcta con alguna letra cambiada. Vamos a escribirla un par de veces.',
    missing: (e) => `Te olvidas de ${e}`,
    missingExplain: 'La frase necesita esa palabra para estar completa.',
    orderTitle: 'El orden de las palabras',
    orderExplain: 'Las palabras están bien, pero en otro orden. Vamos a armar frases parecidas.',
  }),
  fallbackTitle: 'Un error que se repite',
  times: (n) => (n === 1 ? 'Te pasó 1 vez' : `Te pasó ${n} veces`),
};

const EN_NAMES: Names = {
  en: 'English',
  es: 'Spanish',
  it: 'Italian',
  fr: 'French',
  pt: 'Portuguese',
  zh: 'Chinese',
  de: 'German',
  ja: 'Japanese',
};

const EN: CoachText = {
  q: curly,
  lang: named(EN_NAMES),
  pick: 'Choose the right one',
  build: 'Build the sentence',
  spell: 'Spell it right',
  meaning: (w) => `What does ${curly(w)} mean?`,
  answerIn: (c) => `What would you answer in ${named(EN_NAMES)(c)}?`,
  writeFixIn: (c) => `Write it correctly in ${named(EN_NAMES)(c)}`,
  writeIn: (c) => `Write it in ${named(EN_NAMES)(c)}`,
  youAnswered: (g) => `Before, you answered: ${curly(g)}`,
  badgeError: '🎯 Your real mistake',
  badgeBefore: (g) => `🎯 Before: ${curly(g)}`,
  badgeChose: (g) => `🎯 You chose ${curly(g)}`,
  badgeRanked: (o) => (o ? `⚔️ Missed in Ranked vs. ${o}` : '⚔️ Missed in Ranked'),
  hear: 'What did you hear?',
  sayIt: 'How do you say it?',
  rankedTitle: 'Your Ranked mistakes',
  spellHint: (g) => `you wrote ${curly(g)}`,
  yourPattern: 'Your pattern',
  short: { word_order: 'Word order', missing_word: 'Full sentence', spelling: 'Spelling' },
  generic: genericCopies(curly, {
    confusion: (a, b) => `You mix up ${a} and ${b}`,
    confusionExplain: 'They look alike but don’t mean the same. Let’s practice them side by side.',
    soundAlike: (e, g) => `When listening, you mix up ${e} and ${g}`,
    soundAlikeExplain: 'They sound alike. Listen for the stressed syllable and how each one ends.',
    soundAlikePhraseExplain:
      'Listen to the whole phrase before choosing: who the subject is and how the verb ends change everything.',
    meaningTitle: (w, c) => `${w} isn’t ${c}`,
    meaningExplain: (w, r) => `${w} means ${r}.`,
    spelling: (g, e) => `You write ${g} instead of ${e}`,
    spellingExplain: 'It’s the right word with a letter off. Let’s write it a couple of times.',
    missing: (e) => `You leave out ${e}`,
    missingExplain: 'The sentence needs that word to be complete.',
    orderTitle: 'Word order',
    orderExplain: 'The words are right, but in a different order. Let’s build similar sentences.',
  }),
  fallbackTitle: 'A mistake you repeat',
  times: (n) => (n === 1 ? 'Happened once' : `Happened ${n} times`),
};

const IT_NAMES: Names = {
  en: 'inglese',
  es: 'spagnolo',
  it: 'italiano',
  fr: 'francese',
  pt: 'portoghese',
  zh: 'cinese',
  de: 'tedesco',
  ja: 'giapponese',
};

const IT: CoachText = {
  q: guillemets,
  lang: named(IT_NAMES),
  pick: 'Scegli quella giusta',
  build: 'Componi la frase',
  spell: 'Scrivila bene',
  meaning: (w) => `Che cosa significa ${guillemets(w)}?`,
  answerIn: (c) => `Che cosa risponderesti in ${named(IT_NAMES)(c)}?`,
  writeFixIn: (c) => `Scrivilo bene in ${named(IT_NAMES)(c)}`,
  writeIn: (c) => `Scrivilo in ${named(IT_NAMES)(c)}`,
  youAnswered: (g) => `Prima avevi risposto: ${guillemets(g)}`,
  badgeError: '🎯 Il tuo errore vero',
  badgeBefore: (g) => `🎯 Prima: ${guillemets(g)}`,
  badgeChose: (g) => `🎯 Prima hai scelto ${guillemets(g)}`,
  badgeRanked: (o) => (o ? `⚔️ Sbagliata in Ranked vs. ${o}` : '⚔️ Sbagliata in Ranked'),
  hear: 'Che cosa hai sentito?',
  sayIt: 'Come si dice?',
  rankedTitle: 'I tuoi errori in Ranked',
  spellHint: (g) => `hai scritto ${guillemets(g)}`,
  yourPattern: 'Il tuo schema',
  short: { word_order: 'Ordine', missing_word: 'Frase completa', spelling: 'Ortografia' },
  generic: genericCopies(guillemets, {
    confusion: (a, b) => `Confondi ${a} con ${b}`,
    confusionExplain:
      'Si somigliano, ma non vogliono dire la stessa cosa. Le esercitiamo una accanto all’altra.',
    soundAlike: (e, g) => `Ascoltando confondi ${e} con ${g}`,
    soundAlikeExplain:
      'Suonano simili. Fai attenzione alla sillaba accentata e a come finisce ciascuna.',
    soundAlikePhraseExplain:
      'Ascolta tutta la frase prima di scegliere: chi è il soggetto e come finisce il verbo cambiano tutto.',
    meaningTitle: (w, c) => `${w} non è ${c}`,
    meaningExplain: (w, r) => `${w} significa ${r}.`,
    spelling: (g, e) => `Scrivi ${g} invece di ${e}`,
    spellingExplain:
      'È la parola giusta con qualche lettera sbagliata. La scriviamo un paio di volte.',
    missing: (e) => `Ti dimentichi ${e}`,
    missingExplain: 'La frase ha bisogno di quella parola per essere completa.',
    orderTitle: 'L’ordine delle parole',
    orderExplain: 'Le parole sono giuste, ma in un altro ordine. Costruiamo frasi simili.',
  }),
  fallbackTitle: 'Un errore che si ripete',
  times: (n) => (n === 1 ? 'Ti è successo 1 volta' : `Ti è successo ${n} volte`),
};

const FR_NAMES: Names = {
  en: 'anglais',
  es: 'espagnol',
  it: 'italien',
  fr: 'français',
  pt: 'portugais',
  zh: 'chinois',
  de: 'allemand',
  ja: 'japonais',
};

const FR: CoachText = {
  q: frQuote,
  lang: named(FR_NAMES),
  pick: 'Choisis la bonne réponse',
  build: 'Construis la phrase',
  spell: 'Écris-le correctement',
  meaning: (w) => `Que veut dire ${frQuote(w)}${NNBSP}?`,
  answerIn: (c) => `Que répondrais-tu en ${named(FR_NAMES)(c)}${NNBSP}?`,
  writeFixIn: (c) => `Écris-le correctement en ${named(FR_NAMES)(c)}`,
  writeIn: (c) => `Écris-le en ${named(FR_NAMES)(c)}`,
  youAnswered: (g) => `Tu avais répondu${NNBSP}: ${frQuote(g)}`,
  badgeError: '🎯 Ta vraie erreur',
  badgeBefore: (g) => `🎯 Avant${NNBSP}: ${frQuote(g)}`,
  badgeChose: (g) => `🎯 Tu avais choisi ${frQuote(g)}`,
  badgeRanked: (o) => (o ? `⚔️ Ratée en Ranked contre ${o}` : '⚔️ Ratée en Ranked'),
  hear: 'Qu’as-tu entendu ?',
  sayIt: 'Comment dit-on ?',
  rankedTitle: 'Tes erreurs en Ranked',
  spellHint: (g) => `tu as écrit ${frQuote(g)}`,
  yourPattern: 'Ton point faible',
  short: { word_order: 'Ordre', missing_word: 'Phrase complète', spelling: 'Orthographe' },
  generic: genericCopies(frQuote, {
    confusion: (a, b) => `Tu confonds ${a} et ${b}`,
    confusionExplain:
      'Ils se ressemblent, mais ne veulent pas dire la même chose. On les travaille côte à côte.',
    soundAlike: (e, g) => `À l’écoute, tu confonds ${e} et ${g}`,
    soundAlikeExplain:
      'Ils se ressemblent à l’oreille. Repère la syllabe accentuée et la fin de chaque mot.',
    soundAlikePhraseExplain:
      'Écoute toute la phrase avant de choisir : le sujet et la fin du verbe changent tout.',
    meaningTitle: (w, c) => `${w} ne veut pas dire ${c}`,
    meaningExplain: (w, r) => `${w} veut dire ${r}.`,
    spelling: (g, e) => `Tu écris ${g} au lieu de ${e}`,
    spellingExplain:
      'C’est le bon mot, avec une lettre qui change. On va l’écrire deux ou trois fois.',
    missing: (e) => `Tu oublies ${e}`,
    missingExplain: 'La phrase a besoin de ce mot pour être complète.',
    orderTitle: 'L’ordre des mots',
    orderExplain:
      'Les mots sont bons, mais dans un autre ordre. On va construire des phrases semblables.',
  }),
  fallbackTitle: 'Une erreur qui revient',
  times: (n) => (n === 1 ? 'C’est arrivé 1 fois' : `C’est arrivé ${n} fois`),
};

const PT_NAMES: Names = {
  en: 'inglês',
  es: 'espanhol',
  it: 'italiano',
  fr: 'francês',
  pt: 'português',
  zh: 'chinês',
  de: 'alemão',
  ja: 'japonês',
};

const PT: CoachText = {
  q: curly,
  lang: named(PT_NAMES),
  pick: 'Escolha a certa',
  build: 'Monte a frase',
  spell: 'Escreva certo',
  meaning: (w) => `O que significa ${curly(w)}?`,
  answerIn: (c) => `O que você responderia em ${named(PT_NAMES)(c)}?`,
  writeFixIn: (c) => `Escreva certo em ${named(PT_NAMES)(c)}`,
  writeIn: (c) => `Escreva em ${named(PT_NAMES)(c)}`,
  youAnswered: (g) => `Antes você respondeu: ${curly(g)}`,
  badgeError: '🎯 Seu erro real',
  badgeBefore: (g) => `🎯 Antes: ${curly(g)}`,
  badgeChose: (g) => `🎯 Antes você escolheu ${curly(g)}`,
  badgeRanked: (o) => (o ? `⚔️ Errou no Ranked vs. ${o}` : '⚔️ Errou no Ranked'),
  hear: 'O que você ouviu?',
  sayIt: 'Como se diz?',
  rankedTitle: 'Seus erros no Ranked',
  spellHint: (g) => `você escreveu ${curly(g)}`,
  yourPattern: 'Seu padrão',
  short: { word_order: 'Ordem', missing_word: 'Frase completa', spelling: 'Ortografia' },
  generic: genericCopies(curly, {
    confusion: (a, b) => `Você confunde ${a} com ${b}`,
    confusionExplain:
      'São parecidas, mas não significam a mesma coisa. Vamos praticar uma ao lado da outra.',
    soundAlike: (e, g) => `Ao ouvir, você confunde ${e} com ${g}`,
    soundAlikeExplain: 'Elas soam parecido. Repare na sílaba tônica e em como cada uma termina.',
    soundAlikePhraseExplain:
      'Ouça a frase inteira antes de escolher: quem é o sujeito e como o verbo termina mudam tudo.',
    meaningTitle: (w, c) => `${w} não é ${c}`,
    meaningExplain: (w, r) => `${w} significa ${r}.`,
    spelling: (g, e) => `Você escreve ${g} em vez de ${e}`,
    spellingExplain: 'É a palavra certa com alguma letra trocada. Vamos escrevê-la algumas vezes.',
    missing: (e) => `Você esquece ${e}`,
    missingExplain: 'A frase precisa dessa palavra para ficar completa.',
    orderTitle: 'A ordem das palavras',
    orderExplain: 'As palavras estão certas, mas em outra ordem. Vamos montar frases parecidas.',
  }),
  fallbackTitle: 'Um erro que se repete',
  times: (n) => (n === 1 ? 'Aconteceu 1 vez' : `Aconteceu ${n} vezes`),
};

/** Por idioma de la persona. */
export const COACH_TEXT: Readonly<Record<string, CoachText>> = {
  es: ES,
  en: EN,
  it: IT,
  fr: FR,
  pt: PT,
};

/** Los textos en el idioma de la persona (español si no hay). */
export const coachText = (source: string): CoachText => COACH_TEXT[source] ?? ES;
