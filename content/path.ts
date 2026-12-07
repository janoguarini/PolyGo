import { contentLanguage } from './from-en/namespaces';
import { exercisesFor } from './builders';
import { enSrcPathTexts, type PathTexts } from './en-src/texts';
import type { ExerciseDef, LessonDef, UnitDef, WordDef } from './types';

/**
 * Camino completo de una unidad: las lecciones escritas a mano más lecciones de consolidación
 * generadas a partir de ellas (sin palabras nuevas), intercaladas como en un sendero:
 *
 *   L1 · L2 · Repaso · L3 · L4 · Repaso · L5 · Escucha · Palabras · Repaso final
 *
 * La generación es determinística (misma entrada → mismo contenido) y conservadora: sólo arma
 * ejercicios de traducción cuando la respuesta no es ambigua con otra palabra del currículo.
 * Las lecciones escritas conservan su id (a1-uNN-lNN) para no perder el progreso de nadie.
 */

/** `context`: lección «En contexto» (fase C, content/comprehension.ts), fuera de la consolidación. */
export type PathLessonKind = 'lesson' | 'review' | 'listening' | 'words' | 'final' | 'context';

export interface PathLesson extends LessonDef {
  id: string;
  kind: PathLessonKind;
  /** 1-based dentro de la unidad; define el orden de desbloqueo. */
  position: number;
  /**
   * Cierre de inglés A1 (docs/A1_EN_CLOSURE.md): ejercicios agregados al final de una lección ya
   * cargada. `exercises` son sólo los nuevos y el primero va en la posición `exerciseOffset + 1`
   * (a1-u04-l04-e10 después de los 9 cargados). Sin el campo, 0: el camino de siempre.
   */
  exerciseOffset?: number;
  /**
   * Lección cuyos ids de ejercicio usa esta (lecciones cortas, `splitLesson`): la parte 2 de b1-u01-l01
   * es b1-u01-l01-p2, pero sus ejercicios siguen siendo b1-u01-l01-e06… Sin el campo, el id propio.
   */
  exerciseBase?: string;
}

/** Ejercicios por lección generada (el contenido escrito usa 6–10). */
const GENERATED_SIZE = 10;
/** Cada cuántas lecciones escritas se intercala un repaso. */
const REVIEW_EVERY = 2;

const SENTENCE_TYPES = new Set(['order_words', 'fill_blank', 'short_answer', 'translate_write']);

const plain = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\(.*?\)/g, '')
    .replace(/[¿?¡!.,]/g, '')
    .trim()
    .toLowerCase();

const meanings = (w: WordDef) =>
  new Set([w.translation, ...(w.acceptedTranslations ?? [])].map(plain).filter(Boolean));

const overlaps = (a: Set<string>, b: Set<string>) => [...a].some((x) => b.has(x));

/** Se escribe igual en los dos idiomas (hotel, banana, México): traducirla no enseña nada. */
const isCognate = (w: WordDef) => meanings(w).has(plain(w.text));

/** Consigna en español para escribir la palabra: sin las aclaraciones entre paréntesis. */
const writeSource = (w: WordDef) => w.translation.replace(/\s*\(.*?\)/g, '').trim();

/** PRNG determinístico (mulberry32) a partir de un texto. */
function random(seed: string): () => number {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled<T>(items: readonly T[], seed: string): T[] {
  const next = random(seed);
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j] as T, out[i] as T];
  }
  return out;
}

/** «hello» → «h_l_o»: conserva la primera letra de cada palabra y oculta una de cada dos. */
function mask(text: string): string {
  return text
    .split(' ')
    .map((token) =>
      [...token].map((ch, i) => (i > 0 && i % 2 === 1 && /\p{L}/u.test(ch) ? '_' : ch)).join(''),
    )
    .join(' ');
}

/** Se pronuncian igual: imposibles de distinguir de oído (IPA en inglés, pinyin en chino). */
const sameSound = (a: WordDef, b: WordDef) =>
  (a.ipa !== undefined && a.ipa === b.ipa) ||
  (a.romanization !== undefined && a.romanization === b.romanization);

type Builders = ReturnType<typeof exercisesFor>;

class Generator {
  private readonly byId: Map<string, WordDef>;
  private readonly ex: Builders;
  /** Chino: no hay ortografía letra por letra y lo que se escribe es el pinyin. */
  private readonly han: boolean;
  /** Japonés: tampoco hay ortografía letra por letra; se escribe en japonés, romaji o kana. */
  private readonly ja: boolean;

  constructor(
    private readonly unit: UnitDef,
    /** Todas las palabras del currículo: para detectar traducciones ambiguas. */
    private readonly allWords: readonly WordDef[],
    language: string,
  ) {
    this.byId = new Map(allWords.map((w) => [w.id, w]));
    const config = contentLanguage(language);
    this.ex = exercisesFor(config, language);
    this.han = config.script === 'han';
    this.ja = config.script === 'ja';
  }

  word(id: string) {
    return this.byId.get(id);
  }

  /** Distractores del mismo tipo tomados de la unidad, sin chocar en significado con `w`. */
  private distractors(w: WordDef, pick: (d: WordDef) => string, seed: string): string[] | null {
    const target = plain(pick(w));
    const seen = new Set([target]);
    const out: string[] = [];
    for (const d of shuffled(this.unit.words, seed)) {
      const value = pick(d);
      if (d.id === w.id || seen.has(plain(value)) || overlaps(meanings(d), meanings(w))) continue;
      if (sameSound(d, w)) continue; // homófonos: imposibles de distinguir de oído
      seen.add(plain(value));
      out.push(value);
      if (out.length === 3) return out;
    }
    return null;
  }

  translationChoice(w: WordDef, seed: string): ExerciseDef | null {
    if (isCognate(w)) return null;
    const options = this.distractors(w, (d) => d.translation, seed);
    return options ? this.ex.translationChoice(w.text, w.translation, options, [w.id]) : null;
  }

  listenChoice(w: WordDef, seed: string): ExerciseDef | null {
    // Un artículo suelto («a») la voz sintetizada lo lee como letra: no sirve de oído.
    if (w.tags.includes('articles') || w.tags.includes('particle')) return null;
    const options = this.distractors(w, (d) => d.text, seed);
    return options ? this.ex.listenChoice(w.text, options, [w.id]) : null;
  }

  completeWord(w: WordDef): ExerciseDef | null {
    // En un cognado la pista (la traducción) ya es la respuesta.
    if (this.han || this.ja || w.text.replace(/\s/g, '').length < 4 || isCognate(w)) return null;
    return this.ex.completeWord(mask(w.text), w.text, w.translation, [w.id]);
  }

  /**
   * Español → idioma sólo si ninguna otra palabra comparte significado (respuesta única).
   * Acepta las otras formas válidas de la palabra (`acceptedTexts`). En chino se escribe el pinyin.
   */
  translateWrite(w: WordDef): ExerciseDef | null {
    const m = meanings(w);
    const ambiguous = this.allWords.some((d) => d.id !== w.id && overlaps(meanings(d), m));
    // Una partícula sola (吗, 的) no se traduce: se practica en contexto.
    if (ambiguous || isCognate(w) || w.tags.includes('particle')) return null;
    if (this.han) {
      if (!w.romanization) return null;
      return this.ex.translateWrite(writeSource(w), w.romanization, [w.id], {
        acceptedAnswers: pinyinVariants(w.romanization, w.text),
      });
    }
    // Japonés: también vale el romaji de la palabra (y, por el corrector, el kana).
    const accepted = [
      ...(this.ja && w.romanization ? [w.romanization] : []),
      ...(w.acceptedTexts ?? []),
    ];
    return this.ex.translateWrite(
      writeSource(w),
      w.text,
      [w.id],
      accepted.length ? { acceptedAnswers: accepted } : {},
    );
  }

  /** Une 4 palabras con su significado; todas distintas entre sí en texto y significado. */
  matchPairs(words: readonly WordDef[]): ExerciseDef | null {
    const chosen: WordDef[] = [];
    for (const w of words) {
      if (isCognate(w)) continue;
      const clash = chosen.some(
        (c) =>
          plain(c.text) === plain(w.text) ||
          plain(c.translation) === plain(w.translation) ||
          overlaps(meanings(c), meanings(w)),
      );
      if (!clash) chosen.push(w);
      if (chosen.length === 4) break;
    }
    if (chosen.length < 4) return null;
    return this.ex.matchPairs(
      chosen.map((w) => [w.text, w.translation]),
      chosen.map((w) => w.id),
    );
  }

  /**
   * Ejercicios de palabra rotando formatos; si un formato no aplica a una palabra
   * (p. ej. traducción ambigua) se prueba el siguiente.
   */
  wordExercises(
    words: readonly WordDef[],
    formats: readonly ('choice' | 'listen' | 'complete' | 'write')[],
    count: number,
    seed: string,
  ): ExerciseDef[] {
    const out: ExerciseDef[] = [];
    words.forEach((w, i) => {
      if (out.length >= count) return;
      for (let k = 0; k < formats.length; k++) {
        const format = formats[(i + k) % formats.length];
        const made =
          format === 'choice'
            ? this.translationChoice(w, `${seed}:${w.id}`)
            : format === 'listen'
              ? this.listenChoice(w, `${seed}:${w.id}`)
              : format === 'complete'
                ? this.completeWord(w)
                : this.translateWrite(w);
        if (made) {
          out.push(made);
          return;
        }
      }
    });
    return out;
  }
}

/**
 * Palabras practicadas en unas lecciones (sin repetir, en orden de aparición). `only`: si se indica,
 * sólo esas (las de la unidad, `UnitPathOptions.unitWordsOnly`).
 */
function wordsOf(
  lessons: readonly LessonDef[],
  gen: Generator,
  only?: ReadonlySet<string>,
): WordDef[] {
  const ids = [
    ...new Set(
      lessons.flatMap((l) =>
        l.exercises.filter((e) => e.consolidate !== false).flatMap((e) => e.words),
      ),
    ),
  ].filter((id) => !only || only.has(id));
  return ids.flatMap((id) => {
    const w = gen.word(id);
    return w ? [w] : [];
  });
}

/** Ejercicios de frase escritos a mano, priorizando los que todavía no se reutilizaron. */
function sentences(
  lessons: readonly LessonDef[],
  perLesson: number,
  used: Set<ExerciseDef>,
  seed: string,
): ExerciseDef[] {
  return lessons.flatMap((lesson, i) => {
    const pool = shuffled(
      lesson.exercises.filter((e) => SENTENCE_TYPES.has(e.type) && e.consolidate !== false),
      `${seed}:${i}`,
    ).sort((a, b) => Number(used.has(a)) - Number(used.has(b)));
    const picked = pool.slice(0, perLesson);
    picked.forEach((e) => used.add(e));
    return picked;
  });
}

/** Títulos y objetivos de las lecciones generadas, en el idioma de apoyo del curso. */
function pathTexts(language: string): PathTexts {
  const localized = enSrcPathTexts(language);
  if (localized) return localized;
  const quote = (title: string) => `«${title}»`;
  if (contentLanguage(language).support?.code === 'en') {
    const q = (title: string) => `“${title}”`;
    return {
      review: (n: number) => `Review ${n}`,
      reviewObjective: (titles: string[]) => `Consolidate ${titles.map(q).join(' and ')}.`,
      listening: 'Listening practice',
      listeningObjective: 'Recognize the words and phrases of the unit by ear.',
      words: 'Words of the unit',
      wordsObjective: 'Fix the vocabulary of the unit: recognize it and write it.',
      final: 'Final review',
      finalObjective: (title: string) => `Show everything from ${q(title)}.`,
    };
  }
  return {
    review: (n: number) => `Repaso ${n}`,
    reviewObjective: (titles: string[]) => `Consolidar ${titles.map(quote).join(' y ')}.`,
    listening: 'Práctica de escucha',
    listeningObjective: 'Reconocer de oído las palabras y frases de la unidad.',
    words: 'Palabras de la unidad',
    wordsObjective: 'Fijar el vocabulario de la unidad: reconocerlo y escribirlo.',
    final: 'Repaso final',
    finalObjective: (title: string) => `Demostrar todo lo de ${quote(title)}.`,
  };
}

export interface UnitPathOptions {
  /**
   * Los repasos intercalados sólo generan ejercicios de las palabras de la unidad, no de las de otras
   * unidades que practiquen sus lecciones. Lo usan las unidades planificadas (content/planned.ts): sus
   * lecciones practican palabras de unidades ya cargadas, y un ejercicio generado de una de ellas
   * sería el mismo ítem generado (`en.gen.<tipo>.<palabra>`) que ya está activo en su unidad.
   * Por defecto false: el camino de las unidades cargadas no cambia.
   */
  unitWordsOnly?: boolean;
}

/** Ejercicios mínimos por parte: una parte más chica no vale una lección. */
const MIN_PART_SIZE = 3;

/**
 * Parte una lección escrita en lecciones cortas consecutivas.
 *
 * - Nunca separa ejercicios seguidos sobre el mismo texto o audio (`payload.stimulus.id`): la historia
 *   y sus preguntas van juntas.
 * - Reparte en partes parejas en cantidad; a igualdad, la que deja la parte más larga más corta en
 *   tiempo estimado (`recommendedSeconds`).
 * - Cada ejercicio conserva su id en la base (`exerciseBase` + `exerciseOffset`): lo usan Ranked, el
 *   historial de intentos y el catálogo. La parte 1 conserva el id de la lección (y su progreso); las
 *   siguientes son `<lección>-p2`, `<lección>-p3`.
 * - La introducción (explicación de gramática) va sólo en la parte 1; el cierre, en todas.
 */
export function splitLesson(
  lesson: Omit<PathLesson, 'position'>,
  parts: number,
): Omit<PathLesson, 'position'>[] {
  const groups: ExerciseDef[][] = [];
  let lastStimulus: string | undefined;
  for (const e of lesson.exercises) {
    const stimulus = (e.payload as { stimulus?: { id?: string } }).stimulus?.id;
    const last = groups[groups.length - 1];
    if (last && stimulus && stimulus === lastStimulus) last.push(e);
    else groups.push([e]);
    lastStimulus = stimulus;
  }
  const cost = (e: ExerciseDef) => e.recommendedSeconds ?? 20;
  // Todos los cortes posibles entre grupos (una lección tiene ≤ 10 ejercicios: son pocos). Gana el
  // de más partes (hasta `parts`) con al menos MIN_PART_SIZE ejercicios cada una; entre esos, el de
  // la parte más grande más chica (partes parejas en cantidad); a igualdad, el de la parte más larga
  // más corta en tiempo; a igualdad, el primero (determinístico).
  let chunks: ExerciseDef[][] | null = null;
  for (let n = Math.min(parts, groups.length); n >= 2 && !chunks; n--) {
    let best: { chunks: ExerciseDef[][]; score: [number, number] } | null = null;
    const visit = (from: number, left: number, acc: ExerciseDef[][]) => {
      if (left === 1) {
        const all = [...acc, groups.slice(from).flat()];
        if (all.some((c) => c.length < MIN_PART_SIZE)) return;
        const secs = all.map((c) => c.reduce((s, e) => s + cost(e), 0));
        const sizes = all.map((c) => c.length);
        const score: [number, number] = [Math.max(...sizes), Math.max(...secs)];
        if (
          !best ||
          score[0] < best.score[0] ||
          (score[0] === best.score[0] && score[1] < best.score[1])
        )
          best = { chunks: all, score };
        return;
      }
      for (let cut = from + 1; cut <= groups.length - (left - 1); cut++)
        visit(cut, left - 1, [...acc, groups.slice(from, cut).flat()]);
    };
    visit(0, n, []);
    chunks = (best as { chunks: ExerciseDef[][] } | null)?.chunks ?? null;
  }
  if (!chunks) return [lesson];

  const base = lesson.exerciseBase ?? lesson.id;
  let offset = lesson.exerciseOffset ?? 0;
  return chunks.map((exercises, i) => {
    const part: Omit<PathLesson, 'position'> = {
      ...lesson,
      id: i === 0 ? lesson.id : `${lesson.id}-p${i + 1}`,
      title: `${lesson.title} · ${i + 1}/${chunks.length}`,
      exercises,
      exerciseBase: base,
      exerciseOffset: offset,
    };
    if (i > 0) delete part.intro;
    offset += exercises.length;
    return part;
  });
}

/**
 * `allWords`: las palabras que el alumno ya conoce al llegar a la unidad (su nivel y los anteriores),
 * para descartar traducciones ambiguas. `key`: id de la unidad (a1-u01), prefijo de sus lecciones.
 */
export function unitPath(
  unit: UnitDef,
  allWords: readonly WordDef[],
  key: string,
  language = 'en',
  { unitWordsOnly = false }: UnitPathOptions = {},
): PathLesson[] {
  const gen = new Generator(unit, allWords, language);
  const t = pathTexts(language);
  const own = unitWordsOnly ? new Set(unit.words.map((w) => w.id)) : undefined;
  const used = new Set<ExerciseDef>();
  const path: Omit<PathLesson, 'position'>[] = [];
  let reviews = 0;

  unit.lessons.forEach((lesson, i) => {
    path.push({ ...lesson, id: `${key}-l${String(i + 1).padStart(2, '0')}`, kind: 'lesson' });
    const isLast = i === unit.lessons.length - 1;
    if ((i + 1) % REVIEW_EVERY !== 0 || isLast) return;

    reviews += 1;
    const covered = unit.lessons.slice(i + 1 - REVIEW_EVERY, i + 1);
    const seed = `${key}-rev${reviews}`;
    const sentenceExercises = sentences(covered, 2, used, seed);
    const words = shuffled(wordsOf(covered, gen, own), seed);
    const pairs = gen.matchPairs(words);
    const wordExercises = gen.wordExercises(
      words,
      ['choice', 'listen', 'complete', 'write'],
      GENERATED_SIZE - sentenceExercises.length - (pairs ? 1 : 0),
      seed,
    );
    path.push({
      id: seed,
      kind: 'review',
      title: t.review(reviews),
      objective: t.reviewObjective(covered.map((l) => l.title)),
      exercises: shuffled(
        [...(pairs ? [pairs] : []), ...sentenceExercises, ...wordExercises],
        seed,
      ),
    });
  });

  const unitWords = unit.words;

  // Escucha: frases que ya escuchaste en la unidad + reconocer cada palabra de oído.
  {
    const seed = `${key}-listen`;
    const authored = shuffled(
      unit.lessons.flatMap((l) =>
        l.exercises.filter((e) => e.type === 'listen_choice' && e.consolidate !== false),
      ),
      seed,
    ).slice(0, 3);
    const words = shuffled(unitWords, seed);
    path.push({
      id: seed,
      kind: 'listening',
      title: t.listening,
      objective: t.listeningObjective,
      exercises: shuffled(
        [
          ...authored,
          ...gen.wordExercises(words, ['listen'], GENERATED_SIZE - authored.length, seed),
        ],
        seed,
      ),
    });
  }

  // Palabras: todo el vocabulario de la unidad en formatos de reconocimiento y escritura.
  {
    const seed = `${key}-words`;
    const words = shuffled(unitWords, seed);
    const pairs = [gen.matchPairs(words), gen.matchPairs([...words].reverse())].filter(
      (p): p is ExerciseDef => p !== null,
    );
    path.push({
      id: seed,
      kind: 'words',
      title: t.words,
      objective: t.wordsObjective,
      exercises: shuffled(
        [
          ...pairs,
          ...gen.wordExercises(
            words.slice(4),
            ['write', 'complete', 'choice'],
            GENERATED_SIZE - pairs.length,
            seed,
          ),
        ],
        seed,
      ),
    });
  }

  // Repaso final: una frase de cada lección + vocabulario mezclado. Cierra la unidad.
  {
    const seed = `${key}-final`;
    const sentenceExercises = sentences(unit.lessons, 1, used, seed);
    const words = shuffled(unitWords, seed);
    const pairs = gen.matchPairs(words);
    path.push({
      id: seed,
      kind: 'final',
      title: t.final,
      objective: t.finalObjective(unit.title),
      exercises: shuffled(
        [
          ...(pairs ? [pairs] : []),
          ...sentenceExercises,
          ...gen.wordExercises(
            words.slice(4),
            ['write', 'listen', 'choice', 'complete'],
            GENERATED_SIZE - sentenceExercises.length - (pairs ? 1 : 0),
            seed,
          ),
        ],
        seed,
      ),
    });
  }

  return path.map((lesson, i) => ({ ...lesson, position: i + 1 }));
}

/**
 * Lecciones cortas (B1 y B2, scripts/build-short-lessons-sql.ts): el camino de una unidad con cada
 * lección escrita partida en hasta `parts` lecciones seguidas («Título · 1/2», «Título · 2/2») y las
 * posiciones renumeradas. Los textos de B1/B2 son largos y una lección de 9–10 ejercicios se hacía
 * pesada: mejor más lecciones cortas. Los repasos y la consolidación no cambian (se armaron con la
 * lección entera). Los caminos de content/ siguen siendo la carga tal como se aplicó; el corte lo
 * aplica su propia migración.
 */
export function shortLessons(lessons: readonly PathLesson[], parts: number): PathLesson[] {
  return lessons
    .flatMap(({ position: _p, ...l }) => (l.kind === 'lesson' ? splitLesson(l, parts) : [l]))
    .map((lesson, i) => ({ ...lesson, position: i + 1 }));
}

/**
 * Otras formas aceptadas de una respuesta en pinyin: sin espacios entre sílabas y en caracteres
 * (para quien tenga teclado chino). Los números de tono (ni3 hao3) los resuelve shared/answers.ts.
 */
export function pinyinVariants(pinyin: string, hanzi: string): string[] {
  const joined = pinyin.replace(/\s+/g, '');
  return [...new Set([joined, hanzi])].filter((v) => v !== pinyin);
}

export const pathExerciseId = (lessonId: string, index: number) =>
  `${lessonId}-e${String(index + 1).padStart(2, '0')}`;

/** Id en la base del ejercicio `i` de `l.exercises` (respeta `exerciseBase` y `exerciseOffset`). */
export const lessonExerciseId = (
  l: { id: string; exerciseBase?: string; exerciseOffset?: number },
  i: number,
) => pathExerciseId(l.exerciseBase ?? l.id, lessonExerciseIndex(l, i));

/** Índice (0-based) en la lección cargada del ejercicio `i` de `l.exercises` (`exerciseOffset`). */
export const lessonExerciseIndex = (l: { exerciseOffset?: number }, i: number) =>
  (l.exerciseOffset ?? 0) + i;
