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

/** Espera antes de reintentar un canje «demasiado pronto» (video muy corto). */
export const CLAIM_RETRY_MS = 4_000;
