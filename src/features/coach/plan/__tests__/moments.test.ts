import { getStrings } from '@/i18n';
import { coachMomentsStrings } from '@/i18n/screens/coachMoments';

import type { CoachHomeOn } from '../api';
import { learnCardReady, MAX_IGNORED, noticeAllowed, noticeApplies, wordReason } from '../moments';

const home = (over: { to_train?: number; done?: boolean; week?: number; status?: string } = {}) =>
  ({
    enabled: true,
    supported: true,
    counts: { to_train: over.to_train ?? 0 },
    today: { status: over.status ?? 'ready', day: 1 },
    plan: { week: over.week ?? 1, days: [{ day: 1, done_on: over.done ? '2026-12-28' : null }] },
  }) as unknown as CoachHomeOn;

describe('tarjeta en Aprender', () => {
  it('desde la segunda lección, con 3 errores o con el plan empezado', () => {
    expect(learnCardReady(home(), 1)).toBe(false);
    expect(learnCardReady(home(), 2)).toBe(true);
    expect(learnCardReady(home({ to_train: 3 }), 1)).toBe(true);
    expect(learnCardReady(home({ done: true }), 1)).toBe(true);
    expect(learnCardReady({ ...home(), plan: null }, 9)).toBe(false);
  });
});

describe('aviso en el resultado de una lección', () => {
  it('con 3 errores y sin el día 1; bloqueado o ya empezado, no', () => {
    expect(noticeApplies(home({ to_train: 3 }))).toBe(true);
    expect(noticeApplies(home({ to_train: 2 }))).toBe(false);
    expect(noticeApplies(home({ to_train: 9, done: true }))).toBe(false);
    expect(noticeApplies(home({ to_train: 9, week: 2 }))).toBe(false);
    expect(noticeApplies(home({ to_train: 9, status: 'locked' }))).toBe(false);
    expect(noticeApplies(null)).toBe(false);
  });

  it('una vez por día, y después de 3 veces nunca más', () => {
    expect(noticeAllowed({ day: null, ignored: 0 }, '2026-12-28')).toBe(true);
    expect(noticeAllowed({ day: '2026-12-28', ignored: 1 }, '2026-12-28')).toBe(false);
    expect(noticeAllowed({ day: '2026-12-27', ignored: 2 }, '2026-12-28')).toBe(true);
    expect(noticeAllowed({ day: '2026-12-27', ignored: MAX_IGNORED }, '2026-12-28')).toBe(false);
  });
});

describe('de dónde salió la palabra del día', () => {
  const t = getStrings(coachMomentsStrings);
  const base = { opponent: 'Lucas', lesson: null, given: 'jueves' };
  it('sólo cuenta lo que pasó', () => {
    expect(wordReason(t, { reason: { ...base, origin: 'ranked' }, seen: true })).toBe(
      'Contra Lucas elegiste «jueves»',
    );
    expect(wordReason(t, { reason: { ...base, origin: 'ranked', given: null }, seen: true })).toBe(
      'Se te escapó contra Lucas',
    );
    expect(wordReason(t, { reason: null, seen: false })).toBe('Palabra nueva para ti');
    expect(wordReason(t, { reason: null, seen: true })).toBeNull();
  });
});
