import { fireEvent, render, screen } from '@testing-library/react-native';
import { Alert } from 'react-native';

import { buildCourseList, type CourseList } from '@/features/courses/catalog';
import type { CourseEnrollment } from '@/features/courses/level';
import { __setInterfaceLanguageForTests } from '@/i18n';

import CoursesScreen from '../courses';

const mockBack = jest.fn();
const mockMutate = jest.fn();
const mockPush = jest.fn();
let mockState: {
  list: CourseList | null;
  isTester: boolean;
  isPending: boolean;
  isError: boolean;
  progressError: boolean;
};

jest.mock('expo-router', () => ({
  router: { back: () => mockBack(), push: (...args: unknown[]) => mockPush(...args) },
}));
jest.mock('expo-haptics', () => ({ selectionAsync: jest.fn() }));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return {
    SafeAreaView: View,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  };
});
jest.mock('@/features/profile/components/LanguagesRow', () => ({
  usePrefetchLanguagePaths: () => undefined,
}));
jest.mock('@/features/courses/useCourseList', () => ({
  useCourseList: () => ({ ...mockState, progressPending: false, refetch: jest.fn() }),
}));
jest.mock('@/features/courses/hooks', () => ({
  useSwitchCourse: () => ({ mutate: mockMutate, isPending: false }),
}));

const enrollment = (course_code: string, start_level: string): CourseEnrollment => ({
  course_code,
  start_level,
  placement_level: null,
  placement_completed_at: null,
  enrolled_at: '2026-11-21T00:00:00Z',
  last_selected_at: null,
});

/** Estudia inglés A2 (3/120) e italiano A1 (40/120); el resto se puede empezar. */
const sampleList = () =>
  buildCourseList({
    profile: { target_language: 'en', start_level: 'A2', active_course_code: 'en-from-es' },
    enrollments: [enrollment('en-from-es', 'A2'), enrollment('it-from-es', 'A1')],
    progressByLanguage: new Map([
      ['en', { progress: { level: 'A2', completed: 3, total: 120, ratio: 0.025 }, started: true }],
      ['it', { progress: { level: 'A1', completed: 40, total: 120, ratio: 1 / 3 }, started: true }],
    ]),
    isTester: false,
  });

beforeEach(() => {
  __setInterfaceLanguageForTests('es');
  mockBack.mockClear();
  mockMutate.mockClear();
  mockPush.mockClear();
  mockState = {
    list: sampleList(),
    isTester: false,
    isPending: false,
    isError: false,
    progressError: false,
  };
});

afterAll(() => __setInterfaceLanguageForTests('es'));

it('muestra el curso activo, desde qué idioma se aprende y su nivel', async () => {
  await render(<CoursesScreen />);
  expect(screen.getByText('ESTÁS APRENDIENDO')).toBeTruthy();
  expect(screen.getByLabelText('Curso actual: Inglés desde español, nivel A2')).toBeTruthy();
  expect(screen.getByText('Nivel A2 · 3 de 120 lecciones')).toBeTruthy();
  expect(screen.getByText(/mismos en todos los cursos/)).toBeTruthy();
});

it('mis cursos muestra cada curso con su propio nivel y progreso', async () => {
  await render(<CoursesScreen />);
  expect(screen.getByText('MIS CURSOS')).toBeTruthy();
  expect(
    screen.getByRole('button', { name: 'Italiano desde español, nivel A1, 33 por ciento' }),
  ).toBeTruthy();
});

it('sólo muestra tus cursos y un botón «Agregar curso»: el selector empieza cerrado', async () => {
  await render(<CoursesScreen />);
  expect(screen.getByText('Agregar curso')).toBeTruthy();
  expect(screen.queryByText('EMPEZAR UN CURSO NUEVO')).toBeNull();
  expect(screen.queryByText('Idiomas para hablantes de español')).toBeNull();
  expect(screen.queryByText('Chino mandarín')).toBeNull();
});

it('«Agregar curso» abre el selector por idioma de origen: el del teléfono abierto, el resto cerrado', async () => {
  await render(<CoursesScreen />);
  await fireEvent.press(screen.getByText('Agregar curso'));
  expect(screen.getByText('EMPEZAR UN CURSO NUEVO')).toBeTruthy();
  const es = screen.getByRole('button', { name: 'Idiomas para hablantes de español, 7 cursos' });
  const en = screen.getByRole('button', { name: 'Idiomas para hablantes de inglés, 7 cursos' });
  expect(es.props.accessibilityState).toMatchObject({ expanded: true });
  expect(en.props.accessibilityState).toMatchObject({ expanded: false });
  // Italiano: el inglés para ellos (1 curso); portugués y francés: el inglés y los 6 desde cada uno.
  for (const [name, count] of [
    ['portugués', '7 cursos'],
    ['italiano', '1 curso'],
    ['francés', '7 cursos'],
  ]) {
    const section = screen.getByRole('button', {
      name: `Idiomas para hablantes de ${name}, ${count}`,
    });
    expect(section.props.accessibilityState).toMatchObject({ expanded: false });
  }
  // Tus cursos van marcados; los demás, con su rango de niveles.
  expect(screen.getByRole('button', { name: 'Inglés, A1–B2, ya lo estudias' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Italiano, A1–B1, ya lo estudias' })).toBeTruthy();
  expect(screen.getByText('Curso actual')).toBeTruthy();
  expect(screen.getByText('Ya lo estudias')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Chino mandarín, A1–B1' })).toBeTruthy();
  // El español (desde inglés) recién se ve al abrir su sección; se puede tener más de una abierta.
  expect(screen.queryByRole('button', { name: 'Español, A1–B1' })).toBeNull();
  await fireEvent.press(en);
  expect(screen.getByRole('button', { name: 'Español, A1–B1' })).toBeTruthy();
  // El chino está en las dos secciones abiertas (desde español y desde inglés).
  expect(screen.getAllByRole('button', { name: 'Chino mandarín, A1–B1' })).toHaveLength(2);
  // Y se vuelve a cerrar: queda sólo el de la sección de inglés.
  await fireEvent.press(es);
  expect(screen.getAllByRole('button', { name: 'Chino mandarín, A1–B1' })).toHaveLength(1);
});

it('tocar uno de mis cursos lo elige y vuelve a Aprender; uno nuevo abre por dónde empezar', async () => {
  await render(<CoursesScreen />);
  await fireEvent.press(
    screen.getByRole('button', { name: 'Italiano desde español, nivel A1, 33 por ciento' }),
  );
  expect(mockMutate).toHaveBeenCalledTimes(1);
  expect(mockMutate.mock.calls[0][0]).toMatchObject({ code: 'it-from-es', target: 'it' });
  expect(mockBack).toHaveBeenCalledTimes(1);

  // En el selector, un curso tuyo también te pasa a ese curso (no se vuelve a empezar).
  await fireEvent.press(screen.getByText('Agregar curso'));
  await fireEvent.press(screen.getByRole('button', { name: 'Italiano, A1–B1, ya lo estudias' }));
  expect(mockMutate).toHaveBeenCalledTimes(2);
  expect(mockPush).not.toHaveBeenCalled();
  // El que ya estudiás sólo vuelve a Aprender.
  await fireEvent.press(screen.getByRole('button', { name: 'Inglés, A1–B2, ya lo estudias' }));
  expect(mockMutate).toHaveBeenCalledTimes(2);
  expect(mockBack).toHaveBeenCalledTimes(3);

  // Un curso nuevo no se elige directo (Fase 4): se abre la elección entre test y A1.
  await fireEvent.press(screen.getByRole('button', { name: 'Chino mandarín, A1–B1' }));
  expect(mockMutate).toHaveBeenCalledTimes(2);
  expect(mockPush).toHaveBeenCalledWith({
    pathname: '/course-start/[code]',
    params: { code: 'zh-from-es' },
  });
});

it('si el cambio falla, avisa que el progreso está a salvo', async () => {
  const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
  mockMutate.mockImplementation((_course, options: { onError: () => void }) => options.onError());
  await render(<CoursesScreen />);
  await fireEvent.press(
    screen.getByRole('button', { name: 'Italiano desde español, nivel A1, 33 por ciento' }),
  );
  expect(alert).toHaveBeenCalledWith(
    'No pudimos cambiar de curso',
    'Tu progreso está a salvo. Vuelve a intentarlo en un rato.',
  );
  alert.mockRestore();
});

it('estado de carga', async () => {
  mockState = {
    list: null,
    isTester: false,
    isPending: true,
    isError: false,
    progressError: false,
  };
  await render(<CoursesScreen />);
  expect(screen.getByText('Cargando tus cursos…')).toBeTruthy();
});

it('estado de error', async () => {
  mockState = {
    list: null,
    isTester: false,
    isPending: false,
    isError: true,
    progressError: false,
  };
  await render(<CoursesScreen />);
  expect(screen.getByText('No pudimos cargar tus cursos.')).toBeTruthy();
});

it('en inglés: textos, idiomas y etiquetas de accesibilidad en inglés', async () => {
  __setInterfaceLanguageForTests('en');
  await render(<CoursesScreen />);
  expect(screen.getByText(/YOU’RE LEARNING/)).toBeTruthy();
  expect(screen.getByLabelText('Current course: English from Spanish, level A2')).toBeTruthy();
  expect(
    screen.getByRole('button', { name: 'Italian from Spanish, level A1, 33 percent' }),
  ).toBeTruthy();
  expect(screen.getByText('Keep learning')).toBeTruthy();
  // Con la app en inglés, arriba y abierta va la sección de quien habla inglés.
  await fireEvent.press(screen.getByText('Add a course'));
  const sections = screen.getAllByRole('button', { name: /^For .* speakers, / });
  expect(sections.map((s) => s.props.accessibilityLabel)).toEqual([
    'For English speakers, 7 courses',
    'For Spanish speakers, 7 courses',
    'For Portuguese speakers, 7 courses',
    'For Italian speakers, 1 course',
    'For French speakers, 7 courses',
  ]);
  expect(sections[0]!.props.accessibilityState).toMatchObject({ expanded: true });
  expect(sections[1]!.props.accessibilityState).toMatchObject({ expanded: false });
  expect(screen.getByRole('button', { name: 'Spanish, A1–B1' })).toBeTruthy();
  // La sección abierta es la de angloparlantes: también trae italiano (it-from-en) y alemán.
  expect(screen.getByRole('button', { name: 'German, A1–B1' })).toBeTruthy();
});
