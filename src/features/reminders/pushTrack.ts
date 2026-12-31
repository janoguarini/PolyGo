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
  /** Ya salieron y todavía no pasó una hora: recién entonces se sabe si les hizo caso. */
  pending: (DuePush & { recent: boolean })[];
  /** Las horas de los que tocó y siguen pendientes. */
  tapped: number[];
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
  pending: [],
  tapped: [],
};

const KEY = 'polygo.push-track';
const HOUR = 3_600_000;
export const IGNORED_MAX = 5;
export const PAUSE_MS = 7 * 24 * HOUR;
export const NIGHTS_MAX = 2;
/** Lo que salió mientras no entraba no cuenta como ignorado: es para quien entra y no les hace caso. */
const RECENT_MS = 48 * HOUR;
const TAPPED_MAX = 10;

/**
 * Suma lo que ya salió desde la última vez. Si le hizo caso o no se decide recién una hora después de cada
 * aviso; hasta entonces queda pendiente. `practiceTimes`: leídas en este momento.
 */
export function settleDue(
  before: PushTrack,
  due: readonly DuePush[],
  practiceTimes: readonly number[],
  now: number,
): PushTrack {
  const next: PushTrack = { ...before, variants: { ...before.variants } };
  const waiting = [...before.pending];
  for (const { kind, type, variant, at } of [...due].sort((a, b) => a.at - b.at)) {
    next.variants[type] = variant;
    if (!waiting.some((p) => p.at === at && p.type === type)) {
      waiting.push({ kind, type, variant, at, recent: now - at <= RECENT_MS });
    }
  }
  const isPending = (at: number) => now < at + HOUR;
  next.pending = waiting.filter((p) => isPending(p.at));
  for (const p of waiting.filter((w) => !isPending(w.at)).sort((a, b) => a.at - b.at)) {
    const answered =
      next.tapped.includes(p.at) || practiceTimes.some((t) => t >= p.at && t <= p.at + HOUR);
    if (p.type === 'last_moment') next.nights = answered ? 0 : next.nights + 1;
    if (answered) {
      next.ignored = 0;
      next.pausedUntil = 0;
    } else if (p.recent && ++next.ignored >= IGNORED_MAX) {
      next.ignored = 0;
      next.pausedUntil = now + PAUSE_MS;
    }
  }
  next.tapped = next.tapped.filter(isPending);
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

/** De a uno: tocar un aviso, practicar y reprogramar pasan casi juntos y ninguno pisa lo que anotó el otro. */
let queue: Promise<unknown> = Promise.resolve();
export function updatePushTrack(
  change: (state: PushTrack) => PushTrack | Promise<PushTrack>,
): Promise<void> {
  const run = queue.then(async () => {
    const before = await loadPushTrack();
    const after = await change(before);
    if (after !== before) await deviceStorage.setItem(KEY, JSON.stringify(after));
  });
  queue = run.catch(() => {});
  return run.catch(() => {});
}

/** Tocó un aviso. `due`: la hora a la que estaba programado (0 si lo mandó el servidor). */
export async function markPushOpened(push: Omit<NonNullable<PushTrack['opened']>, 'at'>) {
  await updatePushTrack((state) => ({
    ...state,
    ignored: 0,
    pausedUntil: 0,
    nights: push.type === 'last_moment' ? 0 : state.nights,
    opened: { ...push, at: Date.now() },
    tapped: push.due > 0 ? [...state.tapped, push.due].slice(-TAPPED_MAX) : state.tapped,
  }));
}

/** Practicó: si había tocado un aviso hace menos de una hora, se mide una vez. */
export async function trackPracticeAfterPush(at: number): Promise<void> {
  await updatePushTrack((state) => {
    const { opened } = state;
    if (!opened) return state;
    if (at - opened.at <= HOUR) {
      track('push_practiced', {
        kind: opened.kind,
        type: opened.type,
        variant: opened.variant,
        minutes: Math.round((at - opened.at) / 60_000),
      });
    }
    return { ...state, opened: null };
  });
}

onAccountChange(() => void updatePushTrack(() => EMPTY_TRACK));
