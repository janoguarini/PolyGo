import { useQuery } from '@tanstack/react-query';

import type { DiagnosticAnswer } from '@shared/coachDiagnostic';
import { coachKit, type CoachCourse, type CoachPatternsResponse } from '@shared/coachPatterns';
import type { CoachStartKind, CoachStartResponse } from '@shared/coachStart';

import { useAuth } from '@/features/auth/AuthProvider';
import { invokeNearDatabase } from '@/lib/edgeFunctions';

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

export const invokeCoachPatterns = <T>(body: Record<string, unknown>) =>
  invokeNearDatabase<T>('coach-patterns', body, TIMEOUT_MS, (code) => new CoachPatternsError(code));

export async function fetchCoachPatterns(): Promise<CoachPatternsResponse> {
  const data = await invokeCoachPatterns<CoachPatternsResponse>({});
  if (!data || !Array.isArray(data.patterns)) throw new Error('invalid_coach_patterns');
  return data;
}

/**
 * Empieza una sesión del Coach o un entrenamiento de Ranked: la arma y la cuenta el servidor
 * (shared/coachStart.ts). Con 8 ejercicios o más gasta una de las gratis (o Plus); con menos, no.
 * Repetir con el mismo sessionId devuelve la misma sesión sin gastar otra. Sin gratis:
 * CoachPatternsError('coach_trial_exhausted').
 */
export function startCoachSession(request: {
  sessionId: string;
  kind: CoachStartKind;
  level?: string | null;
  diagnostic?: DiagnosticAnswer[];
}): Promise<CoachStartResponse> {
  const { sessionId, ...rest } = request;
  return invokeCoachPatterns<CoachStartResponse>({
    action: 'start',
    session_id: sessionId,
    ...rest,
  });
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
