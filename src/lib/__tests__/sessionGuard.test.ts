import {
  checkSessionAlive,
  isDeadSessionError,
  isUnauthorizedFunctionError,
  recoverSession,
  resetSessionGuardForTests,
} from '../sessionGuard';

const mockAuth = {
  refreshSession: jest.fn(),
  signOut: jest.fn(),
  getSession: jest.fn(),
  getUser: jest.fn(),
};
jest.mock('../supabase', () => ({
  get supabase() {
    return { auth: mockAuth };
  },
  requireSupabase: () => ({ auth: mockAuth }),
}));

beforeEach(() => {
  resetSessionGuardForTests();
  Object.values(mockAuth).forEach((f) => f.mockReset());
});

describe('sessionGuard', () => {
  it('reconoce una sesión que el servidor ya no tiene (y no un error de red)', () => {
    expect(isDeadSessionError({ code: 'session_not_found', status: 403 })).toBe(true);
    expect(isDeadSessionError({ message: 'Invalid Refresh Token: Refresh Token Not Found' })).toBe(
      true,
    );
    expect(isDeadSessionError({ message: 'Network request failed' })).toBe(false);
    expect(isUnauthorizedFunctionError({ context: { status: 401 } })).toBe(true);
    expect(isUnauthorizedFunctionError({ context: { status: 500 } })).toBe(false);
  });

  it('401: si la sesión se puede renovar, se reintenta (no cierra sesión)', async () => {
    mockAuth.refreshSession.mockResolvedValue({ data: { session: {} }, error: null });
    await expect(recoverSession()).resolves.toBe(true);
    expect(mockAuth.signOut).not.toHaveBeenCalled();
  });

  it('401 con la sesión borrada en el servidor: cierra sesión en el teléfono', async () => {
    mockAuth.refreshSession.mockResolvedValue({
      data: { session: null },
      error: { code: 'refresh_token_not_found', message: 'Invalid Refresh Token' },
    });
    await expect(recoverSession()).resolves.toBe(false);
    expect(mockAuth.signOut).toHaveBeenCalledWith({ scope: 'local' });
  });

  it('sin red: no cierra sesión', async () => {
    mockAuth.refreshSession.mockResolvedValue({
      data: { session: null },
      error: { message: 'Network request failed' },
    });
    await expect(recoverSession()).resolves.toBe(false);
    expect(mockAuth.signOut).not.toHaveBeenCalled();
  });

  it('al abrir la app: si el servidor no reconoce la sesión, se resuelve; y no pregunta de más', async () => {
    mockAuth.getSession.mockResolvedValue({ data: { session: { access_token: 'x' } } });
    mockAuth.getUser.mockResolvedValue({
      data: { user: null },
      error: { code: 'session_not_found' },
    });
    mockAuth.refreshSession.mockResolvedValue({
      data: { session: null },
      error: { code: 'session_not_found' },
    });
    await checkSessionAlive(1_000_000);
    expect(mockAuth.signOut).toHaveBeenCalledWith({ scope: 'local' });
    // Un minuto después no vuelve a preguntar (tope de 10 min).
    await checkSessionAlive(1_060_000);
    expect(mockAuth.getUser).toHaveBeenCalledTimes(1);
  });
});
