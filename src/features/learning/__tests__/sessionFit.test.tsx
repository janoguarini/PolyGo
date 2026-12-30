import { act, fireEvent, render, renderHook, screen, within } from '@testing-library/react-native';
import { StyleSheet, type ViewInstance } from 'react-native';

import type { Exercise, ExercisePayload } from '@shared/exercises';

import { AnswerInput } from '../components/AnswerInput';
import { ExercisePrompt } from '../components/ExercisePrompt';
import { FitContext, useFitLevel, type Fit } from '../components/fit';
import { SessionPlayer } from '../components/SessionPlayer';

/**
 * «Comprobar» y «Continuar» siempre a la vista, y el ejercicio achicado lo justo para entrar sin
 * desplazarse (normal, compacto o mínimo).
 */

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: jest.requireActual('react-native').View,
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn(), reapplyAudioMode: jest.fn() }));
jest.mock('../speech', () => ({
  speak: jest.fn(),
  stopSpeaking: jest.fn(),
  prefetchSpeech: jest.fn(),
  speakDialogue: () => () => {},
  spokenText: (s: string) => s,
}));
const mockListeners: Record<string, (e: object) => void> = {};
jest.mock('../speechRecognition', () => ({
  ...jest.requireActual('../speechRecognition'),
  restorePlaybackAudio: jest.fn(),
  speechRecognitionAvailable: () => true,
  speechModule: () => ({
    addListener: (name: string, fn: (e: object) => void) => {
      mockListeners[name] = fn;
      return { remove: jest.fn() };
    },
    abort: jest.fn(),
  }),
}));

const OPTIONS = ['uno', 'dos', 'tres', 'cuatro'];
const PAYLOADS: ExercisePayload[] = [
  { type: 'image_choice', emoji: '🚗', options: OPTIONS },
  { type: 'translation_choice', word: 'one', options: OPTIONS },
  { type: 'fill_blank', sentence: 'I have ___.', translation: 'Tengo uno.', options: OPTIONS },
  { type: 'listen_choice', audioText: 'one', options: OPTIONS },
  {
    type: 'context_choice',
    question: '¿Cuántos?',
    options: OPTIONS,
    stimulus: { kind: 'reading', id: 'r', document: 'message', setting: 'x', lines: ['One.'] },
  },
  { type: 'translate_write', source: 'uno' },
  { type: 'complete_word', masked: 'o_e', hint: 'uno' },
  { type: 'short_answer', question: 'How many?', translation: '¿Cuántos?' },
  { type: 'order_words', tokens: ['one', 'two'], translation: 'uno dos' },
  { type: 'match_pairs', pairs: [{ left: 'one', right: 'uno' }] },
];
const exercise = (payload: ExercisePayload, over: Partial<Exercise> = {}): Exercise => ({
  id: 'e1',
  lessonId: 'l1',
  position: 1,
  type: payload.type,
  skill: 'vocabulary',
  prompt: 'Consigna',
  payload,
  answer: 'uno',
  acceptedAnswers: [],
  explanation: null,
  difficulty: 1,
  recommendedSeconds: 20,
  wordIds: [],
  ...over,
});
const player = (e: Exercise, speaking = false) => (
  <SessionPlayer
    exercises={[e]}
    words={{}}
    seed="s"
    speakingIds={speaking ? new Set([e.id]) : undefined}
    onClose={jest.fn()}
    onFinished={jest.fn()}
  />
);
type Node = ReturnType<typeof screen.getByText>;
const insideScroll = (node: Node) => {
  for (let n: Node | null = node; n; n = n.parent)
    if (/ScrollView/.test(String(n.type))) return true;
  return false;
};
const styleOf = (node: Node) => StyleSheet.flatten(node.props.style);

describe('«Comprobar» fuera de lo que se desplaza', () => {
  it.each(PAYLOADS.map((p) => [p.type, p] as const))('%s', async (_, payload) => {
    await render(player(exercise(payload)));
    // La consigna sí se desplaza: la prueba distingue adentro de afuera.
    expect(insideScroll(screen.getAllByText(/\S/).find((n) => insideScroll(n))!)).toBe(true);
    const check = within(screen.getByTestId('pinned-footer')).getByText('Comprobar');
    expect(insideScroll(check)).toBe(false);
    expect(screen.getAllByText('Comprobar')).toHaveLength(1);
  });

  it('«Dilo en voz alta»: el micrófono y, al escuchar algo, «Comprobar»', async () => {
    await render(
      player(exercise({ type: 'translate_write', source: 'uno' }, { answer: 'one' }), true),
    );
    const footer = () => within(screen.getByTestId('pinned-footer'));
    expect(insideScroll(footer().getAllByRole('button')[0]!)).toBe(false);
    await act(async () =>
      mockListeners.result!({ isFinal: true, results: [{ transcript: 'two' }] }),
    );
    expect(insideScroll(screen.getByText('two'))).toBe(true);
    expect(footer().getByText('Comprobar')).toBeTruthy();
    // El micrófono sigue ahí para grabar de nuevo.
    expect(footer().getAllByRole('button').length).toBeGreaterThan(3);
  });
});

it('la corrección no pasa del 60 % de la pantalla: el texto se desplaza y «Continuar» no', async () => {
  const explanation = 'Una explicación larga. '.repeat(80);
  await render(player(exercise(PAYLOADS[1]!, { explanation })));
  await fireEvent.press(screen.getByText('dos'));
  await fireEvent.press(screen.getByText('Comprobar'));
  const panel = screen.getByTestId('feedback-panel');
  const { height } = jest.requireActual('react-native').Dimensions.get('window');
  expect(styleOf(panel).maxHeight).toBeCloseTo(height * 0.6);
  expect(insideScroll(within(panel).getByText(explanation.trim(), { exact: false }))).toBe(true);
  expect(insideScroll(within(panel).getByText('Continuar'))).toBe(false);
  expect(insideScroll(within(panel).getByText('Respuesta incorrecta'))).toBe(false);
});

describe('los tres tamaños', () => {
  const box = (height: () => number) =>
    ({ getBoundingClientRect: () => ({ height: height() }) }) as unknown as ViewInstance;
  /** Un ejercicio que ocupa `needs[tamaño]` donde se ven `room` puntos. */
  const level = async (room: number, needs: [number, number, number]) => {
    let fit: Fit = 0;
    const hook = await renderHook(
      ({ k }: { k: string }) => {
        const now = useFitLevel(k, true);
        fit = now.fit;
        return now;
      },
      { initialProps: { k: 'a' } },
    );
    const settle = async () => {
      hook.result.current.viewport.current = box(() => room);
      hook.result.current.content.current = box(() => needs[fit]);
      // Una sola medida alcanza: sigue achicando antes de pintar.
      await act(async () => hook.result.current.measure());
      return hook.result.current.fit;
    };
    return { hook, settle };
  };

  it('usa el más grande que entra; si ni el mínimo entra, queda en el mínimo', async () => {
    expect(await (await level(600, [600, 500, 400])).settle()).toBe(0);
    expect(await (await level(600, [635, 560, 480])).settle()).toBe(1);
    expect(await (await level(480, [635, 560, 480])).settle()).toBe(2);
    expect(await (await level(300, [900, 800, 700])).settle()).toBe(2);
  });

  it('con el ejercicio siguiente vuelve a empezar en normal', async () => {
    const { hook, settle } = await level(480, [635, 560, 480]);
    expect(await settle()).toBe(2);
    hook.result.current.viewport.current = null;
    await hook.rerender({ k: 'b' });
    expect(hook.result.current.fit).toBe(0);
  });

  const prompt = (fit: Fit, payload: ExercisePayload, picture?: string) =>
    render(
      <FitContext value={fit}>
        <ExercisePrompt exercise={exercise(payload)} picture={picture} />
      </FitContext>,
    );
  it('el emoji que adorna se achica y en el mínimo no va', async () => {
    const sizes: (number | undefined)[] = [];
    for (const fit of [0, 1, 2] as const) {
      const view = await prompt(fit, PAYLOADS[1]!, '😀');
      const emoji = screen.queryByText('😀');
      sizes.push(emoji ? styleOf(emoji.parent!).width : undefined);
      await view.unmount();
    }
    expect(sizes).toEqual([124, 96, undefined]);
  });
  it('si el emoji es la pregunta, está siempre', async () => {
    for (const fit of [0, 1, 2] as const) {
      const view = await prompt(fit, PAYLOADS[0]!);
      expect(screen.getByText('🚗')).toBeTruthy();
      await view.unmount();
    }
  });
  it('las opciones miden 64, 58 y 52: nunca menos de 44', async () => {
    const heights: number[] = [];
    for (const fit of [0, 1, 2] as const) {
      const view = await render(
        <FitContext value={fit}>
          <AnswerInput
            exercise={exercise(PAYLOADS[3]!)}
            seed="s"
            disabled={false}
            onSubmit={jest.fn()}
          />
        </FitContext>,
      );
      heights.push(styleOf(screen.getAllByRole('radio')[0]!).minHeight as number);
      await view.unmount();
    }
    expect(heights).toEqual([64, 58, 52]);
  });
});
