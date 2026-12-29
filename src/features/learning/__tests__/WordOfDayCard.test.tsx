import { fireEvent, render, screen } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';

import type { WordRow } from '../api';
import { highlightRange, WordOfDayCard } from '../components/WordOfDayCard';

jest.mock('../speech', () => ({ speak: jest.fn(), stopSpeaking: jest.fn() }));
jest.mock('../hooks', () => ({
  useStudyLanguage: () => ({ script: 'latin' }),
  useWordPool: () => ({ data: [] }),
}));

const marked = (sentence: string, word: string) => {
  const range = highlightRange(sentence, word);
  return range && sentence.slice(...range);
};

test('resalta la expresión entera, también conjugada, y nunca un pedazo de otra palabra', () => {
  expect(marked('Good evening, Ana.', 'good evening')).toBe('Good evening');
  expect(marked('He is running now.', 'run')).toBe('running');
  expect(marked('She gets up at six.', 'get up')).toBe('gets up');
  expect(marked('Then he left.', 'he')).toBe('he');
  expect(marked("I don't know (yet).", "don't")).toBe("don't");
  expect(marked('¿Cuánto cuesta?', '¿cuánto cuesta?')).toBe('¿Cuánto cuesta?');
  expect(marked('Say it (please).', '(please)')).toBe('(please)');
  expect(marked('Nothing here.', 'good evening')).toBeNull();
});

test('la tarjeta: palabra grande en dorado, traducción, ejemplo resaltado, y lo que agrega el Coach', async () => {
  const onPlay = jest.fn();
  const word = {
    text: 'good evening',
    translation_es: 'buenas noches',
    example_en: 'Good evening, Ana.',
    ipa: null,
    romanization: null,
  } as WordRow;
  const { Text } = jest.requireActual('react-native');
  await render(
    <WordOfDayCard word={word} onPlay={onPlay}>
      <Text>Se te escapó en una lección</Text>
    </WordOfDayCard>,
  );
  expect(screen.getByText('⭐ PALABRA DEL DÍA')).toBeTruthy();
  const style = (text: string, i = 0) =>
    StyleSheet.flatten(screen.getAllByText(text)[i]!.props.style);
  // Primero el título; después, dentro del ejemplo, resaltada entera.
  expect(style('Good evening').fontSize).toBe(42);
  expect(style('Good evening', 1).color).toBe(style('Good evening').color);
  expect(screen.getByText('buenas noches')).toBeTruthy();
  expect(screen.getByText('Se te escapó en una lección')).toBeTruthy();
  await fireEvent.press(screen.getAllByRole('button')[0]!);
  expect(onPlay).toHaveBeenCalledTimes(1);
});
