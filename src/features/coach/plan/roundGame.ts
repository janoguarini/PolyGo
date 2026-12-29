import {
  ARCADE,
  arcadeScore,
  availableKinds,
  createChallengeStream,
  gradeArcade,
  KIND_ROTATION,
  orderUnclear,
  toChallengeView,
  translationsOverlap,
  type ArcadeAnswer,
  type ArcadeAnswerResult,
  type ArcadeChallenge,
  type ArcadeRules,
  type ArcadeSentence,
  type ChallengeKind,
  type ChallengeView,
} from '@shared/arcade';
import type { CoachCourse } from '@shared/coachKits';
import type { PlanSession } from '@shared/coachPlanService';
import { ROUND_MIN_WORDS } from '@shared/coachRound';
import { norm } from '@shared/coachSession';
import type { RushWord } from '@shared/wordRush';

import type { Attempt } from '@/features/learning/player';

import { PICTURE_OBJECTS } from '../../../../content/ranked-bank/pictures';
import { roundPairs, type RoundPair } from './roundPairs';

/**
 * La ronda de 30 segundos: el motor de la Ranked (shared/arcade.ts: formatos, corrección, puntos, combo y
 * Frenesí) corriendo en el teléfono, con lo de hoy. No toca errores, XP ni Ranked.
 */

/** Con pocas palabras alcanza: son 30 segundos y todo es suyo. */
export const ROUND_RULES: ArcadeRules = {
  ...ARCADE,
  durationMs: 30_000,
  frenzyMs: 10_000,
  connectPairs: 4,
  minWords: ROUND_MIN_WORDS,
  minSentences: 2,
  minPictures: 4,
};
/** Con menos pares se repetirían enseguida; con menos formatos, la ronda sería siempre lo mismo. */
export const MIN_ROUND_PAIRS = 3;
const MIN_KINDS = 3;
const TOKENS = { min: 3, max: 8 };

/** Una frase de hoy para ordenar. `own`: la falló alguna vez. */
export type RoundSentence = ArcadeSentence & { own: boolean };

export interface RoundMaterial {
  pairs: RoundPair[];
  words: RushWord[];
  sentences: RoundSentence[];
  language: string;
  /** De «Seguir entrenando»: no son sólo sus errores. */
  extra?: boolean;
}

/** Los dibujos de la Ranked, por cómo se escriben en el idioma que aprende. */
const COLUMN = { en: 2, es: 3, pt: 4, it: 5, fr: 6, zh: 7 } as const;
const columnOf = (code: string) => COLUMN[code as keyof typeof COLUMN] as 2 | undefined;

export function pictureOf(w: Pick<RushWord, 'text' | 'translationEs'>, course: CoachCourse) {
  const [mine, meaning] = [columnOf(course.target), columnOf(course.source)];
  if (!mine || !meaning) return null;
  const text = norm(w.text);
  // El significado también tiene que ser el del dibujo: «fall» no es siempre la misma cosa.
  const row = PICTURE_OBJECTS.find(
    (r) =>
      r[mine].split(' / ').some((name) => norm(name) === text) &&
      translationsOverlap(r[meaning], w.translationEs),
  );
  return row?.[0] ?? null;
}

/** Lo que se juega sale del día: sus errores en pares, sus frases y las palabras que mandó el servidor. */
export function roundMaterial(session: PlanSession, attempts: readonly Attempt[]): RoundMaterial {
  const missed = new Set(attempts.filter((a) => a.firstTry && !a.correct).map((a) => a.exerciseId));
  const language = session.course.target;
  const sentences = session.exercises.flatMap((e): RoundSentence[] => {
    const p = e.payload;
    if (p.type !== 'order_words') return [];
    if (p.tokens.length < TOKENS.min || p.tokens.length > TOKENS.max) return [];
    const s = {
      id: e.id,
      tokens: p.tokens,
      answer: e.answer,
      acceptedAnswers: e.acceptedAnswers,
      translation: p.translation,
      unitId: null,
      own: missed.has(e.id) || Boolean(session.items[e.id]?.given),
    };
    return orderUnclear(s, language) || !s.translation.trim() ? [] : [s];
  });
  return {
    pairs: roundPairs(session, attempts),
    words: (session.round ?? []).map((w) => ({ ...w, picture: pictureOf(w, session.course) })),
    sentences,
    language,
    ...(session.extra ? { extra: true } : {}),
  };
}

export interface RoundOptions {
  /** Este teléfono muestra los dibujos. */
  pictures: boolean;
  /** Puede escuchar (no eligió «Ahora no puedo escuchar»). */
  audio: boolean;
  random?: () => number;
}

/** Con qué formatos se puede jugar. Menos de tres: no se ofrece. */
export function roundKinds(m: RoundMaterial, o: RoundOptions): ChallengeKind[] {
  if (m.pairs.length < MIN_ROUND_PAIRS) return [];
  const kinds = availableKinds(m.words, playable(m), ROUND_RULES, { pictures: o.pictures }).filter(
    (k) => o.audio || k !== 'audio',
  );
  return kinds.length < MIN_KINDS ? [] : kinds;
}

/** Sin ninguna frase que haya fallado, ordenar frases no es de sus errores. */
const playable = (m: RoundMaterial) => (m.sentences.some((s) => s.own) ? m.sentences : []);

/** Reparte una lista mezclada, y la vuelve a mezclar al terminarla sin repetir la última. */
function dealer<T>(list: readonly T[], random: () => number): () => T {
  let deck: T[] = [];
  let last: T | undefined;
  return () => {
    if (deck.length === 0) {
      deck = [...list];
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [deck[i], deck[j]] = [deck[j]!, deck[i]!];
      }
      if (deck.length > 1 && deck[0] === last) deck.push(deck.shift()!);
    }
    last = deck.shift()!;
    return last;
  };
}

/** Un par suyo como Swipe: ¿esta frase dice esto?, ¿esta palabra significa esto? */
function pairSwipe(index: number, pair: RoundPair, truthful: boolean): ArcadeChallenge {
  const said = truthful ? pair.right : pair.wrong;
  return {
    index,
    kind: 'swipe',
    wordId: pair.id,
    ...(pair.word ? { prompt: pair.ask, candidate: said } : { prompt: said, candidate: pair.ask }),
    truthful,
    // Lo que se ve al fallar: la frase correcta (o lo que significa la palabra).
    translation: pair.right,
  };
}

/** Los desafíos de la ronda: los del motor, y uno de cada dos Swipe y frases sale de sus errores de hoy. */
export function roundChallenges(m: RoundMaterial, o: RoundOptions): (i: number) => ArcadeChallenge {
  const random = o.random ?? Math.random;
  const kinds = roundKinds(m, o);
  const stream = createChallengeStream(m.words, playable(m), random, ROUND_RULES, {
    rotation: {
      ...KIND_ROTATION,
      weights: { ...KIND_ROTATION.weights, ...(kinds.includes('audio') ? {} : { audio: 0 }) },
      // Nunca dos veces seguidas lo mismo, y todos aparecen pronto.
      maxRun: { swipe: 1, audio: 1, connect: 1, sentence: 1, picture: 1 },
      maxGap: kinds.includes('audio') ? kinds.length : Number.MAX_SAFE_INTEGER,
      openers: ['swipe'],
    },
    pictures: o.pictures,
    language: m.language,
  });
  const nextPair = dealer(m.pairs, random);
  const own = m.sentences.filter((s) => s.own);
  const nextOwn = own.length > 0 ? dealer(own, random) : null;
  const shown = { swipe: 0, sentence: 0 };
  const out: ArcadeChallenge[] = [];
  const build = (index: number): ArcadeChallenge => {
    const c = stream.at(index);
    if (c.kind === 'swipe' && shown.swipe++ % 2 === 0) {
      return pairSwipe(index, nextPair(), random() < 0.5);
    }
    if (c.kind === 'sentence' && shown.sentence++ % 2 === 0 && nextOwn) {
      const s = nextOwn();
      return {
        ...c,
        sentenceId: s.id,
        // Mezcladas: el día ya las trae así, pero ésas son las que acaba de ver.
        tokens: mixed(s, random),
        translation: s.translation,
        answers: [s.answer, ...s.acceptedAnswers],
      };
    }
    return c;
  };
  return (i) => {
    while (out.length <= i) out.push(build(out.length));
    return out[i]!;
  };
}

function mixed(s: RoundSentence, random: () => number): string[] {
  let tokens = s.tokens;
  for (let i = 0; i < 5; i++) {
    const next = dealer(
      s.tokens.map((text) => ({ text })),
      random,
    );
    tokens = s.tokens.map(() => next().text);
    if (!gradeOrder(s, tokens)) break;
  }
  return tokens;
}
const gradeOrder = (s: RoundSentence, tokens: string[]) => {
  const outcome = gradeArcade(
    {
      index: 0,
      kind: 'sentence',
      sentenceId: s.id,
      tokens,
      translation: '',
      answers: [s.answer, ...s.acceptedAnswers],
    },
    { kind: 'sentence', order: tokens.map((_, i) => i) },
  );
  return outcome.valid && outcome.correct;
};

export interface RoundScore {
  points: number;
  hits: number;
  best: number;
}

/** Una ronda en juego. `at` y los tiempos son milisegundos jugados: en pausa no corren. */
export function createRoundGame(m: RoundMaterial, o: RoundOptions) {
  const challenge = roundChallenges(m, o);
  const score: RoundScore = { points: 0, hits: 0, best: 0 };
  let current = 0;
  let combo = 0;
  let since = 0;
  const solved = new Map<number, number>();
  const view = (i: number): ChallengeView =>
    toChallengeView(challenge(i), i === current ? [...solved] : []);
  return {
    /** El de ahora y el que sigue (para bajar su audio). */
    views: () => [view(current), view(current + 1)],
    score: () => ({ ...score }),
    current: () => current,
    answer(answer: ArcadeAnswer, at: number): ArcadeAnswerResult | null {
      if (at >= ROUND_RULES.durationMs) return null;
      const c = challenge(current);
      const graded = gradeArcade(c, answer, new Set(solved.keys()));
      if (!graded.valid) return null;
      const frenzy = at >= ROUND_RULES.durationMs - ROUND_RULES.frenzyMs;
      const got = arcadeScore({
        kind: c.kind,
        correct: graded.correct,
        elapsedMs: at - since,
        comboBefore: combo,
        frenzy,
      });
      since = at;
      combo = got.combo;
      score.points += got.points;
      score.best = Math.max(score.best, combo);
      if (got.correct) score.hits += 1;
      if (c.kind === 'connect' && got.correct && graded.pair) {
        solved.set(graded.pair[0], graded.pair[1]);
      }
      const done = graded.done && (c.kind !== 'connect' || got.correct);
      if (done) {
        current += 1;
        solved.clear();
      }
      return {
        challengeIndex: c.index,
        kind: c.kind,
        correct: got.correct,
        points: got.points,
        score: score.points,
        combo,
        multiplier: got.multiplier,
        frenzy,
        done,
        ...(graded.solution !== undefined ? { solution: graded.solution } : {}),
        ...(graded.correctOption !== undefined ? { correctOption: graded.correctOption } : {}),
        ...(graded.pair ? { pair: graded.pair } : {}),
        ...(got.tooFast ? { tooFast: true } : {}),
      };
    },
  };
}
