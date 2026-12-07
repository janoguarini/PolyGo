import { languageConfig } from '../../shared/languages';
import type { ContextStimulus, ReadingDocument, StimulusVoice } from '../../shared/exercises';
import { exercisesFor } from '../builders';
import type { ExerciseDef, WordDef } from '../types';

/**
 * Atajos del japonés A1 y A2 (docs/JA_A1_A2.md). Los mismos ejercicios y la misma comprensión en
 * contexto (context_choice) que los demás idiomas: no hay tipos nuevos. Todo el japonés se escribe con
 * espacios entre palabras y partículas («わたし は 学生 です。»).
 */

export const ex = exercisesFor(languageConfig('ja'));

/**
 * Palabra: texto en japonés (kanji sólo los de la lista del curso; si tiene kanji, la escritura en
 * kana va en acceptedTexts), romaji Hepburn (ō, ū; partículas wa / e / o), traducción, ejemplo en
 * japonés (con espacios) y en español. Los verbos van en forma ます con su grupo en tags
 * (verb-godan, verb-ichidan, verb-irregular); los adjetivos con i-adjective o na-adjective.
 */
export const w = (
  id: string,
  text: string,
  romanization: string,
  translation: string,
  exampleJa: string,
  exampleEs: string,
  tags: string[],
  extra: Partial<WordDef> = {},
): WordDef => ({
  id,
  text,
  romanization,
  translation,
  exampleEn: exampleJa,
  exampleEs,
  tags,
  ...extra,
});

/** Velocidad del audio: A1 más lento, A2 un poco menos (nunca acelerado). */
export const JA_A1_RATE = 0.85;
export const JA_A2_RATE = 0.9;
/** B1 (docs/JA_B1.md): textos más largos, audio casi a velocidad normal. */
export const JA_B1_RATE = 0.95;

export const dialogue = (
  id: string,
  setting: string,
  lines: [speaker: string, text: string][],
  rate = JA_A2_RATE,
): ContextStimulus => {
  const speakers = [...new Set(lines.map(([s]) => s))].map((name, i) => ({
    name,
    voice: (i % 2 === 0 ? 'a' : 'b') as StimulusVoice,
  }));
  return {
    kind: 'listening',
    id,
    setting,
    speakers,
    rate,
    lines: lines.map(([speaker, text]) => ({ speaker, text })),
  };
};

export const reading = (
  id: string,
  document: ReadingDocument,
  setting: string,
  lines: string[],
  extra: { title?: string; from?: string; to?: string } = {},
): ContextStimulus => ({ kind: 'reading', id, document, setting, ...extra, lines });

/** Pregunta en español sobre un estímulo. La respuesta va primera: la app mezcla las opciones. */
export const question = (
  id: string,
  stimulus: ContextStimulus,
  q: string,
  answer: string,
  distractors: string[],
  concepts: string[],
  explanation: string,
): ExerciseDef => ({
  id,
  type: 'context_choice',
  skill: stimulus.kind === 'reading' ? 'reading' : 'listening',
  prompt: stimulus.kind === 'reading' ? 'Lee y responde' : 'Escucha y responde',
  payload: { type: 'context_choice', stimulus, question: q, options: [answer, ...distractors] },
  answer,
  words: [],
  concepts,
  explanation,
  recommendedSeconds: stimulus.kind === 'reading' ? 50 : 60,
  consolidate: false,
});
