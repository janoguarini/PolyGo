/** «Salva tu racha» con la app cerrada: arranca y cierra la Live Activity desde el servidor (push-worker). */
import { pushLanguage } from '../supabase/functions/notify-battle-invite/message';

import {
  createApnsSender,
  type ApnsEnvironment,
  type ApnsKeys,
  type ApnsRequest,
  type ApnsResult,
} from './apns';
import type { PushDeps } from './pushSend';
import {
  STREAK_ALERT_ACTIVITY,
  STREAK_ALERT_LINK,
  STREAK_ALERT_TEXTS,
  activityProps,
} from './streakAlert';

/** Lo que devuelven push_claim_streak_alerts y push_claim_streak_alert_ends. */
export interface StreakAlertClaim {
  device: string;
  /** Día local YYYY-MM-DD. */
  night: string;
  token: string;
  environment: ApnsEnvironment;
  images: Record<string, string>;
  days: number;
  /** Las 22 y la medianoche de ese teléfono, en milisegundos. */
  from: number;
  deadline: number;
  interface_language?: string | null;
  language_code?: string | null;
}

/** Cuántos se toman por vuelta y cuántos se mandan a la vez. */
const BATCH = 100;
const PARALLEL = 20;
const MAX_ROUNDS = 10;
/** Con el teléfono apagado, el cierre espera hasta cuatro horas. */
const END_WAIT_S = 4 * 3600;

const textsFor = (claim: StreakAlertClaim) =>
  STREAK_ALERT_TEXTS[
    pushLanguage({ interfaceLanguage: claim.interface_language, languageCode: claim.language_code })
  ];

/** El formato de expo-widgets: su única actividad se llama LiveActivityAttributes y las props van en texto. */
const contentState = (claim: StreakAlertClaim) => ({
  name: STREAK_ALERT_ACTIVITY,
  props: JSON.stringify(
    activityProps({ ...claim, localDate: claim.night, texts: textsFor(claim) }),
  ),
});

export function startRequest(claim: StreakAlertClaim, now: number): ApnsRequest {
  const texts = textsFor(claim);
  const state = contentState(claim);
  const deadline = Math.floor(claim.deadline / 1000);
  return {
    token: claim.token,
    environment: claim.environment,
    // Un minuto antes de la medianoche: nunca llega con el día ya terminado.
    expiration: deadline - 60,
    payload: {
      aps: {
        timestamp: Math.floor(now / 1000),
        event: 'start',
        'content-state': state,
        'attributes-type': 'LiveActivityAttributes',
        attributes: { url: STREAK_ALERT_LINK },
        // iOS 18: que entregue el token para poder cerrarla.
        'input-push-token': 1,
        'stale-date': deadline,
        // Sin «sound»: no suena. Apple exige el texto para arrancarla.
        alert: {
          title: (JSON.parse(state.props) as { message: string }).message,
          body: texts.days(claim.days),
        },
      },
    },
  };
}

export function endRequest(claim: StreakAlertClaim, now: number): ApnsRequest {
  const seconds = Math.floor(now / 1000);
  return {
    token: claim.token,
    environment: claim.environment,
    expiration: seconds + END_WAIT_S,
    payload: {
      aps: {
        timestamp: seconds,
        event: 'end',
        'content-state': contentState(claim),
        // En el pasado: se saca de la pantalla al instante.
        'dismissal-date': seconds - 1,
      },
    },
  };
}

type Event = 'start' | 'end';
const STEPS = {
  start: { claim: 'push_claim_streak_alerts', build: startRequest },
  end: { claim: 'push_claim_streak_alert_ends', build: endRequest },
} as const;

/** Qué se guarda de cada respuesta. Sin saber si llegó, el aviso no se repite; el cierre sí, no molesta. */
const resultOf = (event: Event, { outcome }: ApnsResult) =>
  outcome === 'unknown' ? (event === 'end' ? 'retry' : 'failed') : outcome;

export interface StreakAlertDeps extends PushDeps {
  /** Los tres secretos de Apple. Si falta alguno no se manda nada y queda anotado. */
  apns?: Partial<ApnsKeys>;
  now?: () => number;
}

export async function sendStreakAlerts(
  deps: StreakAlertDeps,
): Promise<{ started: number; ended: number }> {
  const call = async (name: string, args: Record<string, unknown>) => {
    const { data, error } = await deps.admin.rpc(name, args);
    // Base sin 20270510120000_streak_lock_alert: no hay nada que hacer.
    if ((error as { code?: string } | null)?.code === 'PGRST202') return null;
    if (error) throw new Error(error.message);
    return data;
  };
  const done = { start: 0, end: 0 };
  const { key, keyId, teamId } = deps.apns ?? {};
  if (!key || !keyId || !teamId) {
    // Antes de tomar nada: así, si se cargan esa misma noche, todavía salen.
    if (await call('push_note_missing_apns', {})) {
      console.error(JSON.stringify({ message: 'streak_alert', error: 'ApnsNotConfigured' }));
    }
    return { started: 0, ended: 0 };
  }
  const now = deps.now ?? Date.now;
  const send = createApnsSender({
    keys: { key, keyId, teamId },
    fetch: deps.fetch,
    now,
    store: {
      load: async (signer) =>
        (await call('push_apns_token', { p_signer: signer })) as {
          token: string;
          issued_at: number;
        } | null,
      save: async (signer, token, issuedAt) => {
        await call('push_save_apns_token', {
          p_signer: signer,
          p_token: token,
          p_issued_at: issuedAt,
        });
      },
    },
  });

  const run = async (event: Event) => {
    for (let round = 0; round < MAX_ROUNDS; round++) {
      const claims = ((await call(STEPS[event].claim, { p_limit: BATCH })) ??
        []) as StreakAlertClaim[];
      const errors = new Set<string>();
      let sent = 0;
      // El primero va solo: si la clave está mal, Apple recibe un pedido y no cien.
      for (let i = 0; i < claims.length; i += i === 0 ? 1 : PARALLEL) {
        const chunk = claims.slice(i, i === 0 ? 1 : i + PARALLEL);
        const rows = await Promise.all(
          chunk.map(async (claim) => {
            const answer = await send(STEPS[event].build(claim, now()));
            if (answer.outcome === 'sent') sent++;
            if (answer.error) errors.add(answer.error);
            return {
              device: claim.device,
              night: claim.night,
              event,
              result: resultOf(event, answer),
              error: answer.error,
              message: answer.message,
            };
          }),
        );
        await call('push_record_streak_alerts', { p_rows: rows });
      }
      done[event] += sent;
      if (claims.length > 0) {
        console.log(
          JSON.stringify({
            message: 'streak_alert',
            event,
            sent,
            failed: claims.length - sent,
            errors: [...errors],
          }),
        );
      }
      if (claims.length < BATCH) return;
    }
  };
  // Que falle un lado no frena el otro.
  const failures: unknown[] = [];
  for (const event of ['start', 'end'] as const) await run(event).catch((e) => failures.push(e));
  if (failures.length > 0) throw failures[0];
  return { started: done.start, ended: done.end };
}
