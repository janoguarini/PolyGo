import { useEffect, useMemo, useRef } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';

import type { AnswerVerdict } from '@shared/answers';
import type { PlanSession } from '@shared/coachPlanService';
import { markDiff, whyWrong, type Gloss } from '@shared/coachWhy';
import type { Exercise } from '@shared/exercises';

import { Text } from '@/design-system';
import type { AnswerMarks } from '@/features/learning/components/AnswerRecap';
import type { StageAnswer } from '@/features/learning/components/SessionPlayer';
import { useStrings } from '@/i18n';
import { coachGameStrings } from '@/i18n/screens/coachGame';

import { trackCoach } from './events';

/** Con una sola palabra no hay parte que marcar: está mal entera. */
export function sentenceMarks(
  exercise: Exercise,
  verdict: AnswerVerdict,
  answer: string | null,
): AnswerMarks | null {
  const given = answer?.trim();
  const meaning = exercise.type === 'translation_choice' || exercise.type === 'context_choice';
  if (verdict.correct || !given || meaning) return null;
  const marks = markDiff(given, verdict.expected);
  const some = marks.right.some((p) => !p.marked) && marks.given.some((p) => !p.marked);
  return some ? marks : null;
}

/**
 * Por qué falló, en una línea y sólo si es seguro (shared/coachWhy.ts). Si no, no dice nada: la parte
 * equivocada ya quedó marcada arriba.
 */
export function WhyNote({
  a,
  session,
  gloss,
}: {
  a: StageAnswer;
  session: PlanSession;
  gloss: Gloss;
}) {
  const t = useStrings(coachGameStrings);
  const { exercise, verdict, attempts } = a;
  const response = attempts.at(-1)?.response;
  const why = useMemo(
    () =>
      verdict.correct || !response
        ? null
        : whyWrong({
            exercise,
            answer: response,
            fromLesson: session.items[exercise.id]?.origin === 'lesson',
            course: session.course,
            gloss,
          }),
    [exercise, verdict, response, session, gloss],
  );

  const sent = useRef(false);
  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    if (why) trackCoach('coach_why_shown', { type: why.type, topic: why.pattern ?? 'none' });
    // Android lee el panel solo (accessibilityLiveRegion). En iPhone se dice una vez, entero.
    if (Platform.OS === 'ios') {
      AccessibilityInfo.announceForAccessibility(
        verdict.correct ? t.sayRight : `${t.sayWrong(verdict.expected)} ${why?.text ?? ''}`.trim(),
      );
    }
  }, [why, verdict, t]);

  return why?.text ? <Text color="textStrong">{why.text}</Text> : null;
}
