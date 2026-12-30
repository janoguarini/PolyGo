import type { DayResult } from './result';

export interface VoiceCopy {
  topicAll: (topic: string, n: number) => string;
  topicSome: (topic: string, right: number, n: number) => string;
  opensTomorrow: string;
  checkTomorrow: string;
}

/**
 * Lo que dice al terminar: cómo le fue con el tema de hoy y, si mañana puede seguir, qué va a pasar. Lo de
 * mañana sale sólo si la próxima sesión lo trae seguro (reviewParts, en shared/coachPlan.ts).
 */
export function finalLine(
  t: VoiceCopy,
  result: Pick<DayResult, 'topic' | 'missedOwn' | 'gotToday' | 'gotTotal'>,
  hasTomorrow: boolean,
): string | null {
  const { topic, missedOwn, gotToday, gotTotal } = result;
  const said =
    topic && topic.total >= 2 && topic.right > 0
      ? topic.right === topic.total
        ? t.topicAll(topic.title, topic.total)
        : t.topicSome(topic.title, topic.right, topic.total)
      : null;
  // Abre con uno de los que se le escaparon. Si no, con hasta 2 que le salieron: si hay más, no se sabe cuáles.
  const next = !hasTomorrow
    ? null
    : missedOwn > 0
      ? t.opensTomorrow
      : gotToday > 0 && gotTotal <= 2
        ? t.checkTomorrow
        : null;
  return [said, next].filter(Boolean).join(' ') || null;
}
