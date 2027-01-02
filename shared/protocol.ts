/**
 * Contrato tipado entre la app y el servidor de partidas (Socket.IO).
 * Diseño y reglas: docs/BATTLE_PROTOCOL.md. Subir PROTOCOL_VERSION ante cualquier cambio incompatible:
 * el servidor rechaza clientes con otra versión y la cola se separa por versión.
 */

import type {
  ArcadeAnswer,
  ArcadeAnswerResult,
  ArcadeSnapshot,
  ArcadeStats,
  ChallengeView,
} from './arcade';
import { tierMinRating, type MatchOutcome } from './ranking';

/**
 * 2: respuestas escritas (`text`), práctica contra bots y tipo de partida (`rating`) — Word Rush 75 s.
 * 3: Ranked Arcade 60 s (shared/arcade.ts, docs/RANKED_ARCADE.md): eventos arcade:*.
 * La app nueva habla 3. El servidor acepta las dos (SUPPORTED_PROTOCOL_VERSIONS) y nunca empareja
 * versiones distintas: las builds con la 2 siguen jugando Word Rush hasta actualizarse.
 */
export const PROTOCOL_VERSION = 3;
export const WORD_RUSH_PROTOCOL_VERSION = 2;
export const ARCADE_PROTOCOL_VERSION = 3;
export const SUPPORTED_PROTOCOL_VERSIONS: readonly number[] = [
  WORD_RUSH_PROTOCOL_VERSION,
  ARCADE_PROTOCOL_VERSION,
];

/** Largo máximo de una respuesta escrita: lo demás se rechaza como invalid_payload. */
export const MAX_WRITTEN_ANSWER_LENGTH = 80;

export const WORD_RUSH = {
  durationMs: 75_000,
  /** Más preguntas de las que alguien puede responder en 75 s: el tiempo es el límite real. */
  questionCount: 40,
  optionsPerQuestion: 4,
  readyTimeoutMs: 10_000,
  countdownMs: 3_000,
  reconnectGraceMs: 15_000,
  correctPoints: 100,
  maxSpeedBonus: 50,
  /** El bonus de velocidad baja linealmente de maxSpeedBonus a 0 en esta ventana. */
  speedBonusWindowMs: 5_000,
  wrongPenalty: 50,
  /**
   * Racha: respuestas correctas seguidas (contando la actual) suman un poco más. Escalones de
   * menor a mayor. Copiado en SQL: public.rush_streak_bonus.
   */
  streakBonus: [
    { from: 3, bonus: 10 },
    { from: 5, bonus: 20 },
    { from: 8, bonus: 30 },
  ],
  /** Tope de una respuesta correcta (100 + 50 de rapidez + 30 de racha): lo valida la base. */
  maxCorrectPoints: 180,
} as const;

/**
 * Emparejamiento por RANGO (tier de shared/ranking.ts: Bronce, Plata, Oro…), no por diferencia de ELO.
 * Primero sólo el mismo rango; cada `widenEveryMs` de espera se abre un rango más hacia arriba y
 * hacia abajo, hasta `maxTierDistance` (1 = Plata puede jugar con Bronce u Oro). Siempre se prefiere
 * el rango más parecido y, dentro de él, el ELO más cercano. Si no aparece nadie, a los
 * BOT_CONFIG.afterMs entra el bot (hoy 3 s: 1,5 s mismo rango + 1,5 s ±1). Para priorizar personas
 * cuando haya más jugadores: subir widenEveryMs y BOT_CONFIG.afterMs, sin tocar el código.
 * El ELO que se gana o se pierde ya depende del rating del rival (computeRatingChange).
 */
export const MATCHMAKING = {
  widenEveryMs: 1_500,
  maxTierDistance: 1,
} as const;

// ---------- máquina de estados ----------

export type BattleStatus =
  'matched' | 'ready' | 'in_progress' | 'reconnecting' | 'completed' | 'forfeited' | 'cancelled';

const TRANSITIONS: Record<BattleStatus, readonly BattleStatus[]> = {
  matched: ['ready', 'cancelled'],
  ready: ['in_progress', 'cancelled'],
  in_progress: ['reconnecting', 'completed'],
  reconnecting: ['in_progress', 'completed', 'forfeited'],
  completed: [],
  forfeited: [],
  cancelled: [],
};

export function canTransition(from: BattleStatus, to: BattleStatus): boolean {
  return TRANSITIONS[from].includes(to);
}

export function isTerminalStatus(status: BattleStatus): boolean {
  return TRANSITIONS[status].length === 0;
}

// ---------- payloads ----------

/**
 * ranked: cola competitiva (persona o, con cupo de calibración, bot). practice: sola contra el reloj.
 * bot_practice: contra un bot, sin ELO ni recompensas (no se guarda).
 * friendly: desafío a un amigo con un código (challenge:host / challenge:join): la MISMA partida que
 * Ranked (Arcade, 60 s, los mismos microjuegos), sin ELO; se guarda (historial y misiones de amigos).
 */
export type BattleMode = 'ranked' | 'practice' | 'bot_practice' | 'friendly' | 'party';

/**
 * Asiento de un jugador en la partida (1, 2, … N). En los duelos es 1 o 2; en una sala (party) llega
 * hasta PARTY.maxPlayers.
 */
export type Slot = number;

/**
 * Salas (party): partida tipo Kahoot. Quien tiene PolyGo Plus crea una sala con un código, se une
 * cualquiera (gratis) hasta maxPlayers y el anfitrión la arranca. Es la MISMA partida que Ranked
 * (Arcade, 60 s, los mismos microjuegos y las mismas preguntas para todos), sin ELO ni bots y sin
 * guardar el resultado: al final, ranking con podio y el puesto de cada uno. La sala sigue abierta
 * para jugar otra.
 */
export const PARTY = {
  maxPlayers: 50,
  minPlayers: 2,
  /** Si el anfitrión se desconecta en la sala, cuánto se lo espera antes de cerrarla. */
  hostGraceMs: 30_000,
  /** Cada cuánto, como mucho, se manda el marcador a todos durante la partida. */
  scoreEveryMs: 500,
} as const;

/**
 * Dificultad de la sala: qué contenido sale (lo elige el anfitrión). 'auto' = según el jugador de menor
 * rango en ese idioma (como antes). Las demás fijan el rango del contenido (PARTY_DIFFICULTY_RATING:
 * la mezcla de niveles de ese rango en Ranked, shared/wordRush.ts RANKED_LEVEL_MIX).
 */
export type PartyDifficulty = 'auto' | 'a1' | 'a2' | 'b1' | 'b2' | 'c1';

export const PARTY_DIFFICULTIES: readonly PartyDifficulty[] = [
  'auto',
  'a1',
  'a2',
  'b1',
  'b2',
  'c1',
];

/** Rating que decide el contenido de cada dificultad fija (Bronce, Plata, Oro, Platino, Esmeralda). */
export const PARTY_DIFFICULTY_RATING: Readonly<Record<Exclude<PartyDifficulty, 'auto'>, number>> = {
  a1: tierMinRating('bronze'),
  a2: tierMinRating('silver'),
  b1: tierMinRating('gold'),
  b2: tierMinRating('platinum'),
  c1: tierMinRating('emerald'),
};

export function isPartyDifficulty(value: unknown): value is PartyDifficulty {
  return typeof value === 'string' && (PARTY_DIFFICULTIES as readonly string[]).includes(value);
}

/** Lo que el anfitrión puede cambiar en la sala (party:settings). */
export interface PartySettings {
  languageCode?: string;
  difficulty?: PartyDifficulty;
}

/** Un jugador en la sala de espera (party:lobby). */
export interface PartyMember {
  username: string;
  avatarId: string;
  avatarPath?: string | null;
  frameId?: string | null;
  country?: string | null;
  isHost: boolean;
  /** Es quien recibe el mensaje. */
  isYou: boolean;
}

/** La sala como la ve cada jugador (se manda de nuevo con cada cambio). */
export interface PartyLobby {
  code: string;
  languageCode: string;
  difficulty: PartyDifficulty;
  isHost: boolean;
  hostName: string;
  maxPlayers: number;
  /** Hay una partida en curso: quien entra ahora juega la siguiente. */
  playing: boolean;
  members: PartyMember[];
}

/** Una línea del ranking final de la sala. */
export interface PartyRankLine {
  /** 1 = primero. Empates (mismo puntaje y aciertos) comparten puesto. */
  rank: number;
  slot: Slot;
  username: string;
  avatarId: string;
  avatarPath?: string | null;
  frameId?: string | null;
  country?: string | null;
  score: number;
  correct: number;
  answered: number;
  /** Se fue (o se desconectó) antes del final: queda con lo que llevaba. */
  left: boolean;
}

export interface PartyResult {
  code: string;
  /** Tu puesto (1 = primero). */
  rank: number;
  total: number;
  /** Todos, del primero al último. */
  ranking: PartyRankLine[];
}

export type PartyClosedReason = 'host_left' | 'expired';

/**
 * Sala 1 vs 1 con código (desafío con `lobby`): el amigo entra y quedan los dos en la sala; sólo el
 * anfitrión cambia idioma (en la base, set_friend_challenge_language) y dificultad
 * (challenge:settings) y la arranca (challenge:start). Al terminar cada partida vuelven a la sala, con
 * el MISMO código. Cada partida es un amistoso (sin ELO, se guarda).
 */
export interface ChallengeLobby {
  code: string;
  languageCode: string;
  difficulty: PartyDifficulty;
  isHost: boolean;
  host: PublicPlayer;
  /** null: el amigo todavía no entró (o se fue). */
  guest: PublicPlayer | null;
  /** Hay una partida en curso (o se está armando). */
  playing: boolean;
}

/**
 * Si la partida mueve el ELO: competitive (contra una persona), calibration (una de las primeras
 * partidas contra bots de ese idioma, ver BOT_CALIBRATION) o unrated (práctica).
 */
export type MatchRating = 'competitive' | 'calibration' | 'unrated';

/** Partidas de calibración contra bots usadas en ese idioma (contando la actual) y el tope. */
export interface CalibrationInfo {
  used: number;
  limit: number;
}

export interface PublicPlayer {
  slot: Slot;
  username: string;
  avatarId: string;
  /** Foto propia (ruta en el bucket avatars) o null si usa un zorro. */
  avatarPath?: string | null;
  /** Marco puesto (shared/cosmetics.ts) o null. */
  frameId?: string | null;
  /** Rival bot (siempre se muestra con el distintivo BOT). */
  isBot?: boolean;
  rating: number;
  gamesPlayed: number;
  /**
   * País del jugador (ISO de dos letras) si lo eligió y lo muestra en su perfil (show_region); el de
   * la identidad si es un bot. Servidores viejos no lo mandan.
   */
  country?: string | null;
  /**
   * Nivel global de XP (public.player_xp), para el rombo sobre su avatar. null: sin XP todavía (se
   * muestra 1) o es un bot (el cliente lo deriva de su ELO, shared/botLevel.ts). Servidores viejos no lo mandan.
   */
  level?: number | null;
}

/** Lo único que el cliente ve de una pregunta antes de responder: nunca la respuesta correcta. */
/** Cómo se presenta una pregunta: texto, audio (se escucha en inglés) o imagen (emoji). */
/** 'write': sin opciones, se escribe la palabra en inglés (desde Oro; ver WRITING en wordRush). */
export type QuestionKind = 'text' | 'audio' | 'image' | 'write';

export interface QuestionView {
  index: number;
  direction: 'en_es' | 'es_en';
  prompt: string;
  options: string[];
  /** Sin dato = texto (servidores viejos). */
  kind?: QuestionKind;
  /** Imagen de la palabra en las preguntas 'image'. */
  emoji?: string;
  /** Hora del servidor (ms) en que se emitió: el bonus de velocidad se mide desde acá. */
  sentAt: number;
}

export interface ScoreLine {
  slot: Slot;
  score: number;
  correct: number;
  answered: number;
  connected: boolean;
}

export type CancelReason = 'ready_timeout' | 'opponent_left' | 'server_error' | 'settlement_failed';

export interface PlayerResult {
  slot: Slot;
  username: string;
  isBot?: boolean;
  score: number;
  correct: number;
  answered: number;
  /** null en práctica: no hay rival ni resultado. */
  outcome: MatchOutcome | null;
  forfeited: boolean;
  ratingBefore: number | null;
  ratingAfter: number | null;
  /** Si ya estaba posicionado (había ganado alguna ranked) antes de esta partida. */
  placedBefore?: boolean;
  /** Sólo Arcade (protocolo 3): mejor combo y puntos hechos en Frenesí. */
  arcade?: ArcadeStats;
}

export interface AchievementUnlock {
  id: string;
  title: string;
  icon: string;
}

export interface BattleFinish {
  battleId: string;
  mode: BattleMode;
  status: 'completed' | 'forfeited';
  yourSlot: Slot;
  players: PlayerResult[];
  achievementsUnlocked: AchievementUnlock[];
  /** Desafío a un amigo: no mueve el ELO. */
  friendly?: boolean;
  /** Sala (party): ranking final y tu puesto. */
  party?: PartyResult;
  /** Sin dato = como antes (ranked mueve el ELO). */
  rating?: MatchRating;
  calibration?: CalibrationInfo | null;
  /**
   * Errores tuyos guardados para el análisis post-partida (get_battle_analysis). 0 o ausente: no hay
   * análisis (sin errores, servidor viejo o no se pudieron guardar).
   */
  mistakeCount?: number;
}

/** Foto completa para retomar la partida tras reconectar. */
export interface BattleSnapshot {
  battleId: string;
  mode: BattleMode;
  status: BattleStatus;
  yourSlot: Slot;
  /**
   * Idioma de la partida. En un amistoso lo elige el anfitrión y puede no ser el que estudia el
   * jugador: la app pone la voz en ese idioma mientras dura. Ausente (servidores viejos): el del perfil.
   */
  languageCode?: string;
  players: PublicPlayer[];
  serverNow: number;
  readyDeadline: number | null;
  startsAt: number | null;
  endsAt: number | null;
  question: QuestionView | null;
  scores: ScoreLine[];
  /** Sin dato = como antes (ranked mueve el ELO). */
  rating?: MatchRating;
  calibration?: CalibrationInfo | null;
  /** Sólo Arcade (protocolo 3): desafíos actuales, combo y Frenesí. `question` queda null. */
  arcade?: ArcadeSnapshot;
}

export type ErrorCode =
  | 'unauthorized'
  | 'protocol_mismatch'
  | 'onboarding_required'
  | 'language_unavailable'
  | 'already_in_battle'
  | 'not_in_battle'
  | 'stale_question'
  | 'battle_over'
  | 'invalid_payload'
  | 'server_error'
  /** Partidas contra bots sin servidor: tope diario alcanzado. */
  | 'match_rate_limited'
  /** Desafío a un amigo (sin servidor). */
  | 'challenge_not_found'
  | 'challenge_expired'
  | 'challenge_taken'
  | 'own_challenge'
  | 'host_gone'
  | 'language_mismatch'
  /** Desafío dirigido a un amigo. */
  | 'challenge_declined'
  | 'not_friends'
  /** Salas (party). */
  | 'plus_required'
  | 'party_not_found'
  | 'party_full'
  | 'party_too_small'
  | 'not_party_host';

export interface AnswerResult {
  questionIndex: number;
  correct: boolean;
  correctOption: number;
  points: number;
  score: number;
  /** Correctas seguidas tras esta respuesta (0 si falló). */
  streak?: number;
  /** En las preguntas para escribir: cómo se escribía la respuesta. */
  correctText?: string;
}

export interface ServerToClientEvents {
  'queue:status': (p: {
    searching: boolean;
    /** Cuántos rangos de distancia acepta hoy la búsqueda (0 = sólo el suyo). Antes era ±ELO; la app no lo muestra. */
    window: number;
    waitedMs: number;
    /** Partidas de calibración contra bots que le quedan (0 = sólo personas; ver BOT_CALIBRATION). */
    botCalibrationLeft?: number;
  }) => void;
  'match:found': (p: BattleSnapshot) => void;
  'battle:start': (p: BattleSnapshot) => void;
  'battle:question': (p: QuestionView) => void;
  'battle:score': (p: { scores: ScoreLine[] }) => void;
  'battle:opponent_status': (p: { connected: boolean; graceEndsAt: number | null }) => void;
  'battle:state': (p: BattleSnapshot) => void;
  'battle:finish': (p: BattleFinish) => void;
  'battle:cancel': (p: { battleId: string; reason: CancelReason }) => void;
  /** Arcade: un desafío nuevo (siempre se tiene el actual y el siguiente por adelantado). */
  'arcade:challenge': (p: ChallengeView) => void;
  /**
   * Arcade, durante la cuenta regresiva: lo que van a decir los audios de los primeros desafíos, para
   * que el teléfono los baje antes y el primero suene apenas arranca. No trae opciones ni respuestas.
   * Opcional: un cliente que no lo conoce lo ignora.
   */
  'arcade:preload': (p: { audio: string[] }) => void;
  'server:error': (p: { code: ErrorCode; message?: string }) => void;
  /** Sala (party): quiénes están, cada vez que alguien entra o sale (y al terminar una partida). */
  'party:lobby': (p: PartyLobby) => void;
  /** La sala se cerró (el anfitrión se fue o venció). */
  'party:closed': (p: { code: string; reason: PartyClosedReason }) => void;
  /** Sala 1 vs 1: quién está y qué se eligió (se manda de nuevo con cada cambio). */
  'challenge:lobby': (p: ChallengeLobby) => void;
  /** Sala 1 vs 1 cerrada (el anfitrión salió o venció): al amigo. */
  'challenge:closed': (p: { code: string; reason: PartyClosedReason }) => void;
}

export type Ack<T> = (response: { ok: true; data: T } | { ok: false; code: ErrorCode }) => void;

export interface ClientToServerEvents {
  'queue:join': (p: { mode: BattleMode }, ack: Ack<{ mode: BattleMode }>) => void;
  'queue:leave': (ack: Ack<null>) => void;
  /**
   * Desafío a un amigo (sólo Arcade, protocolo 3). El anfitrión, con el código que creó en la base,
   * queda esperando; el amigo entra con el mismo código y se arma la partida (match:found). Salir de la
   * espera: queue:leave. Errores: challenge_not_found, challenge_expired, challenge_taken,
   * own_challenge, host_gone, language_mismatch, challenge_declined.
   * difficulty (opcional, como en las salas): fija el contenido del duelo; sin dato o 'auto', como
   * siempre (las unidades en común de los dos).
   */
  'challenge:host': (
    p: {
      code: string;
      difficulty?: PartyDifficulty;
      /**
       * Sala 1 vs 1 (builds nuevas): el amigo entra y se espera a challenge:start en vez de arrancar
       * sola. Sin dato (builds viejas): arranca apenas entra, como siempre.
       */
      lobby?: boolean;
    },
    ack: Ack<{ code: string }>,
  ) => void;
  'challenge:join': (p: { code: string }, ack: Ack<{ code: string }>) => void;
  /**
   * Sala 1 vs 1, sólo el anfitrión y sin partida en curso: dificultad; el idioma se vuelve a leer de
   * la base (la app lo cambia con set_friend_challenge_language antes de mandar esto).
   */
  'challenge:settings': (p: { difficulty?: PartyDifficulty }, ack: Ack<ChallengeLobby>) => void;
  /** Sala 1 vs 1: el anfitrión arranca la partida (hace falta el amigo en la sala). */
  'challenge:start': (ack: Ack<null>) => void;
  /** Sala 1 vs 1: el amigo sale de la sala (el anfitrión sale con queue:leave y la cierra). */
  'challenge:leave': (ack: Ack<null>) => void;
  /**
   * Salas (party, sólo Arcade). El anfitrión abre la sala con el código que creó en la base
   * (create_party_room, requiere Plus); los demás entran con el código; el anfitrión la arranca con
   * party:start (mínimo PARTY.minPlayers). party:leave: salir de la sala (si sale el anfitrión, se
   * cierra para todos). Errores: party_not_found, party_full, party_too_small, not_party_host,
   * plus_required.
   */
  /**
   * Con languageCode/difficulty, el anfitrión que vuelve a abrir la sala tras un reinicio del servidor
   * recupera lo que había elegido (si la sala sigue en memoria, se ignoran).
   */
  'party:host': (p: { code: string } & PartySettings, ack: Ack<PartyLobby>) => void;
  /** Sólo el anfitrión y sin partida en curso: idioma (uno con Ranked) y dificultad. */
  'party:settings': (p: PartySettings, ack: Ack<PartyLobby>) => void;
  'party:join': (p: { code: string }, ack: Ack<PartyLobby>) => void;
  'party:start': (ack: Ack<null>) => void;
  'party:leave': (ack: Ack<null>) => void;
  'match:ready': (p: { battleId: string }, ack: Ack<null>) => void;
  /** Opción elegida o, en las preguntas para escribir, el texto. El servidor corrige y puntúa. */
  'battle:answer': (
    p: { battleId: string; questionIndex: number; option?: number; text?: string },
    ack: Ack<AnswerResult>,
  ) => void;
  /**
   * Arcade: qué hizo el jugador en su desafío actual. El servidor corrige, mide el tiempo con su reloj y
   * calcula combo, Frenesí y puntos. Desafío duplicado, adelantado o vencido: stale_question.
   */
  'arcade:answer': (
    p: { battleId: string; challengeIndex: number; answer: ArcadeAnswer },
    ack: Ack<ArcadeAnswerResult>,
  ) => void;
  /** Abandono voluntario: antes de empezar cancela; en juego es derrota inmediata. */
  'battle:leave': (ack: Ack<null>) => void;
  /** Pide la foto actual (p. ej. al volver de segundo plano). */
  /**
   * Foto actual. Sin partida en curso, `finished` trae el resultado de la última si terminó hace poco
   * mientras el jugador estaba desconectado (el battle:finish se perdió): sin esto la app mostraba
   * «cancelada» aunque el ELO ya se había movido. Opcional: los clientes viejos lo ignoran.
   */
  'battle:sync': (
    ack: (
      response:
        | { ok: true; data: BattleSnapshot | null; finished?: BattleFinish }
        | { ok: false; code: ErrorCode },
    ) => void,
  ) => void;
}

/** Datos del handshake (`io(url, { auth })`). */
export interface HandshakeAuth {
  token: string;
  protocolVersion: number;
  /**
   * Fase C.8: nivel de compatibilidad curricular de la build (src/lib/clientInfo.ts, CURRICULUM_API).
   * Opcional y sin subir PROTOCOL_VERSION: las builds anteriores no lo mandan y cuentan como 0. Sólo
   * decide si el cliente puede representar la ruta que el usuario YA tiene asignada (si no, la de
   * respaldo); nunca cambia la ruta ni desbloquea nada (eso lo decide la base).
   */
  curriculumApi?: number;
  /**
   * El cliente puede mostrar el microjuego «Imagen» (shared/arcade.ts, kind 'picture'): build que lo
   * tiene y sistema con los emojis de la lista. Opcional y sin subir PROTOCOL_VERSION: las builds
   * anteriores no lo mandan y nunca lo reciben. Sólo entra si todos los humanos de la partida lo tienen.
   */
  pictures?: boolean;
}

/**
 * Nivel curricular declarado en el handshake, con la misma regla que public.parse_curriculum_api
 * (0–999, entero; también como texto de 1 a 3 dígitos). Ausente o inválido = 0, el valor seguro.
 */
export function parseCurriculumApi(raw: unknown): number {
  if (typeof raw === 'number') return Number.isInteger(raw) && raw >= 0 && raw <= 999 ? raw : 0;
  if (typeof raw === 'string' && /^[0-9]{1,3}$/.test(raw.trim())) return Number(raw.trim());
  return 0;
}
