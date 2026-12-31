import { COSMETICS, cosmeticById, type CosmeticItem } from '@shared/cosmetics';

import { cosmeticStatus, isUnlocked, type CosmeticContext } from '../state';

const item = (id: string): CosmeticItem => {
  const found = cosmeticById(id);
  if (!found) throw new Error(id);
  return found;
};
const ctx = (over: Partial<CosmeticContext> = {}): CosmeticContext => ({
  owned: new Set(),
  plus: false,
  placed: false,
  ...over,
});

describe('estado de un cosmético', () => {
  it('lo que se compra muestra precio hasta comprarlo; después, equipable', () => {
    expect(cosmeticStatus(item('frame_crystal'), ctx(), null)).toEqual({ kind: 'buy', price: 400 });
    const owned = ctx({ owned: new Set(['frame_crystal']) });
    expect(cosmeticStatus(item('frame_crystal'), owned, null)).toEqual({ kind: 'unlocked' });
    expect(cosmeticStatus(item('frame_crystal'), owned, 'frame_crystal')).toEqual({
      kind: 'equipped',
    });
  });

  it('marco Plus: sólo con Plus activo, nunca con precio', () => {
    const frame = item('frame_plus');
    expect(frame.price).toBeNull();
    expect(cosmeticStatus(frame, ctx(), null)).toMatchObject({ kind: 'locked', reason: 'plus' });
    // Mientras no se sabe si tiene Plus, no se muestra desbloqueado.
    expect(isUnlocked(frame, ctx({ plus: undefined }))).toBe(false);
    expect(cosmeticStatus(frame, ctx({ plus: true }), null)).toEqual({ kind: 'unlocked' });
    // Nunca tuvo Plus: aunque lo tenga puesto (dato viejo), lo ve bloqueado (no "equipado").
    expect(cosmeticStatus(frame, ctx({ plus: false }), 'frame_plus')).toMatchObject({
      kind: 'locked',
      reason: 'plus',
    });
  });

  it('ítems Plus: quien tuvo Plus se los queda para siempre (quedan en su inventario)', () => {
    const expired = ctx({ plus: false, owned: new Set(['frame_plus', 'bg_plus_diamond']) });
    expect(cosmeticStatus(item('frame_plus'), expired, 'frame_plus')).toEqual({ kind: 'equipped' });
    expect(cosmeticStatus(item('bg_plus_diamond'), expired, null)).toEqual({ kind: 'unlocked' });
  });

  it('premios de invitación: sin precio y con su requisito', () => {
    const legend = item('frame_referral_legend');
    expect(legend.price).toBeNull();
    // Con arte (colección 3): si lo ganó, se usa; si no, pide las invitaciones.
    expect(cosmeticStatus(legend, ctx({ owned: new Set([legend.id]) }), null)).toEqual({
      kind: 'unlocked',
    });
    expect(cosmeticStatus(legend, ctx(), null)).toMatchObject({
      kind: 'locked',
      reason: 'referral',
    });
    expect(isUnlocked(legend, ctx({ plus: true }))).toBe(false);
  });

  it('marco de rango: sólo posicionado', () => {
    expect(cosmeticStatus(item('frame_rank'), ctx(), null)).toMatchObject({
      kind: 'locked',
      reason: 'rank',
    });
    expect(cosmeticStatus(item('frame_rank'), ctx({ placed: true }), null)).toEqual({
      kind: 'unlocked',
    });
  });

  it('gratis siempre; sin arte, nunca', () => {
    expect(isUnlocked(item('skin-classic'), ctx())).toBe(true);
    expect(isUnlocked(item('bg_solid'), ctx())).toBe(true);
    // Hoy ningún ítem del catálogo espera arte: se prueba la regla con uno marcado «sin arte».
    const noArt = { ...item('skin-omega'), available: false };
    expect(cosmeticStatus(noArt, ctx({ owned: new Set([noArt.id]) }), null)).toMatchObject({
      kind: 'locked',
      reason: 'missing_art',
    });
  });

  it('lo retirado sólo sirve si es tuyo y no se vuelve a vender', () => {
    expect(cosmeticStatus(item('bg_ocean'), ctx(), null)).toMatchObject({ kind: 'locked' });
    expect(cosmeticStatus(item('bg_ocean'), ctx({ owned: new Set(['bg_ocean']) }), null)).toEqual({
      kind: 'unlocked',
    });
  });
});

describe('recompensas de racha e idioma', () => {
  const progress = { bestStreak: 18, courseUnits: { 'skin-italian': 7 } };
  it('muestran el requisito con el avance del servidor', () => {
    const streak = COSMETICS.find((c) => c.id === 'frame_streak_30')!;
    expect(
      cosmeticStatus(streak, { owned: new Set(), plus: false, placed: false, progress }, null),
    ).toMatchObject({
      kind: 'locked',
      reason: 'streak',
      progress: { done: 18, goal: 30 },
    });
    const skin = COSMETICS.find((c) => c.id === 'skin-italian')!;
    expect(
      cosmeticStatus(skin, { owned: new Set(), plus: false, placed: false, progress }, null),
    ).toMatchObject({
      kind: 'locked',
      reason: 'course',
      progress: { done: 7, goal: 12 },
    });
  });
  it('idioma: la meta es siempre 12, aunque el nivel tenga más (Francés A2 tiene 13)', () => {
    const skin = COSMETICS.find((c) => c.id === 'skin-french')!;
    const p = {
      bestStreak: 0,
      courseUnits: { 'skin-french': 11 },
      courseTotals: { 'skin-french': 13 },
    };
    expect(
      cosmeticStatus(skin, { owned: new Set(), plus: false, placed: false, progress: p }, null),
    ).toMatchObject({
      kind: 'locked',
      reason: 'course',
      progress: { done: 11, goal: 12 },
    });
  });
  it('ganadas: se usan; y nunca se venden', () => {
    const streak = COSMETICS.find((c) => c.id === 'frame_streak_30')!;
    expect(streak.price).toBeNull();
    expect(
      cosmeticStatus(
        streak,
        { owned: new Set([streak.id]), plus: false, placed: false, progress },
        null,
      ),
    ).toEqual({ kind: 'unlocked' });
  });
});
