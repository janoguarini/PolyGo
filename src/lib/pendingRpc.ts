import { requireSupabase } from '@/lib/supabase';

/**
 * RPC de migraciones preparadas que todavía no están en producción (y por lo tanto no figuran en
 * database.generated.ts, que se genera desde el proyecto). Al aplicar
 * 20261222120000_profile_customization, 20261222120100_referrals y 20261222120200_player_xp: regenerar los tipos y cambiar
 * cada llamada por `requireSupabase().rpc(...)` tipado. Ver docs/PROFILE_CUSTOMIZATION.md.
 */
export type PendingRpc =
  | 'sync_cosmetics'
  | 'claim_referral'
  | 'sync_referral'
  | 'get_referral_status'
  | 'get_profile_flair'
  /** XP y nivel global (20261222120200_player_xp). */
  | 'sync_xp'
  /** Modelo de cursos (20261223120000_course_model). */
  | 'set_interface_language'
  | 'set_active_course'
  | 'set_course_start_level'
  | 'complete_onboarding_v2'
  /** Test de nivel (20261224120000_course_placement). */
  | 'start_course'
  /** Calendario de bienvenida (20261225120000_welcome_rewards). */
  | 'get_welcome_rewards'
  | 'claim_welcome_reward'
  /** Premio por compartir un logro (20261231160000_share_rewards). */
  | 'claim_share_reward'
  /** Si ese logro todavía paga (20270501120000_share_stories). */
  | 'share_reward_open'
  /** Cofres de estrellas (20270505120000_star_chests). */
  | 'get_star_chests'
  | 'open_star_chest'
  /** El cofre del repaso diario (20270512120000_daily_loop_chest). */
  | 'get_daily_loop_chest'
  | 'open_daily_loop_chest'
  /** Sugerencias por amigos en común (20270509120000_friend_suggestions). */
  | 'get_friend_suggestions'
  /** Felicitar a un amigo (20270516120000_friend_cheers). */
  | 'get_friend_feed'
  | 'send_friend_cheer'
  | 'get_received_cheers'
  | 'thank_friend_cheers'
  /** Avisar un error o sugerir una mejora (20270517120000_app_feedback). */
  | 'send_app_feedback'
  // Colección 3 (20270121120000_catalog_rewards).
  | 'sync_cosmetic_rewards'
  | 'claim_event_item'
  // Premios por nivel (20270412120000_level_rewards).
  | 'sync_level_rewards'
  // Registro del teléfono con su zona horaria (20270430120000_push_delivery).
  | 'register_push_device'
  // «Salva tu racha» con la app cerrada (20270510120000_streak_lock_alert).
  | 'register_streak_alert_device'
  | 'claim_streak_alert'
  // Idiomas del perfil público (20270122130000_public_profile_languages).
  | 'get_public_languages';

type UntypedRpc = (
  fn: string,
  args?: Record<string, unknown>,
) => PromiseLike<{ data: unknown; error: { code?: string; message: string } | null }>;

export async function callPendingRpc<T>(
  fn: PendingRpc,
  args?: Record<string, unknown>,
): Promise<T> {
  const client = requireSupabase();
  const rpc = client.rpc.bind(client) as unknown as UntypedRpc;
  const { data, error } = await rpc(fn, args);
  if (error) throw error;
  return data as T;
}

/** La función no existe todavía en la base (migración sin aplicar): PostgREST responde PGRST202. */
export function isMissingRpc(error: unknown): boolean {
  const code = (error as { code?: string } | null)?.code;
  return code === 'PGRST202' || code === '42883';
}

/** La tabla no existe todavía (migración sin aplicar): PostgREST responde PGRST205; Postgres, 42P01. */
export function isMissingTable(error: unknown): boolean {
  const code = (error as { code?: string } | null)?.code;
  return code === 'PGRST205' || code === '42P01';
}
