import { fireEvent, render, screen } from '@testing-library/react-native';

import type { Exercise, ExercisePayload } from '@shared/exercises';

import { SessionPlayer } from '../components/SessionPlayer';
import type { PlayerState } from '../player';

/**
 * Lección corregida en el dispositivo (sin `grade` ni `instant`, como src/app/lesson/[id].tsx):
 * después de errar una respuesta breve, «Une cada palabra» bien respondido es correcto.
 */

jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return {
    SafeAreaView: View,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  };
});
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn() }));
jest.mock('@/features/learning/speech', () => ({
  ...jest.requireActual('@/features/learning/speech'),
  speak: jest.fn(),
  stopSpeaking: jest.fn(),
  prefetchSpeech: jest.fn(),
}));

function exercise(
  id: string,
  payload: ExercisePayload,
  answer: string,
  position: number,
): Exercise {
  return {
    id,
    lessonId: 'a1-u01-l05',
    position,
    type: payload.type,
    skill: 'vocabulary',
    prompt: '',
    payload,
    answer,
    acceptedAnswers: [],
    explanation: null,
    difficulty: 1,
    recommendedSeconds: 20,
    wordIds: [],
  };
}

const PAIRS = [
  { left: 'fine', right: 'bien' },
  { left: 'and', right: 'y' },
  { left: 'good', right: 'bueno' },
  { left: 'how are you', right: '¿cómo estás?' },
];

const shortAnswer = exercise(
  'a1-u01-l05-e06',
  { type: 'short_answer', question: 'How are you?', translation: '¿Cómo estás?' },
  "I'm fine, thank you",
  6,
);
const match = exercise('a1-u01-l05-e07', { type: 'match_pairs', pairs: PAIRS }, '', 7);

async function setup(exercises: Exercise[]) {
  const onFinished = jest.fn<void, [PlayerState]>();
  await render(
    <SessionPlayer
      exercises={exercises}
      words={{}}
      seed="session-1"
      onClose={jest.fn()}
      onFinished={onFinished}
    />,
  );
  return onFinished;
}

/** Toca un botón: las casillas de unir parejas se activan como con un lector de pantalla. */
const tap = (el: ReturnType<typeof screen.getByRole>) =>
  el.props.onAccessibilityAction
    ? fireEvent(el, 'accessibilityAction', { nativeEvent: { actionName: 'activate' } })
    : fireEvent.press(el);
const press = (name: string) => tap(screen.getByRole('button', { name }));

describe('SessionPlayer: unir parejas después de un error', () => {
  it('respuesta breve errada → Continuar → parejas bien unidas = ¡Correcto!', async () => {
    const onFinished = await setup([shortAnswer, match]);

    await fireEvent.changeText(screen.getByLabelText(/Tu respuesta/), 'good');
    await press('Comprobar');
    expect(screen.getByText('Respuesta incorrecta')).toBeTruthy();
    await press('Continuar');

    // Unir parejas: empezando por una u otra columna, y corrigiendo una mal unida.
    await press('fine');
    await press('bueno'); // mal: fine = bueno
    await press('bien');
    await press('fine'); // fine pasa a «bien»
    await press('good');
    await press('bueno');
    await press('y');
    await press('and');
    await press('how are you');
    await press('¿cómo estás?');
    await press('Comprobar');

    expect(screen.queryByText('Respuesta incorrecta')).toBeNull();
    expect(screen.getByText('¡Correcto!')).toBeTruthy();

    // Vuelve la respuesta breve (repaso de errores); al acertarla termina.
    await press('Continuar');
    await fireEvent.changeText(screen.getByLabelText(/Tu respuesta/), "I'm fine, thank you");
    await press('Comprobar');
    await press('Continuar');
    const state = onFinished.mock.calls[0]![0];
    expect(state.attempts.filter((a) => a.exerciseId === match.id)).toEqual([
      expect.objectContaining({ correct: true, firstTry: true }),
    ]);
  });

  it('respuesta breve enviada con la tecla del teclado y palabras tocadas para escucharlas', async () => {
    await setup([shortAnswer, match]);

    const field = screen.getByLabelText(/Tu respuesta/);
    await fireEvent.changeText(field, 'good');
    await fireEvent(field, 'submitEditing');
    expect(screen.getByText('Respuesta incorrecta')).toBeTruthy();
    await press('Continuar');

    // Todas unidas; después se toca una palabra ya unida para escucharla: sigue unida (antes se
    // desunía sin querer).
    for (const { left, right } of PAIRS) {
      await press(right);
      await press(left);
    }
    await press('good');
    await press('Comprobar');

    expect(screen.getByText('¡Correcto!')).toBeTruthy();
  });
});
