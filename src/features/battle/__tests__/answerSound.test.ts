import { answerSound } from '../answerSound';

describe('answerSound', () => {
  it('sólo suena el acierto cada 3 seguidos, siempre el mismo sonido', () => {
    const sounds = Array.from({ length: 9 }, (_, i) => answerSound(true, i + 1));
    expect(sounds.map((s, i) => (s ? `${i + 1}:${s}` : null)).filter(Boolean)).toEqual([
      '3:correct',
      '6:correct',
      '9:correct',
    ]);
  });

  it('cada error suena', () => {
    expect(answerSound(false, 0)).toBe('incorrect');
  });
});
