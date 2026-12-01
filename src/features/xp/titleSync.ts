import { useEffect } from 'react';

import { requireSupabase } from '@/lib/supabase';

import { getTitleChoice } from './titles';

/**
 * El título elegido también se guarda en el servidor (migración 20270211120000, set_title_choice):
 * así los demás lo ven en tu perfil. La base valida que exista y que tu nivel lo tenga desbloqueado.
 * Un error (sin red, título bloqueado) no cambia lo que ves en tu teléfono.
 */
export async function saveTitleChoiceRemote(title: string | null): Promise<void> {
  const { error } = await requireSupabase().rpc(
    'set_title_choice' as never,
    { p_title: title } as never,
  );
  if (error) throw error;
}

const synced = new Set<string>();

/**
 * Una vez por sesión: sube el título elegido antes de que existiera el servidor (sólo estaba en el
 * teléfono), para que los demás lo vean sin tener que volver a elegirlo.
 */
export function useSyncTitleChoice(userId: string | undefined): void {
  useEffect(() => {
    if (!userId || synced.has(userId)) return;
    synced.add(userId);
    const local = getTitleChoice(userId);
    if (local) void saveTitleChoiceRemote(local).catch(() => undefined);
  }, [userId]);
}
