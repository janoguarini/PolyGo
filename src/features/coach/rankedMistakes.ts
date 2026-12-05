import { useQuery } from '@tanstack/react-query';

import type { RankedMistake } from '@shared/coachSession';

import { useAuth } from '@/features/auth/AuthProvider';
import { requireSupabase } from '@/lib/supabase';

/**
 * Errores de Ranked en el Coach (capa 3 del análisis post-partida). Las funciones son nuevas
 * (20270224120000): todavía no están en los tipos generados.
 */
const rpc = (fn: string, args: Record<string, unknown>) =>
  requireSupabase().rpc(fn as never, args as never) as unknown as PromiseLike<{
    data: unknown;
    error: unknown;
  }>;

/**
 * Los errores de Ranked pendientes del idioma de una sesión del Coach ya contada (los más recientes
 * primero). Si falla (o la migración todavía no está), la sesión sigue sin ellos.
 */
export async function fetchRankedMistakes(sessionId: string): Promise<RankedMistake[]> {
  return fetchMistakes('coach_ranked_mistakes', { p_session_id: sessionId });
}

/**
 * Los del entrenamiento de Ranked (pantalla aparte): los más repetidos y recientes primero, hasta 12,
 * del idioma que se pide. También exige la sesión ya contada.
 */
export async function fetchRankedTrainingMistakes(
  sessionId: string,
  languageCode: string,
): Promise<RankedMistake[]> {
  return fetchMistakes('ranked_training_mistakes', {
    p_session_id: sessionId,
    p_language_code: languageCode,
  });
}

async function fetchMistakes(fn: string, args: Record<string, unknown>): Promise<RankedMistake[]> {
  try {
    const { data, error } = await rpc(fn, args);
    if (error || !Array.isArray(data)) return [];
    return (data as Record<string, unknown>[]).flatMap((r) =>
      typeof r.id === 'number' &&
      typeof r.kind === 'string' &&
      ['swipe', 'audio', 'connect', 'sentence', 'picture'].includes(r.kind) &&
      typeof r.prompt === 'string' &&
      typeof r.expected === 'string'
        ? [
            {
              id: r.id,
              kind: r.kind as RankedMistake['kind'],
              prompt: r.prompt,
              expected: r.expected,
              given: typeof r.given === 'string' ? r.given : null,
              opponent: typeof r.opponent === 'string' ? r.opponent : null,
            },
          ]
        : [],
    );
  } catch {
    return [];
  }
}

/** Marca entrenados los errores de Ranked que practicó en la sesión. Sin reintentos: no es crítico. */
export async function markRankedMistakesTrained(ids: readonly number[]): Promise<void> {
  if (ids.length === 0) return;
  try {
    await rpc('mark_ranked_mistakes_trained', { p_ids: [...ids] });
  } catch {
    // Quedan pendientes: vuelven en la próxima sesión.
  }
}

/** Dentro de ['learning']: terminar una sesión del Coach la vuelve a pedir. */
export const rankedPendingKey = (userId: string, languageCode: string) =>
  ['learning', 'ranked-pending', userId, languageCode] as const;

/** Cuántos errores de Ranked le quedan por entrenar en un idioma (sólo el número). */
export function useRankedMistakesPending(languageCode: string | null | undefined) {
  const { session } = useAuth();
  const userId = session?.user.id;
  return useQuery({
    queryKey: rankedPendingKey(userId ?? 'anonymous', languageCode ?? 'none'),
    enabled: Boolean(userId && languageCode),
    staleTime: 60_000,
    queryFn: async (): Promise<number> => {
      const { data, error } = await rpc('ranked_mistakes_pending_count', {
        p_language_code: languageCode,
      });
      if (error) return 0;
      return typeof data === 'number' ? data : 0;
    },
  });
}
