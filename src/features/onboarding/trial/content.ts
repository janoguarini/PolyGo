import type { ArcadeSentence } from '@shared/arcade';
import type { CourseDef } from '@shared/courses';
import type { RushWord } from '@shared/wordRush';

import { TRIAL_BANKS } from '../../../../content/trial-bank/banks.generated';

/**
 * Contenido de la partida de prueba para un curso: el banco que viaja con la app
 * (content/trial-bank/select.ts), con la forma que tiene en el servidor de partidas. Las palabras llevan la
 * traducción del curso canónico y, si el curso es otro, la suya en `support`, como en Ranked
 * (localizeChallenge).
 */
export interface TrialContent {
  words: RushWord[];
  sentences: ArcadeSentence[];
  /** Curso cuyas traducciones se muestran; null = las del canónico. */
  supportCourse: string | null;
  /** Chino y japonés: pinyin o romaji por si las palabras del curso todavía no bajaron. */
  readings: { text: string; romanization: string }[];
}

const unitId = (unit: number) => (unit ? `a1-u${String(unit).padStart(2, '0')}` : null);

export function trialContent(course: Pick<CourseDef, 'code' | 'target' | 'source'>): TrialContent {
  const bank = TRIAL_BANKS[course.target]!;
  const column = bank.sources.indexOf(course.source);
  const support = (translations: readonly string[]) =>
    column > 0 ? { support: { [course.code]: translations[column]! } } : {};
  return {
    words: bank.words.map(([text, unit, picture, ...translations], i) => ({
      id: `${course.target}.trial.w${i}`,
      text,
      translationEs: translations[0]!,
      level: 'A1',
      unitId: unitId(unit),
      ...(picture ? { picture } : {}),
      ...support(translations),
    })),
    sentences: bank.sentences.map(([tokens, answer, accepted, unit, ...translations], i) => ({
      id: `${course.target}.trial.s${i}`,
      tokens: tokens.split('|'),
      answer,
      acceptedAnswers: [...accepted],
      translation: translations[0]!,
      unitId: unitId(unit),
      level: 'A1',
      ...support(translations),
    })),
    supportCourse: column > 0 ? course.code : null,
    readings: Object.entries(bank.readings ?? {}).map(([text, romanization]) => ({
      text,
      romanization,
    })),
  };
}
