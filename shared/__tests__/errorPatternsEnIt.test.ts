import {
  classifyError,
  describePattern,
  summarizePatterns,
  type ErrorInput,
} from '../coachPatterns';
import { buildCoachSession } from '../coachSession';
import { ITALIAN_LEAK } from '../errorPatternsEnIt';
import { englishCollisions } from './fixtures/englishCourseWords';
import { expectPlayable } from './fixtures/coachPlayable';

/**
 * Inglés para quien habla italiano. Al 2026-12-02 no hay errores reales del curso en producción (un
 * solo inscripto, ningún error en primer intento): todos los casos son típicos, escritos a mano.
 */
const course = { target: 'en', source: 'it' };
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

describe('inglés para italianos (casos típicos)', () => {
  it('falsos amigos del italiano', () => {
    expect(patterns('I currently live in Rome.', 'i actually live in rome')).toEqual([
      'en.false_friend',
    ]);
    expect(patterns('My room is very small.', 'my camera is very small')).toEqual([
      'en.false_friend',
    ]);
    expect(patterns('I bought it at the bookstore.', 'i bought it at the library')).toEqual([
      'en.false_friend',
    ]);
    expect(pick('This bed is very ___.', 'soft', 'morbid')).toEqual(['en.false_friend']);
    expect(title('I currently live in Rome.', 'i actually live in rome')).toBe(
      'Falso amico: «actually» non è «attualmente»',
    );
    // Si se escribe igual en los dos idiomas, el título no dice «camera non è camera».
    expect(title('My room is very small.', 'my camera is very small')).toBe(
      'Falso amico: in inglese «camera» è un’altra cosa',
    );
    // «large» por «long» es un falso amigo del español, no del italiano («lungo»): otra palabra.
    expect(patterns('I wrote a long email.', 'i wrote a large email')).toEqual(['confusion']);
  });

  it('el italiano que se cuela', () => {
    expect(patterns('My brother is tall.', 'mio brother is tall')).toEqual(['en.l1_leak']);
    expect(patterns('I like coffee with milk.', 'i like coffee con milk')).toEqual(['en.l1_leak']);
    expect(patterns('I am very tired.', 'i am molto tired')).toEqual(['en.l1_leak']);
    expect(patterns('I do not eat meat.', 'i non eat meat')).toContain('en.l1_leak');
    expect(pick('___ name is Marco.', 'My', 'Mio')).toEqual(['en.l1_leak']);
    expect(title('My brother is tall.', 'mio brother is tall')).toBe(
      'Ti scappa l’italiano: «mio» invece di «my»',
    );
    // Toda la frase en italiano: otra frase, no un patrón.
    expect(write('My brother is tall.', 'mio fratello è alto').ignored).toBe('off_target');
    // Las palabras del español no son italiano colado en este curso.
    expect(patterns('My brother is tall.', 'mi brother is tall')).not.toContain('en.l1_leak');
  });

  it('calcos del italiano: due volte, articoli, piacere mio', () => {
    expect(patterns('I have been to England twice.', 'i have been to england two times')).toEqual([
      'en.twice',
    ]);
    expect(title('I have been to England twice.', 'i have been to england two times')).toBe(
      'Traduci «due volte» parola per parola',
    );
    expect(patterns('I am a teacher.', 'i am teacher')).toEqual(['en.article']);
    expect(patterns('I like music.', 'i like the music')).toEqual(['en.article']);
    expect(patterns('Nice to meet you too.', 'nice to meet you')).toEqual(['en.too']);
    // «also» en lugar de «too»: el núcleo (igual que en en<es) lo da como confusión entre las dos.
    expect(patterns('Nice to meet you too.', 'nice to meet you also')).toEqual(['confusion']);
  });

  it('el núcleo del inglés funciona igual, con textos en italiano', () => {
    expect(patterns('She plays tennis.', 'she play tennis')).toEqual(['en.third_person_s']);
    expect(pick('She has ___ to the supermarket.', 'gone', 'went')).toEqual([
      'en.perfect_participle',
    ]);
    expect(title('She plays tennis.', 'she play tennis')).toBe(
      'Ti sfugge la -s: «play» invece di «plays»',
    );
    expect(title('They were at home.', 'they was at home')).toBe('Confondi «was» con «were»');
    // Orden válido con la expresión de tiempo al principio: no es error.
    expect(
      classifyError(
        en({
          type: 'order_words',
          stimulus: null,
          expected: 'I wrote a letter yesterday.',
          response: { kind: 'tokens', value: ['yesterday', 'I', 'wrote', 'a', 'letter'] },
        }),
      ).ignored,
    ).toBe('possibly_valid');
  });

  it('ninguna palabra «italiana» es también inglesa (todo el curso A1–B2)', () => {
    expect(englishCollisions(ITALIAN_LEAK)).toEqual([]);
  });
});

describe('sesión', () => {
  it('con los patrones del banco: jugable y en italiano', () => {
    const errs = [
      en({
        type: 'translate_write',
        stimulus: 'Attualmente vivo a Roma.',
        expected: 'I currently live in Rome.',
        response: text('i actually live in rome'),
      }),
      en({
        type: 'translate_write',
        stimulus: 'Mio fratello è alto.',
        expected: 'My brother is tall.',
        response: text('mio brother is tall'),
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
    expect(plan.exercises.map((e) => e.prompt)).toContain('Scrivilo bene in inglese');
  });
});
