/**
 * Misiones diarias de la sección Amigos (desde la medianoche del jugador). La base las replica en
 * `public.friend_daily_config()` y calcula el progreso con lo que ya guarda;
 * `supabase/tests/friends.test.mjs` compara ambos: cambiar un valor = cambiar los dos.
 */

export type FriendMissionId = 'play_3' | 'review_20' | 'friendly_1';

export interface FriendDailyMission {
  id: FriendMissionId;
  title: string;
  /** Qué cuenta para el progreso. */
  description: string;
  target: number;
  /** Polys al reclamarla (una vez por día). */
  reward: number;
}

export const FRIEND_DAILY_MISSIONS: readonly FriendDailyMission[] = [
  {
    id: 'play_3',
    title: 'Juega 3 partidas',
    description: 'Ranked o amistosos',
    target: 3,
    reward: 10,
  },
  {
    id: 'review_20',
    title: 'Repasa 20 palabras',
    description: 'En la práctica libre o en cualquier repaso',
    target: 20,
    reward: 10,
  },
  {
    id: 'friendly_1',
    title: 'Juega un amistoso',
    description: 'Un desafío terminado contra alguien de tu lista',
    target: 1,
    reward: 15,
  },
];

export function friendChallengeById(id: string): FriendDailyMission | undefined {
  return FRIEND_DAILY_MISSIONS.find((c) => c.id === id);
}

/** Minutos sin latido para dejar de mostrar a alguien "en línea" (= SQL online_window). */
export const ONLINE_WINDOW_MINUTES = 2;
/**
 * Cada cuánto la app avisa que sigue abierta y busca invitaciones a partidas. 30 s (antes 10 s): con
 * la ventana de 2 min nadie deja de verse "en línea", y una invitación con la app abierta llega al
 * instante por push (push.ts invalida ['friends'] y fuerza el latido); sin permiso de push, en ≤30 s.
 * Un tercio de las RPC: con 1.000 usuarios en la app, ~33/s en vez de ~100/s.
 */
export const PRESENCE_PING_MS = 30_000;
