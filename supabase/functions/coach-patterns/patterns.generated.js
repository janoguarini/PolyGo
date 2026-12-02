// GENERADO por scripts/build-functions.ts desde shared/ (npm run functions:build). No editar.
// shared/englishForms.ts
var IRREGULAR = `
be was/were been; become became become; begin began begun; break broke broken; bring brought brought;
build built built; buy bought bought; catch caught caught; choose chose chosen; come came come;
cost cost cost; cut cut cut; do did done; draw drew drawn; drink drank drunk; drive drove driven;
eat ate eaten; fall fell fallen; feel felt felt; fight fought fought; find found found; fly flew flown;
forget forgot forgotten; forgive forgave forgiven; get got got/gotten; give gave given; go went gone;
grow grew grown; have had had; hear heard heard; hide hid hidden; hit hit hit; hold held held;
hurt hurt hurt; keep kept kept; know knew known; learn learnt/learned learnt/learned; leave left left;
lend lent lent; let let let; lose lost lost; make made made; mean meant meant; meet met met;
pay paid paid; put put put; read read read; ride rode ridden; ring rang rung; rise rose risen;
run ran run; say said said; see saw seen; sell sold sold; send sent sent; set set set; shake shook shaken;
shut shut shut; sing sang sung; sit sat sat; sleep slept slept; speak spoke spoken; spend spent spent;
stand stood stood; steal stole stolen; swim swam swum; take took taken; teach taught taught;
tear tore torn; tell told told; think thought thought; throw threw thrown; understand understood understood;
wake woke woken; wear wore worn; win won won; write wrote written
`;
var VERBS = IRREGULAR.split(";").map((v) => v.trim().split(/\s+/)).filter((p) => p.length === 3).map(([base, past, participle]) => ({
  base,
  past: past.split("/"),
  participle: participle.split("/")
}));
var FORM_TO_BASE = /* @__PURE__ */ new Map();
for (const v of VERBS) {
  for (const form of [v.base, ...v.past, ...v.participle, `${v.base}s`, `${v.base}ing`]) {
    if (!FORM_TO_BASE.has(form)) FORM_TO_BASE.set(form, v.base);
  }
  if (v.base.endsWith("e")) FORM_TO_BASE.set(`${v.base.slice(0, -1)}ing`, v.base);
}
var IRREGULAR_PARTICIPLES = new Set(VERBS.flatMap((v) => v.participle));
var IRREGULAR_PASTS = new Set(VERBS.flatMap((v) => v.past));
function lemmas(word) {
  const out = /* @__PURE__ */ new Set([word]);
  const irregular = FORM_TO_BASE.get(word);
  if (irregular) out.add(irregular);
  const strip = (suffix) => word.endsWith(suffix) ? word.slice(0, -suffix.length) : null;
  for (const stem of [strip("ing"), strip("ed"), strip("es"), strip("s")]) {
    if (!stem || stem.length < 2) continue;
    out.add(stem);
    out.add(`${stem}e`);
    if (/(.)\1$/.test(stem)) out.add(stem.slice(0, -1));
  }
  const ies = strip("ies");
  if (ies) out.add(`${ies}y`);
  const ied = strip("ied");
  if (ied) out.add(`${ied}y`);
  return out;
}
function sameVerb(a, b) {
  if (a === b) return false;
  const la = lemmas(a);
  for (const l of lemmas(b)) {
    if (la.has(l) && (FORM_TO_BASE.has(l) || l === a || l === b)) return true;
  }
  return false;
}
var CONFUSABLE_PAIRS = [
  ["than", "then"],
  ["were", "where"],
  ["were", "we"],
  ["your", "you're"],
  ["your", "youre"],
  ["its", "it's"],
  ["there", "their"],
  ["there", "they're"],
  ["their", "they're"],
  ["to", "too"],
  ["of", "off"],
  ["quite", "quiet"],
  ["lose", "loose"],
  ["who", "how"],
  ["want", "went"],
  ["live", "life"],
  ["form", "from"],
  ["through", "though"],
  ["bought", "brought"],
  ["week", "weak"],
  ["buy", "by"],
  ["hear", "here"],
  ["know", "now"],
  ["since", "science"]
];
var CONFUSABLE = new Set(CONFUSABLE_PAIRS.flatMap(([a, b]) => [`${a}|${b}`, `${b}|${a}`]));

// shared/languages.ts
var LANGUAGES = [
  {
    code: "en",
    name: "Inglés",
    inName: "en inglés",
    alName: "al inglés",
    flag: "🇺🇸",
    status: "available",
    ranked: true,
    speechLocale: "en-US",
    script: "latin",
    variant: "Inglés general americano",
    // A1, A2, B1 (20261122120000 + 20261123120000_publish_en_b1) y B2 (20261124120000 +
    // 20261125120000_publish_en_b2) publicados en producción.
    levels: ["A1", "A2", "B1", "B2"]
  },
  {
    code: "it",
    name: "Italiano",
    inName: "en italiano",
    alName: "al italiano",
    flag: "🇮🇹",
    status: "available",
    ranked: true,
    speechLocale: "it-IT",
    script: "latin",
    variant: "Italiano estándar",
    // A1 U1–U16 y A2 U1–U12 publicados (docs/IT_A1_A2.md); B1 U1–U12 publicado el 2026-11-30 (docs/IT_B1.md).
    levels: ["A1", "A2", "B1"]
  },
  {
    code: "pt",
    name: "Portugués",
    inName: "en portugués",
    alName: "al portugués",
    flag: "🇧🇷",
    status: "available",
    ranked: true,
    speechLocale: "pt-BR",
    script: "latin",
    variant: "Portugués de Brasil",
    // A1 U1–U16 y A2 U1–U12 publicados (docs/PT_A1_A2.md); B1 U1–U12 publicado el 2026-11-30 (docs/PT_B1.md).
    levels: ["A1", "A2", "B1"]
  },
  {
    code: "zh",
    name: "Chino mandarín",
    inName: "en chino",
    alName: "al chino",
    flag: "🇨🇳",
    status: "available",
    ranked: true,
    speechLocale: "zh-CN",
    script: "han",
    variant: "Chino mandarín, caracteres simplificados y pinyin",
    // A1 U1–U16 y A2 U1–U12 publicados (docs/ZH_A1_A2.md); B1 U1–U12 publicado el 2026-11-30 (docs/ZH_B1.md).
    levels: ["A1", "A2", "B1"]
  },
  {
    // Francés A1 U1–U17 y A2 U1–U13 (docs/FR_A1_A2.md), para todos (docs/FR_A1_A2_INTEGRATION.md).
    // Ranked desde 20261226120000_ranked_all_courses (languages.ranked_available = true).
    code: "fr",
    name: "Francés",
    inName: "en francés",
    alName: "al francés",
    flag: "🇫🇷",
    status: "available",
    ranked: true,
    speechLocale: "fr-FR",
    script: "latin",
    variant: "Francés estándar de Francia",
    // B1 U1–U12 publicado el 2026-11-30 (docs/FR_B1.md).
    levels: ["A1", "A2", "B1"]
  },
  {
    // El contenido se enseña desde el inglés (support): curso es-from-en, A1 U1–U17 y A2 U1–U12
    // publicados (docs/ES_A1_A2.md). Disponible y con Ranked desde 20261226120000_ranked_all_courses;
    // se elige desde «Tus cursos» (grupo «desde inglés»), no en el onboarding en español.
    // Variante: español neutro de Latinoamérica, con tú y ustedes (docs/ES_NEUTRAL_GUIDE.md).
    code: "es",
    name: "Español",
    inName: "en español",
    alName: "al español",
    flag: "🇪🇸",
    status: "available",
    ranked: true,
    speechLocale: "es-MX",
    script: "latin",
    variant: "Español neutro de Latinoamérica (tú y ustedes)",
    // B1 (13 unidades) publicado en producción el 2026-11-27 (docs/ES_B1.md).
    levels: ["A1", "A2", "B1"],
    support: { code: "en", targetName: "Spanish" }
  }
];
var DEFAULT_LANGUAGE = LANGUAGES[0];
var VISIBLE_LANGUAGES = LANGUAGES.filter((l) => l.status !== "hidden");
var HAN = /[㐀-䶿一-鿿]/;

// shared/answers.ts
var CONTRACTIONS = {
  "i'm": "i am",
  "you're": "you are",
  "he's": "he is",
  "she's": "she is",
  "it's": "it is",
  "we're": "we are",
  "they're": "they are",
  "isn't": "is not",
  "aren't": "are not",
  "don't": "do not",
  "doesn't": "does not",
  "what's": "what is",
  "where's": "where is",
  "who's": "who is",
  "how's": "how is",
  "that's": "that is",
  "there's": "there is",
  "can't": "cannot",
  "wasn't": "was not",
  "weren't": "were not",
  "didn't": "did not",
  "won't": "will not",
  "shouldn't": "should not",
  "mustn't": "must not",
  "haven't": "have not",
  "hasn't": "has not",
  "i'll": "i will",
  "you'll": "you will",
  "he'll": "he will",
  "she'll": "she will",
  "it'll": "it will",
  "we'll": "we will",
  "they'll": "they will",
  "i've": "i have",
  "you've": "you have",
  "we've": "we have",
  "they've": "they have"
};
function normalizeAnswer(raw) {
  return raw.normalize("NFC").toLowerCase().replace(/[’‘`´]/g, "'").replace(/[¿¡]/g, "").replace(/[,;:，、；：]/g, " ").replace(/[.!?]+(\s|$)/g, " ").replace(/[。！？]+/g, " ").replace(/\s+/g, " ").trim().replace(HAN_SPACES, "$1");
}
var HAN_SPACES = new RegExp(`\\s*(${HAN.source})\\s*`, "gu");
var TONE_MARKS = {
  a: "āáǎà",
  e: "ēéěè",
  i: "īíǐì",
  o: "ōóǒò",
  u: "ūúǔù",
  ü: "ǖǘǚǜ"
};
var NUMBERED_PINYIN = /^(?:[a-zü]*[aeiouü][a-zü]*?[1-5])+$/;
function markSyllable(syllable, tone) {
  if (tone === 5) return syllable;
  let at = syllable.search(/[ae]/);
  if (at < 0) at = syllable.indexOf("ou");
  if (at < 0) {
    for (let i = syllable.length - 1; i >= 0 && at < 0; i--) {
      if ("iouü".includes(syllable[i])) at = i;
    }
  }
  const marks = TONE_MARKS[syllable[at]];
  if (!marks) return syllable;
  return syllable.slice(0, at) + marks[tone - 1] + syllable.slice(at + 1);
}
function pinyinFromNumbers(token) {
  const text = token.replace(/v/g, "ü");
  if (!NUMBERED_PINYIN.test(text)) return token;
  return text.replace(
    /([a-zü]+?)([1-5])/g,
    (_, syllable, tone) => markSyllable(syllable, Number(tone))
  );
}
function canonicalForm(raw) {
  return normalizeAnswer(raw).split(" ").map((token) => CONTRACTIONS[token] ?? pinyinFromNumbers(token)).join(" ");
}
function editDistance(a, b) {
  if (a === b) return 0;
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let diagonal = prev[0];
    prev[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temp = prev[j];
      prev[j] = Math.min(
        prev[j] + 1,
        prev[j - 1] + 1,
        diagonal + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
      diagonal = temp;
    }
  }
  return prev[b.length];
}
var BARE_CONTRACTIONS = Object.fromEntries(
  Object.keys(CONTRACTIONS).map((c) => [c.replace(/'/g, ""), c]).filter(([bare]) => !["its", "were", "well", "ill", "hell", "shell"].includes(bare))
);

// shared/errorPatterns.ts
function words(raw) {
  const text = canonicalForm(raw);
  if (!text) return [];
  return text.split(" ").flatMap((w) => (NO_APOSTROPHE[w] ?? w).split(" "));
}
var NO_APOSTROPHE = {
  im: "i am",
  ive: "i have",
  dont: "do not",
  doesnt: "does not",
  didnt: "did not",
  isnt: "is not",
  arent: "are not",
  wasnt: "was not",
  werent: "were not",
  cant: "can not",
  couldnt: "could not",
  wont: "will not",
  wouldnt: "would not",
  havent: "have not",
  hasnt: "has not",
  shouldnt: "should not",
  youre: "you are",
  theyre: "they are",
  thats: "that is",
  whats: "what is",
  lets: "let us"
};
function looksLikeTypo(given, expected) {
  if (given === expected) return false;
  const limit = expected.length <= 4 ? 1 : expected.length <= 8 ? 2 : 3;
  return editDistance(given, expected) <= limit;
}
function align(given, expected) {
  const n = given.length;
  const m = expected.length;
  const subCost = (a, b) => a === b ? 0 : looksLikeTypo(a, b) ? 0.6 : 1;
  const d = Array.from(
    { length: n + 1 },
    (_, i2) => Array.from({ length: m + 1 }, (_2, j2) => i2 === 0 ? j2 : j2 === 0 ? i2 : 0)
  );
  for (let i2 = 1; i2 <= n; i2++) {
    for (let j2 = 1; j2 <= m; j2++) {
      d[i2][j2] = Math.min(
        d[i2 - 1][j2] + 1,
        d[i2][j2 - 1] + 1,
        d[i2 - 1][j2 - 1] + subCost(given[i2 - 1], expected[j2 - 1])
      );
    }
  }
  const ops = [];
  let i = n;
  let j = m;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0) {
      const g = given[i - 1];
      const e = expected[j - 1];
      if (d[i][j] === d[i - 1][j - 1] + subCost(g, e)) {
        ops.push({ op: g === e ? "eq" : "sub", given: g, expected: e, at: j - 1 });
        i--;
        j--;
        continue;
      }
    }
    if (j > 0 && (i === 0 || d[i][j] === d[i][j - 1] + 1)) {
      ops.push({ op: "del", expected: expected[j - 1], at: j - 1 });
      j--;
    } else {
      ops.push({ op: "ins", given: given[i - 1], at: j });
      i--;
    }
  }
  return ops.reverse();
}
var opCost = (ops) => ops.filter((o) => o.op !== "eq").length;
function closestExpected(given, candidates) {
  const g = words(given);
  let best = candidates[0] ?? "";
  let bestCost = Infinity;
  for (const c of candidates) {
    const cost = opCost(align(g, words(c)));
    if (cost < bestCost) {
      best = c;
      bestCost = cost;
    }
  }
  return best;
}
var RULE_PACKS = {};
function registerRulePack(target, source, pack) {
  RULE_PACKS[`${target}<${source}`] = pack;
}
var BLANK = /_{2,}/;
var MAX_TAGS = 3;
function sentences(input) {
  const r = input.response;
  if (r.kind === "pairs") return null;
  const answer = r.kind === "tokens" ? r.value.join(" ") : r.value;
  if (input.type === "fill_blank" && input.stimulus && BLANK.test(input.stimulus)) {
    return {
      given: input.stimulus.replace(BLANK, answer),
      expected: input.stimulus.replace(BLANK, input.expected)
    };
  }
  if (r.kind === "option") return { given: answer, expected: input.expected };
  return { given: answer, expected: closestExpected(answer, [input.expected, ...input.accepted]) };
}
function properNounsOf(expectedText) {
  const raw = expectedText.replace(/[.,!?¿¡;:«»"]/g, " ").split(/\s+/).filter(Boolean);
  return new Set(
    raw.slice(1).filter((w) => /^\p{Lu}/u.test(w) && w !== "I").map((w) => w.toLowerCase())
  );
}
function classifyPairs(input) {
  const correct = new Map((input.pairs ?? []).map((p) => [p.left, p.right]));
  const chosen = input.response.kind === "pairs" ? input.response.value : [];
  const wrong = chosen.filter((p) => correct.has(p.left) && correct.get(p.left) !== p.right);
  const tags = [];
  const done = /* @__PURE__ */ new Set();
  for (const p of wrong) {
    if (done.has(p.left)) continue;
    const other = wrong.find((q2) => q2.left !== p.left && correct.get(q2.left) === p.right);
    if (other && correct.get(p.left) === other.right) {
      tags.push({
        pattern: "confusion",
        given: p.left,
        expected: other.left,
        pair: [p.left, other.left],
        confidence: "high"
      });
      done.add(other.left);
    } else {
      tags.push({
        pattern: "vocab_meaning",
        given: p.right,
        expected: correct.get(p.left),
        pair: [p.left, p.right],
        confidence: "high"
      });
    }
    done.add(p.left);
  }
  return { tags: tags.slice(0, MAX_TAGS), givenText: "", expectedText: "" };
}
function classifyMeaning(input, chosen) {
  const word = input.stimulus ?? "";
  return {
    tags: [
      {
        pattern: "vocab_meaning",
        given: chosen,
        expected: input.expected,
        pair: [word, chosen],
        confidence: "high"
      }
    ],
    givenText: chosen,
    expectedText: input.expected
  };
}
var contextOf = (input) => ({
  exerciseType: input.type,
  stimulus: input.stimulus,
  accepted: [input.expected, ...input.accepted].filter(Boolean)
});
function classifyError(input) {
  if (input.type === "match_pairs") return classifyPairs(input);
  if (input.type === "translation_choice" && input.response.kind === "option") {
    return classifyMeaning(input, input.response.value);
  }
  const texts = sentences(input);
  if (!texts) return { tags: [], ignored: "not_an_answer", givenText: "", expectedText: "" };
  const given = words(texts.given);
  const expected = words(texts.expected);
  const base = {
    givenText: texts.given,
    expectedText: texts.expected,
    context: contextOf(input)
  };
  if (input.type === "complete_word") {
    const g = given.join("");
    const e = expected.join("");
    if (g.length > 0 && g.length < e.length / 2 && e.includes(g)) {
      return { tags: [], ignored: "not_an_answer", ...base };
    }
  }
  if (given.length === 0) return { tags: [], ignored: "not_an_answer", ...base };
  const ops = align(given, expected);
  const ctx = {
    input,
    givenText: texts.given,
    expectedText: texts.expected,
    given,
    expected,
    ops,
    properNouns: properNounsOf(texts.expected)
  };
  const pack = RULE_PACKS[`${input.target}<${input.source}`];
  if (pack?.possiblyValid?.(ctx)) return { tags: [], ignored: "possibly_valid", ...base };
  if (input.response.kind !== "option") {
    const near = ops.filter(
      (o) => o.op === "eq" || o.op === "sub" && looksLikeTypo(o.given, o.expected)
    ).length;
    if (near < Math.ceil(expected.length * 0.4)) {
      return { tags: [], ignored: "off_target", ...base };
    }
  }
  const fromPack = pack?.classify(ctx) ?? { tags: [], used: /* @__PURE__ */ new Set() };
  const tags = [...fromPack.tags];
  tags.push(...genericTags(ctx, fromPack.used));
  return { tags: dedupe(tags).slice(0, MAX_TAGS), ...base };
}
function genericTags(ctx, used) {
  const tags = [];
  const pending = ctx.ops.filter((o) => o.op !== "eq" && !used.has(o));
  const choice = ctx.input.response.kind === "option";
  if (ctx.input.response.kind === "tokens" && ctx.given.length === ctx.expected.length && [...ctx.given].sort().join(" ") === [...ctx.expected].sort().join(" ")) {
    return [
      {
        pattern: "word_order",
        given: ctx.given.join(" "),
        expected: ctx.expected.join(" "),
        confidence: "high"
      }
    ];
  }
  for (const o of pending) {
    if (o.op === "sub") {
      if (ctx.properNouns.has(o.expected)) continue;
      const typo = !choice && looksLikeTypo(o.given, o.expected);
      tags.push({
        pattern: typo ? "spelling" : ctx.input.type === "listen_choice" ? "sound_alike" : "confusion",
        given: o.given,
        expected: o.expected,
        pair: [o.given, o.expected],
        confidence: typo ? "medium" : choice ? "high" : "medium"
      });
    } else if (o.op === "del" && !choice) {
      tags.push({ pattern: "missing_word", given: "", expected: o.expected, confidence: "medium" });
    }
  }
  return tags;
}
function dedupe(tags) {
  const seen = /* @__PURE__ */ new Set();
  return tags.filter((t) => {
    const key = `${t.pattern}|${t.given}|${t.expected}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
var PATTERN_WEIGHT = {
  spelling: 0.4,
  missing_word: 0.5,
  word_order: 0.8,
  vocab_meaning: 0.9,
  confusion: 1,
  sound_alike: 0.9
};
var weightOf = (pattern) => PATTERN_WEIGHT[pattern] ?? 1.2;
var BY_PAIR = /* @__PURE__ */ new Set(["confusion", "sound_alike", "vocab_meaning", "spelling", "missing_word"]);
function groupKey(t) {
  if (!BY_PAIR.has(t.pattern)) return t.pattern;
  const pair = t.pair ? [...t.pair].sort().join("↔") : t.expected;
  return `${t.pattern}:${pair}`;
}
function summarizePatterns(errors) {
  const groups = /* @__PURE__ */ new Map();
  for (const c of errors) {
    if (c.ignored) continue;
    for (const t of c.tags) {
      const key = groupKey(t);
      const g = groups.get(key) ?? {
        key,
        pattern: t.pattern,
        count: 0,
        score: 0,
        examples: [],
        pair: t.pair
      };
      g.count += 1;
      g.score += weightOf(t.pattern) * (t.confidence === "high" ? 1 : 0.7);
      if (g.examples.length < 3) {
        g.examples.push({
          given: t.given,
          expected: t.expected,
          givenText: c.givenText,
          expectedText: c.expectedText,
          ...c.context ? { context: c.context } : {}
        });
      }
      groups.set(key, g);
    }
  }
  return [...groups.values()].sort((a, b) => b.score - a.score || b.count - a.count);
}

// shared/errorPatternsEnEs.ts
var isParticiple = (w) => IRREGULAR_PARTICIPLES.has(w) || w.length > 4 && w.endsWith("ed");
var isPast = (w) => IRREGULAR_PASTS.has(w) || w.length > 4 && w.endsWith("ed");
var AUXILIARIES = /* @__PURE__ */ new Set(["have", "has", "had"]);
var perfectAt = (expected, at) => expected.slice(Math.max(0, at - 3), at).some((w) => AUXILIARIES.has(w));
var hasPerfect = (expected) => expected.some((w, i) => isParticiple(w) && perfectAt(expected, i));
var FALSE_FRIENDS = {
  large: { right: ["long"], spanish: "largo" },
  actually: { right: ["currently", "now", "nowadays"], spanish: "actualmente" },
  embarrassed: { right: ["pregnant"], spanish: "embarazada" },
  assist: { right: ["attend", "go"], spanish: "asistir" },
  realize: { right: ["carry", "do", "make"], spanish: "realizar" },
  sensible: { right: ["sensitive"], spanish: "sensible" },
  library: { right: ["bookstore", "bookshop"], spanish: "librería" },
  carpet: { right: ["folder"], spanish: "carpeta" },
  exit: { right: ["success"], spanish: "éxito" },
  career: { right: ["degree", "race"], spanish: "carrera" },
  lecture: { right: ["reading"], spanish: "lectura" },
  constipated: { right: ["cold"], spanish: "constipado" },
  introduce: { right: ["insert", "put"], spanish: "introducir" },
  discussion: { right: ["argument", "fight"], spanish: "discusión" },
  fabric: { right: ["factory"], spanish: "fábrica" },
  parents: { right: ["relatives"], spanish: "parientes" },
  eventually: { right: ["possibly", "maybe"], spanish: "eventualmente" },
  compromise: { right: ["commitment"], spanish: "compromiso" },
  notice: { right: ["news"], spanish: "noticia" },
  attend: { right: ["help", "serve"], spanish: "atender" },
  sympathetic: { right: ["friendly", "nice"], spanish: "simpático" },
  receipt: { right: ["recipe"], spanish: "receta" },
  remember: { right: ["remind"], spanish: "recordar" },
  costume: { right: ["custom", "habit"], spanish: "costumbre" },
  pretend: { right: ["intend", "plan"], spanish: "pretender" }
};
var SPANISH_ONLY = /* @__PURE__ */ new Set([
  "mi",
  "mis",
  "tu",
  "tus",
  "su",
  "sus",
  "y",
  "el",
  "la",
  "los",
  "las",
  "de",
  "del",
  "que",
  "es",
  "con",
  "por",
  "para",
  "una",
  "yo",
  "muy",
  "pero",
  "como",
  "esta",
  "este",
  "eso",
  "esto",
  "nosotros",
  "ella",
  "ellos",
  "hola",
  "gracias",
  "bien",
  "vos",
  "usted",
  "soy",
  "eres",
  "estoy",
  "mas",
  "más",
  "también",
  "tambien",
  "porque",
  "cuando",
  "donde",
  "dónde",
  "qué",
  "sí"
]);
var FINISHED_TIME = /* @__PURE__ */ new Set([
  "ago",
  "yesterday",
  "last year",
  "last week",
  "last month",
  "last night",
  "in 2010",
  "when"
]);
var TIME_EXPRESSIONS = [
  "last year",
  "last week",
  "last month",
  "last night",
  "yesterday",
  "today",
  "tomorrow",
  "now",
  "every day",
  "every morning",
  "in the morning",
  "in the evening",
  "at night",
  "on monday",
  "on sunday",
  "this morning",
  "this week",
  "tonight",
  "later",
  "sometimes",
  "usually"
].map((e) => e.split(" "));
var ARTICLES = /* @__PURE__ */ new Set(["a", "an", "the"]);
var SUBJECT_3RD = /* @__PURE__ */ new Set(["he", "she", "it"]);
var opWords = (o) => o.op === "sub" ? [o.given, o.expected] : o.op === "del" ? [o.expected] : o.op === "ins" ? [o.given] : [];
function withoutTime(ws) {
  for (const expr of TIME_EXPRESSIONS) {
    for (let i = 0; i + expr.length <= ws.length; i++) {
      if (expr.every((w, k) => ws[i + k] === w)) {
        const rest = [...ws.slice(0, i), ...ws.slice(i + expr.length)];
        const at = i === 0 ? "start" : i + expr.length === ws.length ? "end" : "middle";
        return { rest, at };
      }
    }
  }
  return null;
}
function classify(ctx) {
  const tags = [];
  const used = /* @__PURE__ */ new Set();
  const tag = (op, t) => {
    tags.push(t);
    for (const o of op === null ? [] : Array.isArray(op) ? op : [op]) used.add(o);
  };
  const r = ctx.input.response;
  const chosen = r.kind === "option" ? r.value.toLowerCase().trim() : null;
  const nonEq = ctx.ops.filter((o) => o.op !== "eq");
  if (chosen && FINISHED_TIME.has(chosen) && hasPerfect(ctx.expected)) {
    tag(nonEq, {
      pattern: "en.perfect_time",
      given: chosen,
      expected: ctx.input.expected,
      pair: [chosen, ctx.input.expected],
      confidence: "high"
    });
    return { tags, used };
  }
  for (const [calque, right] of [
    ["two times", "twice"],
    ["one time", "once"]
  ]) {
    if (ctx.given.join(" ").includes(calque) && ctx.expected.includes(right)) {
      const parts = /* @__PURE__ */ new Set([...calque.split(" "), right]);
      tag(
        nonEq.filter((o) => opWords(o).some((w) => parts.has(w))),
        {
          pattern: "en.twice",
          given: calque,
          expected: right,
          pair: [calque, right],
          confidence: "high"
        }
      );
    }
  }
  for (const o of ctx.ops) {
    if (used.has(o)) continue;
    if (o.op === "sub") {
      const { given: g, expected: e } = o;
      const pair = [g, e];
      if (g === "was" && e === "were" || g === "were" && e === "was") {
        tag(o, { pattern: "en.was_were", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if (["am", "is", "are"].includes(g) && ["am", "is", "are"].includes(e)) {
        tag(o, { pattern: "en.be_agreement", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if (sameVerb(g, e)) {
        if (isParticiple(e) && perfectAt(ctx.expected, o.at)) {
          tag(o, {
            pattern: "en.perfect_participle",
            given: g,
            expected: e,
            pair,
            confidence: "high"
          });
        } else if (isPast(e) && !isPast(g)) {
          tag(o, { pattern: "en.past_tense", given: g, expected: e, pair, confidence: "high" });
        } else if (e === `${g}s` || e === `${g}es` || g.endsWith("y") && e === `${g.slice(0, -1)}ies`) {
          const subject = ctx.expected[o.at - 1];
          const third = subject !== void 0 && (SUBJECT_3RD.has(subject) || ctx.properNouns.has(subject));
          tag(o, {
            pattern: third ? "en.third_person_s" : "en.verb_form",
            given: g,
            expected: e,
            pair,
            confidence: third ? "high" : "medium"
          });
        } else {
          tag(o, { pattern: "en.verb_form", given: g, expected: e, pair, confidence: "medium" });
        }
        continue;
      }
      if (FALSE_FRIENDS[g]?.right.includes(e)) {
        tag(o, { pattern: "en.false_friend", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if (SPANISH_ONLY.has(g)) {
        tag(o, { pattern: "en.spanish_leak", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if (g === "a" && e === "an" || g === "an" && e === "a") {
        tag(o, { pattern: "en.a_an", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
    } else if (o.op === "ins") {
      if (SPANISH_ONLY.has(o.given)) {
        tag(o, { pattern: "en.spanish_leak", given: o.given, expected: "", confidence: "high" });
      } else if (ARTICLES.has(o.given) && ctx.input.response.kind !== "option") {
        tag(o, { pattern: "en.article", given: o.given, expected: "", confidence: "medium" });
      }
    } else if (o.op === "del") {
      if (o.expected === "too") {
        tag(o, { pattern: "en.too", given: "", expected: "too", confidence: "high" });
      } else if (ARTICLES.has(o.expected) && ctx.input.response.kind !== "option") {
        tag(o, { pattern: "en.article", given: "", expected: o.expected, confidence: "medium" });
      } else if (AUXILIARIES.has(o.expected) && hasPerfect(ctx.expected)) {
        tag(o, {
          pattern: "en.perfect_participle",
          given: "",
          expected: o.expected,
          confidence: "medium"
        });
      }
    }
  }
  return { tags, used };
}
function possiblyValid(ctx) {
  if (ctx.input.response.kind !== "tokens") return false;
  if ([...ctx.given].sort().join(" ") !== [...ctx.expected].sort().join(" ")) return false;
  const g = withoutTime(ctx.given);
  const e = withoutTime(ctx.expected);
  return Boolean(
    g && e && g.at !== "middle" && e.at !== "middle" && g.rest.join(" ") === e.rest.join(" ")
  );
}
registerRulePack("en", "es", { classify, possiblyValid });
var falseFriendSource = (word) => FALSE_FRIENDS[word]?.spanish ?? null;

// shared/errorPatternCatalog.ts
var q = (w) => `«${w}»`;
var pairOf = (s) => {
  const ex = s.examples[0];
  return [ex?.given ?? s.pair?.[0] ?? "", ex?.expected ?? s.pair?.[1] ?? ""];
};
var CATALOG = {
  "en.perfect_participle": (s) => {
    const [g, e] = pairOf(s);
    const varied = new Set(s.examples.map((x) => x.expected)).size > 1;
    return {
      title: varied ? "Con have/has no usas el participio" : g ? `Con have/has usas ${q(g)} en lugar de ${q(e)}` : "Te falta el have/has del present perfect",
      explain: "Después de have, has o had va el participio: «has gone», «have taken», «have written». No el pasado («went») ni la forma con -ing."
    };
  },
  "en.perfect_time": (s) => {
    const [g] = pairOf(s);
    const verb = /^(have|has|had)\b/.test(g);
    return {
      title: g && !verb ? `Usas ${q(g)} con el present perfect` : "Mezclas el present perfect con un tiempo terminado",
      explain: "El present perfect («I have visited») habla de algo sin un momento terminado. Con «ago», «yesterday» o «last year» va el pasado simple: «I visited… two years ago»."
    };
  },
  "en.past_tense": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Te quedas en presente: ${q(g)} en lugar de ${q(e)}`,
      explain: "Si en español dices «escribí», «fui», «tomé», en inglés el verbo cambia a pasado: wrote, went, took."
    };
  },
  "en.verb_form": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Cambias la forma del verbo: ${q(g)} en lugar de ${q(e)}`,
      explain: "Es el verbo correcto, pero no en la forma que pide la frase. Fíjate en lo que va antes (he/she, have, to…)."
    };
  },
  "en.was_were": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Confundes ${q(g)} con ${q(e)}`,
      explain: "I/he/she/it → was. You/we/they → were. «She was happy», «They were happy»."
    };
  },
  "en.be_agreement": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Confundes ${q(g)} con ${q(e)}`,
      explain: "I → am. He/she/it → is. You/we/they → are."
    };
  },
  "en.third_person_s": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Se te escapa la -s: ${q(g)} en lugar de ${q(e)}`,
      explain: "Con he, she o it el verbo lleva -s en presente: «she plays», «he works», «it rains»."
    };
  },
  "en.false_friend": (s) => {
    const [g, e] = pairOf(s);
    const spanish = falseFriendSource(g);
    return {
      title: `Falso amigo: ${q(g)} no es ${spanish ? q(spanish) : "lo que parece"}`,
      explain: `${q(g)} se parece al español, pero significa otra cosa. Lo que buscabas es ${q(e)}.`
    };
  },
  "en.spanish_leak": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e ? `Se te cuela el español: ${q(g)} en lugar de ${q(e)}` : `Se te cuela el español: ${q(g)}`,
      explain: "Pasa cuando escribes rápido pensando en español. Lee la frase en voz baja antes de enviarla."
    };
  },
  "en.twice": () => ({
    title: "Traduces «dos veces» palabra por palabra",
    explain: "En inglés se dice «once» (una vez) y «twice» (dos veces). Desde tres: «three times»."
  }),
  "en.article": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e ? `Te falta el artículo ${q(e)}` : `Pones el artículo ${q(g)} de más`,
      explain: "En inglés el artículo no siempre coincide con el español: «I am a teacher» (lleva «a»), pero «I like music» (sin «the»)."
    };
  },
  "en.a_an": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Usas ${q(g)} en lugar de ${q(e)}`,
      explain: "«An» va antes de un sonido de vocal: «an apple», «an hour». Si no, «a»: «a car», «a university»."
    };
  },
  "en.too": () => ({
    title: "Te falta el «too» al devolver un saludo",
    explain: "Para devolver lo mismo se agrega «too»: «Nice to meet you too», «You too»."
  }),
  confusion: (s) => {
    const [a, b] = s.pair ?? pairOf(s);
    return {
      title: `Confundes ${q(a)} con ${q(b)}`,
      explain: "Son parecidas, pero no significan lo mismo. Vamos a practicarlas una al lado de la otra."
    };
  },
  sound_alike: (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Al escuchar confundes ${q(e)} con ${q(g)}`,
      explain: "Suenan parecido. Fíjate en la sílaba fuerte y en cómo termina cada una."
    };
  },
  vocab_meaning: (s) => {
    const [word, chosen] = s.pair ?? ["", ""];
    const right = s.examples[0]?.expected ?? "";
    return {
      title: `${q(word)} no es ${q(chosen)}`,
      explain: `${q(word)} significa ${q(right)}.`
    };
  },
  spelling: (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Escribes ${q(g)} en lugar de ${q(e)}`,
      explain: "Es la palabra correcta con alguna letra cambiada. Vamos a escribirla un par de veces."
    };
  },
  missing_word: (s) => {
    const [, e] = pairOf(s);
    return {
      title: `Te olvidas de ${q(e)}`,
      explain: "La frase necesita esa palabra para estar completa."
    };
  },
  word_order: () => ({
    title: "El orden de las palabras",
    explain: "En inglés el orden base es quién + verbo + lo demás: «I play the guitar every day»."
  })
};
function describePattern(s) {
  const copy = CATALOG[s.pattern];
  return copy ? copy(s) : { title: "Un error que se repite", explain: "" };
}
var timesLabel = (n) => n === 1 ? "Te pasó 1 vez" : `Te pasó ${n} veces`;

// shared/exercises.ts
var EXERCISE_TYPES = [
  "image_choice",
  //       imagen → palabra en inglés
  "translation_choice",
  // palabra inglesa → traducción
  "translate_write",
  //    español → inglés escrito
  "complete_word",
  //      completar una palabra (ortografía)
  "fill_blank",
  //         completar una frase / palabra en contexto
  "order_words",
  //        ordenar palabras para formar una oración
  "listen_choice",
  //      escuchar y elegir
  "match_pairs",
  //        relacionar vocabulario con significado
  "short_answer",
  //       respuesta breve escrita
  "context_choice"
  //     leer o escuchar un mensaje en contexto y responder sobre su significado
];
var STIMULUS_VISUAL_LIMITS = {
  minAspect: 3 / 4,
  maxAspect: 16 / 9,
  minSide: 320,
  maxSide: 4096,
  minAlt: 20,
  maxBytes: 450 * 1024
};

// shared/coachPatterns.ts
var CLASSIFIER_VERSION = "patterns.1.0.0";
var isType = (t) => typeof t === "string" && EXERCISE_TYPES.includes(t);
function parseAnswer(raw) {
  if (!raw || typeof raw !== "object") return null;
  const { kind, value } = raw;
  if ((kind === "text" || kind === "option") && typeof value === "string") return { kind, value };
  if (kind === "tokens" && Array.isArray(value) && value.every((v) => typeof v === "string")) {
    return { kind, value };
  }
  if (kind === "pairs" && Array.isArray(value) && value.every(
    (p) => p && typeof p.left === "string" && typeof p.right === "string"
  )) {
    return { kind, value };
  }
  return null;
}
function stimulusOf(p) {
  for (const key of [
    "sentence",
    "source",
    "word",
    "masked",
    "question",
    "audioText",
    "translation"
  ]) {
    if (typeof p[key] === "string") return p[key];
  }
  return null;
}
function errorInputFromRow(row) {
  const payload = row.payload ?? {};
  const type = payload.type;
  const response = parseAnswer(row.response);
  if (!isType(type) || !response) return null;
  const options = Array.isArray(payload.options) ? payload.options.filter((o) => typeof o === "string") : void 0;
  const pairs = Array.isArray(payload.pairs) ? payload.pairs.filter((p) => typeof p?.left === "string" && typeof p?.right === "string").map((p) => ({ left: p.left, right: p.right })) : void 0;
  return {
    target: row.target_language,
    source: row.source_language,
    type,
    stimulus: stimulusOf(payload),
    expected: row.answer ?? "",
    accepted: row.accepted_answers ?? [],
    options,
    pairs,
    response
  };
}
function classificationRow(row) {
  const input = errorInputFromRow(row);
  const c = input ? classifyError(input) : { tags: [], ignored: "not_an_answer", givenText: "", expectedText: "" };
  return {
    attempt_id: row.attempt_id,
    target_language: row.target_language,
    source_language: row.source_language,
    ignored: c.ignored ?? null,
    tags: c.tags,
    given_text: c.givenText.slice(0, 600),
    expected_text: c.expectedText.slice(0, 600),
    classifier_version: CLASSIFIER_VERSION
  };
}
var IGNORE_REASONS = /* @__PURE__ */ new Set(["not_an_answer", "off_target", "possibly_valid"]);
function parseTags(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (t) => t && typeof t.pattern === "string" && typeof t.given === "string" && typeof t.expected === "string" && (t.confidence === "high" || t.confidence === "medium")
  );
}
function classificationFromRow(row) {
  return {
    tags: parseTags(row.tags),
    ignored: row.ignored && IGNORE_REASONS.has(row.ignored) ? row.ignored : void 0,
    givenText: row.given_text ?? "",
    expectedText: row.expected_text ?? "",
    ...typeof row.exercise_type === "string" ? {
      context: {
        exerciseType: row.exercise_type,
        stimulus: typeof row.stimulus === "string" ? row.stimulus : null,
        accepted: Array.isArray(row.accepted) ? row.accepted.filter((a) => typeof a === "string") : []
      }
    } : {}
  };
}
var PATTERN_COURSES = ["en<es"];
function buildCoachPatterns(recent, limit = 5) {
  const classifications = recent.rows.map(classificationFromRow);
  const supported = PATTERN_COURSES.includes(`${recent.target_language}<${recent.source_language}`);
  const patterns = (supported ? summarizePatterns(classifications) : []).slice(0, limit).map((s) => {
    const copy = describePattern(s);
    return {
      key: s.key,
      pattern: s.pattern,
      count: s.count,
      title: copy.title,
      explain: copy.explain,
      pair: s.pair ?? null,
      examples: s.examples
    };
  });
  return {
    target_language: recent.target_language,
    source_language: recent.source_language,
    supported,
    errors: classifications.length,
    withPattern: classifications.filter((c) => !c.ignored && c.tags.length > 0).length,
    patterns,
    classifier_version: CLASSIFIER_VERSION
  };
}
export {
  CLASSIFIER_VERSION,
  PATTERN_COURSES,
  buildCoachPatterns,
  classificationFromRow,
  classificationRow,
  classifyError,
  describePattern,
  errorInputFromRow,
  summarizePatterns,
  timesLabel
};
