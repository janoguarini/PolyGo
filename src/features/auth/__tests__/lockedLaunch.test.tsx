import { act, renderHook } from '@testing-library/react-native';
import { AppState } from 'react-native';

import { signOut } from '../api';
import { AuthProvider, useAuth } from '../AuthProvider';

/** iOS puede arrancar la app con el iPhone bloqueado: el llavero no se deja leer y no hay sesión. */
let mockStored: object | null = null;
const mockOrder: string[] = [];
jest.mock('@/lib/supabase', () => {
  const supabase = {
    auth: {
      getSession: async () => ({ data: { session: null }, error: null }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
      signOut: async () => {
        mockOrder.push('salir');
        return { error: null };
      },
    },
  };
  return { supabase, requireSupabase: () => supabase, readStoredSession: async () => mockStored };
});
jest.mock('@/lib/queryDiskCache', () => ({ clearDiskCache: jest.fn() }));
jest.mock('@/features/widgets/streakAlertSync', () => ({ clearStreakAlert: jest.fn() }));
jest.mock('@/features/widgets/sync', () => ({ clearWidgets: jest.fn() }));
jest.mock('@/features/widgets/streakAlertDevice', () => ({
  forgetBeforeSignOut: async () => {
    await Promise.resolve();
    mockOrder.push('olvidar');
  },
}));
jest.mock('@/features/friends/pushToken', () => ({ unregisterPush: async () => {} }));

it('al abrirla de verdad vuelve a leer la sesión, sin pasar por el inicio de sesión', async () => {
  const listeners: ((s: 'active') => void)[] = [];
  jest.spyOn(AppState, 'addEventListener').mockImplementation(((_: string, l: never) => {
    listeners.push(l);
    return { remove: () => {} };
  }) as never);
  const { result } = await renderHook(useAuth, { wrapper: AuthProvider });
  expect(result.current.session).toBeNull();
  mockStored = { user: { id: 'ana' } };
  await act(async () => listeners.forEach((l) => l('active')));
  expect(result.current.session?.user.id).toBe('ana');
});

it('cerrar sesión borra antes el teléfono en el servidor', async () => {
  await signOut();
  expect(mockOrder).toEqual(['olvidar', 'salir']);
});
