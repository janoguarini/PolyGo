import { requireSupabase } from '@/lib/supabase';

/**
 * Salas (party) en la base: crear (requiere PolyGo Plus: plus_required), cerrar, y saber si un código
 * es de una sala o de un desafío a un amigo. La partida la juega el servidor de partidas.
 */
export const partyApi = {
  /** Sin idioma, el que estudia el anfitrión. Lanza con el código de la base (plus_required, …). */
  async create(language?: string): Promise<{ code: string; language_code: string }> {
    const { data, error } = await requireSupabase().rpc(
      'create_party_room',
      language ? { p_language: language } : {},
    );
    if (error) throw new Error(knownCode(error.message));
    return data as unknown as { code: string; language_code: string };
  },
  /**
   * El anfitrión invita a un amigo: queda la invitación (la ve en la app) y se le manda un push.
   * Si el push falla, la invitación sigue en pie.
   */
  async inviteFriend(code: string, userId: string): Promise<void> {
    const supabase = requireSupabase();
    const { error } = await supabase.rpc('invite_friend_to_party', {
      p_code: code,
      p_user_id: userId,
    });
    if (error) throw error;
    void supabase.functions
      .invoke('notify-party-invite', { body: { code, user: userId } })
      .catch(() => {});
  },
  async close(code: string): Promise<void> {
    const { error } = await requireSupabase().rpc('close_party_room', { p_code: code });
    if (error) throw error;
  },
  /** 'party', 'challenge' o null (el código no existe). */
  async lookup(code: string): Promise<'party' | 'challenge' | null> {
    const { data, error } = await requireSupabase().rpc('lookup_game_code', { p_code: code });
    if (error) throw error;
    return data === 'party' || data === 'challenge' ? data : null;
  },
};

const CODES = [
  'plus_required',
  'onboarding_required',
  'language_unavailable',
  'match_rate_limited',
];

/** El mensaje de la base trae el código (raise exception 'plus_required'); si no, «connection». */
function knownCode(message: string): string {
  return CODES.find((c) => message.includes(c)) ?? 'connection';
}
