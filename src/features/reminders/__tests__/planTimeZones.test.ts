import { __setInterfaceLanguageForTests } from '@/i18n';

import { planAvisos, type PlanInput } from '../plan';
import { EMPTY_TRACK } from '../pushTrack';

jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));
jest.mock('@/lib/secureStorage', () => ({ deviceStorage: {} }));

/**
 * Cambio de hora y de zona. La zona es la del proceso, así que para probar otra se corre así:
 * `TZ=America/Santiago npx jest planTimeZones` (también Europe/Madrid, America/New_York, Asia/Tokyo).
 */
const input = (now: Date): PlanInput => ({
  now,
  prefs: { enabled: true, hour: 18, minute: 0, chosen: true },
  streakDays: 12,
  activeToday: false,
  streakFreezes: 0,
  freezePending: 0,
  practiceTimes: [],
  track: EMPTY_TRACK,
  os: 'ios',
  lastMoment: true,
  ctx: {
    streakDays: 12,
    activeToday: false,
    missionLeft: null,
    chestReady: false,
    rankGap: null,
    nextLesson: 'Saludos',
    wordOfDay: null,
    coachItem: null,
    language: { name: 'inglés', flag: '🇺🇸' },
    neverPracticed: false,
    signedUpAt: 0,
    energyFullAt: null,
    energyMax: 5,
    lastRanked: null,
    prefersRanked: false,
    nextLessonId: 'l1',
    words: ['window', 'bread', 'river'].map((text, i) => ({ id: `w${i}`, text, day: null })),
  },
});
const key = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

beforeEach(() => __setInterfaceLanguageForTests('es'));

it('los 366 días del año, con o sin cambio de hora: mismos días, a la hora local elegida', () => {
  const shape = (from: Date) =>
    planAvisos(input(from)).map((n) => {
      const day = Array.from({ length: 32 }, (_, i) => i).find(
        (i) =>
          key(new Date(from.getFullYear(), from.getMonth(), from.getDate() + i, 12)) ===
          key(n.date),
      );
      return `${day} ${n.date.getHours()}:${n.date.getMinutes()} ${n.type}`;
    });
  const expected = shape(new Date(2028, 0, 1, 10));
  expect(expected[0]).toMatch(/^0 18:0 streak$/);
  for (let i = 0; i < 366; i++) expect(shape(new Date(2028, 0, 1 + i, 10))).toEqual(expected);
});
