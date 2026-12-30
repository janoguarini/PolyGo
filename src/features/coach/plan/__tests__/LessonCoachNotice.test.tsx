import { act, fireEvent, render, screen } from '@testing-library/react-native';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { Text } from 'react-native';
import * as Reanimated from 'react-native-reanimated';

import { deviceStorage } from '@/lib/secureStorage';

import { __setInterfaceLanguageForTests, INTERFACE_LANGUAGES } from '@/i18n';
import { coachMomentsStrings } from '@/i18n/screens/coachMoments';

import { LessonCoachNotice, useLessonCoachNotice } from '../LessonCoachNotice';

const mockHome = {
  data: {
    enabled: true,
    supported: true,
    counts: { to_train: 3 },
    today: { status: 'ready', day: 1 },
    plan: { week: 1, days: [{ day: 1, done_on: null }] },
  },
  isFetching: false,
};
jest.mock('expo-haptics', () => ({
  impactAsync: jest.fn(),
  ImpactFeedbackStyle: { Light: 'light' },
}));
jest.mock('../api', () => ({ useCoachHome: () => mockHome }));
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } } }),
}));
jest.mock('expo-router', () => ({
  router: { dismissTo: jest.fn() },
  useIsFocused: () => true,
}));
jest.mock('@/lib/secureStorage', () => {
  const data = new Map<string, string>();
  return {
    deviceStorage: {
      getItem: async (k: string) => data.get(k) ?? null,
      setItem: async (k: string, v: string) => void data.set(k, v),
      removeItem: async (k: string) => void data.delete(k),
    },
  };
});

const KEY = 'polygo.coach-lesson-notice.u1';
/** Como en los resultados de una lección: la fila, o lo de siempre. */
function Results({ ready }: { ready: boolean }) {
  const notice = useLessonCoachNotice(ready);
  return notice ? (
    <LessonCoachNotice errors={notice.errors} onPress={notice.open} />
  ) : (
    <Text>otro aviso</Text>
  );
}
const show = async (ready = true) => {
  const view = await render(<Results ready={ready} />);
  await act(async () => {});
  return view;
};
const stored = async () => JSON.parse((await deviceStorage.getItem(KEY)) ?? 'null');
beforeEach(() => {
  jest.clearAllMocks();
  __setInterfaceLanguageForTests('es');
  return deviceStorage.removeItem(KEY);
});

it('con 3 errores: lo dice una vez por día, y tocarla lleva al Coach sin contarla como ignorada', async () => {
  const first = await show();
  expect(screen.getByLabelText('3 errores para entrenar. Entrenar')).toBeTruthy();
  expect((await stored()).ignored).toBe(1);
  await fireEvent.press(screen.getByTestId('lesson-coach-notice'));
  expect(router.dismissTo).toHaveBeenCalledWith('/practice');
  await act(async () => {});
  expect((await stored()).ignored).toBe(0);
  await first.unmount();
  // El mismo día no vuelve: queda el aviso de siempre.
  await show();
  expect(screen.queryByTestId('lesson-coach-notice')).toBeNull();
  expect(screen.getByText('otro aviso')).toBeTruthy();
});

it('ignorada 3 veces, o sin guardar todavía la lección: lo de siempre', async () => {
  await deviceStorage.setItem(KEY, JSON.stringify({ day: '2020-01-01', ignored: 3 }));
  await (await show()).unmount();
  await deviceStorage.removeItem(KEY);
  await show(false);
  expect(screen.getByText('otro aviso')).toBeTruthy();
});

describe('una sola fila, en una línea', () => {
  const CASES = INTERFACE_LANGUAGES.flatMap((lang) => [3, 33, 120].map((n) => [lang, n] as const));
  it.each(CASES)('%s con %i errores', async (lang, n) => {
    jest.spyOn(Reanimated, 'useReducedMotion').mockReturnValue(true);
    __setInterfaceLanguageForTests(lang);
    const t = coachMomentsStrings[lang];
    await render(<LessonCoachNotice errors={n} onPress={jest.fn()} />);
    const label = screen.getByText(`${n} ${t.lessonErrors}`);
    expect(label.props).toMatchObject({
      numberOfLines: 1,
      adjustsFontSizeToFit: true,
      minimumFontScale: 0.85,
    });
    expect(screen.getByText(t.lessonCta).props.numberOfLines).toBe(1);
    // Nada más: ni párrafo ni otro botón.
    expect(screen.getAllByRole('button')).toHaveLength(1);
  });

  it('el número sube desde 0 y vibra una sola vez, suave', async () => {
    jest.spyOn(Reanimated, 'useReducedMotion').mockReturnValue(false);
    await render(<LessonCoachNotice errors={33} onPress={jest.fn()} />);
    expect(screen.getByText('0 errores para entrenar')).toBeTruthy();
    expect(await screen.findByText('33 errores para entrenar', {}, { timeout: 3000 })).toBeTruthy();
    expect(Haptics.impactAsync).toHaveBeenCalledTimes(1);
    expect(Haptics.impactAsync).toHaveBeenCalledWith('light');
  });
});
