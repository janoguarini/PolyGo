import { getStrings } from '@/i18n';
import { coachMomentsStrings } from '@/i18n/screens/coachMoments';

import type { CoachHomeOn } from '../api';
import {
  cardHidden,
  closeCard,
  learnCardReady,
  MAX_IGNORED,
  noticeAllowed,
  noticeApplies,
  wordReason,
} from '../moments';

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

  it('sólo si hoy hay algo para hacer', () => {
    expect(learnCardReady(home({ to_train: 9, status: 'done' }), 9)).toBe(false);
    expect(learnCardReady(home({ to_train: 9, status: 'locked' }), 9)).toBe(false);
  });

  it('cerrada: vuelve al día siguiente', () => {
    const never = { day: null, paused: false };
    expect(cardHidden(never, '2026-12-29')).toBe(false);
    const once = closeCard(never, '2026-12-29');
    expect(once.paused).toBe(false);
    expect(cardHidden(once, '2026-12-29')).toBe(true);
    expect(cardHidden(once, '2026-12-30')).toBe(false);
  });

  it('cerrada dos días seguidos (también de un año al otro): 7 días sin verla', () => {
    const twice = closeCard({ day: '2026-12-31', paused: false }, '2027-01-01');
    expect(twice.paused).toBe(true);
    expect(cardHidden(twice, '2027-01-08')).toBe(true);
    expect(cardHidden(twice, '2027-01-09')).toBe(false);
    // Al volver, la cuenta empieza de nuevo.
    expect(closeCard(twice, '2027-01-09').paused).toBe(false);
  });

  it('con un día en el medio no se pausa', () => {
    expect(closeCard({ day: '2026-12-27', paused: false }, '2026-12-29').paused).toBe(false);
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
