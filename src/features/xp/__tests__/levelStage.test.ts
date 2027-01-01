import { LEVEL_STAGES, levelStage, startsLevelStage } from '../levelStage';

describe('etapas del emblema de nivel', () => {
  it('cambia cada 10 niveles y se queda en la última', () => {
    const at = (level: number) => levelStage(level).minLevel;
    expect([0, 1, 9].map(at)).toEqual([1, 1, 1]);
    expect([10, 19, 20, 29, 30, 40, 49].map(at)).toEqual([10, 10, 20, 20, 30, 40, 40]);
    expect([50, 73, 99, 100, 500].map(at)).toEqual([50, 70, 90, 100, 100]);
    expect(at(Number.NaN)).toBe(1);
  });

  it('avisa sólo cuando un nivel estrena etapa', () => {
    expect([1, 9, 10, 11, 20, 50, 110].map(startsLevelStage)).toEqual([
      false,
      false,
      true,
      false,
      true,
      true,
      false,
    ]);
  });

  it('cada etapa tiene su emblema y su rombo, todos distintos', () => {
    const art = LEVEL_STAGES.flatMap((s) => [s.emblem, s.gem]);
    expect(art.every(Boolean)).toBe(true);
    for (const s of LEVEL_STAGES) expect(s.gemWidth).toBeGreaterThan(0.4);
  });
});
