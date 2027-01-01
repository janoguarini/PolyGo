import { act, fireEvent, render, screen } from '@testing-library/react-native';

import type { Exercise } from '@shared/exercises';

import { AnswerInput } from '../components/AnswerInput';
import { ExercisePrompt } from '../components/ExercisePrompt';
import { isEcho, splitReply } from '../reply';

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn(), reapplyAudioMode: jest.fn() }));
jest.mock('../speech', () => ({
  speak: jest.fn(),
  stopSpeaking: jest.fn(),
  prefetchSpeech: jest.fn(),
  spokenText: (s: string) => s,
}));

const split = (question: string, translation: string) => splitReply({ question, translation });
const task = (text: string) => ({ kind: 'task', text });

/** «Contéstale al zorro»: lo que dice él y lo que te toca contestar van por separado. */
describe('splitReply', () => {
  it('saca la consigna del paréntesis de la traducción', () => {
    expect(
      split('Tuo fratello è alto?', '¿Tu hermano es alto? (Responde que no, que es bajo.)'),
    ).toEqual({
      line: 'Tuo fratello è alto?',
      meaning: '¿Tu hermano es alto?',
      task: task('Responde que no, que es bajo.'),
    });
  });

  it('un paréntesis dentro de la consigna, o antes de ella, no la corta', () => {
    expect(
      split('Você saiu?', 'Tu es sorti(e) ? (Réponds que non, que tu es resté(e) chez toi.)'),
    ).toMatchObject({
      meaning: 'Tu es sorti(e) ?',
      task: task('Réponds que non, que tu es resté(e) chez toi.'),
    });
    expect(
      split('Woher kommen Sie?', 'Where are you from? (Formal. Say you’re from Spain.)'),
    ).toMatchObject({
      meaning: 'Where are you from?',
      task: task('Formal. Say you’re from Spain.'),
    });
  });

  it('pista pegada a la pregunta: queda aparte, salvo que la traducción ya traiga la consigna', () => {
    expect(split('Anything else? (una taza de café)', '¿Algo más?')).toEqual({
      line: 'Anything else?',
      meaning: '¿Algo más?',
      task: { kind: 'hint', text: 'una taza de café' },
    });
    expect(split('Como é o seu pai? (alto)', '¿Cómo es tu papá? (Responde que es alto.)')).toEqual({
      line: 'Como é o seu pai?',
      meaning: '¿Cómo es tu papá?',
      task: task('Responde que es alto.'),
    });
  });

  it('consigna sin paréntesis', () => {
    expect(split('Où est la clé?', '¿Dónde está la llave? Responde que en la mesa.')).toMatchObject(
      {
        meaning: '¿Dónde está la llave?',
        task: task('Responde que en la mesa.'),
      },
    );
    expect(split('Dove leggi?', 'Say where you read (sul giornale…).')).toMatchObject({
      meaning: '',
      task: task('Say where you read (sul giornale…).'),
    });
  });

  it('sin consigna queda sólo la pregunta', () => {
    expect(split('How are you?', '¿Cómo estás?')).toEqual({
      line: 'How are you?',
      meaning: '¿Cómo estás?',
      task: null,
    });
  });

  it('lo que no es una charla no cambia', () => {
    expect(split('45', 'Escribe el número en letras, en inglés.')).toBeNull();
    expect(split('You are happy.', 'Écris la phrase sous forme de question.')).toBeNull();
    expect(split('🍵', 'Situação: você está em uma cafeteria. Peça isto em inglês.')).toBeNull();
  });
});

it('isEcho: la misma frase, sin mirar mayúsculas ni signos', () => {
  expect(isEcho('how are you', 'How are you?')).toBe(true);
  expect(isEcho('I am fine', 'How are you?')).toBe(false);
  expect(isEcho('?', '…')).toBe(false);
});

const exercise = (question: string, answer: string): Exercise => ({
  id: 'e1',
  lessonId: 'l1',
  position: 1,
  type: 'short_answer',
  skill: 'vocabulary',
  prompt: 'Responde en inglés',
  payload: { type: 'short_answer', question, translation: '¿Cómo estás?' },
  answer,
  acceptedAnswers: [],
  explanation: null,
  difficulty: 1,
  recommendedSeconds: 20,
  wordIds: [],
});

describe('copiar la pregunta del zorro', () => {
  const type = async (e: Exercise, text: string) => {
    const onSubmit = jest.fn();
    await render(<AnswerInput exercise={e} seed="s" disabled={false} onSubmit={onSubmit} />);
    await act(async () =>
      fireEvent.changeText(screen.getByLabelText('Tu respuesta en inglés'), text),
    );
    const check = () => act(async () => fireEvent.press(screen.getByText('Comprobar')));
    await check();
    return { onSubmit, check };
  };

  it('avisa una vez sin corregir; si insiste, se corrige', async () => {
    const { onSubmit, check } = await type(exercise('How are you?', "I'm fine."), 'how are you');
    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByText(/Eso es lo que te dijo el zorro/)).toBeTruthy();
    await check();
    expect(onSubmit).toHaveBeenCalledWith({ kind: 'text', value: 'how are you' });
  });

  it('si repetirla es la respuesta, se corrige directo', async () => {
    const { onSubmit } = await type(exercise('Good morning!', 'Good morning!'), 'good morning');
    expect(onSubmit).toHaveBeenCalled();
  });
});

it('el título dice a quién le contestas', async () => {
  await render(<ExercisePrompt exercise={exercise('How are you?', "I'm fine.")} />);
  expect(screen.getByText('Contéstale al zorro en inglés')).toBeTruthy();
});
