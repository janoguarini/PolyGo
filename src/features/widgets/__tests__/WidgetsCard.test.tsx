import { fireEvent, render, screen } from '@testing-library/react-native';
import { Platform } from 'react-native';

import { WidgetsCard } from '../WidgetsCard';

let mockPlus = false;
let mockSummary: { streak_days: number; active_today: boolean } | undefined;
const mockSetPref = jest.fn();
const mockPush = jest.fn();

jest.mock('expo-router', () => ({ router: { push: (...args: unknown[]) => mockPush(...args) } }));
jest.mock('@/features/plus/api', () => ({ usePlus: () => mockPlus }));
jest.mock('@/features/learning/hooks', () => ({
  useLearningSummary: () => ({ data: mockSummary }),
  useWordOfTheDay: () => ({ data: { text: 'water', translation_es: 'agua' } }),
}));
jest.mock('../preferences', () => ({
  useWidgetContentPref: () => ({ data: 'mixed' }),
  useSetWidgetContent: () => ({ mutate: mockSetPref }),
}));
jest.mock('../sync', () => ({ widgetsSupported: true }));

beforeEach(() => {
  mockPlus = false;
  mockSummary = { streak_days: 12, active_today: true };
  jest.clearAllMocks();
});

it('muestra las dos vistas previas: tu racha real y la palabra del día', async () => {
  await render(<WidgetsCard />);
  expect(screen.getByText('12')).toBeTruthy();
  expect(screen.getByLabelText('Racha: 12 días de racha')).toBeTruthy();
  expect(screen.getByText('water')).toBeTruthy();
  expect(screen.getByText('agua')).toBeTruthy();
});

it('sin Plus: «1 por día» y una sola invitación a Plus (sin selector)', async () => {
  await render(<WidgetsCard />);
  expect(screen.getByText('1 por día')).toBeTruthy();
  expect(screen.queryByText('Palabras del widget')).toBeNull();
  await fireEvent.press(
    screen.getByLabelText('Con Plus: una palabra nueva cada hora y eliges cuáles'),
  );
  expect(mockPush).toHaveBeenCalledWith({
    pathname: '/plus',
    params: { source: 'widgets' },
  });
});

it('con Plus: «Cada hora» y el selector de palabras (ya estudiadas, nuevas, para repasar)', async () => {
  mockPlus = true;
  await render(<WidgetsCard />);
  expect(screen.getByText('Palabras del widget')).toBeTruthy();
  for (const title of ['Variado', 'Ya estudiadas', 'Nuevas', 'Para repasar']) {
    expect(screen.getByText(title)).toBeTruthy();
  }
  await fireEvent.press(screen.getByText('Nuevas'));
  expect(mockSetPref).toHaveBeenCalledWith('new');
  expect(
    screen.queryByLabelText('Con Plus: una palabra nueva cada hora y eliges cuáles'),
  ).toBeNull();
});

it('la guía: en iOS, Racha en inicio y Palabra en la pantalla bloqueada', async () => {
  expect(Platform.OS).toBe('ios');
  await render(<WidgetsCard />);
  await fireEvent.press(screen.getByText('Agregar widgets'));
  expect(screen.getByText('Racha · Inicio')).toBeTruthy();
  expect(screen.getByText('Palabra · Bloqueo')).toBeTruthy();
  expect(
    screen.getByText('Mantén presionada la pantalla bloqueada y toca «Personalizar»'),
  ).toBeTruthy();
});
