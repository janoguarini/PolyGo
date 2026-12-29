/**
 * Con qué se juega la ronda de 30 segundos del Coach: palabras que ya vio, primero las que falló. Las elige el
 * servidor y viajan en el día (PlanPayload.round), así no se descarga nada más ni aparece algo que no estudió.
 * Las frases salen de los ejercicios del día, que ya traen todos sus órdenes.
 */
import type { PlanItem, PlanMaterials } from './coachPlan';
import { norm } from './coachSession';
import type { Exercise } from './exercises';
import type { RushWord } from './wordRush';

export const ROUND_WORDS = 24;
/** Con cuántas alcanza para jugar todos los formatos. */
export const ROUND_MIN_WORDS = 6;

type Word = Pick<RushWord, 'id' | 'text' | 'translationEs'>;

/** La palabra y su significado, si el ejercicio es de una palabra sola. */
function wordIn(e: Exercise, id: string): Word | null {
  const p = e.payload;
  const text =
    p.type === 'translation_choice' ? p.word : p.type === 'listen_choice' ? p.audioText : null;
  // «Escucha y elige» la misma palabra escrita no trae el significado.
  return text && norm(text) !== norm(e.answer) ? { id, text, translationEs: e.answer } : null;
}

function wordOf(i: PlanItem): Word | null {
  if (!i.visible) return null;
  const id = i.word_ids[0] ?? i.key;
  if (i.exercise) return wordIn(i.exercise, id);
  return (i.kind === 'swipe' || i.kind === 'audio' || i.kind === 'connect') &&
    i.prompt &&
    i.expected
    ? { id, text: i.prompt, translationEs: i.expected }
    : null;
}

/** Junta sin repetir ninguna, hasta `max`. */
function collect(list: readonly (Word | null)[], max: number): RushWord[] {
  const out = new Map<string, RushWord>();
  for (const w of list) {
    if (out.size >= max) break;
    if (!w || out.has(norm(w.text))) continue;
    out.set(norm(w.text), { id: w.id, text: w.text, translationEs: w.translationEs });
  }
  return [...out.values()];
}

/**
 * La ronda de una sesión extra: las palabras de esa sesión, con las nuevas. Si no llegan a las que hacen falta para
 * jugar, se completa hasta ahí con las que ya estudió.
 */
export function extraRoundWords(ctx: PlanMaterials, exercises: readonly Exercise[]): RushWord[] {
  const own = exercises.map((e) => wordIn(e, e.wordIds[0] ?? e.id));
  const session = collect(own, ROUND_WORDS);
  return session.length >= ROUND_MIN_WORDS
    ? session
    : collect([...session, ...roundWords(ctx)], ROUND_MIN_WORDS);
}

export function roundWords(ctx: PlanMaterials): RushWord[] {
  const mine = [...ctx.items]
    .sort((a, b) => a.state - b.state || (b.failed_at ?? '').localeCompare(a.failed_at ?? ''))
    .map(wordOf);
  const seen = ctx.words.map((w) => ({ ...w, translationEs: w.translation }));
  return collect(
    [...mine, ...seen.filter((x) => x.failed), ...seen.filter((x) => !x.failed)],
    ROUND_WORDS,
  );
}
