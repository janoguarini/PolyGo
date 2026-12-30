import { useEffect, useState } from 'react';

import { useAuth } from '@/features/auth/AuthProvider';
import { readInstallFile, writeInstallFile } from '@/lib/installFile';

const FILE = 'streak-seen.json';
interface Seen {
  userId: string;
  days: number;
}

/**
 * Cuántos días tenía la racha que perdió desde la última vez que entró, o null. La base sólo ofrece
 * recuperar desde 3 días, así que la última racha vista se guarda acá. `done`: ya se le habló de ella.
 */
export function useStreakLost(
  streakDays: number | undefined,
  repairDays: number | undefined,
): { days: number | null; done: () => void } {
  const userId = useAuth().session?.user.id;
  const [days, setDays] = useState<number | null>(null);

  useEffect(() => {
    if (!userId || streakDays === undefined) return;
    let cancelled = false;
    void (async () => {
      const raw = await readInstallFile<Seen>(FILE).catch(() => null);
      const seen = raw?.userId === userId ? raw : null;
      if (streakDays > 0) {
        if (seen?.days !== streakDays)
          await writeInstallFile(FILE, { userId, days: streakDays }).catch(() => {});
        if (!cancelled) setDays(null);
        return;
      }
      const lost = seen ? seen.days : (repairDays ?? 0);
      if (!cancelled) setDays(lost > 0 ? lost : null);
    })();
    return () => {
      cancelled = true;
    };
  }, [userId, streakDays, repairDays]);

  return {
    days,
    done: () => {
      if (userId) void writeInstallFile(FILE, { userId, days: 0 }).catch(() => {});
    },
  };
}
