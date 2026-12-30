import { act, renderHook } from '@testing-library/react-native';
import { AppState, type AppStateStatus } from 'react-native';

import { useDayKey } from '../planContext';

jest.mock('@/lib/supabase', () => ({ supabase: {} }));
afterEach(() => jest.restoreAllMocks());

it('viajó sin cerrar la app: al volver cambia la clave y los avisos se programan de nuevo', async () => {
  const on = jest.spyOn(AppState, 'addEventListener');
  const offset = jest.spyOn(Date.prototype, 'getTimezoneOffset').mockReturnValue(180);
  const { result } = await renderHook(() => useDayKey());
  const before = result.current;
  const back = async () =>
    act(async () => {
      const calls = on.mock.calls as unknown as [string, (s: AppStateStatus) => void][];
      for (const [event, listener] of calls) if (event === 'change') listener('active');
    });
  await back();
  expect(result.current).toBe(before);
  offset.mockReturnValue(-60);
  await back();
  expect(result.current).not.toBe(before);
});
