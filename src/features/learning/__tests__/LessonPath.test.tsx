import { act, fireEvent, render, screen } from '@testing-library/react-native';

import type { UnitWithStatus } from '../curriculum';
import { LessonPath } from '../components/LessonPath';

const mockPush = jest.fn();
jest.mock('expo-router', () => ({
  router: { push: (...args: unknown[]) => mockPush(...args) },
}));
jest.mock('@/features/plus/api', () => ({ useEnergy: () => ({ view: null, isError: false }) }));

const lesson = (
  id: string,
  title: string,
  status: 'completed' | 'current' | 'locked',
  bestAccuracy: number | null = null,
) => ({
  id,
  unitId: 'a1-u01',
  position: 0,
  title,
  objective: `Objetivo de ${title}`,
  status,
  bestAccuracy,
});

const unit: UnitWithStatus = {
  id: 'a1-u01',
  level: 'A1',
  position: 1,
  title: 'Saludos y presentaciones',
  titleEn: 'Greetings',
  description: 'Saludar, despedirte, ser amable y presentarte.',
  emoji: '👋',
  completedCount: 2,
  lessons: [
    lesson('a1-u01-l01', 'Hola y adiós', 'completed', 1),
    lesson('a1-u01-l02', 'Por favor y gracias', 'completed', 0.5),
    lesson('a1-u01-rev1', 'Repaso 1', 'current'),
    lesson('a1-u01-l03', 'Me llamo…', 'locked'),
  ],
};

async function renderMap() {
  await render(<LessonPath units={[unit]} selected={null} onSelectedChange={() => {}} />);
  // El recorrido se dibuja recién al conocer su ancho.
  for (const path of screen.getAllByTestId('lesson-map-path')) {
    await act(() =>
      fireEvent(path, 'layout', {
        nativeEvent: { layout: { x: 0, y: 0, width: 335, height: 400 } },
      }),
    );
  }
}

beforeEach(() => mockPush.mockClear());

describe('mapa de aprendizaje', () => {
  it('muestra la unidad con sus datos reales y el estado de cada lección', async () => {
    await renderMap();

    expect(screen.getByText('UNIDAD 1 · A1')).toBeTruthy();
    expect(screen.getByText('👋 Saludos y presentaciones')).toBeTruthy();
    expect(screen.getByText('2/4')).toBeTruthy();
    // Sin subtítulo, y las lecciones sin texto en el camino: sólo lo dice cada nodo al lector de pantalla.
    expect(screen.queryByText(unit.description)).toBeNull();
    const hidden = { includeHiddenElements: true };
    expect(screen.queryByText(/Hola y adiós/, hidden)).toBeNull();
    expect(screen.queryByText(/Completado|Bloquead|Sin completar/, hidden)).toBeNull();
    expect(screen.getByRole('button', { name: /^LECCIÓN 1: Hola y adiós\. .*3/ })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Empezar lección' })).toBeNull();
  });

  it('tocar la lección actual abre su ficha', async () => {
    const onSelectedChange = jest.fn();
    await render(<LessonPath units={[unit]} selected={null} onSelectedChange={onSelectedChange} />);
    for (const path of screen.getAllByTestId('lesson-map-path')) {
      await act(() =>
        fireEvent(path, 'layout', {
          nativeEvent: { layout: { x: 0, y: 0, width: 335, height: 400 } },
        }),
      );
    }

    await fireEvent.press(
      screen.getByRole('button', { name: 'REPASO: Repaso 1. Siguiente lección' }),
    );
    expect(onSelectedChange).toHaveBeenCalledWith('a1-u01-rev1');
  });

  it('desde la ficha, «Empezar lección» abre la lección actual real', async () => {
    await render(<LessonPath units={[unit]} selected="a1-u01-rev1" onSelectedChange={() => {}} />);
    for (const path of screen.getAllByTestId('lesson-map-path')) {
      await act(() =>
        fireEvent(path, 'layout', {
          nativeEvent: { layout: { x: 0, y: 0, width: 335, height: 400 } },
        }),
      );
    }

    // Al tocarla aparece lo que antes estaba siempre en el camino: título y estado.
    expect(screen.getByText('Repaso 1')).toBeTruthy();
    expect(screen.getByText('REPASO · Sin completar')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Empezar lección' }));
    expect(mockPush).toHaveBeenCalledWith({
      pathname: '/lesson/[id]',
      params: { id: 'a1-u01-rev1', from: 'path' },
    });
  });

  it('una lección bloqueada explica qué falta y no ofrece empezar', async () => {
    const onSelectedChange = jest.fn();
    await render(
      <LessonPath units={[unit]} selected="a1-u01-l03" onSelectedChange={onSelectedChange} />,
    );
    for (const path of screen.getAllByTestId('lesson-map-path')) {
      await act(() =>
        fireEvent(path, 'layout', {
          nativeEvent: { layout: { x: 0, y: 0, width: 335, height: 400 } },
        }),
      );
    }

    expect(screen.getByText('Me llamo…')).toBeTruthy();
    expect(screen.getByText('LECCIÓN 3 · Bloqueada')).toBeTruthy();
    expect(screen.getByText('Completa las lecciones anteriores para desbloquearla.')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Empezar lección' })).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: 'LECCIÓN 3: Me llamo…. Bloqueada' }));
    expect(onSelectedChange).toHaveBeenCalledWith(null);
  });
});

it.each([
  ['a1-u01-rev1', '+20 XP', 'la que toca'],
  ['a1-u01-l03', '+20 XP', 'bloqueada'],
  ['a1-u01-l01', '+5 XP', 'ya hecha'],
])('la ficha de %s dice %s (%s)', async (selected, xp) => {
  await render(<LessonPath units={[unit]} selected={selected} onSelectedChange={() => {}} />);
  for (const path of screen.getAllByTestId('lesson-map-path')) {
    await act(() =>
      fireEvent(path, 'layout', {
        nativeEvent: { layout: { x: 0, y: 0, width: 335, height: 400 } },
      }),
    );
  }
  expect(screen.getAllByText(/^\+\d+ XP$/, { includeHiddenElements: true })).toHaveLength(1);
  expect(screen.getByText(xp, { includeHiddenElements: true })).toBeTruthy();
});

describe('ventana de dibujo (Android)', () => {
  /** Unidad `n` con 3 lecciones, todas en el mismo estado. */
  const unitN = (n: number, status: 'completed' | 'current' | 'locked'): UnitWithStatus => {
    const id = `a1-u${String(n).padStart(2, '0')}`;
    return {
      ...unit,
      id,
      position: n,
      title: `Unidad ${n}`,
      completedCount: status === 'completed' ? 3 : 0,
      lessons: [1, 2, 3].map((i) => ({
        ...lesson(
          `${id}-l0${i}`,
          `Lección ${n}.${i}`,
          i === 1 ? status : status === 'current' ? 'locked' : status,
        ),
        unitId: id,
      })),
    };
  };
  const units = [
    unitN(1, 'completed'),
    unitN(2, 'completed'),
    unitN(3, 'current'),
    unitN(4, 'locked'),
    unitN(5, 'locked'),
    unitN(6, 'locked'),
  ];
  const firstOf = (n: number) => new RegExp(`: Lección ${n}\\.1\\.`);

  async function layoutAll() {
    for (const path of screen.getAllByTestId('lesson-map-path')) {
      await act(() =>
        fireEvent(path, 'layout', {
          nativeEvent: { layout: { x: 0, y: 0, width: 335, height: 400 } },
        }),
      );
    }
  }

  it('sin ventana (iOS) dibuja el recorrido de todas las unidades', async () => {
    await render(<LessonPath units={units} selected={null} onSelectedChange={() => {}} />);
    await layoutAll();
    for (const n of [1, 2, 3, 4, 5, 6])
      expect(screen.getByRole('button', { name: firstOf(n) })).toBeTruthy();
  });

  it('con ventana y antes de scrollear: la unidad actual y sus vecinas; las demás dejan su hueco', async () => {
    await render(
      <LessonPath units={units} selected={null} onSelectedChange={() => {}} viewport={null} />,
    );
    await layoutAll();
    for (const n of [2, 3, 4])
      expect(screen.getByRole('button', { name: firstOf(n) })).toBeTruthy();
    for (const n of [1, 5, 6])
      expect(screen.queryByRole('button', { name: firstOf(n) })).toBeNull();
    // Una sola tarjeta (la primera); de las otras, su línea con el número y sin el nombre.
    expect(screen.getByText('👋 Unidad 1')).toBeTruthy();
    for (const n of [2, 3, 4, 5, 6]) {
      expect(screen.getByText(`UNIDAD ${n}`)).toBeTruthy();
      expect(screen.queryByText(new RegExp(`👋 Unidad ${n}`))).toBeNull();
    }
    expect(screen.getAllByTestId('lesson-map-path')).toHaveLength(units.length);
  });

  it('avisa dónde empieza cada unidad y lo que sigue a la última, para fijar el título arriba', async () => {
    const onUnitTops = jest.fn();
    await render(
      <LessonPath
        units={units.slice(0, 2)}
        selected={null}
        onSelectedChange={() => {}}
        onUnitTops={onUnitTops}
        nextLevel={{ id: 'A2', ready: false }}
      />,
    );
    const y = (value: number) => ({
      nativeEvent: { layout: { x: 0, y: value, width: 335, height: 9 } },
    });
    const map = screen.getByTestId('lesson-map');
    const sections = screen.getAllByTestId('lesson-map-section');
    for (const [i, section] of sections.entries())
      await act(() => fireEvent(section, 'layout', y(i * 500)));
    // Sin la posición del camino todavía no se puede saber.
    expect(onUnitTops).not.toHaveBeenCalled();
    await act(() => fireEvent(map, 'layout', y(200)));
    expect(onUnitTops).toHaveBeenLastCalledWith([
      { unitId: 'a1-u01', top: 200 },
      { unitId: 'a1-u02', top: 700 },
      { unitId: null, top: 1200 },
    ]);
  });

  it('informa dónde está la lección actual y dónde empieza su unidad', async () => {
    const onCurrentLayout = jest.fn();
    await render(
      <LessonPath
        units={units.slice(0, 3)}
        selected={null}
        onSelectedChange={() => {}}
        onCurrentLayout={onCurrentLayout}
      />,
    );
    const y = (value: number) => ({
      nativeEvent: { layout: { x: 0, y: value, width: 335, height: 9 } },
    });
    for (const path of screen.getAllByTestId('lesson-map-path'))
      await act(() => fireEvent(path, 'layout', y(40)));
    for (const [i, section] of screen.getAllByTestId('lesson-map-section').entries())
      await act(() => fireEvent(section, 'layout', y(i * 500)));
    await act(() => fireEvent(screen.getByTestId('lesson-map'), 'layout', y(200)));
    // La unidad 3 empieza en 200 + 1000; su primera lección, en el centro de su fila (136 / 2).
    expect(onCurrentLayout).toHaveBeenCalledTimes(1);
    expect(onCurrentLayout).toHaveBeenCalledWith(1200 + 40 + 68, 1200);
  });

  it('al final del nivel ofrece la prueba para saltar, sólo si el siguiente ya existe', async () => {
    const map = (nextLevel: { id: string; ready: boolean }, pendingUnits = 0) => (
      <LessonPath
        units={[unit]}
        selected={null}
        onSelectedChange={() => {}}
        nextLevel={nextLevel}
        pendingUnits={pendingUnits}
      />
    );
    const name = '¿Ya sabes A1? Haz la prueba y salta a A2';
    const view = await render(map({ id: 'A2', ready: true }));
    await fireEvent.press(screen.getByRole('button', { name }));
    expect(mockPush).toHaveBeenCalledWith({
      pathname: '/skip-level/[level]',
      params: { level: 'A1' },
    });

    await view.rerender(map({ id: 'A2', ready: false }));
    expect(screen.queryByRole('button', { name })).toBeNull();
    await view.rerender(map({ id: 'A2', ready: true }, 3));
    expect(screen.queryByRole('button', { name })).toBeNull();
  });
});
