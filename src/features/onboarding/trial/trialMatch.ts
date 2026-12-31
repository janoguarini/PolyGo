import {
  ARCADE,
  KIND_ROTATION,
  arcadeScore,
  createChallengeStream,
  gradeArcade,
  isFrenzy,
  localizeChallenge,
  openingAudio,
  sentencePool,
  toChallengeView,
  type ArcadeAnswer,
  type ArcadeAnswerResult,
  type ArcadeChallenge,
  type ArcadeRules,
  type ChallengeKind,
  type ChallengeView,
  type KindRotationConfig,
} from '@shared/arcade';
import { botArcadeAnswer } from '@shared/arcadeBot';
import type { BattleSnapshot, PublicPlayer, ScoreLine } from '@shared/protocol';
import { RATING_CONFIG } from '@shared/ranking';
import { RUSH_MIN_LEVEL_ITEMS, closeDistractors, levelMixFor, rushPool } from '@shared/wordRush';

import type { BattleAction } from '@/features/battle/state';

import type { TrialContent } from './content';

/**
 * Partida de prueba del tutorial: una partida de 60 s como una Ranked de Bronce III (mismo contenido,
 * reglas, puntos, combo y Frenesí: shared/arcade.ts y shared/wordRush.ts) contra un bot de práctica, pero corre entera en el teléfono. No toca el
 * servidor, el ELO, la energía ni el historial. Emite las mismas acciones que el servidor de partidas,
 * así se dibuja con las pantallas de Ranked.
 */

/**
 * El bot de práctica se viste con cosas de la tienda (no lo básico): de paso se ve que hay más para
 * conseguir. Ninja y Montaña son las primeras que se pueden comprar.
 */
export const BOT_LOOK = { avatarId: 'skin-ninja', backgroundId: 'bg_mountain' };

/** El bot nunca pasa de esta fracción de tus puntos: es la primera partida y tiene que salir bien. */
export const BOT_SHARE = 0.7;
/** Si a mitad de partida no acertaste nada, el bot hace un punto igual (que no parezca apagado). */
const BOT_ALONE = { afterMs: 30_000, points: 100 };
/** Entre jugada y jugada del bot. */
const BOT_DELAY = { min: 2_200, max: 4_200 };

export function botCap(playerScore: number, elapsedMs: number): number {
  if (playerScore === 0) return elapsedMs >= BOT_ALONE.afterMs ? BOT_ALONE.points : 0;
  return Math.floor(playerScore * BOT_SHARE);
}

/**
 * Sin ELO en las tarjetas (PlayerBanner no lo muestra si falta): «Sin posicionar» no le dice nada a
 * quien recién llega. El servidor siempre manda un número; por eso el tipo lo pide.
 */
export const NO_RATING = undefined as unknown as number;

/** Arranca con una imagen, así el primer toque se entiende solo; después, la rotación de Ranked. */
const PICTURE_FIRST: KindRotationConfig = { ...KIND_ROTATION, openers: ['picture'] };

export interface TrialResult {
  /** El empate es tuyo. */
  outcome: 'win' | 'loss';
  score: number;
  botScore: number;
  correct: number;
  answered: number;
  bestCombo: number;
  /** Respuestas y aciertos por tipo de ejercicio (en Conectar, cada pareja es una respuesta). */
  byKind: Partial<Record<ChallengeKind, { answered: number; correct: number }>>;
}

export interface TrialMatchOptions {
  content: TrialContent;
  languageCode: string;
  me: Omit<PublicPlayer, 'slot'>;
  /** Si el teléfono muestra los emojis de «Imagen». */
  pictures: boolean;
  emit: (action: BattleAction) => void;
  /** Pide un audio por adelantado (los de los primeros desafíos, en la cuenta regresiva). */
  prefetch?: (text: string) => void;
  onFinish: (result: TrialResult) => void;
  rules?: ArcadeRules;
  random?: () => number;
}

interface Seat {
  score: number;
  correct: number;
  answered: number;
  combo: number;
  bestCombo: number;
  current: number;
  activeSince: number;
  solved: Map<number, number>;
  byKind: TrialResult['byKind'];
}

const newSeat = (): Seat => ({
  score: 0,
  correct: 0,
  answered: 0,
  combo: 0,
  bestCombo: 0,
  current: 0,
  activeSince: 0,
  solved: new Map(),
  byKind: {},
});

export interface TrialMatch {
  /** Muestra a los dos y arranca la cuenta regresiva. */
  start(): void;
  /** Responde el desafío `index`; null si no es el actual o la partida no está en juego. */
  answer(index: number, answer: ArcadeAnswer): ArcadeAnswerResult | null;
  /** Corta todo (salir de la pantalla). */
  stop(): void;
}

export function createTrialMatch(options: TrialMatchOptions): TrialMatch {
  const { emit, onFinish, content, random = Math.random } = options;
  const rules = options.rules ?? ARCADE;
  // Como el servidor de partidas (createBattle), con el rating de quien nunca jugó: Bronce III.
  const rating = RATING_CONFIG.initialRating;
  const words = rushPool(content.words, rating);
  const stream = createChallengeStream(
    words,
    sentencePool(content.sentences, options.languageCode, rating, rules),
    random,
    // De a un desafío: armar los 60 de entrada (lo que hace el servidor) trabaría el toque de «Jugar».
    { ...rules, challengeCount: rules.lookahead, challengeBlock: 1 },
    {
      ...(options.pictures ? { rotation: PICTURE_FIRST } : {}),
      levelMix: levelMixFor(words, (w) => w.level, RUSH_MIN_LEVEL_ITEMS.words, rating),
      closeDistractors: closeDistractors(rating),
      pictures: options.pictures,
      language: options.languageCode,
      noRepeat: true,
    },
  );
  const challengeAt = (index: number) => localizeChallenge(stream.at(index), content.supportCourse);
  const me = newSeat();
  const bot = newSeat();
  const timers = new Set<ReturnType<typeof setTimeout>>();
  let status: 'idle' | 'ready' | 'in_progress' | 'over' = 'idle';
  let startsAt = 0;
  let endsAt = 0;

  const schedule = (fn: () => void, ms: number) => {
    const timer = setTimeout(() => {
      timers.delete(timer);
      fn();
    }, ms);
    timers.add(timer);
  };
  const clear = () => {
    for (const timer of timers) clearTimeout(timer);
    timers.clear();
  };

  const scores = (): ScoreLine[] => [
    { slot: 1, score: me.score, correct: me.correct, answered: me.answered, connected: true },
    { slot: 2, score: bot.score, correct: bot.correct, answered: bot.answered, connected: true },
  ];

  const views = (): ChallengeView[] =>
    Array.from({ length: rules.lookahead }, (_, i) =>
      toChallengeView(challengeAt(me.current + i), i === 0 ? [...me.solved] : []),
    );

  const snapshot = (): void => {
    const now = Date.now();
    const s: BattleSnapshot = {
      battleId: 'trial',
      mode: 'bot_practice',
      status: status === 'in_progress' ? 'in_progress' : 'ready',
      yourSlot: 1,
      languageCode: options.languageCode,
      players: [
        { ...options.me, slot: 1 },
        // Sin `isBot`: ese dato le inventa país y nombre de rival. Que es un bot lo dice su nombre
        // (corto: en el marcador de la partida uno largo se corta).
        {
          slot: 2,
          username: 'Bot',
          avatarId: BOT_LOOK.avatarId,
          rating: NO_RATING,
          gamesPlayed: 0,
        },
      ],
      serverNow: now,
      readyDeadline: null,
      startsAt,
      endsAt,
      question: null,
      scores: scores(),
      rating: 'unrated',
      arcade: {
        challenges: status === 'in_progress' ? views() : [],
        current: me.current,
        combo: me.combo,
        bestCombo: me.bestCombo,
        frenzyAt: endsAt - rules.frenzyMs,
        durationMs: rules.durationMs,
      },
    };
    emit({ type: 'snapshot', snapshot: s, receivedAt: now });
  };

  const scoreOf = (seat: Seat, challenge: ArcadeChallenge, correct: boolean) => {
    const now = Date.now();
    return arcadeScore({
      kind: challenge.kind,
      correct,
      elapsedMs: now - seat.activeSince,
      comboBefore: seat.combo,
      frenzy: isFrenzy(now, endsAt, rules),
    });
  };

  /** Mismo puntaje y avance que el servidor (server/src/arcadeBattle.ts, resolve). */
  const play = (seat: Seat, answer: ArcadeAnswer): ArcadeAnswerResult | null => {
    const challenge = challengeAt(seat.current);
    const outcome = gradeArcade(challenge, answer, new Set(seat.solved.keys()));
    if (!outcome.valid) return null;
    const score = scoreOf(seat, challenge, outcome.correct);
    const now = Date.now();
    seat.score += score.points;
    seat.answered += 1;
    if (score.correct) seat.correct += 1;
    const kind = (seat.byKind[challenge.kind] ??= { answered: 0, correct: 0 });
    kind.answered += 1;
    if (score.correct) kind.correct += 1;
    seat.combo = score.combo;
    seat.bestCombo = Math.max(seat.bestCombo, score.combo);
    if (challenge.kind === 'connect' && score.correct && outcome.pair) {
      seat.solved.set(outcome.pair[0], outcome.pair[1]);
    }
    const done = outcome.done && (challenge.kind !== 'connect' || score.correct);
    seat.activeSince = now;
    if (done) {
      seat.current += 1;
      seat.solved.clear();
    }
    return {
      challengeIndex: challenge.index,
      kind: challenge.kind,
      correct: score.correct,
      points: score.points,
      score: seat.score,
      combo: score.combo,
      multiplier: score.multiplier,
      frenzy: isFrenzy(now, endsAt, rules),
      done,
      ...(outcome.solution !== undefined ? { solution: outcome.solution } : {}),
      ...(outcome.correctOption !== undefined ? { correctOption: outcome.correctOption } : {}),
      ...(outcome.pair ? { pair: outcome.pair } : {}),
      ...(score.tooFast ? { tooFast: true } : {}),
    };
  };

  /** Juega si con eso no pasa de su tope; si no, espera su turno sin sumar. */
  const botTurn = () => {
    if (status !== 'in_progress') return;
    const challenge = challengeAt(bot.current);
    const cap = botCap(me.score, Date.now() - startsAt);
    if (bot.score + scoreOf(bot, challenge, true).points <= cap) {
      const move = botArcadeAnswer(challenge, bot.solved, true, random);
      if (move) play(bot, move.answer);
      emit({ type: 'scores', scores: scores() });
    } else {
      // Se «equivoca»: corta su combo, así no se dispara cuando el jugador suma.
      bot.combo = 0;
      bot.answered += 1;
    }
    scheduleBot();
  };
  const scheduleBot = () =>
    schedule(botTurn, BOT_DELAY.min + random() * (BOT_DELAY.max - BOT_DELAY.min));

  const finish = () => {
    if (status !== 'in_progress') return;
    status = 'over';
    clear();
    onFinish({
      outcome: me.score > 0 && me.score >= bot.score ? 'win' : 'loss',
      score: me.score,
      botScore: bot.score,
      correct: me.correct,
      answered: me.answered,
      bestCombo: me.bestCombo,
      byKind: me.byKind,
    });
  };

  return {
    start() {
      if (status !== 'idle') return;
      status = 'ready';
      startsAt = Date.now() + rules.countdownMs;
      endsAt = startsAt + rules.durationMs;
      snapshot();
      if (options.prefetch) openingAudio(stream, rules).forEach(options.prefetch);
      schedule(() => {
        status = 'in_progress';
        me.activeSince = bot.activeSince = Date.now();
        snapshot();
        scheduleBot();
      }, rules.countdownMs);
      schedule(finish, rules.countdownMs + rules.durationMs);
    },
    answer(index, answer) {
      if (status !== 'in_progress' || Date.now() >= endsAt || index !== me.current) return null;
      const result = play(me, answer);
      if (!result) return null;
      if (result.done) {
        const entering = toChallengeView(challengeAt(me.current + rules.lookahead - 1));
        emit({ type: 'arcade_challenge', challenge: entering });
      }
      return result;
    },
    stop() {
      status = 'over';
      clear();
    },
  };
}
