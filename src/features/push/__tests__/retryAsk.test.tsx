import { act, fireEvent, render, renderHook, screen } from '@testing-library/react-native';
import type { ReactNode } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { __setInterfaceLanguageForTests } from '@/i18n';
import { __resetPromptGate, claimPrompt, releasePrompt, releaseReview } from '@/lib/promptGate';

import { recordPushAsk, recordShared } from '../ask';
import { RankUpAsk, StreakLostAsk } from '../components/PushAskSheet';
import { __forgetPushHistory, loadPushHistory } from '../history';
import { openPushAsk, releasePushAsk } from '../openAsk';
import { useStreakLost } from '../useStreakLost';

const mockFiles = new Map<string, string>();
jest.mock('@/lib/installFile', () => ({
  installedAt: async () => 0,
  readInstallFile: async (k: string) => JSON.parse(mockFiles.get(k) ?? 'null'),
  writeInstallFile: async (k: string, v: unknown) => void mockFiles.set(k, JSON.stringify(v)),
}));
jest.mock('@/lib/secureStorage', () => ({ deviceStorage: { getItem: async () => null } }));
jest.mock('expo-notifications', () => ({
  AndroidImportance: { DEFAULT: 3, HIGH: 4 },
  getPermissionsAsync: async () => ({ granted: mockGranted, canAskAgain: true }),
}));
let mockGranted = false;
let mockUser = 'u1';
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: mockUser } } }),
}));
jest.mock('@/lib/analytics', () => ({ track: jest.fn() }));
let mockVariant: string | null = 'test';
const mockEnter = jest.fn();
jest.mock('@/features/experiments/enter', () => ({
  enterExperiment: async () => {
    mockEnter();
    return { variant: mockVariant };
  },
}));
const mockRequest = jest.fn();
jest.mock('@/features/reminders/notifications', () => ({
  remindersSupported: true,
  requestReminderPermission: async () => mockRequest(),
}));

const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};
const wrapper = ({ children }: { children: ReactNode }) => (
  <SafeAreaProvider initialMetrics={metrics}>{children}</SafeAreaProvider>
);
const onShown = jest.fn();
const wait = (ms: number) => act(async () => void (await jest.advanceTimersByTimeAsync(ms)));
const lost = async (days: number | null) => {
  await render(<StreakLostAsk days={days} onShown={onShown} />, { wrapper });
  await wait(1500);
};
const button = () => screen.queryByText('Activar avisos');

beforeEach(() => {
  jest.useFakeTimers();
  jest.clearAllMocks();
  mockFiles.clear();
  __resetPromptGate();
  __forgetPushHistory();
  __setInterfaceLanguageForTests('es');
  mockGranted = false;
  mockUser = 'u1';
  mockVariant = 'test';
  mockRequest.mockReturnValue('granted');
});
afterEach(() => jest.useRealTimers());

it('racha perdida: con el número, o sin él si era de 1 día; un botón abre el permiso', async () => {
  await lost(4);
  expect(screen.getByText('Tu racha de 4 días se apagó 💔')).toBeTruthy();
  expect(onShown).toHaveBeenCalledTimes(1);
  await fireEvent.press(button()!);
  await wait(10);
  expect(mockRequest).toHaveBeenCalledTimes(1);
  expect(button()).toBeNull();
  await screen.unmount();
  mockFiles.clear();
  __forgetPushHistory();
  await lost(1);
  expect(screen.getByText('Tu racha se apagó 💔')).toBeTruthy();
});

it('subida de rango: el nombre del rango, después del festejo', async () => {
  await render(<RankUpAsk active={false} rating={1210} />, { wrapper });
  await wait(1500);
  expect(button()).toBeNull();
  await screen.rerender(<RankUpAsk active rating={1210} />);
  await wait(1500);
  expect(screen.getByText(/^¡Llegaste a .+! 🏆$/)).toBeTruthy();
  await fireEvent.press(screen.getByText('Ahora no'));
  expect(button()).toBeNull();
  expect(mockRequest).not.toHaveBeenCalled();
});

it('subida de rango: avisa cuando no se pide (la reseña la espera), y si se pide no', async () => {
  const onSkip = jest.fn();
  const ask = (active: boolean) => <RankUpAsk active={active} rating={1210} onSkip={onSkip} />;
  await render(ask(false), { wrapper });
  await wait(1500);
  await screen.rerender(ask(true));
  await wait(1500);
  expect(button()).toBeTruthy();
  expect(onSkip).not.toHaveBeenCalled();
  await screen.unmount();
  mockVariant = 'control';
  await render(ask(true), { wrapper });
  await wait(1500);
  expect(button()).toBeNull();
  expect(onSkip).toHaveBeenCalledWith(true);
});

it('con la reseña recién pedida, los avisos esperan y después salen; el del cobro sale igual', async () => {
  releaseReview(true);
  await lost(4);
  expect(button()).toBeNull();
  await screen.unmount();
  expect(await openPushAsk('trial', 'u1', () => false)).toEqual({ test: true });
  releasePushAsk();
  await wait(60_000);
  mockFiles.clear();
  __forgetPushHistory();
  await lost(4);
  expect(button()).toBeTruthy();
});

it('no aparece fuera de la prueba, con permiso, el día que compartió, otra vez el mismo día ni tapado', async () => {
  const nothing = async () => {
    await lost(4);
    expect(button()).toBeNull();
    await screen.unmount();
  };
  mockVariant = 'control';
  await nothing();
  mockVariant = null;
  await nothing();
  mockVariant = 'test';
  mockGranted = true;
  await nothing();
  mockGranted = false;
  claimPrompt('otra');
  await nothing();
  releasePrompt('otra');
  mockEnter.mockClear();
  await recordShared();
  await nothing();
  jest.setSystemTime(Date.now() + 86_400_000);
  await recordPushAsk('signup');
  await nothing();
  // A quien no le toca, ni se lo cuenta en la prueba.
  expect(mockEnter).not.toHaveBeenCalled();
  expect((await loadPushHistory()).times).toBe(1);
  // Al día siguiente sí, hasta tres veces en total.
  for (const again of [true, true, false]) {
    jest.setSystemTime(Date.now() + 86_400_000);
    await lost(4);
    expect(button() !== null).toBe(again);
    await screen.unmount();
  }
});

it('recuerda la racha vista para saber que se perdió, también la de 1 día', async () => {
  const hook = await renderHook(
    ({ now, repair }: { now?: number; repair?: number }) => useStreakLost(now, repair),
    { initialProps: { now: 1 } as { now?: number; repair?: number } },
  );
  await wait(5);
  expect(hook.result.current.days).toBeNull();
  await hook.rerender({ now: 0 });
  await wait(5);
  expect(hook.result.current.days).toBe(1);
  await act(async () => hook.result.current.done());
  // Ya se le habló de esa racha: al volver a entrar no se repite, ni con la oferta de recuperarla.
  const again = await renderHook(() => useStreakLost(0, 5));
  await wait(5);
  expect(again.result.current.days).toBeNull();
  // Otra cuenta en el mismo teléfono no hereda nada; con la oferta de la base, sí se sabe.
  mockUser = 'u2';
  const other = await renderHook(() => useStreakLost(0, undefined));
  await wait(5);
  expect(other.result.current.days).toBeNull();
  const offer = await renderHook(() => useStreakLost(0, 5));
  await wait(5);
  expect(offer.result.current.days).toBe(5);
});
