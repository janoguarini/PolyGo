import { getRank } from '@shared/ranking';

import { isRetiredTitle } from '@/features/profile/families';

import type { FriendActivity } from '../social';

/** Lo que logró un amigo. Sin `eventKey` no se felicita: base sin la función, o con el interruptor apagado. */
export interface FeedEvent extends FriendActivity {
  eventKey: string | null;
  cheered: boolean;
  thanked: boolean;
}

/** Lo que se muestra, de más a menos importante. Los repasos y las amistades nuevas no salen. */
const KINDS = ['streak', 'rank_up', 'achievement', 'wins_week', 'lessons_week'] as const;
export type FeedKind = (typeof KINDS)[number];
export type FeedRow = FeedEvent & { kind: FeedKind };

const DAY_MS = 86_400_000;

/**
 * Cuándo fue, para comparar. La racha trae sólo el día (las 00:00 UTC): cuenta como el final de ese día, así
 * le gana a lo del mismo día y, ya felicitada, no la saca de la fila algo anterior.
 */
const time = (e: FeedEvent): number => {
  const at = Date.parse(e.happenedAt);
  return e.kind === 'streak' ? (Math.floor(at / DAY_MS) + 1) * DAY_MS - 1 : at;
};

/** Cruzar 100 puntos no siempre cambia el rango que se ve: eso no es una subida. */
const isShown = (e: FeedEvent): e is FeedRow => {
  if (!(KINDS as readonly string[]).includes(e.kind)) return false;
  if (e.kind === 'achievement') return Boolean(e.label) && !isRetiredTitle(e.label!);
  if (e.value === null) return false;
  if (e.kind !== 'rank_up') return true;
  return e.value2 !== null && getRank(e.value).label !== getRank(e.value2).label;
};

const newest = (a: FeedRow, b: FeedRow) => time(b) - time(a);
const byImportance = (a: FeedRow, b: FeedRow) =>
  KINDS.indexOf(a.kind) - KINDS.indexOf(b.kind) || newest(a, b);

function pick(events: FeedRow[]): FeedRow {
  const cheered = events.filter((e) => e.cheered).sort(newest)[0];
  if (!cheered) return [...events].sort(byImportance)[0]!;
  const since = events.filter((e) => !e.cheered && time(e) > time(cheered));
  return since.sort(byImportance)[0] ?? cheered;
}

/**
 * Una fila por amigo: lo más importante que logró o, si ya lo felicité, eso mismo hasta que logre algo más
 * nuevo. Entre amigos, lo más reciente primero. `held`: lo que felicité en esta visita, que no se mueve.
 */
export function feedRows(
  events: readonly FeedEvent[],
  held: ReadonlyMap<string, FeedRow> = new Map(),
): FeedRow[] {
  const friends = new Map<string, FeedRow[]>();
  for (const e of events) {
    if (!isShown(e)) continue;
    friends.set(e.userId, [...(friends.get(e.userId) ?? []), e]);
  }
  for (const userId of held.keys()) if (!friends.has(userId)) friends.set(userId, []);
  return [...friends]
    .map(([userId, own]) => {
      const mine = held.get(userId);
      if (!mine) return pick(own);
      const fresh = own.find((e) => e.eventKey === mine.eventKey);
      return { ...mine, cheered: true, thanked: fresh?.thanked ?? mine.thanked };
    })
    .sort((a, b) => newest(a, b) || a.username.localeCompare(b.username));
}

/** Cuántos días pasaron entre el día (UTC) del logro y el día de quien mira. */
export function daysAgo(iso: string, now: number): number {
  const local = new Date(now);
  const today = Date.UTC(local.getFullYear(), local.getMonth(), local.getDate());
  return Math.max(0, Math.round(today / DAY_MS) - Math.floor(Date.parse(iso) / DAY_MS));
}
