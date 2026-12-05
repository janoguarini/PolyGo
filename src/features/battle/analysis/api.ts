import { useQuery } from '@tanstack/react-query';

import type { ChallengeKind } from '@shared/arcade';

import { userTimeZone } from '@/features/learning/api';
import { requireSupabase } from '@/lib/supabase';

export interface AnalysisMistake {
  kind: ChallengeKind;
  prompt: string;
  expected: string;
  given: string | null;
}

/** Lo que devuelve get_battle_analysis (la base decide qué se ve: Plus, gratis del día o parcial). */
export interface BattleAnalysis {
  plus: boolean;
  access: 'plus' | 'free' | 'partial' | 'none';
  opponent: string | null;
  total: number;
  /** Errores a la vista, en el orden en que los cometió. */
  mistakes: AnalysisMistake[];
  /** Formato de cada error bloqueado (el texto no llega al teléfono). */
  locked: ChallengeKind[];
}

/**
 * Análisis de una partida. Se pide recién al abrirlo (`enabled`): abrirlo es lo que gasta el análisis
 * gratis del día. Una vez leído no se vuelve a pedir mientras la pantalla esté abierta.
 */
export function useBattleAnalysis(battleId: string, enabled: boolean) {
  return useQuery({
    queryKey: ['battle-analysis', battleId],
    enabled,
    staleTime: Infinity,
    retry: 2,
    queryFn: async (): Promise<BattleAnalysis> => {
      // get_battle_analysis es nueva: todavía no está en los tipos generados.
      const { data, error } = await requireSupabase().rpc(
        'get_battle_analysis' as never,
        { p_battle_id: battleId, p_time_zone: userTimeZone() } as never,
      );
      if (error) throw error;
      return data as unknown as BattleAnalysis;
    },
  });
}

/** Texto en el idioma que se aprende (el que se escucha), según el formato del error. */
export function spokenTextOf(m: AnalysisMistake): string | null {
  switch (m.kind) {
    case 'swipe':
    case 'audio':
    case 'connect':
      return m.prompt;
    case 'sentence':
    case 'picture':
      return m.expected;
  }
}
