import { useCallback, useEffect, useState } from 'react';

import { useAuth } from '@/features/auth/AuthProvider';
import { readInstallFile, writeInstallFile } from '@/lib/installFile';

const FILE = 'streak-notice-closed.json';
interface Closed {
  userId: string;
  key: string;
}

/**
 * Los avisos de racha de Aprender que se cerraron con la X. «En peligro» vuelve otro día (la clave lleva
 * la fecha); «la perdiste» no vuelve por esa misma racha. Alcanza con el último: nunca se ven los dos.
 */
export function useStreakNotice() {
  const userId = useAuth().session?.user.id;
  // undefined hasta leer el archivo: el aviso ya cerrado no parpadea al abrir.
  const [closed, setClosed] = useState<Closed | null | undefined>(undefined);
  useEffect(() => {
    let cancelled = false;
    void readInstallFile<Closed>(FILE)
      .catch(() => null)
      .then((saved) => {
        if (!cancelled) setClosed((now) => now ?? saved);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const shows = (key: string) =>
    closed !== undefined && !(closed?.userId === userId && closed?.key === key);
  const close = useCallback(
    (key: string) => {
      if (!userId) return;
      setClosed({ userId, key });
      void writeInstallFile(FILE, { userId, key }).catch(() => {});
    },
    [userId],
  );
  return { shows, close };
}

export const riskKey = (now: Date) =>
  `risk:${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
export const lostKey = (offer: { lost_streak: number; last_chance: string }) =>
  `lost:${offer.lost_streak}:${offer.last_chance}`;
