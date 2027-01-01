import { coveredByFreeze } from '@shared/streakAlert';

import type { LearningSummary } from '@/features/learning/api';
import { shuffle } from '@/features/learning/random';

/**
 * Widget «Racha»: lógica pura (sin módulos nativos, testeable). El estado sale SIEMPRE del resumen del
 * servidor (get_learning_summary, en la zona horaria del usuario): `active_today` decide feliz o
 * triste y `streak_days` es el número. El widget no calcula rachas desde la actividad.
 */

export type StreakWidgetState = 'done' | 'pending';

/** Fondos (assets/widgets/streak/<nombre>.jpg). Tristes si falta el día; felices si ya está hecho. */
export const STREAK_BACKGROUNDS = {
  pending: [
    'sad-room-rain',
    'sad-park-rain',
    'sad-room-tea',
    'sad-campfire',
    'sad-blanket',
    'sad-flower',
  ],
  done: [
    'happy-confetti',
    'happy-mountain',
    'happy-park',
    'happy-trophy',
    'happy-surf',
    'happy-rocket',
  ],
} as const satisfies Record<StreakWidgetState, readonly string[]>;

export type StreakBackground = (typeof STREAK_BACKGROUNDS)[StreakWidgetState][number];

/**
 * Android: figuras recortadas, sin escena (plugins/withAndroidWidgetArt.js las guarda como recursos
 * nativos con este mismo nombre). Rotan igual que los fondos de iOS, una por día.
 */
export const STREAK_FIGURES = {
  pending: [
    'polygo_widget_fox_sad',
    'polygo_widget_fox_campfire',
    'polygo_widget_fox_blanket',
    'polygo_widget_fox_flower',
  ],
  done: [
    'polygo_widget_fox_happy',
    'polygo_widget_fox_trophy',
    'polygo_widget_fox_surf',
    'polygo_widget_fox_rocket',
  ],
} as const satisfies Record<StreakWidgetState, readonly string[]>;

export type StreakFigure = (typeof STREAK_FIGURES)[StreakWidgetState][number];

/** Archivos del widget: los fondos y la llama encendida / apagada. */
export type StreakFileName = StreakBackground | 'flame' | 'flame-off';

export const ALL_STREAK_BACKGROUNDS: readonly StreakBackground[] = [
  ...STREAK_BACKGROUNDS.pending,
  ...STREAK_BACKGROUNDS.done,
];

export const STREAK_WIDGET_LINK = 'polygo://';

const MS_PER_DAY = 86_400_000;

/** Día absoluto de una fecha local YYYY-MM-DD (para ordenar días sin depender de la zona horaria). */
function dayNumber(localDate: string): number {
  const [y, m, d] = localDate.split('-').map(Number) as [number, number, number];
  return Math.round(Date.UTC(y, m - 1, d) / MS_PER_DAY);
}

/** Orden de las imágenes en un bloque (un día por imagen), propio de cada usuario. */
const blockOrder = (size: number, userId: string, state: StreakWidgetState, block: number) =>
  shuffle([...Array(size).keys()], `streak-widget|${userId}|${state}|${block}`);

/**
 * Imagen del día: determinista por usuario, fecha local y estado, así que no cambia al refrescar el
 * widget, al abrir la app ni al recibir datos nuevos. Los días se agrupan en bloques de tantos días como
 * imágenes (mínimo 3), con un orden mezclado por usuario: en cada bloque salen todas y nunca se repite
 * la del día anterior (si la primera de un bloque coincide con la última del anterior, se cambia por la
 * segunda; la última de un bloque nunca se toca, así que la regla es estable).
 */
function imageOfDay<T>(
  images: readonly T[],
  userId: string,
  localDate: string,
  state: StreakWidgetState,
): T {
  const day = dayNumber(localDate);
  const size = images.length;
  const block = Math.floor(day / size);
  const order = blockOrder(size, userId, state, block);
  const previousLast = blockOrder(size, userId, state, block - 1)[size - 1];
  if (order[0] === previousLast) [order[0], order[1]] = [order[1]!, order[0]!];
  return images[order[day - block * size]!]!;
}

/** Fondo del día (iOS). */
export const streakBackground = (
  userId: string,
  localDate: string,
  state: StreakWidgetState,
): StreakBackground =>
  imageOfDay<StreakBackground>(STREAK_BACKGROUNDS[state], userId, localDate, state);

/** Figura del día (Android). */
export const streakFigure = (
  userId: string,
  localDate: string,
  state: StreakWidgetState,
): StreakFigure => imageOfDay<StreakFigure>(STREAK_FIGURES[state], userId, localDate, state);

/** Lo que el widget necesita del resumen del servidor. */
export type StreakSummary = Pick<
  LearningSummary,
  'streak_days' | 'active_today' | 'streak_freezes' | 'freeze_pending'
>;

/**
 * Lo que va a responder get_learning_summary a la medianoche siguiente si no hay actividad nueva.
 * Sólo se usa para programar el cambio de día en la línea de tiempo de iOS (sin abrir la app); al
 * abrirla, manda otra vez el servidor. Misma regla que la función SQL: si hoy hubo estudio, mañana la
 * racha sigue igual y queda pendiente; si no, sobrevive sólo si los protectores alcanzan para el día
 * que se suma al hueco (freeze_pending + 1 ≤ protectores) y, si no, se corta.
 */
export function nextDayWithoutActivity(s: StreakSummary): StreakSummary {
  if (s.active_today) {
    return { ...s, active_today: false, freeze_pending: 0 };
  }
  const gap = (s.freeze_pending ?? 0) + 1;
  const alive = s.streak_days > 0 && coveredByFreeze(s);
  return {
    ...s,
    active_today: false,
    streak_days: alive ? s.streak_days : 0,
    freeze_pending: alive ? gap : 0,
  };
}

export interface StreakWidgetProps {
  state: StreakWidgetState;
  days: number;
  /** Texto bajo el número («días», «día»…), en el idioma de la interfaz. */
  label: string;
  /** URI local (file://) del fondo, copiado a la carpeta compartida con el widget. '' = sin fondo. */
  image: string;
  /** URI local de la llama: encendida (naranja) si el día está hecho, apagada (gris) si no. '' = sin llama. */
  flame: string;
  url: string;
  /** Android: figura del día (nombre del recurso nativo). Sin ella, el zorro de siempre. */
  figure?: StreakFigure;
  /** Android: agenda (ahora + medianoches), ver withSchedule en content.ts. */
  schedule?: { at: number; card: StreakWidgetProps }[];
}

export interface StreakWidgetInput {
  userId: string;
  summary: StreakSummary;
  now: Date;
  /** URIs locales de los fondos y de la llama (ver streakAssets.ts). */
  files: Readonly<Record<StreakFileName, string>>;
  /** Texto bajo el número según la cantidad de días. */
  label: (days: number) => string;
  /** Medianoches siguientes que se programan (iOS). */
  days?: number;
}

/** Medianoche local siguiente a `date` (zona del teléfono, la misma con la que se pidió el resumen). */
export function nextLocalMidnight(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1, 0, 0, 0, 0);
}

/** Fecha local YYYY-MM-DD de un instante (zona del teléfono). */
export function localDateOf(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function streakProps(
  input: Omit<StreakWidgetInput, 'now' | 'days'>,
  summary: StreakSummary,
  localDate: string,
): StreakWidgetProps {
  const state: StreakWidgetState = summary.active_today ? 'done' : 'pending';
  const days = Math.max(0, Math.floor(summary.streak_days ?? 0));
  return {
    state,
    days,
    label: input.label(days),
    image: input.files[streakBackground(input.userId, localDate, state)] ?? '',
    flame: (state === 'done' ? input.files.flame : input.files['flame-off']) ?? '',
    url: STREAK_WIDGET_LINK,
    figure: streakFigure(input.userId, localDate, state),
  };
}

/**
 * Línea de tiempo: ahora (estado real del servidor) y una entrada por cada medianoche siguiente con la
 * proyección sin actividad. iOS la usa para pasar a «pendiente» al empezar el día aunque no se abra la
 * app; Android recibe la misma agenda en las props y el layout elige con la hora del teléfono.
 */
export function buildStreakTimeline(
  input: StreakWidgetInput,
): { date: Date; props: StreakWidgetProps }[] {
  const entries = [
    { date: input.now, props: streakProps(input, input.summary, localDateOf(input.now)) },
  ];
  let summary = input.summary;
  let at = input.now;
  for (let i = 0; i < (input.days ?? 3); i++) {
    at = nextLocalMidnight(at);
    summary = nextDayWithoutActivity(summary);
    entries.push({ date: at, props: streakProps(input, summary, localDateOf(at)) });
  }
  return entries;
}

/**
 * Clave de lo publicado: si no cambió (mismo usuario, día, número, estado, protectores, idioma y
 * archivos), no se vuelve a publicar. Evita recargar el widget en cada render o al volver a la app.
 */
export function streakSyncKey(input: StreakWidgetInput, language: string): string {
  const s = input.summary;
  return [
    input.userId,
    localDateOf(input.now),
    s.streak_days,
    s.active_today,
    s.streak_freezes,
    s.freeze_pending,
    language,
    input.files.flame,
  ].join('|');
}

/** Widget sin sesión: triste, 0 días, sin fondo de nadie. */
export const EMPTY_STREAK: StreakWidgetProps = {
  state: 'pending',
  days: 0,
  label: 'Abre PolyGo',
  image: '',
  flame: '',
  url: STREAK_WIDGET_LINK,
};
