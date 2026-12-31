import type { ArcadeSentence } from '../../shared/arcade';
import { A2_EXPANSION_PATH } from '../a2-expansion';
import { joinHan, tokensOf } from '../builders';
import { languageConfig } from '../../shared/languages';
import { DE_B1_PATH, DE_PATH } from '../de-course';
import { ES_PATH } from '../es-course';
import { FR_PATH } from '../fr-course';
import { CURRICULUM_PATH, idPrefix, type PathUnit } from '../index';
import { IT_PATH } from '../it-course';
import { JA_B1_PATH, JA_PATH } from '../ja-course';
import { lessonExerciseId } from '../path';
import { withOrderVariants } from '../order-variants';
import { PT_PATH } from '../pt-course';
import { ZH_PATH } from '../zh-course';
import { EN_WORD_RUSH } from './en';
import { ES_WORD_RUSH } from './es';
import { FR_WORD_RUSH } from './fr';
import { IT_WORD_RUSH } from './it';
import { PT_WORD_RUSH } from './pt';
import type { WordRushBank, WordRushLevel, WordRushSentenceDef } from './types';
import { ZH_WORD_RUSH } from './zh';

export type { WordRushBank, WordRushSentenceDef, WordRushVariantDef } from './types';

export const WORD_RUSH_LANGUAGES = ['en', 'es', 'it', 'pt', 'fr', 'zh', 'de', 'ja'] as const;
export type WordRushLanguage = (typeof WORD_RUSH_LANGUAGES)[number];

export const WORD_RUSH_BANKS: Record<WordRushLanguage, WordRushBank> = {
  en: EN_WORD_RUSH,
  es: ES_WORD_RUSH,
  it: IT_WORD_RUSH,
  pt: PT_WORD_RUSH,
  fr: FR_WORD_RUSH,
  zh: ZH_WORD_RUSH,
  // Alemán y japonés: alcanzan las frases de las lecciones (A1–B1) y el banco avanzado.
  de: { language: 'de', sentences: [], variants: [], names: [] },
  ja: {
    language: 'ja',
    sentences: [],
    variants: [],
    names: [],
    onlyOrder: [
      { exercise: 'ja-a1-u07-l01-e08', reason: 'いま va antes de lo que se pregunta' },
      { exercise: 'ja-a1-u07-l02-e07', reason: 'いま va antes de la hora' },
      { exercise: 'ja-a1-u13-l01-e07', reason: 'el día es el tema de la frase (は)' },
      { exercise: 'ja-a1-u14-l03-e07', reason: 'el día es el tema de la frase (は)' },
      { exercise: 'ja-a1-u14-l05-e08', reason: 'きのう の depende de てんき' },
    ],
  },
};

/**
 * Unidades publicadas de cada curso, según el contenido local y la última integración registrada
 * (2026-11-23): inglés A1 U1–U12 y A2 U1–U17 (U13–U14 de A1 y el cierre están cargados sin publicar);
 * italiano, portugués y chino A1 U1–U16 y A2; francés y español A1 y A2; alemán y japonés A1–B1. Es lo que lee
 * loadSentences (order_words de lecciones publicadas). No se verificó contra la base de producción.
 */
export const PUBLISHED_PATHS: Record<WordRushLanguage, readonly PathUnit[]> = {
  en: [
    ...CURRICULUM_PATH.filter((u) => u.language === 'en'),
    ...A2_EXPANSION_PATH.filter((u) => u.language === 'en'),
  ],
  it: [...CURRICULUM_PATH.filter((u) => u.language === 'it'), ...IT_PATH],
  pt: [...CURRICULUM_PATH.filter((u) => u.language === 'pt'), ...PT_PATH],
  zh: [...CURRICULUM_PATH.filter((u) => u.language === 'zh'), ...ZH_PATH],
  fr: FR_PATH,
  es: ES_PATH,
  de: [...DE_PATH, ...DE_B1_PATH],
  ja: [...JA_PATH, ...JA_B1_PATH],
};

/** En chino la respuesta va sin espacios; en japonés quedan (separan cada palabra y su lectura). */
const joinsHan = (language: string) => languageConfig(language).script === 'han';

export const unitIdOf = (language: string, level: WordRushLevel | string, position: number) =>
  `${idPrefix(language)}${level.toLowerCase()}-u${String(position).padStart(2, '0')}`;

/** Una frase de lección como la arma loadSentences (con las variantes de Word Rush, si tiene). */
export interface LessonSentence extends ArcadeSentence {
  lessonId: string;
}

/** order_words de las lecciones publicadas, con el mismo id que en la base. Sin variantes. */
export function lessonSentences(language: WordRushLanguage): LessonSentence[] {
  return pathSentences(PUBLISHED_PATHS[language]);
}

/** Lo mismo para las unidades de cualquier curso (los que parten de otro idioma tienen su propio camino). */
export function pathSentences(path: readonly PathUnit[]): LessonSentence[] {
  const out: LessonSentence[] = [];
  for (const u of path) {
    const unitId = unitIdOf(u.language, u.level, u.unit.position);
    for (const lesson of u.lessons) {
      lesson.exercises.forEach((e, i) => {
        if (e.type !== 'order_words') return;
        const p = e.payload as { tokens?: unknown; translation?: unknown };
        if (!Array.isArray(p.tokens) || !p.tokens.every((t) => typeof t === 'string')) return;
        if (typeof p.translation !== 'string') return;
        out.push({
          id: lessonExerciseId(lesson, i),
          lessonId: lesson.id,
          tokens: p.tokens as string[],
          answer: e.answer,
          acceptedAnswers: e.acceptedAnswers ?? [],
          translation: p.translation,
          unitId,
        });
      });
    }
  }
  return out;
}

/** Una frase nueva del banco como la leería el servidor. */
export function bankSentence(language: string, def: WordRushSentenceDef): ArcadeSentence {
  const han = joinsHan(language);
  const answer = han ? joinHan(def.sentence) : def.sentence;
  return {
    id: def.id,
    tokens: tokensOf(def.sentence),
    answer,
    acceptedAnswers: withOrderVariants(
      language,
      answer,
      (def.accepted ?? []).map((a) => (han ? joinHan(a) : a)),
    ),
    translation: def.translation,
    unitId: unitIdOf(language, def.level, def.unit),
  };
}

/**
 * Todo lo que Word Rush podría usar en un curso: las frases de las lecciones publicadas (con los
 * órdenes válidos que les agrega el banco) y las frases nuevas del banco. Después pasa por los filtros
 * de siempre (sentencePool: nivel, largo, contenido roto, conectores, duplicados).
 */
export function wordRushSentences(language: WordRushLanguage): ArcadeSentence[] {
  const bank = WORD_RUSH_BANKS[language];
  const extra = new Map<string, string[]>();
  for (const v of bank.variants)
    extra.set(v.exercise, [...(extra.get(v.exercise) ?? []), ...v.accepted]);
  const lessons = lessonSentences(language).map(({ lessonId: _lesson, ...s }): ArcadeSentence => {
    const more = extra.get(s.id) ?? [];
    const han = joinsHan(language);
    const accepted = [...s.acceptedAnswers, ...more.map((a) => (han ? joinHan(a) : a))];
    return { ...s, acceptedAnswers: [...new Set(accepted)] };
  });
  return [...lessons, ...bank.sentences.map((d) => bankSentence(language, d))];
}

/** Sólo las frases de las lecciones publicadas, sin nada del banco (el estado anterior). */
export function lessonOnlySentences(language: WordRushLanguage): ArcadeSentence[] {
  return lessonSentences(language).map(({ lessonId: _lesson, ...s }) => s);
}
