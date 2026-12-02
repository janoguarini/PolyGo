/**
 * Ayudas de los tests del Coach: cada ejercicio armado se tiene que poder responder bien y mal con
 * el corrector de la app (el mismo que usa la sesión: coachCheckAnswer).
 */
import { coachCheckAnswer as checkAnswer } from '../../coachSession';
import type { Exercise, UserAnswer } from '../../exercises';

/** Respuesta correcta de un ejercicio armado por el Coach. */
export function rightAnswer(e: Exercise): UserAnswer {
  switch (e.payload.type) {
    case 'fill_blank':
    case 'translation_choice':
      return { kind: 'option', value: e.answer };
    case 'order_words':
      return { kind: 'tokens', value: e.answer.replace(/[.,!?]/g, '').split(/\s+/) };
    default:
      return { kind: 'text', value: e.answer };
  }
}

/** Una respuesta equivocada (la otra opción, o lo que había escrito). */
export function wrongAnswer(e: Exercise): UserAnswer {
  const p = e.payload;
  if (p.type === 'fill_blank' || p.type === 'translation_choice') {
    return { kind: 'option', value: p.options.find((o) => o !== e.answer)! };
  }
  if (p.type === 'order_words')
    return { kind: 'tokens', value: [...(rightAnswer(e).value as string[])].reverse() };
  if (p.type === 'translate_write') return { kind: 'text', value: p.source };
  return { kind: 'text', value: 'zzzz' };
}

/** Cada ejercicio se puede responder bien y mal con el corrector de la app. */
export function expectPlayable(e: Exercise) {
  expect(checkAnswer(e, rightAnswer(e)).correct).toBe(true);
  expect(checkAnswer(e, wrongAnswer(e)).correct).toBe(false);
  const p = e.payload;
  if (p.type === 'fill_blank' || p.type === 'translation_choice') {
    expect(p.options).toContain(e.answer);
    expect(new Set(p.options).size).toBe(p.options.length);
  }
  if (p.type === 'order_words') {
    expect([...p.tokens].sort()).toEqual(
      e.answer
        .replace(/[.,!?]/g, '')
        .split(/\s+/)
        .sort(),
    );
  }
}
