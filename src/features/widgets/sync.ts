import Constants, { ExecutionEnvironment } from 'expo-constants';
import { Platform } from 'react-native';

import type { Widget } from 'expo-widgets';

import type { WordProgressEntry, WordRow } from '@/features/learning/api';
import { getInterfaceLanguage, getStrings } from '@/i18n';

import {
  WIDGET_LINKS,
  buildQuiz,
  buildWeekTimeline,
  buildWordTimeline,
  planHourlyTimeline,
  withExamplePinyin,
  type HourlyPlan,
  withSchedule,
  type WordCadence,
  emptyWordCard,
  rankWidgetWords,
  type QuizProps,
  type WidgetContent,
  type WordCardProps,
} from './content';
import {
  EMPTY_STREAK,
  buildStreakTimeline,
  streakSyncKey,
  type StreakWidgetInput,
  type StreakWidgetProps,
} from './streak';
import { widgetStrings } from './strings';

/**
 * Los widgets necesitan el módulo nativo de expo-widgets: existe en development/production builds,
 * no en Expo Go ni en web. Ahí todo esto es un no-op y la app funciona igual.
 */
export const widgetsSupported =
  Platform.OS !== 'web' && Constants.executionEnvironment !== ExecutionEnvironment.StoreClient;

interface Widgets {
  word: Widget<WordCardProps>;
  quiz: Widget<QuizProps>;
}

let loaded: Widgets | null | undefined;

function loadWidgets(): Widgets | null {
  if (loaded !== undefined) return loaded;
  if (!widgetsSupported) return (loaded = null);
  try {
    // Carga diferida: createWidget instancia el módulo nativo al importarse.
    /* eslint-disable @typescript-eslint/no-require-imports */
    loaded = {
      word: (require('@/widgets/PolygoWord') as { default: Widget<WordCardProps> }).default,
      quiz: (require('@/widgets/PolygoQuiz') as { default: Widget<QuizProps> }).default,
    };
    /* eslint-enable @typescript-eslint/no-require-imports */
  } catch {
    loaded = null;
  }
  return loaded;
}

export interface WidgetSyncInput {
  myWords: readonly WordProgressEntry[];
  pool: readonly WordRow[];
  wordOfDay: WordRow | null;
  /** Las palabras de los próximos días (Coach nuevo); con una sola o ninguna, la agenda de siempre. */
  week?: readonly { day: string; word: WordRow }[];
  /** Fecha local (YYYY-MM-DD): la ronda de preguntas cambia una vez por día. */
  localDate: string;
  now?: Date;
  /** Qué muestra el widget «Palabra» (por defecto, variado). */
  content?: WidgetContent;
  /** Cada cuánto cambia la palabra: gratis una por día, PolyGo Plus una por hora (por defecto, diario). */
  cadence?: WordCadence;
  /** Plus: el plan por hora guardado (sin repetidas en el día) y dónde guardar el nuevo. */
  hourlyPlan?: HourlyPlan | null;
  onHourlyPlan?: (plan: HourlyPlan) => void;
}

/** Ronda vacía en español. */
export const EMPTY_QUIZ: QuizProps = {
  questions: [],
  ui: widgetStrings.es.quiz,
  index: 0,
  chosen: -1,
  correctCount: 0,
  url: WIDGET_LINKS.quiz,
};

/** Ronda vacía en el idioma de la interfaz. */
const emptyQuiz = (): QuizProps => ({ ...EMPTY_QUIZ, ui: getStrings(widgetStrings).quiz });

let lastQuizKey: string | null = null;

/**
 * Publica el contenido en los widgets. Devuelve false si no hay widgets en esta build.
 * La ronda de preguntas sólo se reemplaza cuando cambia el día o el conjunto de palabras, para no
 * pisar una ronda que el usuario dejó a medias en el widget cada vez que abre la app.
 */
export function syncWidgets(input: WidgetSyncInput): boolean {
  const widgets = loadWidgets();
  if (!widgets) return false;
  const now = input.now ?? new Date();

  const ranked = rankWidgetWords(
    input.myWords,
    input.pool,
    input.wordOfDay,
    now.getTime(),
    input.content,
  );
  let timeline;
  if (input.cadence === 'hourly') {
    // Plus: si lo elegido no alcanza para el día, se completa con el resto (Variado = todas sus
    // palabras y las del curso), sin repetir ninguna en el mismo día.
    const fallback = rankWidgetWords(
      input.myWords,
      input.pool,
      input.wordOfDay,
      now.getTime(),
      'mixed',
    );
    const planned = planHourlyTimeline(ranked, fallback, now, input.hourlyPlan ?? null);
    timeline = planned.timeline;
    input.onHourlyPlan?.(planned.plan);
  } else {
    const week = input.week && input.week.length > 1 ? buildWeekTimeline(input.week, now) : null;
    timeline = week ?? buildWordTimeline(ranked, now, input.cadence ?? 'daily');
  }
  timeline = withExamplePinyin(timeline, input.pool);
  if (Platform.OS === 'ios') {
    widgets.word.updateTimeline(timeline);
  } else {
    // Android no tiene timeline: la agenda viaja en las props y el layout elige con la hora del
    // teléfono cada vez que Android lo redibuja (~30 min, plugins/withWidgetUpdatePeriod.js).
    widgets.word.updateSnapshot(withSchedule(timeline));
  }

  const studiedIds = input.myWords
    .filter((e) => e.seenCount > 0)
    .map((e) => e.word.id)
    .sort()
    .join(',');
  // El idioma entra en la clave: al cambiarlo, la ronda se vuelve a armar con sus textos.
  const quizKey = `${input.localDate}|${studiedIds}|${input.pool.length}|${getInterfaceLanguage()}`;
  if (quizKey !== lastQuizKey) {
    widgets.quiz.updateSnapshot(
      buildQuiz(input.myWords, input.pool, `quiz:${input.localDate}`) ?? emptyQuiz(),
    );
    lastQuizKey = quizKey;
  }
  return true;
}

// ---------- Widget «Racha» ----------

let loadedStreak: Widget<StreakWidgetProps> | null | undefined;

/** El widget «Racha» se carga aparte: si faltara (build vieja), los otros dos siguen funcionando. */
function loadStreakWidget(): Widget<StreakWidgetProps> | null {
  if (loadedStreak !== undefined) return loadedStreak;
  if (!widgetsSupported) return (loadedStreak = null);
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    loadedStreak = (require('@/widgets/PolygoStreak') as { default: Widget<StreakWidgetProps> })
      .default;
  } catch {
    loadedStreak = null;
  }
  return loadedStreak;
}

/** Carpeta compartida app ↔ widget ('' si no hay módulo nativo). */
export function widgetsDirectory(): string {
  if (!widgetsSupported) return '';
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return (require('expo-widgets') as { widgetsDirectory?: string }).widgetsDirectory ?? '';
  } catch {
    return '';
  }
}

let lastStreakKey: string | null = null;

/**
 * Publica la racha. Sólo si cambió algo que se ve (ver streakSyncKey): refrescar la app, volver a
 * primer plano o recibir el mismo resumen no recarga el widget. iOS recibe además las medianoches
 * siguientes (pasa solo a «pendiente» al empezar el día); Android, la misma agenda en las props.
 */
export function syncStreakWidget(input: StreakWidgetInput, language: string): boolean {
  const widget = loadStreakWidget();
  if (!widget) return false;
  const key = streakSyncKey(input, language);
  if (key === lastStreakKey) return true;
  const timeline = buildStreakTimeline(input);
  if (Platform.OS === 'ios') widget.updateTimeline(timeline);
  // Android: la agenda (ahora + medianoches) viaja en las props; el layout elige con la hora.
  else widget.updateSnapshot(withSchedule(timeline));
  lastStreakKey = key;
  return true;
}

/** Al cerrar sesión: los widgets no deben seguir mostrando las palabras de la cuenta anterior. */
export function clearWidgets(): void {
  const widgets = loadWidgets();
  if (widgets) {
    widgets.word.updateSnapshot(emptyWordCard());
    widgets.quiz.updateSnapshot(emptyQuiz());
    lastQuizKey = null;
  }
  // La racha tampoco: 0 días, sin fondo (los archivos de imagen son de la app, no de la cuenta).
  const streak = loadStreakWidget();
  if (streak) {
    streak.updateSnapshot({ ...EMPTY_STREAK, label: getStrings(widgetStrings).emptyText });
    lastStreakKey = null;
  }
}

/** Sólo para tests. */
export function resetWidgetSyncForTests(): void {
  loaded = undefined;
  loadedStreak = undefined;
  lastQuizKey = null;
  lastStreakKey = null;
}
