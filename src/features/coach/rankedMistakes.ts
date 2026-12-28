import { useQuery } from '@tanstack/react-query';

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
