import { fireEvent, render, screen } from '@testing-library/react-native';

import { buildCourseList, type CourseList } from '@/features/courses/catalog';
import type { CourseEnrollment } from '@/features/courses/level';
import { __setInterfaceLanguageForTests } from '@/i18n';

import { CourseSwitcher } from '../CourseSwitcher';

const mockMutate = jest.fn();
const mockPush = jest.fn();
let mockList: CourseList | null = null;

jest.mock('expo-router', () => ({
  router: { push: (...args: unknown[]) => mockPush(...args) },
}));
jest.mock('expo-haptics', () => ({ selectionAsync: jest.fn() }));
jest.mock('../useCourseList', () => ({
  useCourseList: () => ({ list: mockList, isPending: false }),
}));
jest.mock('../hooks', () => ({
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

beforeEach(() => {
  __setInterfaceLanguageForTests('es');
  mockMutate.mockReset();
  mockPush.mockReset();
  // Estudia inglés (activo) e italiano.
  mockList = buildCourseList({
    profile: { target_language: 'en', start_level: 'A1', active_course_code: 'en-from-es' },
    enrollments: [enrollment('en-from-es', 'A1'), enrollment('it-from-es', 'A1')],
    progressByLanguage: new Map(),
    isTester: false,
  });
});

it('muestra en una línea los cursos que estudias y cambia de curso sin abrir otra pantalla', async () => {
  const onClose = jest.fn();
  await render(<CourseSwitcher open onClose={onClose} />);
  expect(screen.getByRole('button', { name: 'Estudiando Inglés' })).toBeTruthy();
  await fireEvent.press(screen.getByRole('button', { name: 'Cambiar a Italiano' }));
  expect(mockMutate).toHaveBeenCalledWith(
    expect.objectContaining({ code: 'it-from-es' }),
    expect.anything(),
  );
  expect(onClose).toHaveBeenCalled();
  expect(mockPush).not.toHaveBeenCalled();
});

it('el «+» del final abre «Tus cursos»', async () => {
  const onClose = jest.fn();
  await render(<CourseSwitcher open onClose={onClose} />);
  await fireEvent.press(screen.getByRole('button', { name: 'Agregar un curso' }));
  expect(mockPush).toHaveBeenCalledWith('/courses');
  expect(onClose).toHaveBeenCalled();
  expect(mockMutate).not.toHaveBeenCalled();
});

it('cerrado no dibuja nada (pero ya está montado y listo para abrirse al instante)', async () => {
  await render(<CourseSwitcher open={false} onClose={jest.fn()} />);
  expect(screen.queryByRole('button', { name: 'Agregar un curso' })).toBeNull();
});
