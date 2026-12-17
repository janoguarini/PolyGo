import { act, fireEvent, render, screen } from '@testing-library/react-native';

import type { Exercise } from '@shared/exercises';

import { SessionPlayer } from '../components/SessionPlayer';
import { __resetListeningPause, listeningPaused, pauseListening } from '../listeningPause';
import { speak } from '../speech';

jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return {
    SafeAreaView: View,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  };
});
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn() }));
jest.mock('@/features/learning/speech', () => ({
  speak: jest.fn(),
  stopSpeaking: jest.fn(),
  spokenText: (t: string) => t,
}));
jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(async () => null),
  setItemAsync: jest.fn(async () => undefined),
}));

const listen: Exercise = {
  id: 'l',
  lessonId: 'l1',
  position: 1,
  type: 'listen_choice',
  skill: 'listening',
  prompt: 'Escucha y elige',
  payload: {
    type: 'listen_choice',
    audioText: 'Good morning',
    options: ['Good morning', 'Good night'],
  },
  answer: 'Good morning',
  acceptedAnswers: [],
  explanation: null,
  difficulty: 1,
  recommendedSeconds: 10,
  wordIds: [],
};

const choose: Exercise = {
  ...listen,
  id: 'c',
  position: 2,
  type: 'translation_choice',
  skill: 'vocabulary',
  prompt: 'Elige la traducción',
  payload: { type: 'translation_choice', word: 'gato', options: ['cat', 'dog'] },
  answer: 'cat',
};

const player = (allowCantListen: boolean) => (
  <SessionPlayer
    exercises={[listen]}
    words={{}}
    seed="s"
    allowCantListen={allowCantListen}
    onClose={jest.fn()}
    onFinished={jest.fn()}
  />
);

describe('«Ahora no puedo escuchar»', () => {
  beforeEach(() => {
    __resetListeningPause();
    jest.mocked(speak).mockClear();
  });

  it('en lecciones y repasos aparece en los ejercicios de escuchar y pausa 15 minutos', async () => {
    await render(player(true));
    expect(speak).toHaveBeenCalledWith('Good morning');
    await act(async () => {
      fireEvent.press(screen.getByText('Ahora no puedo escuchar'));
    });
    expect(listeningPaused()).toBe(true);
    expect(listeningPaused(Date.now() + 15 * 60_000 + 1)).toBe(false);
    // La frase se muestra escrita y el botón desaparece.
    expect(screen.getByText('Sin audio por un rato: aquí tienes el texto.')).toBeTruthy();
    expect(screen.queryByText('Ahora no puedo escuchar')).toBeNull();
  });

  it('en pausa no suena nada solo', async () => {
    pauseListening();
    await render(player(true));
    expect(speak).not.toHaveBeenCalled();
    expect(screen.getByText('Sin audio por un rato: aquí tienes el texto.')).toBeTruthy();
  });

  it('sin allowCantListen (nivelación) no se ofrece ni se aplica la pausa', async () => {
    pauseListening();
    await render(player(false));
    expect(screen.queryByText('Ahora no puedo escuchar')).toBeNull();
    expect(speak).toHaveBeenCalledWith('Good morning');
  });

  it('con otros ejercicios en la sesión, los de escuchar se saltean durante la pausa', async () => {
    const onFinished = jest.fn();
    await render(
      <SessionPlayer
        exercises={[listen, choose, { ...listen, id: 'l2', position: 3 }]}
        words={{}}
        seed="s"
        allowCantListen
        onClose={jest.fn()}
        onFinished={onFinished}
      />,
    );
    await act(async () => {
      fireEvent.press(screen.getByText('Ahora no puedo escuchar'));
    });
    // No se muestra la frase escrita: se pasa directo al ejercicio siguiente.
    expect(screen.queryByText('Sin audio por un rato: aquí tienes el texto.')).toBeNull();
    expect(screen.getByText('gato')).toBeTruthy();
    await act(async () => {
      fireEvent.press(screen.getByText('cat'));
    });
    await act(async () => {
      fireEvent.press(screen.getByText('Comprobar'));
    });
    await act(async () => {
      fireEvent.press(screen.getByText('Continuar'));
    });
    // El otro de escuchar también se saltea y la sesión termina con la única respuesta.
    expect(onFinished).toHaveBeenCalledTimes(1);
    const state = onFinished.mock.calls[0][0];
    expect(state.attempts.map((a: { exerciseId: string }) => a.exerciseId)).toEqual(['c']);
  });
});
