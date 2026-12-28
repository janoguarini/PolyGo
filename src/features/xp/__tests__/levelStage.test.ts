import { LEVEL_STAGES, levelStage, startsLevelStage } from '../levelStage';

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}
function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
}

describe('etapas del rombo de nivel', () => {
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

  it('el número se lee sobre las dos mitades del rombo (≥ 4.5:1)', () => {
    for (const s of LEVEL_STAGES) {
      expect(contrast(s.ink, s.light)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(s.ink, s.base)).toBeGreaterThanOrEqual(4.5);
    }
  });
});
