import { act, fireEvent, render, screen } from '@testing-library/react-native';
import type { ReactNode } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { courseByCode as mockCourseByCode } from '@shared/courses';
import { languageConfig as mockLanguageConfig } from '@shared/languages';

import { prefetchSpeech, speak } from '@/features/learning/speech';

import { seeded } from '../../../../../content/trial-bank/checks';
import { trialContent } from '../content';
import { TrialMatchScreen } from '../TrialMatchScreen';

/**
 * La partida de prueba con las pantallas reales de Ranked, sin red: las palabras del curso no bajaron
 * (useWordPool sin datos) y la voz falla o no contesta.
 */

let mockCourse = 'en-from-es';
let mockPictures = true;
jest.mock('@/features/battle/client', () => ({
  get picturesSupported() {
    return mockPictures;
  },
}));
jest.mock('@/features/learning/speech', () => ({
  speak: jest.fn(),
  stopSpeaking: jest.fn(),
  prefetchSpeech: jest.fn(),
  useSpeechLanguage: jest.fn(),
}));
jest.mock('@/features/learning/hooks', () => ({
  useStudyCourse: () => mockCourseByCode(mockCourse),
  useStudyLanguage: () => mockLanguageConfig(mockCourseByCode(mockCourse)!.target),
  useWordPool: () => ({ data: undefined }),
}));
jest.mock('@/features/courses/hooks', () => ({ useLanguageStartLevel: () => 'A1' }));
jest.mock('@/features/profile/hooks', () => ({
  useMyProfile: () => ({ data: { profile: { username: 'ana', avatar_id: 'skin-classic' } } }),
}));
jest.mock('@tanstack/react-query', () => ({
  ...jest.requireActual('@tanstack/react-query'),
  useQuery: () => ({ data: true }),
  useQueryClient: () => ({ setQueryData: jest.fn() }),
  useMutation: () => ({ mutate: jest.fn() }),
}));
jest.mock('@/lib/secureStorage', () => ({
  deviceStorage: { getItem: async () => null, setItem: async () => {} },
}));
jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));
jest.mock('@/lib/sounds', () => ({ playSound: jest.fn(), RANKED_VOLUME: 1 }));
jest.mock('expo-haptics', () => ({
  impactAsync: jest.fn(),
  notificationAsync: jest.fn(),
  selectionAsync: jest.fn(),
  ImpactFeedbackStyle: {},
  NotificationFeedbackType: {},
}));
jest.mock('react-native-reanimated', () => {
  const { View, Text, ScrollView } = jest.requireActual('react-native');
  const animation = () => {
    const builder: Record<string, () => unknown> = {};
    for (const method of ['duration', 'delay', 'springify', 'damping', 'easing']) {
      builder[method] = () => builder;
    }
    return builder;
  };
  const Animated = { View, Text, ScrollView, createAnimatedComponent: (c: unknown) => c };
  return {
    __esModule: true,
    default: Animated,
    ...Animated,
    useSharedValue: (value: unknown) => {
      const { useRef } = jest.requireActual('react');
      return useRef({
        value,
        get() {
          return this.value;
        },
        set(next: unknown) {
          this.value = next;
        },
      }).current;
    },
    useAnimatedStyle: (fn: () => object) => fn(),
    useReducedMotion: () => true,
    withTiming: (value: unknown) => value,
    withRepeat: (value: unknown) => value,
    withSpring: (value: unknown) => value,
    withSequence: (...values: unknown[]) => values[values.length - 1],
    withDelay: (_: number, value: unknown) => value,
    interpolate: (_value: number, _input: number[], output: number[]) => output[0],
    Easing: { out: (f: unknown) => f, cubic: () => 0, quad: () => 0, linear: () => 0 },
    FadeIn: animation(),
    FadeInDown: animation(),
    FadeInUp: animation(),
    FadeOut: animation(),
    FadeOutUp: animation(),
    ZoomIn: animation(),
  };
});

/** iPhone SE: la pantalla más chica. */
const metrics = {
  frame: { x: 0, y: 0, width: 375, height: 667 },
  insets: { top: 20, left: 0, right: 0, bottom: 0 },
};
const wrapper = ({ children }: { children: ReactNode }) => (
  <SafeAreaProvider initialMetrics={metrics}>{children}</SafeAreaProvider>
);
const wait = (ms: number) => act(async () => void (await jest.advanceTimersByTimeAsync(ms)));

beforeEach(() => {
  jest.useFakeTimers();
  jest.clearAllMocks();
  // Mismo azar en cada corrida.
  jest.spyOn(Math, 'random').mockImplementation(seeded(7));
  mockPictures = true;
});
afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

const start = async (code: string) => {
  mockCourse = code;
  const onDone = jest.fn();
  await render(<TrialMatchScreen gift onDone={onDone} />, { wrapper });
  await fireEvent.press(screen.getByText('¡Jugar!'));
  await wait(3_100);
  return onDone;
};

/** Los botones del desafío (sin «Saltar» ni el de repetir el audio). */
const choices = () =>
  screen
    .getAllByRole('button')
    .filter((b) => !/Saltar|Repetir|Escuchar/i.test(String(b.props.accessibilityLabel ?? '')));

it.each(['en-from-es', 'fr-from-es', 'de-from-fr', 'zh-from-es', 'ja-from-es'])(
  '%s: sin pantalla de palabras, arranca con una imagen y se juega entera sin red ni voz',
  async (code) => {
    // Sin permisos de sonido: el motor avisa que falló.
    (speak as jest.Mock).mockImplementation((_: string, o?: { onError?: () => void }) =>
      o?.onError?.(),
    );
    await start(code);
    expect(screen.getByRole('image')).toBeTruthy();
    const content = trialContent(mockCourseByCode(code)!);
    expect(content.words.map((w) => w.picture)).toContain(
      screen.getByRole('image').props.children.props.children,
    );
    for (let i = 0; i < 70 && !screen.queryByText('Continuar'); i++) {
      const buttons = choices();
      await fireEvent.press(buttons[i % buttons.length]!);
      await wait(900);
    }
    await wait(5_000);
    expect(screen.getByText('Continuar')).toBeTruthy();
    expect(screen.getByText('+100 Polys de bienvenida')).toBeTruthy();
  },
);

it('chino y japonés: el pinyin y el romaji se ven aunque las palabras del curso no bajaron', async () => {
  for (const code of ['zh-from-es', 'ja-from-es']) {
    await start(code);
    const { readings } = trialContent(mockCourseByCode(code)!);
    const known = new Map(readings.map((r) => [r.text, r.romanization]));
    const seen = new Set<string>();
    for (let i = 0; i < 60; i++) {
      for (const [text, reading] of known) {
        if (screen.queryAllByText(text).length === 0) continue;
        expect({ text, shown: screen.queryAllByText(reading).length > 0 }).toEqual({
          text,
          shown: true,
        });
        seen.add(text);
      }
      const buttons = choices();
      await fireEvent.press(buttons[i % buttons.length]!);
      await wait(500);
    }
    expect(seen.size).toBeGreaterThan(0);
    await screen.unmount();
  }
});

it('sin imágenes en el teléfono, no aparece ninguna', async () => {
  mockPictures = false;
  await start('en-from-es');
  for (let i = 0; i < 40; i++) {
    expect(screen.queryByRole('image')).toBeNull();
    const buttons = choices();
    await fireEvent.press(buttons[i % buttons.length]!);
    await wait(900);
  }
});

it('pide los audios antes de que termine la cuenta regresiva', async () => {
  // Se repite hasta que toque un audio entre los primeros.
  for (let i = 0; i < 20 && !(prefetchSpeech as jest.Mock).mock.calls.length; i++) {
    mockCourse = 'en-from-es';
    await render(<TrialMatchScreen gift onDone={jest.fn()} />, { wrapper });
    await fireEvent.press(screen.getByText('¡Jugar!'));
    await screen.unmount();
  }
  expect(prefetchSpeech).toHaveBeenCalled();
});
