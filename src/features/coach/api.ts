import { useQuery } from '@tanstack/react-query';

import { coachTrialRemaining, FREE_LIMITS } from '@shared/plus';

import { useAuth } from '@/features/auth/AuthProvider';
import { requireSupabase } from '@/lib/supabase';

export interface CoachSessionRecord {
  sessionId: string;
  languageCode: string;
  unitIds: string[];
  trial: boolean;
  createdAt: string;
  /** null mientras no se terminó. */
  completedAt: string | null;
  correct: number | null;
  total: number | null;
}

export interface CoachStatus {
  plus: boolean;
  trialLimit: number;
  trialUsed: number;
  trialRemaining: number;
  /** Puede empezar una sesión personalizada ahora (Plus o le quedan pruebas). */
  canStart: boolean;
  sessions: CoachSessionRecord[];
}

export const coachKeys = {
  status: (userId: string) => ['learning', 'coach', userId] as const,
};

export function parseCoachStatus(raw: unknown): CoachStatus {
  const r = (raw ?? {}) as Record<string, unknown>;
  const plus = r.plus === true;
  const trialLimit =
    typeof r.trial_limit === 'number' ? r.trial_limit : FREE_LIMITS.coachTrialSessions;
  const trialUsed = typeof r.trial_used === 'number' ? r.trial_used : 0;
  const trialRemaining = coachTrialRemaining(trialUsed, trialLimit);
  const sessions = Array.isArray(r.sessions) ? (r.sessions as Record<string, unknown>[]) : [];
  return {
    plus,
    trialLimit,
    trialUsed,
    trialRemaining,
    canStart: plus || trialRemaining > 0,
    sessions: sessions.map((s) => ({
      sessionId: String(s.session_id),
      languageCode: String(s.language_code),
      unitIds: Array.isArray(s.unit_ids) ? s.unit_ids.map(String) : [],
      trial: s.trial === true,
      createdAt: String(s.created_at),
      completedAt: typeof s.completed_at === 'string' ? s.completed_at : null,
      correct: typeof s.correct === 'number' ? s.correct : null,
      total: typeof s.total === 'number' ? s.total : null,
    })),
  };
}

export async function fetchCoachStatus(): Promise<CoachStatus> {
  const { data, error } = await requireSupabase().rpc('get_coach_status');
  if (error) throw error;
  return parseCoachStatus(data);
}

/**
 * Pruebas usadas y restantes según el SERVIDOR (coach_sessions): reinstalar, cerrar sesión o cambiar
 * de teléfono no las reinicia. Dentro de ['learning']: terminar un repaso la vuelve a leer.
 */
export function useCoachStatus() {
  const { session } = useAuth();
  const userId = session?.user.id;
  return useQuery({
    queryKey: coachKeys.status(userId ?? 'anonymous'),
    queryFn: fetchCoachStatus,
    enabled: Boolean(userId),
  });
}

/** Primer instante del mes en curso, en la hora del teléfono. */
export function monthStart(now: Date = new Date()): Date {
  return new Date(now.getFullYear(), now.getMonth(), 1);
}

/**
 * Errores mejorados este mes en el idioma que estudia (historial error_improvements, migración
 * 20270125120000: lo anota la base cuando un error pasa sus 3 controles). null = no se pudo leer
 * (p. ej. la migración todavía no está aplicada): la app simplemente no muestra el contador.
 */
export function useImprovedThisMonth(languageCode: string | null | undefined) {
  const { session } = useAuth();
  const userId = session?.user.id;
  const since = monthStart().toISOString();
  return useQuery({
    queryKey: ['coach', 'improved-month', userId ?? 'anonymous', languageCode ?? 'none', since],
    queryFn: async (): Promise<number | null> => {
      // La tabla no está en los tipos generados todavía: consulta sin tipar, sólo un conteo.
      const db = requireSupabase() as unknown as {
        from: (table: string) => {
          select: (
            cols: string,
            opts: { count: 'exact'; head: true },
          ) => {
            eq: (
              c: string,
              v: string,
            ) => {
              eq: (
                c: string,
                v: string,
              ) => {
                gte: (
                  c: string,
                  v: string,
                ) => PromiseLike<{ count: number | null; error: unknown }>;
              };
            };
          };
        };
      };
      const { count, error } = await db
        .from('error_improvements')
        .select('id', { count: 'exact', head: true })
        .eq('user_id', userId!)
        .eq('language_code', languageCode!)
        .gte('improved_at', since);
      return error ? null : (count ?? 0);
    },
    enabled: Boolean(userId && languageCode),
    staleTime: 0,
  });
}
