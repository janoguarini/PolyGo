import * as Notifications from 'expo-notifications';
import { AndroidImportance } from 'expo-notifications';
import { Platform } from 'react-native';

import { getStrings } from '@/i18n';
import { ensureChallengeChannel } from '@/features/friends/push';
import {
  notificationsSupported,
  requestPhonePermission,
  type PermissionResult,
} from '@/features/push/permission';
import { onAccountChange } from '@/lib/accountChange';
import { track } from '@/lib/analytics';
import { deviceStorage } from '@/lib/secureStorage';

import { planAvisos, type PlanContext } from './plan';
import { loadPracticeTimes } from './practiceLog';
import { loadPushTrack, settleDue, updatePushTrack } from './pushTrack';
import type { SmartContext, SmartType } from './smart';
import {
  DEFAULT_REMINDER,
  planNotifications,
  type NotificationKind,
  type PlannedReminder,
  type ReminderPrefs,
  type StreakState,
  type TrialReminder,
} from './schedule';
import { smartStrings } from './smartStrings';
import { reminderStrings } from './strings';

/** En web no hay notificaciones locales programadas. */
export const remindersSupported = notificationsSupported;

const PREFS_KEY = 'polygo.reminder';
const CHANNEL_ID = 'daily-reminder';
const ID_PREFIX = 'daily-reminder-';
const STREAK_CHANNEL_ID = 'streak-alert';
const STREAK_ALERT_ID = 'streak-alert';
const SMART_CHANNEL_ID = 'smart-push';
const SMART_PREFIX = 'smart-push-';
const TRIAL_ID = 'trial-ending';
/** Para cuándo quedó programado el de la prueba y de cuál: es lo que se sabe si la tienda no contesta. */
const TRIAL_KEY = 'polygo.trial-push';
/** El último plan programado: al reprogramar, lo que ya pasó se informa a PostHog. */
const PLAN_KEY = 'polygo.push-plan';

/** Datos que viajan en cada aviso: para medirlo y abrir la pantalla justa al tocarlo. */
export interface PushData {
  kind: NotificationKind;
  type: string;
  variant: string;
  route: string;
  /** Para cuándo se programó. */
  at: number;
}

export async function loadReminderPrefs(): Promise<ReminderPrefs> {
  try {
    const raw = await deviceStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_REMINDER;
    const parsed = JSON.parse(raw) as Partial<ReminderPrefs>;
    return {
      enabled: parsed.enabled !== false,
      // Lo guardado antes de esta marca ya era una hora que eligió o aceptó.
      chosen: parsed.chosen !== false,
      hour: Number.isInteger(parsed.hour) ? parsed.hour! : DEFAULT_REMINDER.hour,
      minute: Number.isInteger(parsed.minute) ? parsed.minute! : DEFAULT_REMINDER.minute,
      smart: parsed.smart !== false,
    };
  } catch {
    return DEFAULT_REMINDER;
  }
}

export function saveReminderPrefs(prefs: ReminderPrefs) {
  return deviceStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
}

/**
 * Si la app está abierta no hace falta el aviso: ya estás practicando. Excepción: los avisos de venta
 * de janitogap («¡ka-ching!», data.type = 'sale', shared/salesAlert.ts) se muestran y suenan igual.
 */
export function configureNotifications() {
  if (!remindersSupported) return;
  Notifications.setNotificationHandler({
    handleNotification: async (notification) => {
      const sale = notification.request.content.data?.type === 'sale';
      return {
        shouldShowBanner: sale,
        shouldShowList: true,
        shouldPlaySound: sale,
        shouldSetBadge: false,
      };
    },
  });
}

async function ensureChannel() {
  // En Android 13+ el diálogo de permiso sólo aparece si ya existe un canal.
  if (Platform.OS !== 'android') return;
  const t = getStrings(reminderStrings);
  await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
    name: t.dailyChannelName,
    description: t.dailyChannelDescription,
    importance: AndroidImportance.DEFAULT,
  });
  const smart = getStrings(smartStrings);
  await Notifications.setNotificationChannelAsync(SMART_CHANNEL_ID, {
    name: smart.smartChannelName,
    description: smart.smartChannelDescription,
    importance: AndroidImportance.DEFAULT,
  });
  await Notifications.setNotificationChannelAsync(STREAK_CHANNEL_ID, {
    name: t.streakChannelName,
    description: t.streakChannelDescription,
    importance: AndroidImportance.HIGH,
  });
}

/** Pide el permiso del teléfono si todavía no se decidió. `blocked`: hay que darlo desde los ajustes. */
export async function requestReminderPermission(source: string): Promise<PermissionResult> {
  if (!remindersSupported) return 'denied';
  await Promise.all([ensureChannel(), ensureChallengeChannel()]);
  return requestPhonePermission(source);
}

async function cancelReminders({ keepTrial = false } = {}) {
  if (!remindersSupported) return;
  const scheduled = await Notifications.getAllScheduledNotificationsAsync();
  await Promise.all(
    scheduled
      .filter(
        (n) =>
          n.identifier.startsWith(ID_PREFIX) ||
          n.identifier.startsWith(SMART_PREFIX) ||
          n.identifier.startsWith(STREAK_ALERT_ID) ||
          (n.identifier === TRIAL_ID && !keepTrial),
      )
      .map((n) => Notifications.cancelScheduledNotificationAsync(n.identifier)),
  );
}

interface TrialPush {
  at: number;
  endsAt: string;
}

async function loadTrialPush(): Promise<TrialPush | null> {
  try {
    const raw = await deviceStorage.getItem(TRIAL_KEY);
    const saved = raw ? (JSON.parse(raw) as Partial<TrialPush>) : null;
    return typeof saved?.at === 'number' ? { at: saved.at, endsAt: saved.endsAt ?? '' } : null;
  } catch {
    return null;
  }
}
const saveTrialPush = ({ date, endsAt }: TrialReminder) =>
  deviceStorage
    .setItem(TRIAL_KEY, JSON.stringify({ at: date.getTime(), endsAt } satisfies TrialPush))
    .catch(() => {});
const forgetTrialPush = () => deviceStorage.removeItem(TRIAL_KEY).catch(() => {});

const trialData = (at: number): PushData => ({
  kind: 'trial',
  type: 'trial_ending',
  variant: 'a',
  route: '/trial-reminder',
  at,
});

/** Panel de pruebas: uno solo, dentro de `seconds`. Al tocarlo hace lo mismo que el de verdad. */
export async function sendTestNotice(
  notice: { title: string; body: string; route: string; type: string; variant: string },
  seconds: number,
): Promise<PermissionResult> {
  const permission = await requestReminderPermission('dev');
  if (permission !== 'granted') return permission;
  const { title, body, ...rest } = notice;
  const data: PushData = { kind: 'smart', ...rest, at: Date.now() + seconds * 1000 };
  await Notifications.scheduleNotificationAsync({
    content: { title, body, data: { ...data } },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds,
      channelId: SMART_CHANNEL_ID,
    },
  });
  return permission;
}

/** De a una: dos seguidas mezclarían lo que una borra con lo que la otra programa. */
let queue: Promise<unknown> = Promise.resolve();
function enqueue<T>(work: () => Promise<T>): Promise<T> {
  const next = queue.then(work, work);
  queue = next.catch(() => {});
  return next;
}

// Los avisos hablan de la racha y el ELO de una cuenta: con otra (o sin sesión), no van.
onAccountChange(() => {
  account++;
  void enqueue(async () => {
    await forgetTrialPush();
    // Lo que salió para la cuenta anterior no es de la que entra.
    await deviceStorage.removeItem(PLAN_KEY).catch(() => {});
    await cancelReminders();
  }).catch(() => {});
});
/** Cambia con la cuenta: lo que quedó en la cola de la anterior no se programa. */
let account = 0;

type SavedPush = PushData;

/**
 * Lo programado la vez anterior cuya hora ya pasó se informa una vez a PostHog. Sólo se sabe al VOLVER
 * a abrir la app: quien no vuelve no aparece, así que no sirve para medir entregas ni retorno.
 */
async function reportDueOnReopen(now: number) {
  try {
    const raw = await deviceStorage.getItem(PLAN_KEY);
    const saved: unknown = raw ? JSON.parse(raw) : [];
    const due = (Array.isArray(saved) ? (saved as SavedPush[]) : []).filter(
      (p) => typeof p?.at === 'number' && p.at <= now,
    );
    for (const p of due) {
      track('push_due_on_reopen', { kind: p.kind, type: p.type, variant: p.variant });
    }
    // También sin nada nuevo: puede haber alguno de antes que recién ahora cumplió la hora.
    await updatePushTrack(async (state) => settleDue(state, due, await loadPracticeTimes(), now));
  } catch {
    // Medir nunca rompe los avisos.
  }
}

const CHANNEL_BY_KIND: Record<NotificationKind, string> = {
  daily: CHANNEL_ID,
  smart: SMART_CHANNEL_ID,
  streak: STREAK_CHANNEL_ID,
  trial: CHANNEL_ID,
};

/** El calendario nuevo (prueba «avisos-nuevos»). Sin esto, el de siempre. */
export interface CalendarInput {
  ctx: PlanContext;
  lastMoment: boolean;
}

/** El push inteligente: contexto del usuario, prácticas (horario de oro) y prioridad de PostHog. */
export interface SmartInput {
  ctx: SmartContext;
  practiceTimes: readonly number[];
  priority?: readonly SmartType[];
}

/**
 * Reprograma los avisos de los próximos días (el recordatorio elegido, el push inteligente y el
 * aviso de racha; máximo 2 por día). No pide permiso: sin permiso concedido sólo borra los que
 * hubiera.
 *
 * `trial`: el de la prueba de Plus; null = no hay prueba (o la canceló); undefined = todavía no se sabe, y
 * entonces el que ya estaba programado queda como está. Ese día es sólo suyo, haya sonado o no: si su hora ya
 * pasó no se vuelve a mandar, y tampoco sale ningún otro del calendario.
 */
export function syncReminders(
  prefs: ReminderPrefs,
  state: StreakState,
  smart: SmartInput | null,
  trial: TrialReminder | null | undefined,
  calendar: CalendarInput | null,
): Promise<void> {
  const mine = account;
  return enqueue(async () => {
    if (mine === account) await schedule(prefs, state, smart, trial, calendar);
  });
}

/** El de la prueba, apenas da el permiso: no espera a que se rearme el calendario. */
export function scheduleTrialNotice(trial: TrialReminder): Promise<void> {
  const mine = account;
  return enqueue(async () => {
    if (mine !== account || !remindersSupported) return;
    await ensureChannel();
    const data = trialData(trial.date.getTime());
    await Notifications.scheduleNotificationAsync({
      identifier: TRIAL_ID,
      content: { title: trial.title, body: trial.body, data: { ...data } },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: trial.date,
        channelId: CHANNEL_BY_KIND.trial,
      },
    });
    await saveTrialPush(trial);
  });
}

async function schedule(
  prefs: ReminderPrefs,
  state: StreakState,
  smart: SmartInput | null,
  trial: TrialReminder | null | undefined,
  calendar: CalendarInput | null,
) {
  if (!remindersSupported) return;
  const now = new Date();
  await reportDueOnReopen(now.getTime());
  const noted = await loadTrialPush();
  const sounded = noted !== null && noted.at <= now.getTime();
  // Si no se sabe si hay prueba, manda lo que quedó anotado; y si ya sonó, su día no cambia aunque cancele.
  const kept = trial === undefined || sounded ? noted : null;
  // La misma prueba no se avisa dos veces, aunque la hora se corra con la zona horaria.
  const notice = trial && !(sounded && noted.endsAt === trial.endsAt) ? trial : null;
  const next = notice && notice.date > now ? notice : null;
  if (!kept) await forgetTrialPush();
  await cancelReminders({ keepTrial: trial === undefined });
  await deviceStorage.removeItem(PLAN_KEY).catch(() => {});
  const permission = await Notifications.getPermissionsAsync();
  if (!permission.granted) return;
  await ensureChannel();
  const quiet = [...(kept ? [new Date(kept.at)] : []), ...(notice ? [notice.date] : [])];
  const plan = calendar
    ? planAvisos({
        now,
        prefs,
        ...state,
        ...calendar,
        practiceTimes: smart?.practiceTimes ?? [],
        track: await loadPushTrack(),
        trial: next,
        quiet,
      })
    : planNotifications({
        now,
        prefs,
        ...state,
        // Siempre activos: quien acepta las notificaciones de la app recibe también los inteligentes.
        smart: smart ? { enabled: true, ...smart } : null,
        trial: next,
        quiet,
      });
  let daily = 0;
  let smartN = 0;
  let streakN = 0;
  const saved: SavedPush[] = kept && kept.at > now.getTime() ? [trialData(kept.at)] : [];
  await Promise.all(
    plan.map((r) => {
      const identifier =
        r.kind === 'streak'
          ? `${STREAK_ALERT_ID}${streakN++ || ''}`
          : r.kind === 'trial'
            ? TRIAL_ID
            : r.kind === 'smart'
              ? `${SMART_PREFIX}${smartN++}`
              : `${ID_PREFIX}${daily++}`;
      const data: PushData = {
        kind: r.kind,
        type: r.type,
        variant: r.variant,
        route: r.route,
        at: r.date.getTime(),
      };
      saved.push(data);
      return Notifications.scheduleNotificationAsync({
        identifier,
        content: { title: r.title, body: r.body, data: { ...data } },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: r.date,
          channelId: CHANNEL_BY_KIND[r.kind],
        },
      });
    }),
  );
  if (next) await saveTrialPush(next);
  await deviceStorage.setItem(PLAN_KEY, JSON.stringify(saved)).catch(() => {});
}
