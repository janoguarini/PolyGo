// GENERADO por scripts/build-functions.ts desde shared/ (npm run functions:build). No editar.
// shared/polyPacks.ts
var POLY_PACKS = [
  { productId: "polygo_polys_200", polys: 200, bonusPct: 0, usd: 0.99 },
  { productId: "polygo_polys_650", polys: 650, bonusPct: 8, usd: 2.99 },
  { productId: "polygo_polys_1150", polys: 1150, bonusPct: 15, usd: 4.99, popular: true },
  { productId: "polygo_polys_2400", polys: 2400, bonusPct: 20, usd: 9.99 },
  { productId: "polygo_polys_5000", polys: 5e3, bonusPct: 25, usd: 19.99, chest: true }
];
var POLY_PRODUCT_IDS = POLY_PACKS.map((p) => p.productId);
function polysForProduct(productId) {
  return POLY_PACKS.find((p) => p.productId === productId)?.polys;
}

// shared/salesAlert.ts
var SALES_ALERT_USER_IDS = ["267762e4-8145-4e48-900b-9b14ccefb59b"];
var SALES_CHANNEL_ID = "sales-kching";
var SALES_SOUND = "kching.wav";
var PLAN_NAMES = {
  polygo_plus_monthly: "PolyGo Plus mensual",
  polygo_plus_annual: "PolyGo Plus anual",
  polygo_remove_ads: "Sin publicidad"
};
function flag(country) {
  if (typeof country !== "string" || !/^[A-Za-z]{2}$/.test(country)) return "";
  const base = 127462;
  const up = country.toUpperCase();
  return String.fromCodePoint(base + up.charCodeAt(0) - 65, base + up.charCodeAt(1) - 65);
}
function money(amount, currency) {
  if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) return "";
  const cur = typeof currency === "string" && currency ? currency.toUpperCase() : "USD";
  const value = amount.toLocaleString("es-AR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  return `${cur} ${value}`;
}
var nf = (n) => n.toLocaleString("es-AR");
function saleAlertFromWebhook(body) {
  const event = body?.event;
  if (!event || typeof event !== "object") return null;
  const type = event.type;
  const sandbox = event.environment === "SANDBOX" ? "🧪 Sandbox · " : "";
  if (type === "TEST") {
    return {
      kind: "test",
      title: "💸 Venta de prueba",
      body: "Así te va a sonar cada venta de PolyGo."
    };
  }
  const converted = type === "RENEWAL" && event.is_trial_conversion === true;
  if (type !== "INITIAL_PURCHASE" && type !== "NON_RENEWING_PURCHASE" && !converted) return null;
  const productId = typeof event.product_id === "string" ? event.product_id.split(":")[0] : "";
  const paid = money(event.price_in_purchased_currency, event.currency) || money(event.price, "USD");
  const where = flag(event.country_code);
  const tail = [paid, where].filter(Boolean).join(" · ");
  const polys = polysForProduct(productId);
  if (polys !== void 0) {
    return {
      kind: "polys",
      title: "💸 Compra de Polys",
      body: `${sandbox}${nf(polys)} Polys${tail ? ` · ${tail}` : ""}`
    };
  }
  if (productId === "polygo_remove_ads") {
    return {
      kind: "remove_ads",
      title: "💸 Compra: Sin publicidad",
      body: `${sandbox}Compra única${tail ? ` · ${tail}` : ""}`
    };
  }
  const plan = PLAN_NAMES[productId] ?? "PolyGo Plus";
  if (event.period_type === "TRIAL") {
    return {
      kind: "trial",
      title: "🎁 Empezó una prueba gratis",
      body: `${sandbox}${plan} · Todavía no se cobró nada${where ? ` · ${where}` : ""}`
    };
  }
  return {
    kind: "subscription",
    title: converted ? "💸 Una prueba pasó a pago" : "💸 Nueva suscripción",
    body: `${sandbox}${plan}${tail ? ` · ${tail}` : ""}`
  };
}
export {
  SALES_ALERT_USER_IDS,
  SALES_CHANNEL_ID,
  SALES_SOUND,
  saleAlertFromWebhook
};
