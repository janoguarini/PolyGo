import { planNotifications } from '../schedule';
import type { SmartContext } from '../smart';

const now = new Date(2026, 9, 29, 8);
const ctx: SmartContext = {
  streakDays: 0,
  activeToday: true,
  missionLeft: null,
  chestReady: false,
  rankGap: null,
  nextLesson: 'Saludos',
  wordOfDay: null,
  language: { name: 'inglés', flag: '🇺🇸' },
};
const plan = (over: Partial<SmartContext> = {}, activeToday = true) =>
  planNotifications({
    now,
    prefs: { enabled: true, hour: 20, minute: 0 },
    streakDays: over.streakDays ?? 0,
    activeToday,
    streakFreezes: 0,
    freezePending: 0,
    smart: { enabled: true, practiceTimes: [], ctx: { ...ctx, activeToday, ...over } },
  });
const item = { text: 'My sister has short curly hair', on: '2026-10-29' };

describe('aviso con la frase que arregló', () => {
  it('al día siguiente, en lugar del inteligente: la misma cantidad de avisos', () => {
    const [without, withItem] = [plan(), plan({ coachItem: item })];
    expect(withItem).toHaveLength(without.length);
    const mine = withItem.filter((n) => n.type === 'coach_item');
    expect(mine).toHaveLength(1);
    expect(mine[0]!.date.getDate()).toBe(30);
    expect(mine[0]!.body).toContain('«My sister has short curly hair»');
    expect(mine[0]!.route).toBe('/practice');
  });

  it('apagado (sin frase), el plan de siempre', () => {
    expect(plan({ coachItem: null })).toEqual(plan());
  });

  it('le gana al de la racha del turno del día, que conserva su aviso de la noche', () => {
    const today = plan({ streakDays: 5, coachItem: { ...item, on: '2026-10-28' } }, false);
    const first = today.filter((n) => n.date.getDate() === 29);
    expect(first.some((n) => n.type === 'coach_item')).toBe(true);
    expect(first.some((n) => n.type === 'streak')).toBe(false);
    expect(first.some((n) => n.date.getHours() >= 20)).toBe(true);
  });
});
