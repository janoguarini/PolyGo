import { minutesUntilMidnight, streakAtRisk } from '../components/StreakRiskBanner';

const at = (h: number, m = 0) => new Date(2026, 11, 5, h, m);

describe('streakAtRisk', () => {
  it('sólo de noche (desde las 18), con racha y sin practicar hoy', () => {
    expect(streakAtRisk(5, false, at(17, 59))).toBe(false);
    expect(streakAtRisk(5, false, at(18))).toBe(true);
    expect(streakAtRisk(5, true, at(22))).toBe(false);
    expect(streakAtRisk(0, false, at(22))).toBe(false);
  });
});

describe('minutesUntilMidnight', () => {
  it('cuenta hasta la medianoche local', () => {
    expect(minutesUntilMidnight(at(20))).toBe(240);
    expect(minutesUntilMidnight(at(23, 20))).toBe(40);
    expect(minutesUntilMidnight(new Date(2026, 11, 5, 23, 59, 30))).toBe(1);
  });
});
