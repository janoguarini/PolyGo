import {
  classifyError,
  describePattern,
  summarizePatterns,
  type ErrorInput,
} from '../coachPatterns';
import { buildCoachSession } from '../coachSession';
import { PORTUGUESE_LEAK } from '../errorPatternsEnPt';
import { englishCollisions } from './fixtures/englishCourseWords';
import { expectPlayable } from './fixtures/coachPlayable';

/**
 * Inglés para quien habla portugués de Brasil. Al 2026-12-02 no hay errores reales del curso en
 * producción (nadie inscripto): todos los casos son típicos, escritos a mano.
 */
const course = { target: 'en', source: 'pt' };
const en = (e: Omit<ErrorInput, 'target' | 'source' | 'accepted'> & { accepted?: string[] }) =>
  ({ ...course, accepted: [], ...e }) as ErrorInput;
const text = (value: string) => ({ kind: 'text', value }) as const;
const option = (value: string) => ({ kind: 'option', value }) as const;
const write = (expected: string, answer: string, accepted: string[] = []) =>
  classifyError(
    en({ type: 'translate_write', stimulus: 'x', expected, accepted, response: text(answer) }),
  );
const patterns = (expected: string, answer: string, accepted: string[] = []) =>
  write(expected, answer, accepted).tags.map((t) => t.pattern);
const pick = (sentence: string, expected: string, chosen: string) =>
  classifyError(
    en({
      type: 'fill_blank',
      stimulus: sentence,
      expected,
      options: [expected, chosen],
      response: option(chosen),
    }),
  ).tags.map((t) => t.pattern);
const title = (expected: string, answer: string) =>
  describePattern(summarizePatterns([write(expected, answer)])[0]!, course).title;

describe('inglés para brasileños (casos típicos)', () => {
  it('falsos amigos del portugués', () => {
    expect(patterns('I intend to travel next year.', 'i pretend to travel next year')).toEqual([
      'en.false_friend',
    ]);
    expect(patterns('Pull the door.', 'push the door')).toEqual(['en.false_friend']);
    expect(patterns('My relatives live in Recife.', 'my parents live in recife')).toEqual([
      'en.false_friend',
    ]);
    expect(patterns('That man is strange.', 'that man is exquisite')).toEqual(['en.false_friend']);
    expect(pick('I watch movies with ___ in English.', 'subtitles', 'legends')).toEqual([
      'en.false_friend',
    ]);
    expect(title('I intend to travel next year.', 'i pretend to travel next year')).toBe(
      'Falso amigo: “pretend” não é “pretender”',
    );
    expect(title('What is the date of the party?', 'what is the data of the party')).toBe(
      'Falso amigo: em inglês “data” é outra coisa',
    );
  });

  it('el portugués que se cuela', () => {
    expect(patterns('My brother is tall.', 'meu brother is tall')).toEqual(['en.l1_leak']);
    expect(patterns('I like coffee with milk.', 'i like coffee com milk')).toEqual(['en.l1_leak']);
    expect(patterns('I am very tired.', 'i am muito tired')).toEqual(['en.l1_leak']);
    expect(pick('I do ___ eat meat.', 'not', 'não')).toEqual(['en.l1_leak']);
    expect(title('My brother is tall.', 'meu brother is tall')).toBe(
      'O português escapa: “meu” em vez de “my”',
    );
    // Toda la frase en portugués: otra frase, no un patrón.
    expect(write('My brother is tall.', 'meu irmão é alto').ignored).toBe('off_target');
    // «do» y «as» son inglés: no se cuentan como portugués colado.
    expect(patterns('I like the beach.', 'i like as beach')).not.toContain('en.l1_leak');
  });

  it('calcos del portugués: duas vezes, artigos, você também', () => {
    expect(patterns('I have been to England twice.', 'i have been to england two times')).toEqual([
      'en.twice',
    ]);
    expect(title('I have been to England twice.', 'i have been to england two times')).toBe(
      'Você traduz “duas vezes” palavra por palavra',
    );
    expect(patterns('I am a teacher.', 'i am teacher')).toEqual(['en.article']);
    expect(patterns('I like music.', 'i like the music')).toEqual(['en.article']);
    expect(patterns('Nice to meet you too.', 'nice to meet you')).toEqual(['en.too']);
  });

  it('el núcleo del inglés funciona igual, con textos en portugués', () => {
    expect(patterns('She plays tennis.', 'she play tennis')).toEqual(['en.third_person_s']);
    expect(pick('I have visited five countries ___.', 'so far', 'ago')).toEqual([
      'en.perfect_time',
    ]);
    expect(title('She plays tennis.', 'she play tennis')).toBe(
      'O -s escapa: “play” em vez de “plays”',
    );
  });

  it('ninguna palabra «portuguesa» es también inglesa (todo el curso A1–B2)', () => {
    expect(englishCollisions(PORTUGUESE_LEAK)).toEqual([]);
  });
});

describe('sesión', () => {
  it('con los patrones del banco: jugable y en portugués', () => {
    const errs = [
      en({
        type: 'translate_write',
        stimulus: 'Pretendo viajar no ano que vem.',
        expected: 'I intend to travel next year.',
        response: text('i pretend to travel next year'),
      }),
      en({
        type: 'translate_write',
        stimulus: 'Meu irmão é alto.',
        expected: 'My brother is tall.',
        response: text('meu brother is tall'),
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
    expect(plan.exercises.map((e) => e.prompt)).toContain('Escreva certo em inglês');
  });
});
