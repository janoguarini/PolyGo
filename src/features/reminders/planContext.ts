import { useQuery } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import { AppState } from 'react-native';

import { useAuth } from '@/features/auth/AuthProvider';
import { useLearningSummary, useWordPool, useWordWeek } from '@/features/learning/hooks';
import { useNextLessonId } from '@/features/onboarding/tour';
import { useEnergy } from '@/features/plus/api';
import { fetchMatchHistory } from '@/features/profile/api';
import { profileKeys, useMyProfile } from '@/features/profile/hooks';

import type { PlanContext } from './plan';
import type { SmartContext } from './smart';

/** Las últimas partidas que se miran para saber qué juega más. */
const RECENT = 10;
/** Palabras de respaldo para los días que la palabra del día no cubre. */
const SPARE_WORDS = 7;
const NO_MATCHES: Awaited<ReturnType<typeof fetchMatchHistory>> = [];

/** Cambia con el día y con la zona horaria del teléfono; se mira al volver a la app. */
export function useDayKey(): string {
  const [key, setKey] = useState(dayKey);
  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => {
      if (s === 'active') setKey(dayKey());
    });
    return () => sub.remove();
  }, []);
  return key;
}
const dayKey = () => {
  const d = new Date();
  return `${d.toDateString()} ${d.getTimezoneOffset()}`;
};

/** Lo que el calendario nuevo necesita además de lo de siempre. null: sin permiso o faltan datos. */
export function usePlanContext(
  enabled: boolean,
  smart: { ctx: SmartContext; practiceTimes: number[] } | undefined,
): PlanContext | null {
  const userId = useAuth().session?.user.id;
  const matches = useQuery({
    queryKey: [...profileKeys.matches(userId ?? 'anonymous'), 'recent', RECENT],
    queryFn: () => fetchMatchHistory(null, RECENT),
    enabled: enabled && Boolean(userId),
  });
  const profile = useMyProfile().data?.profile;
  const summary = useLearningSummary().data;
  const energy = useEnergy();
  const week = useWordWeek().data;
  const pool = useWordPool().data;
  const nextLessonId = useNextLessonId() ?? null;

  const view = energy.view;
  const known = view !== null;
  const emptyUntil = view && !view.plus && view.energy === 0 ? energy.fullAt : null;
  const energyMax = view?.max ?? 5;
  // Sin red para las partidas, el resto del calendario sale igual.
  const played = matches.data ?? (matches.isError ? NO_MATCHES : undefined);

  return useMemo(() => {
    if (!enabled || !smart || !profile || !summary || !known || !played) return null;
    const { practiceTimes } = smart;
    const ranked = played.filter((m) => m.isRanked);
    const since = practiceTimes.slice(-RECENT);
    const recentRanked = ranked.filter((m) => Date.parse(m.endedAt) >= (since[0] ?? 0)).length;
    const last = ranked[0];
    const words = (week ?? []).map((d) => ({
      id: d.word.id,
      text: d.word.text,
      day: d.day as string | null,
    }));
    return {
      ...smart.ctx,
      neverPracticed:
        practiceTimes.length === 0 &&
        played.length === 0 &&
        summary.streak_days === 0 &&
        summary.lessons_completed === 0 &&
        summary.seconds_learning === 0,
      signedUpAt: Date.parse(profile.onboarding_completed_at ?? profile.created_at),
      energyFullAt: emptyUntil ? Date.parse(emptyUntil) : null,
      energyMax,
      lastRanked: last ? { at: Date.parse(last.endedAt), lost: last.result === 'loss' } : null,
      prefersRanked: recentRanked > since.length / 2,
      nextLessonId,
      words: [
        ...words,
        ...(pool ?? []).slice(0, SPARE_WORDS).map((w) => ({ id: w.id, text: w.text, day: null })),
      ],
    };
  }, [
    enabled,
    smart,
    profile,
    summary,
    known,
    played,
    emptyUntil,
    energyMax,
    nextLessonId,
    week,
    pool,
  ]);
}
