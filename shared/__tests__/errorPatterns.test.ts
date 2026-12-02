import { align, classifyError, summarizePatterns, words, type ErrorInput } from '../errorPatterns';
import { sameVerb } from '../errorPatternsEnEs';
import { describePattern } from '../coachPatterns';
import { REAL_EN_ERRORS as REAL } from './fixtures/errorPatternsReal';

const EN_ES = { target: 'en', source: 'es' };

/** Error de inglés para hispanohablantes. */
const en = (e: Omit<ErrorInput, 'target' | 'source' | 'accepted'> & { accepted?: string[] }) =>
  ({ target: 'en', source: 'es', accepted: [], ...e }) as ErrorInput;
const text = (value: string) => ({ kind: 'text', value }) as const;

const patterns = (input: ErrorInput) => classifyError(input).tags.map((t) => t.pattern);

describe('errores reales de inglés', () => {
  it.each(REAL)('$name', ({ input, expect: want }) => {
    const c = classifyError(input);
    if (Array.isArray(want)) {
      expect(c.ignored).toBeUndefined();
      expect(c.tags.map((t) => t.pattern)).toEqual(want);
    } else {
      expect(c.ignored).toBe(want.ignored);
      expect(c.tags).toEqual([]);
    }
  });

  it('el resumen pone primero el patrón que más se repite (participio, 4 veces)', () => {
    const summary = summarizePatterns(REAL.map((r) => classifyError(r.input)));
    expect(summary[0]).toMatchObject({ pattern: 'en.perfect_participle', count: 4 });
    expect(describePattern(summary[0]!, EN_ES).title).toBe('Con have/has no usas el participio');
    expect(summary[0]!.examples.map((e) => `${e.given}→${e.expected}`)).toEqual([
      'write→written',
      'taking→taken',
      'spoke→spoken',
    ]);
    // Lo descartado no suma.
    expect(summary.some((s) => s.pattern === 'word_order')).toBe(false);
  });

  it('cada patrón del resumen tiene título en el catálogo', () => {
    const summary = summarizePatterns(REAL.map((r) => classifyError(r.input)));
    for (const s of summary) {
      const copy = describePattern(s, EN_ES);
      expect(copy.title).not.toBe('Un error que se repite');
      expect(copy.title).not.toMatch(/«»/);
    }
  });
});

describe('reglas de inglés', () => {
  it('-s de tercera persona', () => {
    expect(
      patterns(
        en({
          type: 'translate_write',
          stimulus: 'Ella juega al tenis.',
          expected: 'She plays tennis.',
          response: text('she play tennis'),
        }),
      ),
    ).toEqual(['en.third_person_s']);
  });

  it('a / an', () => {
    expect(
      patterns(
        en({
          type: 'translate_write',
          stimulus: 'Como una manzana.',
          expected: 'I eat an apple.',
          response: text('I eat a apple'),
        }),
      ),
    ).toEqual(['en.a_an']);
  });

  it('am / is / are', () => {
    expect(
      patterns(
        en({
          type: 'translate_write',
          stimulus: 'Ellos están cansados.',
          expected: 'They are tired.',
          response: text('they is tired'),
        }),
      ),
    ).toEqual(['en.be_agreement']);
  });

  it('falso amigo: actually por currently', () => {
    expect(
      patterns(
        en({
          type: 'translate_write',
          stimulus: 'Actualmente vivo en Madrid.',
          expected: 'I currently live in Madrid.',
          response: text('I actually live in Madrid'),
        }),
      ),
    ).toEqual(['en.false_friend']);
  });

  it('se cuela «y» del español', () => {
    expect(
      patterns(
        en({
          type: 'translate_write',
          stimulus: 'Pan y leche.',
          expected: 'Bread and milk.',
          response: text('bread y milk'),
        }),
      ),
    ).toEqual(['en.l1_leak']);
  });

  it('falta el artículo', () => {
    expect(
      patterns(
        en({
          type: 'translate_write',
          stimulus: 'Soy profesor.',
          expected: 'I am a teacher.',
          response: text('I am teacher'),
        }),
      ),
    ).toEqual(['en.article']);
  });

  it('orden de palabras sin expresión de tiempo: sí es error', () => {
    const c = classifyError(
      en({
        type: 'order_words',
        stimulus: null,
        expected: 'I have a red car.',
        response: { kind: 'tokens', value: ['I', 'have', 'a', 'car', 'red'] },
      }),
    );
    expect(c.ignored).toBeUndefined();
    expect(c.tags.map((t) => t.pattern)).toEqual(['word_order']);
  });

  it('sameVerb reconoce formas irregulares y regulares, no palabras sueltas', () => {
    expect(sameVerb('went', 'gone')).toBe(true);
    expect(sameVerb('taking', 'taken')).toBe(true);
    expect(sameVerb('play', 'plays')).toBe(true);
    expect(sameVerb('liked', 'like')).toBe(true);
    expect(sameVerb('large', 'long')).toBe(false);
    expect(sameVerb('car', 'cars')).toBe(true); // plural regular: lo distingue el contexto (no hay have/he)
  });
});

describe('alineación', () => {
  it('expande contracciones con y sin apóstrofo', () => {
    expect(words("I didn't go")).toEqual(['i', 'did', 'not', 'go']);
    expect(words('i didnt go')).toEqual(['i', 'did', 'not', 'go']);
  });

  it('pone la palabra mal escrita frente a la correcta', () => {
    const ops = align(words('the tone of her messege'), words('the tone of her message'));
    expect(ops.filter((o) => o.op !== 'eq')).toEqual([
      { op: 'sub', given: 'messege', expected: 'message', at: 4 },
    ]);
  });

  it('un curso sin reglas usa sólo las genéricas', () => {
    const c = classifyError({
      target: 'it',
      source: 'es',
      type: 'translate_write',
      stimulus: 'Buenos días',
      expected: 'buongiorno',
      accepted: ['buon giorno'],
      response: text('buongornp'),
    });
    expect(c.tags.map((t) => t.pattern)).toEqual(['spelling']);
  });
});
