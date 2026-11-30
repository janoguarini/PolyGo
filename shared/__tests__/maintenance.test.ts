import {
  MAINTENANCE_OFF,
  formatCountdown,
  maintenanceRemainingMs,
  parseMaintenance,
} from '../maintenance';

describe('interruptor de mantenimiento', () => {
  it('sólo «active: true» lo prende; cualquier otra cosa deja la app andando', () => {
    for (const raw of [
      null,
      undefined,
      'x',
      1,
      [],
      {},
      { active: 'true' },
      { active: 1 },
      { active: false },
    ]) {
      expect(parseMaintenance(raw)).toEqual(MAINTENANCE_OFF);
    }
    expect(parseMaintenance({ active: true })).toEqual({
      active: true,
      until: null,
      message: null,
    });
  });

  it('hora estimada y mensajes por idioma (ignora los vacíos o inválidos)', () => {
    expect(
      parseMaintenance({
        active: true,
        until: '2026-12-01T03:30:00Z',
        message: { es: '  Ampliamos el servidor  ', en: '', fr: 3 },
      }),
    ).toEqual({
      active: true,
      until: '2026-12-01T03:30:00Z',
      message: { es: 'Ampliamos el servidor' },
    });
    expect(parseMaintenance({ active: true, until: 'mañana' }).until).toBeNull();
  });

  it('cuenta regresiva', () => {
    const s = parseMaintenance({ active: true, until: '2026-12-01T00:10:00Z' });
    const t0 = Date.parse('2026-12-01T00:00:00Z');
    expect(maintenanceRemainingMs(s, t0)).toBe(600_000);
    expect(maintenanceRemainingMs(s, t0 + 700_000)).toBe(0);
    expect(maintenanceRemainingMs(parseMaintenance({ active: true }), t0)).toBeNull();
    expect(formatCountdown(600_000)).toBe('10:00');
    expect(formatCountdown(65_400)).toBe('1:06');
    expect(formatCountdown(3_725_000)).toBe('1:02:05');
  });
});
