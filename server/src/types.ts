import type { AchievementUnlock, CalibrationInfo, ErrorCode } from '../../shared/protocol';
import type { MatchOutcome } from '../../shared/ranking';
import type { ArcadeMistake, ArcadeSentence } from '../../shared/arcade';
import type { RushWord } from '../../shared/wordRush';

export interface PlayerInfo {
  userId: string;
  username: string;
  avatarId: string;
  avatarPath?: string | null;
  frameId?: string | null;
  /** Bot de shared/bots.ts: no tiene cuenta y nunca se conecta. */
  isBot?: boolean;
  /** País que ve el rival (null si no lo eligió o lo oculta). */
  country?: string | null;
  /** Nivel global de XP que ve el rival (null sin XP; los bots no tienen). */
  level?: number | null;
  languageCode: string;
  rating: number;
  gamesPlayed: number;
  /** Victorias ranked en este idioma: con 0 está sin posicionar (shared/ranking.ts: isPlaced). */
  wins?: number;
  /** Partidas de calibración contra bots que le quedan en este idioma (la base decide al empezar). */
  botCalibrationLeft?: number;
  /**
   * Puntajes de sus últimas partidas de Word Rush (protocolo 3) completas en este idioma, más nuevas
   * primero. Sólo para elegir el objetivo del bot (shared/botPacing.ts).
   */
  recentScores?: number[];
  /** Bot: puntaje al que apunta en esta partida (null o ausente = bot de siempre, por rating). */
  botTargetScore?: number | null;
  /**
   * Fase C.8: nivel curricular que declaró su cliente en el handshake (0 si no lo declaró). Sólo vive
   * en memoria; no lo lee ni lo escribe la base salvo como argumento de rush_common_unit_ids.
   */
  curriculumApi?: number;
  /**
   * El cliente puede mostrar el microjuego «Imagen» (HandshakeAuth.pictures). Sólo en memoria; ausente =
   * no (builds anteriores).
   */
  pictures?: boolean;
  /**
   * Ranked compartido (docs/RANKED_SHARED_POOL.md): curso con el que estudia este idioma
   * (public.user_course_for), p. ej. 'en-from-pt'. Decide en qué idioma ve los textos de apoyo; el
   * contenido en el idioma que se aprende es el del curso canónico para todos. Ausente o desconocido:
   * el canónico.
   */
  courseCode?: string | null;
  /**
   * Amistoso en un idioma que no estudia (sin fila en player_ratings para ese idioma): juega con el
   * rating inicial y el contenido sale por rango (no hay unidades suyas que cruzar).
   */
  outsideLanguage?: boolean;
}

/** Curso de public.courses (sólo lo que usa el servidor de partidas). */
export interface CourseInfo {
  code: string;
  targetLanguage: string;
  sourceLanguage: string;
  /** El curso canónico del idioma: de él sale el contenido de Ranked. */
  isDefault: boolean;
}

/** Un jugador humano de la partida, para calcular el vocabulario común (rush_common_unit_ids). */
export interface RushPlayer {
  userId: string;
  /** Nivel curricular de su cliente; ausente = 0. */
  curriculumApi?: number;
}

/** Lo que la base decidió al crear una partida contra un bot (start_bot_battle_v2). */
export interface BotBattleStart {
  /** true = de calibración (mueve el ELO); false = práctica, sin ELO. */
  rated: boolean;
  calibration: CalibrationInfo;
}

export interface SettlementContextRow {
  slot: number;
  userId: string | null;
  rating: number | null;
  gamesPlayed: number | null;
  /** Victorias antes de la partida (null si la cuenta se borró). */
  wins: number | null;
  matchesInWindow: number;
  /** false = la partida no mueve el ELO (bot fuera del cupo de calibración). */
  isRanked: boolean;
}

export interface SettlementPlayer {
  slot: number;
  score: number;
  correct: number;
  answered: number;
  result: MatchOutcome;
  forfeited: boolean;
  rating_before: number | null;
  games_played_before: number | null;
  rating_after: number | null;
}

export interface SettleResponse {
  duplicate: boolean;
  /** Logros recién desbloqueados por user_id. */
  achievements: Record<string, AchievementUnlock[]>;
}

/** Lo que la base dice de un desafío al anfitrión que se pone a esperar. */
export interface ChallengeHost {
  languageCode: string;
  /** Amigo invitado (desafío dirigido) o null (cualquiera con el código). */
  inviteeId: string | null;
  /** Vence (ms). */
  expiresAt: number;
}

/** Lo que la base dice de un desafío al amigo que entra con el código. */
export interface ChallengeJoin {
  hostId: string;
  languageCode: string;
}

/** Lo que la base dice de una sala (party) al anfitrión que la abre. */
export interface PartyHost {
  languageCode: string;
  /** Vence (ms). */
  expiresAt: number;
}

/** Códigos con los que la base rechaza un desafío (se le reenvían al cliente tal cual). */
export const CHALLENGE_ERRORS: readonly ErrorCode[] = [
  'party_not_found',
  'plus_required',
  'challenge_not_found',
  'challenge_expired',
  'challenge_taken',
  'own_challenge',
  'host_gone',
  'language_mismatch',
  'challenge_declined',
  'onboarding_required',
];

export class ChallengeError extends Error {
  constructor(readonly code: ErrorCode) {
    super(code);
  }
}

export class StaleRatingError extends Error {
  constructor() {
    super('stale_rating');
  }
}

/** Todo lo que el servidor lee o escribe en Supabase. En tests se reemplaza por uno en memoria. */
/** Palabra o dicho del banco de Ranked avanzado; translations por idioma de apoyo (es, pt, it, fr…). */
export interface RankedBankWordItem {
  id: string;
  level: string;
  text: string;
  translations: Readonly<Record<string, string>>;
  /** Objetos con imagen (content/ranked-bank/pictures.ts): el emoji del microjuego «Imagen». */
  emoji?: string | null;
}

/** Frase del banco de Ranked avanzado. */
export interface RankedBankSentenceItem {
  id: string;
  level: string;
  tokens: string[];
  answer: string;
  acceptedAnswers: string[];
  translations: Readonly<Record<string, string>>;
}

export interface RankedBank {
  words: RankedBankWordItem[];
  sentences: RankedBankSentenceItem[];
}

export interface BattleStore {
  /**
   * null si el usuario no existe o no completó el onboarding. Sin `languageCode`, el idioma que estudia
   * (y null si no tiene rating en él). Con `languageCode` (amistoso en el idioma que eligió el
   * anfitrión): ese idioma; sin rating ahí, juega con RATING_CONFIG.initialRating y `outsideLanguage`.
   */
  getPlayer(userId: string, languageCode?: string): Promise<PlayerInfo | null>;
  /**
   * Ranked compartido: el catálogo de cursos (public.courses). Si falla, el servidor juega como antes
   * de los cursos por idioma (un solo curso por idioma, textos canónicos).
   */
  courses(): Promise<CourseInfo[]>;
  /**
   * Palabras publicadas del idioma; con `courseCode`, sólo las de ese curso (words.course_code). Sin
   * curso, todas las del idioma (como antes de los cursos por idioma).
   */
  loadWords(languageCode: string, courseCode?: string | null): Promise<RushWord[]>;
  /**
   * Fases C.7/C.8: unidades cuyo contenido pueden usar TODOS los humanos de la partida, cada uno con el
   * nivel de su cliente (public.rush_common_unit_ids). Sin conjunto, lanza: la partida no se crea
   * (nunca «todas las palabras»). Vale para Word Rush (v2) y Arcade (v3).
   */
  rushUnits(languageCode: string, players: readonly RushPlayer[]): Promise<ReadonlySet<string>>;
  /**
   * Arcade: frases de Sentence Rush (ejercicios order_words publicados, de lecciones publicadas, del
   * curso) más el banco propio de Word Rush (Fase 5, ver wordRushBank.ts; si no se puede leer, sólo
   * las lecciones). Sólo lectura; el filtro de
   * nivel y de ambigüedad lo hace shared/arcade.ts (sentencePool).
   *
   * Con `course` (ranked compartido): sólo las lecciones de ese curso; las frases del banco, con la
   * consigna de su idioma de apoyo (word_rush_sentence_translations) si no es el canónico, y sin las
   * que no la tienen. Sin curso: como antes.
   */
  loadSentences(languageCode: string, course?: CourseInfo | null): Promise<ArcadeSentence[]>;
  /**
   * Fase 3 de la escalera: banco de Ranked avanzado (public.ranked_bank_words / _sentences, publicados):
   * palabras C1, dichos y frases de esos niveles, con la traducción a cada idioma de apoyo. Sólo Ranked
   * lo usa. Si no se puede leer, lanza: el servidor juega sin banco (lo registra).
   */
  loadRankedBank(languageCode: string): Promise<RankedBank>;
  /** protocolVersion: 2 (Word Rush) o 3 (Arcade), se guarda en battles.protocol_version. */
  startBattle(
    battleId: string,
    languageCode: string,
    player1: string,
    player2: string,
    protocolVersion: number,
  ): Promise<void>;
  /**
   * Partida contra un bot: el slot 2 queda sin usuario, con nombre y avatar del bot. Con `rated`
   * pide que sea de calibración; la base decide según el cupo que le quede al jugador.
   */
  startBotBattle(
    battleId: string,
    languageCode: string,
    player: string,
    bot: { name: string; avatarId: string; rating: number },
    rated: boolean,
    protocolVersion: number,
  ): Promise<BotBattleStart>;
  /**
   * Desafío a un amigo: el anfitrión confirma que el código es suyo y sigue vivo (y renueva seen_at).
   * Lanza ChallengeError si no.
   */
  challengeHost(code: string, hostId: string): Promise<ChallengeHost>;
  /**
   * El amigo entra con el código: mismas reglas que accept_friend_challenge (bloqueos, desafío dirigido
   * a otro, vencido, idioma), sin crear la partida. Lanza ChallengeError si no puede.
   */
  challengeJoin(code: string, guestId: string): Promise<ChallengeJoin>;
  /**
   * Sala (party): el anfitrión confirma que el código es suyo, sigue abierto y que todavía tiene Plus.
   * Lanza ChallengeError (party_not_found, plus_required) si no.
   */
  partyHost(code: string, hostId: string): Promise<PartyHost>;
  /** Guarda el amistoso (sin ELO) y lo ata al desafío (friend_challenges.battle_id). */
  startFriendlyBattle(
    battleId: string,
    code: string,
    host: string,
    guest: string,
    protocolVersion: number,
  ): Promise<void>;
  settlementContext(battleId: string): Promise<SettlementContextRow[]>;
  /** Lanza StaleRatingError si el rating cambió desde el contexto. */
  settleBattle(
    battleId: string,
    status: 'completed' | 'forfeited',
    players: SettlementPlayer[],
  ): Promise<SettleResponse>;
  cancelBattle(battleId: string): Promise<void>;
  cancelStaleBattles(olderThanSeconds: number): Promise<number>;
  /**
   * Guarda los errores de un jugador en la partida (record_battle_mistakes) para el análisis
   * post-partida. Devuelve cuántos quedaron guardados. Si falla, la partida se informa igual, sin análisis.
   */
  recordMistakes(entry: MistakesEntry): Promise<number>;
  /** Guarda lo que acertó y antes había fallado (record_battle_hits). Nadie lo espera. */
  recordHits(entry: HitsEntry): Promise<void>;
}

export interface HitsEntry extends Omit<MistakesEntry, 'mistakes'> {
  hits: Pick<ArcadeMistake, 'kind' | 'itemId'>[];
}

export interface MistakesEntry {
  userId: string;
  battleId: string;
  languageCode: string;
  /** Nombre del rival tal como lo vio el jugador (persona o bot). */
  opponentName: string | null;
  mistakes: ArcadeMistake[];
}

/** Verifica el JWT de Supabase y devuelve el user id, o null si no es válido. */
export type VerifyToken = (token: string) => Promise<string | null>;

export interface Logger {
  info(message: string, data?: Record<string, unknown>): void;
  warn(message: string, data?: Record<string, unknown>): void;
  error(message: string, data?: Record<string, unknown>): void;
}

export const consoleLogger: Logger = {
  info: (message, data) => console.log(JSON.stringify({ level: 'info', message, ...data })),
  warn: (message, data) => console.warn(JSON.stringify({ level: 'warn', message, ...data })),
  error: (message, data) => console.error(JSON.stringify({ level: 'error', message, ...data })),
};

export const silentLogger: Logger = { info: () => {}, warn: () => {}, error: () => {} };
