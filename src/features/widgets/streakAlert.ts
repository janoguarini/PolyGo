import {
  localDateOf,
  nextDayWithoutActivity,
  nextLocalMidnight,
  type StreakSummary,
} from './streak';

/**
 * Alerta de racha en la pantalla de bloqueo de iOS (lógica pura, testeable). Dos piezas, ambas
 * independientes del widget «Racha» de inicio:
 *   · Widget de bloqueo «Salvá tu racha» (accessoryRectangular / accessoryInline): siempre presente;
 *     discreto hasta 2 h antes del fin del día y en alerta (con cronómetro) en esas 2 h si el día sigue
 *     pendiente. iOS lo dibuja monocromo en la pantalla de bloqueo: sólo texto y símbolos.
 *   · Live Activity a color (como la de Duolingo): el banner con el zorro, el cronómetro y la racha.
 * El estado sale SIEMPRE del resumen del servidor (get_learning_summary): no hay otra lógica de rachas.
 * El cronómetro es el temporizador nativo de SwiftUI (Text timerInterval): lo avanza el sistema cada
 * segundo sin recargar el widget, y siempre cuenta hasta la medianoche local real.
 */

/** La alerta se enciende cuando faltan esto o menos para el fin del día local. */
export const ALERT_WINDOW_MS = 2 * 60 * 60 * 1000;

/** Ilustraciones (assets/widgets/lock/<nombre>.png): rotan en este orden, una por día. */
export const STREAK_ALERT_FOXES = [
  'sad-hourglass',
  'sad-please',
  'sad-panic',
  'sad-raincloud',
] as const;
export type StreakAlertFox = (typeof STREAK_ALERT_FOXES)[number];

/** Cantidad de mensajes motivacionales (los textos están en streakAlertStrings, por idioma). */
export const STREAK_ALERT_MESSAGES = 5;

export const STREAK_ALERT_LINK = 'polygo://';

const MS_PER_DAY = 86_400_000;

/** Día absoluto de una fecha local YYYY-MM-DD (independiente de la zona horaria). */
export function dayIndex(localDate: string): number {
  const [y, m, d] = localDate.split('-').map(Number) as [number, number, number];
  return Math.round(Date.UTC(y, m - 1, d) / MS_PER_DAY);
}

/** Ilustración del día según la fecha local. Estable todo el día. */
export function foxOfDay(localDate: string): StreakAlertFox {
  return STREAK_ALERT_FOXES[dayIndex(localDate) % STREAK_ALERT_FOXES.length]!;
}

/** Mensaje del día (índice en la lista del idioma). Desfasado de la imagen para que no vayan juntos. */
export function messageOfDay(localDate: string): number {
  return (dayIndex(localDate) * 2 + 1) % STREAK_ALERT_MESSAGES;
}

/** Fin del día local de `now` (medianoche siguiente) e inicio de la alerta (2 h antes). */
export function alertWindow(now: Date): { from: number; deadline: number } {
  const deadline = nextLocalMidnight(now).getTime();
  return { from: deadline - ALERT_WINDOW_MS, deadline };
}

/** ¿Hay una racha que salvar? Día pendiente y algo que perder. */
export const atRisk = (s: StreakSummary) => !s.active_today && (s.streak_days ?? 0) > 0;

export type StreakAlertMode = 'calm' | 'alert';

/** Lo que recibe el widget de bloqueo. */
export interface StreakAlertProps {
  mode: StreakAlertMode;
  days: number;
  /** Día local ya hecho (sólo cambia el texto discreto). */
  done: boolean;
  /** Inicio y fin del cronómetro (epoch ms). El fin es la medianoche local real. */
  from: number;
  deadline: number;
  /** Texto de la alerta (mensaje del día). */
  message: string;
  /** Texto discreto («Hoy ya sumaste», «Hoy te falta la lección»…). */
  calm: string;
  /** «12 días». */
  label: string;
  url: string;
}

/** Lo que recibe la Live Activity (a color). */
export interface StreakAlertActivityProps {
  days: number;
  from: number;
  deadline: number;
  message: string;
  /** URI local (file://) de la ilustración del día en la carpeta compartida. '' = sin imagen. */
  image: string;
  /** Texto si el día ya terminó y la actividad quedó vieja. */
  expired: string;
}

export interface StreakAlertTexts {
  messages: readonly string[];
  calmDone: string;
  calmPending: string;
  calmStart: string;
  expired: string;
  days: (n: number) => string;
}

export interface StreakAlertInput {
  summary: StreakSummary;
  now: Date;
  texts: StreakAlertTexts;
  /** Días que se programan (hoy + los siguientes, por si la app no se abre). */
  days?: number;
}

function props(
  s: StreakSummary,
  mode: StreakAlertMode,
  window: { from: number; deadline: number },
  localDate: string,
  texts: StreakAlertTexts,
): StreakAlertProps {
  const days = Math.max(0, Math.floor(s.streak_days ?? 0));
  return {
    mode,
    days,
    done: s.active_today,
    from: window.from,
    deadline: window.deadline,
    message: texts.messages[messageOfDay(localDate) % texts.messages.length] ?? '',
    calm: s.active_today ? texts.calmDone : days > 0 ? texts.calmPending : texts.calmStart,
    label: texts.days(days),
    url: STREAK_ALERT_LINK,
  };
}

/**
 * Línea de tiempo del widget de bloqueo: ahora y, por cada día programado, el paso a alerta (a las
 * 22 h locales si el día sigue pendiente con racha) y la medianoche (día nuevo, discreto). Los días
 * siguientes usan lo que respondería el servidor sin actividad nueva (nextDayWithoutActivity), como
 * el widget de inicio; al abrir la app se reemplaza todo con datos frescos.
 */
export function buildStreakAlertTimeline(
  input: StreakAlertInput,
): { date: Date; props: StreakAlertProps }[] {
  const { texts } = input;
  const out: { date: Date; props: StreakAlertProps }[] = [];
  let summary = input.summary;
  let cursor = input.now;
  for (let d = 0; d < (input.days ?? 3); d++) {
    const window = alertWindow(cursor);
    const localDate = localDateOf(cursor);
    const now = cursor.getTime();
    if (atRisk(summary) && now >= window.from) {
      out.push({ date: cursor, props: props(summary, 'alert', window, localDate, texts) });
    } else {
      out.push({ date: cursor, props: props(summary, 'calm', window, localDate, texts) });
      if (atRisk(summary)) {
        out.push({
          date: new Date(window.from),
          props: props(summary, 'alert', window, localDate, texts),
        });
      }
    }
    summary = nextDayWithoutActivity(summary);
    cursor = new Date(window.deadline);
  }
  return out;
}

/** Qué hacer con la Live Activity según el resumen: mostrarla (con sus props) o cerrarla. */
export function liveActivityPlan(
  summary: StreakSummary,
  now: Date,
  texts: StreakAlertTexts,
  image: (fox: StreakAlertFox) => string,
): { action: 'show'; props: StreakAlertActivityProps } | { action: 'end' } {
  const window = alertWindow(now);
  const t = now.getTime();
  if (!atRisk(summary) || t < window.from || t >= window.deadline) return { action: 'end' };
  const localDate = localDateOf(now);
  return {
    action: 'show',
    props: {
      days: Math.max(0, Math.floor(summary.streak_days)),
      from: window.from,
      deadline: window.deadline,
      message: texts.messages[messageOfDay(localDate) % texts.messages.length] ?? '',
      image: image(foxOfDay(localDate)),
      expired: texts.expired,
    },
  };
}

/** Clave para no recargar el widget de bloqueo si no cambió nada que se vea. */
export function streakAlertSyncKey(input: StreakAlertInput, language: string): string {
  const s = input.summary;
  return [
    language,
    localDateOf(input.now),
    s.active_today,
    s.streak_days,
    s.streak_freezes ?? 0,
    s.freeze_pending ?? 0,
  ].join('|');
}
