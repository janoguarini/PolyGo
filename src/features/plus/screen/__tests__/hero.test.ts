import type { CoachHomeOn } from '@/features/coach/plan/api';
import { simulatedHome, type Simulation } from '@/features/coach/plan/simulate';
import { plusScreenStrings } from '@/i18n/screens/plusScreen';

import { PLUS_SOURCES } from '../../plusLink';
import { endStage, entrance, litDays, startStage, type Stage } from '../entrance';
import { cameFor, featureRows, pickHero, type HeroInput } from '../hero';
import { neededHeight, plusLayout, unitFits } from '../layout';

jest.mock('@/lib/secureStorage', () => ({ deviceStorage: {} }));

const home = (over: Partial<Simulation> = {}) =>
  simulatedHome({ day: 1, doneToday: false, free: 2, plus: false, errors: 24, ...over });
const pick = (over: Partial<HeroInput> = {}) =>
  pickHero({ source: 'profile', energy: 3, missed: null, coach: home(), ...over });

describe('qué caso va', () => {
  it('a) sin energía o desde el panel: la batería, aunque tenga errores', () => {
    for (const source of ['no_energy', 'energy_panel'])
      expect(pick({ source, energy: 0 })).toEqual({ id: 'energy', big: 0, week: null });
  });

  it('b) desde una partida: los que falló ahí, en los días con tema de su plan', () => {
    const match = { source: 'ranked_analysis', missed: 2 };
    expect(pick(match)).toEqual({ id: 'match', big: 2, week: { done: [], marks: [1, 2] } });
    expect(pick({ ...match, missed: 9 }).week?.marks).toEqual([1, 2, 4]);
    // Con el Coach apagado, o sin plan: el número solo.
    expect(pick({ ...match, coach: { enabled: false } })).toEqual({
      id: 'match',
      big: 2,
      week: null,
    });
    expect(pick({ ...match, coach: null }).week).toBeNull();
    // Sin el número, el próximo caso.
    expect(pick({ ...match, missed: null }).id).toBe('errors');
    expect(pick({ ...match, missed: 0 }).id).toBe('errors');
  });

  it('c) con días hechos, pero no los 7', () => {
    expect(pick({ coach: home({ day: 3 }) })).toEqual({
      id: 'week',
      big: 2,
      week: { done: [1, 2], marks: [] },
    });
    const all = home({ day: 7 });
    all.plan!.days.forEach((d) => (d.done_on = '2027-01-01'));
    expect(pick({ coach: all }).id).toBe('errors');
  });

  it('d) 3 errores o más: las marcas van en los días que tienen un tema', () => {
    expect(pick()).toEqual({ id: 'errors', big: 24, week: { done: [], marks: [1, 2, 4] } });
    expect(pick({ coach: home({ errors: 3 }) }).id).toBe('errors');
    const moved = home();
    moved.plan!.days.forEach((d) => {
      d.kind = d.day === 3 || d.day === 5 ? 'topic' : 'check';
      d.topic_key = 'x';
    });
    expect(pick({ coach: moved }).week?.marks).toEqual([3, 5]);
  });

  it('e) menos de 3 errores o sin el plan armado', () => {
    const fresh = { id: 'new', big: 7, week: { done: [], marks: [] } };
    expect(pick({ coach: home({ errors: 2 }) })).toEqual(fresh);
    expect(pick({ coach: { ...home(), plan: null } as CoachHomeOn })).toEqual(fresh);
  });

  it('f) Coach apagado, curso sin Coach o sin datos: nunca los 7 días', () => {
    const plain = { id: 'plain', big: 3, week: null };
    expect(pick({ coach: { enabled: false } })).toEqual(plain);
    expect(pick({ coach: { ...home(), supported: false } })).toEqual(plain);
    expect(pick({ coach: null })).toEqual(plain);
  });
});

it('la primera fila es lo que vino a buscar y están las siete', () => {
  const first = Object.fromEntries(PLUS_SOURCES.map((s) => [s, cameFor(s)]));
  expect(first).toMatchObject({
    no_energy: 'energy',
    energy_panel: 'energy',
    ranked_analysis: 'match',
    party: 'rooms',
    challenge_friend: 'rooms',
    review_topics: 'topic',
    widgets: 'widget',
    profile: 'coach',
    ranked_training: 'coach',
  });
  for (const s of PLUS_SOURCES) {
    const rows = featureRows(s, false);
    expect(rows[0]).toBe(first[s]);
    expect(new Set(rows).size).toBe(7);
  }
  expect(featureRows('profile', true)).not.toContain('topic');
  expect(featureRows('review_topics', true)[0]).toBe('topic');
});

describe('la entrada', () => {
  const heroes = [
    pick(),
    pick({ coach: home({ errors: 250 }) }),
    pick({ coach: home({ errors: 0 }) }),
    pick({ coach: home({ day: 3 }) }),
    pick({ source: 'no_energy', energy: 0 }),
    pick({ coach: null, energy: 5 }),
    pick({ source: 'ranked_analysis', missed: 12, coach: null }),
  ];
  it.each(heroes.map((h) => [h.id, h] as const))('%s: termina en menos de 3 s', (_, hero) => {
    const steps = entrance(hero, 7);
    expect(Math.max(...steps.map((s) => s.at))).toBeLessThan(3000);
    // Paso a paso o de un toque, queda igual.
    const last = [...steps]
      .sort((a, b) => a.at - b.at)
      .reduce<Stage>((s, step) => ({ ...s, ...step.set }), startStage(hero));
    const end = endStage(hero, 7);
    if (hero.id === 'energy' || hero.id === 'plain')
      expect({ ...last, count: end.count }).toEqual(end);
    else expect({ ...last, cells: end.cells, full: end.full }).toEqual(end);
  });
  it('la semana empezada enciende los que faltan, no los hechos', () => {
    expect(litDays(heroes[3]!)).toEqual([3, 4, 5, 6]);
  });
});

describe('entra sin deslizar', () => {
  it.each([
    ['393x852', 852 - 59 - 34, 7],
    ['375x667', 667 - 20, 7],
    ['Android 360x640 con tres botones', 640 - 24 - 48, 6],
  ])('%s', (_, usable, rows) => {
    const { sizes, tight } = plusLayout(usable);
    expect(tight ? 6 : 7).toBe(rows);
    expect(neededHeight(sizes, rows)).toBeLessThanOrEqual(usable);
  });
  it('un importe largo baja el «/año» y no achica la letra', () => {
    const { sizes } = plusLayout(723);
    expect(unitFits('US$ 29,99', '/año', sizes, 160)).toBe(true);
    expect(unitFits('COP 1.119.900,00', '/año', sizes, 143)).toBe(false);
  });
});

it('los títulos existen en los cinco idiomas, sin «vos»', () => {
  for (const s of Object.values(plusScreenStrings) as (typeof plusScreenStrings)['es'][])
    expect(Object.values(s.titles).every((x) => x.length > 0 && x.length <= 26)).toBe(true);
  expect(plusScreenStrings.es.rowA11y('Energía ilimitada', '5', 'sin límite')).toBe(
    'Energía ilimitada: gratis 5, Plus sin límite',
  );
});
