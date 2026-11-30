import { MATCHMAKING } from '../../shared/protocol';
import { TIERS, getRank } from '../../shared/ranking';

export interface QueueEntry {
  userId: string;
  languageCode: string;
  rating: number;
  joinedAt: number;
  /** Versión de protocolo (2 Word Rush, 3 Arcade): nunca se emparejan versiones distintas. Sin dato = 2. */
  protocolVersion?: number;
}

/** Posición del rango (tier) del rating en TIERS: Bronce 0, Plata 1, Oro 2… */
export function tierIndex(rating: number): number {
  const id = getRank(rating).tier.id;
  return TIERS.findIndex((t) => t.id === id);
}

/**
 * Cola ranked por idioma y versión de protocolo (Word Rush y Arcade no se mezclan), emparejada por
 * RANGO (MATCHMAKING en shared/protocol.ts):
 * - Al entrar, sólo rivales del mismo rango.
 * - Cada `widenEveryMs` de espera se acepta un rango más de distancia, hasta `maxTierDistance`
 *   (1: Plata con Bronce u Oro). Vale la búsqueda más amplia de los dos: quien ya esperó puede recibir
 *   a alguien del rango vecino que recién entra.
 * - Entre los candidatos se prefiere el rango más parecido y, empatado, el ELO más cercano.
 * - Los que más esperan eligen primero.
 */
export class Matchmaker {
  private entries = new Map<string, QueueEntry>();

  constructor(private readonly config: typeof MATCHMAKING = MATCHMAKING) {}

  join(entry: QueueEntry): void {
    // Reentrar no reinicia la espera.
    const existing = this.entries.get(entry.userId);
    this.entries.set(entry.userId, existing ? { ...entry, joinedAt: existing.joinedAt } : entry);
  }

  leave(userId: string): boolean {
    return this.entries.delete(userId);
  }

  get(userId: string): QueueEntry | undefined {
    return this.entries.get(userId);
  }

  get size(): number {
    return this.entries.size;
  }

  /** Cuántos rangos de distancia acepta hoy la búsqueda de este jugador (0 = sólo el suyo). */
  windowFor(entry: QueueEntry, now: number): number {
    const steps = Math.floor(Math.max(0, now - entry.joinedAt) / this.config.widenEveryMs);
    return Math.min(this.config.maxTierDistance, steps);
  }

  /** Empareja a los que más esperan primero con el rival más parecido. Saca de la cola a los emparejados. */
  takePairs(now: number): [QueueEntry, QueueEntry][] {
    const waiting = [...this.entries.values()].sort((a, b) => a.joinedAt - b.joinedAt);
    const tierOf = new Map(waiting.map((e) => [e.userId, tierIndex(e.rating)]));
    const taken = new Set<string>();
    const pairs: [QueueEntry, QueueEntry][] = [];

    for (const a of waiting) {
      if (taken.has(a.userId)) continue;
      let best: QueueEntry | null = null;
      let bestTier = Infinity;
      let bestDiff = Infinity;
      for (const b of waiting) {
        if (
          b.userId === a.userId ||
          taken.has(b.userId) ||
          b.languageCode !== a.languageCode ||
          (b.protocolVersion ?? 2) !== (a.protocolVersion ?? 2)
        )
          continue;
        const tierGap = Math.abs(tierOf.get(a.userId)! - tierOf.get(b.userId)!);
        if (tierGap > Math.max(this.windowFor(a, now), this.windowFor(b, now))) continue;
        const diff = Math.abs(a.rating - b.rating);
        if (tierGap < bestTier || (tierGap === bestTier && diff < bestDiff)) {
          best = b;
          bestTier = tierGap;
          bestDiff = diff;
        }
      }
      if (best) {
        taken.add(a.userId);
        taken.add(best.userId);
        pairs.push([a, best]);
      }
    }

    for (const id of taken) this.entries.delete(id);
    return pairs;
  }

  /**
   * Saca de la cola a quienes esperan hace al menos `waitMs` (para emparejarlos con un bot).
   * `eligible` filtra quiénes pueden jugar contra un bot (p. ej. con cupo de calibración).
   */
  takeWaitingLongerThan(
    waitMs: number,
    now: number,
    eligible: (entry: QueueEntry) => boolean = () => true,
  ): QueueEntry[] {
    const expired = [...this.entries.values()].filter(
      (e) => now - e.joinedAt >= waitMs && eligible(e),
    );
    for (const e of expired) this.entries.delete(e.userId);
    return expired;
  }
}
