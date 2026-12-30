// GENERADO por scripts/build-functions.ts desde shared/ (npm run functions:build). No editar.
// supabase/functions/notify-battle-invite/message.ts
function pushLanguage(ctx) {
  const ui = ctx.interfaceLanguage;
  if (ui === "es" || ui === "en" || ui === "pt-BR" || ui === "it" || ui === "fr") return ui;
  return ctx.languageCode === "es" ? "en" : "es";
}

// shared/friendRequestPush.ts
var TEXTS = {
  es: {
    a: { title: "👋 {nombre} te agregó en PolyGo", body: "Acepta y resuélvanlo en un duelo de 60 segundos." },
    b: { title: "🤝 Solicitud de {nombre}", body: "¿La aceptas o te da miedo perder?" }
  },
  en: {
    a: { title: "👋 {nombre} added you on PolyGo", body: "Accept and settle it in a 60-second duel." },
    b: { title: "🤝 Friend request from {nombre}", body: "Accepting, or scared of losing?" }
  },
  "pt-BR": {
    a: { title: "👋 {nombre} te adicionou no PolyGo", body: "Aceite e resolvam em um duelo de 60 segundos." },
    b: { title: "🤝 Pedido de amizade de {nombre}", body: "Vai aceitar ou está com medo de perder?" }
  },
  it: {
    a: { title: "👋 {nombre} ti ha aggiunto su PolyGo", body: "Accetta e risolvetela in un duello da 60 secondi." },
    b: { title: "🤝 Richiesta di {nombre}", body: "Accetti o hai paura di perdere?" }
  },
  fr: {
    a: { title: "👋 {nombre} t’a ajouté sur PolyGo", body: "Accepte et réglez ça en un duel de 60 secondes." },
    b: { title: "🤝 Demande de {nombre}", body: "Tu acceptes ou tu as peur de perdre ?" }
  }
};
function friendRequestPushes(claim, variant) {
  const text = TEXTS[pushLanguage({
    interfaceLanguage: claim.interface_language,
    languageCode: claim.language_code
  })][variant];
  return claim.tokens.map((to) => ({
    to,
    title: text.title.replace("{nombre}", () => claim.name),
    body: text.body,
    // kind 'smart' y route: así las apps 1.0.x, que no conocen este tipo, también abren Amigos.
    data: {
      type: "friend_request",
      kind: "smart",
      route: "/friends",
      variant: `friend_request_${variant}`
    },
    sound: "default",
    priority: "high",
    channelId: "friend-challenges",
    ttl: claim.ttl
  }));
}

// shared/pushSend.ts
var SEND_URL = "https://exp.host/--/api/v2/push/send";
var RECEIPTS_URL = "https://exp.host/--/api/v2/push/getReceipts";
var SEND_BATCH = 100;
var RECEIPT_BATCH = 300;
var TIMEOUT_MS = 1e4;
var RETRY_MS = 1e3;
var clean = (text) => typeof text === "string" ? text.replace(/Expo(nent)?PushToken\[[^\]]*\]/g, "[teléfono]").slice(0, 300) : void 0;
var errorOf = (s) => s?.details?.error ?? "Unknown";
async function post(deps, url, body) {
  const doFetch = deps.fetch ?? fetch;
  const wait = deps.wait ?? ((ms) => new Promise((r) => setTimeout(r, ms)));
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json"
  };
  if (deps.accessToken) headers.Authorization = `Bearer ${deps.accessToken}`;
  for (let attempt = 1; ; attempt++) {
    let failure;
    try {
      const res = await doFetch(url, {
        method: "POST",
        headers,
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(TIMEOUT_MS)
      });
      const reply = await res.json().catch(() => null);
      if (res.ok && reply?.data) return { ok: true, data: reply.data };
      const first = reply?.errors?.[0];
      failure = {
        ok: false,
        error: first?.code ?? `expo_http_${res.status}`,
        message: clean(first?.message)
      };
      if (res.status !== 429 && res.status < 500) return failure;
    } catch (e) {
      failure = { ok: false, error: "expo_unreachable", message: e instanceof Error ? e.name : "" };
    }
    if (attempt === 2) return failure;
    await wait(RETRY_MS);
  }
}
var log = (entry) => console.log(JSON.stringify(entry));
async function sendPushes(deps, kind, messages) {
  const result = { sent: 0, failed: 0, reached: false };
  const rows = [];
  for (let i = 0; i < messages.length; i += SEND_BATCH) {
    const batch = messages.slice(i, i + SEND_BATCH);
    const reply = await post(deps, SEND_URL, batch);
    const tickets = reply.ok && Array.isArray(reply.data) ? reply.data : null;
    if (tickets) result.reached = true;
    batch.forEach((m, k) => {
      const ticket = tickets?.[k];
      if (ticket?.status === "ok" && ticket.id) {
        result.sent++;
        rows.push({ kind, token: m.to, ticket: ticket.id });
        return;
      }
      result.failed++;
      rows.push({
        kind,
        token: m.to,
        error: reply.ok ? errorOf(ticket) : reply.error,
        message: reply.ok ? clean(ticket?.message) : reply.message
      });
    });
  }
  if (rows.length > 0) await record(deps, rows);
  log({
    message: "push_sent",
    kind,
    sent: result.sent,
    failed: result.failed,
    errors: [...new Set(rows.flatMap((r) => r.error ? [r.error] : []))]
  });
  return result;
}
async function record(deps, rows) {
  try {
    const { error } = await deps.admin.rpc("push_record_sends", { p_rows: rows });
    if (!error) return;
    const dead = rows.filter((r) => r.error === "DeviceNotRegistered").map((r) => r.token);
    if (dead.length > 0) await deps.admin.rpc("deactivate_push_tokens", { p_tokens: dead });
    console.error(JSON.stringify({ message: "push_not_recorded", error: error.message }));
  } catch (e) {
    console.error(
      JSON.stringify({ message: "push_not_recorded", error: e instanceof Error ? e.message : "" })
    );
  }
}
async function readReceipts(deps) {
  const { data, error } = await deps.admin.rpc("push_claim_receipts", { p_limit: RECEIPT_BATCH });
  if (error) throw new Error(error.message);
  const waiting = data ?? [];
  if (waiting.length === 0) return { read: 0, failed: 0 };
  const reply = await post(deps, RECEIPTS_URL, { ids: waiting.map((w) => w.ticket) });
  if (!reply.ok) {
    log({ message: "push_receipts", error: reply.error });
    return { read: 0, failed: 0 };
  }
  const receipts = reply.data;
  const rows = waiting.flatMap(({ id, ticket }) => {
    const r = receipts[ticket];
    if (!r) return [];
    return r.status === "ok" ? [{ id }] : [{ id, error: errorOf(r), message: clean(r.message) }];
  });
  if (rows.length > 0) {
    const saved = await deps.admin.rpc("push_record_receipts", { p_rows: rows });
    if (saved.error) throw new Error(saved.error.message);
  }
  const failed = rows.filter((r) => "error" in r);
  log({
    message: "push_receipts",
    read: rows.length,
    errors: [...new Set(failed.map((r) => "error" in r ? r.error : ""))]
  });
  return { read: rows.length, failed: failed.length };
}

// shared/pushWorker.ts
async function runPushWorker(deps, random = Math.random) {
  const { data, error } = await deps.admin.rpc("push_claim_friend_requests", { p_limit: 100 });
  if (error) throw new Error(error.message);
  const claims = data ?? [];
  for (const claim of claims) {
    const result = await sendPushes(
      deps,
      "friend_request",
      friendRequestPushes(claim, random() < 0.5 ? "a" : "b")
    );
    if (!result.reached) {
      await deps.admin.rpc("push_retry_friend_request", {
        p_requester: claim.requester,
        p_addressee: claim.addressee
      });
    }
  }
  const { read } = await readReceipts(deps);
  return { requests: claims.length, receipts: read };
}
export {
  runPushWorker
};
