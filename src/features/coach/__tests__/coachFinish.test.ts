import type { Attempt } from '@/features/learning/player';
import { requireSupabase } from '@/lib/supabase';

import { coachFinishInput, coachOutbox, finishCoachSession, sendCoachFinish } from '../coachFinish';

jest.mock('@/lib/supabase', () => ({ requireSupabase: jest.fn(), supabase: null }));
const mockStore = new Map<string, string>();
jest.mock('@/lib/secureStorage', () => ({
  deviceStorage: {
    getItem: async (k: string) => mockStore.get(k) ?? null,
    setItem: async (k: string, v: string) => void mockStore.set(k, v),
    removeItem: async (k: string) => void mockStore.delete(k),
  },
}));

const rpc = jest.fn();
beforeEach(() => {
  mockStore.clear();
  rpc.mockReset();
  (requireSupabase as jest.Mock).mockReturnValue({ rpc });
});
afterEach(() => jest.restoreAllMocks());

const attempt = (exerciseId: string, correct: boolean, firstTry: boolean): Attempt => ({
  exerciseId,
  answer: '',
  correct,
  firstTry,
  responseMs: 1,
});
const input = coachFinishInput('s1', [
  attempt('a', false, true),
  attempt('b', true, true),
  attempt('a', true, false),
  attempt('c', false, true),
]);

describe('terminar una sesión del Coach', () => {
  it('por ejercicio: bien al primer intento y bien en algún intento', () => {
    expect(input.results).toEqual([
      { id: 'a', first: false, solved: true },
      { id: 'b', first: true, solved: true },
      { id: 'c', first: false, solved: false },
    ]);
    expect(input.timeZone).toBeTruthy();
  });

  it('guardada: no queda nada pendiente', async () => {
    rpc.mockResolvedValue({ data: { saved: true }, error: null });
    await finishCoachSession('u1', input);
    expect(rpc).toHaveBeenCalledWith('coach_finish_session', {
      p_session_id: 's1',
      p_results: input.results,
      p_finished_at: input.finishedAt,
      p_time_zone: input.timeZone,
    });
    expect(await coachOutbox.pending()).toEqual([]);
  });

  it('sin conexión: queda en el teléfono y sale igual al volver, sólo con su cuenta', async () => {
    rpc.mockRejectedValueOnce(new TypeError('Network request failed'));
    await expect(finishCoachSession('u1', input)).resolves.toBeUndefined();
    expect(await coachOutbox.pending()).toEqual(['s1']);
    rpc.mockResolvedValue({ data: { saved: true }, error: null });
    const later = Date.now() + 10 * 60_000;
    jest.spyOn(Date, 'now').mockReturnValue(later);
    expect(await coachOutbox.replay('otra', sendCoachFinish)).toBe(0);
    expect(await coachOutbox.replay('u1', sendCoachFinish)).toBe(1);
    expect(rpc.mock.calls[1]).toEqual(rpc.mock.calls[0]);
    expect(await coachOutbox.pending()).toEqual([]);
  });

  it('rechazo definitivo: se descarta', async () => {
    rpc.mockResolvedValue({ data: null, error: { code: '22023', message: 'invalid_request' } });
    await finishCoachSession('u1', input);
    expect(await coachOutbox.pending()).toEqual([]);
  });
});
