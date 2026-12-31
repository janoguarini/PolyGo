import { fetchStarChests, fetchStarTotal } from '../api';

const mockRpc = jest.fn();
const mockRows = jest.fn();
jest.mock('@/lib/supabase', () => ({
  requireSupabase: () => ({
    rpc: (...a: unknown[]) => mockRpc(...a),
    from: () => {
      const q: Record<string, unknown> = {};
      for (const k of ['select', 'eq', 'gt']) q[k] = () => q;
      q.then = (done: (v: unknown) => void) => done(mockRows());
      return q;
    },
  }),
}));
jest.mock('@/features/auth/AuthProvider', () => ({ useAuth: () => ({ session: null }) }));

it('sin la migración, o con el interruptor apagado: sin cofres y sin error', async () => {
  mockRpc.mockResolvedValueOnce({ data: null, error: { code: 'PGRST202', message: 'no existe' } });
  expect(await fetchStarChests()).toBeNull();
  mockRpc.mockResolvedValueOnce({ data: { enabled: false }, error: null });
  expect(await fetchStarChests()).toBeNull();
});

it('otro error sí es un error', async () => {
  mockRpc.mockResolvedValueOnce({ data: null, error: { code: '500', message: 'x' } });
  await expect(fetchStarChests()).rejects.toMatchObject({ code: '500' });
});

it('mi total sin cofres: la misma regla que el servidor', async () => {
  mockRows.mockReturnValueOnce({
    data: [
      { best_accuracy: 1 },
      { best_accuracy: '0.90' },
      { best_accuracy: 0.6 },
      { best_accuracy: 0.2 },
    ],
    error: null,
  });
  expect(await fetchStarTotal('u')).toBe(9);
});
