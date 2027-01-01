import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useMemo } from 'react';

import { useAuth } from '@/features/auth/AuthProvider';
import { setPolysBalance } from '@/features/polys/api';
import type { OpenedChest } from '@/features/starChests/ChestOpener';
import { callPendingRpc, isMissingRpc } from '@/lib/pendingRpc';

import { userTimeZone } from './api';
import type { DailyLoop } from './dailyLoop';

/** El cofre del centro del círculo. Lo comprueba y lo paga el servidor: la app sólo lo muestra. */
export interface DailyChest {
  polys: number;
  /** closed: falta alguna lección, o guardarla. */
  state: 'closed' | 'ready' | 'opened';
}

interface ChestToday {
  polys: number;
  opened: boolean;
}

const chestKey = (userId: string, course: string, day: string) =>
  ['learning', 'daily-chest', userId, course, day] as const;

/** null: la base todavía no lo tiene. El círculo se muestra sin cofre. */
export async function fetchDailyChest(course: string): Promise<ChestToday | null> {
  try {
    return await callPendingRpc<ChestToday>('get_daily_loop_chest', {
      p_course: course,
      p_time_zone: userTimeZone(),
    });
  } catch (error) {
    if (isMissingRpc(error)) return null;
    throw error;
  }
}

export function useDailyChest(loop: DailyLoop | null): DailyChest | null {
  const userId = useAuth().session?.user.id ?? 'anonymous';
  const { data } = useQuery({
    queryKey: chestKey(userId, loop?.course ?? '', loop?.day ?? ''),
    queryFn: () => fetchDailyChest(loop!.course),
    enabled: Boolean(loop) && userId !== 'anonymous',
  });
  const saved = loop?.saved ?? false;
  return useMemo(
    () =>
      data
        ? { polys: data.polys, state: data.opened ? 'opened' : saved ? 'ready' : 'closed' }
        : null,
    [data, saved],
  );
}

/** Abre el cofre de hoy. El saldo cambia recién cuando el servidor contesta. */
export function useOpenDailyChest(loop: DailyLoop) {
  const qc = useQueryClient();
  const userId = useAuth().session?.user.id;
  return useMutation({
    // La variable (el número de cofre) no se usa: hay uno por día.
    mutationFn: (_id: number) =>
      callPendingRpc<OpenedChest>('open_daily_loop_chest', {
        p_course: loop.course,
        p_time_zone: userTimeZone(),
      }),
    onSuccess: (got) => {
      if (!userId) return;
      setPolysBalance(qc, userId, got.balance);
      qc.setQueryData<ChestToday | null>(
        chestKey(userId, loop.course, loop.day),
        (chest) => chest && { ...chest, opened: true },
      );
    },
  });
}
