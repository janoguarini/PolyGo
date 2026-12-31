import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { nextStarChest, type StarChest } from '@shared/starChests';

import { useAuth } from '@/features/auth/AuthProvider';
import { lessonStars } from '@/features/learning/path';
import { polysKeys, type PolysState } from '@/features/polys/api';
import { callPendingRpc, isMissingRpc } from '@/lib/pendingRpc';
import { requireSupabase } from '@/lib/supabase';

/** Los cofres según el servidor. Todo se cuenta y se paga allá: la app sólo muestra. */
export interface StarChests {
  /** Estrellas de todos los idiomas. */
  total: number;
  /** Los ya abiertos, por su número (las estrellas que piden). */
  opened: number[];
  /** Los que se pueden abrir ya, del más chico al más grande. */
  ready: StarChest[];
  next: StarChest;
}

export interface OpenedStarChest {
  stars: number;
  polys: number;
  balance: number;
  /** Ya estaba abierto (un reintento u otro teléfono): no volvió a pagar. */
  duplicate: boolean;
}

/** Dentro de ['learning']: se refrescan solos al guardar una lección. */
export const starKeys = {
  chests: (userId: string) => ['learning', 'star-chests', userId] as const,
  total: (userId: string) => ['learning', 'star-total', userId] as const,
};

/** null: apagados para esta persona, o la base todavía no los tiene. La app sigue sin mencionarlos. */
export async function fetchStarChests(): Promise<StarChests | null> {
  try {
    const state = await callPendingRpc<{ enabled: boolean } & StarChests>('get_star_chests');
    return state?.enabled ? state : null;
  } catch (error) {
    if (isMissingRpc(error)) return null;
    throw error;
  }
}

export function useStarChests() {
  const userId = useAuth().session?.user.id;
  return useQuery({
    queryKey: starKeys.chests(userId ?? 'anonymous'),
    queryFn: fetchStarChests,
    enabled: Boolean(userId),
  });
}

/** Mi total cuando el servidor no lo manda: la misma cuenta que lesson_star_totals, sobre mi progreso. */
export async function fetchStarTotal(userId: string): Promise<number> {
  const { data, error } = await requireSupabase()
    .from('user_lesson_progress')
    .select('best_accuracy, lessons!inner(id)')
    .eq('user_id', userId)
    .gt('times_completed', 0)
    .eq('lessons.is_published', true);
  if (error) throw error;
  return data.reduce<number>((n, p) => n + lessonStars(Number(p.best_accuracy)), 0);
}

/** Las estrellas de la persona y lo que falta, con o sin cofres. `chests`: null si están apagados. */
export function useStars() {
  const userId = useAuth().session?.user.id;
  const chests = useStarChests();
  // Si los cofres no se pudieron leer, el total igual se muestra.
  const off = chests.data === null || chests.isError;
  const own = useQuery({
    queryKey: starKeys.total(userId ?? 'anonymous'),
    queryFn: () => fetchStarTotal(userId!),
    enabled: Boolean(userId) && off,
  });
  const total = off ? own.data : chests.data?.total;
  return {
    data:
      total === undefined
        ? undefined
        : { total, chests: chests.data ?? null, next: chests.data?.next ?? nextStarChest(total) },
    isError: off && own.isError,
    refetch: () => void Promise.all([chests.refetch(), own.refetch()]),
  };
}

/** Abre un cofre. El saldo y la lista cambian recién cuando el servidor contesta. */
export function useOpenStarChest() {
  const qc = useQueryClient();
  const userId = useAuth().session?.user.id;
  return useMutation({
    mutationFn: (stars: number) =>
      callPendingRpc<OpenedStarChest>('open_star_chest', { p_stars: stars }),
    onSuccess: (got) => {
      if (!userId) return;
      qc.setQueryData<PolysState>(
        polysKeys.wallet(userId),
        (state) => state && { ...state, balance: got.balance, granted: [] },
      );
      qc.setQueryData<StarChests | null>(
        starKeys.chests(userId),
        (state) =>
          state && {
            ...state,
            ready: state.ready.filter((c) => c.stars !== got.stars),
            opened: [...new Set([...state.opened, got.stars])].sort((a, b) => a - b),
          },
      );
    },
    onSettled: () => {
      if (userId) void qc.invalidateQueries({ queryKey: starKeys.chests(userId) });
    },
  });
}
