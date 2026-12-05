import type {
  AchievementUnlock,
  CalibrationInfo,
  MatchRating,
  PlayerResult,
} from '../../shared/protocol';
import { computeRatingChange, isPlaced } from '../../shared/ranking';
import { classifyError, retryDelayMs, withinBudget } from '../../shared/retryPolicy';
import { decideOutcomes } from '../../shared/wordRush';
import type { Battle } from './battle';
import { StaleRatingError, type BattleStore, type SettlementPlayer } from './types';

export interface SettledBattle {
  players: PlayerResult[];
  achievements: Record<string, AchievementUnlock[]>;
  duplicate: boolean;
  /** Si movió el ELO (competitiva o calibración) o fue práctica. */
  rating: MatchRating;
  calibration: CalibrationInfo | null;
}

/**
 * Decide el resultado, calcula el ELO con shared/ranking.ts y lo escribe con settle_battle.
 * Si otro proceso cambió un rating entre la lectura y la escritura, la base lo rechaza entero
 * (stale_rating) y se recalcula con datos frescos. Lo que no mueve el ELO (práctica sola o contra
 * bot) no se guarda; un bot fuera del cupo de calibración se cierra sin rating.
 */
/**
 * ¿Reintentar la liquidación? Política común (shared/retryPolicy.ts): red, timeout, PGRST000–003,
 * deadlock y serialización sí; sobrecarga de la base (57014, 53300, 53200) una sola vez; negocio, datos,
 * permisos y JWT nunca. Repetir settle_battle es seguro: bloquea la fila de la partida y, si ya estaba
 * cerrada, devuelve duplicate (el resultado se informa igual, sin variación de ELO).
 */
export function isTransientDbError(err: unknown): boolean {
  if (err instanceof StaleRatingError) return false;
  const kind = classifyError(err);
  return kind === 'transient' || kind === 'overload';
}

/** Presupuesto total de la liquidación (además del tope de intentos): un pico no deja partidas colgadas. */
export const SETTLE_RETRY_BUDGET_MS = 20_000;

/** Espera antes del reintento n (1, 2…) por error pasajero: 0,5 s, 1 s, 2 s, tope 4 s; sobrecarga ≥ 4 s. */
export const transientBackoffMs = (
  attempt: number,
  error?: unknown,
  random: () => number = Math.random,
) => retryDelayMs(attempt - 1, error, { baseMs: 500, capMs: 4_000 }, random);

export async function settleBattle(
  store: BattleStore,
  battle: Battle,
  status: 'completed' | 'forfeited',
  maxAttempts = 3,
  options: {
    maxTransientAttempts?: number;
    sleep?: (ms: number) => Promise<void>;
    budgetMs?: number;
    now?: () => number;
  } = {},
): Promise<SettledBattle> {
  const maxTransient = options.maxTransientAttempts ?? 4;
  const budgetMs = options.budgetMs ?? SETTLE_RETRY_BUDGET_MS;
  const now = options.now ?? Date.now;
  const startedAt = now();
  let overloadFailures = 0;
  /** ¿Otro intento? Tope por clase de error (sobrecarga: 1) y presupuesto total de tiempo. */
  const retryAfter = async (err: unknown): Promise<boolean> => {
    if (!isTransientDbError(err)) return false;
    if (classifyError(err) === 'overload') {
      if (++overloadFailures > 1) return false;
    } else if (++transientFailures >= maxTransient) return false;
    const delay = transientBackoffMs(transientFailures + overloadFailures, err);
    if (!withinBudget(startedAt, delay, budgetMs, now())) return false;
    await sleep(delay);
    return true;
  };
  const sleep = options.sleep ?? ((ms: number) => new Promise<void>((r) => setTimeout(r, ms)));
  let transientFailures = 0;
  const lines = battle.finalLines();

  // Práctica (sola o contra un bot): no se guarda nada. El amistoso sí (sin ELO: la base lo guardó
  // como no ranked y settle_battle sólo escribe el resultado).
  // Sala (party): tampoco se guarda (el ranking lo arma server.ts con partyRanking).
  if (battle.mode === 'practice' || battle.mode === 'bot_practice' || battle.mode === 'party') {
    const outcomes = lines.length === 2 ? decideOutcomes(lines[0]!, lines[1]!) : null;
    return {
      duplicate: false,
      achievements: {},
      rating: 'unrated',
      calibration: null,
      players: lines.map((l, i) => ({
        slot: l.slot,
        username: l.info.username,
        isBot: l.info.isBot ?? false,
        score: l.score,
        correct: l.correct,
        answered: l.answered,
        outcome: outcomes ? outcomes[i]! : null,
        forfeited: l.forfeited,
        ratingBefore: null,
        ratingAfter: null,
        ...(l.arcade ? { arcade: l.arcade } : {}),
      })),
    };
  }

  const outcomes = decideOutcomes(lines[0]!, lines[1]!);

  for (let attempt = 1; ; attempt++) {
    let context: Awaited<ReturnType<BattleStore['settlementContext']>>;
    try {
      context = await store.settlementContext(battle.id);
    } catch (err) {
      if (await retryAfter(err)) {
        attempt--;
        continue;
      }
      throw err;
    }
    const bySlot = (slot: number) => context.find((c) => c.slot === slot);
    // La base manda: una partida contra bot fuera del cupo quedó guardada como no ranked.
    const rated = context.every((c) => c.isRanked) && battle.rating !== 'unrated';

    const players: SettlementPlayer[] = lines.map((line, i) => {
      const me = bySlot(line.slot);
      const opponent = bySlot(line.slot === 1 ? 2 : 1);
      // El bot no tiene fila de rating: su rating es el que se le asignó al crear la partida.
      const opponentLine = lines.find((l) => l.slot !== line.slot)!;
      const opponentRating =
        opponent?.rating ?? (opponentLine.info.isBot ? opponentLine.info.rating : null);
      const outcome = outcomes[i]!;
      const base = {
        slot: line.slot,
        score: line.score,
        correct: line.correct,
        answered: line.answered,
        result: outcome,
        forfeited: line.forfeited,
      };
      // Sin ELO, o cuenta borrada durante la partida: queda sin rating.
      if (!rated || !me?.userId || me.rating === null || me.gamesPlayed === null) {
        return { ...base, rating_before: null, games_played_before: null, rating_after: null };
      }
      const change = computeRatingChange({
        rating: me.rating,
        opponentRating: opponentRating ?? me.rating,
        outcome,
        // Sin posicionar (0 victorias), perder o empatar no mueve el rating.
        placed: isPlaced({ wins: me.wins ?? 0 }),
        matchesAgainstOpponentInWindow: me.matchesInWindow,
      });
      return {
        ...base,
        rating_before: me.rating,
        games_played_before: me.gamesPlayed,
        rating_after: change.after,
      };
    });

    try {
      const response = await store.settleBattle(battle.id, status, players);
      // Ya estaba liquidada: este cálculo salió de un contexto posterior y la base no lo aplicó.
      // No se muestra ninguna variación de ELO (sería ficticia).
      const shownRating = !response.duplicate;
      return {
        duplicate: response.duplicate,
        achievements: response.achievements,
        rating: rated ? battle.rating : 'unrated',
        calibration: rated ? battle.calibration : null,
        players: players.map((p, i) => ({
          slot: p.slot,
          username: lines[i]!.info.username,
          isBot: lines[i]!.info.isBot ?? false,
          score: p.score,
          correct: p.correct,
          answered: p.answered,
          outcome: p.result,
          forfeited: p.forfeited,
          ratingBefore: shownRating ? p.rating_before : null,
          ratingAfter: shownRating ? p.rating_after : null,
          placedBefore:
            rated && shownRating ? isPlaced({ wins: bySlot(p.slot)?.wins ?? 0 }) : undefined,
          // Sólo para mostrar: la base guarda puntos, aciertos y respuestas como siempre.
          ...(lines[i]!.arcade ? { arcade: lines[i]!.arcade } : {}),
        })),
      };
    } catch (err) {
      if (err instanceof StaleRatingError && attempt < maxAttempts) continue;
      // Red o base momentáneamente caída: antes se cancelaba la partida al primer fallo (y si el
      // commit sí había llegado, el jugador veía «cancelada» con el ELO ya movido).
      if (await retryAfter(err)) {
        attempt--;
        continue;
      }
      throw err;
    }
  }
}
