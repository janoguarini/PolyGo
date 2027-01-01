import { achievementTitleFromEs } from '@/features/profile/strings';
import { getInterfaceLanguage, getStrings } from '@/i18n';

import { rankLabel } from '../format';
import { daysAgo, type FeedRow } from './feed';
import { friendFeedStrings } from './strings';

/** «30 días de racha», «Subió a Oro III», «Campeón», «20 victorias». */
export function feedLine(e: FeedRow): string {
  const t = getStrings(friendFeedStrings);
  switch (e.kind) {
    case 'streak':
      return t.streak(e.value ?? 0);
    case 'rank_up':
      return t.rank(rankLabel(e.value2 ?? 0));
    case 'achievement':
      // El nombre viene de la base en español.
      return achievementTitleFromEs(e.label ?? '', getInterfaceLanguage());
    case 'wins_week':
      return t.wins(e.value ?? 0);
    case 'lessons_week':
      return t.lessons(e.value ?? 0);
  }
}

/** «hoy», «esta semana», «5 h». */
export function feedWhen(e: FeedRow, now: number): string {
  const t = getStrings(friendFeedStrings);
  if (e.kind === 'wins_week' || e.kind === 'lessons_week') return t.thisWeek;
  if (e.kind === 'streak') {
    const days = daysAgo(e.happenedAt, now);
    return days === 0 ? t.today : days === 1 ? t.yesterday : t.shortDays(days);
  }
  const minutes = Math.max(1, Math.floor((now - Date.parse(e.happenedAt)) / 60_000));
  if (minutes < 60) return t.shortMinutes(minutes);
  const hours = Math.floor(minutes / 60);
  return hours < 24 ? t.shortHours(hours) : t.shortDays(Math.floor(hours / 24));
}
