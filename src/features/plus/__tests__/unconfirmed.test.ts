import { projectEnergy, type EnergySnapshot } from '@shared/energy';

import {
  __resetUnconfirmed,
  energyTick,
  fullAtWith,
  missingCharges,
  putUnconfirmed,
  setUnconfirmed,
  unconfirmedStore,
  withUnconfirmed,
} from '../unconfirmed';

const NOW = Date.parse('2026-12-30T12:00:00Z');
const H = 3600_000;
const snapshot = (over: Partial<EnergySnapshot> = {}): EnergySnapshot => ({
  plus: false,
  plus_expires_at: null,
  energy: 1,
  max: 5,
  regen_seconds: 3 * 3600,
  lesson_cost: 1,
  next_unit_at: new Date(NOW + H).toISOString(),
  full_at: new Date(NOW + 10 * H).toISOString(),
  server_now: new Date(NOW).toISOString(),
  ...over,
});
const view = (s: EnergySnapshot, charges: number) =>
  withUnconfirmed(projectEnergy(s, NOW), s, charges);
const finish = (id: string, userId = 'u1') =>
  putUnconfirmed({ id, userId, lessonId: id, startedAt: NOW, state: 'sending' });
const missing = (askedAt: number) =>
  missingCharges(unconfirmedStore.getState().entries, 'u1', askedAt);

beforeEach(__resetUnconfirmed);

it('descuenta desde que terminas hasta una lectura pedida después de la confirmación', () => {
  const before = energyTick();
  finish('l1');
  expect(missing(before)).toBe(1);
  const during = energyTick();
  expect(missing(during)).toBe(1);
  setUnconfirmed('l1', 'saved');
  // Las lecturas viejas no la pisan.
  expect(missing(before)).toBe(1);
  expect(missing(during)).toBe(1);
  expect(missing(energyTick())).toBe(0);
});

it('un rechazo definitivo deja de descontar; una sin red o sin energía sigue contando', () => {
  finish('l1');
  finish('l2');
  setUnconfirmed('l1', 'no_energy');
  setUnconfirmed('l2', 'network');
  expect(missing(energyTick())).toBe(2);
  setUnconfirmed('l1', 'rejected');
  expect(missing(energyTick())).toBe(1);
});

it('volver a mandar la misma no descuenta dos veces, y otra cuenta no descuenta', () => {
  finish('l1');
  finish('l1');
  finish('de-otra', 'u2');
  expect(missing(energyTick())).toBe(1);
});

it('última energía: queda en 0 y no se puede empezar', () => {
  expect(view(snapshot(), 1)).toMatchObject({ energy: 0, reserved: 1, canStartLesson: false });
  expect(view(snapshot(), 3)).toMatchObject({ energy: 0, reserved: 1 });
  expect(view(snapshot({ energy: 0 }), 1)).toMatchObject({ energy: 0, canStartLesson: false });
});

it('llena: al terminar baja a 4 y empieza a recargar', () => {
  const full = snapshot({ energy: 5, next_unit_at: null, full_at: null });
  expect(view(full, 1)).toMatchObject({ energy: 4, msToNext: 3 * H, msToFull: 3 * H });
  expect(fullAtWith(full, 1)).toBe(new Date(NOW + 3 * H).toISOString());
  expect(fullAtWith(full, 0)).toBeNull();
});

it('con Plus no se descuenta nada', () => {
  const plus = snapshot({ plus: true, next_unit_at: null, full_at: null });
  expect(view(plus, 4)).toMatchObject({ plus: true, energy: 5, canStartLesson: true });
  expect(view(plus, 4).reserved).toBeUndefined();
});
