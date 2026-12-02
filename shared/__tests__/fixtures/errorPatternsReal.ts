import type { ErrorInput } from '../../errorPatterns';

/** Error de inglés para hispanohablantes. */
const en = (e: Omit<ErrorInput, 'target' | 'source' | 'accepted'> & { accepted?: string[] }) =>
  ({ target: 'en', source: 'es', accepted: [], ...e }) as ErrorInput;
const text = (value: string) => ({ kind: 'text', value }) as const;
const option = (value: string) => ({ kind: 'option', value }) as const;

/**
 * Errores REALES de producción (2026-12-02, curso de inglés, primer intento, anonimizados). Cada uno
 * con lo que el Coach tiene que reconocer.
 */
export const REAL_EN_ERRORS: {
  name: string;
  input: ErrorInput;
  expect: string[] | { ignored: string };
}[] = [
  {
    name: 'has write → written',
    input: en({
      type: 'fill_blank',
      stimulus: 'She has ___ three books.',
      expected: 'written',
      options: ['written', 'wrote', 'write', 'writing'],
      response: option('write'),
    }),
    expect: ['en.perfect_participle'],
  },
  {
    name: 'have taking → taken',
    input: en({
      type: 'fill_blank',
      stimulus: 'I have ___ a lot of photos on this trip.',
      expected: 'taken',
      options: ['taken', 'took', 'take', 'taking'],
      response: option('taking'),
    }),
    expect: ['en.perfect_participle'],
  },
  {
    name: 'have you ever spoke → spoken',
    input: en({
      type: 'fill_blank',
      stimulus: 'Have you ever ___ to a famous person?',
      expected: 'spoken',
      options: ['spoken', 'speak', 'spoke', 'speaking'],
      response: option('spoke'),
    }),
    expect: ['en.perfect_participle'],
  },
  {
    name: 'has went → gone',
    input: en({
      type: 'fill_blank',
      stimulus: "Mom isn't here. She has ___ to the supermarket.",
      expected: 'gone',
      options: ['gone', 'been', 'went', 'go'],
      response: option('went'),
    }),
    expect: ['en.perfect_participle'],
  },
  {
    name: 'have visited… ago',
    input: en({
      type: 'fill_blank',
      stimulus: 'I have visited five countries ___.',
      expected: 'so far',
      options: ['so far', 'last year', 'ago', 'yesterday'],
      response: option('ago'),
    }),
    expect: ['en.perfect_time'],
  },
  {
    name: 'She were → was',
    input: en({
      type: 'fill_blank',
      stimulus: 'She ___ very happy.',
      expected: 'was',
      options: ['was', 'were', 'are', 'be'],
      response: option('were'),
    }),
    expect: ['en.was_were'],
  },
  {
    name: 'a large email (falso amigo de «largo»)',
    input: en({
      type: 'translate_write',
      stimulus: 'Escribí un mail largo.',
      expected: 'I have written a long email.',
      accepted: ["I've written a long email.", 'I wrote a long email.'],
      response: text("I've written a large email"),
    }),
    expect: ['en.false_friend'],
  },
  {
    name: 'I write a long mail → wrote',
    input: en({
      type: 'translate_write',
      stimulus: 'Escribí un mail largo.',
      expected: 'I have written a long email.',
      accepted: ["I've written a long email.", 'I wrote a long email.'],
      response: text('I write a long mail'),
    }),
    expect: ['en.past_tense', 'spelling'],
  },
  {
    name: 'two times in England → twice',
    input: en({
      type: 'translate_write',
      stimulus: 'Estuve en Inglaterra dos veces.',
      expected: 'I have been to England twice.',
      accepted: ["I've been to England twice.", 'I have been in England twice.'],
      response: text('i have been two times in england'),
    }),
    expect: ['en.twice'],
  },
  {
    name: 'mi name is → my (se cuela el español; el nombre no cuenta)',
    input: en({
      type: 'translate_write',
      stimulus: 'Mi nombre es Ana.',
      expected: 'My name is Ana.',
      accepted: ["My name's Ana."],
      response: text('mi name is ama'),
    }),
    expect: ['en.spanish_leak'],
  },
  {
    name: 'messege → message (ortografía; didnt sin apóstrofo no cuenta)',
    input: en({
      type: 'translate_write',
      stimulus: 'No me gustó el tono de su mensaje.',
      expected: "I didn't like the tone of his message.",
      accepted: [
        'I did not like the tone of his message.',
        "I didn't like the tone of her message.",
        'I did not like the tone of her message.',
      ],
      response: text('i didnt like the tone of her messege'),
    }),
    expect: ['spelling'],
  },
  {
    name: 'nice to meet you (sin too)',
    input: en({
      type: 'short_answer',
      stimulus: 'Hi, I am Tom. Nice to meet you.',
      expected: 'Nice to meet you too.',
      accepted: ['Nice to meet you, too.', 'You too.'],
      response: text('nice to meet you'),
    }),
    expect: ['en.too'],
  },
  {
    name: 'hi im ana nice to meet you (saludo de más, sin too)',
    input: en({
      type: 'short_answer',
      stimulus: 'Hi, I am Tom. Nice to meet you.',
      expected: 'Nice to meet you too.',
      accepted: ['Nice to meet you, too.', 'You too.'],
      response: text('hi im ana nice to meet you'),
    }),
    expect: ['en.too'],
  },
  {
    name: 'Thank you (falta el yes)',
    input: en({
      type: 'translate_write',
      stimulus: 'Sí, gracias.',
      expected: 'Yes, thank you.',
      accepted: ['Yes, thanks.', 'Yes please.', 'Yes, please.'],
      response: text('Thank you'),
    }),
    expect: ['missing_word'],
  },
  {
    name: 'please = perdón (significado)',
    input: en({
      type: 'translation_choice',
      stimulus: 'please',
      expected: 'por favor',
      options: ['por favor', 'gracias', 'perdón', 'de nada'],
      response: option('perdón'),
    }),
    expect: ['vocab_meaning'],
  },
  {
    name: 'escuchar: accident por argument',
    input: en({
      type: 'listen_choice',
      stimulus: null,
      expected: "It wasn't an argument, just a misunderstanding.",
      options: [
        "It wasn't an argument, just a misunderstanding.",
        'It was an argument, not a misunderstanding.',
        "It wasn't an accident, just a misunderstanding.",
        "It wasn't an argument, just a mistake.",
      ],
      response: option("It wasn't an accident, just a misunderstanding."),
    }),
    expect: ['sound_alike'],
  },
  {
    name: 'bye y goodbye intercambiados',
    input: en({
      type: 'match_pairs',
      stimulus: null,
      expected: '',
      pairs: [
        { left: 'hello', right: 'hola' },
        { left: 'bye', right: 'chau' },
        { left: 'yes', right: 'sí' },
        { left: 'goodbye', right: 'adiós' },
      ],
      response: {
        kind: 'pairs',
        value: [
          { left: 'bye', right: 'adiós' },
          { left: 'hello', right: 'hola' },
          { left: 'yes', right: 'sí' },
          { left: 'goodbye', right: 'chau' },
        ],
      },
    }),
    expect: ['confusion'],
  },
  {
    name: 'completar la palabra con sólo las letras que faltan',
    input: en({
      type: 'complete_word',
      stimulus: 'g__dbye',
      expected: 'goodbye',
      response: text('oo'),
    }),
    expect: { ignored: 'not_an_answer' },
  },
  {
    name: '«Last year I was a student» es correcto: no es error de la persona',
    input: en({
      type: 'order_words',
      stimulus: null,
      expected: 'I was a student last year.',
      response: { kind: 'tokens', value: ['last', 'year', 'I', 'was', 'a', 'student'] },
    }),
    expect: { ignored: 'possibly_valid' },
  },
  {
    name: 'otra frase entera: no se adivina',
    input: en({
      type: 'short_answer',
      stimulus: 'Why did you say that? (no fue tu intención ser maleducado)',
      expected: "I didn't mean to be rude.",
      accepted: ['I did not mean to be rude.', "I didn't mean to sound rude."],
      response: text('it wasnt your intention being disrespectfull'),
    }),
    expect: { ignored: 'off_target' },
  },
];
