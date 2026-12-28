import { hasKana } from '@shared/japanese';
import { hasHan, readingDictionary, type ReadingDictionary } from '@shared/readings';
import { generateQuestions, type RushWord } from '@shared/wordRush';

import type { WordProgressEntry, WordRow } from '@/features/learning/api';
import { JA_EXTRA_READINGS } from '@/features/learning/jaExtraReadings.generated';
import { jaDisplaySegments } from '@/features/learning/jaReadings';
import { zhDisplaySegments } from '@/features/learning/zhFallbackReadings';
import { seededRandom } from '@/features/learning/random';
import { getStrings } from '@/i18n';

import { widgetStrings } from './strings';

/**
 * Contenido de los widgets, calculado en la app (con red y sesión) y entregado al widget como props.
 * El widget corre aislado: no tiene red, sesión ni acceso a Supabase. Todo lo que muestre tiene que
 * viajar acá, como JSON plano.
 */

export const WIDGET_LINKS = {
  // from=widget: cuenta cuántos entran desde ahí (src/app/(tabs)/practice.tsx).
  word: 'polygo://practice?from=widget',
  quiz: 'polygo://review',
} as const;

/**
 * Horas de contenido que se precargan en el timeline de iOS (cada hora, una palabra). 24: en la
 * pantalla de bloqueo la palabra sigue cambiando todo el día aunque la app no se abra.
 */
export const WORD_TIMELINE_HOURS = 24;
export const QUIZ_SIZE = 10;

export type WordCardKind = 'daily' | 'review' | 'mistake' | 'new' | 'studied';

export interface WordCardProps {
  kind: WordCardKind;
  label: string;
  text: string;
  translation: string;
  ipa: string;
  emoji: string;
  example: string;
  /** Chino: el ejemplo en pinyin, debajo del ejemplo (opcional: las props viejas no lo traen). */
  examplePinyin?: string;
  url: string;
  /** Android: agenda de tarjetas (ver withSchedule). iOS usa la timeline del sistema. */
  schedule?: ScheduledCard<WordCardProps>[];
}

export interface QuizQuestion {
  prompt: string;
  /** 'en_es': el enunciado está en inglés; 'es_en': en español. */
  direction: 'en_es' | 'es_en';
  options: string[];
  correct: number;
  /** Chino / japonés: pinyin o romaji de la pregunta (opcional: las props viejas no lo traen). */
  promptReading?: string;
  /** Chino / japonés: lectura de cada opción ('' si esa opción no lleva). */
  optionReadings?: string[];
}

/** Textos fijos del widget de preguntas, en el idioma de la interfaz al sincronizar. */
export interface QuizUi {
  empty: string;
  done: string;
  again: string;
  question: string;
  correct: string;
  was: string;
  result: string;
  next: string;
}

export interface QuizProps {
  questions: QuizQuestion[];
  /** Opcional: las props guardadas antes de esta versión no lo traen (el widget usa español). */
  ui?: QuizUi;
  /** Pregunta actual; === questions.length cuando terminó la ronda. */
  index: number;
  /** Opción elegida en la pregunta actual, −1 si todavía no respondió. */
  chosen: number;
  correctCount: number;
  url: string;
}

/** Tarjeta vacía en español (= props iniciales de src/widgets/PolygoWord). */
export const EMPTY_WORD_CARD: WordCardProps = {
  kind: 'new',
  label: 'POLYGO',
  text: widgetStrings.es.emptyText,
  translation: widgetStrings.es.emptyTranslation,
  ipa: '',
  emoji: '',
  example: '',
  url: WIDGET_LINKS.word,
};

/** Tarjeta vacía en el idioma de la interfaz. */
export function emptyWordCard(): WordCardProps {
  const t = getStrings(widgetStrings);
  return { ...EMPTY_WORD_CARD, text: t.emptyText, translation: t.emptyTranslation };
}

/** Primera letra en mayúscula («hello» → «Hello»); en chino y otras escrituras sin mayúsculas no cambia. */
export const capitalize = (s: string): string =>
  s ? s.charAt(0).toLocaleUpperCase() + s.slice(1) : s;

export function toWordCard(word: WordRow, kind: WordCardKind): WordCardProps {
  return {
    kind,
    label: getStrings(widgetStrings).labels[kind],
    text: capitalize(word.text),
    translation: capitalize(word.translation_es),
    // En chino no hay IPA: va el pinyin de la palabra en la misma línea.
    ipa: word.ipa ?? word.romanization ?? '',
    emoji: word.emoji ?? '',
    example: word.example_en ?? '',
    url: WIDGET_LINKS.word,
  };
}

/** Texto en chino → una línea de pinyin («我一边吃饭。» → «wǒ yìbiān chīfàn.»). */
export function pinyinLine(text: string, dict: ReadingDictionary): string {
  let out = '';
  for (const s of zhDisplaySegments(text, dict)) {
    if (s.reading) out += (out && !/\s$/.test(out) ? ' ' : '') + s.reading;
    else
      out += s.text
        .replace(/[，、]/g, ', ')
        .replace(/。/g, '. ')
        .replace(/！/g, '! ')
        .replace(/？/g, '? ')
        .replace(/[：；]/g, ': ');
  }
  return out
    .replace(/\s+([,.!?:])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Lectura de un texto del curso (pinyin o romaji); null si no es de ese idioma o no se puede leer. */
export type TextReader = (text: string) => string | null;

/**
 * Lector del curso según su banco de palabras: japonés (hay kana) → romaji, palabra por palabra y
 * sólo si se lee entera (mejor nada que un romaji equivocado); chino (hay caracteres Han, sin kana)
 * → pinyin. Otros idiomas: null. El banco es de un solo curso, así que el idioma no se confunde:
 * los kanji japoneses nunca pasan por el pinyin.
 */
export function widgetReader(pool: readonly WordRow[]): TextReader | null {
  if (pool.some((w) => hasKana(w.text))) {
    const dict = new Map<string, string>(JA_EXTRA_READINGS);
    for (const w of pool) if (w.romanization) dict.set(w.text, w.romanization);
    return (text) => {
      if (!hasHan(text) && !hasKana(text)) return null;
      const segments = jaDisplaySegments(text, dict);
      if (segments.length === 0 || segments.some((s) => !s.reading)) return null;
      return segments.map((s) => s.reading).join(' ');
    };
  }
  if (pool.some((w) => hasHan(w.text))) {
    const dict = readingDictionary(pool);
    return (text) => (hasHan(text) ? pinyinLine(text, dict) || null : null);
  }
  return null;
}

/** Chino y japonés: agrega la lectura (pinyin o romaji) del ejemplo a cada tarjeta. */
export function withExamplePinyin(
  timeline: { date: Date; props: WordCardProps }[],
  pool: readonly WordRow[],
): { date: Date; props: WordCardProps }[] {
  const read = widgetReader(pool);
  if (!read) return timeline;
  return timeline.map((e) => {
    const reading = e.props.example ? read(e.props.example) : null;
    return reading ? { ...e, props: { ...e.props, examplePinyin: reading } } : e;
  });
}

/**
 * Qué muestra el widget «Palabra». 'mixed' es el de todos; elegir otro es de PolyGo Plus.
 * La preferencia vale para todos los widgets «Palabra» del teléfono: expo-widgets no permite
 * configurar cada widget por separado (App Intents en iOS / actividad de configuración en Android).
 */
export type WidgetContent = 'mixed' | 'studied' | 'new' | 'review';

/** Opciones en orden; los títulos y descripciones están en strings.ts (`options`). */
export const WIDGET_CONTENT_OPTIONS: { id: WidgetContent }[] = [
  { id: 'mixed' },
  { id: 'studied' },
  { id: 'new' },
  { id: 'review' },
];

/**
 * Orden de las palabras del widget. Variado: la del día, después las del usuario que más le
 * cuestan (vencidas primero), después palabras publicadas que todavía no vio. Los otros modos usan
 * sólo uno de esos grupos; si el grupo está vacío (p. ej. todavía no hay errores) cae en Variado
 * para que el widget nunca quede en blanco. Sin repetidas.
 */
export function rankWidgetWords(
  myWords: readonly WordProgressEntry[],
  pool: readonly WordRow[],
  wordOfDay: WordRow | null,
  now: number,
  content: WidgetContent = 'mixed',
): { word: WordRow; kind: WordCardKind }[] {
  const studied = [...myWords]
    .filter((e) => e.seenCount > 0)
    .sort((a, b) => {
      const dueA = a.nextReviewAt !== null && new Date(a.nextReviewAt).getTime() <= now;
      const dueB = b.nextReviewAt !== null && new Date(b.nextReviewAt).getTime() <= now;
      if (dueA !== dueB) return dueA ? -1 : 1;
      if (a.incorrectCount !== b.incorrectCount) return b.incorrectCount - a.incorrectCount;
      return a.stage - b.stage;
    });
  const studiedIds = new Set(myWords.map((e) => e.word.id));
  const fresh = pool.filter((w) => w.is_published && !studiedIds.has(w.id));

  // Ya estudiadas: todas tus palabras, las que mejor sabes primero (refuerzo). Para repasar: las
  // vencidas y las que te costaron, en ese orden. Nuevas: publicadas que todavía no viste.
  const known = [...studied].sort((a, b) => b.stage - a.stage);
  const toReview = studied.filter(
    (e) =>
      e.incorrectCount > 0 ||
      (e.nextReviewAt !== null && new Date(e.nextReviewAt).getTime() <= now),
  );
  const only =
    content === 'studied'
      ? known.map((e) => ({ word: e.word, kind: 'studied' as const }))
      : content === 'review'
        ? toReview.map((e) => ({
            word: e.word,
            kind: e.incorrectCount > 0 ? ('mistake' as const) : ('review' as const),
          }))
        : content === 'new'
          ? fresh.map((word) => ({ word, kind: 'new' as const }))
          : [];
  if (only.length > 0) return only;

  const seen = new Set<string>();
  const result: { word: WordRow; kind: WordCardKind }[] = [];
  const push = (word: WordRow, kind: WordCardKind) => {
    if (seen.has(word.id)) return;
    seen.add(word.id);
    result.push({ word, kind });
  };
  if (wordOfDay) push(wordOfDay, 'daily');
  for (const entry of studied) push(entry.word, 'review');
  for (const word of fresh) push(word, 'new');
  return result;
}

/** Comienzo de la hora siguiente a `date` (hora local). */
export function nextHour(date: Date): Date {
  const next = new Date(date);
  next.setMinutes(0, 0, 0);
  next.setHours(next.getHours() + 1);
  return next;
}

/** Comienzo del día siguiente a `date` (medianoche local). */
export function nextLocalDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
}

/**
 * Cada cuánto cambia la palabra del widget: 'daily' (gratis, una por día; la de hoy es la palabra del
 * día) o 'hourly' (PolyGo Plus, una por hora).
 */
export type WordCadence = 'daily' | 'hourly';

/** Días que se precargan en modo diario (la app suele abrirse antes de que se acaben). */
export const WORD_TIMELINE_DAYS = 7;

/**
 * Agenda del widget: la primera entrada es ahora y las siguientes al comienzo de cada hora (Plus) o
 * de cada día (gratis). En iOS es la timeline del sistema; en Android viaja en las props (schedule) y
 * el layout elige con la hora del teléfono (ver withSchedule). Precargar evita depender de la red o
 * de abrir la app.
 */
export function buildWordTimeline(
  ranked: readonly { word: WordRow; kind: WordCardKind }[],
  now: Date,
  cadence: WordCadence = 'hourly',
  count = cadence === 'hourly' ? WORD_TIMELINE_HOURS : WORD_TIMELINE_DAYS,
): { date: Date; props: WordCardProps }[] {
  if (ranked.length === 0) return [{ date: now, props: emptyWordCard() }];
  const step = cadence === 'hourly' ? nextHour : nextLocalDay;
  const entries: { date: Date; props: WordCardProps }[] = [];
  let at = now;
  for (let i = 0; i < count; i++) {
    const item = ranked[i % ranked.length]!;
    entries.push({ date: at, props: toWordCard(item.word, item.kind) });
    at = step(at);
  }
  return entries;
}

/**
 * Widget gratis con el Coach: la palabra de cada día es la de la app (la misma del aviso), ya elegida por
 * el servidor. Así no cambia aunque la persona no abra la app. null: no hay para hoy.
 */
export function buildWeekTimeline(
  week: readonly { day: string; word: WordRow }[],
  now: Date,
): { date: Date; props: WordCardProps }[] | null {
  const byDay = new Map(week.map((d) => [d.day, d.word]));
  const entries: { date: Date; props: WordCardProps }[] = [];
  for (let at = now, i = 0; i < WORD_TIMELINE_DAYS; i++, at = nextLocalDay(at)) {
    const word = byDay.get(dayKey(at));
    if (!word) break;
    entries.push({ date: at, props: toWordCard(word, 'daily') });
  }
  return entries.length > 0 ? entries : null;
}

export type RankedWord = { word: WordRow; kind: WordCardKind };

/**
 * Plan de PolyGo Plus (una palabra por hora): por día local (YYYY-MM-DD), el id de la palabra de cada
 * hora (índice 0–23; '' = sin asignar). Se guarda en el teléfono para que volver a abrir la app no
 * reinicie la agenda: lo ya mostrado queda fijo y nunca se repite en el mismo día.
 */
export type HourlyPlan = Record<string, string[]>;

/** Fecha local YYYY-MM-DD. */
export function dayKey(date: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
}

/**
 * Agenda de 24 h de Plus sin palabras repetidas en un mismo día.
 * - `preferred`: lo que eligió mostrar (Variado, Para repasar, …), en orden.
 * - `fallback`: el resto de sus palabras y del curso; completa cuando `preferred` no alcanza para el
 *   día (p. ej. «Para repasar» con 5 palabras).
 * - `previous`: el plan guardado. Las horas de hoy que ya pasaron (y la actual) se conservan; las que
 *   faltan sólo usan palabras que hoy todavía no salieron. Mañana arranca donde terminó hoy.
 * Sólo si el curso entero tiene menos de 24 palabras puede repetirse alguna.
 */
export function planHourlyTimeline(
  preferred: readonly RankedWord[],
  fallback: readonly RankedWord[],
  now: Date,
  previous: HourlyPlan | null,
): { timeline: { date: Date; props: WordCardProps }[]; plan: HourlyPlan } {
  const seen = new Set<string>();
  const candidates = [...preferred, ...fallback].filter((c) =>
    seen.has(c.word.id) ? false : (seen.add(c.word.id), true),
  );
  if (candidates.length === 0) {
    return { timeline: [{ date: now, props: emptyWordCard() }], plan: previous ?? {} };
  }
  const byId = new Map(candidates.map((c) => [c.word.id, c]));
  const today = dayKey(now);
  const tomorrow = dayKey(nextLocalDay(now));
  const hour = now.getHours();

  let cursor = 0;
  const pick = (used: Set<string>): string => {
    for (let n = 0; n < candidates.length; n++) {
      const c = candidates[(cursor + n) % candidates.length]!;
      if (!used.has(c.word.id)) {
        cursor = (cursor + n + 1) % candidates.length;
        used.add(c.word.id);
        return c.word.id;
      }
    }
    // Menos palabras que horas en todo el curso: inevitable repetir.
    const c = candidates[cursor]!;
    cursor = (cursor + 1) % candidates.length;
    return c.word.id;
  };

  const before = previous?.[today] ?? [];
  const todayPlan = Array.from({ length: 24 }, (_, h) => (h < hour ? (before[h] ?? '') : ''));
  // La hora actual ya se está mostrando: se queda (si la palabra sigue existiendo).
  if (before[hour] && byId.has(before[hour])) todayPlan[hour] = before[hour];
  const usedToday = new Set(todayPlan.filter(Boolean));
  for (let h = hour; h < 24; h++) if (!todayPlan[h]) todayPlan[h] = pick(usedToday);

  const usedTomorrow = new Set<string>();
  const tomorrowPlan = Array.from({ length: 24 }, (_, h) => (h < hour ? pick(usedTomorrow) : ''));

  const timeline: { date: Date; props: WordCardProps }[] = [];
  let at = now;
  for (let i = 0; i < WORD_TIMELINE_HOURS; i++) {
    const plan = dayKey(at) === today ? todayPlan : tomorrowPlan;
    // (Cambio de horario: una hora que no quedó planeada muestra la primera.)
    const item = byId.get(plan[at.getHours()] ?? '') ?? candidates[0]!;
    timeline.push({ date: at, props: toWordCard(item.word, item.kind) });
    at = nextHour(at);
  }
  return { timeline, plan: { [today]: todayPlan, [tomorrow]: tomorrowPlan } };
}

/** Una tarjeta de la agenda de Android: desde cuándo vale (ms) y qué muestra. */
export interface ScheduledCard<P> {
  at: number;
  card: P;
}

/**
 * Props para Android (sin timeline en expo-widgets): la primera tarjeta y la agenda completa. El
 * layout se vuelve a ejecutar cada ~30 min (plugins/withWidgetUpdatePeriod.js) y muestra la última
 * tarjeta cuyo `at` ya pasó.
 */
export function withSchedule<P extends object>(
  timeline: readonly { date: Date; props: P }[],
): P & { schedule: ScheduledCard<P>[] } {
  return {
    ...timeline[0]!.props,
    schedule: timeline.map((e) => ({ at: e.date.getTime(), card: e.props })),
  };
}

/**
 * Ronda de preguntas rápidas. Prioriza palabras que el usuario ya estudió (es repaso, no examen);
 * si tiene menos de 4, completa con el resto del currículo publicado.
 */
export function buildQuiz(
  myWords: readonly WordProgressEntry[],
  pool: readonly WordRow[],
  seed: string,
  size = QUIZ_SIZE,
): QuizProps | null {
  const toRush = (w: WordRow): RushWord => ({
    id: w.id,
    text: w.text,
    translationEs: w.translation_es,
  });
  const studied = myWords.filter((e) => e.seenCount > 0).map((e) => toRush(e.word));
  const published = pool.filter((w) => w.is_published).map(toRush);
  // Con 8 o más estudiadas hay distractores variados; con menos se suma el currículo publicado.
  const source = studied.length >= 8 ? studied : dedupeById([...studied, ...published]);
  let questions;
  try {
    questions = generateQuestions(source, size, seededRandom(seed));
  } catch {
    return null;
  }
  // Chino y japonés: la lectura debajo de la pregunta y en cada opción del idioma que se aprende.
  const read = widgetReader(pool);
  return {
    questions: questions.map((q) => {
      const promptReading = read?.(q.prompt) ?? null;
      const optionReadings = read ? q.options.map((o) => read(o) ?? '') : [];
      return {
        prompt: q.prompt,
        direction: q.direction,
        options: q.options,
        correct: q.correctOption,
        ...(promptReading ? { promptReading } : {}),
        ...(optionReadings.some(Boolean) ? { optionReadings } : {}),
      };
    }),
    ui: getStrings(widgetStrings).quiz,
    index: 0,
    chosen: -1,
    correctCount: 0,
    url: WIDGET_LINKS.quiz,
  };
}

function dedupeById(words: RushWord[]): RushWord[] {
  const seen = new Set<string>();
  return words.filter((w) => (seen.has(w.id) ? false : (seen.add(w.id), true)));
}
