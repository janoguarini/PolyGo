/**
 * Consignas y títulos de lo que se GENERA (ejercicios de repaso y lecciones de consolidación,
 * content/builders.ts y content/path.ts) en los cursos de inglés localizados (docs/EN_MULTI_SOURCE.md).
 * Lo escrito se localiza con el catálogo; esto cubre sólo lo que arma el código.
 *
 * Clave: el espacio de ids del curso (`ept`, `eit`, `efr`), que es el `language` de sus PathUnit.
 * Sin dependencias: lo importan builders.ts y path.ts.
 */

export const EN_SRC_NAMESPACES = { pt: 'ept', it: 'eit', fr: 'efr' } as const;
export type EnSrcNamespace = (typeof EN_SRC_NAMESPACES)[keyof typeof EN_SRC_NAMESPACES];

export interface PromptTexts {
  image: string;
  meaning: (word: string) => string;
  translate: string;
  complete: string;
  fill: string;
  order: string;
  listen: string;
  match: string;
  answer: string;
}

export interface PathTexts {
  review: (n: number) => string;
  reviewObjective: (titles: string[]) => string;
  listening: string;
  listeningObjective: string;
  words: string;
  wordsObjective: string;
  final: string;
  finalObjective: (title: string) => string;
}

const curly = (t: string) => `“${t}”`;
const guillemets = (t: string) => `« ${t} »`;

/**
 * Otros cursos localizados con consignas generadas propias (content/from-en/namespaces.ts
 * OTHER_LOCALIZED): esf = español, itf = italiano, ptf = portugués, zhf = chino, jaf = japonés y
 * def = alemán para francófonos; esp = español, frp = francés , itp = italiano, zhp = chino, dep = alemán y jpt = japonés para lusófonos; esi = español y fri = francés para italohablantes.
 */
type Namespace = EnSrcNamespace | 'esf' | 'itf' | 'ptf' | 'zhf' | 'jaf' | 'def' | 'esp' | 'frp' | 'itp' | 'zhp' | 'dep' | 'jpt' | 'esi' | 'fri' | 'pti' | 'zhi' | 'dei' | 'jai';

const PROMPTS: Record<Namespace, PromptTexts> = {
  ept: {
    image: 'O que a imagem mostra?',
    meaning: (w) => `O que significa ${curly(w)}?`,
    translate: 'Traduza para o inglês',
    complete: 'Escreva a palavra completa',
    fill: 'Complete a frase',
    order: 'Ordene as palavras',
    listen: 'Ouça e escolha o que você ouve',
    match: 'Una cada palavra ao seu significado',
    answer: 'Responda em inglês',
  },
  eit: {
    image: 'Che cosa mostra l’immagine?',
    meaning: (w) => `Che cosa significa ${curly(w)}?`,
    translate: 'Traduci in inglese',
    complete: 'Scrivi la parola completa',
    fill: 'Completa la frase',
    order: 'Metti le parole in ordine',
    listen: 'Ascolta e scegli quello che senti',
    match: 'Abbina ogni parola al suo significato',
    answer: 'Rispondi in inglese',
  },
  efr: {
    image: 'Que montre l’image ?',
    meaning: (w) => `Que veut dire ${guillemets(w)} ?`,
    translate: 'Traduis en anglais',
    complete: 'Écris le mot en entier',
    fill: 'Complète la phrase',
    order: 'Remets les mots dans l’ordre',
    listen: 'Écoute et choisis ce que tu entends',
    match: 'Associe chaque mot à sa signification',
    answer: 'Réponds en anglais',
  },
  esf: {
    image: 'Que montre l’image ?',
    meaning: (w) => `Que veut dire ${guillemets(w)} ?`,
    translate: 'Traduis en espagnol',
    complete: 'Écris le mot en entier',
    fill: 'Complète la phrase',
    order: 'Remets les mots dans l’ordre',
    listen: 'Écoute et choisis ce que tu entends',
    match: 'Associe chaque mot à sa signification',
    answer: 'Réponds en espagnol',
  },
  itf: {
    image: 'Que montre l’image ?',
    meaning: (w) => `Que veut dire ${guillemets(w)} ?`,
    translate: 'Traduis en italien',
    complete: 'Écris le mot en entier',
    fill: 'Complète la phrase',
    order: 'Remets les mots dans l’ordre',
    listen: 'Écoute et choisis ce que tu entends',
    match: 'Associe chaque mot à sa signification',
    answer: 'Réponds en italien',
  },
  ptf: {
    image: 'Que montre l’image ?',
    meaning: (w) => `Que veut dire ${guillemets(w)} ?`,
    translate: 'Traduis en portugais',
    complete: 'Écris le mot en entier',
    fill: 'Complète la phrase',
    order: 'Remets les mots dans l’ordre',
    listen: 'Écoute et choisis ce que tu entends',
    match: 'Associe chaque mot à sa signification',
    answer: 'Réponds en portugais',
  },
  // Chino: lo que se escribe es el pinyin (como «Escribe en pinyin» del curso desde español).
  zhf: {
    image: 'Que montre l’image ?',
    meaning: (w) => `Que veut dire ${guillemets(w)} ?`,
    translate: 'Écris en pinyin',
    complete: 'Écris le mot en entier',
    fill: 'Complète la phrase',
    order: 'Remets les mots dans l’ordre',
    listen: 'Écoute et choisis ce que tu entends',
    match: 'Associe chaque mot à sa signification',
    answer: 'Réponds en pinyin',
  },
  // Japonés: como ja-from-en («Translate into Japanese»); el romaji se acepta en las respuestas.
  jaf: {
    image: 'Que montre l’image ?',
    meaning: (w) => `Que veut dire ${guillemets(w)} ?`,
    translate: 'Traduis en japonais',
    complete: 'Écris le mot en entier',
    fill: 'Complète la phrase',
    order: 'Remets les mots dans l’ordre',
    listen: 'Écoute et choisis ce que tu entends',
    match: 'Associe chaque mot à sa signification',
    answer: 'Réponds en japonais',
  },
  def: {
    image: 'Que montre l’image ?',
    meaning: (w) => `Que veut dire ${guillemets(w)} ?`,
    translate: 'Traduis en allemand',
    complete: 'Écris le mot en entier',
    fill: 'Complète la phrase',
    order: 'Remets les mots dans l’ordre',
    listen: 'Écoute et choisis ce que tu entends',
    match: 'Associe chaque mot à sa signification',
    answer: 'Réponds en allemand',
  },
  // Español para lusófonos: portugués de Brasil, como las consignas de ept.
  esp: {
    image: 'O que a imagem mostra?',
    meaning: (w) => `O que significa ${curly(w)}?`,
    translate: 'Traduza para o espanhol',
    complete: 'Escreva a palavra completa',
    fill: 'Complete a frase',
    order: 'Ordene as palavras',
    listen: 'Ouça e escolha o que você ouve',
    match: 'Una cada palavra ao seu significado',
    answer: 'Responda em espanhol',
  },
  frp: {
    image: 'O que a imagem mostra?',
    meaning: (w) => `O que significa ${curly(w)}?`,
    translate: 'Traduza para o francês',
    complete: 'Escreva a palavra completa',
    fill: 'Complete a frase',
    order: 'Ordene as palavras',
    listen: 'Ouça e escolha o que você ouve',
    match: 'Una cada palavra ao seu significado',
    answer: 'Responda em francês',
  },
  itp: {
    image: 'O que a imagem mostra?',
    meaning: (w) => `O que significa ${curly(w)}?`,
    translate: 'Traduza para o italiano',
    complete: 'Escreva a palavra completa',
    fill: 'Complete a frase',
    order: 'Ordene as palavras',
    listen: 'Ouça e escolha o que você ouve',
    match: 'Una cada palavra ao seu significado',
    answer: 'Responda em italiano',
  },
  // Chino: lo que se escribe es el pinyin (como zhf).
  zhp: {
    image: 'O que a imagem mostra?',
    meaning: (w) => `O que significa ${curly(w)}?`,
    translate: 'Escreva em pinyin',
    complete: 'Escreva a palavra completa',
    fill: 'Complete a frase',
    order: 'Ordene as palavras',
    listen: 'Ouça e escolha o que você ouve',
    match: 'Una cada palavra ao seu significado',
    answer: 'Responda em pinyin',
  },
  dep: {
    image: 'O que a imagem mostra?',
    meaning: (w) => `O que significa ${curly(w)}?`,
    translate: 'Traduza para o alemão',
    complete: 'Escreva a palavra completa',
    fill: 'Complete a frase',
    order: 'Ordene as palavras',
    listen: 'Ouça e escolha o que você ouve',
    match: 'Una cada palavra ao seu significado',
    answer: 'Responda em alemão',
  },
  // Japonés: como jaf; el romaji se acepta en las respuestas.
  jpt: {
    image: 'O que a imagem mostra?',
    meaning: (w) => `O que significa ${curly(w)}?`,
    translate: 'Traduza para o japonês',
    complete: 'Escreva a palavra completa',
    fill: 'Complete a frase',
    order: 'Ordene as palavras',
    listen: 'Ouça e escolha o que você ouve',
    match: 'Una cada palavra ao seu significado',
    answer: 'Responda em japonês',
  },
  // Español para italohablantes: italiano, como las consignas de eit.
  esi: {
    image: 'Che cosa mostra l’immagine?',
    meaning: (w) => `Che cosa significa ${curly(w)}?`,
    translate: 'Traduci in spagnolo',
    complete: 'Scrivi la parola completa',
    fill: 'Completa la frase',
    order: 'Metti le parole in ordine',
    listen: 'Ascolta e scegli quello che senti',
    match: 'Abbina ogni parola al suo significato',
    answer: 'Rispondi in spagnolo',
  },
  fri: {
    image: 'Che cosa mostra l’immagine?',
    meaning: (w) => `Che cosa significa ${curly(w)}?`,
    translate: 'Traduci in francese',
    complete: 'Scrivi la parola completa',
    fill: 'Completa la frase',
    order: 'Metti le parole in ordine',
    listen: 'Ascolta e scegli quello che senti',
    match: 'Abbina ogni parola al suo significato',
    answer: 'Rispondi in francese',
  },
  jai: {
    image: 'Che cosa mostra l’immagine?',
    meaning: (w) => `Che cosa significa ${curly(w)}?`,
    translate: 'Traduci in giapponese',
    complete: 'Scrivi la parola completa',
    fill: 'Completa la frase',
    order: 'Metti le parole in ordine',
    listen: 'Ascolta e scegli quello che senti',
    match: 'Abbina ogni parola al suo significato',
    answer: 'Rispondi in giapponese',
  },
  dei: {
    image: 'Che cosa mostra l’immagine?',
    meaning: (w) => `Che cosa significa ${curly(w)}?`,
    translate: 'Traduci in tedesco',
    complete: 'Scrivi la parola completa',
    fill: 'Completa la frase',
    order: 'Metti le parole in ordine',
    listen: 'Ascolta e scegli quello che senti',
    match: 'Abbina ogni parola al suo significato',
    answer: 'Rispondi in tedesco',
  },
  // Chino: lo que se escribe es el pinyin (como zhf y zhp).
  zhi: {
    image: 'Che cosa mostra l’immagine?',
    meaning: (w) => `Che cosa significa ${curly(w)}?`,
    translate: 'Scrivi in pinyin',
    complete: 'Scrivi la parola completa',
    fill: 'Completa la frase',
    order: 'Metti le parole in ordine',
    listen: 'Ascolta e scegli quello che senti',
    match: 'Abbina ogni parola al suo significato',
    answer: 'Rispondi in pinyin',
  },
  pti: {
    image: 'Che cosa mostra l’immagine?',
    meaning: (w) => `Che cosa significa ${curly(w)}?`,
    translate: 'Traduci in portoghese',
    complete: 'Scrivi la parola completa',
    fill: 'Completa la frase',
    order: 'Metti le parole in ordine',
    listen: 'Ascolta e scegli quello che senti',
    match: 'Abbina ogni parola al suo significato',
    answer: 'Rispondi in portoghese',
  },
};

/** Títulos de las lecciones generadas en francés (inglés y español para francófonos). */
const FR_PATH: PathTexts = {
  review: (n) => `Révision ${n}`,
  reviewObjective: (titles) => `Consolider ${titles.map(guillemets).join(' et ')}.`,
  listening: 'Entraînement à l’écoute',
  listeningObjective: 'Reconnaître à l’oral les mots et les phrases de l’unité.',
  words: 'Mots de l’unité',
  wordsObjective: 'Fixer le vocabulaire de l’unité : le reconnaître et l’écrire.',
  final: 'Révision finale',
  finalObjective: (title) => `Montrer tout ce que tu as appris dans ${guillemets(title)}.`,
};

/** Títulos de las lecciones generadas en portugués de Brasil (inglés y español para lusófonos). */
const PT_PATH: PathTexts = {
  review: (n) => `Revisão ${n}`,
  reviewObjective: (titles) => `Consolidar ${titles.map(curly).join(' e ')}.`,
  listening: 'Prática de escuta',
  listeningObjective: 'Reconhecer de ouvido as palavras e frases da unidade.',
  words: 'Palavras da unidade',
  wordsObjective: 'Fixar o vocabulário da unidade: reconhecer e escrever.',
  final: 'Revisão final',
  finalObjective: (title) => `Mostrar tudo o que você aprendeu em ${curly(title)}.`,
};

/** Títulos de las lecciones generadas en italiano (inglés y español para italohablantes). */
const IT_PATH: PathTexts = {
  review: (n) => `Ripasso ${n}`,
  reviewObjective: (titles) => `Consolidare ${titles.map(curly).join(' e ')}.`,
  listening: 'Pratica di ascolto',
  listeningObjective: 'Riconoscere a orecchio le parole e le frasi dell’unità.',
  words: 'Parole dell’unità',
  wordsObjective: 'Fissare il vocabolario dell’unità: riconoscerlo e scriverlo.',
  final: 'Ripasso finale',
  finalObjective: (title) => `Dimostrare tutto quello che hai imparato in ${curly(title)}.`,
};

const PATH: Record<Namespace, PathTexts> = {
  ept: PT_PATH,
  eit: IT_PATH,
  efr: FR_PATH,
  esf: FR_PATH,
  itf: FR_PATH,
  ptf: FR_PATH,
  zhf: FR_PATH,
  jaf: FR_PATH,
  def: FR_PATH,
  esp: PT_PATH,
  frp: PT_PATH,
  itp: PT_PATH,
  zhp: PT_PATH,
  dep: PT_PATH,
  jpt: PT_PATH,
  esi: IT_PATH,
  fri: IT_PATH,
  jai: IT_PATH,
  dei: IT_PATH,
  zhi: IT_PATH,
  pti: IT_PATH,
};

const isNamespace = (language: string): language is Namespace => language in PROMPTS;

export const enSrcPrompts = (language: string): PromptTexts | undefined =>
  isNamespace(language) ? PROMPTS[language] : undefined;

export const enSrcPathTexts = (language: string): PathTexts | undefined =>
  isNamespace(language) ? PATH[language] : undefined;
