import {
  classifyError,
  describePattern,
  summarizePatterns,
  type ErrorInput,
} from '../coachPatterns';
import { buildCoachSession } from '../coachSession';
import { expectPlayable } from './fixtures/coachPlayable';
import { REAL_IT_ERRORS as REAL } from './fixtures/errorPatternsRealIt';

/** Error de italiano para hispanohablantes. */
const it_ = (e: Omit<ErrorInput, 'target' | 'source' | 'accepted'> & { accepted?: string[] }) =>
  ({ target: 'it', source: 'es', accepted: [], ...e }) as ErrorInput;
const text = (value: string) => ({ kind: 'text', value }) as const;
const option = (value: string) => ({ kind: 'option', value }) as const;
const patterns = (input: ErrorInput) => classifyError(input).tags.map((t) => t.pattern);
const write = (expected: string, answer: string, accepted: string[] = []) =>
  patterns(
    it_({ type: 'translate_write', stimulus: 'x', expected, accepted, response: text(answer) }),
  );

describe('errores reales de italiano', () => {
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

  it('el resumen: lo que más se repite primero, y «prego / a presto» como un solo patrón', () => {
    const summary = summarizePatterns(REAL.map((r) => classifyError(r.input)));
    const top = summary.slice(0, 3).map((s) => s.pattern);
    expect(top).toContain('it.verb_person');
    const prego = summary.find((s) => s.key === 'confusion:a presto↔prego');
    expect(prego?.count).toBe(2);
  });
});

describe('reglas de italiano', () => {
  it('passato prossimo: auxiliar, participio y presente por pasado', () => {
    expect(write('Sono andata al cinema.', 'ho andata al cinema')).toEqual(['it.aux_choice']);
    expect(write('Abbiamo mangiato una pizza.', 'mangiato una pizza')).toEqual(['it.aux_missing']);
    expect(write('Ho scritto una lettera.', 'ho scrivo una lettera')).toEqual(['it.participle']);
    expect(write('Ho parlato con Luca.', 'ho parlo con luca')).toEqual(['it.participle']);
    expect(
      patterns(
        it_({
          type: 'fill_blank',
          stimulus: 'Sabato ___ un bel film.',
          expected: 'ho visto',
          options: ['ho visto', 'vedo'],
          response: option('vedo'),
        }),
      ),
    ).toEqual(['it.passato']);
  });

  it('persona del verbo, también regulares con el sujeto delante', () => {
    expect(write('Noi siamo stanchi.', 'noi sono stanchi')).toEqual(['it.verb_person']);
    expect(write('Loro parlano italiano.', 'loro parla italiano')).toEqual(['it.verb_person']);
  });

  it('género y artículos', () => {
    expect(write('Maria è simpatica.', 'maria è simpatico')).toEqual(['it.gender']);
    expect(write('La casa è bella.', 'il casa è bella')).toEqual(['it.gender']);
    expect(write('Lo studente legge.', 'il studente legge')).toEqual(['it.article_form']);
    expect(write('Ho visto gli amici.', 'ho visto i amici')).toEqual(['it.article_form']);
    expect(write("L'amico di Marco.", 'il amico di marco')).toEqual(['it.article_form']);
  });

  it('posesivo con artículo, salvo un familiar en singular', () => {
    expect(write('La mia casa è grande.', 'mia casa è grande')).toEqual(['it.possessive_article']);
    expect(write('Mia sorella è alta.', 'la mia sorella è alta')).toEqual([
      'it.possessive_article',
    ]);
    // «mia sorella» sin artículo está bien: no hay nada que marcar ahí.
    expect(write('Mia sorella è alta.', 'mia sorela è alta')).toEqual(['it.double_consonant']);
  });

  it('ortografía del español en italiano', () => {
    expect(write('Mia mamma è italiana.', 'mia mama è italiana')).toEqual(['it.double_consonant']);
    expect(write('La mia famiglia è grande.', 'la mia familia è grande')).toEqual([
      'it.spelling_gn_gli',
    ]);
    expect(write('Parlo spagnolo.', 'parlo spañolo')).toEqual(['it.spelling_gn_gli']);
    expect(write('Perché no?', 'perqué no')).toEqual(['it.spelling_c']);
    expect(write('Ho bevuto un caffè.', 'ho bebuto un caffè')).toEqual(['it.spelling_bv']);
  });

  it('se cuela el español', () => {
    expect(write('Il libro è nuovo.', 'el libro es nuevo')).toEqual([
      'it.spanish_leak',
      'it.spanish_leak',
      'it.spanish_leak',
    ]);
    expect(write('Penso che è vero.', 'penso que è vero')).toEqual(['it.spanish_leak']);
  });

  it('falsos amigos', () => {
    expect(write('Esco di casa alle otto.', 'salgo di casa alle otto')).toEqual([
      'it.false_friend',
    ]);
    expect(
      patterns(
        it_({
          type: 'translation_choice',
          stimulus: 'burro',
          expected: 'mantequilla',
          options: ['mantequilla', 'burro'],
          response: option('burro'),
        }),
      ),
    ).toEqual(['it.false_friend']);
  });

  it('lo que no es un patrón no se inventa', () => {
    // Un tipeo simple sigue siendo ortografía, no un hábito del español.
    expect(write('Buongiorno!', 'buongiorrno')).toEqual(['spelling']);
    // «parla» por «parlo» sin sujeto: puede ser otra cosa; no se afirma la persona.
    expect(write('Parlo italiano.', 'parla italiano')).toEqual(['spelling']);
    // Una respuesta en otro orden no es «se te cuela el español».
    expect(write('Molto bene, grazie.', 'grazie molto bene')).not.toContain('it.spanish_leak');
  });
});

describe('de los errores reales a la sesión', () => {
  const course = { target: 'it', source: 'es' };
  const found = summarizePatterns(REAL.map((r) => classifyError(r.input))).map((s) => ({
    ...s,
    ...describePattern(s, course),
    pair: s.pair ?? null,
  }));

  it('los títulos leen sus errores', () => {
    const title = (key: string) => found.find((p) => p.key === key)?.title;
    expect(title('it.verb_person')).toBe('Mezclas las personas del verbo');
    expect(title('confusion:a presto↔prego')).toBe('Confundes «prego» con «a presto»');
    expect(found.find((p) => p.key === 'confusion:a presto↔prego')?.explain).toBe(
      '«prego» es de nada (o «adelante», al ofrecer algo); «a presto» es hasta pronto.',
    );
    expect(title('it.passato')).toBe('«ho letto» es pasado: «leí»');
    for (const p of found) expect(p.title).not.toBe('Un error que se repite');
  });

  it('la sesión: 12 ejercicios jugables, en español y nombrando el italiano', () => {
    const plan = buildCoachSession(found.slice(0, 3), 'seed', { course });
    expect(plan.exercises).toHaveLength(12);
    plan.exercises.forEach(expectPlayable);
    const prompts = new Set(plan.exercises.map((e) => e.prompt));
    expect(prompts).toContain('Escríbelo bien en italiano');
    expect([...prompts].join(' ')).not.toMatch(/inglés/);
  });
});
