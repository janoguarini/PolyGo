import { Platform } from 'react-native';

import type { LiveActivityFactory, Widget } from 'expo-widgets';

import { requireSupabase } from '@/lib/supabase';

import type { StreakSummary } from './streak';
import {
  buildStreakAlertTimeline,
  liveActivityPlan,
  streakAlertSyncKey,
  type StreakAlertActivityProps,
  type StreakAlertInput,
  type StreakAlertProps,
  type StreakAlertTexts,
} from './streakAlert';
import type { StreakAlertFiles } from './streakAlertAssets';
import { widgetsSupported } from './sync';

/**
 * Publica la alerta de racha: el widget de pantalla de bloqueo (línea de tiempo) y la Live Activity a
 * color. Sólo iOS y sólo con el módulo nativo (development/production build); en el resto es no-op.
 * Nunca toca el widget «Racha» de inicio (sync.ts) ni la lógica de rachas: todo sale del resumen del
 * servidor que ya usa la app.
 */
export const streakAlertSupported = widgetsSupported && Platform.OS === 'ios';

let widget: Widget<StreakAlertProps> | null | undefined;
let activity: LiveActivityFactory<StreakAlertActivityProps> | null | undefined;

function loadWidget(): Widget<StreakAlertProps> | null {
  if (widget !== undefined) return widget;
  if (!streakAlertSupported) return (widget = null);
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    widget = (
      require('@/widgets/PolygoStreakAlert') as { default: Widget<StreakAlertProps> | null }
    ).default;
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
    activity = // eslint-disable-next-line @typescript-eslint/no-require-imports
    (
      require('@/widgets/StreakAlertActivity') as {
        default: LiveActivityFactory<StreakAlertActivityProps> | null;
      }
    ).default;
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

/**
 * Live Activity: en las últimas 2 h del día, con racha y el día pendiente, la muestra (la arranca o la
 * actualiza); en cualquier otro caso la cierra al instante (lección hecha, día nuevo, sin racha).
 * Arrancarla sólo se puede con la app en primer plano: si el usuario la desactivó en Ajustes, o iOS no
 * la permite, no pasa nada (el widget de bloqueo sigue). Con la app cerrada la arranca el servidor por
 * push (ver docs/STREAK_LOCK_ALERT.md).
 */
export async function syncStreakAlertActivity(
  summary: StreakSummary,
  now: Date,
  texts: StreakAlertTexts,
  files: StreakAlertFiles | null,
): Promise<void> {
  const factory = loadStreakAlertActivity();
  if (!factory) return;
  const plan = liveActivityPlan(summary, now, texts, (fox) => files?.[fox] ?? '');
  const running = factory.getInstances();
  if (plan.action === 'end') {
    lastActivityKey = null;
    await Promise.all(running.map((a) => a.end('immediate').catch(() => {})));
    return;
  }
  const key = JSON.stringify(plan.props);
  if (running.length > 0) {
    if (key === lastActivityKey) return;
    // Una sola actividad: si quedaron varias (p. ej. una por push y otra desde la app), se cierran las demás.
    const [first, ...rest] = running;
    await Promise.all(rest.map((a) => a.end('immediate').catch(() => {})));
    await first!.update(plan.props, new Date(plan.props.deadline)).catch(() => {});
  } else {
    try {
      factory.start(plan.props, 'polygo://', new Date(plan.props.deadline));
    } catch {
      return; // desactivadas por el usuario, app en segundo plano o límite de iOS
    }
  }
  lastActivityKey = key;
}

let tokenSubscription: { remove: () => void } | null = null;
let lastToken: string | null = null;

/**
 * Push-to-start (iOS 17.2+): iOS entrega un token para que el servidor pueda ARRANCAR la actividad con
 * la app cerrada. Se registra en la base (register_live_activity_token). Si la base todavía no tiene
 * esa función (etapa de servidor sin aplicar), se ignora sin romper nada.
 */
export function watchPushToStartToken(timeZone: string): void {
  if (!streakAlertSupported || tokenSubscription) return;
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { addPushToStartTokenListener } =
      require('expo-widgets') as typeof import('expo-widgets');
    tokenSubscription = addPushToStartTokenListener((event) => {
      const token = event.activityPushToStartToken;
      if (!token || token === lastToken) return;
      lastToken = token;
      void requireSupabase()
        .rpc(
          'register_live_activity_token' as never,
          { p_token: token, p_time_zone: timeZone } as never,
        )
        .then(({ error }) => {
          if (error) lastToken = null; // se reintenta con el próximo evento
        });
    });
  } catch {
    tokenSubscription = null;
  }
}

/** Al cerrar sesión: sin alerta ni actividad de la cuenta anterior. */
export function clearStreakAlert(): void {
  const factory = loadStreakAlertActivity();
  for (const a of factory?.getInstances() ?? []) void a.end('immediate').catch(() => {});
  loadWidget()?.updateSnapshot({
    mode: 'calm',
    days: 0,
    done: false,
    from: 0,
    deadline: 0,
    message: '',
    calm: '',
    label: '',
    url: 'polygo://',
  });
  lastWidgetKey = null;
  lastActivityKey = null;
  tokenSubscription?.remove();
  tokenSubscription = null;
  lastToken = null;
}

/** Sólo para tests. */
export function resetStreakAlertSyncForTests(): void {
  widget = undefined;
  activity = undefined;
  lastWidgetKey = null;
  lastActivityKey = null;
  tokenSubscription = null;
  lastToken = null;
}
