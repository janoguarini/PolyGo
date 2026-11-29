import { POLY_PACKS, POLY_PRODUCT_IDS, polysForProduct } from '../polyPacks';
import { polyPurchasesFromRevenueCat } from '../storeEntitlements';

describe('packs de Polys', () => {
  it('son exactamente los 5 del diseño (lo que recibe el usuario, sin volver a sumar el bonus)', () => {
    expect(POLY_PACKS.map((p) => [p.productId, p.polys, p.bonusPct, p.usd])).toEqual([
      ['polygo_polys_200', 200, 0, 0.99],
      ['polygo_polys_650', 650, 8, 2.99],
      ['polygo_polys_1150', 1150, 15, 4.99],
      ['polygo_polys_2400', 2400, 20, 9.99],
      ['polygo_polys_5000', 5000, 25, 19.99],
    ]);
    expect(POLY_PACKS.filter((p) => 'popular' in p && p.popular).map((p) => p.polys)).toEqual([1150]);
    expect(POLY_PACKS.filter((p) => 'chest' in p && p.chest).map((p) => p.polys)).toEqual([5000]);
    expect(polysForProduct('polygo_polys_650')).toBe(650);
    expect(polysForProduct('polygo_plus_monthly')).toBeUndefined();
    expect(new Set(POLY_PRODUCT_IDS).size).toBe(5);
  });
});

describe('compras de Polys según RevenueCat', () => {
  it('una entrada por compra: el mismo pack dos veces son dos compras', () => {
    const list = polyPurchasesFromRevenueCat({
      subscriber: {
        non_subscriptions: {
          polygo_polys_650: [
            { id: 'rc_a', store: 'app_store', purchase_date: '2027-01-20T10:00:00Z' },
            { id: 'rc_b', store: 'app_store', purchase_date: '2027-01-21T10:00:00Z' },
          ],
          polygo_polys_5000: [{ id: 'rc_c', store: 'play_store' }],
        },
      },
    });
    expect(list).toEqual([
      { id: 'rc_a', product_id: 'polygo_polys_650', source: 'app_store', purchased_at: '2027-01-20T10:00:00Z' },
      { id: 'rc_b', product_id: 'polygo_polys_650', source: 'app_store', purchased_at: '2027-01-21T10:00:00Z' },
      { id: 'rc_c', product_id: 'polygo_polys_5000', source: 'play_store', purchased_at: null },
    ]);
  });

  it('ignora otras tiendas, productos que no son Polys y compras sin id', () => {
    const list = polyPurchasesFromRevenueCat({
      subscriber: {
        non_subscriptions: {
          polygo_polys_200: [
            { id: 'rc_stripe', store: 'stripe' },
            { id: 'rc_promo', store: 'promotional' },
            { store: 'app_store' },
            { id: '', store: 'app_store' },
          ],
          polygo_remove_ads: [{ id: 'rc_ads', store: 'app_store' }],
          polygo_polys_99999: [{ id: 'rc_fake', store: 'app_store' }],
        },
      },
    });
    expect(list).toEqual([]);
    expect(polyPurchasesFromRevenueCat({})).toEqual([]);
  });
});
