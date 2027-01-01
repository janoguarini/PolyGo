import { getRankLabelForRating } from '@/features/ranked/strings';
import { getStrings } from '@/i18n';

import type { FriendEntry } from './api';
import { friendsFormatStrings } from './strings';

/** "Oro II" / "Gold II", según el idioma de la interfaz. */
export function rankLabel(rating: number): string {
  return getRankLabelForRating(rating);
}

/** Liga para mostrar: "Oro II", "Sin posicionar" o "Sin rango". */
export function leagueLabel(rating: number | null, placed: boolean): string {
  const t = getStrings(friendsFormatStrings);
  if (rating === null) return t.unranked;
  if (!placed) return t.unplaced;
  return rankLabel(rating);
}

/** "En línea", "Hace 5 min", "Hace 3 h", "Hace 2 días" o "Desconectado". */
export function presenceLabel(friend: Pick<FriendEntry, 'online' | 'lastSeenAt'>, now: number) {
  const t = getStrings(friendsFormatStrings);
  if (friend.online) return t.online;
  if (!friend.lastSeenAt) return t.offline;
  const minutes = Math.max(1, Math.floor((now - new Date(friend.lastSeenAt).getTime()) / 60_000));
  if (minutes < 60) return t.seenMinutes(minutes);
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return t.seenHours(hours);
  const days = Math.floor(hours / 24);
  return t.seenDays(days);
}

/** "Termina en 3 días" / "Termina en 5 h" para los retos semanales. */
export function endsInLabel(endsAt: number, now: number): string {
  const t = getStrings(friendsFormatStrings);
  const hours = Math.max(0, Math.floor((endsAt - now) / 3_600_000));
  if (hours >= 48) return t.endsInDays(Math.floor(hours / 24));
  if (hours >= 1) return t.endsInHours(hours);
  return t.endsSoon;
}

/** Amigos ordenados: en línea primero, después posicionados por ELO, después por nombre. */
export function sortFriends(friends: FriendEntry[]): FriendEntry[] {
  return [...friends].sort(
    (a, b) =>
      Number(b.online) - Number(a.online) ||
      Number(b.placed) - Number(a.placed) ||
      (b.rating ?? 0) - (a.rating ?? 0) ||
      a.username.localeCompare(b.username),
  );
}
