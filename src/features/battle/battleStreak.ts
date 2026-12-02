import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { BattleFinish } from '@shared/protocol';

import { userTimeZone } from '@/features/learning/api';
import { invalidateLearningProgress } from '@/features/learning/invalidate';
import { requireSupabase } from '@/lib/supabase';

/**
 * Las partidas guardadas en la base (Ranked, con o sin ELO, y desafíos a amigos) suman a la racha.
 * Las prácticas no se guardan, así que no cuentan. Tiene que haber respondido algo.
 */
export function battleCountsForStreak(result: BattleFinish): boolean {
  if (result.mode !== 'ranked' && result.mode !== 'friendly') return false;
  const me = result.players.find((p) => p.slot === result.yourSlot);
  return (me?.answered ?? 0) > 0;
}

/**
 * Marca el día local como activo por una partida (record_battle_streak). La base valida la partida;
 * si ya había actividad hoy no cambia nada. Al terminar refresca resumen, calendario y racha.
 */
export function useRecordBattleStreak() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (battleId: string) => {
      const { data, error } = await requireSupabase().rpc('record_battle_streak', {
        p_battle_id: battleId,
        p_time_zone: userTimeZone(),
      });
      if (error) throw error;
      return data as { counted: boolean; activity_date?: string; new_day?: boolean };
    },
    retry: 2,
    onSuccess: () => invalidateLearningProgress(qc),
  });
}
