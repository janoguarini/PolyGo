/**
 * Ayudas de los tests del Coach: cada ejercicio armado se tiene que poder responder bien y mal con
 * el corrector de la app (el mismo que usa la sesión: coachCheckAnswer).
 */
import { coachCheckAnswer as checkAnswer } from '../../coachSession';
import type { Exercise, UserAnswer } from '../../exercises';
import { HAN } from '../../languages';

const PUNCTUATION = /[.,!?。？！，、]/g;

/**
 * Las fichas en el orden de la respuesta. En chino la respuesta va sin espacios («我明天去北京。»):
 * se reconstruye emparejando las fichas contra la frase.
 */
function orderedTokens(tokens: readonly string[], answer: string): string[] | null {
  if (!HAN.test(answer)) return answer.replace(PUNCTUATION, '').split(/\s+/);
  const text = answer.replace(PUNCTUATION, '').replace(/\s+/g, '');
  const go = (at: number, left: readonly string[]): string[] | null => {
    if (at === text.length) return left.length === 0 ? [] : null;
    for (const t of new Set(left)) {
      if (!text.startsWith(t, at)) continue;
      const rest = [...left];
      rest.splice(rest.indexOf(t), 1);
      const tail = go(at + t.length, rest);
      if (tail) return [t, ...tail];
    }
    return null;
  };
  return go(0, tokens);
}

/** Respuesta correcta de un ejercicio armado por el Coach. */
export function rightAnswer(e: Exercise): UserAnswer {
  switch (e.payload.type) {
    case 'fill_blank':
    case 'translation_choice':
      return { kind: 'option', value: e.answer };
    case 'order_words':
      return { kind: 'tokens', value: orderedTokens(e.payload.tokens, e.answer) ?? [] };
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
    // Las fichas son exactamente las palabras de la respuesta (en chino, la frase sin espacios).
    const ordered = orderedTokens(p.tokens, e.answer);
    expect(ordered).not.toBeNull();
    expect([...p.tokens].sort()).toEqual([...ordered!].sort());
    expect(p.tokens.filter((t) => /[.,!?。？！，、]/.test(t))).toEqual([]);
  }
}
