import {
  buildCoachPatterns,
  classificationFromRow,
  classificationRow,
  CLASSIFIER_VERSION,
  PATTERN_COURSES,
  errorInputFromRow,
  type PendingErrorRow,
} from '../coachPatterns';

/** Fila como la devuelve coach_pending_errors (forma real de la base). */
const row = (
  over: Partial<PendingErrorRow> & Pick<PendingErrorRow, 'payload' | 'response' | 'answer'>,
) =>
  ({
    attempt_id: 1,
    item_id: 'en.ex.test',
    graded_at: '2026-12-02T10:00:00Z',
    accepted_answers: [],
    target_language: 'en',
    source_language: 'es',
    ...over,
  }) as PendingErrorRow;

const HAS_WENT = row({
  attempt_id: 7,
  payload: {
    type: 'fill_blank',
    sentence: "Mom isn't here. She has ___ to the supermarket.",
    translation: 'Mamá no está.',
    options: ['gone', 'been', 'went', 'go'],
  },
  response: { kind: 'option', value: 'went' },
  answer: 'gone',
});

describe('filas de la base → errores', () => {
  it('lee una opción de completar la frase con su contexto', () => {
    expect(errorInputFromRow(HAS_WENT)).toMatchObject({
      target: 'en',
      source: 'es',
      type: 'fill_blank',
      stimulus: "Mom isn't here. She has ___ to the supermarket.",
      expected: 'gone',
      options: ['gone', 'been', 'went', 'go'],
      response: { kind: 'option', value: 'went' },
    });
  });

  it('lee parejas y texto a traducir', () => {
    expect(
      errorInputFromRow(
        row({
          payload: { type: 'match_pairs', pairs: [{ left: 'bye', right: 'chau' }] },
          response: { kind: 'pairs', value: [{ left: 'bye', right: 'hola' }] },
          answer: '',
        }),
      ),
    ).toMatchObject({ type: 'match_pairs', pairs: [{ left: 'bye', right: 'chau' }] });
    expect(
      errorInputFromRow(
        row({
          payload: { type: 'translate_write', source: 'Mi nombre es Ana.' },
          response: { kind: 'text', value: 'mi name is ana' },
          answer: 'My name is Ana.',
          accepted_answers: ["My name's Ana."],
        }),
      ),
    ).toMatchObject({ stimulus: 'Mi nombre es Ana.', accepted: ["My name's Ana."] });
  });

  it('una fila ilegible no se clasifica (queda como no respuesta)', () => {
    expect(
      errorInputFromRow(
        row({ payload: { type: 'nope' }, response: { kind: 'text', value: 'x' }, answer: 'y' }),
      ),
    ).toBeNull();
    expect(
      errorInputFromRow(
        row({ payload: { type: 'translate_write' }, response: { kind: 'text' }, answer: 'y' }),
      ),
    ).toBeNull();
    expect(classificationRow(row({ payload: null, response: null, answer: '' }))).toMatchObject({
      ignored: 'not_an_answer',
      tags: [],
      classifier_version: CLASSIFIER_VERSION,
    });
  });

  it('clasifica y deja la fila lista para guardar', () => {
    expect(classificationRow(HAS_WENT)).toMatchObject({
      attempt_id: 7,
      target_language: 'en',
      source_language: 'es',
      ignored: null,
      tags: [{ pattern: 'en.perfect_participle', given: 'went', expected: 'gone' }],
      given_text: "Mom isn't here. She has went to the supermarket.",
      classifier_version: CLASSIFIER_VERSION,
    });
  });
});

describe('respuesta del Coach', () => {
  const saved = (n: number) =>
    Array.from({ length: n }, (_, i) => ({ ...classificationRow({ ...HAS_WENT, attempt_id: i }) }));

  it('arma los patrones con su texto y los ejemplos reales', () => {
    const res = buildCoachPatterns({
      target_language: 'en',
      source_language: 'es',
      rows: saved(3),
    });
    expect(res).toMatchObject({ supported: true, errors: 3, withPattern: 3 });
    expect(res.patterns[0]).toMatchObject({
      pattern: 'en.perfect_participle',
      count: 3,
      title: 'Con have/has usas «went» en lugar de «gone»',
    });
    expect(res.patterns[0]!.examples[0]!.givenText).toContain('has went');
  });

  it('los cursos con reglas y kit muestran patrones', () => {
    expect(PATTERN_COURSES).toEqual([
      'en<es',
      'it<es',
      'fr<es',
      'es<en',
      'pt<es',
      'zh<es',
      'en<it',
      'en<fr',
      'en<pt',
    ]);
  });

  it('un curso sin reglas propias no muestra patrones (se guardan igual)', () => {
    const res = buildCoachPatterns({
      target_language: 'es',
      source_language: 'fr',
      rows: saved(2),
    });
    expect(res).toMatchObject({ supported: false, errors: 2, patterns: [] });
    // Italiano para quien habla inglés: tampoco, hasta que tenga reglas propias.
    expect(
      buildCoachPatterns({ target_language: 'it', source_language: 'en', rows: saved(2) }),
    ).toMatchObject({ supported: false, patterns: [] });
  });

  it('las filas guardadas se leen con tolerancia (etiquetas raras se descartan)', () => {
    expect(
      classificationFromRow({
        attempt_id: 1,
        ignored: 'algo',
        tags: [
          { pattern: 'x' },
          { pattern: 'spelling', given: 'a', expected: 'b', confidence: 'high' },
        ],
        given_text: 'a',
        expected_text: 'b',
      }),
    ).toEqual({
      tags: [{ pattern: 'spelling', given: 'a', expected: 'b', confidence: 'high' }],
      ignored: undefined,
      givenText: 'a',
      expectedText: 'b',
    });
  });

  it('sin errores: respuesta vacía, no falla', () => {
    expect(
      buildCoachPatterns({ target_language: 'en', source_language: 'es', rows: [] }),
    ).toMatchObject({
      supported: true,
      errors: 0,
      withPattern: 0,
      patterns: [],
    });
  });
});
