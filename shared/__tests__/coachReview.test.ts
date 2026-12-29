import { checkOn, coachVoice, reviewItems, type PlanItem, type PlanMaterials } from '../coachPlan';

const TODAY = '2026-12-29';
const item = (key: string, over: Partial<PlanItem> = {}): PlanItem =>
  ({
    key,
    state: 0,
    origin: 'lesson',
    practiced: true,
    last_ok_on: null,
    last_fail_on: null,
    topic_key: null,
    topic: null,
    exercise: {},
    expected: key,
    word_ids: [],
    mistake_id: null,
    failed_at: '2026-12-01',
    fails: 1,
    visible: true,
    fixed: false,
    ...over,
  }) as PlanItem;
const failed = (key: string, on: string, over: Partial<PlanItem> = {}) =>
  item(key, { last_fail_on: on, ...over });
const got = (key: string, on: string, over: Partial<PlanItem> = {}) =>
  item(key, { state: 1, last_ok_on: on, ...over });
const ctx = (items: PlanItem[]) =>
  ({
    items,
    today: TODAY,
    target_language: 'en',
    source_language: 'es',
    counts: { to_train: items.filter((i) => i.state === 0).length },
  }) as unknown as PlanMaterials;
const keys = (items: PlanItem[]) => reviewItems(ctx(items)).map((i) => i.key);

describe('con qué abre la sesión', () => {
  it('uno de los que se le escaparon la vez anterior y hasta 2 de los que le salieron', () => {
    expect(
      keys([
        got('a', '2026-12-28'),
        got('b', '2026-12-28'),
        got('c', '2026-12-28'),
        failed('x', '2026-12-28'),
        failed('y', '2026-12-28'),
      ]),
    ).toEqual(['x', 'a', 'b']);
  });

  it('sin nada que se le escapara, sólo los que le salieron: la frase primero', () => {
    expect(keys([got('car', '2026-12-26'), got('a red car', '2026-12-28')])).toEqual([
      'a red car',
      'car',
    ]);
  });

  it('si se le escapó hace dos sesiones, ya no abre con eso', () => {
    expect(keys([failed('x', '2026-12-20'), got('a', '2026-12-28')])).toEqual(['a']);
  });

  it('lo de hoy, lo que nunca practicó y lo que no se puede volver a preguntar no cuentan', () => {
    expect(
      keys([
        failed('hoy', TODAY),
        got('hoy también', TODAY),
        failed('sin practicar', '2026-12-28', { practiced: false }),
        failed('sin ejercicio', '2026-12-28', { exercise: null }),
      ]),
    ).toEqual([]);
  });

  it('avisa de comprobar sólo por lo que le salió, no por lo que se le escapó', () => {
    expect(checkOn(ctx([failed('x', '2026-12-28')]))).toBeNull();
    expect(checkOn(ctx([failed('x', '2026-12-28'), got('a', '2026-12-27')]))).toBe('2026-12-27');
  });
});

describe('con qué datos habla el Coach', () => {
  it('sin temas ni práctica, no hay nada que decir', () => {
    expect(coachVoice(ctx([item('x')]))).toEqual({
      errors: 1,
      top: null,
      escaped_on: null,
      ready: 0,
      ready_on: null,
    });
  });

  it('lo que se le escapó y lo que le salió, con su día', () => {
    expect(
      coachVoice(ctx([failed('x', '2026-12-28'), got('a', '2026-12-28'), got('b', '2026-12-27')])),
    ).toMatchObject({ escaped_on: '2026-12-28', ready: 2, ready_on: '2026-12-28' });
  });
});
