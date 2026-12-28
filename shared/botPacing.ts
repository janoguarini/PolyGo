/**
 * Rival de práctica a la altura de lo que el jugador realmente hace (Word Rush, motor Arcade).
 *
 * El bot de siempre (botArcadeMove) juega según el RATING: con poco ELO juega flojo. Pero un jugador
 * nuevo tiene poco ELO aunque juegue bien, y en el modo de 60 s con combos la diferencia se multiplica
 * (8000 a 900). Acá el bot apunta a un PUNTAJE: la mediana de las últimas partidas del jugador, ajustada
 * por su rango (en Bronce un 35 % menos; cada rango, más exigente) y con variación entre partidas, y
 * regula precisión y ritmo durante la partida para terminar cerca de ese objetivo. No mira al rival:
 * sólo su propio puntaje contra su propio plan. En Oro hay además un piso (tierFloorScore) y desde Platino
 * el bot apunta al 100 % del puntaje del jugador con un tope por rango (tierCapScore): nunca pide más de
 * lo que el jugador hace, y quien juega mejor que su rango gana más de la mitad y sube.
 *
 * Sin historial suficiente (las primeras partidas), botTargetScore devuelve el piso del rango o, si no
 * tiene, null y se usa el bot de siempre. Ver BOT_PACING y server/test/botPacing.test.ts.
 */
import { KIND_RULES, type ArcadeRules, type ChallengeKind } from './arcade';
import { BOT_CONFIG } from './bots';
import { getRank, type TierId } from './ranking';

export const BOT_PACING = {
  /** Partidas recientes (Word Rush completas, en este idioma) que se miran. */
  historySize: 10,
  /** Con menos que esto no hay objetivo: se usa el bot de siempre. */
  minHistory: 2,
  /**
   * El objetivo es la mediana × el factor del rango del jugador. Bronce y Plata son para motivarse y
   * llegar a Oro: el rival apunta bien por debajo de tu nivel (2026-12-27, con partidas reales: con
   * 0,87 y 0,92 se ganaba el 71 % y el 57 %, porque el puntaje de una persona varía 28–42 % entre
   * partidas, no 12 %). Desde Platino, 100 % y nunca más: si no, el rival siempre pediría superarse. Lo
   * que endurece los rangos altos es el ELO (TIERS). Ver server/test/botPacing.test.ts.
   */
  targetFactorByTier: {
    bronze: 0.65,
    silver: 0.7,
    gold: 0.85,
    platinum: 1,
    emerald: 1,
    diamond: 1,
    master: 1,
    grandmaster: 1,
  } as Readonly<Record<TierId, number>>,
  /**
   * Subida gradual en las primeras partidas con objetivo: factor máximo según cuántas partidas hay en
   * el historial (2 → la tercera partida, 3 → la cuarta). Sin esto se pasa de golpe del bot de siempre,
   * que casi no suma, a uno del nivel del jugador. No toca el piso de Oro (tierFloorScore).
   */
  rampFactorByHistory: { 2: 0.45, 3: 0.55 } as Readonly<Record<number, number>>,
  /**
   * Piso en Oro: el rival nunca apunta por debajo de esto. Sin el piso, si un A1 llega a Oro y su puntaje
   * cae con el contenido difícil, el bot baja con él y vuelve a dejarlo ganar.
   */
  tierFloorScore: { gold: 5_500 } as Readonly<Partial<Record<TierId, number>>>,
  /**
   * Tope desde Platino: el rival apunta a min(mediana del jugador, tope). Quien está por debajo se
   * enfrenta a un igual (gana ~50 % y, con el ELO de esos rangos, no se sostiene); quien está por encima
   * gana más. Sin tope todos ganarían la mitad y nadie pasaría de Platino, juegue como juegue.
   *
   * Elegidos por el dueño (2026-12-28) con los puntajes reales de Plata (medianas de 5.000 a 16.300, casi
   * nadie pasa de 20.000). Revisar cuando haya partidas en Oro y Platino.
   */
  tierCapScore: {
    platinum: 12_500,
    emerald: 13_500,
    diamond: 15_000,
    master: 16_000,
    grandmaster: 18_000,
  } as Readonly<Partial<Record<TierId, number>>>,
  /** Variación del objetivo entre partidas (log-normal): unas veces el rival está mejor, otras peor. */
  targetSpread: 0.15,
  /** Precisión cuando va justo en su plan, y sus límites. */
  baseAccuracy: 0.85,
  minAccuracy: 0.45,
  maxAccuracy: 0.98,
  /** Cuánto corrige precisión y ritmo por cada unidad de desvío del plan. */
  accuracyGain: 0.14,
  speedGain: 0.4,
  /**
   * El desvío se mide en fracciones del objetivo (gapScale). Atrás satura en gapClamp; adelante puede
   * frenar más (aheadClamp), porque con combos un buen arranque se dispara.
   */
  gapScale: 0.1,
  gapClamp: 1.5,
  aheadClamp: 5,
  /**
   * Ritmo y precisión de base según el objetivo: calibrados para paceRef; con objetivos más bajos va
   * más lento ((paceRef / objetivo) ^ paceExponent, hasta slowMax veces) y se equivoca más
   * (accuracyPerHalving menos por cada mitad).
   */
  paceRef: 9_000,
  paceExponent: 0.7,
  slowMax: 4,
  fastMax: 0.75,
  accuracyPerHalving: 0.08,
  /** Mira un poco adelante para corregir antes de quedar lejos. */
  lookaheadMs: 1_500,
  /** Tiempo medio por formato cuando va en su plan (ms). */
  baseMs: {
    swipe: 1_350,
    connect: 1_150,
    audio: 1_900,
    sentence: 4_200,
    picture: 1_600,
    // `satisfies` y no `as`: si se agrega un formato sin su tiempo, no compila (sin tiempo, la demora
    // da NaN y el bot responde al instante).
  } satisfies Readonly<Record<ChallengeKind, number>>,
  /** Dispersión log-normal de cada tiempo. */
  timeSpread: 0.25,
} as const;

export type BotPacingConfig = typeof BOT_PACING;

/** Normal estándar a partir de dos uniformes (Box-Muller). */
function gaussian(random: () => number): number {
  const u = Math.max(random(), 1e-9);
  const v = random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

const clamp = (x: number, min: number, max: number) => Math.min(max, Math.max(min, x));

/**
 * Puntaje objetivo del bot para esta partida, a partir de los puntajes recientes del jugador (más
 * nuevos primero): mediana × factor del rango, entre el piso y el tope del rango, con variación. Sin historial
 * suficiente: el piso del rango si lo tiene, si no null (bot de siempre).
 */
export function botTargetScore(
  recentScores: readonly number[] | null | undefined,
  /** Rating del jugador en este idioma: su rango decide qué tan exigente es el rival. */
  playerRating: number,
  random: () => number,
  config: BotPacingConfig = BOT_PACING,
): number | null {
  const scores = (recentScores ?? [])
    .filter((n) => Number.isFinite(n) && n > 0)
    .slice(0, config.historySize);
  const tierId = getRank(playerRating).tier.id;
  const floor = config.tierFloorScore[tierId] ?? 0;
  const cap = config.tierCapScore[tierId] ?? Infinity;
  let base: number;
  if (scores.length < config.minHistory) {
    if (floor <= 0) return null;
    base = floor;
  } else {
    const sorted = [...scores].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    const median = sorted.length % 2 === 1 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
    const factor = Math.min(
      config.targetFactorByTier[tierId],
      config.rampFactorByHistory[scores.length] ?? Infinity,
    );
    base = Math.min(Math.max(median * factor, floor), cap);
  }
  const spread = Math.exp(config.targetSpread * gaussian(random));
  return Math.max(1, Math.round(base * spread));
}

/**
 * Qué fracción del puntaje final se espera tener a los `elapsedMs`: ritmo parejo, y el doble en el
 * Frenesí (los últimos frenzyMs valen frenzyMultiplier).
 */
export function expectedScoreFraction(
  elapsedMs: number,
  rules: Pick<ArcadeRules, 'durationMs' | 'frenzyMs' | 'frenzyMultiplier'>,
): number {
  const normal = rules.durationMs - rules.frenzyMs;
  const total = normal + rules.frenzyMs * rules.frenzyMultiplier;
  const t = clamp(elapsedMs, 0, rules.durationMs);
  const done = t <= normal ? t : normal + (t - normal) * rules.frenzyMultiplier;
  return total > 0 ? done / total : 1;
}

/** La próxima jugada del bot con objetivo: si acierta y cuánto tarda. */
export function pacedBotMove(
  input: {
    target: number;
    score: number;
    elapsedMs: number;
    kind: ChallengeKind;
    rules: Pick<ArcadeRules, 'durationMs' | 'frenzyMs' | 'frenzyMultiplier'>;
    random: () => number;
  },
  config: BotPacingConfig = BOT_PACING,
): { correct: boolean; delayMs: number } {
  const { target, score, elapsedMs, kind, rules, random } = input;
  const expected = target * expectedScoreFraction(elapsedMs + config.lookaheadMs, rules);
  // > 0: va atrás de su plan (acelera y se concentra); < 0: va adelante (afloja).
  const gap = clamp(
    (expected - score) / Math.max(1, target * config.gapScale),
    -config.aheadClamp,
    config.gapClamp,
  );
  // Base según el objetivo: un rival de 1500 puntos no juega al ritmo de uno de 9000.
  const ratio = config.paceRef / Math.max(1, target);
  const slow = clamp(Math.pow(ratio, config.paceExponent), config.fastMax, config.slowMax);
  const baseAccuracy =
    config.baseAccuracy - config.accuracyPerHalving * Math.max(0, Math.log2(ratio));
  const accuracy = clamp(
    baseAccuracy + config.accuracyGain * gap,
    config.minAccuracy,
    config.maxAccuracy,
  );
  const correct = random() < accuracy;
  const delay =
    config.baseMs[kind] *
    slow *
    Math.exp(-config.speedGain * gap) *
    Math.exp(config.timeSpread * gaussian(random));
  // Nunca más rápido que lo que se acepta de una persona (mismo piso que botArcadeMove).
  const min = Math.max(KIND_RULES[kind].minMs + 150, 350);
  return { correct, delayMs: Math.round(Math.min(BOT_CONFIG.maxMs, Math.max(min, delay))) };
}
