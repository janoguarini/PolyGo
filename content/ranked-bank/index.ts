/**
 * Banco de Ranked avanzado (ver types.ts): arma las filas con id estable y traducciones por idioma de
 * apoyo. Lo cargan scripts/build-ranked-bank-sql.ts (SQL) y los controles de checks.ts.
 */
import { translationsOverlap } from '../../shared/arcade';
import { languageConfig } from '../../shared/languages';
import { joinHan, tokensOf } from '../builders';
import { withOrderVariants } from '../order-variants';
import { DE_B2_SENTENCES, DE_C1_SENTENCES, DE_IDIOM_SENTENCES } from './de/sentences';
import { DE_B2_WORDS, DE_C1_WORDS, DE_IDIOMS } from './de/words';
import { EN_C1_NOUNS } from './en/c1-words-nouns';
import { EN_C1_VERBS_ADJECTIVES } from './en/c1-words-verbs-adjectives';
import { EN_IDIOMS } from './en/idioms';
import { EN_C1_SENTENCES, EN_IDIOM_SENTENCES } from './en/sentences';
import { ES_B2_WORDS } from './es/b2-words';
import { JA_B2_SENTENCES, JA_C1_SENTENCES, JA_IDIOM_SENTENCES } from './ja/sentences';
import { JA_B2_WORDS, JA_C1_WORDS, JA_IDIOMS } from './ja/words';
import { PICTURE_OBJECTS, PICTURE_READINGS, type PictureRow } from './pictures';
import { ES_C1_WORDS } from './es/c1-words';
import { ES_IDIOMS } from './es/idioms';
import { ES_B1_SENTENCES, ES_B2_SENTENCES } from './es/sentences-b';
import { ES_C1_SENTENCES, ES_IDIOM_SENTENCES } from './es/sentences-c';
import { FR_B1_WORDS, FR_B2_WORDS } from './fr/b-words';
import { FR_C1_WORDS, FR_IDIOMS } from './fr/c-words';
import {
  FR_B1_SENTENCES,
  FR_B2_SENTENCES,
  FR_C1_SENTENCES,
  FR_IDIOM_SENTENCES,
} from './fr/sentences';
import { IT_B1_WORDS, IT_B2_WORDS } from './it/b-words';
import { IT_C1_WORDS, IT_IDIOMS } from './it/c-words';
import {
  IT_B1_SENTENCES,
  IT_B2_SENTENCES,
  IT_C1_SENTENCES,
  IT_IDIOM_SENTENCES,
} from './it/sentences';
import { PT_B1_WORDS, PT_B2_WORDS } from './pt/b-words';
import { PT_C1_WORDS, PT_IDIOMS } from './pt/c-words';
import {
  PT_B1_SENTENCES,
  PT_B2_SENTENCES,
  PT_C1_SENTENCES,
  PT_IDIOM_SENTENCES,
} from './pt/sentences';
import {
  DE_JA_BANK_SOURCES,
  EN_BANK_SOURCES,
  ES_BANK_SOURCES,
  FROM_ES_BANK_SOURCES,
  type BankSupport,
  type RankedBankLevel,
} from './types';
import { ES_BANK_FR } from './es/support-fr';
import { ES_BANK_IT } from './es/support-it';
import { ES_BANK_PT } from './es/support-pt';
import { FR_BANK_EN } from './fr/support-en';
import { FR_BANK_IT } from './fr/support-it';
import { FR_BANK_PT } from './fr/support-pt';
import { IT_BANK_EN } from './it/support-en';
import { IT_BANK_FR } from './it/support-fr';
import { IT_BANK_PT } from './it/support-pt';
import { ZH_BANK_IT } from './zh/support-it';
import { ZH_BANK_PT } from './zh/support-pt';
import { PT_BANK_EN } from './pt/support-en';
import { PT_BANK_IT } from './pt/support-it';
import { PT_BANK_FR } from './pt/support-fr';
import { ZH_BANK_EN } from './zh/support-en';
import { ZH_BANK_FR } from './zh/support-fr';
import { ZH_B1_WORDS, ZH_B2_WORDS } from './zh/b-words';
import { ZH_C1_WORDS, ZH_IDIOMS } from './zh/c-words';
import {
  ZH_B1_SENTENCES,
  ZH_B2_SENTENCES,
  ZH_C1_SENTENCES,
  ZH_IDIOM_SENTENCES,
} from './zh/sentences';

export type { RankedBankLevel } from './types';

export const RANKED_BANK_LANGUAGES = ['en', 'es', 'fr', 'it', 'pt', 'zh', 'de', 'ja'] as const;
/** Los que ya están cargados en producción (20270118120100 y 20270221120100): sus archivos no cambian. */
export const FIRST_BANK_LANGUAGES = ['en', 'es', 'fr', 'it', 'pt', 'zh'] as const;
export type RankedBankLanguage = (typeof RANKED_BANK_LANGUAGES)[number];

/** Idiomas de apoyo que vienen en las columnas de las filas (en ese orden). */
const ROW_SOURCES: Record<RankedBankLanguage, readonly string[]> = {
  en: EN_BANK_SOURCES,
  es: ES_BANK_SOURCES,
  fr: FROM_ES_BANK_SOURCES,
  it: FROM_ES_BANK_SOURCES,
  pt: FROM_ES_BANK_SOURCES,
  zh: FROM_ES_BANK_SOURCES,
  de: DE_JA_BANK_SOURCES,
  ja: DE_JA_BANK_SOURCES,
};

/**
 * Idiomas de apoyo que van aparte (support-<idioma>.ts, texto → traducción): los de los cursos para
 * angloparlantes y francófonos (es-from-fr, es-/fr-/it-/zh-from-pt, fr-from-en, it/pt/zh-from-en y -from-fr).
 */
const EXTRA_SUPPORT: Record<RankedBankLanguage, Readonly<Record<string, BankSupport>>> = {
  en: {},
  es: { fr: ES_BANK_FR, pt: ES_BANK_PT, it: ES_BANK_IT },
  fr: { en: FR_BANK_EN, pt: FR_BANK_PT, it: FR_BANK_IT },
  it: { en: IT_BANK_EN, fr: IT_BANK_FR, pt: IT_BANK_PT },
  pt: { en: PT_BANK_EN, fr: PT_BANK_FR, it: PT_BANK_IT },
  zh: { en: ZH_BANK_EN, fr: ZH_BANK_FR, pt: ZH_BANK_PT, it: ZH_BANK_IT },
  de: {},
  ja: {},
};

/** Idiomas de apoyo de los cursos de cada idioma: los de las columnas y después los de support-*.ts. */
export const RANKED_BANK_SOURCES: Record<RankedBankLanguage, readonly string[]> =
  Object.fromEntries(
    (Object.keys(ROW_SOURCES) as RankedBankLanguage[]).map((l) => [
      l,
      [...ROW_SOURCES[l], ...Object.keys(EXTRA_SUPPORT[l])],
    ]),
  ) as unknown as Record<RankedBankLanguage, readonly string[]>;

/** Las traducciones de support-*.ts de un texto (vacías si falta: checks.ts lo marca). */
function extraTranslations(language: RankedBankLanguage, text: string): Record<string, string> {
  return Object.fromEntries(
    Object.entries(EXTRA_SUPPORT[language]).map(([source, map]) => {
      const value = (map[text.trim()] ?? '').trim();
      return [source, source === 'fr' ? frenchSpacing(value) : value];
    }),
  );
}

/** Hash estable (FNV-1a, 32 bits) para ids de textos sin letras latinas (chino, japonés). */
function stableHash(text: string): string {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

export interface RankedBankWord {
  id: string;
  language: RankedBankLanguage;
  level: RankedBankLevel;
  text: string;
  /** Por idioma de apoyo (es, pt, it, fr…). */
  translations: Record<string, string>;
  /** Sólo los objetos con imagen (pictures.ts): el emoji del microjuego «Imagen». */
  emoji?: string;
}

export interface RankedBankSentence {
  id: string;
  language: RankedBankLanguage;
  level: RankedBankLevel;
  tokens: string[];
  answer: string;
  acceptedAnswers: string[];
  translations: Record<string, string>;
}

/** Espacio fino no separable antes de ? ! : ; en francés (misma convención que los cursos). */
const frenchSpacing = (text: string) => text.replace(/ ([?!:;])/g, ' $1');

/** Slug estable a partir del inglés: «a piece of cake» → «a-piece-of-cake». */
export function bankSlug(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
    .replace(/-+$/g, '');
}

/** «ä ö ü ß» → «ae oe ue ss»: «schon» y «schön» no pueden dar el mismo id. */
const germanLatin = (text: string) =>
  text.replace(/[äöüÄÖÜ]/g, (c) => `${c.normalize('NFD')[0]}e`).replace(/ß/g, 'ss');

/** Slug del id: el legible si el texto tiene letras latinas; en chino y japonés, un hash estable. */
const idSlug = (language: RankedBankLanguage, text: string) =>
  (language === 'ja' ? '' : bankSlug(language === 'de' ? germanLatin(text) : text)) ||
  `h${stableHash(text.trim())}`;

function translationsOf(
  sources: readonly string[],
  values: readonly string[],
): Record<string, string> {
  return Object.fromEntries(
    sources.map((source, i) => {
      const value = (values[i] ?? '').trim();
      return [source, source === 'fr' ? frenchSpacing(value) : value];
    }),
  );
}

const LEVEL_KEY: Record<RankedBankLevel, string> = {
  A1: 'a1',
  A2: 'a2',
  B1: 'b1',
  B2: 'b2',
  C1: 'c1',
  IDIOM: 'idiom',
};

/** Columna de cada idioma en una fila de pictures.ts. */
const PICTURE_COLUMN: Record<RankedBankLanguage, 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9> = {
  en: 2,
  es: 3,
  pt: 4,
  it: 5,
  fr: 6,
  zh: 7,
  de: 8,
  ja: 9,
};

/** Primera alternativa de «a / b»: el nombre que se muestra cuando ese idioma es el que se aprende. */
const firstName = (value: string) => value.split(' / ')[0]!.trim();

/**
 * Objetos con imagen de un idioma (pictures.ts). Id estable por el inglés: `<idioma>.rb.pic.<slug>`
 * (mismo objeto, mismo slug en todos los idiomas). Las traducciones de apoyo, de las columnas de los
 * idiomas de apoyo de ese idioma (con sus alternativas).
 */
export function pictureWords(language: RankedBankLanguage): RankedBankWord[] {
  const sources = RANKED_BANK_SOURCES[language];
  return PICTURE_OBJECTS.map((row: PictureRow) => {
    const [emoji, level, en] = row;
    return {
      id: `${language}.rb.pic.${bankSlug(en)}`,
      language,
      level,
      text: firstName(row[PICTURE_COLUMN[language]]),
      translations: translationsOf(
        sources,
        sources.map((s) => row[PICTURE_COLUMN[s as RankedBankLanguage]]),
      ),
      emoji,
    };
  });
}

/** Fila de palabra: [texto, traducción por cada idioma de apoyo, en el orden de RANKED_BANK_SOURCES]. */
type WordRow = readonly string[];
/** Fila de frase: [frase, traducciones…, otros órdenes (opcional)]. */
type SentenceRow = readonly (string | readonly string[] | undefined)[];

function words(
  language: RankedBankLanguage,
  level: RankedBankLevel,
  rows: readonly WordRow[],
): RankedBankWord[] {
  return rows.map(([text = '', ...rest]) => ({
    id: `${language}.rb.${LEVEL_KEY[level]}.${idSlug(language, text)}`,
    language,
    level,
    text: text.trim(),
    translations: {
      ...translationsOf(ROW_SOURCES[language], rest),
      ...extraTranslations(language, text),
    },
  }));
}

function sentences(
  language: RankedBankLanguage,
  level: RankedBankLevel,
  rows: readonly SentenceRow[],
): RankedBankSentence[] {
  const n = ROW_SOURCES[language].length;
  return rows.map((row) => {
    const sentence = String(row[0] ?? '');
    const accepted = row[1 + n];
    // Chino: las fichas van separadas por espacios (como las lecciones); la respuesta, sin espacios.
    // En japonés los espacios quedan: separan las palabras de su lectura.
    const han = languageConfig(language).script === 'han';
    const answerOf = (text: string) => (han ? joinHan(text.trim()) : text.trim());
    return {
      id: `${language}.rb.${LEVEL_KEY[level]}-s.${idSlug(language, sentence)}`,
      language,
      level,
      tokens: tokensOf(sentence),
      answer: answerOf(sentence),
      acceptedAnswers: withOrderVariants(
        language,
        answerOf(sentence),
        (Array.isArray(accepted) ? accepted : []).map((a) => answerOf(String(a))),
      ),
      translations: {
        ...translationsOf(
          ROW_SOURCES[language],
          row.slice(1, 1 + n).map((t) => String(t ?? '')),
        ),
        // Clave de las frases: la respuesta (en chino, sin los espacios entre fichas).
        ...extraTranslations(language, answerOf(sentence)),
      },
    };
  });
}

/** Francés, italiano, portugués y chino: B1, B2, C1 y dichos, con el mismo armado. */
const FROM_ES = {
  fr: {
    words: [FR_B1_WORDS, FR_B2_WORDS, FR_C1_WORDS, FR_IDIOMS],
    sentences: [FR_B1_SENTENCES, FR_B2_SENTENCES, FR_C1_SENTENCES, FR_IDIOM_SENTENCES],
  },
  it: {
    words: [IT_B1_WORDS, IT_B2_WORDS, IT_C1_WORDS, IT_IDIOMS],
    sentences: [IT_B1_SENTENCES, IT_B2_SENTENCES, IT_C1_SENTENCES, IT_IDIOM_SENTENCES],
  },
  pt: {
    words: [PT_B1_WORDS, PT_B2_WORDS, PT_C1_WORDS, PT_IDIOMS],
    sentences: [PT_B1_SENTENCES, PT_B2_SENTENCES, PT_C1_SENTENCES, PT_IDIOM_SENTENCES],
  },
  zh: {
    words: [ZH_B1_WORDS, ZH_B2_WORDS, ZH_C1_WORDS, ZH_IDIOMS],
    sentences: [ZH_B1_SENTENCES, ZH_B2_SENTENCES, ZH_C1_SENTENCES, ZH_IDIOM_SENTENCES],
  },
} as const;
const FROM_ES_LEVELS: readonly RankedBankLevel[] = ['B1', 'B2', 'C1', 'IDIOM'];

/** Alemán y japonés: B2, C1 y dichos (sus cursos llegan a B1). */
const DE_JA_LEVELS: readonly RankedBankLevel[] = ['B2', 'C1', 'IDIOM'];
const JA_WORD_ROWS = [JA_B2_WORDS, JA_C1_WORDS, JA_IDIOMS];
const JA_SENTENCE_ROWS = [JA_B2_SENTENCES, JA_C1_SENTENCES, JA_IDIOM_SENTENCES];
/** Las filas de japonés traen el romaji en la segunda columna: aparte (jaBankReadings). */
const withoutRomaji = (rows: readonly SentenceRow[]) =>
  rows.map(([text, , ...rest]): SentenceRow => [text, ...rest]);

/** Todo el japonés del banco con su romaji (los mismos espacios en los dos). */
export function jaBankReadings(): (readonly [text: string, romaji: string])[] {
  return [
    ...Object.entries(PICTURE_READINGS),
    ...[...JA_WORD_ROWS, ...JA_SENTENCE_ROWS].flat().map((r) => [r[0], r[1]] as const),
  ];
}

/**
 * Todo el banco de palabras de un idioma: el vocabulario avanzado y los objetos con imagen. Un objeto
 * cuyo texto ya está en el vocabulario avanzado no se repite (el texto es único por idioma):
 *   - mismo significado (las traducciones se superponen): esa fila pasa a ser el objeto (nivel,
 *     traducciones y emoji del objeto) y conserva su id;
 *   - otro significado (fr «avocat» = abogado): el objeto no entra en ese idioma.
 */
export function rankedBankWords(language: RankedBankLanguage): RankedBankWord[] {
  const source = RANKED_BANK_SOURCES[language][0]!;
  const pictures = new Map(pictureWords(language).map((p) => [p.text.trim().toLowerCase(), p]));
  const words = advancedWords(language).map((w) => {
    const key = w.text.trim().toLowerCase();
    const picture = pictures.get(key);
    if (!picture) return w;
    pictures.delete(key);
    const same = translationsOverlap(
      w.translations[source] ?? '',
      picture.translations[source] ?? '',
    );
    return same ? { ...picture, id: w.id } : w;
  });
  return [...words, ...pictures.values()];
}

/** Vocabulario avanzado (B1–C1 y dichos) que no está en los cursos. */
export function advancedWords(language: RankedBankLanguage): RankedBankWord[] {
  switch (language) {
    case 'fr':
    case 'it':
    case 'pt':
    case 'zh':
      return FROM_ES[language].words.flatMap((rows, i) =>
        words(language, FROM_ES_LEVELS[i]!, rows),
      );
    case 'de':
      return [DE_B2_WORDS, DE_C1_WORDS, DE_IDIOMS].flatMap((rows, i) =>
        words('de', DE_JA_LEVELS[i]!, rows),
      );
    case 'ja':
      return JA_WORD_ROWS.flatMap((rows, i) =>
        words('ja', DE_JA_LEVELS[i]!, withoutRomaji(rows) as WordRow[]),
      );
    case 'en':
      return [
        ...words('en', 'C1', EN_C1_NOUNS),
        ...words('en', 'C1', EN_C1_VERBS_ADJECTIVES),
        ...words('en', 'IDIOM', EN_IDIOMS),
      ];
    case 'es':
      return [
        ...words('es', 'B2', ES_B2_WORDS),
        ...words('es', 'C1', ES_C1_WORDS),
        ...words('es', 'IDIOM', ES_IDIOMS),
      ];
  }
}

export function rankedBankSentences(language: RankedBankLanguage): RankedBankSentence[] {
  switch (language) {
    case 'fr':
    case 'it':
    case 'pt':
    case 'zh':
      return FROM_ES[language].sentences.flatMap((rows, i) =>
        sentences(language, FROM_ES_LEVELS[i]!, rows),
      );
    case 'de':
      return [DE_B2_SENTENCES, DE_C1_SENTENCES, DE_IDIOM_SENTENCES].flatMap((rows, i) =>
        sentences('de', DE_JA_LEVELS[i]!, rows),
      );
    case 'ja':
      return JA_SENTENCE_ROWS.flatMap((rows, i) =>
        sentences('ja', DE_JA_LEVELS[i]!, withoutRomaji(rows)),
      );
    case 'en':
      return [
        ...sentences('en', 'C1', EN_C1_SENTENCES),
        ...sentences('en', 'IDIOM', EN_IDIOM_SENTENCES),
      ];
    case 'es':
      return [
        ...sentences('es', 'B1', ES_B1_SENTENCES),
        ...sentences('es', 'B2', ES_B2_SENTENCES),
        ...sentences('es', 'C1', ES_C1_SENTENCES),
        ...sentences('es', 'IDIOM', ES_IDIOM_SENTENCES),
      ];
  }
}
