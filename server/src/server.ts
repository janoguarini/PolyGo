import { randomInt, randomUUID } from 'node:crypto';
import { createServer, type Server as HttpServer } from 'node:http';

import { Server, type Socket } from 'socket.io';

import {
  MATCHMAKING,
  PARTY,
  PARTY_DIFFICULTY_RATING,
  isPartyDifficulty,
  ARCADE_PROTOCOL_VERSION,
  SUPPORTED_PROTOCOL_VERSIONS,
  parseCurriculumApi,
  WORD_RUSH_PROTOCOL_VERSION,
  WORD_RUSH,
  type Ack,
  type BattleFinish,
  type BattleMode,
  type ChallengeLobby,
  type ClientToServerEvents,
  type ErrorCode,
  type PartyClosedReason,
  type PartyDifficulty,
  type PartyLobby,
  type PartySettings,
  type PlayerResult,
  type PublicPlayer,
  type ServerToClientEvents,
} from '../../shared/protocol';
import { pickBotCountry, pickBotIdentity } from '../../shared/botIdentities';
import { LANGUAGES } from '../../shared/languages';
import { botTargetScore } from '../../shared/botPacing';
import { BOT_CALIBRATION, BOT_CONFIG, BOT_ID_PREFIX, pickBot } from '../../shared/bots';
import {
  RUSH_MIN_LEVEL_ITEMS,
  closeDistractors,
  generateQuestions,
  levelMixFor,
  pictureEmojis,
  rushPool,
  withPictures,
  withWriting,
  writingEnabled,
  type RushWord,
} from '../../shared/wordRush';
import {
  ARCADE,
  RecentContentMemory,
  createChallengeStream,
  sentencePool,
  type ArcadeSentence,
} from '../../shared/arcade';
import { ArcadeBattle, type ArcadeRules } from './arcadeBattle';
import {
  Battle,
  type BattleHooks,
  type BattleOptions,
  type BattleRules,
  type Send,
} from './battle';
import { systemClock, type Clock } from './clock';
import { Matchmaker, type QueueEntry } from './matchmaking';
import { PartyBattle } from './partyBattle';
import { settleBattle } from './settlement';
import { canonicalCourse, seatCourse, withSentenceSupport, withWordSupport } from './sharedPool';
import {
  ChallengeError,
  consoleLogger,
  type BattleStore,
  type CourseInfo,
  type RankedBank,
  type Logger,
  type PlayerInfo,
  type VerifyToken,
} from './types';

/** Cuánto se guarda el resultado de quien terminó desconectado (ver recentFinish). */
export const RECENT_FINISH_MS = 3 * 60_000;
const RECENT_FINISH_MAX = 20_000;
/** Tope de lastBotIdentity: sólo evita repetir el bot de la partida anterior; perder una entrada vieja no importa. */
const LAST_BOT_IDENTITY_MAX = 50_000;

export interface BattleServerOptions {
  store: BattleStore;
  verifyToken: VerifyToken;
  clock?: Clock;
  logger?: Logger;
  rules?: BattleRules;
  /** Reglas de Word Rush (motor Arcade, protocolo 3); en tests se acortan. */
  arcadeRules?: ArcadeRules;
  matchmaking?: typeof MATCHMAKING;
  /** Cada cuánto se reintenta emparejar (ventanas que se amplían) y se informa la espera. */
  tickMs?: number;
  /** Fuente [0, 1) para los desafíos y los bots; por defecto criptográfica. */
  random?: () => number;
  wordCacheMs?: number;
  /** Eventos por segundo que acepta cada socket; el resto se descarta sin responder. */
  maxEventsPerSecond?: number;
  /** Espera sin rival humano antes de jugar contra un bot; null desactiva los bots. */
  botAfterMs?: number | null;
  /** Después del cupo de calibración, el bot de Ranked mueve el ELO (BOT_CALIBRATION). */
  botRatedAfterCalibration?: boolean;
  /**
   * Versiones de protocolo que acepta este servidor (subconjunto de SUPPORTED_PROTOCOL_VERSIONS). La
   * 2 (Word Rush clásico) sólo queda durante la transición a la build con el protocolo 3; quitarla es
   * el corte (index.ts lo lee de BATTLE_PROTOCOL_VERSIONS).
   */
  protocolVersions?: readonly number[];
  /** Memoria de contenido reciente (inyectable en tests). */
  recentContent?: RecentContentMemory;
}

/** Datos del socket tras el handshake: quién es y qué versión del protocolo habla. */
interface SocketData {
  userId: string;
  protocolVersion: number;
  /** Fase C.8: nivel curricular declarado en el handshake (0 si el cliente no lo declara). */
  curriculumApi: number;
  /** Microjuego «Imagen» (HandshakeAuth.pictures; false si no lo declara). */
  pictures: boolean;
}

type IoSocket = Socket<ClientToServerEvents, ServerToClientEvents, object, SocketData>;

const cryptoRandom = () => randomInt(0, 2 ** 32) / 2 ** 32;

export interface BattleServer {
  http: HttpServer;
  io: Server<ClientToServerEvents, ServerToClientEvents, object, SocketData>;
  close(): Promise<void>;
  /**
   * Apagado ordenado (SIGTERM de un deploy): deja de aceptar partidas nuevas, /health responde 503 y
   * espera a que terminen las que están en curso (o a que venza `maxMs`). Después hay que llamar close().
   * Antes, cada deploy cortaba todas las partidas en vivo (quedaban canceladas sin ELO).
   */
  drain(maxMs?: number): Promise<{ remaining: number }>;
  /** Para tests y /health. `matching`: jugadores cuya partida se está creando. */
  stats(): {
    connected: number;
    queued: number;
    battles: number;
    matching: number;
    /** Anfitriones de desafíos a amigos esperando. */
    challenges: number;
    /** Salas (party) abiertas. */
    parties: number;
  };
}

/** Anfitrión de un desafío esperando a su amigo (en memoria: si se desconecta, vuelve a registrarse). */
interface WaitingHost {
  code: string;
  info: PlayerInfo;
  protocol: number;
  timer: unknown;
  /** Dificultad elegida por el anfitrión (como en las salas); 'auto' = como siempre. */
  difficulty: PartyDifficulty;
  /**
   * Sala 1 vs 1 (builds nuevas, challenge:host con lobby): el amigo entra y se espera a que el
   * anfitrión la arranque; al terminar cada partida vuelven a la sala con el mismo código. false:
   * como siempre (la partida arranca apenas entra el amigo).
   */
  lobby: boolean;
  /** Idioma de la sala (el de la base: set_friend_challenge_language lo cambia). */
  languageCode: string;
  /** El amigo en la sala (sólo con lobby). */
  guest: { info: PlayerInfo; protocol: number } | null;
  /** Hay una partida de la sala en curso o armándose. */
  playing: boolean;
  /** Anfitrión desconectado con el amigo en la sala: se lo espera PARTY.hostGraceMs. */
  graceTimer: unknown;
}

/**
 * Sala (party) abierta en este servidor. Los miembros están en orden de llegada (el anfitrión primero).
 * Vive en memoria: si el servidor se reinicia, el anfitrión la vuelve a abrir con el mismo código
 * (party_rooms) y los demás vuelven a entrar.
 */
interface PartyRoom {
  code: string;
  hostId: string;
  /** Idioma y dificultad: los elige el anfitrión (al crearla y después, en la sala). */
  languageCode: string;
  difficulty: PartyDifficulty;
  members: Map<string, PlayerInfo>;
  battle: PartyBattle | null;
  /** La partida se está armando (lecturas de la base). */
  starting: boolean;
  expiryTimer: unknown;
  /** El anfitrión se desconectó en la sala: se cierra si no vuelve a tiempo. */
  hostGraceTimer: unknown;
}

/** Idiomas que se pueden jugar en una sala: los que tienen Ranked (como los amistosos). */
const partyLanguageOk = (code: unknown): code is string =>
  typeof code === 'string' &&
  LANGUAGES.some((l) => l.code === code && l.status === 'available' && l.ranked);

/** Código de desafío: 6 letras o números (new_challenge_code). */
const CHALLENGE_CODE = /^[A-Z0-9]{6}$/;
const normalizeCode = (raw: unknown) => (typeof raw === 'string' ? raw.trim().toUpperCase() : '');

/** Un jugador cuya partida se está armando (lecturas de la base todavía en curso). */
interface PendingPlayer {
  mode: BattleMode;
  info: PlayerInfo;
  /** Entrada de cola original (ranked): para volver a la cola sin perder la espera. */
  entry: QueueEntry | null;
  protocol: number;
  /** Salió (queue:leave o reconexión con otra versión): su partida no se crea. */
  left: boolean;
}

export function createBattleServer(options: BattleServerOptions): BattleServer {
  const {
    store,
    verifyToken,
    clock = systemClock,
    logger = consoleLogger,
    rules = WORD_RUSH,
    arcadeRules = ARCADE,
    matchmaking = MATCHMAKING,
    tickMs = 1_000,
    random = cryptoRandom,
    wordCacheMs = 10 * 60_000,
    // Una persona responde a lo sumo unas pocas preguntas por segundo; 20 deja margen holgado.
    maxEventsPerSecond = 20,
    botAfterMs = BOT_CONFIG.afterMs,
    botRatedAfterCalibration = BOT_CALIBRATION.ratedAfterCalibration,
    protocolVersions = SUPPORTED_PROTOCOL_VERSIONS,
    recentContent = new RecentContentMemory(),
  } = options;

  const accepted = protocolVersions.filter((v) => SUPPORTED_PROTOCOL_VERSIONS.includes(v));
  if (accepted.length === 0) throw new Error('battle-server: ninguna versión de protocolo válida');

  const sockets = new Map<string, IoSocket>();
  const battles = new Map<string, Battle>();
  const battleByUser = new Map<string, Battle>();
  const queued = new Map<string, PlayerInfo>();
  /** Versión de protocolo de quien está en la cola (la del socket con que entró). */
  const queuedProtocol = new Map<string, number>();
  /** Última identidad de bot que vio cada jugador (para no repetirla en la partida siguiente). */
  const lastBotIdentity = new Map<string, string>();
  /** Temporizador del bot de cada jugador en la cola (vence a joinedAt + botAfterMs). */
  const botTimers = new Map<string, unknown>();
  /** Jugadores cuya partida se está creando: ni están en la cola ni tienen partida todavía. */
  const pending = new Map<string, PendingPlayer>();
  const matchmaker = new Matchmaker(matchmaking);
  const wordCache = new Map<string, { words: RushWord[]; loadedAt: number }>();
  const sentenceCache = new Map<string, { sentences: ArcadeSentence[]; loadedAt: number }>();
  /** Desafíos a amigos: código → anfitrión esperando, y anfitrión → su código. */
  const hostsByCode = new Map<string, WaitingHost>();
  const codeByHost = new Map<string, string>();
  /** Salas (party): código → sala, y cada miembro → su sala. */
  const parties = new Map<string, PartyRoom>();
  const partyByUser = new Map<string, PartyRoom>();

  /** Sala 1 vs 1: cada amigo → la sala en la que está. */
  const guestRooms = new Map<string, WaitingHost>();

  /**
   * El anfitrión deja de esperar (salió, se desconectó, venció o empezó la partida). En una sala 1 vs 1,
   * al amigo se le avisa que se cerró (`notify` = false al pasar a otra instancia: los dos se mudan).
   */
  const stopHosting = (userId: string, reason: PartyClosedReason = 'host_left', notify = true) => {
    const code = codeByHost.get(userId);
    if (code === undefined) return;
    codeByHost.delete(userId);
    const waiting = hostsByCode.get(code);
    if (waiting && waiting.info.userId === userId) {
      clock.clearTimeout(waiting.timer);
      if (waiting.graceTimer !== null) clock.clearTimeout(waiting.graceTimer);
      hostsByCode.delete(code);
      const guest = waiting.guest?.info.userId;
      if (guest && guestRooms.get(guest) === waiting) {
        guestRooms.delete(guest);
        if (notify) send(guest, 'challenge:closed', { code, reason });
      }
    }
  };

  const publicOf = (p: PlayerInfo, slot: number): PublicPlayer => ({
    slot,
    username: p.username,
    avatarId: p.avatarId,
    avatarPath: p.avatarPath ?? null,
    frameId: p.frameId ?? null,
    rating: p.rating,
    gamesPlayed: p.gamesPlayed,
    country: p.country ?? null,
    level: p.level ?? null,
  });

  const challengeLobbyFor = (w: WaitingHost, userId: string): ChallengeLobby => ({
    code: w.code,
    languageCode: w.languageCode,
    difficulty: w.difficulty,
    isHost: userId === w.info.userId,
    host: publicOf(w.info, 1),
    guest: w.guest ? publicOf(w.guest.info, 2) : null,
    playing: w.playing,
  });

  const broadcastChallengeLobby = (w: WaitingHost) => {
    if (hostsByCode.get(w.code) !== w) return;
    send(w.info.userId, 'challenge:lobby', challengeLobbyFor(w, w.info.userId));
    if (w.guest)
      send(w.guest.info.userId, 'challenge:lobby', challengeLobbyFor(w, w.guest.info.userId));
  };

  /** El amigo sale de la sala 1 vs 1 (el anfitrión sigue esperando a otro). */
  const leaveChallengeRoom = (userId: string) => {
    const w = guestRooms.get(userId);
    if (!w) return;
    guestRooms.delete(userId);
    if (w.guest?.info.userId === userId) w.guest = null;
    broadcastChallengeLobby(w);
  };

  /** Anfitrión desconectado con el amigo en la sala: se lo espera antes de cerrarla. */
  const startHostGrace = (w: WaitingHost) => {
    if (w.graceTimer !== null) return;
    w.graceTimer = clock.setTimeout(() => {
      w.graceTimer = null;
      if (hostsByCode.get(w.code) === w && !sockets.has(w.info.userId)) stopHosting(w.info.userId);
    }, PARTY.hostGraceMs);
  };

  /** Terminó (o se canceló) la partida de una sala 1 vs 1: vuelven a la sala. */
  const challengeBattleOver = (battle: Battle) => {
    if (battle.mode !== 'friendly' || !battle.challengeCode) return;
    const w = hostsByCode.get(battle.challengeCode);
    if (!w || !w.lobby || !w.playing) return;
    w.playing = false;
    // Quien terminó desconectado: el amigo sale (al volver, la app entra de nuevo); al anfitrión se
    // lo espera como en la sala.
    const guest = w.guest?.info.userId;
    if (guest && !sockets.has(guest)) leaveChallengeRoom(guest);
    if (!sockets.has(w.info.userId)) startHostGrace(w);
    broadcastChallengeLobby(w);
  };

  const stats = () => ({
    connected: sockets.size,
    queued: matchmaker.size,
    battles: battles.size,
    matching: pending.size,
    challenges: hostsByCode.size,
    parties: parties.size,
  });
  const contentKey = (userId: string, languageCode: string) => `${userId}:${languageCode}`;

  /** Drenando para un deploy: no entran partidas nuevas (ver drain). */
  let draining = false;

  const http = createServer((req, res) => {
    if (req.url === '/health') {
      res.writeHead(draining ? 503 : 200, { 'content-type': 'application/json' });
      res.end(
        JSON.stringify({
          ok: !draining,
          draining,
          // La más nueva que acepta (como antes) y todas las que acepta.
          protocolVersion: Math.max(...accepted),
          protocolVersions: accepted,
          ...stats(),
        }),
      );
      return;
    }
    res.writeHead(404).end();
  });

  // Sin cookies: la autenticación es el token del handshake, así que CORS abierto no expone nada.
  const io: BattleServer['io'] = new Server(http, {
    serveClient: false,
    cors: { origin: '*' },
    pingInterval: 10_000,
    pingTimeout: 8_000,
  });

  const send: Send = (userId, event, ...args) => {
    sockets.get(userId)?.emit(event, ...args);
  };

  /**
   * Último resultado de cada jugador, por RECENT_FINISH_MS: si terminó desconectado (cambio de red), el
   * battle:finish fue a un socket muerto y al reconectar no hay partida. Con tope de entradas (las más
   * viejas salen primero: Map conserva el orden de inserción) para que la memoria no crezca sin límite.
   */
  const recentFinish = new Map<string, { result: BattleFinish; at: number }>();
  const rememberFinish = (userId: string, result: BattleFinish) => {
    recentFinish.delete(userId);
    recentFinish.set(userId, { result, at: clock.now() });
    while (recentFinish.size > RECENT_FINISH_MAX) {
      const oldest = recentFinish.keys().next().value;
      if (oldest === undefined) break;
      recentFinish.delete(oldest);
    }
  };
  const takeRecentFinish = (userId: string): BattleFinish | undefined => {
    const entry = recentFinish.get(userId);
    if (!entry) return undefined;
    recentFinish.delete(userId);
    return clock.now() - entry.at <= RECENT_FINISH_MS ? entry.result : undefined;
  };

  const release = (battle: Battle) => {
    battles.delete(battle.id);
    for (const userId of battle.userIds) {
      if (battleByUser.get(userId) === battle) battleByUser.delete(userId);
    }
  };

  /** Lo que vio cada persona en una partida de Word Rush, para no repetírselo enseguida. */
  const rememberContent = (battle: Battle) => {
    if (!(battle instanceof ArcadeBattle)) return;
    for (const player of battle.players) {
      if (player.isBot) continue;
      recentContent.record(
        contentKey(player.userId, battle.languageCode),
        battle.seenBy(player.userId),
      );
    }
  };

  // ---------- salas (party) ----------

  const lobbyFor = (room: PartyRoom, userId: string): PartyLobby => {
    const host = room.members.get(room.hostId);
    return {
      code: room.code,
      languageCode: room.languageCode,
      difficulty: room.difficulty,
      isHost: userId === room.hostId,
      hostName: host?.username ?? '',
      maxPlayers: PARTY.maxPlayers,
      playing: room.battle !== null || room.starting,
      members: [...room.members.values()].map((p) => ({
        username: p.username,
        avatarId: p.avatarId,
        avatarPath: p.avatarPath ?? null,
        frameId: p.frameId ?? null,
        country: p.country ?? null,
        isHost: p.userId === room.hostId,
        isYou: p.userId === userId,
      })),
    };
  };

  const broadcastLobby = (room: PartyRoom) => {
    for (const userId of room.members.keys()) send(userId, 'party:lobby', lobbyFor(room, userId));
  };

  /** Cierra la sala para todos (una partida en curso sigue hasta el final). */
  const closeParty = (room: PartyRoom, reason: PartyClosedReason) => {
    if (parties.get(room.code) !== room) return;
    clock.clearTimeout(room.expiryTimer);
    if (room.hostGraceTimer !== null) clock.clearTimeout(room.hostGraceTimer);
    parties.delete(room.code);
    for (const userId of room.members.keys()) {
      if (partyByUser.get(userId) === room) partyByUser.delete(userId);
      if (reason !== 'host_left' || userId !== room.hostId) {
        send(userId, 'party:closed', { code: room.code, reason });
      }
    }
    logger.info('party_closed', { code: room.code, reason });
  };

  /** Sale de su sala (si es el anfitrión, la sala se cierra para todos). */
  const leaveParty = (userId: string) => {
    const room = partyByUser.get(userId);
    if (!room) return;
    if (userId === room.hostId) {
      closeParty(room, 'host_left');
      return;
    }
    room.members.delete(userId);
    partyByUser.delete(userId);
    broadcastLobby(room);
  };

  /** Terminó (o se canceló) la partida de la sala: todos vuelven a la sala para jugar otra. */
  const partyBattleOver = (battle: PartyBattle) => {
    const room = parties.get(battle.partyCode);
    if (!room || room.battle !== battle) return;
    room.battle = null;
    // Quien terminó desconectado sale de la lista (al volver, la app entra de nuevo); si es el
    // anfitrión, se lo espera como en la sala.
    for (const userId of [...room.members.keys()]) {
      if (sockets.has(userId)) continue;
      if (userId !== room.hostId) {
        room.members.delete(userId);
        if (partyByUser.get(userId) === room) partyByUser.delete(userId);
      } else if (room.hostGraceTimer === null) {
        room.hostGraceTimer = clock.setTimeout(() => {
          room.hostGraceTimer = null;
          if (!sockets.has(room.hostId)) closeParty(room, 'host_left');
        }, PARTY.hostGraceMs);
      }
    }
    broadcastLobby(room);
  };

  /** Ranking final de la sala: a cada uno, su puesto (no se guarda nada en la base). */
  const finalizeParty = (battle: PartyBattle, status: 'completed' | 'forfeited') => {
    try {
      const ranking = battle.ranking();
      const players: PlayerResult[] = battle.finalLines().map((l) => ({
        slot: l.slot,
        username: l.info.username,
        score: l.score,
        correct: l.correct,
        answered: l.answered,
        outcome: null,
        forfeited: l.forfeited,
        ratingBefore: null,
        ratingAfter: null,
        ...(l.arcade ? { arcade: l.arcade } : {}),
      }));
      logger.info('party_finished', {
        battleId: battle.id,
        code: battle.partyCode,
        players: players.length,
      });
      for (const line of ranking) {
        const userId = battle.finalLines().find((l) => l.slot === line.slot)!.info.userId;
        const result: BattleFinish = {
          battleId: battle.id,
          mode: 'party',
          status,
          yourSlot: line.slot,
          players,
          achievementsUnlocked: [],
          rating: 'unrated',
          calibration: null,
          party: { code: battle.partyCode, rank: line.rank, total: ranking.length, ranking },
        };
        rememberFinish(userId, result);
        send(userId, 'battle:finish', result);
      }
    } finally {
      release(battle);
      partyBattleOver(battle);
    }
  };

  const hooks: BattleHooks = {
    send,
    onStart: (battle) => {
      // Amistoso: se guarda sin ELO y se ata al desafío (historial, misiones de amigos).
      if (battle.mode === 'friendly') {
        const [host, guest] = battle.userIds;
        return store.startFriendlyBattle(
          battle.id,
          battle.challengeCode!,
          host!,
          guest!,
          battle.protocolVersion,
        );
      }
      // Práctica (sola o contra un bot): no se guarda.
      if (battle.mode !== 'ranked') return Promise.resolve();
      const human = battle.players.find((p) => !p.isBot)!;
      const bot = battle.players.find((p) => p.isBot);
      if (bot) {
        // La base decide si todavía es de calibración (cupo por usuario e idioma).
        return store.startBotBattle(
          battle.id,
          battle.languageCode,
          human.userId,
          { name: bot.username, avatarId: bot.avatarId, rating: bot.rating },
          // Se pide con ELO si es de calibración o clasificatoria; la base tiene la última palabra (si
          // devuelve rated = false, la partida queda sin ELO: applyBotStart).
          battle.rating !== 'unrated',
          battle.protocolVersion,
        );
      }
      const [a, b] = battle.userIds;
      return store.startBattle(battle.id, battle.languageCode, a!, b!, battle.protocolVersion);
    },
    onFinish: (battle, status) => {
      rememberContent(battle);
      if (battle instanceof PartyBattle) return finalizeParty(battle, status);
      void finalize(battle, status);
    },
    onCancel: (battle, reason) => {
      release(battle);
      if (battle instanceof PartyBattle) partyBattleOver(battle);
      challengeBattleOver(battle);
      logger.info('battle_cancelled', { battleId: battle.id, reason });
      // Si el inicio llegó a guardarse (o se está guardando), la fila se cierra como cancelada.
      if ((battle.mode === 'ranked' || battle.mode === 'friendly') && battle.persistence) {
        battle.persistence
          .then(() => store.cancelBattle(battle.id))
          .catch((err: unknown) =>
            logger.error('cancel_failed', { battleId: battle.id, err: String(err) }),
          );
      }
    },
  };

  async function finalize(battle: Battle, status: 'completed' | 'forfeited') {
    try {
      void recordHits(battle);
      // Los errores se guardan a la par de la liquidación: cuando llega battle:finish, el análisis ya
      // se puede abrir.
      const [settled, mistakeCounts] = await Promise.all([
        settleBattle(store, battle, status),
        recordMistakes(battle),
      ]);
      logger.info('battle_settled', {
        battleId: battle.id,
        status,
        mode: battle.mode,
        rating: settled.rating,
        duplicate: settled.duplicate,
      });
      for (const player of battle.players) {
        if (player.isBot) continue;
        const slot = battle.finalLines().find((l) => l.info.userId === player.userId)!.slot;
        const result: BattleFinish = {
          battleId: battle.id,
          mode: battle.mode,
          status,
          yourSlot: slot,
          players: settled.players,
          achievementsUnlocked: settled.achievements[player.userId] ?? [],
          rating: settled.rating,
          calibration: settled.calibration,
          ...(battle.mode === 'friendly' ? { friendly: true } : {}),
          ...(mistakeCounts.get(player.userId)
            ? { mistakeCount: mistakeCounts.get(player.userId) }
            : {}),
        };
        // Por si está desconectado justo ahora: al volver, battle:sync se lo entrega.
        rememberFinish(player.userId, result);
        send(player.userId, 'battle:finish', result);
      }
    } catch (err) {
      logger.error('settlement_failed', { battleId: battle.id, err: String(err) });
      await store.cancelBattle(battle.id).catch(() => {});
      for (const userId of battle.userIds) {
        send(userId, 'battle:cancel', { battleId: battle.id, reason: 'settlement_failed' });
      }
    } finally {
      release(battle);
      challengeBattleOver(battle);
    }
  }

  /**
   * Guarda los errores de cada persona (record_battle_mistakes) y devuelve cuántos quedaron por usuario.
   * Nunca falla: sin guardar, la partida se informa igual y sin análisis.
   */
  async function recordMistakes(battle: Battle): Promise<Map<string, number>> {
    const counts = new Map<string, number>();
    if (!(battle instanceof ArcadeBattle)) return counts;
    await Promise.all(
      battle.players.map(async (player) => {
        if (player.isBot) return;
        const mistakes = battle.mistakesOf(player.userId);
        if (mistakes.length === 0) return;
        const opponent = battle.players.find((p) => p.userId !== player.userId);
        try {
          const saved = await store.recordMistakes({
            userId: player.userId,
            battleId: battle.id,
            languageCode: battle.languageCode,
            opponentName: opponent?.username ?? null,
            mistakes,
          });
          if (saved > 0) counts.set(player.userId, saved);
        } catch (err) {
          logger.warn('mistakes_not_saved', { battleId: battle.id, err: String(err) });
        }
      }),
    );
    return counts;
  }

  /** «Te salió en Ranked»: aparte y sin esperarlo. La partida termina igual aunque tarde o falle. */
  async function recordHits(battle: Battle): Promise<void> {
    if (!(battle instanceof ArcadeBattle)) return;
    for (const player of battle.players) {
      if (player.isBot) continue;
      try {
        const hits = battle.hitsOf(player.userId);
        if (hits.length === 0) continue;
        await store.recordHits({
          userId: player.userId,
          battleId: battle.id,
          languageCode: battle.languageCode,
          opponentName: battle.players.find((p) => p.userId !== player.userId)?.username ?? null,
          hits,
        });
      } catch (err) {
        logger.warn('hits_not_saved', { battleId: battle.id, err: String(err) });
      }
    }
  }

  /** Sin curso (catálogo sin leer): como antes de los cursos por idioma, todo el idioma. */
  const cacheKey = (languageCode: string, course: CourseInfo | null) =>
    course ? `${languageCode}:${course.code}` : languageCode;

  async function wordsFor(
    languageCode: string,
    course: CourseInfo | null = null,
  ): Promise<RushWord[]> {
    const key = cacheKey(languageCode, course);
    const cached = wordCache.get(key);
    if (cached && clock.now() - cached.loadedAt < wordCacheMs) return cached.words;
    const words = course
      ? await store.loadWords(languageCode, course.code)
      : await store.loadWords(languageCode);
    wordCache.set(key, { words, loadedAt: clock.now() });
    return words;
  }

  async function sentencesFor(
    languageCode: string,
    course: CourseInfo | null = null,
  ): Promise<ArcadeSentence[]> {
    const key = cacheKey(languageCode, course);
    const cached = sentenceCache.get(key);
    if (cached && clock.now() - cached.loadedAt < wordCacheMs) return cached.sentences;
    const sentences = course
      ? await store.loadSentences(languageCode, course)
      : await store.loadSentences(languageCode);
    sentenceCache.set(key, { sentences, loadedAt: clock.now() });
    return sentences;
  }

  const bankCache = new Map<string, { bank: RankedBank; loadedAt: number }>();

  /**
   * Fase 3 de la escalera: banco de Ranked avanzado (C1, dichos), cacheado como el contenido. Si no se
   * puede leer (tablas sin crear, red), null: la partida sigue con el contenido de los cursos.
   */
  async function rankedBankFor(languageCode: string): Promise<RankedBank | null> {
    const cached = bankCache.get(languageCode);
    if (cached && clock.now() - cached.loadedAt < wordCacheMs) return cached.bank;
    try {
      const bank = await store.loadRankedBank(languageCode);
      bankCache.set(languageCode, { bank, loadedAt: clock.now() });
      return bank;
    } catch (err) {
      logger.warn('ranked_bank_unavailable', {
        languageCode,
        err: String((err as { message?: unknown } | null)?.message ?? err),
      });
      return null;
    }
  }

  /**
   * Ranked compartido: catálogo de cursos (cacheado como el contenido). Si no se puede leer, null: la
   * partida se arma como antes de los cursos por idioma (todo el idioma, textos canónicos).
   */
  let courseCache: { courses: CourseInfo[]; loadedAt: number } | null = null;
  async function courseCatalog(): Promise<CourseInfo[] | null> {
    if (courseCache && clock.now() - courseCache.loadedAt < wordCacheMs) return courseCache.courses;
    try {
      const courses = await store.courses();
      courseCache = { courses, loadedAt: clock.now() };
      return courses;
    } catch (err) {
      logger.warn('courses_unavailable', { err: String((err as Error)?.message ?? err) });
      return null;
    }
  }

  /** Lo que falta en un curso de apoyo (el asiento ve el texto canónico): se registra, no se bloquea. */
  function logMissingSupport(
    languageCode: string,
    course: string,
    kind: 'words' | 'sentences',
    missing: readonly string[],
  ) {
    if (missing.length === 0) return;
    logger.warn('shared_pool_support_missing', {
      languageCode,
      course,
      kind,
      count: missing.length,
      sample: missing.slice(0, 10),
    });
  }

  /**
   * Arma y anuncia una partida. Las lecturas de la base son asíncronas: si mientras tanto alguien se fue
   * (`aborted()`), la partida no se crea y devuelve null (nadie recibe match:found).
   */
  async function createBattle(
    mode: BattleMode,
    players: PlayerInfo[],
    options: BattleOptions = {},
    protocolVersion: number = WORD_RUSH_PROTOCOL_VERSION,
    aborted: () => boolean = () => false,
  ): Promise<Battle | null> {
    const languageCode = players[0]!.languageCode;
    // Contenido según el rango del jugador con menos rating (lo humano; el bot tiene el rating del
    // jugador ± 40). Mismas reglas que shared/wordRush.ts y shared/arcade.ts.
    const humans = players.filter((p) => !p.isBot);
    const rating = options.contentRating ?? Math.min(...humans.map((p) => p.rating));
    // Ranked (fase 2 de la escalera): el contenido lo decide el RANGO, no lo desbloqueado en Aprender.
    // Un Oro ve A2/B1 aunque no haya llegado a esas unidades: así el rango mide cuánto sabés. El resto
    // de los modos (amistosos) sigue con las fases C.7/C.8: sólo las unidades que pueden usar TODOS los
    // humanos (public.rush_common_unit_ids; el bot no cuenta); si la base no da el conjunto, esto lanza
    // y la partida no se crea: nunca «todas las palabras».
    // Amistoso en un idioma que alguno no estudia: no hay unidades suyas que cruzar, va por rango
    // (con el rating inicial para quien no tiene en ese idioma: Bronce, lo más básico).
    // Sala (party): también por rango (con hasta 50 personas, las unidades en común serían casi nada).
    // Con dificultad fija (sala o duelo con código) también: las unidades en común la recortarían.
    const byRank =
      mode === 'ranked' ||
      mode === 'party' ||
      options.contentRating !== undefined ||
      humans.some((p) => p.outsideLanguage);
    const units = byRank
      ? null
      : await store.rushUnits(
          languageCode,
          humans.map((p) => ({ userId: p.userId, curriculumApi: p.curriculumApi ?? 0 })),
        );
    const inUnits = (unitId: string | null | undefined) =>
      unitId != null && (units === null || units.has(unitId));
    // Ranked compartido (docs/RANKED_SHARED_POOL.md): el contenido sale siempre del curso canónico del
    // idioma (rush_common_unit_ids devuelve sus unidades), igual para todos los asientos. Los asientos de
    // otro curso del mismo idioma reciben además sus textos de apoyo (support). Una partida de un solo
    // curso canónico no lleva support: todo queda como siempre.
    const catalog = await courseCatalog();
    const canonical = canonicalCourse(catalog, languageCode);
    const seats = players.map((p) => ({ player: p, course: seatCourse(catalog, languageCode, p) }));
    const foreign = [
      ...new Map(
        seats.flatMap((s) => (s.course ? [[s.course.code, s.course] as const] : [])),
      ).values(),
    ];
    // Lo que cada asiento ve sale de su `courseCode` (ArcadeBattle): null = textos canónicos.
    players = seats.map(({ player: p, course }) =>
      p.isBot || (p.courseCode ?? null) === (course?.code ?? null)
        ? p
        : { ...p, courseCode: course?.code ?? null },
    );
    let words = (await wordsFor(languageCode, canonical)).filter((w) => inUnits(w.unitId));
    let battle: Battle;
    if (protocolVersion === ARCADE_PROTOCOL_VERSION) {
      let canonicalSentences = (await sentencesFor(languageCode, canonical)).filter((s) =>
        inUnits(s.unitId),
      );
      for (const course of foreign) {
        const w = withWordSupport(words, course.code, await wordsFor(languageCode, course));
        words = w.words;
        logMissingSupport(languageCode, course.code, 'words', w.missing);
        const s = withSentenceSupport(
          canonicalSentences,
          course.code,
          await sentencesFor(languageCode, course),
        );
        canonicalSentences = s.sentences;
        // Sólo las que pueden salir (nivel, fichas, conectores): el resto no importa.
        logMissingSupport(
          languageCode,
          course.code,
          'sentences',
          sentencePool(
            canonicalSentences.filter((x) => s.missing.includes(x.id)),
            languageCode,
            rating,
          ).map((x) => x.id),
        );
      }
      // Fase 3: en Ranked se suma el banco avanzado (C1 y dichos), con la consigna en el idioma de
      // apoyo del curso canónico y la de cada asiento de otro curso en `support`. La mezcla del rango
      // decide cuánto sale (rushPool / sentencePool): en Bronce u Oro no aparece.
      if (byRank) {
        const bank = await rankedBankFor(languageCode);
        if (bank) {
          const source = canonical?.sourceLanguage ?? (languageCode === 'es' ? 'en' : 'es');
          const supportOf = (tr: Readonly<Record<string, string>>) => {
            const entries = foreign.flatMap((c) =>
              tr[c.sourceLanguage] ? [[c.code, tr[c.sourceLanguage]!] as const] : [],
            );
            return entries.length ? { support: Object.fromEntries(entries) } : {};
          };
          const key = (text: string) => text.trim().toLowerCase();
          const known = new Set(words.map((w) => key(w.text)));
          // Objetos con imagen (microjuego «Imagen»): si la palabra ya está en el curso («apple»), esa
          // misma palabra lleva la imagen; si no, entra la del banco. La imagen pregunta por el texto en
          // el idioma que se aprende, que es el mismo en los dos casos.
          const pictureOf = new Map(
            bank.words.filter((w) => w.emoji).map((w) => [key(w.text), w.emoji!] as const),
          );
          words = [
            ...words.map((w) => {
              const picture = pictureOf.get(key(w.text));
              return picture ? { ...w, picture } : w;
            }),
            ...bank.words
              .filter((w) => w.translations[source] && !known.has(key(w.text)))
              .map((w): RushWord => ({
                id: w.id,
                text: w.text,
                translationEs: w.translations[source]!,
                level: w.level,
                unitId: null,
                ...(w.emoji ? { picture: w.emoji } : {}),
                ...supportOf(w.translations),
              })),
          ];
          canonicalSentences = [
            ...canonicalSentences,
            ...bank.sentences
              .filter((x) => x.translations[source])
              .map((x): ArcadeSentence => ({
                id: x.id,
                tokens: x.tokens,
                answer: x.answer,
                acceptedAnswers: x.acceptedAnswers,
                translation: x.translations[source]!,
                unitId: null,
                level: x.level,
                ...supportOf(x.translations),
              })),
          ];
        }
      }
      // Word Rush: la misma secuencia para todos, como flujo continuo. Las frases pasan por el mismo
      // filtro de unidades; sin frases suficientes, Sentence Rush queda fuera (nunca se inventan).
      const sentences = sentencePool(canonicalSentences, languageCode, rating);
      const pool = rushPool(words, rating);
      if (aborted()) return null;
      const stream = createChallengeStream(pool, sentences, random, arcadeRules, {
        recent: recentContent.recentFor(humans.map((p) => contentKey(p.userId, languageCode))),
        // Mezcla de niveles del rango (con los que este idioma tiene) y distractores parecidos desde Oro.
        levelMix: levelMixFor(pool, (w) => w.level, RUSH_MIN_LEVEL_ITEMS.words, rating),
        closeDistractors: closeDistractors(rating),
        // «Imagen» sólo si todos los humanos pueden verla (el bot no cuenta).
        pictures: humans.length > 0 && humans.every((p) => p.pictures === true),
        // Audio: ninguna opción suena igual que la palabra.
        language: languageCode,
      });
      battle =
        mode === 'party'
          ? new PartyBattle(
              randomUUID(),
              languageCode,
              players,
              stream,
              clock,
              hooks,
              options.partyCode ?? '',
              random,
              options,
              arcadeRules,
            )
          : new ArcadeBattle(
              randomUUID(),
              mode,
              languageCode,
              players,
              stream,
              clock,
              hooks,
              random,
              options,
              arcadeRules,
            );
    } else {
      // Protocolo 2 (Word Rush clásico de 75 s): sólo para las builds anteriores, hasta el corte.
      if (aborted()) return null;
      let questions = generateQuestions(rushPool(words, rating), rules.questionCount, random);
      if (writingEnabled(rating, languageCode)) questions = withWriting(questions);
      questions = withPictures(questions, pictureEmojis(words));
      battle = new Battle(
        randomUUID(),
        mode,
        languageCode,
        players,
        questions,
        clock,
        hooks,
        rules,
        random,
        options,
      );
    }
    battles.set(battle.id, battle);
    for (const p of players) battleByUser.set(p.userId, battle);
    logger.info('battle_created', {
      battleId: battle.id,
      mode,
      rating: battle.rating,
      languageCode,
      protocolVersion: battle.protocolVersion,
      players: players.map((p) => p.userId),
    });
    battle.begin();
    return battle;
  }

  /**
   * Un bot a la altura del jugador (shared/bots.ts) con una identidad del catálogo
   * (shared/botIdentities.ts): sólo cambia el nombre que se muestra; rating y dificultad siguen saliendo
   * de pickBot. El avatarId sigue siendo uno de los zorros de BOT_AVATARS (lo que acepta la base en
   * start_bot_battle_v2); el cliente dibuja el avatar, el marco y el fondo de la identidad por su nombre.
   */
  function makeBot(info: PlayerInfo): PlayerInfo {
    const persona = pickBot(info.rating, random);
    const identity = pickBotIdentity(random, {
      previousId: lastBotIdentity.get(info.userId),
      playerAvatarId: info.avatarId,
    });
    lastBotIdentity.set(info.userId, identity.id);
    if (lastBotIdentity.size > LAST_BOT_IDENTITY_MAX) {
      const oldest = lastBotIdentity.keys().next().value;
      if (oldest !== undefined) lastBotIdentity.delete(oldest);
    }
    return {
      userId: `${BOT_ID_PREFIX}${randomUUID()}`,
      username: identity.name,
      avatarId: persona.avatarId,
      avatarPath: null,
      isBot: true,
      // Varía de partida en partida (la identidad sigue siendo la misma).
      country: pickBotCountry(random),
      languageCode: info.languageCode,
      rating: persona.rating,
      gamesPlayed: BOT_CONFIG.displayedGames,
      // Juega a la altura de lo que el jugador hace en Word Rush, ajustado por su rango
      // (shared/botPacing.ts); sin historial, como siempre (por rating).
      botTargetScore: botTargetScore(info.recentScores, info.rating, random),
    };
  }

  // ---------- cola ----------

  function clearBotTimer(userId: string) {
    const handle = botTimers.get(userId);
    if (handle !== undefined) clock.clearTimeout(handle);
    botTimers.delete(userId);
  }

  function dequeue(userId: string) {
    matchmaker.leave(userId);
    queued.delete(userId);
    queuedProtocol.delete(userId);
    clearBotTimer(userId);
  }

  /** Entra (o vuelve) a la cola. Conserva la espera si ya estaba; el bot vence a joinedAt + botAfterMs. */
  function enqueue(info: PlayerInfo, protocol: number, joinedAt: number) {
    queued.set(info.userId, info);
    queuedProtocol.set(info.userId, protocol);
    matchmaker.join({
      userId: info.userId,
      languageCode: info.languageCode,
      rating: info.rating,
      joinedAt,
      protocolVersion: protocol,
    });
    clearBotTimer(info.userId);
    if (botAfterMs !== null) {
      const entry = matchmaker.get(info.userId)!;
      const wait = Math.max(0, entry.joinedAt + botAfterMs - clock.now());
      botTimers.set(
        info.userId,
        clock.setTimeout(() => {
          botTimers.delete(info.userId);
          runMatching();
        }, wait),
      );
    }
  }

  /**
   * Un pase de emparejamiento. Primero personas (también quien llegó justo al vencer el plazo de otro);
   * después, a quien esperó botAfterMs sin rival compatible, un bot. Es síncrono: un mismo jugador no
   * puede quedar en dos partidas, porque sale de la cola antes de que se arme cualquiera de ellas.
   */
  function runMatching() {
    if (closed) return;
    const now = clock.now();
    for (const pair of matchmaker.takePairs(now)) launch(pair, false);
    if (botAfterMs !== null) {
      for (const entry of matchmaker.takeWaitingLongerThan(botAfterMs, now)) launch([entry], true);
    }
  }

  /** Saca de la cola a los emparejados y arma su partida (contra un bot si `withBot`). */
  function launch(entries: QueueEntry[], withBot: boolean) {
    const members: PendingPlayer[] = [];
    for (const entry of entries) {
      const info = queued.get(entry.userId);
      const protocol = queuedProtocol.get(entry.userId) ?? WORD_RUSH_PROTOCOL_VERSION;
      dequeue(entry.userId);
      if (!info) continue;
      members.push({ mode: 'ranked', info, entry, protocol, left: false });
    }
    if (members.length !== entries.length) {
      // No debería pasar (cola y datos van juntos): quien quedó, vuelve a la cola con su espera.
      for (const m of members) enqueue(m.info, m.protocol, m.entry!.joinedAt);
      return;
    }
    const players = withBot
      ? [members[0]!.info, makeBot(members[0]!.info)]
      : members.map((m) => m.info);
    let options: BattleOptions = {};
    if (withBot) {
      // Con cupo de calibración, partida de calibración. Sin cupo, igual se juega en seguida (nadie
      // queda esperando): clasificatoria (mueve el ELO) si botRatedAfterCalibration, o sin ELO si no.
      // La base tiene la última palabra en start_bot_battle_v2 (sin la migración 20261228120000, sólo
      // da ELO dentro del cupo y la partida queda sin ELO).
      const left = members[0]!.info.botCalibrationLeft ?? 0;
      options =
        left > 0
          ? {
              rating: 'calibration',
              calibration: {
                used: BOT_CALIBRATION.ratedGames - left + 1,
                limit: BOT_CALIBRATION.ratedGames,
              },
            }
          : botRatedAfterCalibration
            ? { rating: 'competitive', calibration: null }
            : { rating: 'unrated', calibration: null };
    }
    void startPending(members, 'ranked', players, options, members[0]!.protocol);
  }

  /**
   * Crea la partida de `members` registrándolos como pendientes mientras se leen los datos. Si alguno se
   * fue o se desconectó en ese lapso, la partida no se crea y los demás vuelven a la cola con su espera.
   */
  async function startPending(
    members: PendingPlayer[],
    mode: BattleMode,
    players: PlayerInfo[],
    options: BattleOptions,
    protocol: number,
  ): Promise<void> {
    for (const m of members) pending.set(m.info.userId, m);
    const gone = (m: PendingPlayer) => m.left || !sockets.has(m.info.userId) || closed;
    let battle: Battle | null = null;
    try {
      battle = await createBattle(mode, players, options, protocol, () => members.some(gone));
    } catch (err) {
      // Error (p. ej. la base no dio las unidades): se avisa y NO se vuelve a la cola, porque volver a
      // emparejar fallaría igual (sería un bucle). El cliente muestra el error y puede reintentar.
      logger.error('battle_create_failed', { mode, err: String(err) });
      for (const m of members) {
        if (!gone(m)) send(m.info.userId, 'server:error', { code: 'server_error' });
      }
      return;
    } finally {
      for (const m of members) {
        if (pending.get(m.info.userId) === m) pending.delete(m.info.userId);
      }
    }
    if (!battle && mode === 'friendly') {
      // Uno de los dos se fue mientras se armaba: al otro se le avisa (no hay cola a la que volver).
      for (const m of members) {
        if (!gone(m)) send(m.info.userId, 'server:error', { code: 'host_gone' });
      }
      return;
    }
    if (battle || mode !== 'ranked') return;
    // No se creó porque alguien se fue: los que siguen buscando vuelven con su espera original.
    let requeued = false;
    for (const m of members) {
      if (gone(m) || battleByUser.has(m.info.userId) || pending.has(m.info.userId)) continue;
      if (!m.entry || matchmaker.get(m.info.userId)) continue;
      enqueue(m.info, m.protocol, m.entry.joinedAt);
      requeued = true;
    }
    if (requeued) runMatching();
  }

  // ---------- tick ----------
  let tickHandle: unknown = null;
  let closed = false;
  const tick = () => {
    if (closed) return;
    // La búsqueda se amplía de rango con la espera (MATCHMAKING): se reintenta periódicamente.
    runMatching();
    const now = clock.now();
    for (const userId of queued.keys()) {
      const entry = matchmaker.get(userId);
      if (!entry) continue;
      send(userId, 'queue:status', {
        searching: true,
        window: matchmaker.windowFor(entry, now),
        waitedMs: now - entry.joinedAt,
        botCalibrationLeft: queued.get(userId)?.botCalibrationLeft ?? 0,
      });
    }
    tickHandle = clock.setTimeout(tick, tickMs);
  };
  tickHandle = clock.setTimeout(tick, tickMs);

  // ---------- conexiones ----------
  io.use((socket, next) => {
    const auth = (socket.handshake.auth ?? {}) as Record<string, unknown>;
    const fail = (code: ErrorCode) => {
      const error = new Error(code) as Error & { data?: unknown };
      error.data = { code };
      next(error);
    };
    const version = auth.protocolVersion;
    if (typeof version !== 'number' || !accepted.includes(version)) {
      return fail('protocol_mismatch');
    }
    if (typeof auth.token !== 'string' || auth.token.length === 0) return fail('unauthorized');
    verifyToken(auth.token)
      .then((userId) => {
        if (!userId) return fail('unauthorized');
        // Una partida en curso sólo la retoma un cliente de su misma versión de protocolo (Word Rush 2,
        // Arcade 3): si no, se rechaza ANTES de reemplazar la conexión que la está jugando.
        const ongoing = battleByUser.get(userId);
        if (ongoing && ongoing.protocolVersion !== version) return fail('protocol_mismatch');
        socket.data.userId = userId;
        socket.data.protocolVersion = version;
        socket.data.curriculumApi = parseCurriculumApi(auth.curriculumApi);
        // Microjuego «Imagen»: sólo si el cliente lo pide explícitamente (builds nuevas, sistema apto).
        socket.data.pictures = auth.pictures === true;
        next();
      })
      .catch((err: unknown) => {
        logger.error('auth_failed', { err: String(err) });
        fail('server_error');
      });
  });

  io.on('connection', (socket: IoSocket) => {
    const userId = socket.data.userId;
    const protocolVersion = socket.data.protocolVersion;
    // La partida pudo crearse entre el handshake y este punto: misma regla que en io.use, sin tocar la
    // conexión que la está jugando.
    const battle = battleByUser.get(userId);
    if (battle && battle.protocolVersion !== protocolVersion) {
      socket.emit('server:error', { code: 'protocol_mismatch' });
      socket.disconnect(true);
      return;
    }
    const previous = sockets.get(userId);
    sockets.set(userId, socket);
    // Una conexión por usuario: la nueva reemplaza a la anterior (p. ej. reconexión de red).
    if (previous) previous.disconnect(true);
    // Si estaba en la cola (o armando partida) con otra versión, eso ya no corresponde a esta conexión
    // (con la misma versión se conserva: el cliente vuelve a entrar sin perder la espera).
    const queuedVersion = queuedProtocol.get(userId);
    if (queuedVersion !== undefined && queuedVersion !== protocolVersion) dequeue(userId);
    const waiting = pending.get(userId);
    if (waiting && waiting.protocol !== protocolVersion) waiting.left = true;

    if (battle) battle.reconnect(userId);

    // Rate limit por socket (ventana fija de 1 s): protege la base de reintentos en bucle.
    let windowStart = clock.now();
    let eventsInWindow = 0;
    let warned = false;
    socket.use((_packet, next) => {
      const now = clock.now();
      if (now - windowStart >= 1_000) {
        windowStart = now;
        eventsInWindow = 0;
      }
      if (++eventsInWindow <= maxEventsPerSecond) return next();
      if (!warned) logger.warn('rate_limited', { userId });
      warned = true;
    });

    const safe = <T>(ack: Ack<T> | undefined): Ack<T> =>
      typeof ack === 'function' ? ack : () => {};

    /**
     * Si ya hay una partida armándose para este usuario: pedir lo mismo otra vez (p. ej. el cliente
     * reingresa a la cola al reconectarse) se acepta sin crear otra; pedir otra cosa, no.
     */
    const pendingConflict = (mode: BattleMode): 'same' | 'other' | null => {
      const current = pending.get(userId);
      if (!current || current.left) return null;
      return current.mode === mode && current.protocol === protocolVersion ? 'same' : 'other';
    };

    socket.on('queue:join', (payload, ack) => {
      const reply = safe(ack);
      // Drenando: una partida nueva empezaría en una instancia que está por apagarse.
      if (draining) return reply({ ok: false, code: 'server_error' });
      const mode = payload?.mode;
      if (mode !== 'ranked' && mode !== 'practice' && mode !== 'bot_practice')
        return reply({ ok: false, code: 'invalid_payload' });
      if (battleByUser.has(userId)) return reply({ ok: false, code: 'already_in_battle' });
      const conflict = pendingConflict(mode);
      if (conflict === 'same') return reply({ ok: true, data: { mode } });
      if (conflict === 'other') return reply({ ok: false, code: 'already_in_battle' });

      store
        .getPlayer(userId)
        .then(async (profile) => {
          if (!profile) return reply({ ok: false, code: 'onboarding_required' });
          // El nivel curricular es el de la conexión que entra a la cola (fase C.8).
          const info: PlayerInfo = {
            ...profile,
            curriculumApi: socket.data.curriculumApi,
            pictures: socket.data.pictures,
          };
          // Pudo haber empezado (o estar armándose) una partida mientras se leía el perfil.
          if (battleByUser.has(userId)) return reply({ ok: false, code: 'already_in_battle' });
          if (sockets.get(userId) !== socket) return;
          const late = pendingConflict(mode);
          if (late === 'same') return reply({ ok: true, data: { mode } });
          if (late === 'other') return reply({ ok: false, code: 'already_in_battle' });

          if (mode === 'practice' || mode === 'bot_practice') {
            dequeue(userId);
            reply({ ok: true, data: { mode } });
            // Sin ELO: no se guarda ni da recompensas. El ack ya salió con ok: si falla, server:error.
            const member: PendingPlayer = {
              mode,
              info,
              entry: null,
              protocol: protocolVersion,
              left: false,
            };
            await startPending(
              [member],
              mode,
              mode === 'practice' ? [info] : [info, makeBot(info)],
              {},
              protocolVersion,
            );
            return;
          }
          // Reentrar no reinicia la espera (Matchmaker.join conserva joinedAt).
          enqueue(info, protocolVersion, clock.now());
          reply({ ok: true, data: { mode } });
          const entry = matchmaker.get(userId)!;
          send(userId, 'queue:status', {
            searching: true,
            window: matchmaker.windowFor(entry, clock.now()),
            waitedMs: clock.now() - entry.joinedAt,
            botCalibrationLeft: info.botCalibrationLeft ?? 0,
          });
          // Si ya hay un rival compatible esperando, se empareja ahora (sin esperar al tick).
          runMatching();
        })
        .catch((err: unknown) => {
          logger.error('queue_join_failed', { userId, err: String(err) });
          reply({ ok: false, code: 'server_error' });
        });
    });

    // ---------- desafíos a amigos (amistoso = la misma partida que Ranked, sin ELO) ----------

    /** Validaciones comunes; devuelve el código o responde el error. */
    const challengeCodeOf = (
      payload: { code?: unknown } | undefined,
      reply: Ack<{ code: string }>,
    ): string | null => {
      const code = normalizeCode(payload?.code);
      if (!CHALLENGE_CODE.test(code)) {
        reply({ ok: false, code: 'invalid_payload' });
        return null;
      }
      // Sólo con el motor de Ranked (Arcade): una build vieja juega sus amistosos por la base.
      if (protocolVersion !== ARCADE_PROTOCOL_VERSION) {
        reply({ ok: false, code: 'protocol_mismatch' });
        return null;
      }
      if (battleByUser.has(userId) || pending.has(userId)) {
        reply({ ok: false, code: 'already_in_battle' });
        return null;
      }
      return code;
    };

    const challengeFailed = (reply: Ack<{ code: string }>, err: unknown) => {
      if (err instanceof ChallengeError) return reply({ ok: false, code: err.code });
      logger.error('challenge_failed', { userId, err: String(err) });
      reply({ ok: false, code: 'server_error' });
    };

    /** Lo que se guarda de quien entra con este socket (perfil del idioma + capacidades del cliente). */
    const withClient = (profile: PlayerInfo, from: PlayerInfo = profile): PlayerInfo => ({
      ...profile,
      curriculumApi: from.curriculumApi ?? socket.data.curriculumApi,
      pictures: from.pictures ?? socket.data.pictures,
    });

    /** Vence el código (o, si la base lo extendió mientras la sala sigue abierta, se vuelve a armar). */
    const armChallengeExpiry = (w: WaitingHost, expiresAt: number) => {
      clock.clearTimeout(w.timer);
      w.timer = clock.setTimeout(
        () => {
          if (hostsByCode.get(w.code) !== w) return;
          // Jugando no se toca la base (está «tomado» hasta que termine): se mira de nuevo después.
          if (w.playing) return armChallengeExpiry(w, clock.now() + 60_000);
          if (!w.lobby) {
            stopHosting(w.info.userId, 'expired');
            send(w.info.userId, 'server:error', { code: 'challenge_expired' });
            return;
          }
          void store
            .challengeHost(w.code, w.info.userId)
            .then((c) => {
              if (hostsByCode.get(w.code) === w) armChallengeExpiry(w, c.expiresAt);
            })
            .catch(() => {
              if (hostsByCode.get(w.code) !== w) return;
              stopHosting(w.info.userId, 'expired');
              send(w.info.userId, 'server:error', { code: 'challenge_expired' });
            });
        },
        Math.max(0, expiresAt - clock.now()),
      );
    };

    socket.on('challenge:host', (payload, ack) => {
      const reply = safe(ack);
      if (draining) return reply({ ok: false, code: 'server_error' });
      const code = challengeCodeOf(payload, reply);
      if (!code) return;
      const difficulty = isPartyDifficulty(payload?.difficulty) ? payload.difficulty : undefined;
      void (async () => {
        try {
          const challenge = await store.challengeHost(code, userId);
          // El idioma lo eligió el anfitrión (puede no ser el que estudia).
          const profile = await store.getPlayer(userId, challenge.languageCode);
          if (!profile) return reply({ ok: false, code: 'onboarding_required' });
          if (sockets.get(userId) !== socket) return;
          dequeue(userId);
          leaveChallengeRoom(userId);
          const lobby = payload?.lobby === true && !challenge.inviteeId;
          // Sala 1 vs 1 que ya estaba (reconexión del anfitrión): sigue con el amigo adentro.
          const existing = hostsByCode.get(code);
          if (lobby && existing && existing.info.userId === userId && existing.lobby) {
            if (existing.graceTimer !== null) clock.clearTimeout(existing.graceTimer);
            existing.graceTimer = null;
            existing.info = withClient(profile);
            existing.protocol = protocolVersion;
            existing.languageCode = challenge.languageCode;
            if (difficulty) existing.difficulty = difficulty;
            armChallengeExpiry(existing, challenge.expiresAt);
            reply({ ok: true, data: { code } });
            broadcastChallengeLobby(existing);
            return;
          }
          stopHosting(userId);
          const waiting: WaitingHost = {
            code,
            info: withClient(profile),
            protocol: protocolVersion,
            timer: null,
            difficulty: difficulty ?? 'auto',
            lobby,
            languageCode: challenge.languageCode,
            guest: null,
            playing: false,
            graceTimer: null,
          };
          hostsByCode.set(code, waiting);
          codeByHost.set(userId, code);
          armChallengeExpiry(waiting, challenge.expiresAt);
          reply({ ok: true, data: { code } });
          if (lobby) broadcastChallengeLobby(waiting);
        } catch (err) {
          challengeFailed(reply, err);
        }
      })();
    });

    socket.on('challenge:join', (payload, ack) => {
      const reply = safe(ack);
      if (draining) return reply({ ok: false, code: 'server_error' });
      const code = challengeCodeOf(payload, reply);
      if (!code) return;
      void (async () => {
        try {
          const challenge = await store.challengeJoin(code, userId);
          // Se juega en el idioma del desafío, aunque el amigo estudie otro.
          const profile = await store.getPlayer(userId, challenge.languageCode);
          if (!profile) return reply({ ok: false, code: 'onboarding_required' });
          const host = hostsByCode.get(code);
          // El anfitrión tiene que estar esperando ahora mismo (si cerró la app, ya no hay duelo).
          if (
            !host ||
            host.info.userId !== challenge.hostId ||
            (!host.lobby && !sockets.has(host.info.userId)) ||
            (!host.lobby && battleByUser.has(host.info.userId))
          ) {
            return reply({ ok: false, code: 'host_gone' });
          }
          if (sockets.get(userId) !== socket || battleByUser.has(userId)) return;
          const guest: PlayerInfo = withClient(profile);
          if (host.lobby) {
            // Sala 1 vs 1: entra y espera a que el anfitrión la arranque.
            if (host.guest && host.guest.info.userId !== userId) {
              return reply({ ok: false, code: 'party_full' });
            }
            if (host.playing) return reply({ ok: false, code: 'already_in_battle' });
            dequeue(userId);
            stopHosting(userId);
            if (guestRooms.get(userId) !== host) leaveChallengeRoom(userId);
            host.guest = { info: guest, protocol: protocolVersion };
            guestRooms.set(userId, host);
            reply({ ok: true, data: { code } });
            broadcastChallengeLobby(host);
            return;
          }
          stopHosting(host.info.userId);
          dequeue(userId);
          reply({ ok: true, data: { code } });
          const members: PendingPlayer[] = [
            {
              mode: 'friendly',
              info: host.info,
              entry: null,
              protocol: host.protocol,
              left: false,
            },
            { mode: 'friendly', info: guest, entry: null, protocol: protocolVersion, left: false },
          ];
          await startPending(
            members,
            'friendly',
            [host.info, guest],
            {
              rating: 'unrated',
              calibration: null,
              challengeCode: code,
              ...(host.difficulty === 'auto'
                ? {}
                : { contentRating: PARTY_DIFFICULTY_RATING[host.difficulty] }),
            },
            ARCADE_PROTOCOL_VERSION,
          );
        } catch (err) {
          challengeFailed(reply, err);
        }
      })();
    });

    /** La sala 1 vs 1 de este anfitrión (o null). */
    const hostedRoom = (): WaitingHost | null => {
      const code = codeByHost.get(userId);
      const w = code === undefined ? undefined : hostsByCode.get(code);
      return w && w.lobby && w.info.userId === userId ? w : null;
    };

    /** Vuelve a leer el idioma de la base y, si cambió, el perfil de los dos en ese idioma. */
    const refreshChallengeRoom = async (w: WaitingHost) => {
      const challenge = await store.challengeHost(w.code, w.info.userId);
      const language = challenge.languageCode;
      armChallengeExpiry(w, challenge.expiresAt);
      if (language === w.languageCode && w.info.languageCode === language) return;
      const hostProfile = await store.getPlayer(w.info.userId, language);
      if (!hostProfile) throw new ChallengeError('onboarding_required');
      w.info = withClient(hostProfile, w.info);
      const guest = w.guest;
      if (guest) {
        const guestProfile = await store.getPlayer(guest.info.userId, language);
        if (guestProfile && w.guest === guest) {
          w.guest = { ...guest, info: withClient(guestProfile, guest.info) };
        }
      }
      w.languageCode = language;
    };

    socket.on('challenge:settings', (payload, ack) => {
      const reply = safe(ack);
      const w = hostedRoom();
      if (!w) return reply({ ok: false, code: 'not_party_host' });
      if (w.playing) return reply({ ok: false, code: 'already_in_battle' });
      const difficulty = payload?.difficulty;
      if (difficulty !== undefined && !isPartyDifficulty(difficulty)) {
        return reply({ ok: false, code: 'invalid_payload' });
      }
      void (async () => {
        try {
          await refreshChallengeRoom(w);
          if (hostsByCode.get(w.code) !== w) return reply({ ok: false, code: 'host_gone' });
          if (difficulty !== undefined) w.difficulty = difficulty;
          reply({ ok: true, data: challengeLobbyFor(w, userId) });
          broadcastChallengeLobby(w);
        } catch (err) {
          if (err instanceof ChallengeError) return reply({ ok: false, code: err.code });
          logger.error('challenge_settings_failed', { userId, err: String(err) });
          reply({ ok: false, code: 'server_error' });
        }
      })();
    });

    socket.on('challenge:start', (ack) => {
      const reply = safe(ack);
      if (draining) return reply({ ok: false, code: 'server_error' });
      const w = hostedRoom();
      if (!w) return reply({ ok: false, code: 'not_party_host' });
      if (w.playing || battleByUser.has(userId) || pending.has(userId)) {
        return reply({ ok: false, code: 'already_in_battle' });
      }
      const guest = w.guest;
      if (!guest || !sockets.has(guest.info.userId) || battleByUser.has(guest.info.userId)) {
        return reply({ ok: false, code: 'party_too_small' });
      }
      w.playing = true;
      reply({ ok: true, data: null });
      broadcastChallengeLobby(w);
      void (async () => {
        try {
          // La base manda el idioma (y valida que el código siga vigente); cada uno con su perfil ahí.
          await refreshChallengeRoom(w);
          const current = w.guest;
          if (hostsByCode.get(w.code) !== w || !current) throw new Error('room_gone');
          const members: PendingPlayer[] = [
            { mode: 'friendly', info: w.info, entry: null, protocol: w.protocol, left: false },
            {
              mode: 'friendly',
              info: current.info,
              entry: null,
              protocol: current.protocol,
              left: false,
            },
          ];
          await startPending(
            members,
            'friendly',
            [w.info, current.info],
            {
              rating: 'unrated',
              calibration: null,
              challengeCode: w.code,
              ...(w.difficulty === 'auto'
                ? {}
                : { contentRating: PARTY_DIFFICULTY_RATING[w.difficulty] }),
            },
            ARCADE_PROTOCOL_VERSION,
          );
          // No se armó (alguien se fue o falló): vuelven a la sala.
          if (!battleByUser.has(w.info.userId) && w.playing) {
            w.playing = false;
            broadcastChallengeLobby(w);
          }
        } catch (err) {
          logger.error('challenge_start_failed', { code: w.code, err: String(err) });
          if (w.playing) {
            w.playing = false;
            broadcastChallengeLobby(w);
          }
          const code = err instanceof ChallengeError ? err.code : 'server_error';
          send(w.info.userId, 'server:error', { code });
        }
      })();
    });

    socket.on('challenge:leave', (ack) => {
      leaveChallengeRoom(userId);
      safe(ack)({ ok: true, data: null });
    });

    // ---------- salas (party): partida tipo Kahoot, la misma de Ranked para hasta 50 ----------

    /** Validaciones comunes de las salas; devuelve el código o responde el error. */
    const partyCodeOf = (
      payload: { code?: unknown } | undefined,
      reply: Ack<PartyLobby>,
    ): string | null => {
      const code = normalizeCode(payload?.code);
      if (!CHALLENGE_CODE.test(code)) {
        reply({ ok: false, code: 'invalid_payload' });
        return null;
      }
      if (protocolVersion !== ARCADE_PROTOCOL_VERSION) {
        reply({ ok: false, code: 'protocol_mismatch' });
        return null;
      }
      if (battleByUser.has(userId) || pending.has(userId)) {
        reply({ ok: false, code: 'already_in_battle' });
        return null;
      }
      return code;
    };

    const withSocketData = (profile: PlayerInfo): PlayerInfo => ({
      ...profile,
      curriculumApi: socket.data.curriculumApi,
      pictures: socket.data.pictures,
    });

    socket.on('party:host', (payload, ack) => {
      const reply = safe(ack);
      if (draining) return reply({ ok: false, code: 'server_error' });
      const code = partyCodeOf(payload, reply);
      if (!code) return;
      void (async () => {
        try {
          const party = await store.partyHost(code, userId);
          const language =
            parties.get(code)?.languageCode ??
            (partyLanguageOk(payload?.languageCode) ? payload.languageCode : party.languageCode);
          const profile = await store.getPlayer(userId, language);
          if (!profile) return reply({ ok: false, code: 'onboarding_required' });
          if (sockets.get(userId) !== socket) return;
          const current = partyByUser.get(userId);
          if (current && current.code !== code) leaveParty(userId);
          dequeue(userId);
          stopHosting(userId);
          let room = parties.get(code);
          if (room && room.hostId !== userId) return reply({ ok: false, code: 'party_not_found' });
          if (!room) {
            // Tras un reinicio del servidor, el anfitrión trae lo que había elegido en la sala.
            const created: PartyRoom = {
              code,
              hostId: userId,
              languageCode: partyLanguageOk(payload?.languageCode)
                ? payload.languageCode
                : party.languageCode,
              difficulty: isPartyDifficulty(payload?.difficulty) ? payload.difficulty : 'auto',
              members: new Map(),
              battle: null,
              starting: false,
              expiryTimer: null,
              hostGraceTimer: null,
            };
            created.expiryTimer = clock.setTimeout(
              () => closeParty(created, 'expired'),
              Math.max(0, party.expiresAt - clock.now()),
            );
            parties.set(code, created);
            room = created;
            logger.info('party_opened', { code, languageCode: party.languageCode });
          }
          // El anfitrión volvió (reconexión): ya no se cierra.
          if (room.hostGraceTimer !== null) clock.clearTimeout(room.hostGraceTimer);
          room.hostGraceTimer = null;
          // El anfitrión siempre primero.
          room.members = new Map([
            [userId, withSocketData(profile)],
            ...[...room.members].filter(([id]) => id !== userId),
          ]);
          partyByUser.set(userId, room);
          reply({ ok: true, data: lobbyFor(room, userId) });
          broadcastLobby(room);
        } catch (err) {
          if (err instanceof ChallengeError) return reply({ ok: false, code: err.code });
          logger.error('party_host_failed', { userId, err: String(err) });
          reply({ ok: false, code: 'server_error' });
        }
      })();
    });

    socket.on('party:join', (payload, ack) => {
      const reply = safe(ack);
      if (draining) return reply({ ok: false, code: 'server_error' });
      const code = partyCodeOf(payload, reply);
      if (!code) return;
      const room = parties.get(code);
      if (!room || room.hostId === userId) return reply({ ok: false, code: 'party_not_found' });
      if (room.members.has(userId)) return reply({ ok: true, data: lobbyFor(room, userId) });
      if (room.members.size >= PARTY.maxPlayers) return reply({ ok: false, code: 'party_full' });
      void (async () => {
        try {
          // Se juega en el idioma de la sala, aunque estudie otro (con el rating inicial si no tiene).
          const profile = await store.getPlayer(userId, room.languageCode);
          if (!profile) return reply({ ok: false, code: 'onboarding_required' });
          if (sockets.get(userId) !== socket) return;
          if (parties.get(code) !== room) return reply({ ok: false, code: 'party_not_found' });
          if (!room.members.has(userId) && room.members.size >= PARTY.maxPlayers) {
            return reply({ ok: false, code: 'party_full' });
          }
          const current = partyByUser.get(userId);
          if (current && current !== room) leaveParty(userId);
          dequeue(userId);
          stopHosting(userId);
          room.members.set(userId, withSocketData(profile));
          partyByUser.set(userId, room);
          reply({ ok: true, data: lobbyFor(room, userId) });
          broadcastLobby(room);
        } catch (err) {
          logger.error('party_join_failed', { userId, err: String(err) });
          reply({ ok: false, code: 'server_error' });
        }
      })();
    });

    socket.on('party:settings', (payload: PartySettings | undefined, ack) => {
      const reply = safe(ack);
      const room = partyByUser.get(userId);
      if (!room) return reply({ ok: false, code: 'party_not_found' });
      if (room.hostId !== userId) return reply({ ok: false, code: 'not_party_host' });
      if (room.battle || room.starting) return reply({ ok: false, code: 'already_in_battle' });
      const language = payload?.languageCode;
      const difficulty = payload?.difficulty;
      if (language !== undefined && !partyLanguageOk(language)) {
        return reply({ ok: false, code: 'language_unavailable' });
      }
      if (difficulty !== undefined && !isPartyDifficulty(difficulty)) {
        return reply({ ok: false, code: 'invalid_payload' });
      }
      // Los perfiles de cada uno en el idioma nuevo se leen al empezar (party:start).
      if (language !== undefined) room.languageCode = language;
      if (difficulty !== undefined) room.difficulty = difficulty;
      reply({ ok: true, data: lobbyFor(room, userId) });
      broadcastLobby(room);
    });

    socket.on('party:start', (ack) => {
      const reply = safe(ack);
      if (draining) return reply({ ok: false, code: 'server_error' });
      const room = partyByUser.get(userId);
      if (!room) return reply({ ok: false, code: 'party_not_found' });
      if (room.hostId !== userId) return reply({ ok: false, code: 'not_party_host' });
      if (room.battle || room.starting) return reply({ ok: false, code: 'already_in_battle' });
      // Juegan los que están conectados ahora (quien se desconectó en la sala ya salió de la lista).
      const players = [...room.members.values()].filter(
        (p) => sockets.has(p.userId) && !battleByUser.has(p.userId) && !pending.has(p.userId),
      );
      if (players.length < PARTY.minPlayers) {
        return reply({ ok: false, code: 'party_too_small' });
      }
      room.starting = true;
      reply({ ok: true, data: null });
      broadcastLobby(room);
      const language = room.languageCode;
      const difficulty = room.difficulty;
      void (async () => {
        // Si el anfitrión cambió el idioma, cada uno juega con su rating en ese idioma.
        const ready = await Promise.all(
          players.map(async (p) => {
            if (p.languageCode === language) return p;
            const profile = await store.getPlayer(p.userId, language);
            if (!profile) return null;
            const info = { ...profile, curriculumApi: p.curriculumApi, pictures: p.pictures };
            if (room.members.has(p.userId)) room.members.set(p.userId, info);
            return info;
          }),
        );
        const playing = ready.filter((p): p is PlayerInfo => p !== null);
        if (playing.length < PARTY.minPlayers) throw new Error('party_too_small_after_refresh');
        return createBattle(
          'party',
          playing,
          {
            rating: 'unrated',
            calibration: null,
            partyCode: room.code,
            ...(difficulty === 'auto'
              ? {}
              : { contentRating: PARTY_DIFFICULTY_RATING[difficulty] }),
          },
          ARCADE_PROTOCOL_VERSION,
          () => closed || parties.get(room.code) !== room,
        );
      })()
        .then((battle) => {
          if (battle instanceof PartyBattle) room.battle = battle;
        })
        .catch((err: unknown) => {
          logger.error('party_start_failed', { code: room.code, err: String(err) });
          for (const p of players) send(p.userId, 'server:error', { code: 'server_error' });
        })
        .finally(() => {
          room.starting = false;
          if (parties.get(room.code) === room) broadcastLobby(room);
        });
    });

    socket.on('party:leave', (ack) => {
      const current = battleByUser.get(userId);
      if (current instanceof PartyBattle) {
        current.leave(userId);
        if (battleByUser.get(userId) === current) battleByUser.delete(userId);
      }
      leaveParty(userId);
      safe(ack)({ ok: true, data: null });
    });

    socket.on('queue:leave', (ack) => {
      stopHosting(userId);
      leaveChallengeRoom(userId);
      dequeue(userId);
      const waiting = pending.get(userId);
      if (waiting) waiting.left = true;
      safe(ack)({ ok: true, data: null });
    });

    socket.on('match:ready', (payload, ack) => {
      const reply = safe(ack);
      const current = battleByUser.get(userId);
      if (!current || current.id !== payload?.battleId)
        return reply({ ok: false, code: 'not_in_battle' });
      if (!current.markReady(userId)) return reply({ ok: false, code: 'stale_question' });
      reply({ ok: true, data: null });
    });

    socket.on('battle:answer', (payload, ack) => {
      const reply = safe(ack);
      const current = battleByUser.get(userId);
      if (!current || current.id !== payload?.battleId)
        return reply({ ok: false, code: 'not_in_battle' });
      // Sólo se toma qué eligió o escribió: puntos, tiempo y resultado los calcula el servidor.
      current.answer(
        userId,
        payload.questionIndex,
        { option: payload.option, text: payload.text },
        reply,
      );
    });

    socket.on('arcade:answer', (payload, ack) => {
      const reply = safe(ack);
      const current = battleByUser.get(userId);
      if (!(current instanceof ArcadeBattle) || current.id !== payload?.battleId)
        return reply({ ok: false, code: 'not_in_battle' });
      // Sólo qué hizo en qué desafío: tiempo, corrección, combo, Frenesí y puntos los decide el servidor.
      current.arcadeAnswer(userId, payload.challengeIndex, payload.answer, reply);
    });

    socket.on('battle:leave', (ack) => {
      const current = battleByUser.get(userId);
      if (!current) return safe(ack)({ ok: false, code: 'not_in_battle' });
      current.leave(userId);
      // Sala: los demás siguen jugando; quien se fue queda libre (vuelve a la sala o sale).
      if (current instanceof PartyBattle && battleByUser.get(userId) === current) {
        battleByUser.delete(userId);
      }
      safe(ack)({ ok: true, data: null });
    });

    socket.on('battle:sync', (ack) => {
      const current = battleByUser.get(userId);
      if (typeof ack !== 'function') return;
      if (current) {
        ack({ ok: true, data: current.snapshot(userId) });
        return;
      }
      const finished = takeRecentFinish(userId);
      ack(finished ? { ok: true, data: null, finished } : { ok: true, data: null });
    });

    socket.on('disconnect', () => {
      if (sockets.get(userId) !== socket) return;
      sockets.delete(userId);
      dequeue(userId);
      // El anfitrión que se desconecta deja de esperar; al reconectarse, la app vuelve a registrarse.
      // En una sala 1 vs 1 con el amigo adentro (o jugando), se lo espera como en las salas.
      const hosted = hostsByCode.get(codeByHost.get(userId) ?? '');
      if (
        hosted &&
        hosted.lobby &&
        hosted.info.userId === userId &&
        (hosted.guest || hosted.playing)
      ) {
        if (!hosted.playing) startHostGrace(hosted);
      } else {
        stopHosting(userId);
      }
      // El amigo que se desconecta en la sala (no jugando) sale; al volver, la app entra de nuevo.
      if (!battleByUser.has(userId)) leaveChallengeRoom(userId);
      // Una partida que se está armando para este usuario no se crea si no vuelve antes (ver gone()).
      battleByUser.get(userId)?.disconnect(userId);
      // Sala: quien se desconecta en la espera sale de la lista (al volver, la app entra de nuevo). Al
      // anfitrión se lo espera PARTY.hostGraceMs antes de cerrarla. Jugando, sigue en la sala.
      const room = partyByUser.get(userId);
      if (room && !battleByUser.has(userId)) {
        if (userId === room.hostId) {
          if (room.hostGraceTimer === null) {
            room.hostGraceTimer = clock.setTimeout(() => {
              room.hostGraceTimer = null;
              if (!sockets.has(room.hostId)) closeParty(room, 'host_left');
            }, PARTY.hostGraceMs);
          }
        } else {
          leaveParty(userId);
        }
      }
    });
  });

  return {
    http,
    io,
    stats,
    drain: async (maxMs = 120_000) => {
      draining = true;
      // Railway manda SIGTERM cuando la instancia nueva YA está en línea. Quien no está jugando (en la
      // cola, esperando a un amigo o mirando) se pasa a la nueva: se cierra sólo el transporte, así
      // socket.io-client reconecta solo (motivo "transport close", no "io server disconnect") y la app
      // vuelve a entrar a la cola o a anunciar el desafío como en cualquier reconexión. Las partidas en
      // curso (y las que se están armando) siguen acá hasta terminar.
      for (const [userId, socket] of sockets) {
        if (battleByUser.has(userId) || pending.has(userId)) continue;
        dequeue(userId);
        // Los dos se mudan a la instancia nueva: al amigo no se le avisa que se cerró.
        stopHosting(userId, 'host_left', false);
        guestRooms.delete(userId);
        socket.conn.close();
      }
      const deadline = Date.now() + maxMs;
      while ((battles.size > 0 || pending.size > 0) && Date.now() < deadline) {
        await new Promise<void>((resolve) => setTimeout(resolve, 500).unref());
      }
      return { remaining: battles.size + pending.size };
    },
    close: async () => {
      closed = true;
      if (tickHandle !== null) clock.clearTimeout(tickHandle);
      for (const userId of [...botTimers.keys()]) clearBotTimer(userId);
      for (const room of parties.values()) {
        clock.clearTimeout(room.expiryTimer);
        if (room.hostGraceTimer !== null) clock.clearTimeout(room.hostGraceTimer);
      }
      parties.clear();
      partyByUser.clear();
      await new Promise<void>((resolve) => {
        void io.close(() => resolve());
      });
    },
  };
}
