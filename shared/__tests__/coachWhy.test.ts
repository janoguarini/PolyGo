import { answerText, buildGloss, glossTerms, markDiff, NO_GLOSS, whyWrong } from '../coachWhy';
import { COACH_RULES, EN_COLORS, RULE_MAX } from '../coachRules';
import type { Exercise, UserAnswer } from '../exercises';
import { RULE_CASES } from './fixtures/coachRuleCases';

const base = {
  id: 'x',
  lessonId: null,
  position: 1,
  skill: 'grammar',
  prompt: '',
  acceptedAnswers: [],
  explanation: null,
  difficulty: 1,
  recommendedSeconds: 20,
  wordIds: [],
} as unknown as Exercise;

/** La forma corta de los casos → ejercicio y respuesta. */
export function read(short: string): { exercise: Exercise; answer: UserAnswer } {
  if (short.includes(' | ')) {
    const [sentence, answer, given] = short.split(' | ') as [string, string, string];
    return {
      exercise: {
        ...base,
        type: 'fill_blank',
        payload: { type: 'fill_blank', sentence, options: [answer, given], translation: '' },
        answer,
      } as unknown as Exercise,
      answer: { kind: 'option', value: given },
    };
  }
  if (short.includes(' ~ ')) {
    const [answer, given] = short.split(' ~ ') as [string, string];
    return {
      exercise: {
        ...base,
        type: 'order_words',
        payload: { type: 'order_words', tokens: answer.split(' '), translation: '' },
        answer,
      } as unknown as Exercise,
      answer: { kind: 'tokens', value: given.split(' ') },
    };
  }
  const [answer, given] = short.split(' → ') as [string, string];
  return {
    exercise: {
      ...base,
      type: 'translate_write',
      payload: { type: 'translate_write', source: '' },
      answer,
    } as unknown as Exercise,
    answer: { kind: 'text', value: given },
  };
}

const why = (course: string, short: string) => {
  const [target, source] = course.split('<') as [string, string];
  return whyWrong({
    ...read(short),
    fromLesson: false,
    course: { target, source },
    gloss: NO_GLOSS,
  });
};

describe.each(RULE_CASES)('$course $pattern', ({ course, pattern, shows, rule, silent }) => {
  it(`se dice en «${shows}»`, () => {
    expect(why(course, shows)).toEqual({ type: 'topic', text: rule, pattern });
    expect([...rule].length).toBeLessThanOrEqual(RULE_MAX);
  });
  it(`y no en «${silent}»`, () => {
    expect(why(course, silent).text).not.toBe(rule);
    expect(why(course, silent).pattern).not.toBe(pattern);
  });
});

it('todas las reglas tienen su caso', () => {
  const tested = new Set(RULE_CASES.map((r) => `${r.course} ${r.pattern}`));
  const all = Object.entries(COACH_RULES).flatMap(([c, rules]) =>
    Object.keys(rules).map((p) => `${c} ${p}`),
  );
  expect(all.filter((x) => !tested.has(x))).toEqual([]);
});

describe('el color y la cosa', () => {
  it.each([...EN_COLORS])('%s', (color) => {
    expect(why('en<es', `I like the ${color} house ~ I like the house ${color}`).text).toBe(
      `En inglés el color va antes de la cosa: «${color} house».`,
    );
  });
  it.each([
    'I like the big house ~ I like the house big',
    'The red car is new ~ is The red car new',
    'I have a red car ~ car red a have I',
    'An orange juice please ~ An juice orange please',
  ])('no se dice en «%s»', (short) => {
    expect(why('en<es', short).pattern).toBeUndefined();
  });
});

describe('el orden de las explicaciones', () => {
  const kitchen: Exercise = {
    ...base,
    type: 'translation_choice',
    payload: { type: 'translation_choice', word: 'kitchen', options: ['cocina', 'pollo', 'sí'] },
    answer: 'cocina',
  } as Exercise;
  const gloss = buildGloss([
    { text: 'chicken', translation: 'pollo', accepted: [] },
    { text: 'yes', translation: 'sí', accepted: [] },
    { text: 'yeah', translation: 'sí', accepted: [] },
  ]);
  const ask = (e: Exercise, given: string, fromLesson = false, g = gloss, source = 'es') =>
    whyWrong({
      exercise: e,
      answer: { kind: 'option', value: given },
      fromLesson,
      course: { target: 'en', source },
      gloss: g,
    });

  it('primero la de la lección, si es corta y el error es de una lección', () => {
    const short = { ...kitchen, explanation: 'Kitchen es el lugar donde se cocina.' };
    expect(ask(short, 'pollo', true)).toEqual({ type: 'lesson', text: short.explanation });
    expect(ask(short, 'pollo').type).toBe('vocab');
    const long = { ...kitchen, explanation: 'x'.repeat(RULE_MAX + 1) };
    expect(ask(long, 'pollo', true).type).toBe('vocab');
  });

  it('en vocabulario, la otra palabra sólo si está en su curso y no hay dudas', () => {
    expect(ask(kitchen, 'pollo').text).toBe('«kitchen» es «cocina». «chicken» es «pollo».');
    expect(ask(kitchen, 'sí').text).toBe('«kitchen» es «cocina».');
    expect(ask(kitchen, 'pollo', false, NO_GLOSS).text).toBe('«kitchen» es «cocina».');
    expect(ask(kitchen, 'pollo', false, gloss, 'fr').text).toBe(
      '« kitchen », c’est « cocina ». « chicken », c’est « pollo ».',
    );
  });

  it('si no hay nada seguro, no explica', () => {
    expect(why('en<es', 'She is my best friend ~ She is my friend best')).toEqual({
      type: 'mark',
      text: null,
    });
    // Dos errores a la vez: no se sabe cuál contar.
    expect(why('en<es', 'She plays with an apple. → She play with a apple.').type).toBe('mark');
    // Un curso sin kit: vocabulario o la marca.
    expect(why('de<es', 'Ich ___ müde. | bin | ist').type).toBe('mark');
  });

  it('una palabra con dos significados en el curso no se traduce', () => {
    const g = buildGloss([
      { text: 'watch', translation: 'reloj', accepted: [] },
      { text: 'watch', translation: 'mirar', accepted: [] },
    ]);
    expect(g.meaningOf('watch')).toBeNull();
    expect(g.wordFor('reloj')).toBe('watch');
  });

  it('busca en el curso las opciones y las palabras de la respuesta', () => {
    expect(glossTerms([kitchen])).toEqual(['cocina', 'pollo', 'sí', 'kitchen']);
  });
});

describe('la marca', () => {
  const show = (given: string, right: string) => {
    const d = markDiff(given, right);
    const s = (l: typeof d.given) =>
      l.map((p) => (p.marked ? `[${p.text.trim()}]` : p.text.trim())).join(' ');
    return [s(d.given), s(d.right)];
  };
  it.each([
    ['I have a car red', 'I have a red car.', 'I have a [car red]', 'I have a [red car.]'],
    ['You am tired', 'You are tired.', 'You [am] tired', 'You [are] tired.'],
    ['Nice to meet you', 'Nice to meet you too', 'Nice to meet you', 'Nice to meet you [too]'],
    ['She is a very tall', 'She is tall', 'She is [a very] tall', 'She is tall'],
    ['我是很高', '我很高', '我 [是] 很高', '我很高'],
  ])('«%s» por «%s»', (given, right, a, b) => {
    expect(show(given, right)).toEqual([a, b]);
  });
  it('junta los trozos sin perder espacios', () => {
    const d = markDiff('You am tired', 'You are tired.');
    expect(d.right.map((p) => p.text).join('')).toBe('You are tired.');
    expect(answerText({ kind: 'tokens', value: ['a', 'b'] })).toBe('a b');
  });
});
