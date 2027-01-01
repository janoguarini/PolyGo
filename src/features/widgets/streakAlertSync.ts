import { AppState } from 'react-native';

import type { LiveActivityFactory, Widget } from 'expo-widgets';

import { STREAK_ALERT_LINK, type StreakAlertActivityProps } from '@shared/streakAlert';

import type { StreakSummary } from './streak';
import {
  alertWindow,
  buildStreakAlertTimeline,
  liveActivityPlan,
  streakAlertSyncKey,
  type StreakAlertInput,
  type StreakAlertProps,
  type StreakAlertTexts,
} from './streakAlert';
import type { StreakAlertFiles } from './streakAlertAssets';
import {
  claimStreakAlert,
  forgetStreakAlertDevice,
  saveActivityToken,
  streakAlertSupported,
} from './streakAlertDevice';

/**
 * Publica la alerta de racha: el widget de pantalla de bloqueo (línea de tiempo) y la Live Activity a
 * color. Sólo iOS y sólo con el módulo nativo (development/production build); en el resto es no-op.
 * Nunca toca el widget «Racha» de inicio (sync.ts) ni la lógica de rachas: todo sale del resumen del
 * servidor que ya usa la app.
 */
let widget: Widget<StreakAlertProps> | null | undefined;
let activity: LiveActivityFactory<StreakAlertActivityProps> | null | undefined;

function loadWidget(): Widget<StreakAlertProps> | null {
  if (widget !== undefined) return widget;
  if (!streakAlertSupported) return (widget = null);
  try {
    widget = // eslint-disable-next-line @typescript-eslint/no-require-imports
      (require('@/widgets/PolygoStreakAlert') as { default: Widget<StreakAlertProps> | null })
        .default;
  } catch {
    widget = null;
  }
  return widget;
}

/** La fábrica registra el diseño de la actividad en la carpeta compartida al crearse (también sirve para push-to-start). */
export function loadStreakAlertActivity(): LiveActivityFactory<StreakAlertActivityProps> | null {
  if (activity !== undefined) return activity;
  if (!streakAlertSupported) return (activity = null);
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const loaded = require('@/widgets/StreakAlertActivity') as {
      default: LiveActivityFactory<StreakAlertActivityProps> | null;
    };
    activity = loaded.default;
  } catch {
    activity = null;
  }
  return activity;
}

let lastWidgetKey: string | null = null;

/** Widget de bloqueo: reprograma la línea de tiempo sólo si cambió algo que se ve. */
export function syncStreakAlertWidget(input: StreakAlertInput, language: string): boolean {
  const w = loadWidget();
  if (!w) return false;
  const key = streakAlertSyncKey(input, language);
  if (key === lastWidgetKey) return true;
  w.updateTimeline(buildStreakAlertTimeline(input));
  lastWidgetKey = key;
  return true;
}

let lastActivityKey: string | null = null;
let queue: Promise<unknown> = Promise.resolve();

/** Cierra las actividades en curso, si hay, y le avisa al servidor que ya no tiene nada que cerrar. */
async function endActivities(): Promise<void> {
  lastActivityKey = null;
  const running = loadStreakAlertActivity()?.getInstances() ?? [];
  if (running.length === 0) return;
  await Promise.all(running.map((a) => a.end('immediate').catch(() => {})));
  await saveActivityToken(null);
}

/** Al abrir la app antes de las 22: lo que quede en la pantalla de bloqueo es de otra noche. */
export async function endOldStreakAlert(now: Date): Promise<void> {
  if (now.getTime() < alertWindow(now).from) await endActivities();
}

/**
 * Live Activity: en las últimas 2 h del día, si la racha se corta esa medianoche, la muestra (la arranca o la
 * actualiza); en cualquier otro caso la cierra al instante (lección hecha, día nuevo, sin racha, protector).
 * Arrancarla sólo se puede con la app en primer plano: si el usuario la desactivó en Ajustes, o iOS no
 * la permite, no pasa nada (el widget de bloqueo sigue). Con la app cerrada la arranca el servidor por
 * push (docs/STREAK_LOCK_ALERT.md): nunca las dos la misma noche.
 *
 * `serverOn`: si el servidor también la manda a este teléfono (null: todavía no se sabe).
 */
export function syncStreakAlertActivity(
  input: {
    summary: StreakSummary;
    now: Date;
    texts: StreakAlertTexts;
    files: StreakAlertFiles | null;
  },
  options: { remindersOn: boolean; serverOn: boolean | null },
): Promise<void> {
  // De a una: dos pasadas seguidas no pueden arrancar dos.
  const result = queue.then(() => syncActivity(input, options));
  queue = result.catch(() => {});
  return result;
}

async function syncActivity(
  { summary, now, texts, files }: Parameters<typeof syncStreakAlertActivity>[0],
  { remindersOn, serverOn }: Parameters<typeof syncStreakAlertActivity>[1],
): Promise<void> {
  const factory = loadStreakAlertActivity();
  if (!factory) return;
  const plan = liveActivityPlan(summary, now, texts, files ?? {});
  if (plan.action === 'end' || !remindersOn) return endActivities();
  const deadline = new Date(plan.props.deadline);
  const key = JSON.stringify(plan.props);
  let running = factory.getInstances();
  if (running.length === 0) {
    if (serverOn === null || AppState.currentState !== 'active') return;
    if (serverOn) {
      if (!(await claimStreakAlert())) return;
      // Pudo llegar la del servidor mientras se preguntaba.
      running = factory.getInstances();
    }
  }
  if (running.length > 0) {
    if (key === lastActivityKey) return;
    // Una sola actividad: si quedaron varias (p. ej. una por push y otra desde la app), se cierran las demás.
    const [first, ...rest] = running;
    await Promise.all(rest.map((a) => a.end('immediate').catch(() => {})));
    await first!.update(plan.props, deadline).catch(() => {});
  } else {
    try {
      factory.start(plan.props, STREAK_ALERT_LINK, deadline);
    } catch {
      return; // desactivadas por el usuario, app en segundo plano o límite de iOS
    }
  }
  lastActivityKey = key;
  captureActivityTokens();
}

const watched = new Set<string>();

/**
 * Toma el token de las actividades en curso, también de las que arrancó el servidor, para que las pueda
 * cerrar. Se puede llamar seguido: cada actividad se escucha una sola vez.
 */
export function captureActivityTokens(): void {
  for (const a of loadStreakAlertActivity()?.getInstances() ?? []) {
    const id = a.getId();
    if (watched.has(id)) continue;
    watched.add(id);
    a.addPushTokenListener(({ pushToken }) => void saveActivityToken(pushToken));
    a.getPushToken().then(
      (token) => (token ? saveActivityToken(token) : undefined),
      () => {},
    );
  }
}

let startToken: string | null = null;
let startTokenSubscription: { remove: () => void } | null = null;
const startTokenListeners = new Set<(token: string) => void>();

/**
 * Push-to-start (iOS 17.2+): el token con que el servidor puede ARRANCAR la actividad con la app cerrada. iOS
 * lo entrega al empezar a escuchar, y sólo si las Actividades en vivo están permitidas.
 */
export function watchStartToken(): void {
  if (!streakAlertSupported || startToken) return;
  startTokenSubscription?.remove();
  try {
    const { addPushToStartTokenListener } =
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      require('expo-widgets') as typeof import('expo-widgets');
    startTokenSubscription = addPushToStartTokenListener(({ activityPushToStartToken: token }) => {
      if (!token) return;
      startToken = token;
      startTokenListeners.forEach((l) => l(token));
      // El sistema acaba de despertar la app: puede ser por una actividad que arrancó el servidor.
      captureActivityTokens();
    });
  } catch {
    startTokenSubscription = null;
  }
}

/** Avisa el token actual, si ya llegó, y los que lleguen. */
export function onStartToken(listener: (token: string) => void): () => void {
  startTokenListeners.add(listener);
  if (startToken) listener(startToken);
  return () => startTokenListeners.delete(listener);
}

/** Al cerrar sesión: sin alerta ni actividad de la cuenta anterior. */
export function clearStreakAlert(): void {
  const factory = loadStreakAlertActivity();
  for (const a of factory?.getInstances() ?? []) void a.end('immediate').catch(() => {});
  void forgetStreakAlertDevice();
  loadWidget()?.updateSnapshot({
    mode: 'calm',
    days: 0,
    done: false,
    from: 0,
    deadline: 0,
    message: '',
    calm: '',
    label: '',
    url: STREAK_ALERT_LINK,
  });
  lastWidgetKey = null;
  lastActivityKey = null;
}

/** Sólo para tests. */
export function resetStreakAlertSyncForTests(): void {
  widget = undefined;
  activity = undefined;
  lastWidgetKey = null;
  lastActivityKey = null;
  queue = Promise.resolve();
  watched.clear();
  startToken = null;
  startTokenSubscription = null;
  startTokenListeners.clear();
}
