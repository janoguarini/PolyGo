/**
 * Con qué se juega la ronda de 30 segundos del Coach: palabras que ya vio, primero las que falló. Las elige el
 * servidor y viajan en el día (PlanPayload.round), así no se descarga nada más ni aparece algo que no estudió.
 * Las frases salen de los ejercicios del día, que ya traen todos sus órdenes.
 */
import type { PlanItem, PlanMaterials } from './coachPlan';
import { norm } from './coachSession';
import type { RushWord } from './wordRush';

export const ROUND_WORDS = 24;

/** La palabra y su significado, si el error es de una palabra sola. */
function wordOf(i: PlanItem): Pick<RushWord, 'id' | 'text' | 'translationEs'> | null {
  if (!i.visible) return null;
  const id = i.word_ids[0] ?? i.key;
  const p = i.exercise?.payload;
  if (i.exercise && p) {
    const text =
      p.type === 'translation_choice' ? p.word : p.type === 'listen_choice' ? p.audioText : null;
    // «Escucha y elige» la misma palabra escrita no trae el significado.
    return text && norm(text) !== norm(i.exercise.answer)
      ? { id, text, translationEs: i.exercise.answer }
      : null;
  }
  return (i.kind === 'swipe' || i.kind === 'audio' || i.kind === 'connect') &&
    i.prompt &&
    i.expected
    ? { id, text: i.prompt, translationEs: i.expected }
    : null;
}

export function roundWords(ctx: PlanMaterials): RushWord[] {
  const mine = [...ctx.items]
    .sort((a, b) => a.state - b.state || (b.failed_at ?? '').localeCompare(a.failed_at ?? ''))
    .map(wordOf);
  const seen = ctx.words.map((w) => ({ ...w, translationEs: w.translation }));
  const out = new Map<string, RushWord>();
  for (const w of [...mine, ...seen.filter((x) => x.failed), ...seen.filter((x) => !x.failed)]) {
    if (out.size === ROUND_WORDS) break;
    if (!w || out.has(norm(w.text))) continue;
    out.set(norm(w.text), { id: w.id, text: w.text, translationEs: w.translationEs });
  }
  return [...out.values()];
}
