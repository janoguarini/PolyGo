/**
 * Sesión del Coach armada con los patrones de la persona (fase 3, sin IA).
 *
 * Entrada: los patrones de coach-patterns (o del diagnóstico exprés). Salida: ejercicios de los tipos
 * que el reproductor ya conoce, así no hay pantallas nuevas que probar:
 *
 * - «Corrige tu error» (translate_write): su frase equivocada REAL; tiene que escribirla bien.
 * - «¿A o B?» (fill_blank con 2–3 opciones): lo correcto contra el error típico, del banco
 *   (coachDrills.ts) o armado con su propia frase cuando el patrón es una confusión de palabras.
 * - «Arma la frase» (order_words): una frase que usa la regla.
 * - «Escríbela bien» (complete_word): la palabra que escribe mal, sin tolerancia de tipeo.
 * - «¿Qué significa?» (translation_choice): la palabra cuyo significado confunde.
 *
 * Cada ejercicio lleva su patrón (para el antes/después) y una etiqueta arriba del enunciado.
 * Todo es determinista por `seed`: la misma sesión se puede retomar.
 */
import { checkAnswer, TEXT_RULES, verdictForText, type AnswerVerdict } from './answers';
import type { CoachPattern } from './coachPatterns';
import { DRILLS, type Build, type Duel } from './coachDrills';
import type { Exercise, UserAnswer } from './exercises';
import { shuffleOrderV1 } from './shuffle';

/** Ejercicios por sesión (igual que las sesiones de Coach del servidor: shared/coach.ts). */
export const COACH_PATTERN_SESSION = 12;
/**
 * Con menos ejercicios que esto (pocos errores, o patrones sin banco), la sesión se completa primero con
 * el diagnóstico exprés: ninguna sesión del Coach es de 2 o 3 ejercicios.
 */
export const COACH_MIN_PATTERN_SESSION = 8;
/** Patrones por sesión: con más, cada uno se practica demasiado poco. */
const MAX_PATTERNS = 3;
/** Cuántos ejercicios le tocan al 1.º, 2.º y 3.er patrón (el resto se completa en ronda). */
const QUOTAS = [5, 4, 3];

export type BadgeKind = 'error' | 'pattern';

export interface CoachSessionPlan {
  /** Los patrones que se practican, en orden (para la pantalla de «Encontré esto»). */
  patterns: CoachPattern[];
  exercises: Exercise[];
  /** Patrón de cada ejercicio (clave de CoachPattern). */
  patternOf: Record<string, string>;
  /** Etiqueta sobre el enunciado de cada ejercicio. */
  badges: Record<string, { label: string; kind: BadgeKind }>;
}

/** Nombre corto de cada patrón, para la etiqueta. */
const SHORT: Record<string, string> = {
  'en.perfect_participle': 'have + participio',
  'en.perfect_time': 'Present perfect',
  'en.past_tense': 'Pasado',
  'en.verb_form': 'Forma del verbo',
  'en.was_were': 'was / were',
  'en.be_agreement': 'am / is / are',
  'en.third_person_s': 'La -s de he/she',
  'en.false_friend': 'Falso amigo',
  'en.spanish_leak': 'Sin español',
  'en.twice': 'once / twice',
  'en.article': 'Artículos',
  'en.a_an': 'a / an',
  'en.too': 'too',
  word_order: 'Orden',
  missing_word: 'Frase completa',
  spelling: 'Ortografía',
};

function shortLabel(p: CoachPattern): string {
  if (SHORT[p.pattern]) return SHORT[p.pattern]!;
  if (p.pair) return `${p.pair[0]} / ${p.pair[1]}`;
  return 'Tu patrón';
}

/** Mezcla determinista. */
function shuffled<T>(items: readonly T[], seed: string): T[] {
  return shuffleOrderV1(items.length, seed).map((i) => items[i]!);
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[.,!?¿¡;:]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

const wordCount = (s: string) => norm(s).split(' ').filter(Boolean).length;

/** Lo común de todo ejercicio del Coach. */
function base(
  id: string,
  explanation: string,
): Omit<Exercise, 'type' | 'skill' | 'prompt' | 'payload' | 'answer'> {
  return {
    id,
    lessonId: null,
    position: 0,
    acceptedAnswers: [],
    explanation: explanation || null,
    difficulty: 2,
    recommendedSeconds: 25,
    wordIds: [],
  };
}

type Built = { exercise: Exercise; kind: BadgeKind; badge?: string };

/** Recorta un texto para la etiqueta («🎯 Antes: mi name is ama»). */
const clip = (s: string, max = 32) => (s.length > max ? `${s.slice(0, max - 1)}…` : s);

/**
 * «Corrige tu error» con el contexto real: el MISMO ejercicio donde se equivocó (su pregunta, su
 * frase en español o su frase con ___), mostrando lo que había respondido. Sin contexto (errores
 * guardados antes de 20270218120000) no se arma: una frase suelta no se entiende.
 */
function fixExercise(p: CoachPattern, id: string): Built[] {
  if (['vocab_meaning', 'sound_alike'].includes(p.pattern)) return [];
  const out: Built[] = [];
  const seen = new Set<string>();
  for (const ex of p.examples) {
    const ctx = ex.context;
    const given = ex.givenText.trim();
    const expected = ex.expectedText.trim();
    if (!ctx?.stimulus || !given || !expected || norm(given) === norm(expected)) continue;
    if (seen.has(norm(ctx.stimulus))) continue;
    const accepted = ctx.accepted.filter((a) => a !== expected);
    const fixId = `${id}-fix-${out.length}`;
    let built: Built | null = null;
    if (ctx.exerciseType === 'short_answer') {
      built = {
        kind: 'error',
        badge: '🎯 Tu error real',
        exercise: {
          ...base(fixId, p.explain),
          type: 'short_answer',
          skill: 'grammar',
          prompt: '¿Qué responderías en inglés?',
          payload: {
            type: 'short_answer',
            question: ctx.stimulus,
            translation: `Antes respondiste: «${given}»`,
          },
          answer: expected,
          acceptedAnswers: accepted,
        },
      };
    } else if (ctx.exerciseType === 'translate_write') {
      built = {
        kind: 'error',
        badge: `🎯 Antes: «${clip(given)}»`,
        exercise: {
          ...base(fixId, p.explain),
          type: 'translate_write',
          skill: 'grammar',
          prompt: 'Escríbelo bien en inglés',
          payload: { type: 'translate_write', source: ctx.stimulus },
          answer: expected,
          acceptedAnswers: accepted,
        },
      };
    } else if (
      ctx.exerciseType === 'fill_blank' &&
      ex.given &&
      ex.expected &&
      ex.given !== ex.expected
    ) {
      // Su frase con el hueco: lo que eligió contra lo correcto.
      built = {
        kind: 'error',
        badge: `🎯 Antes elegiste «${clip(ex.given, 20)}»`,
        exercise: {
          ...base(fixId, p.explain),
          type: 'fill_blank',
          skill: 'grammar',
          prompt: 'Elige la correcta',
          payload: {
            type: 'fill_blank',
            sentence: ctx.stimulus,
            translation: '',
            options: [ex.expected, ex.given],
          },
          answer: ex.expected,
        },
      };
    }
    if (!built) continue;
    seen.add(norm(ctx.stimulus));
    out.push(built);
    if (out.length === 2) break;
  }
  return out;
}

function duelExercise(duel: Duel, id: string, explain: string, seed: string): Built {
  return {
    kind: 'pattern',
    exercise: {
      ...base(id, explain),
      type: 'fill_blank',
      skill: 'grammar',
      prompt: 'Elige la correcta',
      payload: {
        type: 'fill_blank',
        sentence: duel.sentence,
        translation: duel.es,
        options: shuffled(duel.options, `${seed}:${id}`),
      },
      answer: duel.answer,
    },
  };
}

function buildExercise(build: Build, id: string, explain: string, seed: string): Built {
  const tokens = build.sentence
    .replace(/[.,!?]/g, '')
    .split(/\s+/)
    .filter(Boolean);
  return {
    kind: 'pattern',
    exercise: {
      ...base(id, explain),
      type: 'order_words',
      skill: 'sentence_building',
      prompt: 'Arma la frase',
      payload: {
        type: 'order_words',
        tokens: shuffled(tokens, `${seed}:${id}`),
        translation: build.es,
      },
      answer: build.sentence,
    },
  };
}

/** Escapar una palabra para buscarla entera en una frase. */
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Ejercicios armados con lo propio de la persona cuando el patrón no tiene banco (confusiones de
 * palabras, significado, ortografía).
 */
function personalExercises(p: CoachPattern, id: string, seed: string): Built[] {
  const ex = p.examples[0];
  if (!ex) return [];
  if ((p.pattern === 'confusion' || p.pattern === 'sound_alike') && ex.given && ex.expected) {
    // Su propia frase con un hueco donde iba la palabra: ¿la correcta o la que eligió?
    const re = new RegExp(`\\b${escape(ex.expected)}\\b`, 'i');
    const match = ex.expectedText.match(re);
    if (match && wordCount(ex.expectedText) >= 2) {
      return [
        duelExercise(
          {
            sentence: ex.expectedText.replace(re, '___'),
            answer: match[0],
            options: [match[0], ex.given],
            es: '',
          },
          `${id}-own`,
          p.explain,
          seed,
        ),
      ];
    }
    return [];
  }
  if (p.pattern === 'vocab_meaning' && p.pair) {
    const [word, chosen] = p.pair;
    const right = ex.expected;
    if (!word || !right || right === chosen) return [];
    return [
      {
        kind: 'error',
        exercise: {
          ...base(`${id}-meaning`, p.explain),
          type: 'translation_choice',
          skill: 'vocabulary',
          prompt: `¿Qué significa «${word}»?`,
          payload: {
            type: 'translation_choice',
            word,
            options: shuffled([right, chosen], `${seed}:${id}`),
          },
          answer: right,
        },
      },
    ];
  }
  if (p.pattern === 'spelling' && ex.given && ex.expected && /^[a-z'-]+$/i.test(ex.expected)) {
    // Se tapan las letras donde se equivocó (o las del medio si no se puede alinear).
    const w = ex.expected;
    const masked = w
      .split('')
      .map((c, i) => (i > 0 && i < w.length - 1 && (ex.given[i] !== c || i % 2 === 1) ? '_' : c))
      .join('');
    return [
      {
        kind: 'error',
        exercise: {
          ...base(`${id}-spell`, p.explain),
          type: 'complete_word',
          skill: 'vocabulary',
          prompt: 'Escríbela bien',
          payload: { type: 'complete_word', masked, hint: `escribiste «${ex.given}»` },
          answer: w,
        },
      },
    ];
  }
  return [];
}

/** Todo lo que se puede practicar de un patrón, en el orden en que conviene. */
function candidates(
  p: CoachPattern,
  index: number,
  seed: string,
  exclude: ReadonlySet<string>,
): Built[] {
  const id = `coach-${index}`;
  const fix = fixExercise(p, id);
  const own = personalExercises(p, id, seed);
  const bank = DRILLS[p.pattern];
  const duels = shuffled(
    (bank?.duels ?? []).filter((x) => !exclude.has(norm(x.sentence))),
    `${seed}:${p.key}:duels`,
  ).map((x, i) => duelExercise(x, `${id}-duel-${i}`, p.explain, seed));
  const builds = shuffled(bank?.builds ?? [], `${seed}:${p.key}:builds`).map((x, i) =>
    buildExercise(x, `${id}-build-${i}`, p.explain, seed),
  );
  // Primero su error real, después el duelo y, al final de cada bloque, armar una frase.
  return [
    ...fix,
    ...own,
    ...duels.slice(0, 2),
    ...builds.slice(0, 1),
    ...duels.slice(2),
    ...builds.slice(1),
  ];
}

/**
 * Arma la sesión con los patrones principales. `exclude`: frases ya vistas (p. ej. las del
 * diagnóstico) que no se repiten.
 */
export function buildCoachSession(
  patterns: readonly CoachPattern[],
  seed: string,
  options: { size?: number; exclude?: readonly string[] } = {},
): CoachSessionPlan {
  const size = options.size ?? COACH_PATTERN_SESSION;
  const exclude = new Set((options.exclude ?? []).map(norm));
  const pools = patterns
    .map((p, i) => ({ pattern: p, items: candidates(p, i, seed, exclude) }))
    .filter((x) => x.items.length > 0)
    .slice(0, MAX_PATTERNS);

  // Cupo por patrón y, si sobra lugar, una ronda más con lo que quede.
  const taken = pools.map((x, i) => x.items.slice(0, QUOTAS[i] ?? 2));
  let total = taken.reduce((n, t) => n + t.length, 0);
  for (let round = 0; total < size && round < size; round++) {
    let added = false;
    pools.forEach((x, i) => {
      if (total >= size) return;
      const next = x.items[taken[i]!.length];
      if (next) {
        taken[i]!.push(next);
        total++;
        added = true;
      }
    });
    if (!added) break;
  }

  const exercises: Exercise[] = [];
  const patternOf: Record<string, string> = {};
  const badges: CoachSessionPlan['badges'] = {};
  taken.forEach((list, i) => {
    const p = pools[i]!.pattern;
    for (const { exercise, kind, badge } of list) {
      if (exercises.length >= size) break;
      exercises.push({ ...exercise, position: exercises.length + 1 });
      patternOf[exercise.id] = p.key;
      badges[exercise.id] = {
        kind,
        label: badge ?? (kind === 'error' ? '🎯 Tu error real' : `⚔️ ${shortLabel(p)}`),
      };
    }
  });
  return { patterns: pools.map((x) => x.pattern), exercises, patternOf, badges };
}

// ---------------------------------------------------------------------------------------------
// Corrección
// ---------------------------------------------------------------------------------------------

/** «Corrige tu error» (ids …-fix-N). */
export const isFixExercise = (e: Exercise) => /-fix-\d+$/.test(e.id);

/**
 * Corrector de la sesión del Coach (el reproductor lo recibe como `grade`). En «Corrige tu error»
 * valen todas las respuestas correctas del ejercicio original, pero SIN perdonar tipeos ni aceptar
 * el comienzo de una respuesta («nice to meet you» por «Nice to meet you too»): es justo lo que se
 * está corrigiendo. El resto, como en las lecciones.
 */
export function coachCheckAnswer(exercise: Exercise, answer: UserAnswer): AnswerVerdict {
  if (isFixExercise(exercise) && answer.kind === 'text') {
    return verdictForText(
      answer.value,
      [exercise.answer, ...exercise.acceptedAnswers],
      false,
      TEXT_RULES,
    );
  }
  return checkAnswer(exercise, answer);
}

// ---------------------------------------------------------------------------------------------
// Antes / después
// ---------------------------------------------------------------------------------------------

/** Lo mínimo de un intento del reproductor (src/features/learning/player.ts). */
export interface SessionAttempt {
  exerciseId: string;
  correct: boolean;
  firstTry: boolean;
}

export interface PatternProgress {
  key: string;
  title: string;
  /** Cuántas veces se equivocó en ese patrón antes de la sesión. */
  before: number;
  /** Hoy, al primer intento. */
  right: number;
  total: number;
  /** 0–100. */
  accuracy: number;
  /** Lo resolvió bien casi siempre (≥ 80 %). */
  improved: boolean;
}

/** Cómo le fue en cada patrón: «antes te pasó 4 veces → hoy 5 de 6 bien». */
export function coachProgress(
  plan: CoachSessionPlan,
  attempts: readonly SessionAttempt[],
): PatternProgress[] {
  return plan.patterns.map((p) => {
    const ids = new Set(Object.keys(plan.patternOf).filter((id) => plan.patternOf[id] === p.key));
    const first = attempts.filter((a) => a.firstTry && ids.has(a.exerciseId));
    const right = first.filter((a) => a.correct).length;
    const total = first.length;
    const accuracy = total === 0 ? 0 : Math.round((right / total) * 100);
    return {
      key: p.key,
      title: p.title,
      before: p.count,
      right,
      total,
      accuracy,
      improved: total > 0 && accuracy >= 80,
    };
  });
}
