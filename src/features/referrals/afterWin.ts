import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import type { BattleFinish } from '@shared/protocol';

import { useAuth } from '@/features/auth/AuthProvider';
import { track } from '@/lib/analytics';
import { deviceStorage } from '@/lib/secureStorage';

/**
 * La tira «¡Ganaste! ¿Tus amigos te ganan?» al volver a Ranked tras una victoria: como mucho una vez por
 * día y, cerrada con la X, no vuelve por 7 días. Se recuerda en el teléfono, por cuenta.
 */
const CLOSED_MS = 7 * 86_400_000;

export interface AfterWinMemory {
  /** Último día en que se vio (AAAA-MM-DD, del teléfono). */
  day?: string;
  /** Cuándo la cerró. */
  closedAt?: number;
}

const key = (userId: string) => `polygo.inviteAfterWin.${userId}`;
const two = (n: number) => String(n).padStart(2, '0');
const localDay = (now: Date) =>
  `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;

/** Ganó una Ranked o un amistoso jugado hasta el final. */
export function winCounts(result: BattleFinish): boolean {
  if (result.status !== 'completed') return false;
  if (result.mode !== 'ranked' && result.mode !== 'friendly') return false;
  return result.players.find((p) => p.slot === result.yourSlot)?.outcome === 'win';
}

export const mayShowAfterWin = (memory: AfterWinMemory, now: Date): boolean =>
  memory.day !== localDay(now) && now.getTime() - (memory.closedAt ?? -Infinity) >= CLOSED_MS;

async function read(userId: string): Promise<AfterWinMemory> {
  try {
    return (JSON.parse((await deviceStorage.getItem(key(userId))) ?? '{}') ?? {}) as AfterWinMemory;
  } catch {
    return {};
  }
}
async function remember(userId: string, change: AfterWinMemory): Promise<void> {
  const memory = { ...(await read(userId)), ...change };
  await deviceStorage.setItem(key(userId), JSON.stringify(memory)).catch(() => {});
}

/** De quién es la victoria que todavía no se vio en Ranked. */
let waitingFor: string | null = null;

/** Al terminar una partida: se decide ahí, así la tira ya está cuando se vuelve a Ranked. */
export async function noteBattle(userId: string | undefined, result: BattleFinish): Promise<void> {
  waitingFor = null;
  if (!userId || !winCounts(result)) return;
  if (mayShowAfterWin(await read(userId), new Date())) waitingFor = userId;
}

export function useAfterWin() {
  const userId = useAuth().session?.user.id;
  const [visible, setVisible] = useState(false);
  useFocusEffect(
    useCallback(() => {
      if (!userId || waitingFor !== userId) return;
      waitingFor = null;
      void remember(userId, { day: localDay(new Date()) });
      setVisible(true);
      track('invite_after_win', { action: 'shown' });
    }, [userId]),
  );
  return {
    visible,
    /** Busca otra partida, o ya entró a invitar. */
    hide: useCallback(() => setVisible(false), []),
    close: useCallback(() => {
      setVisible(false);
      if (userId) void remember(userId, { closedAt: Date.now() });
    }, [userId]),
  };
}
