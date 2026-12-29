import { useEffect, useMemo, useRef } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';

import type { PlanSession } from '@shared/coachPlanService';
import { whyWrong, type Gloss } from '@shared/coachWhy';

import { Text } from '@/design-system';
import type { StageAnswer } from '@/features/learning/components/SessionPlayer';
import { useStrings } from '@/i18n';
import { coachGameStrings } from '@/i18n/screens/coachGame';

import { trackCoach } from './events';

/**
 * Por qué falló, en una línea y sólo si es seguro (shared/coachWhy.ts). Si no, no dice nada: la parte
 * que faltaba ya está en verde arriba.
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
      // Al acertar sólo se explica la lectura de un texto, como en las lecciones.
      !response || (verdict.correct && exercise.type !== 'context_choice')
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
    if (why && !verdict.correct)
      trackCoach('coach_why_shown', { type: why.type, topic: why.pattern ?? 'none' });
    // Android lee el panel solo (accessibilityLiveRegion). En iPhone se dice una vez, entero.
    if (Platform.OS === 'ios') {
      AccessibilityInfo.announceForAccessibility(
        `${verdict.correct ? t.sayRight : t.sayWrong(verdict.expected)} ${why?.text ?? ''}`.trim(),
      );
    }
  }, [why, verdict, t]);

  return why?.text ? <Text color="textStrong">{why.text}</Text> : null;
}
