import { flameTier, goalPolys, nextFlameTier, streakGoal } from '../streakLevels';

describe('flameTier', () => {
  it('evoluciona a los 7, 30, 100 y 365 días', () => {
    expect(flameTier(1).key).toBe('spark');
    expect(flameTier(6).key).toBe('spark');
    expect(flameTier(7).key).toBe('fire');
    expect(flameTier(30).key).toBe('blue');
    expect(flameTier(100).key).toBe('violet');
    expect(flameTier(365).key).toBe('gold');
    expect(flameTier(1000).key).toBe('gold');
  });
});

describe('streakGoal', () => {
  it('día 1: la primera meta es 3 días', () => {
    expect(streakGoal(1)).toEqual({
      reached: false,
      goal: 3,
      next: 3,
      from: 0,
      to: 1 / 3,
      left: 2,
    });
  });

  it('día 5: entre 3 y 7', () => {
    const g = streakGoal(5);
    expect(g).toMatchObject({ reached: false, goal: 7, left: 2 });
    expect(g.from).toBeCloseTo(0.25);
    expect(g.to).toBeCloseTo(0.5);
  });

  it('día 7: meta cumplida, la barra se llena y anuncia 14', () => {
    const g = streakGoal(7);
    expect(g).toMatchObject({ reached: true, goal: 7, next: 14, to: 1, left: 0 });
    expect(g.from).toBeCloseTo(0.75);
  });

  it('después de 365: 500, 1000 y luego de a 500 (los mismos hitos del calendario)', () => {
    expect(streakGoal(370)).toMatchObject({ reached: false, goal: 500, left: 130 });
    expect(streakGoal(500)).toMatchObject({ reached: true, goal: 500, next: 1000 });
    expect(streakGoal(1200)).toMatchObject({ reached: false, goal: 1500 });
  });
});

describe('goalPolys y nextFlameTier', () => {
  it('las metas pagan lo de POLYS.streakMilestones', () => {
    expect(goalPolys(3)).toBeNull();
    expect(goalPolys(7)).toBe(25);
    expect(goalPolys(365)).toBe(500);
  });

  it('cuánto falta para el próximo nivel de la llama', () => {
    expect(nextFlameTier(1)).toMatchObject({ tier: { key: 'fire' }, left: 6 });
    expect(nextFlameTier(45)).toMatchObject({ tier: { key: 'violet' }, left: 55 });
    expect(nextFlameTier(400)).toBeNull();
  });
});
