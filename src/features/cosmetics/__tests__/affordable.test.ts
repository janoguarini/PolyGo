import { COSMETICS } from '@shared/cosmetics';

import { affordableItems, nextAffordableNotice } from '../affordable';

jest.mock('@/features/auth/AuthProvider', () => ({ useAuth: jest.fn() }));
jest.mock('@/features/polys/api', () => ({ usePolys: jest.fn() }));
jest.mock('@/features/profile/hooks', () => ({ useMyProfile: jest.fn() }));
jest.mock('../api', () => ({ useOnSale: jest.fn(), useOwnedCosmetics: jest.fn() }));

const none = new Set<string>();
const onSale = new Set(COSMETICS.filter((c) => c.price !== null).map((c) => c.id as string));
const fresh = { day: null, ids: [] };

describe('«¡Ya te alcanza!»', () => {
  it('sólo lo que se vende, alcanza, no es tuyo y combina con tu avatar', () => {
    expect(affordableItems(149, none, 'skin-classic', onSale)).toEqual([]);
    const items = affordableItems(260, new Set(['skin-explorer']), 'skin-academic', onSale);
    const ids = items.map((i) => i.id);
    expect(ids).toContain('skin-ninja');
    expect(ids).not.toContain('skin-explorer');
    // Montaña no combina con el Académico: comprarla la mandaría al inventario.
    expect(ids).not.toContain('bg_mountain');
    expect(items.every((i) => i.price !== null && i.price <= 260)).toBe(true);
    expect(items[0]!.id).toBe('skin-ninja');
  });

  it('una vez por ítem y como máximo un aviso por día', () => {
    const at260 = affordableItems(260, none, 'skin-classic', onSale);
    const first = nextAffordableNotice(at260, fresh, '2026-12-28')!;
    expect(first.item.price).toBe(250);
    // El mismo día, nada; al otro día con lo mismo a mano, tampoco.
    const at400 = affordableItems(400, none, 'skin-classic', onSale);
    expect(nextAffordableNotice(at400, first.seen, '2026-12-28')).toBeNull();
    expect(nextAffordableNotice(at260, first.seen, '2026-12-29')).toBeNull();
    // Al llegar a 400 se avisa lo nuevo.
    expect(nextAffordableNotice(at400, first.seen, '2026-12-29')!.item.price).toBe(400);
  });
});

it('no recomienda lo que la base todavía no vende', () => {
  const old = new Set([...onSale].filter((id) => id !== 'skin-footballer'));
  const ids = (sale: Set<string>) =>
    affordableItems(260, none, 'skin-classic', sale).map((i) => i.id);
  expect(ids(onSale)).toContain('skin-footballer');
  expect(ids(old)).not.toContain('skin-footballer');
});
