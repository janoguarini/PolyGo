import { isStreakShareMilestone, paidBeforeStories, shareRef } from '../share';

describe('isStreakShareMilestone', () => {
  it('festeja los hitos pedidos', () => {
    for (const d of [3, 7, 14, 30, 50, 100, 200, 350, 365])
      expect(isStreakShareMilestone(d)).toBe(true);
  });

  it('pasado el año, cada 50 días y cada año cumplido', () => {
    for (const d of [450, 550, 730, 1095]) expect(isStreakShareMilestone(d)).toBe(true);
    expect(isStreakShareMilestone(400)).toBe(true);
    expect(isStreakShareMilestone(1000)).toBe(true);
    expect(isStreakShareMilestone(366)).toBe(false);
  });

  it('no festeja días comunes', () => {
    for (const d of [0, 1, 6, 8, 29, 45, 99, 101]) expect(isStreakShareMilestone(d)).toBe(false);
  });
});

describe('shareRef', () => {
  it('es estable por logro (una vez por logro)', () => {
    expect(shareRef({ kind: 'rank', tier: 'gold', language: 'en' })).toBe('rank:gold');
    expect(shareRef({ kind: 'streak', days: 30, language: 'en' })).toBe('streak:30');
    expect(shareRef({ kind: 'streak', days: 30, language: 'fr' })).toBe('streak:30');
    expect(shareRef({ kind: 'win', language: 'fr' })).toBe('win:first');
    expect(shareRef({ kind: 'level', level: 'A1', language: 'fr' })).toBe('level:fr:A1');
  });
});

describe('paidBeforeStories', () => {
  const streak = (days: number) => paidBeforeStories({ kind: 'streak', days, language: 'en' });
  it('con la base anterior no promete lo nuevo', () => {
    for (const d of [7, 14, 30, 50, 100, 250, 300, 365, 400, 500, 1000])
      expect(streak(d)).toBe(true);
    for (const d of [3, 350, 450, 550, 730, 1095]) expect(streak(d)).toBe(false);
    expect(paidBeforeStories({ kind: 'win', language: 'en' })).toBe(false);
    expect(paidBeforeStories({ kind: 'rank', tier: 'gold', language: 'en' })).toBe(true);
  });
});
