/**
 * Banco de Ranked avanzado (ver types.ts): arma las filas con id estable y traducciones por idioma de
 * apoyo. Lo cargan scripts/build-ranked-bank-sql.ts (SQL) y los controles de checks.ts.
 */
import { joinHan, tokensOf } from '../builders';
import { EN_C1_NOUNS } from './en/c1-words-nouns';
import { EN_C1_VERBS_ADJECTIVES } from './en/c1-words-verbs-adjectives';
import { EN_IDIOMS } from './en/idioms';
import { EN_C1_SENTENCES, EN_IDIOM_SENTENCES } from './en/sentences';
import { ES_B2_WORDS } from './es/b2-words';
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
  EN_BANK_SOURCES,
  ES_BANK_SOURCES,
  FROM_ES_BANK_SOURCES,
  type RankedBankLevel,
} from './types';
import { ZH_B1_WORDS, ZH_B2_WORDS } from './zh/b-words';
import { ZH_C1_WORDS, ZH_IDIOMS } from './zh/c-words';
import {
  ZH_B1_SENTENCES,
  ZH_B2_SENTENCES,
  ZH_C1_SENTENCES,
  ZH_IDIOM_SENTENCES,
} from './zh/sentences';

export type { RankedBankLevel } from './types';

export const RANKED_BANK_LANGUAGES = ['en', 'es', 'fr', 'it', 'pt', 'zh'] as const;
export type RankedBankLanguage = (typeof RANKED_BANK_LANGUAGES)[number];

/** Idiomas de apoyo de los cursos de cada idioma (orden de las columnas de traducción). */
export const RANKED_BANK_SOURCES: Record<RankedBankLanguage, readonly string[]> = {
  en: EN_BANK_SOURCES,
  es: ES_BANK_SOURCES,
  fr: FROM_ES_BANK_SOURCES,
  it: FROM_ES_BANK_SOURCES,
  pt: FROM_ES_BANK_SOURCES,
  zh: FROM_ES_BANK_SOURCES,
};

const HAN = /\p{Script=Han}/u;

/** Hash estable (FNV-1a, 32 bits) para ids de textos sin letras latinas (chino). */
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

/** Slug del id: el legible si el texto tiene letras latinas; si no (chino), un hash estable. */
const idSlug = (text: string) => bankSlug(text) || `h${stableHash(text.trim())}`;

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

const LEVEL_KEY: Record<RankedBankLevel, string> = { B1: 'b1', B2: 'b2', C1: 'c1', IDIOM: 'idiom' };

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
    id: `${language}.rb.${LEVEL_KEY[level]}.${idSlug(text)}`,
    language,
    level,
    text: text.trim(),
    translations: translationsOf(RANKED_BANK_SOURCES[language], rest),
  }));
}

function sentences(
  language: RankedBankLanguage,
  level: RankedBankLevel,
  rows: readonly SentenceRow[],
): RankedBankSentence[] {
  const n = RANKED_BANK_SOURCES[language].length;
  return rows.map((row) => {
    const sentence = String(row[0] ?? '');
    const accepted = row[1 + n];
    // Chino: las fichas van separadas por espacios (como las lecciones); la respuesta, sin espacios.
    const han = HAN.test(sentence);
    const answerOf = (text: string) => (han ? joinHan(text.trim()) : text.trim());
    return {
      id: `${language}.rb.${LEVEL_KEY[level]}-s.${idSlug(sentence)}`,
      language,
      level,
      tokens: tokensOf(sentence),
      answer: answerOf(sentence),
      acceptedAnswers: (Array.isArray(accepted) ? accepted : []).map((a) => answerOf(String(a))),
      translations: translationsOf(
        RANKED_BANK_SOURCES[language],
        row.slice(1, 1 + n).map((t) => String(t ?? '')),
      ),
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

export function rankedBankWords(language: RankedBankLanguage): RankedBankWord[] {
  switch (language) {
    case 'fr':
    case 'it':
    case 'pt':
    case 'zh':
      return FROM_ES[language].words.flatMap((rows, i) =>
        words(language, FROM_ES_LEVELS[i]!, rows),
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
