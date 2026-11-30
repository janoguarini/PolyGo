import { renderHook } from '@testing-library/react-native';

import { SUPERADMIN_UID, useIsSuperadminAccount } from '../api';

let mockUserId: string | undefined;
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: mockUserId ? { user: { id: mockUserId } } : null }),
}));
jest.mock('@/lib/supabase', () => ({ requireSupabase: jest.fn() }));

// El acceso al panel (en Configuración) sólo se muestra a la cuenta administradora.
describe('useIsSuperadminAccount', () => {
  it('es falso para un usuario común y sin sesión', async () => {
    mockUserId = '00000000-0000-0000-0000-000000000001';
    expect((await renderHook(() => useIsSuperadminAccount())).result.current).toBe(false);
    mockUserId = undefined;
    expect((await renderHook(() => useIsSuperadminAccount())).result.current).toBe(false);
  });

  it('es verdadero para janitogap', async () => {
    mockUserId = SUPERADMIN_UID;
    expect((await renderHook(() => useIsSuperadminAccount())).result.current).toBe(true);
  });
});
