import type { CoachDay, CoachHomeOn } from './api';
import { daysBetween, type DayResult } from './result';

/** «Confundes «am» con «are»» a mitad de una frase: «confundes…». Lo que empieza con comillas queda igual. */
export const midway = (title: string) => {
  const [first = '', second = ''] = title;
  // «El orden» → «el orden»; «TV» o una sigla no se toca.
  return second === second.toLocaleLowerCase() ? first.toLocaleLowerCase() + title.slice(1) : title;
};

export interface VoiceCopy {
  errors: (n: number, topic: string, times: number) => string;
  startThere: string;
  escaped: (yesterday: boolean) => string;
  ready: (n: number, yesterday: boolean) => string;
  topicAll: (topic: string, n: number) => string;
  topicSome: (topic: string, right: number, n: number) => string;
  opensTomorrow: string;
  checkTomorrow: string;
}

/** Con menos que esto, «lo que más se te escapa» sería exagerar. */
const MIN_ERRORS = 3;
const MIN_TIMES = 2;

/**
 * Lo que el Coach dice en la tarjeta de hoy. Cada frase tiene su condición y habla de algo que la sesión de
 * hoy trae de verdad. Sin dato, null: la tarjeta muestra el motivo de siempre.
 */
export function todayLine(
  t: VoiceCopy,
  home: Pick<CoachHomeOn, 'voice'>,
  day: CoachDay,
  today: string,
): string | null {
  const v = home.voice;
  if (!v) return null;
  if (v.escaped_on) return t.escaped(daysBetween(v.escaped_on, today) === 1);
  if (v.ready > 0 && v.ready_on) return t.ready(v.ready, daysBetween(v.ready_on, today) === 1);
  if (!v.top || v.errors < MIN_ERRORS || v.top.times < MIN_TIMES) return null;
  const said = t.errors(v.errors, midway(v.top.title), v.top.times);
  return day.kind === 'topic' && day.topic_key === v.top.key ? `${said} ${t.startThere}` : said;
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
