import { useQuery, useQueryClient, type QueryClient } from '@tanstack/react-query';
import { useCallback, useEffect } from 'react';

import type { DiagnosticAnswer } from '@shared/coachDiagnostic';
import type { CoachCounts, CoachState, PlanDayKind } from '@shared/coachPlan';
import type {
  CoachHome,
  ExtraStartResponse,
  PlanStartResponse,
  WeekReview,
} from '@shared/coachPlanService';

import type { CosmeticItem } from '@shared/cosmetics';

import { useAuth } from '@/features/auth/AuthProvider';
import { equipCosmetic } from '@/features/cosmetics/api';
import { localDateString, userTimeZone } from '@/features/learning/api';
import { updateProfile } from '@/features/profile/api';
import { requireSupabase } from '@/lib/supabase';

import { coachKeys } from '../api';
import { invokeCoachPatterns } from '../patterns';
import { simulateSeen, simulating, useSimulatedHome } from './simulate';

/** `fetched_on`: el día del teléfono en que se pidió. */
export type CoachHomeOn = Extract<CoachHome, { enabled: true }> & { fetched_on?: string };
type Home = CoachHomeOn | { enabled: false };
export type CoachDay = NonNullable<CoachHomeOn['plan']>['days'][number];

/** Dentro de ['learning']: terminar una lección, una sesión o una Ranked lo vuelve a pedir. */
export const coachPlanKeys = {
  home: (userId: string) => ['learning', 'coach-home', userId] as const,
  errors: (userId: string) => ['learning', 'coach-errors', userId] as const,
  topic: (userId: string, key: string) => ['learning', 'coach-topic', userId, key] as const,
};

const OFF: Home = { enabled: false };

/** El interruptor lo decide el servidor. Una función vieja no conoce «home»: apagado. */
export async function fetchCoachHome(): Promise<Home> {
  const today = localDateString();
  const data = await invokeCoachPatterns<Partial<CoachHomeOn>>({
    action: 'home',
    time_zone: userTimeZone(),
  });
  return data?.enabled === true && data.counts && data.today
    ? { ...(data as CoachHomeOn), fetched_on: today }
    : OFF;
}

export const coachHomeQuery = (userId: string | undefined) => ({
  queryKey: coachPlanKeys.home(userId ?? 'anonymous'),
  queryFn: fetchCoachHome,
  enabled: Boolean(userId),
  staleTime: 60_000,
  gcTime: 24 * 60 * 60_000,
  // Sin red, la pestaña no puede quedar esperando: muestra lo guardado o la de siempre.
  retry: 1,
});

/**
 * Lo que muestra la pestaña Coach. En development y preview puede ser un estado simulado. Lo guardado de otro
 * día no va en `data` (nadie puede empezar un día viejo): se pide el de hoy y mientras tanto está cargando.
 * `known` es lo último que se supo, aunque sea de ayer: que está encendido, si tiene Plus.
 */
export function useCoachHome() {
  const userId = useAuth().session?.user.id;
  const query = useQuery(coachHomeQuery(userId));
  const simulated = useSimulatedHome();
  const known: Home | undefined = simulated ?? query.data;
  const old = !simulated && known?.enabled === true && known.fetched_on !== localDateString();
  const { refetch, isError, isPaused, isFetching } = query;
  const ask = old && !isError && !isPaused && !isFetching;
  useEffect(() => {
    if (ask) void refetch({ cancelRefetch: false });
  }, [ask, refetch]);
  if (simulated)
    return { ...query, data: known, known, isPending: false as const, isLoading: false };
  // Sin red no hay qué esperar: va lo de siempre.
  return old
    ? { ...query, data: undefined, known, isLoading: !isError && !isPaused }
    : { ...query, known };
}

/** El Coach nuevo con lo de hoy, sólo si está encendido para esta persona. */
export function useCoachOn(): CoachHomeOn | null {
  const { data } = useCoachHome();
  return data?.enabled ? data : null;
}

/** Si está encendido, aunque lo de hoy todavía no haya llegado. */
export const useCoachEnabled = () => useCoachHome().known?.enabled === true;

/** Al empezar una sesión: qué día sigue, cuántas gratis quedan y el Coach de siempre. */
export function invalidateCoach(qc: QueryClient, userId: string | undefined) {
  if (!userId) return;
  void qc.invalidateQueries({ queryKey: coachPlanKeys.home(userId) });
  void qc.invalidateQueries({ queryKey: coachKeys.status(userId) });
}

export function startPlan(request: {
  sessionId: string;
  day: number;
  level: string | null;
  diagnostic?: DiagnosticAnswer[];
}): Promise<PlanStartResponse> {
  const { sessionId, ...rest } = request;
  return invokeCoachPatterns<PlanStartResponse>({
    action: 'start',
    kind: 'plan',
    session_id: sessionId,
    time_zone: userTimeZone(),
    ...rest,
  });
}

/** «Seguir entrenando»: con Plus y el día de hoy hecho, otra sesión con sus errores y palabras nuevas. */
export const startExtra = (sessionId: string, level: string | null) =>
  invokeCoachPatterns<ExtraStartResponse>({
    action: 'start',
    kind: 'extra',
    session_id: sessionId,
    level,
    time_zone: userTimeZone(),
  });

/** El informe de una semana terminada, o sin `plan` el de la que está haciendo. */
export const fetchWeekReview = (plan?: string) =>
  invokeCoachPatterns<{ review: WeekReview | null }>({
    action: 'week_review',
    ...(plan ? { plan_id: plan } : {}),
  }).then((r) => r.review);

/** Funciones nuevas (20270421120000): todavía no están en los tipos generados. */
async function rpc<T>(name: string, args?: Record<string, unknown>): Promise<T> {
  const { data, error } = await requireSupabase().rpc(name as never, args as never);
  if (error) throw error;
  return data as T;
}

export interface OpenedChest {
  /** La semana de ese curso. */
  week: number;
  /** El número de cofre de la persona (ausente con una base anterior a 20270504120000). */
  chest?: number;
  polys: number;
  /** El exclusivo, si trae. */
  item: string | null;
  /** Ya lo había abierto (otro teléfono): lo mismo, sin entregar nada más. */
  duplicate: boolean;
}

/** El servidor comprueba de quién es y que la semana esté terminada, y decide qué entrega. */
export const openCoachChest = (plan: string) =>
  rpc<OpenedChest>('open_coach_chest', { p_plan: plan });

/** Se pone lo que trajo el cofre, igual que en Personalizar: un personaje va en el lugar de la foto. */
export async function wearPrize(
  item: CosmeticItem,
  me: { id: string; avatar_path: string | null },
) {
  await equipCosmetic(item.kind, item.id);
  if (item.kind === 'skin' && me.avatar_path) await updateProfile(me.id, { avatar_path: null });
}

/** Sus errores presentados, la primera vez o con nuevos: vistos, no vuelven a salir (tampoco en otro teléfono). */
export function useIntroSeen() {
  const qc = useQueryClient();
  const userId = useAuth().session?.user.id ?? 'anonymous';
  return useCallback(
    (planId: string) => {
      if (simulating()) return simulateSeen();
      const queryKey = coachPlanKeys.home(userId);
      // Una respuesta que venía en camino no lo sabe y la mostraría otra vez.
      void qc.cancelQueries({ queryKey });
      qc.setQueryData<CoachHome>(queryKey, (old) =>
        old?.enabled && old.plan ? { ...old, news: null, plan: { ...old.plan, intro: null } } : old,
      );
      void rpc('coach_intro_seen', { p_plan: planId }).catch(() => {});
    },
    [qc, userId],
  );
}

export interface CoachError {
  key: string;
  state: CoachState;
  origin: 'lesson' | 'ranked' | 'word' | 'coach';
  kind: string | null;
  given?: string | null;
  expected?: string | null;
  prompt?: string | null;
  topic_key?: string | null;
  lesson_title?: string | null;
  opponent?: string | null;
  failed_at?: string | null;
  fails: number;
}

export function useCoachErrors() {
  const userId = useAuth().session?.user.id;
  return useQuery({
    queryKey: coachPlanKeys.errors(userId ?? 'anonymous'),
    queryFn: () => rpc<{ counts: CoachCounts; items: CoachError[] }>('coach_errors'),
    enabled: Boolean(userId),
  });
}

export interface CoachTopicDetail {
  state: CoachState;
  items: CoachError[];
  days: { on: string; correct: number; total: number }[];
}

export function useCoachTopic(key: string) {
  const userId = useAuth().session?.user.id;
  return useQuery({
    queryKey: coachPlanKeys.topic(userId ?? 'anonymous', key),
    queryFn: () => rpc<CoachTopicDetail>('coach_topic_detail', { p_topic_key: key }),
    enabled: Boolean(userId && key),
  });
}

export type { CoachCounts, CoachState, PlanDayKind, WeekReview };
