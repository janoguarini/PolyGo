/**
 * Diagnóstico exprés del Coach (fase 3): para quien todavía no tiene errores guardados.
 *
 * Seis preguntas trampa por nivel, cada una apuntando a un error típico del público del curso (las
 * escribe el kit: coachKit<Target><Source>.ts). Lo que responde mal se convierte en patrones con el
 * mismo formato que coach-patterns (CoachPattern), así la sesión sigue igual que con historial:
 * «Caíste en was/were y en la -s de he/she: vamos con eso». Las sesiones gratis impactan aunque no
 * haya datos.
 *
 * Las preguntas de elegir declaran su patrón (más seguro que inferirlo de dos opciones); las de
 * escribir se clasifican con el detector (shared/errorPatterns.ts), que puede encontrar varios
 * patrones en una misma frase.
 */
import { coachKit, type CoachCourse, type DiagnosticLevel, type Probe } from './coachKits';
import {
  classifyError,
  describePattern,
  summarizePatterns,
  type CoachPattern,
} from './coachPatterns';
import { coachText } from './coachText';
import type { Classification } from './errorPatterns';
import type { Exercise, UserAnswer } from './exercises';
import { shuffleOrderV1 } from './shuffle';

export type { DiagnosticLevel } from './coachKits';

/** A1 → básico; A2 en adelante → intermedio. */
export const diagnosticLevel = (cefr: string | null | undefined): DiagnosticLevel =>
  !cefr || cefr.toUpperCase().startsWith('A1') ? 'basic' : 'intermediate';

const BLANK = /_{2,}/;

export interface DiagnosticPlan {
  course: CoachCourse;
  level: DiagnosticLevel;
  exercises: Exercise[];
  /** Frases usadas (para que la sesión que sigue no las repita). */
  sentences: string[];
}

const probesOf = (course: CoachCourse, level: DiagnosticLevel): readonly Probe[] =>
  coachKit(course)?.probes[level] ?? [];

/** El diagnóstico del curso; null si el curso no tiene kit. */
export function buildDiagnostic(
  course: CoachCourse,
  level: DiagnosticLevel,
  seed: string,
): DiagnosticPlan | null {
  const probes = probesOf(course, level);
  if (probes.length === 0) return null;
  const text = coachText(course.source);
  const exercises = probes.map((p, i): Exercise => {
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
        prompt: text.pick,
        payload: {
          type: 'fill_blank',
          sentence: p.sentence,
          translation: p.help,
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
      prompt: text.writeIn(course.target),
      payload: { type: 'translate_write', source: p.source },
      answer: p.answer,
      acceptedAnswers: p.accepted,
    };
  });
  return {
    course,
    level,
    exercises,
    sentences: probes.map((p) => (p.kind === 'choice' ? p.sentence : p.answer)),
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
  const probes = probesOf(plan.course, plan.level);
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
          target: plan.course.target,
          source: plan.course.source,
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
      const copy = describePattern(s, plan.course);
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
