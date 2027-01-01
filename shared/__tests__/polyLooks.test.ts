import { isCosmeticCompatible } from '../cosmeticCompatibility';
import { COSMETICS, cosmeticById, isSkinId } from '../cosmetics';
import { isForSale, lookFor, POLY_LOOKS, type Shopper } from '../polyLooks';
import { POLY_PACKS } from '../polyPacks';

const shopper = (owned: string[] = [], avatarId: string | null = 'avatar_01'): Shopper => ({
  owned: new Set(owned),
  onSale: null,
  avatarId,
});
const ids = (polys: number, s = shopper()) => lookFor(polys, s).map((i) => i.id);

describe('looks de la vidriera de Polys', () => {
  it('hay tres por pack, para los cinco packs', () => {
    expect(Object.keys(POLY_LOOKS).map(Number)).toEqual(POLY_PACKS.map((p) => p.polys));
    for (const looks of Object.values(POLY_LOOKS)) expect(looks).toHaveLength(3);
  });

  it.each(
    Object.entries(POLY_LOOKS).flatMap(([polys, looks]) =>
      looks.map((look) => [look.join(' + '), Number(polys), look] as const),
    ),
  )('%s entra en el pack de %i, combina y está a la venta', (_name, polys, look) => {
    const items = look.map((id) => cosmeticById(id)!);
    for (const item of items) expect(isForSale(item, null)).toBe(true);
    expect(items.reduce((n, i) => n + i.price!, 0)).toBeLessThanOrEqual(polys);
    const avatar = look.find(isSkinId) ?? 'avatar_01';
    for (const id of look) expect(isCosmeticCompatible(avatar, id)).toBe(true);
  });

  it('muestra el primero del que no tiene nada', () => {
    expect(ids(1150)).toEqual(['skin-dj', 'bg_neon']);
    expect(ids(1150, shopper(['bg_neon']))).toEqual(['skin-viking', 'frame_stellar']);
    expect(ids(1150, shopper(['skin-dj', 'frame_stellar']))).toEqual(['skin-pirate', 'bg_beach']);
  });

  it('con algo de los tres, el más caro que le falta y alcanza con el pack', () => {
    const s = shopper(['skin-dj', 'skin-viking', 'skin-pirate']);
    const [item, ...rest] = lookFor(1150, s);
    expect(rest).toEqual([]);
    const best = Math.max(
      ...COSMETICS.filter(
        (c) =>
          isForSale(c, null) &&
          !s.owned.has(c.id) &&
          c.price! <= 1150 &&
          isCosmeticCompatible(s.avatarId, c.id),
      ).map((c) => c.price!),
    );
    expect(item!.price).toBe(best);
  });

  it('si tiene todo, nada que mostrar', () => {
    expect(ids(5000, shopper(COSMETICS.map((c) => c.id)))).toEqual([]);
  });

  it('en el de 200 saltea lo que no combina con su avatar', () => {
    for (const skin of COSMETICS.filter((c) => c.kind === 'skin')) {
      for (const id of ids(200, shopper([], skin.id))) {
        expect(isCosmeticCompatible(skin.id, id)).toBe(true);
      }
    }
    const clash = COSMETICS.find(
      (c) => c.kind === 'skin' && !isCosmeticCompatible(c.id, 'bg_beach'),
    );
    if (clash) expect(ids(200, shopper([], clash.id))).not.toContain('bg_beach');
  });

  it('no ofrece lo que la base no vende hoy', () => {
    expect(
      ids(650, { ...shopper(), onSale: new Set(['skin-arctic', 'bg_mountain', 'bg_aurora']) }),
    ).toEqual(['skin-arctic', 'bg_mountain']);
  });
});
