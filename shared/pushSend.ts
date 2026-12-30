/**
 * Envío de avisos por Expo: el único lugar que habla con su servicio. Lo usan notify-battle-invite,
 * notify-party-invite, plus-store y push-worker (empaquetado en cada una por scripts/build-functions.ts).
 *
 * Un 200 de Expo no prueba que el aviso llegó. Cada teléfono trae su propia respuesta («ticket») y, unos
 * 15 minutos después, su recibo con lo que dijeron Apple o Google. Todo queda en push_sends; los teléfonos
 * muertos se dan de baja y los errores de configuración (una credencial que falta) quedan en push_problems.
 */
const SEND_URL = 'https://exp.host/--/api/v2/push/send';
const RECEIPTS_URL = 'https://exp.host/--/api/v2/push/getReceipts';
/** Tope de Expo por pedido. */
const SEND_BATCH = 100;
const RECEIPT_BATCH = 300;
const TIMEOUT_MS = 10_000;
const RETRY_MS = 1_000;

export interface PushMessage {
  to: string;
  title: string;
  body: string;
  data: Record<string, unknown>;
  sound: string;
  priority: 'high';
  channelId?: string;
  ttl?: number;
}

export interface PushDeps {
  /** El cliente de Supabase con la clave del servidor. */
  admin: {
    rpc: (
      name: string,
      args?: Record<string, unknown>,
    ) => PromiseLike<{ data: unknown; error: { message: string } | null }>;
  };
  /** EXPO_ACCESS_TOKEN: sólo hace falta con "enhanced push security" en EAS. */
  accessToken?: string;
  fetch?: typeof fetch;
  wait?: (ms: number) => Promise<void>;
}

export interface SendResult {
  sent: number;
  failed: number;
  /** false: Expo no respondió a nada; se puede volver a intentar más tarde. */
  reached: boolean;
}

interface ExpoStatus {
  status?: string;
  id?: string;
  message?: string;
  details?: { error?: string };
}

/** El texto de Expo sin el identificador del teléfono. */
const clean = (text: unknown): string | undefined =>
  typeof text === 'string'
    ? text.replace(/Expo(nent)?PushToken\[[^\]]*\]/g, '[teléfono]').slice(0, 300)
    : undefined;

const errorOf = (s: ExpoStatus | undefined): string => s?.details?.error ?? 'Unknown';

type Reply = { ok: true; data: unknown } | { ok: false; error: string; message?: string };

/** Un pedido a Expo. Con la red caída, un 429 o un 5xx prueba una vez más. */
async function post(deps: PushDeps, url: string, body: unknown): Promise<Reply> {
  const doFetch = deps.fetch ?? fetch;
  const wait = deps.wait ?? ((ms: number) => new Promise<void>((r) => setTimeout(r, ms)));
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };
  if (deps.accessToken) headers.Authorization = `Bearer ${deps.accessToken}`;
  for (let attempt = 1; ; attempt++) {
    let failure: Reply;
    try {
      const res = await doFetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      const reply = (await res.json().catch(() => null)) as {
        data?: unknown;
        errors?: { code?: string; message?: string }[];
      } | null;
      if (res.ok && reply?.data) return { ok: true, data: reply.data };
      const first = reply?.errors?.[0];
      failure = {
        ok: false,
        error: first?.code ?? `expo_http_${res.status}`,
        message: clean(first?.message),
      };
      if (res.status !== 429 && res.status < 500) return failure;
    } catch (e) {
      failure = { ok: false, error: 'expo_unreachable', message: e instanceof Error ? e.name : '' };
    }
    if (attempt === 2) return failure;
    await wait(RETRY_MS);
  }
}

const log = (entry: Record<string, unknown>) => console.log(JSON.stringify(entry));

/** Manda los avisos y guarda qué dijo Expo de cada teléfono. No lanza. */
export async function sendPushes(
  deps: PushDeps,
  kind: string,
  messages: readonly PushMessage[],
): Promise<SendResult> {
  const result: SendResult = { sent: 0, failed: 0, reached: false };
  const rows: Record<string, unknown>[] = [];
  for (let i = 0; i < messages.length; i += SEND_BATCH) {
    const batch = messages.slice(i, i + SEND_BATCH);
    const reply = await post(deps, SEND_URL, batch);
    const tickets = reply.ok && Array.isArray(reply.data) ? (reply.data as ExpoStatus[]) : null;
    if (tickets) result.reached = true;
    batch.forEach((m, k) => {
      const ticket = tickets?.[k];
      if (ticket?.status === 'ok' && ticket.id) {
        result.sent++;
        rows.push({ kind, token: m.to, ticket: ticket.id });
        return;
      }
      result.failed++;
      rows.push({
        kind,
        token: m.to,
        error: reply.ok ? errorOf(ticket) : reply.error,
        message: reply.ok ? clean(ticket?.message) : reply.message,
      });
    });
  }
  if (rows.length > 0) await record(deps, rows);
  // Sin teléfonos en los registros: sólo cantidades y códigos.
  log({
    message: 'push_sent',
    kind,
    sent: result.sent,
    failed: result.failed,
    errors: [...new Set(rows.flatMap((r) => (r.error ? [r.error] : [])))],
  });
  return result;
}

async function record(deps: PushDeps, rows: Record<string, unknown>[]): Promise<void> {
  try {
    const { error } = await deps.admin.rpc('push_record_sends', { p_rows: rows });
    if (!error) return;
    // Base sin esa migración: al menos se da de baja el teléfono muerto, como siempre.
    const dead = rows.filter((r) => r.error === 'DeviceNotRegistered').map((r) => r.token);
    if (dead.length > 0) await deps.admin.rpc('deactivate_push_tokens', { p_tokens: dead });
    console.error(JSON.stringify({ message: 'push_not_recorded', error: error.message }));
  } catch (e) {
    console.error(
      JSON.stringify({ message: 'push_not_recorded', error: e instanceof Error ? e.message : '' }),
    );
  }
}

/** Lee los recibos de los envíos de hace 15 minutos o más. Los que Expo todavía no tiene, quedan. */
export async function readReceipts(deps: PushDeps): Promise<{ read: number; failed: number }> {
  const { data, error } = await deps.admin.rpc('push_claim_receipts', { p_limit: RECEIPT_BATCH });
  if (error) throw new Error(error.message);
  const waiting = (data ?? []) as { id: number; ticket: string }[];
  if (waiting.length === 0) return { read: 0, failed: 0 };
  const reply = await post(deps, RECEIPTS_URL, { ids: waiting.map((w) => w.ticket) });
  if (!reply.ok) {
    log({ message: 'push_receipts', error: reply.error });
    return { read: 0, failed: 0 };
  }
  const receipts = reply.data as Record<string, ExpoStatus | undefined>;
  const rows = waiting.flatMap(({ id, ticket }) => {
    const r = receipts[ticket];
    if (!r) return [];
    return r.status === 'ok' ? [{ id }] : [{ id, error: errorOf(r), message: clean(r.message) }];
  });
  if (rows.length > 0) {
    const saved = await deps.admin.rpc('push_record_receipts', { p_rows: rows });
    if (saved.error) throw new Error(saved.error.message);
  }
  const failed = rows.filter((r) => 'error' in r);
  log({
    message: 'push_receipts',
    read: rows.length,
    errors: [...new Set(failed.map((r) => ('error' in r ? r.error : '')))],
  });
  return { read: rows.length, failed: failed.length };
}
