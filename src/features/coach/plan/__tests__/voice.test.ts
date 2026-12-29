import { coachGameStrings } from '@/i18n/screens/coachGame';

import type { CoachDay, CoachHomeOn } from '../api';
import { finalLine, midway, todayLine } from '../voice';

const t = coachGameStrings.es.voice;
const TODAY = '2026-12-29';
const NONE = { errors: 0, top: null, escaped_on: null, ready: 0, ready_on: null };
const TOP = { key: 'order', title: 'El orden de las palabras', times: 7 };
const day = { day: 1, kind: 'topic', topic_key: 'order' } as CoachDay;
const say = (voice: Partial<NonNullable<CoachHomeOn['voice']>>, d = day) =>
  todayLine(t, { voice: { ...NONE, ...voice } }, d, TODAY);

describe('lo que dice hoy', () => {
  it('sin datos, nada', () => {
    expect(say({})).toBeNull();
    expect(todayLine(t, { voice: null }, day, TODAY)).toBeNull();
    expect(todayLine(t, {}, day, TODAY)).toBeNull();
  });

  it('cuántos errores miró y qué se le escapa más, y empieza por ahí sólo si hoy es ese tema', () => {
    const said = 'Miré tus 24 errores. Lo que más se te escapa: el orden de las palabras, 7 veces.';
    expect(say({ errors: 24, top: TOP })).toBe(`${said} Empezamos por ahí.`);
    expect(say({ errors: 24, top: TOP }, { ...day, topic_key: 'otro' })).toBe(said);
  });

  it('con 2 errores, o un tema que se repitió una sola vez, no exagera', () => {
    expect(say({ errors: 2, top: TOP })).toBeNull();
    expect(say({ errors: 24, top: { ...TOP, times: 1 } })).toBeNull();
  });

  it('lo que se le escapó va primero, y «ayer» sólo si fue ayer', () => {
    expect(say({ errors: 24, top: TOP, escaped_on: '2026-12-28', ready: 2 })).toBe(
      'Ayer se te escapó una. Empezamos por esa.',
    );
    expect(say({ escaped_on: '2026-12-20' })).toMatch(/^La última vez/);
  });

  it('comprobar, sólo si hay algo que le salió', () => {
    expect(say({ ready: 1, ready_on: '2026-12-28' })).toBe(
      'Ayer te salió una que fallabas. Hoy vemos si se quedó.',
    );
    expect(say({ ready: 2, ready_on: '2026-12-20' })).toMatch(/^La última vez.*2 se quedaron/);
  });
});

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

it('el título de un tema, a mitad de frase', () => {
  expect(midway('El orden')).toBe('el orden');
  expect(midway('«my» en lugar de «mi»')).toBe('«my» en lugar de «mi»');
});
