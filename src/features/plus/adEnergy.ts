import { isMissingRpc } from '@/lib/pendingRpc';
import { requireSupabase } from '@/lib/supabase';

/**
 * Energía por video al instante (migración 20270210120000): al tocar «Ver video» se pide un ticket y,
 * cuando el SDK avisa que el video se vio completo, se canjea. Las reglas las decide la base
 * (claim_ad_energy): el ticket vale 10 min, se canjea una vez y no antes de 10 s. Si algo falla, la
 * energía igual llega por el aviso de Google (admob-ssv), como antes.
 */
export type AdClaimStatus =
  | 'granted'
  | 'full'
  | 'plus'
  | 'ad_free'
  | 'daily_limit'
  | 'duplicate'
  | 'too_soon'
  | 'invalid'
  | 'verify';

export async function startAdWatch(): Promise<string> {
  const { data, error } = await requireSupabase().rpc('start_ad_watch' as never);
  if (error) throw error;
  return data as unknown as string;
}

export async function claimAdEnergy(ticket: string): Promise<AdClaimStatus> {
  const { data, error } = await requireSupabase().rpc(
    'claim_ad_energy' as never,
    { p_ticket: ticket } as never,
  );
  if (error) throw error;
  return ((data as { status?: AdClaimStatus } | null)?.status ?? 'invalid') as AdClaimStatus;
}

/**
 * Regalo cuando no hay video (migración 20270429120000): decide la base. 'ready' = le toca si vuelve a
 * fallar; 'granted' = ya se sumó; el resto dice por qué no. Con el interruptor apagado o sin la
 * migración es 'off' y la app se comporta como siempre.
 */
export type AdGiftStatus =
  'ready' | 'granted' | 'used' | 'full' | 'plus' | 'ad_free' | 'invalid' | 'off';

/** Intentos seguidos sin video para que haya regalo. */
export const GIFT_AFTER_FAILURES = 2;

/**
 * Después de un intento sin video. Con la primera falla sólo pregunta si le toca (para decirle que pruebe
 * una vez más); desde la segunda, lo cobra. `cause`: el código de Google, o 'timeout'. `late`: la persona ya
 * no espera la respuesta, entonces no se cobra nada nuevo y el regalo queda para el próximo intento.
 */
export async function adGiftAfterFailure(
  failures: number,
  cause: string,
  late: () => boolean = () => false,
): Promise<AdGiftStatus> {
  const rpc = async (fn: string, args: object) => {
    const { data, error } = await requireSupabase().rpc(fn as never, args as never);
    if (error) throw error;
    return data as unknown as { status: AdGiftStatus; ticket?: string };
  };
  const zone = { p_time_zone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC' };
  try {
    const { status, ticket } = await rpc('start_ad_gift', zone);
    if (status !== 'ready' || failures < GIFT_AFTER_FAILURES || late()) return status;
    return (await rpc('claim_ad_gift', { p_ticket: ticket, p_cause: cause, ...zone })).status;
  } catch (error) {
    if (isMissingRpc(error)) return 'off';
    throw error;
  }
}

/** Espera antes de reintentar un canje «demasiado pronto» (video muy corto). */
export const CLAIM_RETRY_MS = 4_000;
