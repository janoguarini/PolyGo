/**
 * «Salva tu racha» en la pantalla de bloqueo del iPhone: las reglas, los textos y el contenido de la Live
 * Activity. Los usan la app (src/features/widgets/streakAlert.ts) y el servidor, que la arranca con la app
 * cerrada (shared/streakAlertPush.ts), para que las dos muestren lo mismo.
 */
import type { PushLanguage } from '../supabase/functions/notify-battle-invite/message';

/** La alerta se enciende a esta hora local y dura hasta la medianoche. */
export const ALERT_HOUR = 22;

/** Nombre de la actividad y enlace que abre (src/widgets/StreakAlertActivity.ios.tsx). */
export const STREAK_ALERT_ACTIVITY = 'StreakAlert';
export const STREAK_ALERT_LINK = 'polygo://';

/** Ilustraciones (assets/widgets/lock/<nombre>.png): rotan en este orden, una por día. */
export const STREAK_ALERT_FOXES = [
  'sad-hourglass',
  'sad-please',
  'sad-panic',
  'sad-raincloud',
] as const;
export type StreakAlertFox = (typeof STREAK_ALERT_FOXES)[number];

/** Cantidad de mensajes motivacionales en cada idioma: rota uno por día (messageOfDay). */
export const STREAK_ALERT_MESSAGES = 5;

export interface StreakAlertTexts {
  messages: readonly string[];
  calmDone: string;
  calmPending: string;
  calmStart: string;
  /** Si el día ya terminó y la actividad sigue ahí. */
  expired: string;
  days: (n: number) => string;
}

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export const STREAK_ALERT_TEXTS: Record<PushLanguage, StreakAlertTexts> = {
  es: {
    messages: [
      '¡No pierdas tu racha!',
      '¡Todavía estás a tiempo!',
      '¡Salva tus días!',
      '¡Tu zorro te necesita!',
      '¡Haz tu lección!',
    ],
    calmDone: 'Hoy ya sumaste ✓',
    calmPending: 'Hoy te falta la lección',
    calmStart: 'Empieza tu racha hoy',
    expired: '¡Mañana hay revancha!',
    days: (n: number) => count(n, 'día', 'días'),
  },
  en: {
    messages: [
      'Don’t lose your streak!',
      'There’s still time!',
      'Save your streak!',
      'Your fox needs you!',
      'Do your lesson!',
    ],
    calmDone: 'Done for today ✓',
    calmPending: 'Today’s lesson is waiting',
    calmStart: 'Start your streak today',
    expired: 'Tomorrow is a new day!',
    days: (n: number) => count(n, 'day', 'days'),
  },
  'pt-BR': {
    messages: [
      'Não perca sua sequência!',
      'Ainda dá tempo!',
      'Salve seus dias!',
      'Sua raposa precisa de você!',
      'Faça sua lição!',
    ],
    calmDone: 'Hoje já está feito ✓',
    calmPending: 'Falta a lição de hoje',
    calmStart: 'Comece sua sequência hoje',
    expired: 'Amanhã tem revanche!',
    days: (n: number) => count(n, 'dia', 'dias'),
  },
  it: {
    messages: [
      'Non perdere la tua serie!',
      'Sei ancora in tempo!',
      'Salva i tuoi giorni!',
      'La tua volpe ha bisogno di te!',
      'Fai la tua lezione!',
    ],
    calmDone: 'Oggi fatto ✓',
    calmPending: 'Manca la lezione di oggi',
    calmStart: 'Inizia la tua serie oggi',
    expired: 'Domani si riparte!',
    days: (n: number) => count(n, 'giorno', 'giorni'),
  },
  fr: {
    messages: [
      'Ne perds pas ta série !',
      'Il est encore temps !',
      'Sauve tes jours !',
      'Ton renard a besoin de toi !',
      'Fais ta leçon !',
    ],
    calmDone: 'C’est fait pour aujourd’hui ✓',
    calmPending: 'La leçon du jour t’attend',
    calmStart: 'Commence ta série aujourd’hui',
    expired: 'Demain, c’est la revanche !',
    days: (n: number) => count(n, 'jour', 'jours'),
  },
};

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

export const messageFor = (localDate: string, texts: Pick<StreakAlertTexts, 'messages'>): string =>
  texts.messages[messageOfDay(localDate) % texts.messages.length] ?? '';

/** Lo que se sabe de la racha (get_learning_summary). */
export interface StreakToday {
  streak_days: number;
  active_today: boolean;
  streak_freezes?: number;
  freeze_pending?: number;
}

/** ¿Los protectores alcanzan para cubrir también el día de hoy? */
export const coveredByFreeze = (s: StreakToday) =>
  (s.freeze_pending ?? 0) + 1 <= (s.streak_freezes ?? 0);

/**
 * ¿La racha se corta de verdad esta medianoche? Hay racha, falta la lección y ningún protector cubre el día.
 * La misma regla que streak_alerts_due en la base.
 */
export const atRisk = (s: StreakToday) =>
  !s.active_today && (s.streak_days ?? 0) > 0 && !coveredByFreeze(s);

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

export function activityProps(input: {
  days: number;
  /** Día local YYYY-MM-DD. */
  localDate: string;
  /** Las 22 y la medianoche real, en milisegundos. */
  from: number;
  deadline: number;
  texts: StreakAlertTexts;
  images: Partial<Readonly<Record<string, string>>>;
}): StreakAlertActivityProps {
  return {
    days: Math.max(0, Math.floor(input.days)),
    from: input.from,
    deadline: input.deadline,
    message: messageFor(input.localDate, input.texts),
    image: input.images[foxOfDay(input.localDate)] ?? '',
    expired: input.texts.expired,
  };
}
