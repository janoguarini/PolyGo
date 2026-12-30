import { coachGameStrings } from '@/i18n/screens/coachGame';

import { finalLine } from '../voice';

const t = coachGameStrings.es.voice;

describe('lo que dice al terminar', () => {
  const r = {
    topic: { title: 'El orden', right: 3, total: 4 },
    missedOwn: 0,
    gotToday: 0,
    gotTotal: 0,
  };
  it('cómo le fue con el tema', () => {
    expect(finalLine(t, r, true)).toBe('El orden: te salió 3 de 4 veces.');
    expect(finalLine(t, { ...r, topic: { ...r.topic, right: 4 } }, true)).toBe(
      'El orden: te salió las 4 veces.',
    );
  });

  it('si no le salió ninguna, o el día no tuvo tema, no lo dice', () => {
    expect(finalLine(t, { ...r, topic: { ...r.topic, right: 0 } }, true)).toBeNull();
    expect(finalLine(t, { ...r, topic: null }, true)).toBeNull();
  });

  it('mañana, sólo lo que la próxima sesión trae seguro', () => {
    const only = { ...r, topic: null };
    expect(finalLine(t, { ...only, missedOwn: 1 }, true)).toBe(t.opensTomorrow);
    expect(finalLine(t, { ...only, gotToday: 2, gotTotal: 2 }, true)).toBe(t.checkTomorrow);
    // Con más de 2 en ese montón no se sabe cuáles entran.
    expect(finalLine(t, { ...only, gotToday: 2, gotTotal: 5 }, true)).toBeNull();
    // Mañana no puede seguir (sin Plus, o terminó la semana).
    expect(finalLine(t, { ...only, missedOwn: 1 }, false)).toBeNull();
  });
});
