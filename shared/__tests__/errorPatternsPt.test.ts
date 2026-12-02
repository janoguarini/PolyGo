import {
  classifyError,
  describePattern,
  summarizePatterns,
  type ErrorInput,
} from '../coachPatterns';
import { buildCoachSession } from '../coachSession';
import { expectPlayable } from './fixtures/coachPlayable';

/**
 * Portugués para hispanohablantes. Al 2026-12-02 no hay errores reales del curso en producción: todos
 * los casos son típicos, escritos a mano.
 */
const pt = (e: Omit<ErrorInput, 'target' | 'source' | 'accepted'> & { accepted?: string[] }) =>
  ({ target: 'pt', source: 'es', accepted: [], ...e }) as ErrorInput;
const text = (value: string) => ({ kind: 'text', value }) as const;
const option = (value: string) => ({ kind: 'option', value }) as const;
const course = { target: 'pt', source: 'es' };
const write = (expected: string, answer: string, accepted: string[] = []) =>
  classifyError(
    pt({ type: 'translate_write', stimulus: 'x', expected, accepted, response: text(answer) }),
  );
const patterns = (expected: string, answer: string, accepted: string[] = []) =>
  write(expected, answer, accepted).tags.map((t) => t.pattern);
const pick = (sentence: string, expected: string, chosen: string) =>
  classifyError(
    pt({
      type: 'fill_blank',
      stimulus: sentence,
      expected,
      options: [expected, chosen],
      response: option(chosen),
    }),
  ).tags.map((t) => t.pattern);
const title = (expected: string, answer: string) =>
  describePattern(summarizePatterns([write(expected, answer)])[0]!, course).title;

describe('reglas de portugués (casos típicos de hispanohablantes)', () => {
  it('persona del verbo: irregulares siempre, regulares sólo con el sujeto delante', () => {
    expect(patterns('Eu sou de Lima.', 'eu é de lima')).toEqual(['pt.verb_person']);
    expect(patterns('Nós temos um cachorro.', 'nós tem um cachorro')).toEqual(['pt.verb_person']);
    expect(patterns('Eu falo português.', 'eu fala português')).toEqual(['pt.verb_person']);
    expect(pick('Vocês ___ à praia?', 'vão', 'vai')).toEqual(['pt.verb_person']);
    expect(title('Eu sou de Lima.', 'eu é de lima')).toBe(
      'Cambias la persona del verbo: «é» en lugar de «sou»',
    );
    // Sin sujeto delante, «fala» / «falo» no se afirma.
    expect(patterns('A Ana fala inglês.', 'a ana falo inglês')).toEqual(['confusion']);
  });

  it('gostar de', () => {
    expect(patterns('Eu gosto de chocolate.', 'eu gosto chocolate')).toEqual(['pt.gostar_de']);
    expect(patterns('Ela gosta de futebol.', 'ela gosta o futebol')).toEqual(['pt.gostar_de']);
    expect(patterns('Eu gosto de café.', 'me gusta café')).toEqual(['pt.gostar_de']);
    expect(patterns('Ela gosta muito de dançar.', 'ela gosta muito dançar')).toEqual([
      'pt.gostar_de',
    ]);
    // Puso el «de» y le faltó el artículo: no es el «de» de gostar.
    expect(patterns('Você gosta do Rio?', 'você gosta de rio')).not.toContain('pt.gostar_de');
    expect(title('Eu gosto de chocolate.', 'eu gosto chocolate')).toBe(
      'Con gostar va «de»: «gosto de», no «gosto»',
    );
  });

  it('contracciones', () => {
    expect(patterns('Eu moro no Brasil.', 'eu moro em o brasil')).toEqual(['pt.contraction']);
    expect(patterns('A casa da Ana é grande.', 'a casa de a ana é grande')).toEqual([
      'pt.contraction',
    ]);
    expect(patterns('O livro está na mesa.', 'o livro está en la mesa')).toEqual([
      'pt.contraction',
    ]);
    expect(pick('Vamos ___ praia?', 'à', 'a a')).toEqual(['pt.contraction']);
    expect(title('Eu moro no Brasil.', 'eu moro em o brasil')).toBe('«em o» se dice «no»');
  });

  it('género: distinto del español, artículos y adjetivos', () => {
    expect(patterns('O leite está frio.', 'a leite está frio')).toEqual(['pt.gender_es']);
    expect(patterns('A viagem foi longa.', 'o viagem foi longa')).toEqual(['pt.gender_es']);
    expect(title('O leite está frio.', 'a leite está frio')).toBe(
      'En portugués es «o leite», no «a leite»',
    );
    expect(patterns('A casa é nova.', 'o casa é nova')).toEqual(['pt.gender']);
    expect(patterns('Ela é brasileira.', 'ela é brasileiro')).toEqual(['pt.gender']);
    expect(patterns('Ela é muito alta.', 'ela é muito alto')).toEqual(['pt.gender']);
    // Con eu / você el género depende de quién habla o escucha: las dos valen.
    expect(write('Eu sou brasileiro.', 'eu sou brasileira').ignored).toBe('possibly_valid');
    expect(write('Você é brasileiro?', 'você é brasileira').ignored).toBe('possibly_valid');
    // «menina» por «menino» con el artículo bien: otra palabra, no el género.
    expect(patterns('O menino come pão.', 'o menina come pão')).toEqual(['confusion']);
  });

  it('el español que se cuela y la ortografía del español', () => {
    expect(patterns('O Pedro e a Ana são amigos.', 'o pedro y a ana são amigos')).toEqual([
      'pt.spanish_leak',
    ]);
    expect(patterns('A casa é muito grande.', 'a casa é muy grande')).toEqual(['pt.spanish_leak']);
    expect(patterns('Eu gosto desta canção.', 'eu gosto desta canción')).toEqual([
      'pt.spelling_es',
    ]);
    expect(patterns('São Paulo é uma cidade grande.', 'são paulo é uma ciudad grande')).toEqual([
      'pt.spelling_es',
    ]);
    expect(patterns('Eles falam português.', 'eles falan português')).toEqual(['pt.spelling_es']);
    expect(patterns('Eu moro na Espanha.', 'eu moro na españa')).toEqual(['pt.spelling_es']);
    expect(patterns('A mulher do Pedro é médica.', 'a mujer do pedro é médica')).toEqual([
      'pt.spelling_es',
    ]);
    expect(patterns('Eu não gosto de peixe.', 'eu no gosto de peixe')).toEqual(['pt.spanish_leak']);
    // Toda la frase en español: otra frase, no un patrón.
    expect(write('Eu tenho um cachorro.', 'yo tengo un perro').ignored).toBe('off_target');
    // A medias: lo que se coló.
    expect(patterns('Eu sou de Lima.', 'yo soy de lima')).toEqual([
      'pt.spanish_leak',
      'pt.spanish_leak',
    ]);
  });

  it('tildes: al elegir es el patrón; escrito, la app ya lo perdona y no se cuenta', () => {
    expect(pick('Ela ___ brasileira.', 'é', 'e')).toEqual(['pt.accent']);
    expect(pick('Eu ___ falo alemão.', 'não', 'nao')).toEqual(['pt.accent']);
    expect(patterns('Ela não é médica.', 'ela nao e medico')).toEqual(['pt.gender']);
  });

  it('falsos amigos', () => {
    expect(patterns('Qual é o seu sobrenome?', 'qual é o seu apelido')).toEqual([
      'pt.false_friend',
    ]);
    expect(patterns('Eu trabalho num escritório.', 'eu trabalho num oficina')).toContain(
      'pt.false_friend',
    );
    expect(title('Qual é o seu sobrenome?', 'qual é o seu apelido')).toBe(
      'Falso amigo: «apelido» significa «apodo»',
    );
    const c = classifyError(
      pt({
        type: 'translation_choice',
        stimulus: 'apelido',
        expected: 'apodo',
        options: ['apodo', 'apellido'],
        response: option('apellido'),
      }),
    );
    expect(c.tags.map((t) => t.pattern)).toEqual(['pt.false_friend']);
  });

  it('expresiones confundidas, con lo que significa cada una', () => {
    const c = write('Por favor.', 'obrigado');
    expect(c.tags.map((t) => [t.pattern, ...(t.pair ?? [])])).toEqual([
      ['confusion', 'obrigado', 'por favor'],
    ]);
    expect(describePattern(summarizePatterns([c])[0]!, course)).toEqual({
      title: 'Confundes «obrigado» con «por favor»',
      explain: '«obrigado» es «gracias»; «por favor» es «por favor».',
    });
    // «obrigada» por «obrigado»: la misma expresión, no una confusión.
    expect(patterns('Obrigado!', 'obrigada')).not.toContain('confusion');
  });

  it('portugués válido que la esperada no cubre: se descarta', () => {
    expect(write('Eu falo português.', 'falo português').ignored).toBe('possibly_valid');
    expect(
      write('Ontem fui à praia com os meus amigos.', 'ontem fui à praia com meus amigos').ignored,
    ).toBe('possibly_valid');
    expect(write('Hoje o Lucas está em casa.', 'hoje lucas está em casa').ignored).toBe(
      'possibly_valid',
    );
  });

  it('lo que no es un patrón no se inventa', () => {
    expect(patterns('Tenho dois irmãos e uma irmã.', 'tenho dois irmõas e uma irmã')).toEqual([
      'spelling',
    ]);
  });
});

describe('sesión', () => {
  it('con los patrones del banco: jugable y nombrando el portugués', () => {
    const errs = [
      pt({
        type: 'translate_write',
        stimulus: 'Me gusta el chocolate.',
        expected: 'Eu gosto de chocolate.',
        response: text('eu gosto chocolate'),
      }),
      pt({
        type: 'translate_write',
        stimulus: 'Vivo en Brasil.',
        expected: 'Eu moro no Brasil.',
        response: text('eu moro em o brasil'),
      }),
    ];
    const found = summarizePatterns(errs.map(classifyError)).map((s) => ({
      ...s,
      ...describePattern(s, course),
      pair: s.pair ?? null,
    }));
    const plan = buildCoachSession(found, 'seed', { course });
    expect(plan.exercises.length).toBeGreaterThanOrEqual(8);
    plan.exercises.forEach(expectPlayable);
    expect(plan.exercises.map((e) => e.prompt)).toContain('Escríbelo bien en portugués');
  });
});
