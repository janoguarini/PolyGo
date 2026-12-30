import { onAccountChange } from '@/lib/accountChange';
import { track } from '@/lib/analytics';
import { deviceStorage } from '@/lib/secureStorage';

/**
 * Qué hizo esta persona con sus avisos: de acá salen la pausa de una semana, el freno del último momento y
 * que no salgan dos iguales seguidos (plan.ts).
 */
export interface PushTrack {
  /** Avisos seguidos sin tocar ni practicar. */
  ignored: number;
  /** Hasta cuándo no va el del turno del día. */
  pausedUntil: number;
  /** Noches seguidas ignorando «Tu racha muere en 40 minutos». */
  nights: number;
  /** La última versión que salió de cada tipo. */
  variants: Record<string, string>;
  /** El último aviso que tocó, para saber si practicó dentro de la hora. */
  opened: { at: number; due: number; kind: string; type: string; variant: string } | null;
}

export interface DuePush {
  kind: string;
  type: string;
  variant: string;
  at: number;
}

export const EMPTY_TRACK: PushTrack = {
  ignored: 0,
  pausedUntil: 0,
  nights: 0,
  variants: {},
  opened: null,
};

const KEY = 'polygo.push-track';
const HOUR = 3_600_000;
export const IGNORED_MAX = 5;
export const PAUSE_MS = 7 * 24 * HOUR;
export const NIGHTS_MAX = 2;
/** Lo que salió mientras no entraba no cuenta como ignorado: es para quien entra y no les hace caso. */
const RECENT_MS = 48 * HOUR;

/** Suma lo que ya salió desde la última vez. */
export function settleDue(
  before: PushTrack,
  due: readonly DuePush[],
  practiceTimes: readonly number[],
  now: number,
): PushTrack {
  const next: PushTrack = { ...before, variants: { ...before.variants } };
  for (const p of [...due].sort((a, b) => a.at - b.at)) {
    next.variants[p.type] = p.variant;
    const answered =
      next.opened?.due === p.at || practiceTimes.some((t) => t >= p.at && t <= p.at + HOUR);
    if (p.type === 'last_moment') next.nights = answered ? 0 : next.nights + 1;
    if (answered) {
      next.ignored = 0;
      next.pausedUntil = 0;
    } else if (now - p.at <= RECENT_MS && ++next.ignored >= IGNORED_MAX) {
      next.ignored = 0;
      next.pausedUntil = now + PAUSE_MS;
    }
  }
  return next;
}

export async function loadPushTrack(): Promise<PushTrack> {
  try {
    const raw = await deviceStorage.getItem(KEY);
    return raw ? { ...EMPTY_TRACK, ...(JSON.parse(raw) as Partial<PushTrack>) } : EMPTY_TRACK;
  } catch {
    return EMPTY_TRACK;
  }
}

export const savePushTrack = (state: PushTrack) =>
  deviceStorage.setItem(KEY, JSON.stringify(state)).catch(() => {});

/** Tocó un aviso. `due`: la hora a la que estaba programado (0 si lo mandó el servidor). */
export async function markPushOpened(push: Omit<NonNullable<PushTrack['opened']>, 'at'>) {
  const state = await loadPushTrack();
  await savePushTrack({
    ...state,
    ignored: 0,
    pausedUntil: 0,
    nights: push.type === 'last_moment' ? 0 : state.nights,
    opened: { ...push, at: Date.now() },
  });
}

/** Practicó: si había tocado un aviso hace menos de una hora, se mide una vez. */
export async function trackPracticeAfterPush(at: number): Promise<void> {
  const state = await loadPushTrack();
  if (!state.opened) return;
  const { opened } = state;
  if (at - opened.at <= HOUR) {
    track('push_practiced', {
      kind: opened.kind,
      type: opened.type,
      variant: opened.variant,
      minutes: Math.round((at - opened.at) / 60_000),
    });
  }
  await savePushTrack({ ...state, opened: null });
}

onAccountChange(() => void deviceStorage.removeItem(KEY).catch(() => {}));
