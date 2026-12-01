import type { WordRow } from '@/features/learning/api';

import { dayKey, planHourlyTimeline, type RankedWord } from '../content';

const words = (n: number, prefix = 'w'): RankedWord[] =>
  Array.from({ length: n }, (_, i) => ({
    word: {
      id: `${prefix}${i}`,
      text: `${prefix}${i}`,
      translation_es: `t${i}`,
      ipa: null,
      emoji: null,
      example_en: null,
      is_published: true,
    } as unknown as WordRow,
    kind: 'new' as const,
  }));

const texts = (t: { props: { text: string } }[]) => t.map((e) => e.props.text.toLowerCase());
/** Ids que el plan asigna a un día (horas planeadas). */
const ofDay = (plan: Record<string, string[]>, d: Date) => (plan[dayKey(d)] ?? []).filter(Boolean);

describe('planHourlyTimeline (Plus: una palabra por hora)', () => {
  it('24 h sin repetir ninguna palabra en el mismo día', () => {
    const now = new Date('2026-12-01T00:00:00');
    const { timeline, plan } = planHourlyTimeline(words(40), [], now, null);
    expect(timeline).toHaveLength(24);
    expect(new Set(texts(timeline)).size).toBe(24);
    expect(new Set(ofDay(plan, now)).size).toBe(24);
  });

  it('si lo elegido no alcanza (p. ej. 5 para repasar), completa con otras palabras', () => {
    const now = new Date('2026-12-01T00:00:00');
    const review = words(5, 'r');
    const { timeline } = planHourlyTimeline(review, [...review, ...words(50)], now, null);
    const shown = texts(timeline);
    expect(new Set(shown).size).toBe(24);
    // Primero las elegidas, después el resto.
    expect(shown.slice(0, 5)).toEqual(['r0', 'r1', 'r2', 'r3', 'r4']);
  });

  it('volver a abrir la app no reinicia la agenda ni repite lo que ya salió hoy', () => {
    const nine = new Date('2026-12-01T09:00:00');
    const first = planHourlyTimeline(words(60), [], nine, null);
    const shownAt9 = first.timeline[0]!.props.text.toLowerCase();
    // 10:30: las palabras de 9 y 10 ya salieron; los datos cambiaron (otro orden).
    const tenThirty = new Date('2026-12-01T10:30:00');
    const reordered = words(60).reverse();
    const second = planHourlyTimeline(reordered, [], tenThirty, first.plan);
    // La de las 10 sigue siendo la misma (se está mostrando).
    expect(second.timeline[0]!.props.text).toBe(first.timeline[1]!.props.text);
    // Hora por hora: 9 y 10 quedan como estaban; de 9 a 23, 15 palabras distintas.
    const today = second.plan[dayKey(tenThirty)]!;
    expect(today[9]).toBe(shownAt9);
    expect(today[10]).toBe(first.plan[dayKey(nine)]![10]);
    const planned = today.slice(9);
    expect(new Set(planned).size).toBe(15);
  });

  it('a la medianoche, mañana sigue con su propio plan sin repetidas', () => {
    const night = new Date('2026-12-01T20:00:00');
    const { timeline, plan } = planHourlyTimeline(words(60), [], night, null);
    const tomorrow = new Date('2026-12-02T00:00:00');
    expect(ofDay(plan, tomorrow)).toHaveLength(20);
    expect(new Set(ofDay(plan, tomorrow)).size).toBe(20);
    // Al otro día a las 3, se conservan las horas 0–3 que ya mostró el widget.
    const three = new Date('2026-12-02T03:00:00');
    const next = planHourlyTimeline(words(60), [], three, plan);
    expect(ofDay(next.plan, three).slice(0, 4)).toEqual(ofDay(plan, tomorrow).slice(0, 4));
    expect(new Set(ofDay(next.plan, three)).size).toBe(24);
    expect(timeline[4]!.date.getTime()).toBe(tomorrow.getTime());
  });

  it('sin palabras: la tarjeta vacía', () => {
    const { timeline } = planHourlyTimeline([], [], new Date('2026-12-01T09:00:00'), null);
    expect(timeline).toHaveLength(1);
  });
});
