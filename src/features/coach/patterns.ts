import { useQuery } from '@tanstack/react-query';

import { coachKit, type CoachCourse, type CoachPatternsResponse } from '@shared/coachPatterns';

import { useAuth } from '@/features/auth/AuthProvider';
import { isUnauthorizedFunctionError, recoverSession } from '@/lib/sessionGuard';
import { requireSupabase } from '@/lib/supabase';

/**
 * Patrones de error del Coach (Edge Function coach-patterns, sin IA): lo que detectó en tus errores
 * del curso activo, con el texto listo para mostrar y tus ejemplos reales.
 */

/** Error de coach-patterns con su código (`{error: código}`). */
export class CoachPatternsError extends Error {
  constructor(readonly code: string) {
    super(code);
  }
}

const TIMEOUT_MS = 15_000;

async function invokeCoachPatterns<T>(body: Record<string, unknown>): Promise<T> {
  const call = () =>
    requireSupabase().functions.invoke('coach-patterns', { body, timeout: TIMEOUT_MS });
  let { data, error } = await call();
  // Sesión vencida en el servidor: se renueva y se reintenta una vez (igual que learning-session).
  if (error && isUnauthorizedFunctionError(error) && (await recoverSession())) {
    ({ data, error } = await call());
  }
  if (error) {
    const context = (error as { context?: { json?: () => Promise<unknown> } }).context;
    const payload = (await context?.json?.().catch(() => null)) as { error?: unknown } | null;
    throw typeof payload?.error === 'string' ? new CoachPatternsError(payload.error) : error;
  }
  return data as T;
}

export async function fetchCoachPatterns(): Promise<CoachPatternsResponse> {
  const data = await invokeCoachPatterns<CoachPatternsResponse>({});
  if (!data || !Array.isArray(data.patterns)) throw new Error('invalid_coach_patterns');
  return data;
}

/**
 * Descuenta la sesión de patrones en el servidor (Plus o una de las de prueba). Idempotente por
 * sessionId. Sin pruebas: CoachPatternsError('coach_trial_exhausted').
 */
export async function claimCoachPatternSession(sessionId: string): Promise<void> {
  await invokeCoachPatterns<{ claimed: boolean }>({ action: 'claim', session_id: sessionId });
}

/**
 * Guarda en el servidor que la sesión terminó (coach_sessions.completed_at). Idempotente; reintenta una
 * vez y nunca lanza: si falla, la persona ve su resultado igual.
 */
export async function completeCoachSession(sessionId: string): Promise<void> {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      // Función nueva (20270406120000): todavía no está en los tipos generados.
      const { error } = await requireSupabase().rpc(
        'coach_complete_session' as never,
        { p_session_id: sessionId } as never,
      );
      if (!error) return;
    } catch {
      // Sin red: se intenta de nuevo.
    }
  }
}

/** Dentro de ['learning']: terminar una lección o un repaso los vuelve a pedir. */
export const coachPatternKeys = {
  all: (userId: string) => ['learning', 'coach-patterns', userId] as const,
};

/**
 * La consulta de patrones. Se precarga al abrir la app (useBackgroundWarmup) y al entrar a Repaso, así
 * el Coach abre con «Lo que detecté en tus errores» ya en pantalla. Terminar una lección la marca
 * vieja (está dentro de ['learning']): el Coach muestra lo guardado al instante y se actualiza solo.
 */
export const coachPatternsQuery = (userId: string | undefined) => ({
  queryKey: coachPatternKeys.all(userId ?? 'anonymous'),
  queryFn: fetchCoachPatterns,
  enabled: Boolean(userId),
  staleTime: 5 * 60_000,
  gcTime: 24 * 60 * 60_000,
});

export function useCoachPatterns() {
  const { session } = useAuth();
  return useQuery(coachPatternsQuery(session?.user.id));
}

/** Sesiones de patrones en el historial del Coach (coach_sessions con esta «unidad»). */
export const PATTERN_SESSION_UNIT = 'coach-patterns';

/**
 * El curso, si el Coach por patrones está disponible: el servidor lo marca (`supported`) Y esta
 * versión de la app tiene su kit (textos de la sesión, banco y diagnóstico). Así, sumar un curso en
 * el servidor antes de la build no le muestra a nadie una sesión a medias: sigue el Coach por unidades.
 */
export function patternCourse(data: CoachPatternsResponse | undefined): CoachCourse | null {
  if (!data?.supported) return null;
  const course = { target: data.target_language, source: data.source_language };
  return coachKit(course) ? course : null;
}
