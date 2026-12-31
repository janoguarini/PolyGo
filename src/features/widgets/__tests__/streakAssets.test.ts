import { ALL_STREAK_BACKGROUNDS } from '../streak';
import { ensureStreakFiles, resetStreakFilesForTests } from '../streakAssets';

const mockExisting = new Set<string>();
const mockCopies: string[] = [];
const mockDownloads: number[] = [];

jest.mock('expo-file-system', () => ({
  File: class {
    uri: string;
    constructor(...parts: string[]) {
      this.uri = parts.join(parts[0]!.endsWith('/') ? '' : '/');
    }
    get exists() {
      return mockExisting.has(this.uri);
    }
    async copy(target: { uri: string }) {
      mockCopies.push(target.uri);
      mockExisting.add(target.uri);
    }
  },
}));
jest.mock('expo-asset', () => ({
  Asset: {
    fromModule: (mod: number) => ({
      downloadAsync: async () => {
        mockDownloads.push(mod);
        return { localUri: `file:///bundle/${mod}` };
      },
    }),
  },
}));

beforeEach(() => {
  mockExisting.clear();
  mockCopies.length = 0;
  mockDownloads.length = 0;
  resetStreakFilesForTests();
});

it('copia todos los fondos y las dos llamas a la carpeta del widget, con nombre versionado', async () => {
  const files = await ensureStreakFiles('file:///group/ExpoWidgets/');
  expect(mockCopies).toHaveLength(ALL_STREAK_BACKGROUNDS.length + 2);
  expect(files!['sad-room-rain']).toBe('file:///group/ExpoWidgets/streak-v1-sad-room-rain.jpg');
  expect(files!.flame).toBe('file:///group/ExpoWidgets/streak-v1-flame.png');
});

it('una sola vez por sesión, y nada si los archivos ya están (abrir la app de nuevo)', async () => {
  await Promise.all([ensureStreakFiles('file:///g/'), ensureStreakFiles('file:///g/')]);
  expect(mockCopies).toHaveLength(ALL_STREAK_BACKGROUNDS.length + 2);
  resetStreakFilesForTests(); // nueva sesión de la app: los archivos siguen en el disco
  await ensureStreakFiles('file:///g/');
  expect(mockCopies).toHaveLength(ALL_STREAK_BACKGROUNDS.length + 2);
  expect(mockDownloads).toHaveLength(ALL_STREAK_BACKGROUNDS.length + 2);
});

it('sin carpeta compartida (Expo Go, web): null y no toca el disco', async () => {
  await expect(ensureStreakFiles('')).resolves.toBeNull();
  expect(mockCopies).toHaveLength(0);
});
