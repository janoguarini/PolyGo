import {
  checkOn,
  focusOf,
  reviewItems,
  wrongText,
  type PlanDay,
  type PlanItem,
  type PlanMaterials,
} from '../coachPlan';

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

describe('la frase suya de la tarjeta de hoy', () => {
  const day = (over: Partial<PlanDay> = {}) =>
    ({ day: 3, kind: 'topic', topic_key: null, topic: null, done_on: null, ...over }) as PlanDay;
  const focus = (items: PlanItem[], d = day()) =>
    focusOf({ ...ctx(items), plan: { days: [d] } } as unknown as PlanMaterials);

  it('primero lo que se le escapó, con su día; si no, lo que hoy se comprueba', () => {
    const slipped = failed('He is a doctor', '2026-12-28', { given: 'He is doctor' });
    const learned = got('I have a red car', '2026-12-28', { given: 'I have a car red' });
    expect(focus([learned, slipped])).toEqual({
      text: 'He is doctor',
      why: 'escaped',
      on: '2026-12-28',
    });
    expect(focus([learned])).toEqual({ text: 'I have a car red', why: 'ready', on: null });
  });

  it('con un título que nombra las dos palabras, elige una frase que las muestre', () => {
    const of = (key: string, given: string, pair: [string, string]) =>
      item(key, {
        given,
        topic_key: 'en.be_agreement',
        topic: { pattern: 'en.be_agreement', pair, example: null },
      });
    const topic = {
      pattern: 'en.be_agreement',
      pair: ['am', 'are'] as [string, string],
      example: null,
    };
    const d = day({ topic_key: 'en.be_agreement', topic });
    const items = [
      of('I am happy', 'I is happy', ['is', 'am']),
      of('You are tired', 'You am tired', ['am', 'are']),
    ];
    expect(focus(items, d)?.text).toBe('You am tired');
  });

  it('sin saber qué puso, o si puso la correcta, no inventa una frase', () => {
    expect(focus([failed('He is a doctor', '2026-12-28')])).toBeNull();
    expect(wrongText(item('He is a doctor', { given: 'he is a doctor' }))).toBeNull();
  });

  it('una palabra lleva la que preguntaban, y un hueco muestra la frase entera', () => {
    expect(wrongText(item('cocina', { given: 'comedor', prompt: 'kitchen' }))).toEqual({
      text: 'comedor',
      word: 'kitchen',
    });
    const blank = { payload: { type: 'fill_blank', sentence: 'They ___ tired.', options: [] } };
    const exercise = blank as unknown as PlanItem['exercise'];
    expect(wrongText(item('are', { given: 'is', exercise }))).toEqual({ text: 'They is tired.' });
    // De las 6 preguntas llega la frase entera.
    expect(wrongText(item('are', { given: 'They is tired.', exercise }))).toEqual({
      text: 'They is tired.',
    });
  });
});
