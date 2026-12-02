import {
  canonicalForm,
  checkAnswer,
  editDistance,
  normalizeAnswer,
  serializeAnswer,
  TEXT_RULES,
  verdictForText,
} from '../answers';
import type { Exercise, ExercisePayload } from '../exercises';

function exercise(overrides: Partial<Exercise> & { payload: ExercisePayload }): Exercise {
  return {
    id: 'x',
    lessonId: 'l',
    position: 1,
    type: overrides.payload.type,
    skill: 'translation',
    prompt: '',
    answer: '',
    acceptedAnswers: [],
    explanation: null,
    difficulty: 1,
    recommendedSeconds: 20,
    wordIds: [],
    ...overrides,
  };
}

const translate = exercise({
  payload: { type: 'translate_write', source: 'La silla es grande.' },
  answer: 'The chair is big.',
});

const text = (value: string) => ({ kind: 'text' as const, value });

describe('normalizeAnswer', () => {
  it('ignora mayúsculas, espacios extra y puntuación final', () => {
    expect(normalizeAnswer('  The   CHAIR is big!  ')).toBe('the chair is big');
  });

  it('unifica apóstrofos tipográficos', () => {
    expect(normalizeAnswer('I’m fine')).toBe("i'm fine");
  });

  it('quita signos de apertura del español y comas', () => {
    expect(normalizeAnswer('¿Hola, Ana?')).toBe('hola ana');
  });

  it('conserva las tildes', () => {
    expect(normalizeAnswer('Adiós')).toBe('adiós');
    expect(normalizeAnswer('Adiós')).not.toBe(normalizeAnswer('Adios'));
  });
});

describe('canonicalForm', () => {
  it('expande sólo las contracciones de la lista', () => {
    expect(canonicalForm("I'm from Spain")).toBe('i am from spain');
    expect(canonicalForm("She isn't here")).toBe('she is not here');
    expect(canonicalForm("y'all")).toBe("y'all");
  });

  it('expande las contracciones del A2 (pasado, futuro y presente perfecto)', () => {
    expect(canonicalForm("I didn't go")).toBe('i did not go');
    expect(canonicalForm("I'll help you")).toBe('i will help you');
    expect(canonicalForm("I've never been to England")).toBe('i have never been to england');
    expect(canonicalForm("She hasn't called yet")).toBe('she has not called yet');
  });
});

describe('editDistance', () => {
  it('calcula la distancia de Levenshtein', () => {
    expect(editDistance('kitten', 'sitting')).toBe(3);
    expect(editDistance('chair', 'chair')).toBe(0);
    expect(editDistance('', 'abc')).toBe(3);
  });
});

describe('checkAnswer · escritura', () => {
  it('acepta la respuesta exacta normalizada', () => {
    expect(checkAnswer(translate, text('the chair is big')).correct).toBe(true);
    expect(checkAnswer(translate, text('The chair is big.')).correct).toBe(true);
  });

  it('rechaza respuestas incorrectas o vacías', () => {
    expect(checkAnswer(translate, text('The table is big')).correct).toBe(false);
    expect(checkAnswer(translate, text('   ')).correct).toBe(false);
  });

  it('acepta un error de tipeo en respuestas largas y lo marca', () => {
    // Corrección flexible (1.1.0): desde 14 letras se perdonan 2 errores («chiar»: transposición).
    expect(checkAnswer(translate, text('The chiar is big'))).toEqual({
      correct: true,
      typo: true,
      expected: 'The chair is big.',
    });
    expect(checkAnswer(translate, text('The chiar is bgi')).correct).toBe(false);
    const typo = checkAnswer(translate, text('The chair is bigg'));
    expect(typo).toEqual({ correct: true, typo: true, expected: 'The chair is big.' });
  });

  it('no tolera errores en respuestas cortas', () => {
    const short = exercise({
      payload: { type: 'translate_write', source: 'Hola' },
      answer: 'hello',
    });
    expect(checkAnswer(short, text('helo')).correct).toBe(false);
  });

  it('no tolera errores en ejercicios de ortografía', () => {
    const spelling = exercise({
      payload: { type: 'complete_word', masked: 'g__dbye', hint: 'adiós' },
      answer: 'goodbye',
    });
    expect(checkAnswer(spelling, text('goodbye')).correct).toBe(true);
    expect(checkAnswer(spelling, text('Goodbye')).correct).toBe(true);
    expect(checkAnswer(spelling, text('godbye')).correct).toBe(false);
  });

  it('acepta variantes explícitas y contracciones', () => {
    const ex = exercise({
      payload: { type: 'translate_write', source: 'Soy de Argentina.' },
      answer: 'I am from Argentina.',
      acceptedAnswers: ["I'm Argentinian."],
    });
    expect(checkAnswer(ex, text("I'm from Argentina")).correct).toBe(true);
    expect(checkAnswer(ex, text('i’m from argentina')).correct).toBe(true);
    expect(checkAnswer(ex, text('I am Argentinian')).correct).toBe(true);
  });

  it('un apóstrofo que falta: bien, pero con el aviso de ortografía', () => {
    const wasnt = exercise({
      payload: { type: 'translate_write', source: 'Ella no estaba ocupada.' },
      answer: "She wasn't busy.",
    });
    expect(checkAnswer(wasnt, text("She wasn't busy")).correct).toBe(true);
    // Teclado en español: la tilde aguda cuenta como apóstrofo.
    expect(checkAnswer(wasnt, text('She wasn´t busy')).correct).toBe(true);
    expect(checkAnswer(wasnt, text('She was not busy')).correct).toBe(true);
    expect(checkAnswer(wasnt, text('She wasnt busy'))).toEqual({
      correct: true,
      typo: true,
      expected: "She wasn't busy.",
    });

    const clock = exercise({
      payload: { type: 'translate_write', source: 'Son las tres.' },
      answer: "It is three o'clock.",
    });
    expect(checkAnswer(clock, text('It is three oclock'))).toMatchObject({
      correct: true,
      typo: true,
    });
    expect(checkAnswer(clock, text("It is thre o'clock")).correct).toBe(true);
  });
});

describe('checkAnswer · opciones, orden y parejas', () => {
  const choice = exercise({
    payload: { type: 'image_choice', emoji: '🪑', options: ['chair', 'table', 'window', 'door'] },
    answer: 'chair',
  });

  it('compara opciones de forma exacta', () => {
    expect(checkAnswer(choice, { kind: 'option', value: 'chair' }).correct).toBe(true);
    expect(checkAnswer(choice, { kind: 'option', value: 'table' }).correct).toBe(false);
  });

  it('valida el orden de palabras', () => {
    const order = exercise({
      payload: {
        type: 'order_words',
        tokens: ['is', 'The', 'big', 'chair'],
        translation: 'La silla es grande.',
      },
      answer: 'The chair is big.',
    });
    expect(
      checkAnswer(order, { kind: 'tokens', value: ['The', 'chair', 'is', 'big'] }).correct,
    ).toBe(true);
    expect(
      checkAnswer(order, { kind: 'tokens', value: ['The', 'big', 'is', 'chair'] }).correct,
    ).toBe(false);
  });

  it('valida parejas completas y correctas', () => {
    const match = exercise({
      payload: {
        type: 'match_pairs',
        pairs: [
          { left: 'one', right: 'uno' },
          { left: 'two', right: 'dos' },
        ],
      },
    });
    expect(
      checkAnswer(match, {
        kind: 'pairs',
        value: [
          { left: 'two', right: 'dos' },
          { left: 'one', right: 'uno' },
        ],
      }).correct,
    ).toBe(true);
    expect(
      checkAnswer(match, { kind: 'pairs', value: [{ left: 'one', right: 'uno' }] }).correct,
    ).toBe(false);
    expect(
      checkAnswer(match, {
        kind: 'pairs',
        value: [
          { left: 'one', right: 'dos' },
          { left: 'two', right: 'uno' },
        ],
      }).correct,
    ).toBe(false);
  });
});

describe('serializeAnswer', () => {
  it('serializa cada tipo de respuesta', () => {
    expect(serializeAnswer({ kind: 'tokens', value: ['I', 'am'] })).toBe('I am');
    expect(serializeAnswer({ kind: 'pairs', value: [{ left: 'a', right: 'b' }] })).toBe('a=b');
  });
});

describe('chino e idiomas con tildes', () => {
  const write = (answer: string) =>
    exercise({ payload: { type: 'translate_write', source: 'Hola' }, answer });

  it('los números de tono equivalen a las marcas; sin tono es otra respuesta', () => {
    const ex = write('nǐ hǎo');
    expect(checkAnswer(ex, { kind: 'text', value: 'ni3 hao3' }).correct).toBe(true);
    expect(checkAnswer(ex, { kind: 'text', value: 'Nǐ hǎo' }).correct).toBe(true);
    expect(checkAnswer(ex, { kind: 'text', value: 'ni hao' }).correct).toBe(false);
    expect(checkAnswer(ex, { kind: 'text', value: 'ni2 hao3' }).correct).toBe(false);
    expect(canonicalForm('lv4 xie4xie5')).toBe('lǜ xièxie');
    expect(canonicalForm('liu2 gou3')).toBe('liú gǒu');
  });

  it('en chino los espacios entre caracteres y la puntuación china no cuentan', () => {
    const ex = exercise({
      payload: { type: 'order_words', tokens: ['我', '叫', '王明'], translation: '' },
      answer: '我叫王明。',
    });
    expect(checkAnswer(ex, { kind: 'tokens', value: ['我', '叫', '王明'] }).correct).toBe(true);
    expect(checkAnswer(ex, { kind: 'tokens', value: ['叫', '我', '王明'] }).correct).toBe(false);
    expect(normalizeAnswer('你好！')).toBe('你好');
  });

  it('una tilde que falta: bien con aviso de ortografía (nunca «correcta» limpia); el inglés no cambia', () => {
    expect(checkAnswer(write('sì'), { kind: 'text', value: 'si' })).toMatchObject({
      correct: true,
      typo: true,
    });
    expect(checkAnswer(write('não'), { kind: 'text', value: 'nao' })).toMatchObject({
      correct: true,
      typo: true,
    });
    expect(canonicalForm("I'm 25")).toBe('i am 25');
    expect(canonicalForm('very good')).toBe('very good');
  });
});

describe('corrección flexible (corrector 1.1.0): los casos del 2026-12-02', () => {
  const howAreYou = exercise({
    type: 'short_answer',
    payload: { type: 'short_answer', question: 'How are you?', translation: '¿Cómo estás?' },
    answer: "I'm fine, thank you.",
    acceptedAnswers: ["I'm fine, thanks.", "I'm fine.", 'Fine, thank you.', 'Fine.', 'Good.'],
  });
  const tone = exercise({
    payload: { type: 'translate_write', source: 'No me gustó su tono.' },
    answer: "I didn't like his tone.",
  });
  const say = (ex: Exercise, value: string) => checkAnswer(ex, { kind: 'text', value });

  it('pregunta abierta: sin apóstrofo vale con aviso; palabras de más valen', () => {
    expect(say(howAreYou, 'im fine')).toMatchObject({ correct: true, typo: true });
    expect(say(howAreYou, "I'm fine, and you?")).toMatchObject({ correct: true, typo: false });
    expect(say(howAreYou, 'I am fine thank you very much')).toMatchObject({ correct: true });
    expect(say(howAreYou, 'fine thanks and you')).toMatchObject({ correct: true });
    // Lo que no responde la pregunta sigue mal.
    expect(say(howAreYou, 'thank you').correct).toBe(false);
    expect(say(howAreYou, 'I am hungry').correct).toBe(false);
  });

  it('«su»: his, her o their valen igual', () => {
    expect(say(tone, "I didn't like her tone")).toMatchObject({ correct: true, typo: false });
    expect(say(tone, 'I didnt like their tone')).toMatchObject({ correct: true, typo: true });
    expect(say(tone, "I didn't like my tone").correct).toBe(false);
  });

  it('comas, puntos y mayúsculas no importan; contracciones sin apóstrofo, con aviso', () => {
    expect(say(tone, 'i didnt like his tone')).toMatchObject({ correct: true, typo: true });
    expect(say(tone, 'I did not like his tone')).toMatchObject({ correct: true, typo: false });
    expect(say(tone, 'I DIDN’T LIKE HIS TONE!!')).toMatchObject({ correct: true, typo: false });
  });

  it('los ejercicios de ortografía siguen estrictos', () => {
    const spelling = exercise({
      payload: { type: 'complete_word', masked: 'b__utiful', hint: 'hermoso' },
      answer: 'beautiful',
    });
    expect(say(spelling, 'beautifull').correct).toBe(false);
  });
});

describe('corrector 1.2.0: el tipeo se mide por palabra (casos del 2026-12-02)', () => {
  const rules112 = { apostropheTypo: true, flexible: true };
  const verdict = (given: string, expected: string, rules = TEXT_RULES) =>
    verdictForText(given, [expected], true, rules);

  // Errores de gramática que la 1.1.0 (y la regla de 1 letra en la frase de la 1.0.0) aceptaban.
  it.each([
    ['She has write three books.', 'She has written three books.'],
    ['I have taking a lot of photos on this trip.', 'I have taken a lot of photos on this trip.'],
    ['I write a long mail', 'I wrote a long email.'],
    ['She has went to the supermarket', 'She has gone to the supermarket.'],
    ['she play tennis', 'She plays tennis.'],
    ['I eat a apple', 'I eat an apple.'],
    ['mi name is Ana', 'My name is Ana.'],
    ['He is taller then me', 'He is taller than me.'],
    ['She watched TV', 'She watches TV.'],
    ['They is tired', 'They are tired.'],
  ])('«%s» ya no es tipeo de «%s»', (given, expected) => {
    expect(verdict(given, expected).correct).toBe(false);
  });

  it('la 1.1.0 queda igual (congelada): seguía aceptando «has write»', () => {
    expect(
      verdict('She has write three books.', 'She has written three books.', rules112),
    ).toMatchObject({
      correct: true,
      typo: true,
    });
  });

  // Tipeos de verdad: se siguen perdonando, con aviso.
  it.each([
    ['The chiar is big', 'The chair is big.'],
    ['The chair is bigg', 'The chair is big.'],
    ['i didnt like the tone of her messege', "I didn't like the tone of her message."],
    ['I realy like it', 'I really like it.'],
    ['The weather is beautifull today', 'The weather is beautiful today.'],
    ['I am a teachr', 'I am a teacher.'],
    ['I like ice cream', 'I like ice-cream.'],
    ['Good morning', 'Goodmorning'],
  ])('«%s» sigue siendo tipeo de «%s»', (given, expected) => {
    expect(verdict(given, expected)).toMatchObject({ correct: true, typo: true });
  });

  it('más de 2 palabras con tipeo ya no es la frase bien escrita', () => {
    expect(verdict('Teh chiar is beautifull', 'The chair is beautiful.').correct).toBe(false);
  });
});
