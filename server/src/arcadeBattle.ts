import {
  ARCADE,
  arcadeScore,
  describeMistake,
  gradeArcade,
  isFrenzy,
  localizeChallenge,
  MAX_MISTAKES_PER_BATTLE,
  toChallengeView,
  type ArcadeAnswerResult,
  type ArcadeRules,
  type ArcadeChallenge,
  type ArcadeMistake,
  type ChallengeStream,
  type ChallengeView,
  type GradeOutcome,
} from '../../shared/arcade';
import { ArcadeBotBrain, botArcadeAnswer } from '../../shared/arcadeBot';
import { pacedBotMove } from '../../shared/botPacing';
import {
  ARCADE_PROTOCOL_VERSION,
  WORD_RUSH,
  type Ack,
  type BattleMode,
  type BattleSnapshot,
} from '../../shared/protocol';
import { Battle, type BattleHooks, type BattleLine, type BattleOptions, type Seat } from './battle';
import type { Clock } from './clock';
import type { PlayerInfo } from './types';

export type { ArcadeRules } from '../../shared/arcade';

/** Si a un bot no se le puede armar ninguna respuesta válida (contenido roto), reintenta así. */
const BOT_RETRY_MS = 400;
/** Desafíos más allá de la ventana cuyos audios se avisan en la cuenta regresiva. */
const PRELOAD_EXTRA = 2;

/** Progreso propio de cada jugador en la partida. */
interface ArcadeSeat {
  /** Desafío actual. */
  current: number;
  /** Instante del servidor en que el desafío (o, en Connect, la pareja) quedó activo. */
  activeSince: number;
  combo: number;
  bestCombo: number;
  frenzyPoints: number;
  /** Connect: parejas resueltas del tablero actual, izquierda → derecha. */
  solved: Map<number, number>;
  /** Intentos en el desafío actual (Connect: parejas probadas). */
  attempts: number;
  /** Hasta qué índice (exclusivo) se le mostraron desafíos: lo que «vio» (memoria de contenido). */
  shownUpTo: number;
  /** Sólo bots: cómo juega. */
  brain: ArcadeBotBrain | null;
  /**
   * Ranked compartido: curso del jugador (sus textos de apoyo). null = los canónicos. El desafío es el
   * mismo para todos; sólo cambia lo que se le muestra (localizeChallenge).
   */
  course: string | null;
  /** Sólo personas: errores de la partida (uno por formato y palabra/frase), para el análisis. */
  mistakes: Map<string, ArcadeMistake>;
  /** Sólo personas: lo que acertó (formato y palabra/frase), para «Esta vez no se te escapó». */
  hits: Map<string, ArcadeHit>;
}

/** Una frase o una palabra acertada. */
export type ArcadeHit = Pick<ArcadeMistake, 'kind' | 'itemId'>;

/** La misma palabra en Audio, Connect o Imagen es una sola. */
const hitKey = (h: ArcadeHit) => `${h.kind === 'sentence' ? 'sentence' : 'word'}:${h.itemId}`;

/**
 * Partida de Word Rush (motor interno Arcade, protocolo 3): 60 s, cuatro microjuegos, combo y Frenesí.
 * El ciclo de vida (confirmación, cuenta regresiva, reloj, desconexión con gracia, abandono, cierre y
 * liquidación) es el de Battle; acá cambia qué se juega y cómo se puntúa. Toda decisión usa el reloj
 * del servidor: el cliente dice qué hizo en qué desafío, nada más.
 *
 * La secuencia es un flujo continuo compartido (createChallengeStream): todos los jugadores (y el bot)
 * leen el mismo arreglo, que crece a pedido del más adelantado. La partida termina sólo por el reloj
 * (o por abandono): nunca por quedarse sin desafíos.
 */
export class ArcadeBattle extends Battle {
  private readonly arcade = new Map<string, ArcadeSeat>();

  constructor(
    id: string,
    mode: BattleMode,
    languageCode: string,
    players: PlayerInfo[],
    private readonly stream: ChallengeStream,
    clock: Clock,
    hooks: BattleHooks,
    random: () => number = Math.random,
    options: BattleOptions = {},
    private readonly arcadeRules: ArcadeRules = ARCADE,
  ) {
    super(
      id,
      mode,
      languageCode,
      players,
      [],
      clock,
      hooks,
      {
        ...WORD_RUSH,
        durationMs: arcadeRules.durationMs,
        countdownMs: arcadeRules.countdownMs,
        readyTimeoutMs: arcadeRules.readyTimeoutMs,
        reconnectGraceMs: arcadeRules.reconnectGraceMs,
      },
      random,
      { ...options, protocolVersion: ARCADE_PROTOCOL_VERSION },
    );
    for (const p of players) {
      this.arcade.set(p.userId, {
        current: 0,
        activeSince: 0,
        combo: 0,
        bestCombo: 0,
        frenzyPoints: 0,
        solved: new Map(),
        attempts: 0,
        shownUpTo: 0,
        brain: p.isBot ? new ArcadeBotBrain(p.rating, random) : null,
        course: p.isBot ? null : (p.courseCode ?? null),
        mistakes: new Map(),
        hits: new Map(),
      });
    }
  }

  /** Los desafíos generados hasta ahora (el mismo arreglo para todos). */
  get challenges(): readonly ArcadeChallenge[] {
    return this.stream.challenges;
  }

  /** Lo que se le mostró a un jugador, en orden (para la memoria de contenido reciente). */
  seenBy(userId: string): readonly ArcadeChallenge[] {
    const state = this.arcade.get(userId);
    return state ? this.challenges.slice(0, state.shownUpTo) : [];
  }

  /**
   * Respuesta de un jugador a su desafío actual. Duplicada, adelantada o de un desafío ya pasado:
   * stale_question (no puntúa ni rompe el combo). Forma inválida: invalid_payload.
   */
  arcadeAnswer(
    userId: string,
    challengeIndex: unknown,
    answer: unknown,
    reply: Ack<ArcadeAnswerResult>,
  ): void {
    const seat = this.seat(userId);
    const state = this.arcade.get(userId);
    if (!seat || !state) return reply({ ok: false, code: 'not_in_battle' });
    if (this.isOver || (this.endsAt !== null && this.clock.now() >= this.endsAt)) {
      return reply({ ok: false, code: 'battle_over' });
    }
    if (this.status !== 'in_progress' && this.status !== 'reconnecting') {
      return reply({ ok: false, code: 'stale_question' });
    }
    if (!Number.isInteger(challengeIndex)) return reply({ ok: false, code: 'invalid_payload' });
    if (challengeIndex !== state.current) return reply({ ok: false, code: 'stale_question' });
    // Se corrige el desafío que vio este jugador: mismos índices que el canónico, así que la corrección
    // es la misma; sólo la solución revelada de Swipe sale en su idioma de apoyo.
    const challenge = this.challengeFor(state, state.current);
    const outcome = gradeArcade(challenge, answer, new Set(state.solved.keys()));
    if (!outcome.valid) return reply({ ok: false, code: 'invalid_payload' });
    const result = this.resolve(seat, state, challenge, outcome);
    // Una respuesta descartada por demasiado rápida no es un error de idioma: no se anota.
    if (!result.correct && !result.tooFast) this.noteMistake(state, challenge, answer);
    if (result.correct) this.noteHit(state, challenge, result);
    reply({ ok: true, data: result });
    this.afterAnswer(seat, state, result.done);
  }

  /** Errores de un jugador en esta partida, en el orden en que los cometió. */
  mistakesOf(userId: string): ArcadeMistake[] {
    return [...(this.arcade.get(userId)?.mistakes.values() ?? [])];
  }

  /**
   * Lo que acertó en esta partida, sin lo que también falló en ella. La base se queda sólo con lo que esa
   * persona ya tenía fallado (record_battle_hits).
   */
  hitsOf(userId: string): ArcadeHit[] {
    const state = this.arcade.get(userId);
    if (!state) return [];
    const missed = new Set([...state.mistakes.values()].map((m) => hitKey(m)));
    return [...state.hits].flatMap(([key, hit]) => (missed.has(key) ? [] : [hit]));
  }

  override snapshot(userId: string): BattleSnapshot {
    const base = super.snapshot(userId);
    const state = this.arcade.get(userId);
    const playing = this.status === 'in_progress' || this.status === 'reconnecting';
    return {
      ...base,
      question: null,
      arcade: {
        challenges: state && playing ? this.windowViews(state) : [],
        current: state?.current ?? 0,
        combo: state?.combo ?? 0,
        bestCombo: state?.bestCombo ?? 0,
        frenzyAt: this.endsAt === null ? null : this.endsAt - this.arcadeRules.frenzyMs,
        durationMs: this.arcadeRules.durationMs,
      },
    };
  }

  override finalLines(): BattleLine[] {
    return super.finalLines().map((line) => {
      const state = this.arcade.get(line.info.userId);
      return {
        ...line,
        arcade: { bestCombo: state?.bestCombo ?? 0, frenzyPoints: state?.frenzyPoints ?? 0 },
      };
    });
  }

  /**
   * Durante la cuenta regresiva, cada jugador recibe el texto de los audios de los primeros desafíos
   * (arcade:preload): el teléfono los baja y el primero suena al instante cuando arranca la partida.
   */
  protected override onCountdown(): void {
    const end = this.arcadeRules.lookahead + PRELOAD_EXTRA;
    this.stream.ensure(end);
    const audio: string[] = [];
    for (let i = 0; i < end; i++) {
      const challenge = this.stream.at(i);
      if (challenge.kind === 'audio') audio.push(challenge.prompt);
    }
    if (audio.length === 0) return;
    for (const seat of this.seats) {
      if (!seat.info.isBot && seat.connected) {
        this.hooks.send(seat.info.userId, 'arcade:preload', { audio });
      }
    }
  }

  // ---------- internos ----------

  /** Al empezar (y sólo entonces): cada jugador recibe sus primeros desafíos; el bot empieza a jugar. */
  protected override sendQuestion(seat: Seat): void {
    const state = this.arcade.get(seat.info.userId)!;
    state.activeSince = this.clock.now();
    if (seat.info.isBot) {
      this.scheduleBot(seat, state);
      return;
    }
    // Desconectado: igual corre su reloj; al volver recibe la ventana en battle:state.
    if (!seat.connected) return;
    for (const view of this.windowViews(state)) {
      this.hooks.send(seat.info.userId, 'arcade:challenge', view);
    }
  }

  /**
   * El desafío actual y los siguientes (lookahead), con el progreso de Connect. Asegura que existan:
   * el flujo crece a pedido, así que la ventana nunca queda vacía.
   */
  private windowViews(state: ArcadeSeat): ChallengeView[] {
    const end = state.current + this.arcadeRules.lookahead;
    this.stream.ensure(end);
    const views: ChallengeView[] = [];
    for (let i = state.current; i < end; i++) {
      views.push(
        toChallengeView(this.challengeFor(state, i), i === state.current ? [...state.solved] : []),
      );
    }
    state.shownUpTo = Math.max(state.shownUpTo, end);
    return views;
  }

  /** El desafío `index` como lo ve este jugador (con los textos de apoyo de su curso). */
  private challengeFor(state: ArcadeSeat, index: number): ArcadeChallenge {
    return localizeChallenge(this.stream.at(index), state.course);
  }

  /** Anota el error (el primero de cada formato y palabra/frase; con tope por partida). */
  private noteMistake(state: ArcadeSeat, challenge: ArcadeChallenge, answer: unknown): void {
    if (state.mistakes.size >= MAX_MISTAKES_PER_BATTLE) return;
    const mistake = describeMistake(challenge, answer);
    if (!mistake) return;
    const key = `${mistake.kind}:${mistake.itemId}`;
    if (!state.mistakes.has(key)) state.mistakes.set(key, mistake);
  }

  /**
   * Anota un acierto que demuestra algo. No cuentan un Swipe (es sí o no: la mitad sale de casualidad) ni
   * la última pareja de Connect (es la única que queda).
   */
  private noteHit(state: ArcadeSeat, challenge: ArcadeChallenge, result: ArcadeAnswerResult): void {
    if (challenge.kind === 'swipe') return;
    if (challenge.kind === 'connect' && (result.done || !result.pair)) return;
    const itemId =
      challenge.kind === 'sentence'
        ? challenge.sentenceId
        : challenge.kind === 'connect'
          ? challenge.wordIds[result.pair![0]]
          : challenge.wordId;
    if (!itemId) return;
    const hit = { kind: challenge.kind, itemId };
    state.hits.set(hitKey(hit), hit);
  }

  /** Puntúa con el reloj del servidor y avanza el progreso del jugador. */
  private resolve(
    seat: Seat,
    state: ArcadeSeat,
    challenge: ArcadeChallenge,
    outcome: Extract<GradeOutcome, { valid: true }>,
  ): ArcadeAnswerResult {
    const now = this.clock.now();
    const frenzy = isFrenzy(now, this.endsAt, this.arcadeRules);
    const score = arcadeScore({
      kind: challenge.kind,
      correct: outcome.correct,
      elapsedMs: now - state.activeSince,
      comboBefore: state.combo,
      frenzy,
    });
    seat.score += score.points;
    seat.answered += 1;
    if (score.correct) seat.correct += 1;
    seat.streak = score.combo;
    state.combo = score.combo;
    state.bestCombo = Math.max(state.bestCombo, score.combo);
    if (frenzy) state.frenzyPoints += score.points;
    if (challenge.kind === 'connect' && score.correct && outcome.pair) {
      state.solved.set(outcome.pair[0], outcome.pair[1]);
    }
    // Una pareja de Connect descartada por rápida no existe (minMs 0): `done` sólo si se resolvió.
    const done = outcome.done && (challenge.kind !== 'connect' || score.correct);
    state.activeSince = now;
    state.attempts += 1;
    if (done) {
      state.current += 1;
      state.solved.clear();
      state.attempts = 0;
    }
    return {
      challengeIndex: challenge.index,
      kind: challenge.kind,
      correct: score.correct,
      points: score.points,
      score: seat.score,
      combo: score.combo,
      multiplier: score.multiplier,
      frenzy,
      done,
      ...(outcome.solution !== undefined ? { solution: outcome.solution } : {}),
      ...(outcome.correctOption !== undefined ? { correctOption: outcome.correctOption } : {}),
      ...(outcome.pair ? { pair: outcome.pair } : {}),
      ...(score.tooFast ? { tooFast: true } : {}),
    };
  }

  /** Marcador para los dos y el desafío que entra en la ventana (el flujo crece si hace falta). */
  private afterAnswer(seat: Seat, state: ArcadeSeat, done: boolean): void {
    this.broadcastScores();
    if (seat.info.isBot) {
      this.scheduleBot(seat, state);
      return;
    }
    // Pasó al siguiente: entra en la ventana el que viene después (el actual ya lo tenía).
    if (done && seat.connected) {
      const enteringIndex = state.current + this.arcadeRules.lookahead - 1;
      const entering = this.challengeFor(state, enteringIndex);
      state.shownUpTo = Math.max(state.shownUpTo, enteringIndex + 1);
      this.hooks.send(seat.info.userId, 'arcade:challenge', toChallengeView(entering));
    }
  }

  /**
   * El bot juega su desafío actual con su habilidad (shared/arcadeBot.ts), por el mismo camino de
   * puntaje que una persona y con el reloj del servidor. Nunca queda trabado: si no se le puede armar
   * una respuesta válida, reintenta acertando y, si el contenido está roto, lo saltea sin puntos.
   */
  private scheduleBot(seat: Seat, state: ArcadeSeat): void {
    const brain = state.brain;
    if (!brain) return;
    const index = state.current;
    const challenge = this.stream.at(index);
    const attempts = state.attempts;
    // Con objetivo (historial del jugador, shared/botPacing.ts), juega a su altura; sin objetivo, por
    // rating como siempre. Las rachas del cerebro se siguen registrando en botPlay (observe).
    const target = seat.info.botTargetScore;
    const plan =
      target != null && this.startsAt !== null
        ? pacedBotMove({
            target,
            score: seat.score,
            elapsedMs: this.clock.now() - this.startsAt,
            kind: challenge.kind,
            rules: this.arcadeRules,
            random: this.random,
          })
        : brain.plan(challenge.kind, challenge.kind === 'connect' && attempts > 0);
    this.schedule(plan.delayMs, () => this.botPlay(seat, state, index, attempts, plan.correct));
  }

  private botPlay(
    seat: Seat,
    state: ArcadeSeat,
    index: number,
    attempts: number,
    wantCorrect: boolean,
  ): void {
    if (this.isOver || (this.status !== 'in_progress' && this.status !== 'reconnecting')) return;
    if (state.current !== index || state.attempts !== attempts) return;
    // Lo que el servidor no acepta de una persona tampoco lo hace el bot.
    if (this.endsAt !== null && this.clock.now() >= this.endsAt) return;
    const challenge = this.stream.at(index);
    const solvedLeft = new Set(state.solved.keys());
    let move = botArcadeAnswer(challenge, state.solved, wantCorrect, this.random);
    let outcome = move ? gradeArcade(challenge, move.answer, solvedLeft) : null;
    if (!outcome?.valid) {
      move = botArcadeAnswer(challenge, state.solved, true, this.random);
      outcome = move ? gradeArcade(challenge, move.answer, solvedLeft) : null;
    }
    if (!outcome?.valid) {
      // Contenido sin ninguna respuesta válida: no se puntúa y el bot pasa al siguiente.
      state.current += 1;
      state.solved.clear();
      state.attempts = 0;
      state.activeSince = this.clock.now();
      this.schedule(BOT_RETRY_MS, () => this.scheduleBot(seat, state));
      return;
    }
    const result = this.resolve(seat, state, challenge, outcome);
    state.brain?.observe(result.correct);
    this.afterAnswer(seat, state, result.done);
  }
}
