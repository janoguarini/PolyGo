import { answerText, buildGloss, glossTerms, markDiff, NO_GLOSS, whyWrong } from '../coachWhy';
import { asWritten, COACH_RULES, EN_COLORS, RULE_MAX } from '../coachRules';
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
    'The house is white and big ~ The house is and white big',
    'My favourite color is blue too ~ My favourite color is too blue',
    'It is black and white ~ It is and black white',
    'I like the blue one ~ I like the one blue',
    'He wants the red small bag ~ He wants the small red bag',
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

  it('primero la de la lección, entera, si el error es de una lección', () => {
    const short = { ...kitchen, explanation: 'Kitchen es el lugar donde se cocina.' };
    expect(ask(short, 'pollo', true)).toEqual({ type: 'lesson', text: short.explanation });
    expect(ask(short, 'pollo').type).toBe('vocab');
    const long = { ...kitchen, explanation: `${'x'.repeat(RULE_MAX)}. Otra línea.` };
    expect(ask(long, 'pollo', true)).toEqual({ type: 'lesson', text: long.explanation });
    // La evidencia de un texto, venga de donde venga.
    const text = {
      ...long,
      type: 'context_choice',
      payload: {
        type: 'context_choice',
        options: ['cocina', 'pollo'],
        stimulus: { kind: 'reading' },
      },
    } as unknown as Exercise;
    expect(ask(text, 'pollo').text).toBe(long.explanation);
  });

  it('en vocabulario, la otra palabra sólo si está en su curso y no hay dudas', () => {
    expect(ask(kitchen, 'pollo').text).toBe('«kitchen» es «cocina». «chicken» es «pollo».');
    expect(ask(kitchen, 'sí').text).toBe('«kitchen» es «cocina».');
    expect(ask(kitchen, 'pollo', false, NO_GLOSS).text).toBe('«kitchen» es «cocina».');
    expect(ask(kitchen, 'pollo', false, gloss, 'fr').text).toBe(
      '« kitchen », c’est « cocina ». « chicken », c’est « pollo ».',
    );
  });

  it('el significado, sólo si es el de esa frase, y nunca de un pedazo de «weren’t»', () => {
    const g = buildGloss([
      { text: 'eat', translation: 'comer', accepted: [] },
      { text: 'drink', translation: 'beber', accepted: [] },
      { text: 'mean', translation: 'significar', accepted: [] },
      { text: 'were', translation: 'estaban', accepted: [] },
      { text: 'come', translation: 'estaban', accepted: ['venir'] },
      { text: 'house', translation: 'la casa', accepted: [] },
      { text: 'horse', translation: 'caballo', accepted: [] },
    ]);
    const said = (sentence: string, right: string, given: string, translation: string) => {
      const { exercise } = read(`${sentence} | ${right} | ${given}`);
      const p = { ...exercise.payload, translation } as Exercise['payload'];
      return ask({ ...exercise, payload: p }, given, false, g).text;
    };
    expect(said('I want to ___ now.', 'eat', 'drink', 'Quiero comer ahora.')).toBe(
      '«eat» es «comer». «drink» es «beber».',
    );
    expect(said('My ___ is big.', 'house', 'horse', 'Mi casa es grande.')).toBe(
      '«house» es «la casa». «horse» es «caballo».',
    );
    expect(said('I didn’t ___ to.', 'mean', 'eat', 'No fue mi intención.')).toBeNull();
    expect(said('They ___ here.', "weren't", "didn't", 'No estaban acá.')).toBeNull();
  });

  it('si la palabra y su significado se escriben igual, no se dice', () => {
    const same = {
      ...kitchen,
      payload: { type: 'translation_choice', word: 'De nada', options: ['de nada', 'gracias'] },
      answer: 'de nada',
    } as Exercise;
    expect(ask(same, 'gracias').text).toBeNull();
    const g = buildGloss([{ text: 'Pollo', translation: 'pollo', accepted: [] }]);
    expect(ask(kitchen, 'pollo', false, g).text).toBe('«kitchen» es «cocina».');
  });

  it('si no hay nada seguro, no explica', () => {
    expect(why('en<es', 'I ___ coffee. | like | am')).toEqual({
      type: 'mark',
      text: null,
    });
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

describe('un hecho de la correcta que se ve', () => {
  const say = (
    short: string,
    {
      course = 'en<es',
      translation = '',
      listen = false,
      accepted = [] as string[],
      known = false,
      g = NO_GLOSS,
    } = {},
  ) => {
    const { exercise, answer } = read(short);
    const [target, source] = course.split('<') as [string, string];
    const p = listen
      ? { type: 'listen_choice', audioText: exercise.answer, options: [] }
      : { ...exercise.payload, translation, source: translation };
    return whyWrong({
      exercise: { ...exercise, type: p.type, payload: p, acceptedAnswers: accepted } as Exercise,
      answer: listen ? { kind: 'option', value: answerText(answer) } : answer,
      fromLesson: false,
      course: { target, source },
      gloss: g,
      isWord: () => known,
    });
  };
  const fact = (text: string) => ({ type: 'fact', text });

  it('varios errores a la vez: el primero que tenga una regla segura', () => {
    const two = say('She was happy yesterday morning → She were happy yesterday mornin');
    expect(two).toEqual(expect.objectContaining({ type: 'topic', pattern: 'en.was_were' }));
    expect(say('We play here every day → We pley hare every day').type).toBe('mark');
  });

  it('dos errores con regla: se dice uno solo', () => {
    const { type, text } = say('She plays with an apple. → She play with a apple.');
    expect(type).toBe('topic');
    expect(text).toMatch(/^(Con «she» va «plays»|Antes de un sonido de vocal)/);
  });

  it('escuchar: dice una, no la otra; con dos diferencias no', () => {
    expect(say('They were here → They are here', { listen: true })).toEqual(
      fact('Dice «were», no «are».'),
    );
    expect(say('They were here → We are here', { listen: true }).type).toBe('mark');
  });

  it('otro orden: qué va después', () => {
    expect(say('She was a good friend ~ She was good a friend')).toEqual(
      fact('En esta frase, después de «was» va «a».'),
    );
    expect(say('are you at home now ~ you are at home now')).toEqual(
      fact('En esta frase va primero «are you».'),
    );
    // La palabra de antes está dos veces, u otra respuesta aceptada va de otra manera.
    expect(say('the cat and the dog run ~ the cat and the run dog').type).toBe('mark');
    expect(
      say('She often is very late ~ late often She very is', {
        accepted: ['late is She often very'],
      }).type,
    ).toBe('mark');
  });

  it('chino: las palabras enteras, como en las fichas', () => {
    expect(say('我 去 学校 看书 ~ 我 学校 去 看书', { course: 'zh<es' }).text).toBe(
      'En esta frase, después de «我» va «去».',
    );
  });

  it('te faltó, con su significado sólo si está en la frase', () => {
    const g = buildGloss([
      { text: 'please', translation: 'por favor', accepted: [] },
      { text: 'on', translation: 'en', accepted: [] },
    ]);
    const t = { translation: 'Un café, por favor', g };
    expect(say('A coffee please → A coffee', t)).toEqual(
      fact('Te faltó «please»: es «por favor».'),
    );
    expect(say('A coffee please → A coffee', { g })).toEqual(fact('Te faltó «please».'));
    expect(
      say('It is on the table → It is the table', { translation: 'Está en la mesa', g }),
    ).toEqual(fact('Te faltó «on».'));
    // Otra aceptada no la lleva, y una palabra de más no se nombra.
    expect(say('A coffee please → A coffe', { ...t, accepted: ['A coffee'] }).type).toBe('mark');
    expect(say('eu sou brasileiro → eu sou de brasileiro', { course: 'pt<es' }).text).toBeNull();
  });

  it('se escribe: una letra, y sólo si lo que puso no existe', () => {
    expect(say('goodbye → goodbie')).toEqual(fact('Se escribe «goodbye».'));
    expect(say('goodbye → goodbie', { known: true }).type).toBe('mark');
    expect(say('car → cer').type).toBe('mark');
    expect(say('walks → walk').type).not.toBe('fact');
  });

  it('sin saber qué es la otra palabra, sólo la correcta, y nunca «on»', () => {
    const g = buildGloss([
      { text: 'house', translation: 'casa', accepted: [] },
      { text: 'on', translation: 'en', accepted: [] },
    ]);
    const { exercise, answer } = read('My ___ is big. | house | horse');
    const ask = (translation: string, e = exercise, a = answer) =>
      whyWrong({
        exercise: { ...e, payload: { ...e.payload, translation } } as Exercise,
        answer: a,
        fromLesson: false,
        course: { target: 'en', source: 'es' },
        gloss: g,
      });
    expect(ask('Mi casa es grande.')).toEqual({ type: 'vocab', text: '«house» es «casa».' });
    expect(ask('Mi hogar es grande.').type).toBe('mark');
    const on = read('It is ___ the table. | on | by');
    expect(ask('Está en la mesa.', on.exercise, on.answer).type).toBe('mark');
  });

  it.each(['es', 'en', 'pt', 'it', 'fr'])('entra en una línea en %s', (source) => {
    const target = source === 'en' ? 'fr' : 'en';
    const course = `${target}<${source}`;
    expect(say('They were here → They are here', { course, listen: true }).type).toBe('fact');
    expect(say('breakfast → brekfast', { course }).type).toBe('fact');
    expect(say('A coffee please → A coffee', { course }).type).toBe('fact');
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

describe('los tonos del chino', () => {
  it.each([
    ['mā → mǎ', 'El tono de «mā» es alto y parejo.'],
    ['chá → chā', 'El tono de «chá» sube.'],
    ['nǐ hǎo → nǐ háo', 'El tono de «hǎo» baja y sube.'],
    ['shì → shǐ', 'El tono de «shì» cae.'],
    // Un tercer tono delante de otro suena subiendo: de ése no se habla.
    ['nǐ hǎo → ni hao', 'El tono de «hǎo» baja y sube.'],
    ['nǐ hǎo → ní hǎo', null],
    ['hěn hǎo → hen hǎo', null],
    ['hěn hǎo → hen háo', 'El tono de «hǎo» baja y sube.'],
    ['nǐ máng → ní máng', 'El tono de «nǐ» baja y sube.'],
  ])('%s', (short, text) => {
    // Eligiendo: al escribir, el corrector ya da por buenos algunos tonos.
    const [answer, value] = (short as string).split(' → ') as [string, string];
    const e = {
      ...base,
      type: 'listen_choice',
      payload: { type: 'listen_choice', audioText: answer, options: [answer, value] },
      answer,
    } as unknown as Exercise;
    expect(
      whyWrong({
        exercise: e,
        answer: { kind: 'option', value },
        fromLesson: false,
        course: { target: 'zh', source: 'es' },
        gloss: NO_GLOSS,
      }).text,
    ).toBe(text);
  });
  it('el neutro no se explica', () => {
    expect(why('zh<es', 'ma → mā').text).toBeNull();
  });
});

describe('la regla muestra la frase como se ve', () => {
  const Q = { es: ['«', '»'], pt: ['“', '”'], it: ['«', '»'], fr: ['« ', ' »'] } as const;
  const cases = (['es', 'pt', 'it', 'fr'] as const).flatMap((s) =>
    (
      [
        ["He ___ at school. | wasn't | weren't", "he wasn't"],
        ["They ___ at school. | weren't | wasn't", "they weren't"],
        ["She ___ at home. | isn't | aren't", "she isn't"],
        ["We ___ ready. | aren't | isn't", "we aren't"],
        ["He ___ like tea. | doesn't | don't", "he doesn't"],
        ['He is ___ English teacher. | an | a', 'an English'],
        ['He ___ at school. | was | were', 'he was'],
      ] as const
    ).map(([short, shows]) => [s, short, `${Q[s][0]}${shows}${Q[s][1]}`] as const),
  );
  it.each(cases)('%s: %s', (source, short, shows) => {
    const { type, text } = why(`en<${source}`, short);
    expect(type).toBe('topic');
    expect(text).toContain(shows);
    expect([...text!].length).toBeLessThanOrEqual(RULE_MAX);
  });

  it('los nombres propios conservan su mayúscula, y el comienzo de la frase no la presta', () => {
    expect(asWritten('«soy de españa»', 'Yo soy de España.')).toBe('«soy de España»');
    expect(asWritten('Con «they» va «were»', 'They were in Paris.')).toBe('Con «they» va «were»');
    expect(asWritten('polish «polish»', 'I polish my Polish shoes.')).toBe('polish «polish»');
  });
});
