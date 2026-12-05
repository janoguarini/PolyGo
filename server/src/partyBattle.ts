import { ARCADE, type ArcadeRules, type ChallengeStream } from '../../shared/arcade';
import { PARTY, type PartyRankLine } from '../../shared/protocol';
import { ArcadeBattle } from './arcadeBattle';
import type { BattleHooks, BattleLine, BattleOptions, Seat } from './battle';
import type { Clock } from './clock';
import type { PlayerInfo } from './types';

/**
 * Partida de una sala (party, tipo Kahoot): la misma de Ranked (Arcade, 60 s, el mismo flujo de
 * desafíos para todos), de 2 a PARTY.maxPlayers personas, sin bots ni ELO. Cambia el ciclo de vida:
 * - No hay confirmación: la sala ya es la espera, así que arranca la cuenta regresiva enseguida.
 * - Que alguien se vaya o se desconecte NO corta la partida de los demás: queda con lo que llevaba
 *   (si vuelve antes del final, sigue jugando). Sólo termina antes si se fueron todos.
 * - El marcador se manda a todos como mucho cada PARTY.scoreEveryMs (con 50 jugadores, una ráfaga por
 *   respuesta serían miles de mensajes por segundo).
 */
export class PartyBattle extends ArcadeBattle {
  readonly partyCode: string;
  private scoreTimer: unknown = null;
  private lastScoreAt = -Infinity;

  constructor(
    id: string,
    languageCode: string,
    players: PlayerInfo[],
    stream: ChallengeStream,
    clock: Clock,
    hooks: BattleHooks,
    partyCode: string,
    random: () => number = Math.random,
    options: BattleOptions = {},
    arcadeRules: ArcadeRules = ARCADE,
  ) {
    super(
      id,
      'party',
      languageCode,
      players,
      stream,
      clock,
      hooks,
      random,
      { ...options, rating: 'unrated', calibration: null },
      arcadeRules,
    );
    this.partyCode = partyCode;
  }

  /** Anuncia la partida y arranca la cuenta regresiva sin esperar confirmaciones. */
  override begin(): void {
    super.begin();
    for (const seat of this.seats) this.markReady(seat.info.userId);
  }

  override disconnect(userId: string): void {
    const seat = this.seat(userId);
    if (!seat || this.isOver || !seat.connected) return;
    seat.connected = false;
    if (this.status !== 'in_progress') return;
    // Su reloj sigue corriendo; si no vuelve en la gracia, queda como «se fue» (con lo que llevaba).
    seat.graceEndsAt = this.clock.now() + this.rules.reconnectGraceMs;
    seat.graceTimer = this.schedule(this.rules.reconnectGraceMs, () => {
      seat.graceTimer = null;
      seat.forfeited = true;
      this.finishIfEmpty();
    });
  }

  override reconnect(userId: string): void {
    const seat = this.seat(userId);
    if (!seat || this.isOver) return;
    seat.connected = true;
    if (seat.graceTimer !== null) this.unschedule(seat.graceTimer);
    seat.graceTimer = null;
    seat.graceEndsAt = null;
    // Volvió antes del final: sigue en carrera.
    seat.forfeited = false;
    this.hooks.send(userId, 'battle:state', this.snapshot(userId));
  }

  /** Salir de la partida: queda en el ranking con lo que llevaba; los demás siguen jugando. */
  override leave(userId: string): void {
    const seat = this.seat(userId);
    if (!seat || this.isOver) return;
    if (seat.graceTimer !== null) this.unschedule(seat.graceTimer);
    seat.graceTimer = null;
    seat.connected = false;
    seat.forfeited = true;
    this.finishIfEmpty();
  }

  /** Ranking final (del primero al último). */
  ranking(): PartyRankLine[] {
    return partyRanking(this.finalLines());
  }

  protected override broadcastScores(): void {
    if (this.scoreTimer !== null) return;
    const wait = this.lastScoreAt + PARTY.scoreEveryMs - this.clock.now();
    if (wait <= 0) {
      this.flushScores();
      return;
    }
    this.scoreTimer = this.schedule(wait, () => {
      this.scoreTimer = null;
      this.flushScores();
    });
  }

  private flushScores(): void {
    this.lastScoreAt = this.clock.now();
    super.broadcastScores();
  }

  /** Si ya no queda nadie jugando, termina (sin esperar al reloj). */
  private finishIfEmpty(): void {
    if (this.seats.some((s: Seat) => !s.forfeited)) return;
    if (this.status === 'in_progress') this.finish('completed');
    else if (this.status === 'matched' || this.status === 'ready') this.cancel('opponent_left');
  }
}

/**
 * Ordena a los jugadores de una sala: más puntos; a igual puntaje, más aciertos; después, menos
 * respuestas (más precisión). Mismo puntaje y aciertos = mismo puesto (1, 1, 3…).
 */
export function partyRanking(lines: readonly BattleLine[]): PartyRankLine[] {
  const sorted = [...lines].sort(
    (a, b) => b.score - a.score || b.correct - a.correct || a.answered - b.answered,
  );
  const ranking: PartyRankLine[] = [];
  sorted.forEach((line, i) => {
    const prev = sorted[i - 1];
    const tied = prev && prev.score === line.score && prev.correct === line.correct;
    ranking.push({
      rank: tied ? ranking[i - 1]!.rank : i + 1,
      slot: line.slot,
      username: line.info.username,
      avatarId: line.info.avatarId,
      avatarPath: line.info.avatarPath ?? null,
      frameId: line.info.frameId ?? null,
      country: line.info.country ?? null,
      score: line.score,
      correct: line.correct,
      answered: line.answered,
      left: line.forfeited,
    });
  });
  return ranking;
}
