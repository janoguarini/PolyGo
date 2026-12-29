import { deviceStorage } from '@/lib/secureStorage';

/** El récord de la ronda, en este teléfono: por cuenta y por curso. */
const key = (owner: string) => `polygo.coach-round.${owner}`;

/** Guarda los puntos si son más que los de antes. Devuelve los de antes; null = era la primera. */
export async function saveRoundRecord(owner: string, points: number): Promise<number | null> {
  try {
    const raw = await deviceStorage.getItem(key(owner));
    const before = raw === null ? null : Number(raw) || 0;
    if (before === null || points > before) await deviceStorage.setItem(key(owner), String(points));
    return before;
  } catch {
    return null;
  }
}
