import { act, render, screen } from '@testing-library/react-native';

import { __setInterfaceLanguageForTests, type InterfaceLanguage } from '@/i18n';
import { getLanguageName } from '@/i18n/languages';

import { CourseMenu } from '../CourseMenu';

jest.mock('@/lib/useDeferredMount', () => ({ useDeferredMount: () => false }));
jest.mock('../useCourseList', () => ({ useCourseList: jest.fn() }));
jest.mock('../CourseSwitcher', () => ({ CourseSwitcher: () => null }));
jest.mock('expo-router', () => ({ router: { push: jest.fn() } }));

afterEach(() => act(() => __setInterfaceLanguageForTests('es')));

it.each<[InterfaceLanguage, string]>([
  ['es', 'CHINO'],
  ['en', 'CHINESE'],
  ['pt-BR', 'CHINÊS'],
  ['it', 'CINESE'],
  ['fr', 'CHINOIS'],
])('arriba, el nombre corto; para el lector de pantalla, el entero (%s)', async (ui, short) => {
  __setInterfaceLanguageForTests(ui);
  await render(<CourseMenu language={{ code: 'zh', flag: '🇨🇳' }} />);
  expect(screen.getByText(short)).toBeTruthy();
  expect(screen.getByRole('button', { name: new RegExp(getLanguageName('zh')) })).toBeTruthy();
});
