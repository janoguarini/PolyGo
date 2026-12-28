import type { CoachCounts, SessionItem } from '@shared/coachPlan';
import { targetText } from '@shared/coachPlan';
import type { PlanSession } from '@shared/coachPlanService';
import type { Exercise } from '@shared/exercises';

import type { Attempt } from '@/features/learning/player';

import type { CoachFinishResult } from '../coachFinish';

/**
 * El final del día, con lo que pasó de verdad. Los números son los del servidor; sin conexión, se calculan
 * con lo que vino en la sesión (misma regla: Superado = le salió otro día y hoy otra vez).
 */
export interface DayPhrase {
  /** La frase o palabra en el idioma que aprende, y qué significa si es una palabra. */
  text: string;
  meaning: string | null;
  given: string | null;
  item: SessionItem;
}

export interface DayResult {
  right: number;
  total: number;
  /** Lo que quedó Superado: el centro de la pantalla. */
  mastered: DayPhrase[];
  /** Algo que antes falló y hoy salió a la primera. null = no hubo nada: no se inventa. */
  improved: DayPhrase | null;
  /** La frase de otro día que hoy se le escapó. */
  escaped: DayPhrase | null;
  masteredBefore: number;
  masteredNow: number;
}

const isWord = (e: Exercise) => e.type === 'translation_choice' || e.type === 'listen_choice';

export function phraseOf(exercise: Exercise, item: SessionItem): DayPhrase {
  const word = isWord(exercise);
  return {
    text: word ? targetText(exercise) : (item.expected ?? exercise.answer),
    meaning: word ? exercise.answer : null,
    given: item.given && item.given !== item.expected ? item.given : null,
    item,
  };
}

/** Las frases primero: se nota más el cambio que en una palabra. */
const words = (p: DayPhrase) => p.text.trim().split(/\s+/).length;

export function dayResult(
  session: Pick<PlanSession, 'exercises' | 'items' | 'counts'>,
  attempts: readonly Attempt[],
  today: string,
  server: CoachFinishResult | null,
): DayResult {
  const first = new Map<string, boolean>();
  for (const a of attempts) if (a.firstTry) first.set(a.exerciseId, a.correct);
  const done = session.exercises
    .filter((e) => first.has(e.id))
    .map((e) => ({
      ok: first.get(e.id)!,
      phrase: phraseOf(e, session.items[e.id] ?? { key: e.id, origin: 'coach' }),
    }));

  const mastered = done
    .filter(({ ok, phrase: { item } }) =>
      server?.mastered
        ? server.mastered.includes(item.key)
        : ok && item.state === 1 && Boolean(item.last_ok_on && item.last_ok_on < today),
    )
    .map((d) => d.phrase)
    .sort((a, b) => words(b) - words(a));
  const improved = done
    .filter(({ ok, phrase }) => ok && phrase.item.failed_at && phrase.item.state !== 2)
    .map((d) => d.phrase)
    // Con lo que puso antes, y las frases primero.
    .sort((a, b) => Number(Boolean(b.given)) - Number(Boolean(a.given)) || words(b) - words(a));
  const escaped = done.find(({ ok, phrase }) => !ok && phrase.item.review)?.phrase ?? null;
  const before = (server?.counts_before ?? session.counts).mastered;
  return {
    right: done.filter((d) => d.ok).length,
    total: done.length,
    mastered,
    improved: improved[0] ?? null,
    escaped,
    masteredBefore: before,
    masteredNow: server?.counts?.mastered ?? before + mastered.length,
  };
}

/** Días entre dos fechas AAAA-MM-DD. */
export const daysBetween = (from: string, to: string) =>
  Math.max(0, Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000));

const plain = (s: string) => s.toLowerCase().replace(/[.,!?¿¡;:。？！，、]/g, '');

/**
 * La frase nueva partida en trozos, con lo que no estaba en la vieja marcado («too»). Por palabras; en
 * chino y japonés, por caracteres.
 */
export function newParts(given: string | null, now: string): { text: string; isNew: boolean }[] {
  if (!given) return [{ text: now, isNew: false }];
  const cjk = /[\u3040-\u30ff\u3400-\u9fff]/.test(now);
  const split = (s: string) => (cjk ? [...s] : s.split(/(\s+)/)).filter(Boolean);
  const a = split(given).map(plain);
  const b = split(now);
  const key = b.map(plain);
  // Subsecuencia común más larga: lo que queda afuera es lo nuevo.
  const len = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let k = b.length - 1; k >= 0; k--) {
      len[i]![k] =
        a[i] === key[k] ? len[i + 1]![k + 1]! + 1 : Math.max(len[i + 1]![k]!, len[i]![k + 1]!);
    }
  }
  const out: { text: string; isNew: boolean }[] = [];
  let i = 0;
  b.forEach((text, k) => {
    while (i < a.length && a[i] !== key[k] && len[i + 1]![k]! >= len[i]![k + 1]!) i++;
    const same = i < a.length && a[i] === key[k];
    if (same) i++;
    const isNew = !same && Boolean(key[k]!.trim());
    const last = out[out.length - 1];
    if (last && (last.isNew === isNew || !text.trim())) last.text += text;
    else out.push({ text, isNew });
  });
  return out;
}

export type { CoachCounts };
