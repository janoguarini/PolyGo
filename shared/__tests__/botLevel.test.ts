import { BOT_LEVELS, botLevelFor } from '../botLevel';
import { TIERS, getRank } from '../ranking';

const many = (rating: number) =>
  Array.from({ length: 300 }, (_, i) => botLevelFor(`battle-${i}:Gael Morales`, rating));
const average = (list: number[]) => list.reduce((a, b) => a + b, 0) / list.length;

it('la misma partida da siempre el mismo nivel, y de una partida a otra varía', () => {
  expect(botLevelFor('a:Gael Morales', 370)).toBe(botLevelFor('a:Gael Morales', 370));
  expect(new Set(many(370)).size).toBeGreaterThan(5);
});

it('el nivel cae dentro de lo que corresponde a su rango, con cualquier ELO', () => {
  for (let rating = 0; rating <= 4500; rating += 75) {
    const [min, max] = BOT_LEVELS[getRank(rating).tier.id];
    for (const level of many(rating)) {
      expect(Number.isInteger(level)).toBe(true);
      expect(level).toBeGreaterThanOrEqual(min);
      expect(level).toBeLessThanOrEqual(max);
    }
  }
});

it('a más rango, más nivel', () => {
  const averages = TIERS.map((tier) => average(many(tier.minRating + 50)));
  expect(averages).toEqual([...averages].sort((a, b) => a - b));
  expect(average(many(390))).toBeGreaterThan(average(many(110)));
});
