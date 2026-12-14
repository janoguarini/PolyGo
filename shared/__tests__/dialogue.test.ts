import { formatDialogue } from '../dialogue';

describe('formatDialogue', () => {
  it.each([
    ['Do you have the ___? — Yes, here it is.', 'A: Do you have the ___?\nB: Yes, here it is.'],
    ['— I love you. — I love you ___.', 'A: I love you.\nB: I love you ___.'],
    ['The phone is ringing. — I ___ answer it!', 'A: The phone is ringing.\nB: I ___ answer it!'],
    ['Te invito a mi fiesta. — ¡___!', 'A: Te invito a mi fiesta.\nB: ¡___!'],
    ['— Te quiero. — Yo también te quiero.', 'A: Te quiero.\nB: Yo también te quiero.'],
    ['— Encantado. — Igualmente.', 'A: Encantado.\nB: Igualmente.'],
    ['Hi! – Hello. – How are you?', 'A: Hi!\nB: Hello.\nA: How are you?'],
    // Turnos ya rotulados en una línea (chino y japonés sin espacios, con signos de ancho completo).
    ['A：谢谢！B：___。', 'A：谢谢！\nB：___。'],
    ['A：你好吗？B：我很好。A：___？', 'A：你好吗？\nB：我很好。\nA：___？'],
    ['A: Thanks! B: ___.', 'A: Thanks!\nB: ___.'],
    ['A：ありがとう。B：___。', 'A：ありがとう。\nB：___。'],
  ])('«%s» → turnos A/B', (input, out) => {
    expect(formatDialogue(input)).toBe(out);
  });

  it.each([
    'She has ___ to the supermarket.',
    'I love it — really.',
    'An ice-cream - please',
    '',
    'How are you?',
    'Plan B: go home.',
  ])('«%s» no es un diálogo: queda igual', (input) => {
    expect(formatDialogue(input)).toBe(input);
  });
});
