import { useQuery } from '@tanstack/react-query';

import type { ChallengeKind } from '@shared/arcade';

import { useAuth } from '@/features/auth/AuthProvider';
import { requireSupabase } from '@/lib/supabase';

/** Un error pendiente de Ranked, con de dónde sale (ranked_mistakes_trace). */
export interface TraceItem {
  kind: ChallengeKind;
  /** Veces que la falló en los últimos 30 días (entrenada o no). */
  times: number;
  /** En cuántas partidas distintas. */
  battles: number;
  lastAt: string;
  opponent: string | null;
  /** Sin análisis abierto (y sin Plus): sin textos, sólo de dónde sale. */
  locked: boolean;
  prompt: string | null;
  expected: string | null;
  given: string | null;
}

export interface RankedTrace {
  plus: boolean;
  /** Errores sin entrenar (filas). */
  pending: number;
  /** Palabras/frases distintas sin entrenar. */
  itemsTotal: number;
  battles: number;
  opponents: number;
  trained: number;
  items: TraceItem[];
}

const KINDS: readonly string[] = ['swipe', 'audio', 'connect', 'sentence', 'picture'];
const str = (v: unknown) => (typeof v === 'string' ? v : null);
const num = (v: unknown) => (typeof v === 'number' ? v : 0);

export function parseTrace(data: unknown): RankedTrace {
  const d = (data ?? {}) as Record<string, unknown>;
  const items = Array.isArray(d.items) ? (d.items as Record<string, unknown>[]) : [];
  return {
    plus: d.plus === true,
    pending: num(d.pending),
    itemsTotal: num(d.items_total),
    battles: num(d.battles),
    opponents: num(d.opponents),
    trained: num(d.trained),
    items: items.flatMap((i) =>
      typeof i.kind === 'string' && KINDS.includes(i.kind) && typeof i.last_at === 'string'
        ? [
            {
              kind: i.kind as ChallengeKind,
              times: Math.max(1, num(i.times)),
              battles: Math.max(1, num(i.battles)),
              lastAt: i.last_at,
              opponent: str(i.opponent),
              locked: i.locked === true || str(i.prompt) === null,
              prompt: str(i.prompt),
              expected: str(i.expected),
              given: str(i.given),
            },
          ]
        : [],
    ),
  };
}

/** Dentro de ['learning']: terminar un entrenamiento (o el Coach) la vuelve a pedir. */
export const rankedTraceKey = (userId: string, languageCode: string) =>
  ['learning', 'ranked-trace', userId, languageCode] as const;

/**
 * Los errores de Ranked pendientes de un idioma, con su trazabilidad. Sólo lectura: abrirla no gasta
 * el análisis gratis del día; los textos que todavía no vio llegan bloqueados.
 */
export function useRankedTrace(languageCode: string | null | undefined) {
  const { session } = useAuth();
  const userId = session?.user.id;
  return useQuery({
    queryKey: rankedTraceKey(userId ?? 'anonymous', languageCode ?? 'none'),
    enabled: Boolean(userId && languageCode),
    staleTime: 30_000,
    queryFn: async (): Promise<RankedTrace> => {
      // ranked_mistakes_trace es nueva (20270226120000): todavía no está en los tipos generados.
      const { data, error } = await requireSupabase().rpc(
        'ranked_mistakes_trace' as never,
        { p_language_code: languageCode } as never,
      );
      if (error) throw error;
      return parseTrace(data);
    },
  });
}

/** «hace 5 min», «hace 2 h», «ayer», «hace 3 días» (lo arma cada idioma). */
export function elapsed(
  iso: string,
  now: number = Date.now(),
): { unit: 'now' | 'min' | 'h' | 'yesterday' | 'days'; n: number } {
  const ms = Math.max(0, now - new Date(iso).getTime());
  const min = Math.floor(ms / 60_000);
  if (min < 1) return { unit: 'now', n: 0 };
  if (min < 60) return { unit: 'min', n: min };
  const h = Math.floor(min / 60);
  if (h < 24) return { unit: 'h', n: h };
  const days = Math.floor(h / 24);
  return days === 1 ? { unit: 'yesterday', n: 1 } : { unit: 'days', n: days };
}
