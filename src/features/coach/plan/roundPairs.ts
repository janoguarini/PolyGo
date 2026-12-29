import { targetText } from '@shared/coachPlan';
import type { PlanSession } from '@shared/coachPlanService';
import { coachCheckAnswer, isFixExercise } from '@shared/coachSession';
import type { Exercise } from '@shared/exercises';

import type { Attempt } from '@/features/learning/player';

/** Lo que entra en la tarjeta sin achicar mucho la letra. */
const MAX_CHARS = 64;

/** Lo correcto contra lo que puso. */
export interface RoundPair {
  id: string;
  /** Qué hay que decir (o la palabra, si las opciones son significados). */
  ask: string;
  right: string;
  wrong: string;
  /** Una palabra: `ask` es la palabra, y las opciones son significados. */
  word?: boolean;
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[.,!?¿¡;:。？！，、…«»"“”'’]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

/** «I ___ happy», con «is» o con la frase ya entera. */
const inSentence = (sentence: string, given: string) => {
  const [before = '', after = ''] = sentence.split(/_{2,}/).map(norm);
  const g = norm(given);
  const whole =
    g.length > before.length + after.length && g.startsWith(before) && g.endsWith(after);
  return whole && before + after ? given : sentence.replace(/_{2,}/, given);
};

function pairOf(e: Exercise, given: string): Omit<RoundPair, 'id'> | null {
  const p = e.payload;
  switch (p.type) {
    case 'translation_choice':
      return { ask: p.word, right: e.answer, wrong: given, word: true };
    case 'fill_blank':
      return { ask: p.translation, right: targetText(e), wrong: inSentence(p.sentence, given) };
    case 'order_words':
      return { ask: p.translation, right: e.answer, wrong: given };
    case 'translate_write':
      return { ask: p.source, right: e.answer, wrong: given };
    case 'complete_word':
      return { ask: p.hint, right: e.answer, wrong: given };
    default:
      // Escuchar, leer un texto o responder una pregunta: sin eso delante, la elección no es clara.
      return null;
  }
}

/** Lo que puso, ¿también vale? (Lo dice el mismo corrector de la sesión.) */
function alsoRight(e: Exercise, given: string): boolean {
  if (e.type !== 'translate_write' && e.type !== 'complete_word') return false;
  return coachCheckAnswer(e, { kind: 'text', value: given }).correct;
}

/**
 * Sus errores de hoy en pares claros: los que trajo la sesión y los que falló recién. Quedan afuera los que
 * tienen otra respuesta válida: ahí «la correcta» se podría discutir.
 */
export function roundPairs(
  session: Pick<PlanSession, 'exercises' | 'items'>,
  attempts: readonly Attempt[],
): RoundPair[] {
  const first = new Map(attempts.filter((a) => a.firstTry).map((a) => [a.exerciseId, a]));
  const out: RoundPair[] = [];
  const used = new Set<string>();
  for (const e of session.exercises) {
    const tried = first.get(e.id);
    if (!tried || isFixExercise(e)) continue;
    const item = session.items[e.id];
    // Una palabra nueva que le salió no tiene error: contra otra de las opciones que vio.
    const other =
      item?.new && 'options' in e.payload ? e.payload.options.find((o) => o !== e.answer) : null;
    const given = (tried.correct ? (item?.given ?? other) : tried.answer)?.trim();
    if (!given) continue;
    if (e.acceptedAnswers.some((o) => norm(o) !== norm(e.answer)) || alsoRight(e, given)) continue;
    const pair = pairOf(e, given);
    if (!pair?.ask.trim()) continue;
    const [right, wrong] = [norm(pair.right), norm(pair.wrong)];
    if (!wrong || right === wrong || used.has(right)) continue;
    if (Math.max(pair.right.length, pair.wrong.length) > MAX_CHARS) continue;
    used.add(right);
    out.push({ id: e.id, ...pair });
  }
  return out;
}
