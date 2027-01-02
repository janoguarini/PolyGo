import type PostHog from 'posthog-react-native';

/**
 * Analítica de producto (PostHog, región US). Un solo punto de entrada para toda la app:
 *
 * - Sin EXPO_PUBLIC_POSTHOG_KEY, en desarrollo (salvo EXPO_PUBLIC_POSTHOG_DEV=1) y en los tests no se
 *   crea el cliente y todo esto no hace nada.
 * - Se identifica sólo con el id interno de la cuenta (nunca email ni nombre) y propiedades del
 *   producto (idioma, nivel, Plus).
 * - El usuario puede apagarla en Ajustes (optOut): PostHog guarda esa elección en el teléfono.
 * - Sin grabación de sesiones. Los eventos viajan en tandas y, sin red, esperan en el teléfono.
 *
 * Los nombres de eventos van en snake_case y en inglés (como los de PostHog): ver AnalyticsEvent.
 */

const KEY = process.env.EXPO_PUBLIC_POSTHOG_KEY?.trim() || undefined;
const HOST = process.env.EXPO_PUBLIC_POSTHOG_HOST?.trim() || 'https://us.i.posthog.com';
const DEV_ENABLED = process.env.EXPO_PUBLIC_POSTHOG_DEV === '1';

/** Eventos del producto (el embudo de registro, el aprendizaje, Ranked y Plus). */
export type AnalyticsEvent =
  | 'onboarding_step_viewed'
  | 'onboarding_completed'
  | 'username_suggestion_used'
  | 'username_rolled'
  | 'tutorial_completed'
  | 'tutorial_skipped'
  // Partida de prueba del tutorial (src/features/onboarding/trial) y qué eligió después.
  | 'trial_match_started'
  | 'trial_match_finished'
  | 'trial_match_skipped'
  | 'tutorial_next_chosen'
  // Avisos cuya hora ya pasó, contados al volver a abrir la app (no son entregas: ver docs/PUSH.md).
  | 'push_due_on_reopen'
  | 'push_opened'
  | 'push_practiced'
  | 'push_opt_in'
  | 'push_opt_out'
  | 'push_permission'
  | 'push_prompt_shown'
  | 'push_prompt_accepted'
  | 'push_prompt_dismissed'
  // Pantallas de las pruebas A/B (src/features/experiments): se mandan en los dos grupos.
  | 'streak_start_shown'
  | 'energy_empty_shown'
  | 'welcome_reward_viewed'
  | 'welcome_reward_claimed'
  | 'lesson_started'
  | 'lesson_completed'
  // La lección quedó lista para jugar: from = next (botón Siguiente) | path (Aprender) | other; si estaba
  // precargada y cuánto tardó (ms). Sin contenido.
  | 'lesson_opened'
  // El servidor no guardó una lección terminada: el código, y si era un reenvío.
  | 'lesson_save_rejected'
  | 'review_started'
  | 'review_completed'
  | 'battle_started'
  | 'battle_finished'
  | 'party_created'
  | 'party_joined'
  | 'party_finished'
  // Perfil: qué medalla abrió, en qué nivel la tiene y si es suya o de otro.
  | 'achievement_opened'
  // La tarjeta de estrellas del perfil, y cada cofre abierto: cuál, sus Polys y si fue en el perfil o al
  // terminar una lección (src/features/starChests).
  | 'star_card_opened'
  | 'star_chest_opened'
  // El cofre del repaso diario (curso terminado): de qué curso y cuántos Polys.
  | 'daily_loop_chest_opened'
  // Economía de Polys v2 (src/features/polys/analytics.ts).
  | 'polys_earned'
  | 'daily_cap_reached'
  // «Comprar Polys» (src/features/polys/store): origin = balance | item | streak, el artículo, el producto y
  // cuántos Polys faltan. Nunca montos de dinero.
  | 'polys_store_viewed'
  | 'polys_pack_selected'
  | 'polys_purchase_started'
  | 'polys_purchase_result'
  | 'polys_goal_used'
  // Invitar amigos (src/features/referrals): desde dónde se abrió, cuántos cuentan y cuántos faltan; si iOS
  // confirmó que se mandó; qué premio miró o abrió; qué le faltaba al que se le recordó; y la tira de después
  // de ganar (action = shown | tapped | closed). Sin nombres ni códigos.
  | 'invite_viewed'
  | 'invite_shared'
  | 'invite_prize_viewed'
  | 'invite_reward_opened'
  | 'invite_nudge'
  | 'invite_after_win'
  // Actividad de amigos (src/features/friends/feed): si llegó a verse (filas y cuántas con botón), qué tipo de
  // logro tocó o felicitó, y de cuántas personas recibió o agradeció felicitaciones. Sin nombres.
  | 'friend_feed_viewed'
  | 'friend_feed_opened'
  | 'friend_cheer_sent'
  | 'friend_cheers_received'
  | 'friend_cheers_thanked'
  // Ajustes → Ayuda: error o mejora, y si fue por la base o por correo. Nunca el texto.
  | 'feedback_sent'
  | 'plus_viewed'
  // Qué mostró, qué plan tocó y si cerró sin comprar (nunca con la prueba simulada).
  | 'plus_ready'
  | 'plus_plan_tapped'
  | 'plus_closed'
  // La prueba gratis no es una venta: nunca manda purchase_completed.
  | 'trial_started'
  | 'trial_reminder_shown'
  | 'plus_offer_shown'
  | 'plus_offer_tapped'
  | 'purchase_started'
  | 'purchase_completed'
  | 'purchase_failed'
  | 'store_purchase_error'
  // Diagnóstico de la tienda (src/features/plus/purchases.ts, App Store 2.1(b)).
  | 'store_sdk_error'
  | 'store_offer_loaded'
  | 'store_offer_error'
  | 'store_sync_failed'
  // Oferta de 50 % antes de darse de baja (src/features/plus/components/RetentionOfferSheet.tsx).
  | 'retention_offer_shown'
  | 'retention_offer_accepted'
  | 'retention_offer_declined'
  // Reseñas (src/features/storeReview). «requested» es que se le pidió a la tienda, no que se vio: no avisa.
  // moment, times (1, 2 o 3 en el año); «returned», ms y sólo Android; «store_opened», from: card | settings.
  | 'store_review_requested'
  | 'store_review_returned'
  | 'store_review_card_shown'
  | 'store_review_card_dismissed'
  | 'store_review_store_opened'
  | 'widget_prompt_shown'
  | 'widget_prompt_add'
  | 'widget_prompt_dismissed'
  // Anuncios (src/features/ads): por qué Google no dio un video y qué pasó al tocar «Ver video».
  | 'ad_load_failed'
  | 'ad_show_result'
  | 'ad_energy_claim'
  // Sin video dos veces seguidas: qué respondió la base (+1 de energía o por qué no) y el código de Google.
  | 'ad_gift'
  // Ingreso de cada impresión (PAID de AdMob), testigo aparte de RevenueCat (googleAds.ts).
  | 'ad_paid'
  // Coach por patrones (src/app/coach-session.tsx): si se percibe el valor y si se termina.
  | 'coach_patterns_viewed'
  | 'coach_session_started'
  | 'coach_diagnostic_completed'
  | 'coach_session_completed'
  // El plan de la semana (src/features/coach/plan). Sin lo que escribió la persona ni nombres de rivales.
  | 'plan_viewed'
  | 'plan_day_started'
  | 'plan_day_completed'
  | 'plan_week_completed'
  | 'extra_session_started'
  | 'extra_session_completed'
  | 'item_mastered'
  | 'topic_history_viewed'
  | 'ranked_fix_shown'
  | 'ranked_fix_started'
  | 'ranked_fix_completed'
  // Por qué falló: qué tipo de explicación hubo («lesson», «topic», «vocab» o «mark») y de qué tema.
  | 'coach_why_shown'
  // La ronda de 30 segundos y el final del día: sólo números.
  | 'coach_round_played'
  | 'coach_round_skipped'
  | 'coach_final_seen'
  // Lo que más se le escapa: qué presentación («first», «quiz» o «news»), cuántos errores y cuántas gratis quedan.
  | 'coach_intro_shown'
  | 'coach_day_shared'
  // El cofre de la semana (qué semana, si trajo un marco, el número de cofre y el exclusivo) y el informe.
  | 'coach_chest_opened'
  // «Usarlo ahora»: qué exclusivo se pone al abrir el cofre.
  | 'coach_prize_equipped'
  | 'coach_report_seen'
  | 'coach_card_shown'
  | 'coach_card_tapped'
  | 'coach_card_closed'
  | 'word_card_played'
  | 'widget_guide_opened'
  | 'widget_link_opened'
  | 'ranked_training_started'
  | 'ranked_training_completed'
  // Prueba para saltar al nivel siguiente (src/app/skip-level/[level].tsx).
  | 'skip_level_started'
  | 'skip_level_finished'
  | 'skip_level_accepted'
  // Enlaces inteligentes y referidos (shared/smartLinks.ts, src/features/referrals/smartLinks.ts).
  // `kind` = invite | achievement | victory | challenge | party: qué contenido trae más invitados.
  // kind = achievement sale sólo cuando alguien copia el link de un logro.
  | 'smart_link_created'
  | 'smart_link_app_opened'
  | 'referral_code_captured'
  | 'referral_validated'
  | 'referral_rejected'
  | 'referral_reward_credited'

  // Compartir un logro (src/features/share/events.ts). Todos llevan kind = streak | rank | win | level,
  // value (días o rango), language y system; los que tocan un canal, channel = instagram | system | link.
  // Se mostró el botón de compartir.
  | 'share_offered'
  // Se abrió la pantalla con la imagen.
  | 'share_opened'
  | 'share_tapped'
  // Instagram o el menú se abrió bien; confirmed = true sólo si el sistema confirma que se compartió.
  | 'share_completed'
  // reason: por qué falló.
  | 'share_failed'
  // La base pagó los Polys del logro.
  | 'share_reward_paid';

type Props = Record<string, string | number | boolean | null | undefined>;

let client: PostHog | null | undefined;

function enabledHere(): boolean {
  if (!KEY) return false;
  if (process.env.NODE_ENV === 'test') return false;
  return !__DEV__ || DEV_ENABLED;
}

/** El cliente (se crea la primera vez); null si la analítica está apagada en esta build. */
function ph(): PostHog | null {
  if (client !== undefined) return client;
  if (!enabledHere()) {
    client = null;
    return client;
  }
  try {
    // require diferido: sin key (tests, desarrollo) ni se carga el SDK.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { default: PostHogClient } = require('posthog-react-native') as {
      default: typeof PostHog;
    };
    client = new PostHogClient(KEY!, {
      host: HOST,
      captureAppLifecycleEvents: true,
      enableSessionReplay: false,
    });
  } catch {
    client = null;
  }
  return client;
}

const clean = (props?: Props) =>
  props
    ? (Object.fromEntries(Object.entries(props).filter(([, v]) => v !== undefined)) as Record<
        string,
        string | number | boolean | null
      >)
    : undefined;

/** ¿Hay analítica en esta build? (para mostrar el interruptor de Ajustes). */
export function analyticsAvailable(): boolean {
  return enabledHere();
}

/** Arranca el cliente al abrir la app (registra «Application Opened» cuanto antes). */
export function initAnalytics(): void {
  ph();
}

export function track(event: AnalyticsEvent, props?: Props): void {
  try {
    ph()?.capture(event, clean(props));
  } catch {
    // La analítica nunca rompe la app.
  }
}

/** Pantalla vista; `name` es la ruta con sus parámetros como plantilla (/lesson/[id]). */
export function trackScreen(name: string): void {
  try {
    ph()?.screen(name);
  } catch {
    // Ídem.
  }
}

/** Asocia los eventos a la cuenta (sólo el id interno) y guarda propiedades del producto. */
export function identifyUser(userId: string, props?: Props): void {
  try {
    const p = ph();
    if (!p) return;
    p.identify(userId, { $set: clean(props) ?? {} });
    loadAccountFlags(userId);
  } catch {
    // Ídem.
  }
}

/** Al cerrar sesión: lo que pase después ya no se asocia a esa cuenta. */
export function resetAnalytics(): void {
  flagsOwner = null;
  flagsLoading = null;
  try {
    ph()?.reset();
  } catch {
    // Ídem.
  }
}

/** Interruptor de Ajustes. */
export function setAnalyticsEnabled(enabled: boolean): void {
  try {
    const p = ph();
    if (!p) return;
    if (enabled) void p.optIn();
    else void p.optOut();
  } catch {
    // Ídem.
  }
}

export function analyticsEnabled(): boolean {
  const p = ph();
  return p ? !p.optedOut : false;
}

/** Sólo para tests. */
export function __resetAnalyticsClient(next?: PostHog | null): void {
  client = next;
  flagsOwner = null;
  flagsLoading = null;
}

/**
 * Payload de un feature flag de PostHog (configuración remota: p. ej. la prioridad del push
 * inteligente, «smart-push-priority»). undefined sin analítica, sin el flag o si todavía no cargó.
 */
export function flagPayload(key: string): unknown {
  try {
    return ph()?.getFeatureFlagResult(key)?.payload;
  } catch {
    return undefined;
  }
}

// ---------- pruebas A/B (src/features/experiments) ----------

export type ExperimentVariant = 'control' | 'test';

/** Cuenta para la que se cargaron los flags en esta sesión, y la que se está cargando. */
let flagsOwner: string | null = null;
let flagsLoading: string | null = null;

/**
 * Pide los flags ya con la cuenta identificada. Hasta que llegan, el SDK sigue mostrando los de antes
 * de registrarse (otro id = otro sorteo): por eso sólo valen cuando accountFlagsReady lo dice.
 */
export function loadAccountFlags(userId: string): void {
  try {
    const p = ph();
    if (!p?.reloadFeatureFlagsAsync || flagsOwner === userId || flagsLoading === userId) return;
    flagsLoading = userId;
    p.reloadFeatureFlagsAsync()
      .then((flags) => {
        if (flagsLoading !== userId) return;
        flagsLoading = null;
        if (!flags || p.getDistinctId() !== userId) return;
        flagsOwner = userId;
        flagsReadyListeners.forEach((listener) => listener());
      })
      .catch(() => {
        if (flagsLoading === userId) flagsLoading = null;
      });
  } catch {
    flagsLoading = null;
  }
}

const flagsReadyListeners = new Set<() => void>();
/** Avisa cuando llegan los flags de la cuenta (accountFlagsReady pasa a true). */
export function onAccountFlagsReady(listener: () => void): () => void {
  flagsReadyListeners.add(listener);
  return () => void flagsReadyListeners.delete(listener);
}

/** ¿Los flags cargados son de esta cuenta? */
export function accountFlagsReady(userId: string): boolean {
  return flagsOwner === userId;
}

function readExperiment(key: string, sendEvent: boolean): ExperimentVariant | null {
  try {
    const p = ph();
    if (!p || p.optedOut) return null;
    const flag = p.getFeatureFlagResult(key, { sendEvent });
    if (!flag?.enabled) return null;
    return flag.variant === 'control' || flag.variant === 'test' ? flag.variant : null;
  } catch {
    return null;
  }
}

/** Grupo según PostHog, sin contar a la persona. null = prueba apagada, sin cargar o sin analítica. */
export function peekExperiment(key: string): ExperimentVariant | null {
  return readExperiment(key, false);
}

/** Lee el grupo Y avisa a PostHog ($feature_flag_called): desde acá la persona cuenta en la prueba. */
export function exposeExperiment(key: string): ExperimentVariant | null {
  return peekExperiment(key) ? readExperiment(key, true) : null;
}
