import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { useVisibleCosmetics } from '../api';

let mockRows: { id: string }[] = [];
jest.mock('@/features/auth/AuthProvider', () => ({
  useAuth: () => ({ session: { user: { id: 'u1' } } }),
}));
jest.mock('@/lib/supabase', () => ({
  requireSupabase: () => {
    const query = {
      select: () => query,
      eq: () => query,
      not: () => Promise.resolve({ data: mockRows, error: null }),
    };
    return { from: () => query };
  },
}));

const ids = async (owned: string[] = []) => {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: Infinity } },
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
  const set = new Set(owned);
  const { result } = await renderHook(() => useVisibleCosmetics('frame', set, false), { wrapper });
  await waitFor(() => expect(client.isFetching()).toBe(0));
  return result.current.map((c) => c.id);
};

it('sin la migración no se ofrece lo nuevo; lo de siempre y lo propio, sí', async () => {
  mockRows = [{ id: 'frame_leaf' }];
  const before = await ids(['frame_tide']);
  expect(before).toEqual(expect.arrayContaining(['frame_basic', 'frame_leaf', 'frame_level_10']));
  expect(before).toContain('frame_tide');
  expect(before).not.toContain('frame_sakura');
  mockRows = [{ id: 'frame_leaf' }, { id: 'frame_sakura' }];
  expect(await ids()).toContain('frame_sakura');
});

it('primero lo que se compra y después lo que se gana', async () => {
  mockRows = [{ id: 'frame_flames' }];
  const list = await ids();
  expect(list.indexOf('frame_flames')).toBeLessThan(list.indexOf('frame_level_10'));
});
