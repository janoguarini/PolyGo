import { act, fireEvent, render, screen } from '@testing-library/react-native';

import type { LessonWithStatus, UnitWithStatus } from '../curriculum';
import type { DailyChest } from '../dailyChest';
import type { DailyLoop } from '../dailyLoop';
import { LessonPath } from '../components/LessonPath';

const mockPush = jest.fn();
jest.mock('expo-router', () => ({
  router: { push: (...args: unknown[]) => mockPush(...args) },
}));
jest.mock('@/features/plus/api', () => ({ useEnergy: () => ({ view: null, isError: false }) }));

const lessons = Array.from({ length: 6 }, (_, i): LessonWithStatus => ({
  id: `b1-u01-l0${i + 1}`,
  unitId: 'b1-u01',
  position: i,
  title: `Tema ${i + 1}`,
  objective: '',
  status: 'completed',
  bestAccuracy: 1,
}));
const unit = {
  id: 'b1-u01',
  level: 'B1',
  position: 1,
  title: 'Viajes',
  titleEn: 'Travel',
  description: '',
  emoji: '✈️',
  completedCount: 6,
  lessons,
} satisfies UnitWithStatus;

const daily = (done: number): DailyLoop => ({
  course: 'en-from-es',
  day: '2027-01-01',
  lessons: lessons.slice(0, 5),
  done: new Set(lessons.slice(0, done).map((l) => l.id)),
  current: lessons.slice(0, 5)[done],
  saved: done === 5,
});

async function renderLoop(
  done: number,
  selected: string | null = null,
  chest?: DailyChest,
  repeatsToday?: number,
) {
  const onOpenChest = jest.fn();
  const onCurrentLayout = jest.fn();
  const onSelectedChange = jest.fn();
  await render(
    <LessonPath
      units={[unit]}
      nextLevel={{ id: 'B2', ready: false }}
      daily={daily(done)}
      repeatsToday={repeatsToday}
      dailyChest={chest}
      onOpenDailyChest={onOpenChest}
      selected={selected}
      onSelectedChange={onSelectedChange}
      onCurrentLayout={onCurrentLayout}
    />,
  );
  const layout = (y: number) => ({ nativeEvent: { layout: { x: 0, y, width: 335, height: 400 } } });
  await act(() => fireEvent(screen.getByTestId('lesson-map'), 'layout', layout(100)));
  await act(() => fireEvent(screen.getByTestId('daily-loop'), 'layout', layout(900)));
  for (const path of screen.getAllByTestId('lesson-map-path')) {
    await act(() => fireEvent(path, 'layout', layout(60)));
  }
  return { onCurrentLayout, onSelectedChange, onOpenChest };
}

beforeEach(() => mockPush.mockClear());

it('con el curso terminado el camino sigue en el círculo, no en «próximamente»', async () => {
  const { onCurrentLayout } = await renderLoop(2);
  expect(screen.getByText('♾️ Repaso diario')).toBeTruthy();
  expect(screen.queryByText('🚀 Tu camino sigue')).toBeNull();
  expect(screen.getByLabelText('Repaso diario: 2 de 5 lecciones hechas')).toBeTruthy();
  expect(
    screen.getByRole('button', { name: 'B1 · UNIDAD 1: Tema 3. Siguiente lección' }),
  ).toBeTruthy();
  expect(screen.getAllByRole('button', { name: /Bloqueada$/ })).toHaveLength(2);
  // La pantalla se abre en el círculo.
  expect(onCurrentLayout).toHaveBeenCalledWith(1108, 1000);
});

it('la ficha se abre sólo en el círculo y empieza esa lección', async () => {
  await renderLoop(2, 'daily:b1-u01-l03');
  // Ya la habías hecho: paga como al repetirla.
  expect(screen.getByText('+5 XP', { includeHiddenElements: true })).toBeTruthy();
  await fireEvent.press(screen.getByRole('button', { name: 'Empezar lección' }));
  expect(mockPush).toHaveBeenCalledWith({
    pathname: '/lesson/[id]',
    params: { id: 'b1-u01-l03', from: 'path' },
  });
});

it('con las 10 repetidas del día ya no promete XP, y dice por qué', async () => {
  const hidden = { includeHiddenElements: true };
  await renderLoop(2, 'daily:b1-u01-l03', undefined, 9);
  expect(screen.getByText('+5 XP', hidden)).toBeTruthy();
  await screen.unmount();
  await renderLoop(2, 'daily:b1-u01-l03', undefined, 10);
  expect(screen.queryByText(/XP$/, hidden)).toBeNull();
  expect(screen.getByText(/Hoy ya sumaste toda la XP por repetir/)).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Empezar lección' })).toBeTruthy();
});

it('con las 5 hechas dice que mañana hay otras', async () => {
  await renderLoop(5);
  expect(screen.getByText('¡Listo por hoy! Mañana te esperan 5 lecciones nuevas.')).toBeTruthy();
  expect(screen.getByText('5/5')).toBeTruthy();
});

describe('el cofre del centro', () => {
  const open = () => screen.queryByRole('button', { name: 'Abrir el cofre de hoy' });

  it('mientras falta alguna dice cuánto trae y no se puede abrir', async () => {
    await renderLoop(2, null, { polys: 20, state: 'closed' });
    expect(screen.getByText('Completa las 5 y abre un cofre con 20 Polys.')).toBeTruthy();
    expect(open()).toBeNull();
  });

  it('con las 5 se abre al tocarlo', async () => {
    const { onOpenChest } = await renderLoop(5, null, { polys: 20, state: 'ready' });
    await fireEvent.press(open()!);
    expect(onOpenChest).toHaveBeenCalledTimes(1);
  });

  it('abierto, queda «Listo por hoy»', async () => {
    await renderLoop(5, null, { polys: 20, state: 'opened' });
    expect(screen.getByText('¡Listo por hoy! Mañana te esperan 5 lecciones nuevas.')).toBeTruthy();
    expect(open()).toBeNull();
  });
});
