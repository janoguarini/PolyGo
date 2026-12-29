import { act, fireEvent, render, screen } from '@testing-library/react-native';

import * as Reanimated from 'react-native-reanimated';

import type { SessionItem } from '@shared/coachPlan';
import type { PlanSession } from '@shared/coachPlanService';
import type { Exercise } from '@shared/exercises';

import { SessionPlayer } from '@/features/learning/components/SessionPlayer';
import { playCorrectRising, playSound } from '@/lib/sounds';

import { REVENGE_MS } from '../RevengeIntro';
import { useCoachStage } from '../stage';

jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return {
    SafeAreaView: View,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  };
});
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn(), playCorrectRising: jest.fn() }));
jest.mock('@/features/learning/speech', () => ({ speak: jest.fn(), stopSpeaking: jest.fn() }));
jest.mock('../useGloss', () => ({
  useGloss: () => jest.requireActual('@shared/coachWhy').NO_GLOSS,
  useIsWord: () => ({ known: undefined, settled: true }),
}));
jest.mock('@/features/learning/hooks', () => ({
  useStudyLanguage: () => ({ script: 'latin' }),
  useWordPool: () => ({ data: [] }),
}));
jest.mock('../rivals', () => ({ useRivalAvatars: () => ({}) }));

jest.mock('@/features/learning/components/FoxCheer', () => {
  const { Text } = jest.requireActual('react-native');
  return {
    FOX_CHEER_SOUND_DELAY_MS: 0,
    useFoxCheerPlayer: () => ({}),
    FoxCheer: ({ count, title }: { count: number | null; title: string }) =>
      count === null ? null : <Text>{title}</Text>,
  };
});

const TODAY = '2026-12-29';
const COUNTS = { to_train: 24, got_it: 3, mastered: 16, from_ranked: 7, from_lessons: 17 };

function exercise(id: string): Exercise {
  return {
    id,
    lessonId: null,
    position: 1,
    type: 'translation_choice',
    skill: 'vocabulary',
    prompt: 'Elige',
    payload: { type: 'translation_choice', word: `palabra ${id}`, options: ['hola', 'chau', 'sí'] },
    answer: 'hola',
    acceptedAnswers: [],
    explanation: null,
    difficulty: 1,
    recommendedSeconds: 20,
    wordIds: [],
  };
}
const session = (items: Record<string, Partial<SessionItem>>) =>
  ({
    exercises: Object.keys(items).map(exercise),
    items: Object.fromEntries(
      Object.entries(items).map(([id, i]) => [id, { key: id, origin: 'lesson', ...i }]),
    ),
    counts: COUNTS,
    topicOf: {},
    topics: {},
    course: { target: 'en', source: 'es' },
  }) as unknown as PlanSession;

const onFinished = jest.fn();
function Player({ s }: { s: PlanSession }) {
  const stage = useCoachStage(s, {}, TODAY);
  return (
    <SessionPlayer
      exercises={s.exercises}
      words={{}}
      seed="x"
      maxRetries={1}
      stage={stage}
      onClose={() => {}}
      onFinished={onFinished}
    />
  );
}
const answer = async (option: string) => {
  await fireEvent.press(screen.getByText(option));
  const check = screen.queryByText('Comprobar');
  if (check) await fireEvent.press(check);
};
const next = () => fireEvent.press(screen.getByText('Continuar'));

beforeEach(() => {
  jest.clearAllMocks();
  jest.spyOn(Reanimated, 'useReducedMotion').mockReturnValue(false);
});

const mine = { state: 0, failed_at: 'x', given: 'chau', expected: 'hola' } as const;

it('«por entrenar» baja sólo con un error suyo a la primera', async () => {
  await render(<Player s={session({ a: mine, b: { origin: 'coach' }, c: mine })} />);
  expect(screen.getByLabelText('24 por entrenar')).toBeTruthy();
  await answer('hola');
  expect(screen.getByLabelText('23 por entrenar')).toBeTruthy();
  expect(screen.getByText('¡Te salió!')).toBeTruthy();
  await next();
  await answer('hola');
  expect(screen.getByLabelText('23 por entrenar')).toBeTruthy();
  await next();
  await answer('chau');
  expect(screen.getByLabelText('23 por entrenar')).toBeTruthy();
  await next();
  // Vuelve al final: acertarlo así no cuenta.
  await answer('hola');
  expect(screen.getByLabelText('23 por entrenar')).toBeTruthy();
  await next();
  expect(onFinished).toHaveBeenCalledTimes(1);
});

it('un día con frases para superar muestra los superados, y suben', async () => {
  await render(
    <Player
      s={session({ a: { ...mine, state: 1, last_ok_on: '2026-12-28', review: true }, b: mine })}
    />,
  );
  expect(screen.getByLabelText('16 superados')).toBeTruthy();
  await answer('hola');
  expect(screen.getByLabelText('17 superados')).toBeTruthy();
  expect(screen.getByText('¡Superado!')).toBeTruthy();
  await next();
  await answer('hola');
  expect(screen.getByLabelText('17 superados')).toBeTruthy();
});

it('sin errores propios el contador no se mueve', async () => {
  await render(
    <Player s={session({ a: { origin: 'coach' }, b: { origin: 'word', state: null } })} />,
  );
  await answer('hola');
  await next();
  await answer('chau');
  expect(screen.getByLabelText('24 por entrenar')).toBeTruthy();
});

it('la revancha se presenta una vez, se saltea al tocar y se gana sólo con todas a la primera', async () => {
  const lucas = { ...mine, origin: 'ranked', battle_id: 'b1', opponent: 'Lucas' } as const;
  await render(
    <Player
      s={session({ a: lucas, b: lucas, c: { ...lucas, battle_id: 'b2', opponent: null } })}
    />,
  );
  await fireEvent.press(
    screen.getByLabelText('Revancha contra Lucas. 2 que se te escaparon en esa Ranked'),
  );
  await answer('hola');
  expect(screen.queryByText('Revancha ganada')).toBeNull();
  await next();
  expect(screen.queryByText('Revancha contra Lucas')).toBeNull();
  await answer('hola');
  expect(screen.getByText('Revancha ganada')).toBeTruthy();
  jest.useFakeTimers();
  try {
    await next();
    expect(screen.getByText('Revancha')).toBeTruthy();
    await act(async () => jest.advanceTimersByTime(REVENGE_MS + 10));
  } finally {
    jest.useRealTimers();
  }
  await answer('chau');
  expect(screen.queryByText('Revancha ganada')).toBeNull();
});

it('a las 5 seguidas festeja una vez por sesión, y el tono sube con cada una', async () => {
  const ids = Array.from({ length: 12 }, (_, i) => `e${i}`);
  await render(
    <Player s={session(Object.fromEntries(ids.map((id) => [id, { origin: 'coach' }])))} />,
  );
  for (let i = 0; i < 12; i++) {
    await answer(i === 5 ? 'chau' : 'hola');
    const party = screen.queryByText('¡5 seguidas!');
    // La de la quinta; las otras cinco seguidas del final ya no.
    expect([i, Boolean(party)]).toEqual([i, i === 4]);
    await next();
  }
  expect(
    jest
      .mocked(playCorrectRising)
      .mock.calls.map(([n]) => n)
      .slice(0, 7),
  ).toEqual([1, 2, 3, 4, 5, 1, 2]);
  expect(jest.mocked(playSound).mock.calls.filter(([n]) => n === 'correct')).toEqual([]);
});

it('con «reducir movimiento» no hay festejo a pantalla completa, y el error queda junto a la correcta', async () => {
  jest.spyOn(Reanimated, 'useReducedMotion').mockReturnValue(true);
  const items = Object.fromEntries(Array.from({ length: 6 }, (_, i) => [`e${i}`, mine]));
  await render(<Player s={session(items)} />);
  for (let i = 0; i < 6; i++) {
    await answer('hola');
    expect(screen.queryByText('¡5 seguidas!')).toBeNull();
    expect(screen.getByLabelText(`Antes: chau. Ahora: palabra e${i} = hola`)).toBeTruthy();
    await next();
  }
});

it('al fallar: lo que puso y la correcta, sin «Antes»', async () => {
  await render(<Player s={session({ a: mine })} />);
  await answer('sí');
  expect(screen.getByLabelText('Tu respuesta: sí. La correcta: palabra a = hola')).toBeTruthy();
  expect(screen.queryByText('Antes')).toBeNull();
});

const blank = (sentence: string, answerIs: string, other: string) => {
  const s = session({ a: { origin: 'ranked' } });
  s.exercises = [
    {
      ...exercise('a'),
      type: 'fill_blank',
      payload: { type: 'fill_blank', sentence, translation: 'x', options: [answerIs, other] },
      answer: answerIs,
    } as Exercise,
  ];
  return s;
};

it('al fallar dice la regla en una línea, y si no es segura no dice nada', async () => {
  const { unmount } = await render(<Player s={blank('I ate ___ apple.', 'an', 'a')} />);
  await answer('a');
  expect(
    screen.getByText('Antes de un sonido de vocal, «a» pasa a «an»: «an apple».'),
  ).toBeTruthy();
  await unmount();

  await render(<Player s={blank('I ate ___ apple.', 'an', 'the')} />);
  await answer('the');
  expect(screen.getByText('Continuar')).toBeTruthy();
  expect(screen.queryByText(/«an»/)).toBeNull();
});

it('una palabra nueva se enseña antes de su primera pregunta, y no se vuelve a presentar', async () => {
  const taught = { origin: 'coach', unit: 'word:dog', new: true, state: null } as const;
  const s = session({ a: taught, b: taught });
  s.newWords = [
    {
      id: 'dog',
      text: 'dog',
      translation_es: 'perro',
      emoji: null,
      ipa: null,
      romanization: null,
      example_en: 'My dog is big.',
      example_es: 'Mi perro es grande.',
    },
  ];
  await render(<Player s={s} />);
  expect(screen.getByText('⭐ PALABRA NUEVA')).toBeTruthy();
  expect(screen.getByText('perro')).toBeTruthy();
  expect(screen.getByText('Mi perro es grande.')).toBeTruthy();
  expect(screen.queryByText('hola')).toBeNull();
  await fireEvent.press(screen.getByText('Practicarla'));
  await answer('hola');
  // Acertarla no baja «por entrenar»: no era un error.
  expect(screen.getByLabelText('24 por entrenar')).toBeTruthy();
  await next();
  expect(screen.queryByText('⭐ PALABRA NUEVA')).toBeNull();
  expect(screen.getByText('hola')).toBeTruthy();
});
