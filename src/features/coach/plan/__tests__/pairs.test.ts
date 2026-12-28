import { pairDrills, type PairPhrases } from '@shared/coachPairs';

const data = (over: Partial<PairPhrases> = {}): PairPhrases => ({
  words: [
    { text: 'am', meanings: ['soy / estoy (con I)'] },
    { text: 'are', meanings: ['eres / son / están (con you, we, they)'] },
  ],
  phrases: [
    { text: 'I am happy.', translation: 'Estoy feliz.' },
    { text: 'Are you ready?', translation: '¿Eres tú?' },
    { text: 'They are here, I am not.', translation: 'Ellos están aquí, yo no.' },
    { text: 'We are tired.', translation: 'Cansados.' },
  ],
  ...over,
});
const sentences = (d: ReturnType<typeof pairDrills>) => d?.duels.map((x) => x.sentence) ?? [];

test('sólo frases donde la traducción deja una única respuesta', () => {
  const drills = pairDrills('confusion', ['am', 'are'], data());
  // Con las dos palabras, o sin el significado a la vista, no sirve.
  expect(sentences(drills)).toEqual(['___ you ready?', 'I ___ happy.']);
  expect(drills!.duels[0]).toMatchObject({ answer: 'Are', options: ['Are', 'Am'] });
});

test('dos palabras con el mismo significado no dan frases', () => {
  const same = data({
    words: [
      { text: 'his', meanings: ['su (de él)'] },
      { text: 'her', meanings: ['su (de ella)'] },
    ],
    phrases: [{ text: 'It is his car.', translation: 'Es su auto.' }],
  });
  expect(pairDrills('confusion', ['his', 'her'], same)).toBeNull();
});

test('un significado confundido busca la palabra que sí lo tiene, con o sin artículo', () => {
  const words = data({
    words: [
      { text: 'la leche', meanings: ['milk'] },
      { text: 'el agua', meanings: ['the water'] },
    ],
    phrases: [{ text: 'Odio la leche.', translation: 'I hate milk.' }],
  });
  expect(pairDrills('vocab_meaning', ['leche', 'water'], words)!.duels).toEqual([
    {
      sentence: 'Odio la ___.',
      answer: 'leche',
      options: ['leche', 'agua'],
      help: 'I hate milk.',
    },
  ]);
});

test('sin par, sin datos o con banco propio no inventa nada', () => {
  expect(pairDrills('confusion', null, data())).toBeNull();
  expect(pairDrills('confusion', ['am', 'are'], null)).toBeNull();
  expect(pairDrills('en.article', ['a', 'an'], data())).toBeNull();
});
