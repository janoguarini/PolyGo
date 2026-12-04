import { fireEvent, render, screen } from '@testing-library/react-native';

import type { ArcadeAnswer } from '@shared/arcade';

import { SentenceRush } from '../arcade/SentenceRush';

const view = {
  index: 0,
  kind: 'sentence' as const,
  tokens: ['happy', 'I', 'am'],
  translation: 'Estoy feliz',
};

/** La ficha libre de abajo (la de la frase va antes en el árbol). */
const bankToken = (name: string) => {
  const all = screen
    .getAllByRole('button', { name })
    .filter((b) => !b.props.accessibilityState?.disabled);
  return all.at(-1)!;
};

describe('SentenceRush', () => {
  it('tocar pone y saca palabras; se envía recién con «Listo»', async () => {
    const onAnswer = jest.fn<void, [ArcadeAnswer]>();
    await render(<SentenceRush view={view} onAnswer={onAnswer} />);
    const send = () => screen.getByRole('button', { name: 'Listo' });

    await fireEvent.press(bankToken('happy'));
    // Tocar la palabra puesta en la frase la saca.
    await fireEvent.press(screen.getAllByRole('button', { name: 'happy' })[0]!);
    expect(screen.getAllByRole('button', { name: 'happy' })).toHaveLength(1);

    for (const token of ['I', 'am', 'happy']) await fireEvent.press(bankToken(token));
    // Con todas puestas no se envía solo: se puede corregir el orden antes.
    expect(onAnswer).not.toHaveBeenCalled();
    await fireEvent.press(send());
    expect(onAnswer).toHaveBeenCalledWith({ kind: 'sentence', order: [1, 2, 0] });
  });
});
