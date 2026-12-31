/**
 * Reglas puras de Word Rush: preguntas, puntuación y resultado.
 * Las usa el servidor para decidir y la app para explicar las reglas. Tests: shared/__tests__/wordRush.test.ts.
 */

import { WORD_RUSH, type QuestionKind, type QuestionView } from './protocol';
import { apostropheOnly, canonicalForm, editDistance } from './answers';
import { TIERS, getRank, type MatchOutcome, type TierId } from './ranking';

export interface RushWord {
  id: string;
  text: string;
  translationEs: string;
  emoji?: string | null;
  /**
   * Imagen curada para el microjuego «Imagen» de Ranked (shared/arcade.ts): sólo la traen los objetos
   * del banco de Ranked (content/ranked-bank/pictures.ts). `emoji` (de las lecciones) no se usa ahí.
   */
  picture?: string | null;
  /** Nivel del currículo (A1, A2); ver wordLevel. */
  level?: string | null;
  /**
   * Unidad que introduce la palabra (words.unit_id). Ranked arma el mazo sólo con las unidades
   * comunes a los jugadores (fase C.7, rush_common_unit_ids).
   */
  unitId?: string | null;
  /**
   * Ranked compartido entre cursos del mismo idioma (docs/RANKED_SHARED_POOL.md): la traducción de esta
   * misma palabra (mismo inglés) en el curso de otro asiento, por código de curso
   * (`{ 'en-from-pt': 'olá' }`). `translationEs` es la del curso canónico. Ausente en las partidas de
   * un solo curso: todo queda como siempre.
   */
  support?: Readonly<Record<string, string>>;
}

/**
 * Niveles de contenido de Ranked, de más fácil a más difícil. A1–C1 salen de la unidad de cada
 * palabra o frase (wordLevel); IDIOM son dichos y expresiones de nativos (fase 3 del banco).
 */
export const RUSH_LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'IDIOM'] as const;
export type RushLevel = (typeof RUSH_LEVEL_ORDER)[number];

/**
 * Mezcla de niveles por rango (peso de cada nivel en la partida; suman 1). Cada rango sube la
 * dificultad: Oro ya es mayormente A2/B1, Platino B1/B2, y de Diamante arriba manda C1 con dichos de
 * nativos. Así un A1 no se sostiene en Oro y un Gran Maestro tiene que saber de verdad. Si un idioma
 * no tiene un nivel todavía, su peso pasa al nivel más cercano que sí tenga (rushLevelMix).
 * Espejo en SQL (sólo qué niveles entran, sin pesos): public.rush_levels.
 */
export const RANKED_LEVEL_MIX: Readonly<Record<TierId, Partial<Record<RushLevel, number>>>> = {
  bronze: { A1: 1 },
  silver: { A1: 0.6, A2: 0.4 },
  gold: { A1: 0.1, A2: 0.5, B1: 0.4 },
  platinum: { A2: 0.2, B1: 0.5, B2: 0.3 },
  emerald: { B1: 0.35, B2: 0.5, C1: 0.15 },
  diamond: { B2: 0.45, C1: 0.4, IDIOM: 0.15 },
  master: { B2: 0.25, C1: 0.55, IDIOM: 0.2 },
  grandmaster: { B2: 0.15, C1: 0.55, IDIOM: 0.3 },
};

/** Niveles que pide el rango de `rating` (con peso > 0), de más fácil a más difícil. */
export function rushLevels(rating: number): readonly RushLevel[] {
  const mix = RANKED_LEVEL_MIX[getRank(rating).tier.id];
  return RUSH_LEVEL_ORDER.filter((level) => (mix[level] ?? 0) > 0);
}

/**
 * Mezcla efectiva para un idioma: los pesos del rango sobre los niveles que hay (`available`). El
 * peso de un nivel que falta pasa al más cercano de abajo que exista (C1 → B2 → B1…; los dichos, a
 * C1 y así). Nunca hacia arriba: un rango bajo jamás recibe algo más difícil de lo que pide. Sin
 * ningún nivel disponible: vacío. Pesos normalizados (suman 1).
 */
export function rushLevelMix(
  rating: number,
  available: ReadonlySet<string>,
): Map<RushLevel, number> {
  const mix = RANKED_LEVEL_MIX[getRank(rating).tier.id];
  const result = new Map<RushLevel, number>();
  const has = (i: number) =>
    i >= 0 && i < RUSH_LEVEL_ORDER.length && available.has(RUSH_LEVEL_ORDER[i]!);
  for (const [level, weight] of Object.entries(mix) as [RushLevel, number][]) {
    if (!weight) continue;
    const at = RUSH_LEVEL_ORDER.indexOf(level);
    let target = -1;
    for (let i = at; i >= 0 && target < 0; i--) if (has(i)) target = i;
    if (target < 0) continue;
    const key = RUSH_LEVEL_ORDER[target]!;
    result.set(key, (result.get(key) ?? 0) + weight);
  }
  const total = [...result.values()].reduce((a, b) => a + b, 0);
  for (const [k, v] of result) result.set(k, total > 0 ? v / total : 0);
  return result;
}

/**
 * Desde Oro, las «mentiras» de Swipe y los distractores de Audio salen de preferencia del mismo nivel
 * (y de la misma unidad) que la respuesta: parecidas de verdad, no regaladas.
 */
export const closeDistractors = (rating: number) =>
  rating >= TIERS.find((t) => t.id === 'gold')!.minRating;

/**
 * Nivel de una palabra según su unidad: a1-uNN, a2-uNN o, en otros idiomas, it-a1-uNN (content/index.ts);
 * en los cursos localizados de un mismo idioma, con el prefijo de su curso: ept-a1-uNN
 * (docs/EN_MULTI_SOURCE.md).
 */
export function wordLevel(unitId: string | null | undefined): string | null {
  // A1–C2: antes sólo reconocía A1/A2, así que B1/B2 nunca podían entrar aunque un rango los pidiera.
  const match = /^(?:[a-z]{2,3}-)?([abc][12])-u\d+$/i.exec(unitId ?? '');
  return match ? match[1]!.toUpperCase() : null;
}

/**
 * Palabras para una partida con ese rating (en partidas entre personas, el más bajo de los dos).
 * Si de esos niveles no alcanzan para armar preguntas, se usan todas.
 */
export function rushPool<T extends RushWord>(words: readonly T[], rating: number): T[] {
  const mix = levelMixFor(words, (w) => w.level, RUSH_MIN_LEVEL_ITEMS.words, rating);
  const pool = words.filter((w) => w.level != null && mix.has(w.level as RushLevel));
  return dedupeWords(pool).length >= WORD_RUSH.optionsPerQuestion ? pool : [...words];
}

/**
 * Mínimo de contenido para que un nivel cuente como disponible en un idioma: con menos, su peso pasa
 * al nivel vecino (rushLevelMix) en vez de repetir siempre las mismas pocas palabras o frases.
 */
export const RUSH_MIN_LEVEL_ITEMS = { words: 24, sentences: 8 } as const;

/**
 * Mezcla del rango para estos elementos: con los niveles que tienen al menos `min`; si ninguno llega
 * (idioma o banco chico), con los que tengan algo. Siempre dentro de lo que pide el rango (y sus
 * vecinos, rushLevelMix): nunca «cualquier nivel».
 */
export function levelMixFor<T>(
  items: readonly T[],
  levelOf: (item: T) => string | null | undefined,
  min: number,
  rating: number,
): Map<RushLevel, number> {
  const mix = rushLevelMix(rating, availableLevels(items, levelOf, min));
  return mix.size > 0 ? mix : rushLevelMix(rating, availableLevels(items, levelOf, 1));
}

/** Niveles con al menos `min` elementos. */
export function availableLevels<T>(
  items: readonly T[],
  levelOf: (item: T) => string | null | undefined,
  min: number,
): Set<string> {
  const counts = new Map<string, number>();
  for (const item of items) {
    const level = levelOf(item);
    if (level) counts.set(level, (counts.get(level) ?? 0) + 1);
  }
  return new Set([...counts].filter(([, n]) => n >= min).map(([level]) => level));
}

/**
 * Traducción tal como se muestra en Word Rush: sin las aclaraciones entre paréntesis, que en
 * una pregunta rápida sobran («fui / fue (go)» → «fui / fue»). Espejo: public.rush_label.
 */
export function rushLabel(translation: string): string {
  return translation.replace(/\s*\([^)]*\)/g, '').trim();
}

export interface RushQuestion {
  index: number;
  wordId: string;
  direction: QuestionView['direction'];
  prompt: string;
  options: string[];
  correctOption: number;
  /** Imagen de la palabra si es inequívoca (ver pictureEmojis): habilita preguntas con imagen. */
  emoji?: string;
  /** Pregunta para escribir (ver withWriting): options = [respuesta]. */
  write?: boolean;
}

/**
 * Desde Oro, una de cada `every` preguntas pide escribir la palabra en inglés (sin opciones).
 * Escribir lleva más tiempo: en esas preguntas la ventana del bonus de velocidad se multiplica por
 * `timeFactor`, y el bot también tarda eso más. Espejo en SQL: public.rush_writing y la columna
 * 'write' de public.rush_questions; el guion del bot en public.start_bot_match.
 */
export const WRITING = {
  minRating: TIERS.find((t) => t.id === 'gold')!.minRating,
  every: 3,
  timeFactor: 2,
} as const;

/**
 * En chino y japonés no hay preguntas para escribir: nunca se piden caracteres (espejo:
 * public.rush_writing_for).
 */
export const writingEnabled = (rating: number, language?: string | null) =>
  rating >= WRITING.minRating && language !== 'zh' && language !== 'ja';

/** Qué preguntas son para escribir cuando el modo está activo: la 3.ª, 6.ª, 9.ª… */
export const isWriteIndex = (index: number) => index % WRITING.every === WRITING.every - 1;

/**
 * Convierte en «escribir en inglés» las preguntas que tocan: el enunciado pasa a ser la palabra en
 * español y la única opción, la palabra en inglés (no hacen falta distractores).
 */
export function withWriting(questions: readonly RushQuestion[]): RushQuestion[] {
  return questions.map((q) => {
    if (!isWriteIndex(q.index)) return q;
    const correct = q.options[q.correctOption]!;
    const english = q.direction === 'es_en' ? correct : q.prompt;
    const spanish = q.direction === 'es_en' ? q.prompt : correct;
    return {
      ...q,
      direction: 'es_en',
      prompt: spanish,
      options: [english],
      correctOption: 0,
      write: true,
    };
  });
}

/**
 * Respuesta escrita: mismas reglas que en las lecciones (mayúsculas, espacios, apóstrofos
 * tipográficos y contracciones no importan; un error de tipeo se tolera en palabras de 8 letras o
 * más, pero un apóstrofo que falta o sobra no es un error de tipeo).
 */
export function checkWritten(typed: string, expected: string): { correct: boolean; typo: boolean } {
  const a = canonicalForm(typed);
  const b = canonicalForm(expected);
  if (a === b) return { correct: true, typo: false };
  const typo = b.length >= 8 && editDistance(a, b) <= 1 && !apostropheOnly(a, b);
  return { correct: typo, typo };
}

/** Milisegundos que cuentan para el bonus de velocidad (las de escribir tienen más margen). */
export const pointsElapsed = (
  question: Pick<RushQuestion, 'write'> | undefined,
  elapsedMs: number,
) => (question?.write ? Math.floor(elapsedMs / WRITING.timeFactor) : elapsedMs); // = división entera de SQL

/**
 * Genera la secuencia de preguntas de una partida (la misma para ambos jugadores).
 * `random` debe devolver [0, 1); el servidor usa una fuente criptográfica.
 */
export function generateQuestions(
  words: readonly RushWord[],
  count: number,
  random: () => number,
  optionsPerQuestion: number = WORD_RUSH.optionsPerQuestion,
): RushQuestion[] {
  const usable = dedupeWords(words).map((w) => ({
    ...w,
    translationEs: rushLabel(w.translationEs),
  }));
  if (usable.length < optionsPerQuestion) {
    throw new Error(`Word Rush necesita al menos ${optionsPerQuestion} palabras distintas`);
  }

  const questions: RushQuestion[] = [];
  let deck: RushWord[] = [];
  let previous: string | null = null;
  for (let index = 0; index < count; index++) {
    if (deck.length === 0) deck = shuffle(usable, random);
    // Evita repetir la misma palabra dos veces seguidas al rearmar el mazo.
    if (deck[0]!.id === previous && deck.length > 1) deck.push(deck.shift()!);
    const word = deck.shift()!;
    previous = word.id;

    const direction: QuestionView['direction'] = random() < 0.5 ? 'en_es' : 'es_en';
    const display = (w: RushWord) => (direction === 'en_es' ? w.translationEs : w.text);
    const correct = display(word);
    // Un distractor no puede compartir texto ni traducción con la palabra: "hi" y "hello" → "hola"
    // dejarían dos opciones válidas.
    // Los primeros distintos del mazo mezclado (mismo resultado que mezclar, quitar repetidos y cortar,
    // pero se corta apenas alcanza: antes era cuadrático y con mazos grandes tardaba segundos).
    const candidates = shuffle(
      usable.filter(
        (w) =>
          w.id !== word.id &&
          normalize(w.text) !== normalize(word.text) &&
          normalize(w.translationEs) !== normalize(word.translationEs),
      ),
      random,
    );
    const distractors: string[] = [];
    const taken = new Set<string>();
    for (const candidate of candidates) {
      if (distractors.length >= optionsPerQuestion - 1) break;
      const value = display(candidate);
      const key = normalize(value);
      if (taken.has(key)) continue;
      taken.add(key);
      distractors.push(value);
    }
    const options = shuffle([correct, ...distractors], random);

    questions.push({
      index,
      wordId: word.id,
      direction,
      prompt: direction === 'en_es' ? word.text : word.translationEs,
      options,
      correctOption: options.indexOf(correct),
    });
  }
  return questions;
}

/** Bonus por racha: `streak` = correctas seguidas contando la actual. */
export function streakBonus(streak: number): number {
  let bonus = 0;
  for (const step of WORD_RUSH.streakBonus) if (streak >= step.from) bonus = step.bonus;
  return bonus;
}

/** Nivel de racha (0 = sin racha, 1..3 = escalón de streakBonus): para sonidos y colores. */
export function streakLevel(streak: number): number {
  return WORD_RUSH.streakBonus.filter((step) => streak >= step.from).length;
}

/**
 * Puntos de una respuesta: correcta = 100 + bonus de velocidad (≤ 50) + bonus de racha (≤ 30);
 * incorrecta = −50. `streak` = correctas seguidas contando ésta (sólo cuenta si es correcta).
 */
export function answerPoints(correct: boolean, elapsedMs: number, streak = 0): number {
  if (!correct) return -WORD_RUSH.wrongPenalty;
  const elapsed = Math.max(0, elapsedMs);
  const ratio = Math.max(0, 1 - elapsed / WORD_RUSH.speedBonusWindowMs);
  return (
    WORD_RUSH.correctPoints + Math.round(WORD_RUSH.maxSpeedBonus * ratio) + streakBonus(streak)
  );
}

/** El puntaje acumulado nunca baja de 0. */
export function applyPoints(score: number, points: number): number {
  return Math.max(0, score + points);
}

export interface FinalLine {
  score: number;
  correct: number;
  answered: number;
  forfeited: boolean;
}

/**
 * Resultado de cada jugador. Abandono pierde siempre; si no, gana el mayor puntaje,
 * después la mayor precisión y, si persiste, empate.
 */
export function decideOutcomes(a: FinalLine, b: FinalLine): [MatchOutcome, MatchOutcome] {
  if (a.forfeited !== b.forfeited) return a.forfeited ? ['loss', 'win'] : ['win', 'loss'];
  if (a.forfeited && b.forfeited) return ['loss', 'loss'];
  if (a.score !== b.score) return a.score > b.score ? ['win', 'loss'] : ['loss', 'win'];
  const accA = accuracy(a);
  const accB = accuracy(b);
  if (Math.abs(accA - accB) > 1e-9) return accA > accB ? ['win', 'loss'] : ['loss', 'win'];
  return ['draw', 'draw'];
}

export function accuracy(line: { correct: number; answered: number }): number {
  return line.answered === 0 ? 0 : line.correct / line.answered;
}

/**
 * Palabras abstractas o cuyo emoji confunde: nunca se preguntan con imagen (texto en inglés en
 * minúsculas).
 */
const NO_PICTURE = new Set([
  'favorite',
  'know',
  'slowly',
  'name',
  'question',
  'hate',
  'how much',
  'repeat',
  'half past',
  "o'clock",
  'help',
  'fine',
  'country',
  'year',
  'time',
  'england',
  'english',
  'evening',
  'morning',
]);

/**
 * Emoji de cada palabra que se puede preguntar con imagen: tiene emoji, no está en NO_PICTURE y
 * ninguna otra palabra comparte ese emoji (☕ es «coffee» y «cup»: no sirve).
 */
export function pictureEmojis(words: readonly RushWord[]): Map<string, string> {
  const uses = new Map<string, number>();
  for (const w of words) if (w.emoji) uses.set(w.emoji, (uses.get(w.emoji) ?? 0) + 1);
  const result = new Map<string, string>();
  for (const w of words) {
    if (w.emoji && uses.get(w.emoji) === 1 && !NO_PICTURE.has(normalize(w.text))) {
      result.set(w.id, w.emoji);
    }
  }
  return result;
}

/** Agrega la imagen a las preguntas cuya palabra la tiene (las de la base vienen sin ella). */
export function withPictures(
  questions: readonly RushQuestion[],
  pictures: ReadonlyMap<string, string>,
): RushQuestion[] {
  return questions.map((q) => {
    const emoji = pictures.get(q.wordId);
    return emoji ? { ...q, emoji } : q;
  });
}

/**
 * Cómo se presenta una pregunta. Determinístico (sale de la pregunta misma), así los dos
 * jugadores ven lo mismo: español → inglés con imagen se muestra la imagen; de inglés → español,
 * dos de cada tres se escuchan en vez de leerse.
 */
export function questionKind(question: RushQuestion): QuestionKind {
  if (question.write) return 'write';
  if (question.direction === 'es_en' && question.emoji) return 'image';
  if (question.direction === 'en_es' && question.index % 3 !== 0) return 'audio';
  return 'text';
}

/** Opciones de una pregunta sin la respuesta correcta, para enviar al cliente. */
export function toQuestionView(question: RushQuestion, sentAt: number): QuestionView {
  const kind = questionKind(question);
  return {
    index: question.index,
    direction: question.direction,
    prompt: question.prompt,
    // En las de escribir la única opción es la respuesta: no se manda.
    options: kind === 'write' ? [] : question.options,
    kind,
    ...(kind === 'image' ? { emoji: question.emoji } : {}),
    sentAt,
  };
}

function dedupeWords(words: readonly RushWord[]): RushWord[] {
  const seen = new Set<string>();
  return words.filter((w) => {
    const key = normalize(w.text);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function normalize(value: string): string {
  return value.trim().toLowerCase();
}

function shuffle<T>(items: readonly T[], random: () => number): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j]!, result[i]!];
  }
  return result;
}

// ---------------------------------------------------------------------------------------------
// Fase C.8: vocabulario de la partida contra bots que se arma en el teléfono (un solo humano).
// La regla curricular (ruta persistente, nivel del cliente, unidades publicadas y desbloqueadas) NO
// está aquí: la decide la base (rush_my_unit_ids → rush_player_unit_ids, la misma que usan Ranked y el
// servidor de partidas). Esto sólo interpreta su respuesta y filtra; sin listas de palabras.

/** Fila de public.words tal como la lee la app (RLS de la C.6 ya aplicada). */
export interface RushWordRow {
  id: string;
  text: string;
  translation_es: string;
  emoji?: string | null;
  unit_id: string | null;
  is_published?: boolean | null;
}

/** Error de PostgREST/PostgreSQL de «la función no existe» (backend anterior a la C.7). */
const MISSING_FUNCTION = new Set(['PGRST202', '42883']);

/**
 * Respuesta de rush_my_unit_ids → unidades usables. null SÓLO si el backend todavía no tiene la función
 * (anterior a la C.7: no hay rutas que filtrar y U13/U14 no pueden estar publicadas). Cualquier otro
 * error, o una respuesta que no es una lista, se propaga: sin conjunto no hay partida (como el servidor
 * de partidas), nunca «todas las palabras».
 */
export function rushUnitsFromRpc(
  data: unknown,
  error: { code?: string; message?: string } | null,
): ReadonlySet<string> | null {
  if (error) {
    if (error.code && MISSING_FUNCTION.has(error.code)) return null;
    throw error;
  }
  if (!Array.isArray(data)) throw new Error('rush_my_unit_ids: respuesta inválida');
  return new Set(data.filter((u): u is string => typeof u === 'string'));
}

/** Palabras de una partida armada en el teléfono: sólo las de esas unidades (null = sin filtro). */
export function rushWordsInUnits<T extends { unitId?: string | null }>(
  words: readonly T[],
  units: ReadonlySet<string> | null,
): T[] {
  return units ? words.filter((w) => w.unitId != null && units.has(w.unitId)) : [...words];
}

/**
 * Filas de words → palabras de la partida contra bots: publicadas (como loadWords del servidor) y de
 * las unidades que la base dijo que este jugador puede usar.
 */
export function localRushWords(
  rows: readonly RushWordRow[],
  units: ReadonlySet<string> | null,
): RushWord[] {
  return rushWordsInUnits(
    rows
      .filter((w) => w.is_published !== false)
      .map((w) => ({
        id: w.id,
        text: w.text,
        translationEs: w.translation_es,
        emoji: w.emoji ?? null,
        level: wordLevel(w.unit_id),
        unitId: w.unit_id,
      })),
    units,
  );
}
