/**
 * Diagnóstico exprés del Coach (fase 3): para quien todavía no tiene errores guardados.
 *
 * Seis preguntas trampa, cada una apuntando a un error típico de hispanohablantes de su nivel. Lo
 * que responde mal se convierte en patrones con el mismo formato que coach-patterns
 * (CoachPattern), así la sesión sigue igual que con historial: «Caíste en was/were y en la -s de
 * he/she: vamos con eso». Las sesiones gratis impactan aunque no haya datos.
 *
 * Las preguntas de elegir declaran su patrón (más seguro que inferirlo de dos opciones); las de
 * escribir se clasifican con el detector (shared/errorPatterns.ts), que puede encontrar varios
 * patrones en una misma frase.
 */
import {
  classifyError,
  describePattern,
  summarizePatterns,
  type CoachPattern,
} from './coachPatterns';
import type { Classification } from './errorPatterns';
import type { Exercise, UserAnswer } from './exercises';
import { shuffleOrderV1 } from './shuffle';

export type DiagnosticLevel = 'basic' | 'intermediate';

interface ChoiceProbe {
  kind: 'choice';
  pattern: string;
  sentence: string;
  answer: string;
  wrong: string[];
  es: string;
}

interface WriteProbe {
  kind: 'write';
  /** Frase en español para traducir. */
  source: string;
  answer: string;
  accepted: string[];
}

type Probe = ChoiceProbe | WriteProbe;

const PROBES: Record<DiagnosticLevel, Probe[]> = {
  // A1: lo primero que se le escapa a un hispanohablante.
  basic: [
    {
      kind: 'choice',
      pattern: 'en.be_agreement',
      sentence: 'They ___ tired.',
      answer: 'are',
      wrong: ['is'],
      es: 'Están cansados.',
    },
    {
      kind: 'choice',
      pattern: 'en.third_person_s',
      sentence: 'She ___ tennis on Sundays.',
      answer: 'plays',
      wrong: ['play'],
      es: 'Ella juega al tenis los domingos.',
    },
    {
      kind: 'choice',
      pattern: 'en.a_an',
      sentence: 'I eat ___ apple every day.',
      answer: 'an',
      wrong: ['a'],
      es: 'Como una manzana todos los días.',
    },
    {
      kind: 'choice',
      pattern: 'en.false_friend',
      sentence: 'I wrote a very ___ email.',
      answer: 'long',
      wrong: ['large'],
      es: 'Escribí un correo muy largo.',
    },
    {
      kind: 'choice',
      pattern: 'en.too',
      sentence: '— Nice to meet you. — Nice to meet you ___.',
      answer: 'too',
      wrong: ['also'],
      es: '— Encantado. — Igualmente.',
    },
    { kind: 'write', source: 'Mi hermano es alto.', answer: 'My brother is tall.', accepted: [] },
  ],
  // A2 en adelante: tiempos verbales y calcos.
  intermediate: [
    {
      kind: 'choice',
      pattern: 'en.was_were',
      sentence: 'They ___ at home last night.',
      answer: 'were',
      wrong: ['was'],
      es: 'Anoche estaban en casa.',
    },
    {
      kind: 'choice',
      pattern: 'en.perfect_participle',
      sentence: 'She has ___ to the supermarket.',
      answer: 'gone',
      wrong: ['went', 'go'],
      es: 'Se fue al supermercado.',
    },
    {
      kind: 'choice',
      pattern: 'en.perfect_time',
      sentence: 'I ___ to Paris two years ago.',
      answer: 'went',
      wrong: ['have gone'],
      es: 'Fui a París hace dos años.',
    },
    {
      kind: 'choice',
      pattern: 'en.twice',
      sentence: 'I have been to England ___.',
      answer: 'twice',
      wrong: ['two times'],
      es: 'Estuve en Inglaterra dos veces.',
    },
    {
      kind: 'choice',
      pattern: 'en.false_friend',
      sentence: 'I ___ live in Madrid.',
      answer: 'currently',
      wrong: ['actually'],
      es: 'Actualmente vivo en Madrid.',
    },
    {
      kind: 'write',
      source: 'Ayer escribí un correo largo.',
      answer: 'Yesterday I wrote a long email.',
      accepted: ['I wrote a long email yesterday.'],
    },
  ],
};

/** A1 → básico; A2 en adelante → intermedio. */
export const diagnosticLevel = (cefr: string | null | undefined): DiagnosticLevel =>
  !cefr || cefr.toUpperCase().startsWith('A1') ? 'basic' : 'intermediate';

const BLANK = /_{2,}/;

export interface DiagnosticPlan {
  level: DiagnosticLevel;
  exercises: Exercise[];
  /** Frases usadas (para que la sesión que sigue no las repita). */
  sentences: string[];
}

export function buildDiagnostic(level: DiagnosticLevel, seed: string): DiagnosticPlan {
  const exercises = PROBES[level].map((p, i): Exercise => {
    const common = {
      id: `coach-diag-${i}`,
      lessonId: null,
      position: i + 1,
      explanation: null,
      difficulty: 2,
      recommendedSeconds: 25,
      wordIds: [],
    };
    if (p.kind === 'choice') {
      const options = [p.answer, ...p.wrong];
      return {
        ...common,
        type: 'fill_blank',
        skill: 'grammar',
        prompt: 'Elige la correcta',
        payload: {
          type: 'fill_blank',
          sentence: p.sentence,
          translation: p.es,
          options: shuffleOrderV1(options.length, `${seed}:${i}`).map((k) => options[k]!),
        },
        answer: p.answer,
        acceptedAnswers: [],
      };
    }
    return {
      ...common,
      type: 'translate_write',
      skill: 'translation',
      prompt: 'Escríbelo en inglés',
      payload: { type: 'translate_write', source: p.source },
      answer: p.answer,
      acceptedAnswers: p.accepted,
    };
  });
  return {
    level,
    exercises,
    sentences: PROBES[level].map((p) => (p.kind === 'choice' ? p.sentence : p.answer)),
  };
}

/** Lo que respondió en una pregunta del diagnóstico (primer intento). */
export interface DiagnosticAnswer {
  exerciseId: string;
  correct: boolean;
  response: UserAnswer;
}

/** Respuestas del diagnóstico → patrones (los mismos que devolvería coach-patterns). */
export function diagnosticPatterns(
  plan: DiagnosticPlan,
  answers: readonly DiagnosticAnswer[],
  limit = 3,
): CoachPattern[] {
  const probes = PROBES[plan.level];
  const classifications: Classification[] = [];
  for (const a of answers) {
    if (a.correct) continue;
    const i = plan.exercises.findIndex((e) => e.id === a.exerciseId);
    const probe = probes[i];
    if (!probe) continue;
    if (probe.kind === 'choice') {
      if (a.response.kind !== 'option') continue;
      const chosen = a.response.value;
      classifications.push({
        tags: [
          {
            pattern: probe.pattern,
            given: chosen,
            expected: probe.answer,
            pair: [chosen, probe.answer],
            confidence: 'high',
          },
        ],
        givenText: probe.sentence.replace(BLANK, chosen),
        expectedText: probe.sentence.replace(BLANK, probe.answer),
        context: { exerciseType: 'fill_blank', stimulus: probe.sentence, accepted: [probe.answer] },
      });
    } else {
      classifications.push(
        classifyError({
          target: 'en',
          source: 'es',
          type: 'translate_write',
          stimulus: probe.source,
          expected: probe.answer,
          accepted: probe.accepted,
          response: a.response,
        }),
      );
    }
  }
  return summarizePatterns(classifications)
    .slice(0, limit)
    .map((s) => {
      const copy = describePattern(s);
      return {
        key: s.key,
        pattern: s.pattern,
        count: s.count,
        title: copy.title,
        explain: copy.explain,
        pair: s.pair ?? null,
        examples: s.examples,
      };
    });
}
