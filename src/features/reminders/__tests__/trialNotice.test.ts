import { planNotifications } from '../schedule';

const now = new Date(2027, 0, 1, 9);
const base = {
  now,
  prefs: { enabled: true, hour: 20, minute: 0 },
  streakDays: 5,
  activeToday: false,
  streakFreezes: 0,
  freezePending: 0,
  smart: null,
};
const notice = { date: new Date(2027, 0, 2, 10), title: 'Tu prueba termina', body: '…' };
const on = (plan: ReturnType<typeof planNotifications>, day: number) =>
  plan.filter((p) => p.date.getDate() === day);

it('ese día es el único aviso; los demás días quedan igual', () => {
  const without = planNotifications(base);
  const plan = planNotifications({ ...base, trial: notice });
  expect(on(without, 2).length).toBeGreaterThan(0);
  expect(on(plan, 2)).toEqual([
    { ...notice, kind: 'trial', type: 'trial_ending', variant: 'a', route: '/trial-reminder' },
  ]);
  expect(on(plan, 3)).toEqual(on(without, 3));
  expect(on(plan, 1)).toEqual(on(without, 1));
});

it('sin prueba, nada cambia', () => {
  expect(planNotifications({ ...base, trial: null })).toEqual(planNotifications(base));
});
