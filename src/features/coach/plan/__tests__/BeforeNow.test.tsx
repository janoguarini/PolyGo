import { render, screen } from '@testing-library/react-native';
import * as Reanimated from 'react-native-reanimated';
import { StyleSheet } from 'react-native';

import { BeforeNow } from '../BeforeNow';

jest.mock('@/features/learning/speech', () => ({ speak: jest.fn(), stopSpeaking: jest.fn() }));

const size = (text: string) =>
  StyleSheet.flatten(screen.getByText(text).props.style).fontSize as number;
const LONG = 'My sister would have been very happy if you had come to the party last night';

it.each([false, true])('una palabra: la vieja tachada y «bread = pan» (reducir: %s)', async (r) => {
  jest.spyOn(Reanimated, 'useReducedMotion').mockReturnValue(r);
  await render(<BeforeNow phrase={{ given: 'manteca', text: 'bread', meaning: 'pan' }} />);
  expect(screen.getByLabelText('Antes: manteca. Ahora: bread = pan')).toBeTruthy();
  expect(StyleSheet.flatten(screen.getByText('manteca').props.style)).toMatchObject({
    textDecorationLine: 'line-through',
  });
  expect(size('bread')).toBeGreaterThan(34);
});

it('una frase larga: entera las dos, la correcta más grande y sin límite de renglones', async () => {
  const given = LONG.replace('had come', 'would come');
  await render(<BeforeNow phrase={{ given, text: LONG, meaning: null }} missed />);
  expect(screen.getByLabelText(`Tu respuesta: ${given}. La correcta: ${LONG}`)).toBeTruthy();
  const old = screen.getByText(given);
  const now = screen.getByLabelText(LONG);
  expect(StyleSheet.flatten(now.props.style).fontSize).toBeGreaterThan(size(given));
  for (const line of [old, now]) {
    expect(line.props.numberOfLines).toBeUndefined();
  }
});

it('sin frase vieja se ve sólo la correcta', async () => {
  await render(<BeforeNow phrase={{ given: null, text: 'bread', meaning: 'pan' }} missed />);
  expect(screen.getByLabelText('La correcta: bread = pan')).toBeTruthy();
  expect(screen.queryByText('Tu respuesta')).toBeNull();
});
