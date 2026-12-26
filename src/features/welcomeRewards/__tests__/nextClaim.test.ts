import { isSamePhoneDay, nextClaimAt, serverZone } from '../nextClaim';

const at = (iso: string) => Date.parse(iso);
const iso = (ms: number) => new Date(ms).toISOString();

describe('nextClaimAt', () => {
  it('de noche: mandan las 20 horas, no la medianoche', () => {
    // Buenos Aires (UTC−3), 22:00 → 18:00 del día siguiente.
    expect(iso(nextClaimAt(at('2026-12-27T01:00:00Z'), 'America/Argentina/Buenos_Aires'))).toBe(
      '2026-12-27T21:00:00.000Z',
    );
  });

  it('de madrugada: manda el cambio de día de la zona del servidor', () => {
    // 00:30 en Buenos Aires: a las 20:30 pasaron 20 h pero sigue siendo el mismo día.
    expect(iso(nextClaimAt(at('2026-12-26T03:30:00Z'), 'America/Argentina/Buenos_Aires'))).toBe(
      '2026-12-27T03:00:00.000Z',
    );
  });

  it('el mismo cobro con el servidor en UTC da otra hora', () => {
    expect(iso(nextClaimAt(at('2026-12-26T03:30:00Z'), 'UTC'))).toBe('2026-12-27T00:00:00.000Z');
  });

  it('cambios de hora: días de 23 y de 25 horas (Nueva York)', () => {
    expect(iso(nextClaimAt(at('2026-03-08T05:10:00Z'), 'America/New_York'))).toBe(
      '2026-03-09T04:00:00.000Z',
    );
    expect(iso(nextClaimAt(at('2026-11-01T04:10:00Z'), 'America/New_York'))).toBe(
      '2026-11-02T05:00:00.000Z',
    );
  });

  it('nunca antes de tiempo: redondea al minuto siguiente', () => {
    expect(iso(nextClaimAt(at('2026-12-26T15:00:30Z'), 'UTC'))).toBe('2026-12-27T11:01:00.000Z');
  });
});

describe('serverZone', () => {
  const now = at('2026-12-26T01:00:00Z');
  it('la del teléfono, o UTC si el servidor no la conocía', () => {
    expect(serverZone('America/Bogota', '2026-12-25', now)).toBe('America/Bogota');
    expect(serverZone('America/Bogota', '2026-12-26', now)).toBe('UTC');
    expect(serverZone('Zona/Rara', '2026-12-26', now)).toBe('UTC');
  });
});

it('hoy o mañana según el calendario del teléfono', () => {
  const noon = new Date(2026, 11, 26, 12).getTime();
  expect(isSamePhoneDay(noon, new Date(2026, 11, 26, 23, 59).getTime())).toBe(true);
  expect(isSamePhoneDay(noon, new Date(2026, 11, 27, 0, 0).getTime())).toBe(false);
});
