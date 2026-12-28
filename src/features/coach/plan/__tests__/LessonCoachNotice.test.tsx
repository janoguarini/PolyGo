import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { router } from 'expo-router';
import { Text } from 'react-native';

import { deviceStorage } from '@/lib/secureStorage';

import { LessonCoachNotice } from '../LessonCoachNotice';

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
const show = async (saved = true) => {
  const view = await render(
    <LessonCoachNotice saved={saved}>
      <Text>otro aviso</Text>
    </LessonCoachNotice>,
  );
  await act(async () => {});
  return view;
};
const stored = async () => JSON.parse((await deviceStorage.getItem(KEY)) ?? 'null');
beforeEach(() => deviceStorage.removeItem(KEY));

it('con 3 errores: lo dice una vez por día, y «Ver mi plan» lleva al Coach sin contarla como ignorada', async () => {
  const first = await show();
  expect(screen.getByText('Ya tienes 3 errores para entrenar')).toBeTruthy();
  expect((await stored()).ignored).toBe(1);
  await fireEvent.press(screen.getByText('Ver mi plan'));
  expect(router.dismissTo).toHaveBeenCalledWith('/practice');
  await act(async () => {});
  expect((await stored()).ignored).toBe(0);
  await first.unmount();
  // El mismo día no vuelve: queda el aviso de siempre.
  await show();
  expect(screen.queryByText('Ya tienes 3 errores para entrenar')).toBeNull();
  expect(screen.getByText('otro aviso')).toBeTruthy();
});

it('ignorada 3 veces, o sin guardar todavía la lección: lo de siempre', async () => {
  await deviceStorage.setItem(KEY, JSON.stringify({ day: '2020-01-01', ignored: 3 }));
  await (await show()).unmount();
  await deviceStorage.removeItem(KEY);
  await show(false);
  expect(screen.getByText('otro aviso')).toBeTruthy();
});
