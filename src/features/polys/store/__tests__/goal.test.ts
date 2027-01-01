import { cosmeticById, COSMETICS } from '@shared/cosmetics';
import { POLY_PACKS } from '@shared/polyPacks';

import { goalPack, resolveGoal, smallestFit, type GoalFacts } from '../goal';
import { PACKS_WITHOUT_PRICES } from '../packs';

const PIRATE = cosmeticById('skin-pirate')!;
const facts = (over: Partial<GoalFacts> = {}): GoalFacts => ({
  balance: 140,
  owned: new Set(),
  onSale: null,
  repair: { lost_streak: 12, price: 250 },
  ...over,
});
const priced = PACKS_WITHOUT_PRICES.map((p) => ({ ...p, price: p.usd, priceString: `${p.usd}` }));

describe('la meta', () => {
  it('sale del catálogo y de la oferta del servidor', () => {
    expect(resolveGoal({ item: 'skin-pirate' }, facts())).toEqual({
      kind: 'item',
      item: PIRATE,
      price: PIRATE.price,
    });
    expect(resolveGoal({ goal: 'streak' }, facts())).toEqual({
      kind: 'streak',
      days: 12,
      price: 250,
    });
  });

  it.each([
    ['sin meta', {}, {}],
    ['no existe', { item: 'skin-nada' }, {}],
    ['no se vende por Polys', { item: COSMETICS.find((c) => c.price === null)!.id }, {}],
    ['la base no lo vende', { item: 'skin-pirate' }, { onSale: new Set(['skin-dj']) }],
    ['ya lo tiene', { item: 'skin-pirate' }, { owned: new Set(['skin-pirate']) }],
    ['ya le alcanza', { item: 'skin-pirate' }, { balance: PIRATE.price! }],
    ['la racha ya no se puede recuperar', { goal: 'streak' }, { repair: null }],
    ['ya le alcanza para la racha', { goal: 'streak' }, { balance: 250 }],
    ['no se pudo saber qué tiene', { item: 'skin-pirate' }, { owned: null }],
    ['meta desconocida', { goal: 'otra' }, {}],
  ])('sin meta si %s', (_name, request, over) => {
    expect(resolveGoal(request, facts(over))).toBeNull();
  });

  it('espera mientras no se sabe', () => {
    expect(resolveGoal({ item: 'skin-pirate' }, facts({ owned: undefined }))).toBeUndefined();
    expect(resolveGoal({ goal: 'streak' }, facts({ repair: undefined }))).toBeUndefined();
  });
});

describe('el pack más chico que alcanza', () => {
  const polys = (balance: number, price: number) =>
    POLY_PACKS.find((p) => p.productId === smallestFit(priced, balance, price))?.polys;
  it.each([
    [0, 850, 1150],
    [140, 850, 1150],
    [200, 850, 650], // justo
    [199, 850, 1150],
    [800, 850, 200],
  ])('con %i de saldo para %i: el de %i', (balance, price, pack) => {
    expect(polys(balance, price)).toBe(pack);
  });
  it('si no llega ninguno, queda elegido el más grande y sin etiqueta', () => {
    expect(smallestFit(priced, 0, 9000)).toBeNull();
    expect(goalPack(priced, 0, 9000)).toBe('polygo_polys_5000');
  });
  it('saltea los que la tienda no trajo', () => {
    const missing = priced.map((p) => (p.polys === 1150 ? { ...p, priceString: null } : p));
    expect(goalPack(missing, 140, 850)).toBe('polygo_polys_2400');
  });
});
