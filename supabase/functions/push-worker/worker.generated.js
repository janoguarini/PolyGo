// GENERADO por scripts/build-functions.ts desde shared/ (npm run functions:build). No editar.
// supabase/functions/notify-battle-invite/message.ts
function pushLanguage(ctx) {
  const ui = ctx.interfaceLanguage;
  if (ui === "es" || ui === "en" || ui === "pt-BR" || ui === "it" || ui === "fr") return ui;
  return ctx.languageCode === "es" ? "en" : "es";
}

// shared/ranking.ts
var RATING_CONFIG = {
  /**
   * Todos arrancan "sin posicionar" con este rating oculto. Mientras no ganen ninguna partida,
   * perder o empatar no lo mueve; la primera victoria los posiciona en Bronce III (~115).
   */
  initialRating: 100,
  ratingFloor: 100,
  /**
   * K base: una partida pareja mueve ~16 antes del multiplicador del rango del jugador
   * (TierDefinition.winMultiplier / lossMultiplier): abajo se gana más de lo que se pierde y arriba al
   * revés, como en los juegos competitivos. Ver docs/RANKING_SYSTEM.md.
   */
  kFactor: 32,
  /**
   * Anti-farming: multiplicador de K según cuántas partidas ranked se jugaron
   * contra el mismo rival en las últimas 24 h (contando la actual).
   */
  repeatOpponentWindowHours: 24,
  repeatOpponentMultipliers: [
    { fromMatch: 1, multiplier: 1 },
    { fromMatch: 3, multiplier: 0.5 },
    { fromMatch: 5, multiplier: 0 }
  ]
};
var TIERS = [
  tier("bronze", "Bronce", 0, true, 1.6, 0.5),
  tier("silver", "Plata", 400, true, 1.3, 0.75),
  tier("gold", "Oro", 750, true, 1.1, 0.95),
  tier("platinum", "Platino", 1150, true, 1, 1.05),
  tier("emerald", "Esmeralda", 1600, true, 0.9, 1.4),
  tier("diamond", "Diamante", 2100, true, 0.75, 1.9),
  tier("master", "Maestro", 2650, false, 0.55, 2.2),
  tier("grandmaster", "Gran Maestro", 3250, false, 0.45, 2.25)
];
function tier(id, name, minRating, hasDivisions, winMultiplier, lossMultiplier) {
  return { id, name, minRating, hasDivisions, winMultiplier, lossMultiplier };
}
var BRONZE_DIVISION_BASE = 100;
var DIVISIONS = ["III", "II", "I"];
function getRank(rawRating) {
  const rating = Math.max(0, Math.floor(rawRating));
  let index = 0;
  for (let i = 0; i < TIERS.length; i++) {
    if (rating >= TIERS[i].minRating) index = i;
  }
  const tier2 = TIERS[index];
  const nextTier = TIERS[index + 1] ?? null;
  if (!tier2.hasDivisions || !nextTier) {
    return buildRank(tier2, null, tier2.minRating, nextTier?.minRating ?? null, rating);
  }
  const base = tier2.id === "bronze" ? BRONZE_DIVISION_BASE : tier2.minRating;
  const span = (nextTier.minRating - base) / DIVISIONS.length;
  const bounds = DIVISIONS.map((_, i) => Math.round(base + span * i));
  let divIndex = 0;
  for (let i = 0; i < bounds.length; i++) {
    if (rating >= bounds[i]) divIndex = i;
  }
  const stepMin = divIndex === 0 ? tier2.minRating : bounds[divIndex];
  const nextStepMin = bounds[divIndex + 1] ?? nextTier.minRating;
  return buildRank(tier2, DIVISIONS[divIndex], stepMin, nextStepMin, rating);
}
function buildRank(tier2, division, stepMin, nextStepMin, rating) {
  const progressBase = tier2.id === "bronze" && division === "III" ? RATING_CONFIG.ratingFloor : stepMin;
  const progress = nextStepMin === null ? 1 : clamp01((rating - progressBase) / Math.max(1, nextStepMin - progressBase));
  return {
    tier: tier2,
    division,
    label: division ? `${tier2.name} ${division}` : tier2.name,
    stepMin,
    nextStepMin,
    progress
  };
}
function clamp01(n) {
  return Math.min(1, Math.max(0, n));
}

// shared/tierNames.ts
var TIER_NAMES = {
  es: {
    bronze: "Bronce",
    silver: "Plata",
    gold: "Oro",
    platinum: "Platino",
    emerald: "Esmeralda",
    diamond: "Diamante",
    master: "Maestro",
    grandmaster: "Gran Maestro"
  },
  en: {
    bronze: "Bronze",
    silver: "Silver",
    gold: "Gold",
    platinum: "Platinum",
    emerald: "Emerald",
    diamond: "Diamond",
    master: "Master",
    grandmaster: "Grandmaster"
  },
  "pt-BR": {
    bronze: "Bronze",
    silver: "Prata",
    gold: "Ouro",
    platinum: "Platina",
    emerald: "Esmeralda",
    diamond: "Diamante",
    master: "Mestre",
    grandmaster: "Grão-Mestre"
  },
  it: {
    bronze: "Bronzo",
    silver: "Argento",
    gold: "Oro",
    platinum: "Platino",
    emerald: "Smeraldo",
    diamond: "Diamante",
    master: "Maestro",
    grandmaster: "Gran Maestro"
  },
  fr: {
    bronze: "Bronze",
    silver: "Argent",
    gold: "Or",
    platinum: "Platine",
    emerald: "Émeraude",
    diamond: "Diamant",
    master: "Maître",
    grandmaster: "Grand Maître"
  }
};

// shared/friendCheerPush.ts
var TEXTS = {
  es: {
    one: (name) => `🎉 ${name} te felicitó`,
    more: (name, n) => `🎉 ${name} y ${n} más te felicitaron`,
    rank: (tier2) => `Por subir a ${tier2}.`,
    streak: (days) => `Por tus ${days} días de racha.`,
    several: "Por tus últimos logros."
  },
  en: {
    one: (name) => `🎉 ${name} congratulated you`,
    more: (name, n) => `🎉 ${name} and ${n} more congratulated you`,
    rank: (tier2) => `For reaching ${tier2}.`,
    streak: (days) => `For your ${days}-day streak.`,
    several: "For your latest achievements."
  },
  "pt-BR": {
    one: (name) => `🎉 ${name} te deu parabéns`,
    more: (name, n) => `🎉 ${name} e mais ${n} te deram parabéns`,
    rank: (tier2) => `Por subir para ${tier2}.`,
    streak: (days) => `Pelos seus ${days} dias de sequência.`,
    several: "Pelas suas últimas conquistas."
  },
  it: {
    one: (name) => `🎉 ${name} si congratula con te`,
    more: (name, n) => `🎉 ${name} e altri ${n} si congratulano con te`,
    rank: (tier2) => `Hai raggiunto ${tier2}.`,
    streak: (days) => `Per la tua serie di ${days} giorni.`,
    several: "Per i tuoi ultimi traguardi."
  },
  fr: {
    one: (name) => `🎉 ${name} te félicite`,
    more: (name, n) => `🎉 ${name} et ${n} de plus te félicitent`,
    rank: (tier2) => `Tu as atteint le rang ${tier2}.`,
    streak: (days) => `Pour ta série de ${days} jours.`,
    several: "Pour tes derniers exploits."
  }
};
function friendCheerPushes(claim) {
  const language = pushLanguage({
    interfaceLanguage: claim.interface_language,
    languageCode: claim.language_code
  });
  const t = TEXTS[language];
  const body = claim.kind === null || claim.value === null ? t.several : claim.kind === "streak" ? t.streak(claim.value) : t.rank(TIER_NAMES[language][getRank(claim.value).tier.id]);
  return claim.tokens.map((to) => ({
    to,
    title: claim.others > 0 ? t.more(claim.name, claim.others) : t.one(claim.name),
    body,
    data: { type: "friend_cheer", kind: "smart", route: "/friends", variant: "friend_cheer" },
    sound: "default",
    priority: "high",
    // En Android, el canal tranquilo de los avisos de práctica: no salta arriba de lo que esté haciendo.
    channelId: "smart-push",
    ttl: claim.ttl
  }));
}

// shared/friendRequestPush.ts
var TEXTS2 = {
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
  const text = TEXTS2[pushLanguage({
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

// shared/apns.ts
var HOSTS = {
  production: "https://api.push.apple.com",
  development: "https://api.sandbox.push.apple.com"
};
var APP_BUNDLE_ID = "com.polygoidiomas.app";
var TIMEOUT_MS2 = 1e4;
var TOKEN_LIFE_S = 50 * 60;
var encoder = new TextEncoder();
var base64url = (data) => {
  const bytes = typeof data === "string" ? encoder.encode(data) : data;
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};
async function signApnsToken(keys, issuedAt) {
  const der = keys.key.replace(/\\n/g, "").replace(/-----[^-]+-----/g, "").replace(/\s/g, "");
  const key = await crypto.subtle.importKey(
    "pkcs8",
    Uint8Array.from(atob(der), (c) => c.charCodeAt(0)),
    { name: "ECDSA", namedCurve: "P-256" },
    false,
    ["sign"]
  );
  const unsigned = `${base64url(JSON.stringify({ alg: "ES256", kid: keys.keyId }))}.${base64url(
    JSON.stringify({ iss: keys.teamId, iat: issuedAt })
  )}`;
  const signature = await crypto.subtle.sign(
    { name: "ECDSA", hash: "SHA-256" },
    key,
    encoder.encode(unsigned)
  );
  return `${unsigned}.${base64url(new Uint8Array(signature))}`;
}
function outcomeOf(status, reason) {
  if (status === 200) return "sent";
  if (status === 410 || reason === "BadDeviceToken") return "dead";
  if (status === 429 || status >= 500 || reason === "ExpiredProviderToken") return "retry";
  return "problem";
}
function createApnsSender(deps) {
  const doFetch = deps.fetch ?? fetch;
  const now = deps.now ?? Date.now;
  const signer = `${deps.keys.teamId}.${deps.keys.keyId}`;
  let permit = null;
  const refused = {};
  const authorize = async () => {
    const seconds = Math.floor(now() / 1e3);
    const saved = await deps.store.load(signer);
    if (saved && seconds - saved.issued_at < TOKEN_LIFE_S) return saved.token;
    const token = await signApnsToken(deps.keys, seconds);
    await deps.store.save(signer, token, seconds);
    return token;
  };
  return async ({ token, environment, expiration, payload }) => {
    const before = refused[environment];
    if (before) return before;
    let bearer;
    try {
      bearer = await (permit ??= authorize());
    } catch {
      return { outcome: "problem", error: "ApnsBadKey", message: "APNS_KEY no es una clave .p8" };
    }
    let status;
    let reason;
    try {
      const res = await doFetch(`${HOSTS[environment]}/3/device/${token}`, {
        method: "POST",
        headers: {
          authorization: `bearer ${bearer}`,
          "apns-topic": `${APP_BUNDLE_ID}.push-type.liveactivity`,
          "apns-push-type": "liveactivity",
          "apns-priority": "10",
          "apns-expiration": String(expiration),
          "content-type": "application/json"
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(TIMEOUT_MS2)
      });
      status = res.status;
      const body = await res.json().catch(() => null);
      reason = typeof body?.reason === "string" ? body.reason : `apns_http_${status}`;
    } catch (e) {
      const slow = e instanceof Error && (e.name === "TimeoutError" || e.name === "AbortError");
      return slow ? { outcome: "unknown", error: "ApnsTimeout" } : { outcome: "retry", error: "ApnsUnreachable" };
    }
    const outcome = outcomeOf(status, reason);
    if (outcome === "sent") return { outcome };
    const result = { outcome, error: reason, message: `Apple respondió ${status}` };
    if (status === 403) {
      refused[environment] = result;
      await deps.store.save(signer, null, 0).catch(() => {
      });
    }
    return result;
  };
}

// shared/streakAlert.ts
var STREAK_ALERT_ACTIVITY = "StreakAlert";
var STREAK_ALERT_LINK = "polygo://";
var STREAK_ALERT_FOXES = [
  "sad-hourglass",
  "sad-please",
  "sad-panic",
  "sad-raincloud"
];
var STREAK_ALERT_MESSAGES = 5;
var count = (n, one, many) => `${n} ${n === 1 ? one : many}`;
var STREAK_ALERT_TEXTS = {
  es: {
    messages: [
      "¡No pierdas tu racha!",
      "¡Todavía estás a tiempo!",
      "¡Salva tus días!",
      "¡Tu zorro te necesita!",
      "¡Haz tu lección!"
    ],
    calmDone: "Hoy ya sumaste ✓",
    calmPending: "Hoy te falta la lección",
    calmStart: "Empieza tu racha hoy",
    expired: "¡Mañana hay revancha!",
    days: (n) => count(n, "día", "días")
  },
  en: {
    messages: [
      "Don’t lose your streak!",
      "There’s still time!",
      "Save your streak!",
      "Your fox needs you!",
      "Do your lesson!"
    ],
    calmDone: "Done for today ✓",
    calmPending: "Today’s lesson is waiting",
    calmStart: "Start your streak today",
    expired: "Tomorrow is a new day!",
    days: (n) => count(n, "day", "days")
  },
  "pt-BR": {
    messages: [
      "Não perca sua sequência!",
      "Ainda dá tempo!",
      "Salve seus dias!",
      "Sua raposa precisa de você!",
      "Faça sua lição!"
    ],
    calmDone: "Hoje já está feito ✓",
    calmPending: "Falta a lição de hoje",
    calmStart: "Comece sua sequência hoje",
    expired: "Amanhã tem revanche!",
    days: (n) => count(n, "dia", "dias")
  },
  it: {
    messages: [
      "Non perdere la tua serie!",
      "Sei ancora in tempo!",
      "Salva i tuoi giorni!",
      "La tua volpe ha bisogno di te!",
      "Fai la tua lezione!"
    ],
    calmDone: "Oggi fatto ✓",
    calmPending: "Manca la lezione di oggi",
    calmStart: "Inizia la tua serie oggi",
    expired: "Domani si riparte!",
    days: (n) => count(n, "giorno", "giorni")
  },
  fr: {
    messages: [
      "Ne perds pas ta série !",
      "Il est encore temps !",
      "Sauve tes jours !",
      "Ton renard a besoin de toi !",
      "Fais ta leçon !"
    ],
    calmDone: "C’est fait pour aujourd’hui ✓",
    calmPending: "La leçon du jour t’attend",
    calmStart: "Commence ta série aujourd’hui",
    expired: "Demain, c’est la revanche !",
    days: (n) => count(n, "jour", "jours")
  }
};
var MS_PER_DAY = 864e5;
function dayIndex(localDate) {
  const [y, m, d] = localDate.split("-").map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / MS_PER_DAY);
}
function foxOfDay(localDate) {
  return STREAK_ALERT_FOXES[dayIndex(localDate) % STREAK_ALERT_FOXES.length];
}
function messageOfDay(localDate) {
  return (dayIndex(localDate) * 2 + 1) % STREAK_ALERT_MESSAGES;
}
var messageFor = (localDate, texts) => texts.messages[messageOfDay(localDate) % texts.messages.length] ?? "";
function activityProps(input) {
  return {
    days: Math.max(0, Math.floor(input.days)),
    from: input.from,
    deadline: input.deadline,
    message: messageFor(input.localDate, input.texts),
    image: input.images[foxOfDay(input.localDate)] ?? "",
    expired: input.texts.expired
  };
}

// shared/streakAlertPush.ts
var BATCH = 100;
var PARALLEL = 20;
var MAX_ROUNDS = 10;
var END_WAIT_S = 4 * 3600;
var textsFor = (claim) => STREAK_ALERT_TEXTS[pushLanguage({ interfaceLanguage: claim.interface_language, languageCode: claim.language_code })];
var contentState = (claim) => ({
  name: STREAK_ALERT_ACTIVITY,
  props: JSON.stringify(
    activityProps({ ...claim, localDate: claim.night, texts: textsFor(claim) })
  )
});
function startRequest(claim, now) {
  const texts = textsFor(claim);
  const state = contentState(claim);
  const deadline = Math.floor(claim.deadline / 1e3);
  return {
    token: claim.token,
    environment: claim.environment,
    // Un minuto antes de la medianoche: nunca llega con el día ya terminado.
    expiration: deadline - 60,
    payload: {
      aps: {
        timestamp: Math.floor(now / 1e3),
        event: "start",
        "content-state": state,
        "attributes-type": "LiveActivityAttributes",
        attributes: { url: STREAK_ALERT_LINK },
        // iOS 18: que entregue el token para poder cerrarla.
        "input-push-token": 1,
        "stale-date": deadline,
        // Sin «sound»: no suena. Apple exige el texto para arrancarla.
        alert: {
          title: JSON.parse(state.props).message,
          body: texts.days(claim.days)
        }
      }
    }
  };
}
function endRequest(claim, now) {
  const seconds = Math.floor(now / 1e3);
  return {
    token: claim.token,
    environment: claim.environment,
    expiration: seconds + END_WAIT_S,
    payload: {
      aps: {
        timestamp: seconds,
        event: "end",
        "content-state": contentState(claim),
        // En el pasado: se saca de la pantalla al instante.
        "dismissal-date": seconds - 1
      }
    }
  };
}
var STEPS = {
  start: { claim: "push_claim_streak_alerts", build: startRequest },
  end: { claim: "push_claim_streak_alert_ends", build: endRequest }
};
var resultOf = (event, { outcome }) => outcome === "unknown" ? event === "end" ? "retry" : "failed" : outcome;
async function sendStreakAlerts(deps) {
  const call = async (name, args) => {
    const { data, error } = await deps.admin.rpc(name, args);
    if (error?.code === "PGRST202") return null;
    if (error) throw new Error(error.message);
    return data;
  };
  const done = { start: 0, end: 0 };
  const { key, keyId, teamId } = deps.apns ?? {};
  if (!key || !keyId || !teamId) {
    if (await call("push_note_missing_apns", {})) {
      console.error(JSON.stringify({ message: "streak_alert", error: "ApnsNotConfigured" }));
    }
    return { started: 0, ended: 0 };
  }
  const now = deps.now ?? Date.now;
  const send = createApnsSender({
    keys: { key, keyId, teamId },
    fetch: deps.fetch,
    now,
    store: {
      load: async (signer) => await call("push_apns_token", { p_signer: signer }),
      save: async (signer, token, issuedAt) => {
        await call("push_save_apns_token", {
          p_signer: signer,
          p_token: token,
          p_issued_at: issuedAt
        });
      }
    }
  });
  const run = async (event) => {
    for (let round = 0; round < MAX_ROUNDS; round++) {
      const claims = await call(STEPS[event].claim, { p_limit: BATCH }) ?? [];
      const errors = /* @__PURE__ */ new Set();
      let sent = 0;
      for (let i = 0; i < claims.length; i += i === 0 ? 1 : PARALLEL) {
        const chunk = claims.slice(i, i === 0 ? 1 : i + PARALLEL);
        const rows = await Promise.all(
          chunk.map(async (claim) => {
            const answer = await send(STEPS[event].build(claim, now()));
            if (answer.outcome === "sent") sent++;
            if (answer.error) errors.add(answer.error);
            return {
              device: claim.device,
              night: claim.night,
              event,
              result: resultOf(event, answer),
              error: answer.error,
              message: answer.message
            };
          })
        );
        await call("push_record_streak_alerts", { p_rows: rows });
      }
      done[event] += sent;
      if (claims.length > 0) {
        console.log(
          JSON.stringify({
            message: "streak_alert",
            event,
            sent,
            failed: claims.length - sent,
            errors: [...errors]
          })
        );
      }
      if (claims.length < BATCH) return;
    }
  };
  const failures = [];
  for (const event of ["start", "end"]) await run(event).catch((e) => failures.push(e));
  if (failures.length > 0) throw failures[0];
  return { started: done.start, ended: done.end };
}

// shared/pushWorker.ts
async function sendFriendRequests(deps, random) {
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
  return claims.length;
}
async function sendFriendCheers(deps) {
  const { data, error } = await deps.admin.rpc("push_claim_friend_cheers", { p_limit: 100 });
  if (error?.code === "PGRST202") return 0;
  if (error) throw new Error(error.message);
  const claims = data ?? [];
  for (const claim of claims) {
    const result = await sendPushes(deps, "friend_cheer", friendCheerPushes(claim));
    if (!result.reached) await deps.admin.rpc("push_retry_friend_cheer", { p_user: claim.user_id });
  }
  return claims.length;
}
async function runPushWorker(deps, random = Math.random) {
  const done = { requests: 0, cheers: 0, started: 0, ended: 0, receipts: 0 };
  const failed = [];
  const step = async (name, run) => {
    try {
      Object.assign(done, await run());
    } catch (e) {
      failed.push(`${name}: ${e instanceof Error ? e.message : "error"}`);
    }
  };
  await step("streak_alert", () => sendStreakAlerts(deps));
  await step("friend_requests", async () => ({ requests: await sendFriendRequests(deps, random) }));
  await step("friend_cheers", async () => ({ cheers: await sendFriendCheers(deps) }));
  await step("receipts", async () => ({ receipts: (await readReceipts(deps)).read }));
  if (failed.length > 0) throw new Error(failed.join(" · "));
  return done;
}
export {
  runPushWorker
};
