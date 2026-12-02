// GENERADO por scripts/build-functions.ts desde shared/ (npm run functions:build). No editar.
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
function words(raw, target) {
  const text = canonicalForm(raw);
  if (!text) return [];
  const ws = text.split(" ").flatMap((w) => (NO_APOSTROPHE[w] ?? w).split(" "));
  if (target === "it" || target === "fr") {
    return ws.flatMap((w) => {
      const m = /^(\p{L}{1,5}')(\p{L}.*)$/u.exec(w);
      return m ? [m[1], m[2]] : [w];
    });
  }
  return ws;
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
var hasRulePack = (course) => course in RULE_PACKS;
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
function retagged(tags, input) {
  const pack = RULE_PACKS[`${input.target}<${input.source}`];
  return pack?.retag ? tags.map((t) => pack.retag(t, input)) : tags;
}
function classifyPairs(input) {
  const correct = new Map((input.pairs ?? []).map((p) => [p.left, p.right]));
  const chosen = input.response.kind === "pairs" ? input.response.value : [];
  const wrong = chosen.filter((p) => correct.has(p.left) && correct.get(p.left) !== p.right);
  const tags = [];
  const done = /* @__PURE__ */ new Set();
  for (const p of wrong) {
    if (done.has(p.left)) continue;
    const other = wrong.find((q6) => q6.left !== p.left && correct.get(q6.left) === p.right);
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
  return { tags: retagged(tags, input).slice(0, MAX_TAGS), givenText: "", expectedText: "" };
}
function classifyMeaning(input, chosen) {
  const word = input.stimulus ?? "";
  return {
    tags: retagged(
      [
        {
          pattern: "vocab_meaning",
          given: chosen,
          expected: input.expected,
          pair: [word, chosen],
          confidence: "high"
        }
      ],
      input
    ),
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
  const given = words(texts.given, input.target);
  const expected = words(texts.expected, input.target);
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
  const whole = pack?.wholeAnswer?.(ctx);
  if (whole && whole.length > 0) return { tags: whole.slice(0, MAX_TAGS), ...base };
  const ignored = pack?.ignore?.(ctx);
  if (ignored) return { tags: [], ignored, ...base };
  if (input.response.kind !== "option") {
    const near = ops.filter(
      (o) => o.op === "eq" || o.op === "sub" && looksLikeTypo(o.given, o.expected)
    ).length;
    if (near < Math.ceil(expected.length * 0.4)) {
      return { tags: [], ignored: "off_target", ...base };
    }
    const missing = ops.filter((o) => o.op === "del").length;
    if (expected.length >= 3 && missing * 2 >= expected.length) {
      return { tags: [], ignored: "off_target", ...base };
    }
    const last = ops.filter((o) => o.op !== "ins").at(-1);
    if (last?.op === "sub" && last.at === expected.length - 1 && last.given.length * 2 <= last.expected.length && last.expected.startsWith(last.given)) {
      return { tags: [], ignored: "not_an_answer", ...base };
    }
  }
  if (input.type === "listen_choice" && input.response.kind === "option" && expected.length > 1) {
    return {
      tags: [
        {
          pattern: "sound_alike",
          given: texts.given,
          expected: texts.expected,
          pair: [texts.given, texts.expected],
          confidence: "high"
        }
      ],
      ...base
    };
  }
  const fromPack = pack?.classify(ctx) ?? { tags: [], used: /* @__PURE__ */ new Set() };
  const tags = [...fromPack.tags];
  tags.push(...retagged(genericTags(ctx, fromPack.used), input));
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

// shared/errorPatternsEnglish.ts
var isParticiple = (w) => IRREGULAR_PARTICIPLES.has(w) || w.length > 4 && w.endsWith("ed");
var isPast = (w) => IRREGULAR_PASTS.has(w) || w.length > 4 && w.endsWith("ed");
var AUXILIARIES = /* @__PURE__ */ new Set(["have", "has", "had"]);
var perfectAt = (expected, at) => expected.slice(Math.max(0, at - 3), at).some((w) => AUXILIARIES.has(w));
var hasPerfect = (expected) => expected.some((w, i) => isParticiple(w) && perfectAt(expected, i));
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
function classify(l1, ctx) {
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
      if (l1.falseFriends[g]?.right.includes(e)) {
        tag(o, { pattern: "en.false_friend", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if (l1.leak.has(g)) {
        tag(o, { pattern: "en.l1_leak", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if (g === "a" && e === "an" || g === "an" && e === "a") {
        tag(o, { pattern: "en.a_an", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
    } else if (o.op === "ins") {
      if (l1.leak.has(o.given)) {
        tag(o, { pattern: "en.l1_leak", given: o.given, expected: "", confidence: "high" });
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
var englishRulePack = (l1) => ({
  classify: (ctx) => classify(l1, ctx),
  possiblyValid
});

// shared/errorPatternsEnEs.ts
var FALSE_FRIENDS = {
  large: { right: ["long"], word: "largo" },
  actually: { right: ["currently", "now", "nowadays"], word: "actualmente" },
  embarrassed: { right: ["pregnant"], word: "embarazada" },
  assist: { right: ["attend", "go"], word: "asistir" },
  realize: { right: ["carry", "do", "make"], word: "realizar" },
  sensible: { right: ["sensitive"], word: "sensible" },
  library: { right: ["bookstore", "bookshop"], word: "librería" },
  carpet: { right: ["folder"], word: "carpeta" },
  exit: { right: ["success"], word: "éxito" },
  career: { right: ["degree", "race"], word: "carrera" },
  lecture: { right: ["reading"], word: "lectura" },
  constipated: { right: ["cold"], word: "constipado" },
  introduce: { right: ["insert", "put"], word: "introducir" },
  discussion: { right: ["argument", "fight"], word: "discusión" },
  fabric: { right: ["factory"], word: "fábrica" },
  parents: { right: ["relatives"], word: "parientes" },
  eventually: { right: ["possibly", "maybe"], word: "eventualmente" },
  compromise: { right: ["commitment"], word: "compromiso" },
  notice: { right: ["news"], word: "noticia" },
  attend: { right: ["help", "serve"], word: "atender" },
  sympathetic: { right: ["friendly", "nice"], word: "simpático" },
  receipt: { right: ["recipe"], word: "receta" },
  remember: { right: ["remind"], word: "recordar" },
  costume: { right: ["custom", "habit"], word: "costumbre" },
  pretend: { right: ["intend", "plan"], word: "pretender" }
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
registerRulePack("en", "es", englishRulePack({ falseFriends: FALSE_FRIENDS, leak: SPANISH_ONLY }));
var falseFriendSource = (word) => FALSE_FRIENDS[word]?.word ?? null;

// shared/errorPatternsItEs.ts
var IT_CONJUGATIONS = {
  essere: ["sono", "sei", "è", "siamo", "siete", "sono"],
  avere: ["ho", "hai", "ha", "abbiamo", "avete", "hanno"],
  fare: ["faccio", "fai", "fa", "facciamo", "fate", "fanno"],
  andare: ["vado", "vai", "va", "andiamo", "andate", "vanno"],
  stare: ["sto", "stai", "sta", "stiamo", "state", "stanno"],
  venire: ["vengo", "vieni", "viene", "veniamo", "venite", "vengono"],
  potere: ["posso", "puoi", "può", "possiamo", "potete", "possono"],
  volere: ["voglio", "vuoi", "vuole", "vogliamo", "volete", "vogliono"],
  dovere: ["devo", "devi", "deve", "dobbiamo", "dovete", "devono"],
  sapere: ["so", "sai", "sa", "sappiamo", "sapete", "sanno"],
  dire: ["dico", "dici", "dice", "diciamo", "dite", "dicono"],
  uscire: ["esco", "esci", "esce", "usciamo", "uscite", "escono"],
  bere: ["bevo", "bevi", "beve", "beviamo", "bevete", "bevono"],
  dare: ["do", "dai", "dà", "diamo", "date", "danno"]
};
var PERSONS = ["io", "tu", "lui/lei", "noi", "voi", "loro"];
var lemmasOf = (w) => Object.entries(IT_CONJUGATIONS).filter(([, forms]) => forms.includes(w)).map(([lemma]) => lemma);
function conjugationOf(...forms) {
  for (const f of forms) {
    const [lemma] = lemmasOf(f.toLowerCase());
    if (lemma) return IT_CONJUGATIONS[lemma].map((x, i) => `${PERSONS[i]} ${x}`).join(" · ");
  }
  return null;
}
var ESSERE = new Set(IT_CONJUGATIONS.essere);
var AVERE = new Set(IT_CONJUGATIONS.avere);
var AUX = /* @__PURE__ */ new Set([...ESSERE, ...AVERE]);
var IRREGULAR_PARTICIPLES2 = {
  fatto: "fare",
  preso: "prendere",
  visto: "vedere",
  letto: "leggere",
  scritto: "scrivere",
  detto: "dire",
  messo: "mettere",
  stato: "essere",
  venuto: "venire",
  aperto: "aprire",
  chiuso: "chiudere",
  bevuto: "bere",
  nato: "nascere",
  morto: "morire",
  rimasto: "rimanere",
  chiesto: "chiedere",
  risposto: "rispondere",
  perso: "perdere",
  scelto: "scegliere",
  vinto: "vincere",
  corso: "correre",
  speso: "spendere",
  offerto: "offrire",
  deciso: "decidere",
  conosciuto: "conoscere",
  vissuto: "vivere",
  piaciuto: "piacere",
  sceso: "scendere",
  acceso: "accendere",
  tradotto: "tradurre"
};
var IRREGULAR_STEMS = {
  fare: IT_CONJUGATIONS.fare,
  bere: IT_CONJUGATIONS.bere,
  dire: IT_CONJUGATIONS.dire,
  venire: IT_CONJUGATIONS.venire,
  essere: IT_CONJUGATIONS.essere,
  prendere: ["prendo", "prendi", "prende", "prendiamo", "prendete", "prendono"],
  vedere: ["vedo", "vedi", "vede", "vediamo", "vedete", "vedono"],
  leggere: ["leggo", "leggi", "legge", "leggiamo", "leggete", "leggono"],
  scrivere: ["scrivo", "scrivi", "scrive", "scriviamo", "scrivete", "scrivono"],
  mettere: ["metto", "metti", "mette", "mettiamo", "mettete", "mettono"],
  aprire: ["apro", "apri", "apre", "apriamo", "aprite", "aprono"],
  chiudere: ["chiudo", "chiudi", "chiude", "chiudiamo", "chiudete", "chiudono"],
  nascere: ["nasco", "nasci", "nasce", "nasciamo", "nascete", "nascono"],
  rimanere: ["rimango", "rimani", "rimane", "rimaniamo", "rimanete", "rimangono"],
  chiedere: ["chiedo", "chiedi", "chiede", "chiediamo", "chiedete", "chiedono"],
  rispondere: ["rispondo", "rispondi", "risponde", "rispondiamo", "rispondete", "rispondono"],
  perdere: ["perdo", "perdi", "perde", "perdiamo", "perdete", "perdono"],
  scegliere: ["scelgo", "scegli", "sceglie", "scegliamo", "scegliete", "scelgono"],
  vincere: ["vinco", "vinci", "vince", "vinciamo", "vincete", "vincono"],
  correre: ["corro", "corri", "corre", "corriamo", "correte", "corrono"],
  spendere: ["spendo", "spendi", "spende", "spendiamo", "spendete", "spendono"],
  decidere: ["decido", "decidi", "decide", "decidiamo", "decidete", "decidono"],
  conoscere: ["conosco", "conosci", "conosce", "conosciamo", "conoscete", "conoscono"],
  vivere: ["vivo", "vivi", "vive", "viviamo", "vivete", "vivono"]
};
var participleBase = (w) => /[oaie]$/.test(w) ? `${w.slice(0, -1)}o` : w;
function participleLemma(w) {
  const base = participleBase(w);
  if (IRREGULAR_PARTICIPLES2[base]) return IRREGULAR_PARTICIPLES2[base];
  const m = /^(\p{L}{2,})(at|ut|it)o$/u.exec(base);
  if (!m || base.length < 5) return null;
  return `${m[1]}${m[2] === "at" ? "are" : m[2] === "ut" ? "ere" : "ire"}`;
}
var isParticiple2 = (w) => participleLemma(w) !== null;
function sameVerbAsParticiple(g, e) {
  const lemma = participleLemma(e);
  if (!lemma) return false;
  if (IRREGULAR_STEMS[lemma]?.includes(g)) return true;
  if (lemma === participleLemma(g)) return true;
  const stem = lemma.slice(0, -3);
  return stem.length >= 3 && g.startsWith(stem) && g !== e;
}
var REGULAR_ENDINGS = [
  ["o", "i", "a", "iamo", "ate", "ano"],
  ["o", "i", "e", "iamo", "ete", "ono"],
  ["o", "i", "e", "iamo", "ite", "ono"]
];
function regularPersons(g, e) {
  for (const ends of REGULAR_ENDINGS) {
    for (const a of ends) {
      for (const b of ends) {
        if (a === b || !g.endsWith(a) || !e.endsWith(b)) continue;
        const stem = g.slice(0, -a.length);
        if (stem.length >= 3 && stem === e.slice(0, -b.length)) return true;
      }
    }
  }
  return false;
}
var SUBJECTS = /* @__PURE__ */ new Set(["io", "tu", "lui", "lei", "noi", "voi", "loro"]);
function otherPerson(g, e, before) {
  const lemmas2 = lemmasOf(e);
  if (lemmas2.some((l) => IT_CONJUGATIONS[l].includes(g))) return true;
  return before !== void 0 && SUBJECTS.has(before) && regularPersons(g, e);
}
var SPANISH_ONLY2 = /* @__PURE__ */ new Set([
  "y",
  "vos",
  "usted",
  "yo",
  "él",
  "ella",
  "ellos",
  "nosotros",
  "muy",
  "bueno",
  "buena",
  "buenos",
  "buenas",
  "gracias",
  "hola",
  "adiós",
  "el",
  "los",
  "las",
  "es",
  "soy",
  "eres",
  "estoy",
  "está",
  "están",
  "que",
  "qué",
  "por",
  "pero",
  "también",
  "cuando",
  "donde",
  "dónde",
  "cómo",
  "como",
  "hasta",
  "mucho",
  "muchas",
  "señor",
  "señora",
  "hermano",
  "hermana",
  "ayer",
  "hoy",
  "mañana",
  "noches",
  "días",
  "tengo",
  "tiene",
  "nada",
  "de",
  "mis",
  "tus"
]);
var EXPRESSIONS = [
  "ciao",
  "buongiorno",
  "buonasera",
  "buonanotte",
  "arrivederci",
  "a presto",
  "a dopo",
  "a domani",
  "prego",
  "grazie",
  "piacere",
  "scusa",
  "scusi",
  "per favore",
  "salve"
];
var EXPRESSION_WORDS = EXPRESSIONS.map((e) => e.split(" "));
function expressionOf(ws) {
  const joined = ws.join(" ");
  let best = null;
  let bestDistance = Infinity;
  for (const expr of EXPRESSION_WORDS) {
    const e = expr.join(" ");
    if (joined === e) return e;
    if (looksLikeTypo(joined.replace(/ /g, ""), e.replace(/ /g, ""))) {
      const d = editDistance(joined, e);
      if (d < bestDistance) {
        best = e;
        bestDistance = d;
      }
    }
  }
  return best;
}
var IT_FALSE_FRIENDS = {
  salire: { means: "subir", looksLike: "salir", right: ["uscire"] },
  salgo: { means: "subo", looksLike: "salgo", right: ["esco"] },
  sale: { means: "sube", looksLike: "sale", right: ["esce"] },
  guardare: { means: "mirar", looksLike: "guardar", right: ["tenere", "conservare", "mettere"] },
  burro: { means: "mantequilla", looksLike: "burro", right: ["asino"] },
  caldo: { means: "calor, caliente", looksLike: "caldo", right: ["brodo"] },
  camera: { means: "habitación", looksLike: "cámara", right: ["macchina fotografica"] },
  largo: { means: "ancho", looksLike: "largo", right: ["lungo", "lunga"] },
  subito: { means: "enseguida", looksLike: "súbito" },
  aceto: { means: "vinagre", looksLike: "aceite", right: ["olio"] },
  gamba: { means: "pierna", looksLike: "gamba" },
  topo: { means: "ratón", looksLike: "topo", right: ["talpa"] },
  imbarazzata: { means: "avergonzada", looksLike: "embarazada", right: ["incinta"] },
  brutto: { means: "feo", looksLike: "bruto" },
  tasca: { means: "bolsillo", looksLike: "tasca" },
  esposto: { means: "expuesto", looksLike: "esposo", right: ["marito"] },
  lampo: { means: "relámpago", looksLike: "lámpara", right: ["lampada"] }
};
function doubled(g, e) {
  let out = g;
  for (let i = 0; i < out.length; i++) {
    const c = out[i];
    if (!/[bcdfglmnpqrstvz]/.test(c) || out[i + 1] === c) continue;
    const candidate = `${out.slice(0, i + 1)}${c}${out.slice(i + 1)}`;
    if (editDistance(candidate, e) < editDistance(out, e)) out = candidate;
  }
  return out;
}
function bv(g, e) {
  let out = g;
  for (let i = 0; i < out.length; i++) {
    const c = out[i];
    if (c !== "b" && c !== "v") continue;
    const candidate = `${out.slice(0, i)}${c === "b" ? "v" : "b"}${out.slice(i + 1)}`;
    if (editDistance(candidate, e) < editDistance(out, e)) out = candidate;
  }
  return out;
}
var HABITS = [
  // Diptongo del español: bueno → buono, nuevo → nuovo.
  { pattern: "it.spanish_leak", fix: (g) => g.replace(/ue/g, "uo") },
  // «chi/che» del español por «ci/ce» (arrivederchi), y «que/qui/ke/ki» por «che/chi» (perqué).
  {
    pattern: "it.spelling_c",
    fix: (g, e) => {
      const soft = g.replace(/ch([ie])/g, "c$1");
      const hard = g.replace(/(?:qu|k)([ieéè])/g, "ch$1");
      return editDistance(soft, e) <= editDistance(hard, e) ? soft : hard;
    }
  },
  { pattern: "it.spelling_bv", fix: bv },
  { pattern: "it.double_consonant", fix: doubled },
  // ñ y «ni» por «gn» (spañolo), «li»/«ll» por «gli» (familia, fillo).
  {
    pattern: "it.spelling_gn_gli",
    fix: (g) => g.replace(/ñ/g, "gn").replace(/(?<!g)ni(?=[aeiou])/g, "gn").replace(/(?<!g)l{1,2}i?(?=[aeiou])/g, (m) => m === "l" ? m : "gli")
  }
];
function spellingHabits(g, e) {
  let current = g;
  const patterns = [];
  for (const h of HABITS) {
    const next = h.fix(current, e);
    if (next !== current && editDistance(next, e) < editDistance(current, e)) {
      patterns.push(h.pattern);
      current = next;
    }
  }
  if (patterns.length === 0) return null;
  const left = editDistance(current, e);
  return left <= (e.length >= 8 ? 2 : 1) ? { patterns, exact: left === 0 } : null;
}
var GENDER_ARTICLES = /* @__PURE__ */ new Set([
  "il|la",
  "lo|la",
  "un|una",
  "uno|una",
  "i|le",
  "gli|le",
  "del|della",
  "al|alla",
  "nel|nella",
  "dal|dalla",
  "sul|sulla",
  "l'|la",
  "un'|un",
  "un'|uno"
]);
var FORM_ARTICLES = /* @__PURE__ */ new Set([
  "il|lo",
  "il|l'",
  "lo|l'",
  "la|l'",
  "i|gli",
  "un|uno",
  "una|un'",
  "del|dello",
  "dei|degli",
  "al|allo",
  "ai|agli",
  "nel|nello",
  "nei|negli"
]);
var pairIn = (set, a, b) => set.has(`${a}|${b}`) || set.has(`${b}|${a}`);
var DETERMINERS = /* @__PURE__ */ new Set([
  "il",
  "lo",
  "la",
  "l'",
  "i",
  "gli",
  "le",
  "un",
  "uno",
  "una",
  "un'",
  "questo",
  "questa",
  "quel",
  "quella",
  "molto",
  "molta",
  "tanto",
  "tanta"
]);
function genderSwap(g, e) {
  if (g.length < 3 || e.length < 3) return false;
  const swap = { o: "a", a: "o", i: "e", e: "i" };
  if (g.slice(0, -1) === e.slice(0, -1) && swap[g.at(-1)] === e.at(-1)) return true;
  return e === `${g.slice(0, -1)}essa` || g === `${e.slice(0, -1)}essa`;
}
var POSSESSIVES = /* @__PURE__ */ new Set([
  "mio",
  "mia",
  "miei",
  "mie",
  "tuo",
  "tua",
  "tuoi",
  "tue",
  "suo",
  "sua",
  "suoi",
  "sue",
  "nostro",
  "nostra",
  "nostri",
  "nostre",
  "vostro",
  "vostra",
  "vostri",
  "vostre"
]);
var FAMILY = /* @__PURE__ */ new Set([
  "madre",
  "padre",
  "sorella",
  "fratello",
  "figlio",
  "figlia",
  "marito",
  "moglie",
  "nonno",
  "nonna",
  "zio",
  "zia",
  "cugino",
  "cugina"
]);
var ARTICLES2 = /* @__PURE__ */ new Set(["il", "lo", "la", "l'", "i", "gli", "le"]);
var PASSATO = /^(ho|hai|ha|abbiamo|avete|hanno|sono|sei|è|siamo|siete)\s+(\p{L}+)$/u;
function classify2(ctx) {
  const tags = [];
  const used = /* @__PURE__ */ new Set();
  const tag = (op, t) => {
    tags.push(t);
    used.add(op);
  };
  const choice = ctx.input.response.kind === "option";
  const { expected, given, ops } = ctx;
  const r = ctx.input.response;
  if (r.kind === "option") {
    const want = words(ctx.input.expected).join(" ");
    const chose = words(r.value).join(" ");
    if (PASSATO.test(want) && !PASSATO.test(chose)) {
      for (const o of ops) if (o.op !== "eq") used.add(o);
      return {
        tags: [
          {
            pattern: "it.passato",
            given: chose,
            expected: want,
            pair: [chose, want],
            confidence: "high"
          }
        ],
        used
      };
    }
  }
  for (const [k, o] of ops.entries()) {
    if (used.has(o)) continue;
    if (o.op === "sub") {
      const { given: g, expected: e } = o;
      const pair = [g, e];
      const before = expected[o.at - 1];
      const after = expected[o.at + 1];
      if (g === "lui" && e === "lei" || g === "lei" && e === "lui") {
        tag(o, { pattern: "it.lui_lei", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if (otherPerson(g, e, before)) {
        tag(o, { pattern: "it.verb_person", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if ((ESSERE.has(g) && AVERE.has(e) || AVERE.has(g) && ESSERE.has(e)) && after !== void 0 && isParticiple2(after)) {
        tag(o, { pattern: "it.aux_choice", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      const auxBefore = ops.slice(Math.max(0, k - 2), k).some((p) => p.op === "eq" && AUX.has(p.expected));
      if (auxBefore && isParticiple2(e) && !isParticiple2(g) && sameVerbAsParticiple(g, e)) {
        tag(o, { pattern: "it.participle", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      const ff = IT_FALSE_FRIENDS[g];
      if (ff?.right?.includes(e)) {
        tag(o, {
          pattern: "it.false_friend",
          given: g,
          expected: e,
          pair: [g, ff.looksLike],
          confidence: "high"
        });
        continue;
      }
      if (SPANISH_ONLY2.has(g)) {
        tag(o, { pattern: "it.spanish_leak", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if (pairIn(FORM_ARTICLES, g, e)) {
        tag(o, { pattern: "it.article_form", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if (pairIn(GENDER_ARTICLES, g, e) || genderSwap(g, e) && before !== void 0 && (DETERMINERS.has(before) || ESSERE.has(before) || POSSESSIVES.has(before))) {
        tag(o, { pattern: "it.gender", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if (!choice) {
        const habits = spellingHabits(g, e);
        if (habits) {
          for (const pattern of habits.patterns) {
            tags.push({
              pattern,
              given: g,
              expected: e,
              pair,
              confidence: habits.exact ? "high" : "medium"
            });
          }
          used.add(o);
          continue;
        }
      }
    } else if (o.op === "del") {
      const next = ops[k + 1];
      if (AUX.has(o.expected) && next?.op === "eq" && isParticiple2(next.expected)) {
        tag(o, { pattern: "it.aux_missing", given: "", expected: o.expected, confidence: "high" });
        continue;
      }
      const following = expected[o.at + 1];
      const noun = expected[o.at + 2];
      if (ARTICLES2.has(o.expected) && following !== void 0 && POSSESSIVES.has(following) && !(noun !== void 0 && FAMILY.has(noun))) {
        tag(o, {
          pattern: "it.possessive_article",
          given: "",
          expected: o.expected,
          confidence: "high"
        });
        continue;
      }
    } else if (o.op === "ins") {
      if (SPANISH_ONLY2.has(o.given)) {
        tag(o, { pattern: "it.spanish_leak", given: o.given, expected: "", confidence: "high" });
        continue;
      }
      const i = given.indexOf(o.given);
      if (ARTICLES2.has(o.given) && POSSESSIVES.has(given[i + 1] ?? "") && FAMILY.has(given[i + 2] ?? "")) {
        tag(o, {
          pattern: "it.possessive_article",
          given: o.given,
          expected: "",
          confidence: "high"
        });
      }
    }
  }
  return { tags, used };
}
function wholeAnswer(ctx) {
  if (ctx.input.response.kind !== "text") return null;
  const wrote = expressionOf(ctx.given);
  const wanted = expressionOf(ctx.expected);
  if (!wrote || !wanted || wrote === wanted) return null;
  return [
    {
      pattern: "confusion",
      given: wrote,
      expected: wanted,
      pair: [wrote, wanted],
      confidence: ctx.given.join(" ") === wrote ? "high" : "medium"
    }
  ];
}
function retag(t) {
  if (t.pattern === "vocab_meaning" && t.pair) {
    const word = t.pair[0].toLowerCase().trim();
    const chosen = t.pair[1];
    if (word === "lei" && /^él$/i.test(chosen) || word === "lui" && /^ella$/i.test(chosen)) {
      return { ...t, pattern: "it.lui_lei" };
    }
    if (PASSATO.test(word)) return { ...t, pattern: "it.passato" };
    if (lemmasOf(word).length > 0) return { ...t, pattern: "it.verb_person" };
    const ff = IT_FALSE_FRIENDS[word];
    if (ff && words(chosen).join(" ") === words(ff.looksLike).join(" ")) {
      return { ...t, pattern: "it.false_friend" };
    }
  }
  if (t.pattern === "confusion" && t.pair) {
    const [a, b] = t.pair;
    if (a === "lui" && b === "lei" || a === "lei" && b === "lui") {
      return { ...t, pattern: "it.lui_lei" };
    }
    if (otherPerson(a, b)) return { ...t, pattern: "it.verb_person" };
  }
  return t;
}
registerRulePack("it", "es", { classify: classify2, wholeAnswer, retag });

// shared/errorPatternsFrEs.ts
var FR_CONJUGATIONS = {
  être: ["suis", "es", "est", "sommes", "êtes", "sont"],
  avoir: ["ai", "as", "a", "avons", "avez", "ont"],
  aller: ["vais", "vas", "va", "allons", "allez", "vont"],
  faire: ["fais", "fais", "fait", "faisons", "faites", "font"],
  pouvoir: ["peux", "peux", "peut", "pouvons", "pouvez", "peuvent"],
  vouloir: ["veux", "veux", "veut", "voulons", "voulez", "veulent"],
  prendre: ["prends", "prends", "prend", "prenons", "prenez", "prennent"],
  venir: ["viens", "viens", "vient", "venons", "venez", "viennent"],
  devoir: ["dois", "dois", "doit", "devons", "devez", "doivent"],
  savoir: ["sais", "sais", "sait", "savons", "savez", "savent"],
  dire: ["dis", "dis", "dit", "disons", "dites", "disent"],
  lire: ["lis", "lis", "lit", "lisons", "lisez", "lisent"],
  écrire: ["écris", "écris", "écrit", "écrivons", "écrivez", "écrivent"],
  boire: ["bois", "bois", "boit", "buvons", "buvez", "boivent"],
  voir: ["vois", "vois", "voit", "voyons", "voyez", "voient"],
  sortir: ["sors", "sors", "sort", "sortons", "sortez", "sortent"],
  partir: ["pars", "pars", "part", "partons", "partez", "partent"],
  ouvrir: ["ouvre", "ouvres", "ouvre", "ouvrons", "ouvrez", "ouvrent"],
  mettre: ["mets", "mets", "met", "mettons", "mettez", "mettent"]
};
var PERSONS2 = ["je", "tu", "il/elle", "nous", "vous", "ils/elles"];
var lemmasOf2 = (w) => Object.entries(FR_CONJUGATIONS).filter(([, forms]) => forms.includes(w)).map(([lemma]) => lemma);
function frConjugationOf(...forms) {
  for (const f of forms) {
    const [lemma] = lemmasOf2(f.toLowerCase());
    if (lemma) {
      return FR_CONJUGATIONS[lemma].map(
        (x, i) => i === 0 && /^[aeiouéèêh]/.test(x) ? `j’${x}` : `${PERSONS2[i]} ${x}`
      ).join(" · ");
    }
  }
  return null;
}
var ETRE = new Set(FR_CONJUGATIONS["être"]);
var AVOIR = new Set(FR_CONJUGATIONS.avoir);
var AUX2 = /* @__PURE__ */ new Set([...ETRE, ...AVOIR]);
var IRREGULAR_PARTICIPLES3 = {
  été: "être",
  eu: "avoir",
  fait: "faire",
  pris: "prendre",
  appris: "apprendre",
  compris: "comprendre",
  mis: "mettre",
  dit: "dire",
  écrit: "écrire",
  lu: "lire",
  vu: "voir",
  bu: "boire",
  su: "savoir",
  pu: "pouvoir",
  voulu: "vouloir",
  dû: "devoir",
  venu: "venir",
  né: "naître",
  mort: "mourir",
  ouvert: "ouvrir",
  offert: "offrir",
  reçu: "recevoir",
  connu: "connaître",
  vécu: "vivre",
  tenu: "tenir",
  sorti: "sortir",
  parti: "partir",
  dormi: "dormir",
  fini: "finir",
  choisi: "choisir"
};
var IRREGULAR_STEMS2 = {
  ...FR_CONJUGATIONS,
  ouvrir: [...FR_CONJUGATIONS.ouvrir, "ouvrir"],
  dormir: ["dors", "dort", "dormons", "dormez", "dorment", "dormir"],
  finir: ["finis", "finit", "finissons", "finissez", "finissent", "finir"],
  choisir: ["choisis", "choisit", "choisissons", "choisissez", "choisissent", "choisir"]
};
var participleBase2 = (w) => w.replace(/(e?s|e)$/, "");
function participleLemma2(w) {
  for (const base of [w, participleBase2(w)]) {
    if (IRREGULAR_PARTICIPLES3[base]) return IRREGULAR_PARTICIPLES3[base];
    if (base.length >= 3 && base.endsWith("é")) return `${base.slice(0, -1)}er`;
  }
  return null;
}
var isParticiple3 = (w) => participleLemma2(w) !== null;
function sameVerbAsParticiple2(g, e) {
  const lemma = participleLemma2(e);
  if (!lemma || g === e) return false;
  if (g === lemma || IRREGULAR_STEMS2[lemma]?.includes(g)) return true;
  const stem = lemma.slice(0, -2);
  return stem.length >= 3 && g.startsWith(stem) && !isParticiple3(g);
}
var ER_ENDINGS = ["e", "es", "e", "ons", "ez", "ent"];
var SUBJECTS2 = /* @__PURE__ */ new Set(["je", "j'", "tu", "il", "elle", "on", "nous", "vous", "ils", "elles"]);
function regularPersons2(g, e) {
  for (const a of ER_ENDINGS) {
    for (const b of ER_ENDINGS) {
      if (a === b || !g.endsWith(a) || !e.endsWith(b)) continue;
      const stem = g.slice(0, -a.length);
      if (stem.length >= 3 && stem === e.slice(0, -b.length)) return true;
    }
  }
  return false;
}
function otherPerson2(g, e, before) {
  if (lemmasOf2(e).some((l) => FR_CONJUGATIONS[l].includes(g) && g !== e)) return true;
  return before !== void 0 && SUBJECTS2.has(before) && regularPersons2(g, e);
}
function eEr(g, e) {
  const stem = (w) => /^(.{2,})(?:er|ée?s?|ez)$/.exec(w)?.[1] ?? null;
  const sg = stem(g);
  return sg !== null && sg === stem(e) && g !== e && (g.endsWith("er") || e.endsWith("er"));
}
var SPANISH_ONLY3 = /* @__PURE__ */ new Set([
  "y",
  "es",
  "el",
  "los",
  "las",
  "del",
  "al",
  "una",
  "uno",
  "muy",
  "pero",
  "con",
  "por",
  "para",
  "yo",
  "soy",
  "eres",
  "estoy",
  "está",
  "no",
  "gracias",
  "hola",
  "señor",
  "señora",
  "buenos",
  "buenas",
  "días",
  "noches",
  "adiós",
  "también",
  "cuando",
  "donde",
  "porque",
  "como",
  "mucho",
  "hasta",
  "mi",
  "mis"
]);
var FR_FALSE_FRIENDS = {
  large: { means: "ancho", looksLike: "largo", right: ["long", "longue", "longs", "longues"] },
  entendre: { means: "oír", looksLike: "entender", right: ["comprendre"] },
  entends: { means: "oigo", looksLike: "entiendo", right: ["comprends"] },
  entend: { means: "oye", looksLike: "entiende", right: ["comprend"] },
  attendre: { means: "esperar", looksLike: "atender", right: ["servir"] },
  quitter: { means: "dejar, irse de", looksLike: "quitar", right: ["enlever", "retirer"] },
  quitte: { means: "dejo, me voy de", looksLike: "quito", right: ["enlève", "retire"] },
  rester: { means: "quedarse", looksLike: "restar", right: ["soustraire"] },
  embarrassée: { means: "avergonzada", looksLike: "embarazada", right: ["enceinte"] },
  constipé: { means: "estreñido", looksLike: "constipado", right: ["enrhumé"] },
  salir: { means: "ensuciar", looksLike: "salir", right: ["sortir"] },
  salis: { means: "ensucio", looksLike: "salgo", right: ["sors"] },
  molester: { means: "maltratar", looksLike: "molestar", right: ["déranger", "embêter"] },
  tirer: { means: "jalar, disparar", looksLike: "tirar", right: ["jeter"] }
};
var FR_EXPRESSIONS = [
  "bonjour",
  "bonsoir",
  "bonne nuit",
  "salut",
  "au revoir",
  "à bientôt",
  "à demain",
  "à plus tard",
  "merci",
  "de rien",
  "s'il vous plaît",
  "s'il te plaît",
  "pardon",
  "excusez-moi",
  "enchanté",
  "enchantée",
  "bienvenue"
];
var EXPRESSION_WORDS2 = FR_EXPRESSIONS.map((e) => words(e, "fr"));
function findExpression(ws, fuzzy) {
  let best = null;
  EXPRESSION_WORDS2.forEach((expr, k) => {
    for (let i = 0; i + expr.length <= ws.length; i++) {
      const chunk = ws.slice(i, i + expr.length).join("");
      const target = expr.join("");
      const exact = chunk === target;
      if (!exact && !(fuzzy && looksLikeTypo(chunk, target))) continue;
      const d = exact ? 0 : editDistance(chunk, target);
      if (!best || expr.length > best.len || expr.length === best.len && d < best.d) {
        best = { expr: FR_EXPRESSIONS[k], start: i, len: expr.length, d };
      }
    }
  });
  return best;
}
var withoutAccents = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").normalize("NFC");
function spanishSounds(g, e) {
  let out = g.replace(/ñ/g, "gn");
  if (editDistance(out.replace(/ua/g, "oi"), e) < editDistance(out, e))
    out = out.replace(/ua/g, "oi");
  for (let i = 0; i < out.length; i++) {
    if (out[i] !== "u" || out[i - 1] === "o") continue;
    const candidate = `${out.slice(0, i)}o${out.slice(i)}`;
    if (editDistance(candidate, e) < editDistance(out, e)) out = candidate;
  }
  return out;
}
var GENDER_PAIRS = /* @__PURE__ */ new Set([
  "le|la",
  "un|une",
  "mon|ma",
  "ton|ta",
  "son|sa",
  "ce|cette",
  "au|à la",
  "du|de la"
]);
var pairIn2 = (set, a, b) => set.has(`${a}|${b}`) || set.has(`${b}|${a}`);
var ELIDED = {
  "l'": ["le", "la"],
  "j'": ["je"],
  "d'": ["de"],
  "n'": ["ne"],
  "qu'": ["que"],
  "m'": ["me"],
  "t'": ["te"],
  "s'": ["se", "si"],
  "c'": ["ce"]
};
var CONTRACTIONS2 = [
  { parts: ["à", "le"], into: "au" },
  { parts: ["a", "le"], into: "au" },
  { parts: ["à", "les"], into: "aux" },
  { parts: ["a", "les"], into: "aux" },
  { parts: ["de", "le"], into: "du" },
  { parts: ["de", "les"], into: "des" }
];
var DETERMINERS2 = /* @__PURE__ */ new Set([
  "le",
  "la",
  "l'",
  "un",
  "une",
  "mon",
  "ma",
  "ton",
  "ta",
  "son",
  "sa",
  "ce",
  "cette",
  "très"
]);
function genderSwap2(g, e) {
  if (g.length < 3 || e.length < 3) return false;
  const pairs = [
    [/eux$/, "euse"],
    [/ien$/, "ienne"],
    [/er$/, "ère"],
    [/f$/, "ve"],
    [/on$/, "onne"]
  ];
  for (const [re, fem] of pairs) {
    if (re.test(g) && g.replace(re, fem) === e) return true;
    if (re.test(e) && e.replace(re, fem) === g) return true;
  }
  return `${g}e` === e || `${e}e` === g;
}
function classify3(ctx) {
  const tags = [];
  const used = /* @__PURE__ */ new Set();
  const tag = (op, t) => {
    tags.push(t);
    for (const o of Array.isArray(op) ? op : [op]) used.add(o);
  };
  const choice = ctx.input.response.kind === "option";
  const { expected, given, ops } = ctx;
  const nonEq = ops.filter((o) => o.op !== "eq");
  const touching = (ws) => nonEq.filter(
    (o) => o.op !== "del" && ws.has(o.given) || o.op !== "ins" && ws.has(o.expected)
  );
  const givenText = ` ${given.join(" ")} `;
  for (const c of CONTRACTIONS2) {
    const parts = c.parts.join(" ");
    if (givenText.includes(` ${parts} `) && expected.includes(c.into)) {
      const ops_ = touching(/* @__PURE__ */ new Set([...c.parts, c.into]));
      if (ops_.length > 0) {
        tag(ops_, {
          pattern: "fr.contraction",
          given: parts,
          expected: c.into,
          pair: [parts, c.into],
          confidence: "high"
        });
      }
    }
  }
  const negated = expected.includes("pas") && (expected.includes("ne") || expected.includes("n'"));
  if (negated && !given.includes("pas")) {
    const missingPas = ops.find((o) => o.op === "del" && o.expected === "pas" && !used.has(o));
    if (missingPas) {
      tag(missingPas, { pattern: "fr.negation", given: "", expected: "pas", confidence: "high" });
    }
  }
  for (const [k, o] of ops.entries()) {
    if (used.has(o)) continue;
    if (o.op === "sub") {
      const { given: g, expected: e } = o;
      const pair = [g, e];
      const before = expected[o.at - 1];
      const after = expected[o.at + 1];
      const auxBefore = ops.slice(Math.max(0, k - 2), k).some((p) => p.op === "eq" && AUX2.has(p.expected));
      if ((ETRE.has(g) && AVOIR.has(e) || AVOIR.has(g) && ETRE.has(e)) && after !== void 0 && isParticiple3(after)) {
        const prev = ops[k - 1];
        const subject = prev?.op === "sub" && pairIn2(/* @__PURE__ */ new Set(["j'|je"]), prev.given, prev.expected) ? [prev] : [];
        tag([...subject, o], {
          pattern: "fr.aux_choice",
          given: g,
          expected: e,
          pair,
          confidence: "high"
        });
        continue;
      }
      if (eEr(g, e)) {
        tag(o, { pattern: "fr.e_er", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if (auxBefore && isParticiple3(e) && !isParticiple3(g) && sameVerbAsParticiple2(g, e)) {
        tag(o, { pattern: "fr.participle", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if (otherPerson2(g, e, before)) {
        tag(o, { pattern: "fr.verb_person", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if (ELIDED[e]?.includes(g)) {
        tag(o, { pattern: "fr.elision", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      const ff = FR_FALSE_FRIENDS[g];
      if (ff?.right?.includes(e)) {
        tag(o, {
          pattern: "fr.false_friend",
          given: g,
          expected: e,
          pair: [g, ff.looksLike],
          confidence: "high"
        });
        continue;
      }
      if (SPANISH_ONLY3.has(g)) {
        tag(o, { pattern: "fr.spanish_leak", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if (pairIn2(GENDER_PAIRS, g, e) || genderSwap2(g, e) && before !== void 0 && (DETERMINERS2.has(before) || ETRE.has(before))) {
        tag(o, { pattern: "fr.gender", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if (withoutAccents(g) === withoutAccents(e)) {
        tag(o, { pattern: "fr.accent", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if (!choice) {
        const fixed = spanishSounds(g, e);
        if (fixed !== g && editDistance(fixed, e) <= (e.length >= 8 ? 1 : 0)) {
          tag(o, {
            pattern: "fr.spelling_sounds",
            given: g,
            expected: e,
            pair,
            confidence: fixed === e ? "high" : "medium"
          });
          continue;
        }
      }
    } else if (o.op === "del") {
      const rest = ops.slice(k + 1);
      const next = rest.find((p) => p.op !== "del");
      if (AUX2.has(o.expected) && next?.op === "eq" && isParticiple3(next.expected)) {
        const prev = ops[k - 1];
        const withSubject = prev?.op === "del" && prev.expected === "j'" ? [prev, o] : [o];
        tag(withSubject, {
          pattern: "fr.aux_missing",
          given: "",
          expected: o.expected,
          confidence: "high"
        });
      }
    } else if (o.op === "ins") {
      if (SPANISH_ONLY3.has(o.given)) {
        tag(o, { pattern: "fr.spanish_leak", given: o.given, expected: "", confidence: "high" });
      }
    }
  }
  return { tags, used };
}
function wholeAnswer2(ctx) {
  if (ctx.input.response.kind !== "text") return null;
  const wanted = findExpression(ctx.expected, false);
  const wrote = findExpression(ctx.given, true);
  if (!wanted || !wrote || wanted.expr === wrote.expr) return null;
  if (findExpressionIn(ctx.expected, wrote.expr)) return null;
  const exact = ctx.given.slice(wrote.start, wrote.start + wrote.len).join(" ") === wrote.expr;
  return [
    {
      pattern: "confusion",
      given: wrote.expr,
      expected: wanted.expr,
      pair: [wrote.expr, wanted.expr],
      confidence: exact ? "high" : "medium"
    }
  ];
}
var findExpressionIn = (ws, expr) => {
  const target = words(expr, "fr").join(" ");
  return ` ${ws.join(" ")} `.includes(` ${target} `);
};
function ignore(ctx) {
  if (ctx.input.response.kind !== "text") return null;
  const wanted = findExpression(ctx.expected, false);
  if (!wanted || wanted.len !== ctx.expected.length) return null;
  return findExpression(ctx.given, true) ? null : "off_target";
}
function retag2(t) {
  if (t.pattern === "vocab_meaning" && t.pair) {
    const word = t.pair[0].toLowerCase().trim();
    if (lemmasOf2(word).length > 0) return { ...t, pattern: "fr.verb_person" };
    const ff = FR_FALSE_FRIENDS[word];
    if (ff && words(t.pair[1]).join(" ") === words(ff.looksLike).join(" ")) {
      return { ...t, pattern: "fr.false_friend" };
    }
  }
  if (t.pattern === "confusion" && t.pair && otherPerson2(t.pair[0], t.pair[1])) {
    return { ...t, pattern: "fr.verb_person" };
  }
  return t;
}
registerRulePack("fr", "es", { classify: classify3, wholeAnswer: wholeAnswer2, ignore, retag: retag2 });

// shared/errorPatternsEsEn.ts
var withoutAccents2 = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").normalize("NFC");
var PERSONS3 = ["yo", "tú", "él/ella", "nosotros", "ellos/ellas"];
var ES_CONJUGATIONS = {
  "ser present": ["soy", "eres", "es", "somos", "son"],
  "estar present": ["estoy", "estás", "está", "estamos", "están"],
  "tener present": ["tengo", "tienes", "tiene", "tenemos", "tienen"],
  "ir present": ["voy", "vas", "va", "vamos", "van"],
  "hacer present": ["hago", "haces", "hace", "hacemos", "hacen"],
  "poder present": ["puedo", "puedes", "puede", "podemos", "pueden"],
  "querer present": ["quiero", "quieres", "quiere", "queremos", "quieren"],
  "venir present": ["vengo", "vienes", "viene", "venimos", "vienen"],
  "decir present": ["digo", "dices", "dice", "decimos", "dicen"],
  "saber present": ["sé", "sabes", "sabe", "sabemos", "saben"],
  "salir present": ["salgo", "sales", "sale", "salimos", "salen"],
  "poner present": ["pongo", "pones", "pone", "ponemos", "ponen"],
  "conocer present": ["conozco", "conoces", "conoce", "conocemos", "conocen"],
  "jugar present": ["juego", "juegas", "juega", "jugamos", "juegan"],
  "dormir present": ["duermo", "duermes", "duerme", "dormimos", "duermen"],
  "preferir present": ["prefiero", "prefieres", "prefiere", "preferimos", "prefieren"],
  "pedir present": ["pido", "pides", "pide", "pedimos", "piden"],
  "ser preterite": ["fui", "fuiste", "fue", "fuimos", "fueron"],
  "tener preterite": ["tuve", "tuviste", "tuvo", "tuvimos", "tuvieron"],
  "estar preterite": ["estuve", "estuviste", "estuvo", "estuvimos", "estuvieron"],
  "hacer preterite": ["hice", "hiciste", "hizo", "hicimos", "hicieron"],
  "poder preterite": ["pude", "pudiste", "pudo", "pudimos", "pudieron"],
  "querer preterite": ["quise", "quisiste", "quiso", "quisimos", "quisieron"],
  "venir preterite": ["vine", "viniste", "vino", "vinimos", "vinieron"],
  "decir preterite": ["dije", "dijiste", "dijo", "dijimos", "dijeron"],
  "ver preterite": ["vi", "viste", "vio", "vimos", "vieron"],
  "ser imperfect": ["era", "eras", "era", "éramos", "eran"],
  "ir imperfect": ["iba", "ibas", "iba", "íbamos", "iban"],
  "ver imperfect": ["veía", "veías", "veía", "veíamos", "veían"]
};
var PRETERITE_ALSO = { "ser preterite": "ir" };
function tablesOf(w, loose = false) {
  const form = loose && /^est(a|as|an)$/.test(w) ? w.replace(/a(s|n)?$/, "á$1") : w;
  return Object.entries(ES_CONJUGATIONS).filter(([, forms]) => forms.includes(form)).map(([key]) => key);
}
var lemmaOf = (table) => table.split(" ")[0];
var tenseOf = (table) => table.split(" ")[1];
var REGULAR = {
  "ar present": ["o", "as", "a", "amos", "an"],
  "er present": ["o", "es", "e", "emos", "en"],
  "ir present": ["o", "es", "e", "imos", "en"],
  "ar preterite": ["é", "aste", "ó", "amos", "aron"],
  "erir preterite": ["í", "iste", "ió", "imos", "ieron"],
  "ar imperfect": ["aba", "abas", "aba", "ábamos", "aban"],
  "erir imperfect": ["ía", "ías", "ía", "íamos", "ían"]
};
function regularReadings(w) {
  const out = [];
  for (const [paradigm, endings] of Object.entries(REGULAR)) {
    endings.forEach((ending, person) => {
      if (!w.endsWith(ending)) return;
      let stem = w.slice(0, -ending.length);
      if (paradigm === "ar preterite" && ending === "é") {
        stem = /qu$/.test(stem) ? stem.replace(/qu$/, "c") : stem.replace(/gu$/, "g").replace(/c$/, "z");
      }
      if (stem.length >= 3) out.push({ stem, paradigm, person });
    });
  }
  return out;
}
var SUBJECTS3 = /* @__PURE__ */ new Set([
  "yo",
  "tú",
  "él",
  "ella",
  "usted",
  "nosotros",
  "nosotras",
  "ellos",
  "ellas",
  "ustedes"
]);
function subjectBefore(expected, at) {
  const b = expected[at - 1];
  if (b !== void 0 && SUBJECTS3.has(b)) return true;
  return b === "no" && SUBJECTS3.has(expected[at - 2] ?? "");
}
function otherPerson3(g, e, withSubject) {
  if (g === e) return false;
  const te = new Set(tablesOf(e));
  if (tablesOf(g, true).some((t) => te.has(t))) return true;
  if (!withSubject) return false;
  const re = regularReadings(e);
  return regularReadings(g).some(
    (a) => re.some((b) => a.stem === b.stem && a.paradigm === b.paradigm && a.person !== b.person)
  );
}
function tensesOf(w) {
  const key = (lemma) => `${lemma.slice(0, -2)}-${lemma.endsWith("ar") ? "ar" : "erir"}`;
  const out = tablesOf(w).flatMap((t) => {
    const main = { verb: key(lemmaOf(t)), tense: tenseOf(t) };
    const also = PRETERITE_ALSO[t];
    return also ? [main, { verb: key(also), tense: tenseOf(t) }] : [main];
  });
  for (const r of regularReadings(w)) {
    out.push({ verb: `${r.stem}-${r.paradigm.split(" ")[0]}`, tense: r.paradigm.split(" ")[1] });
  }
  return out;
}
function aspectSwap(g, e) {
  const tg = tensesOf(g);
  for (const b of tensesOf(e)) {
    if (b.tense !== "preterite" && b.tense !== "imperfect") continue;
    const other = b.tense === "preterite" ? "imperfect" : "preterite";
    if (tg.some((a) => a.tense === other && a.verb === b.verb)) {
      if (!tg.some((a) => a.tense === b.tense && a.verb === b.verb)) {
        return { tense: b.tense, verb: b.verb };
      }
    }
  }
  return null;
}
function aspectVerdict(g, e, expected) {
  const swap = aspectSwap(g, e);
  if (!swap) return null;
  if (STATE_VERBS.has(swap.verb)) return "doubtful";
  const text = expected.join(" ");
  const wanted = swap.tense === "preterite" ? PRETERITE_MARKERS : IMPERFECT_MARKERS;
  const other = swap.tense === "preterite" ? IMPERFECT_MARKERS : PRETERITE_MARKERS;
  if (!hasMarker(text, wanted) || hasMarker(text, other)) return "doubtful";
  if (swap.tense === "preterite" && /(^| )(cuando|mientras)( |$)/.test(text)) return "doubtful";
  return "tag";
}
var STATE_VERBS = /* @__PURE__ */ new Set([
  "s-erir",
  "est-ar",
  "ten-erir",
  "quer-erir",
  "pod-erir",
  "sab-erir",
  "conoc-erir",
  "hab-erir",
  "hac-erir",
  "viv-erir",
  "gust-ar"
]);
var PRETERITE_MARKERS = ["ayer", "anoche", "anteayer", "de repente"];
var IMPERFECT_MARKERS = [
  "todos los días",
  "todas las semanas",
  "todos los veranos",
  "cada día",
  "cada semana",
  "cada verano",
  "de niño",
  "de niña",
  "de pequeño",
  "de pequeña",
  "cuando era",
  "normalmente",
  "a menudo"
];
var hasMarker = (text, markers) => markers.some((m) => ` ${text} `.includes(` ${m}`));
var IRREGULAR_SUBJUNCTIVE = {};
for (const [verb, forms] of Object.entries({
  ser: ["sea", "seas", "seamos", "sean"],
  estar: ["esté", "estés", "estemos", "estén"],
  tener: ["tenga", "tengas", "tengamos", "tengan"],
  ir: ["vaya", "vayas", "vayamos", "vayan"],
  hacer: ["haga", "hagas", "hagamos", "hagan"],
  poder: ["pueda", "puedas", "podamos", "puedan"],
  querer: ["quiera", "quieras", "queramos", "quieran"],
  venir: ["venga", "vengas", "vengamos", "vengan"],
  decir: ["diga", "digas", "digamos", "digan"],
  saber: ["sepa", "sepas", "sepamos", "sepan"],
  salir: ["salga", "salgas", "salgamos", "salgan"],
  poner: ["ponga", "pongas", "pongamos", "pongan"],
  conocer: ["conozca", "conozcas", "conozcamos", "conozcan"],
  dormir: ["duerma", "duermas", "durmamos", "duerman"],
  pedir: ["pida", "pidas", "pidamos", "pidan"],
  jugar: ["juegue", "juegues", "juguemos", "jueguen"],
  llegar: ["llegue", "llegues", "lleguemos", "lleguen"],
  pagar: ["pague", "pagues", "paguemos", "paguen"],
  buscar: ["busque", "busques", "busquemos", "busquen"],
  ver: ["vea", "veas", "veamos", "vean"]
})) {
  for (const f of forms) IRREGULAR_SUBJUNCTIVE[f] = verb;
}
var indicativeOf = (verb) => [
  verb,
  ...Object.entries(ES_CONJUGATIONS).filter(([t]) => lemmaOf(t) === verb || PRETERITE_ALSO[t] === verb).flatMap(([, forms]) => forms),
  ...verb === "llegar" ? ["llego", "llegas", "llega", "llegamos", "llegan"] : [],
  ...verb === "pagar" ? ["pago", "pagas", "paga", "pagamos", "pagan"] : [],
  ...verb === "buscar" ? ["busco", "buscas", "busca", "buscamos", "buscan"] : []
];
function indicativeForSubjunctive(g, e) {
  const verb = IRREGULAR_SUBJUNCTIVE[e];
  if (verb) return indicativeOf(verb).includes(g);
  const subj = /^(.{3,}?)(e|es|emos|en|a|as|amos|an)$/.exec(e);
  if (!subj) return false;
  const [, stem, ending] = subj;
  const ar = ending.startsWith("e");
  const indicative = ar ? ["o", "as", "a", "amos", "an", "ar"] : ["o", "es", "e", "emos", "imos", "en", "er", "ir"];
  return indicative.some((x) => g === `${stem}${x}`);
}
var SUBJUNCTIVE_TRIGGERS = /* @__PURE__ */ new Set([
  "quiero",
  "quieres",
  "quiere",
  "queremos",
  "quieren",
  "espero",
  "esperas",
  "espera",
  "esperamos",
  "esperan",
  "necesito",
  "necesitas",
  "necesita",
  "prefiero",
  "prefieres",
  "prefiere",
  "pido",
  "pide",
  "importante",
  "necesario",
  "mejor",
  "posible",
  "para",
  "ojalá"
]);
function subjunctiveSlot(expected, at) {
  let i = at - 1;
  if (SUBJECTS3.has(expected[i] ?? "") || expected[i] === "no") i--;
  if (expected[i] === "ojalá") return true;
  if (expected[i] !== "que") return false;
  return SUBJUNCTIVE_TRIGGERS.has(expected[i - 1] ?? "");
}
var SER = /* @__PURE__ */ new Set([
  ...ES_CONJUGATIONS["ser present"],
  ...ES_CONJUGATIONS["ser imperfect"],
  "ser",
  "sido",
  "siendo",
  "sea",
  "seas",
  "sean",
  "seamos"
]);
var ESTAR_LOOSE = /* @__PURE__ */ new Set(["esta", "estas", "estan"]);
var ESTAR = /* @__PURE__ */ new Set([
  ...ES_CONJUGATIONS["estar present"],
  ...ES_CONJUGATIONS["estar preterite"],
  "estaba",
  "estabas",
  "estábamos",
  "estaban",
  "estar",
  "estado",
  "estando",
  "esté",
  "estés",
  "estén",
  "estemos"
]);
var GENDER_PAIRS2 = /* @__PURE__ */ new Set([
  "el|la",
  "un|una",
  "los|las",
  "unos|unas",
  "este|esta",
  "ese|esa",
  "estos|estas",
  "esos|esas",
  "aquel|aquella",
  "nuestro|nuestra",
  "nuestros|nuestras",
  "mucho|mucha",
  "muchos|muchas",
  "otro|otra",
  "otros|otras",
  "todo|toda",
  "todos|todas",
  "ninguno|ninguna",
  "ningún|ninguna",
  "algún|alguna",
  "buen|buena",
  "primer|primera"
]);
var pairIn3 = (set, a, b) => set.has(`${a}|${b}`) || set.has(`${b}|${a}`);
var ADJECTIVE_CONTEXT = /* @__PURE__ */ new Set(["muy", "tan", "más", "menos", ...SER, ...ESTAR, ...ESTAR_LOOSE]);
function sameVerb2(g, e) {
  if (g === e) return false;
  const verbs = (w) => {
    const out = new Set(tensesOf(w).map((t) => t.verb.replace(/-(ar|er|ir|erir)$/, "")));
    const inf = /^(.{3,})(ar|er|ir)$/.exec(w);
    if (inf) out.add(inf[1]);
    return out;
  };
  const ve = verbs(e);
  return [...verbs(g)].some((v) => ve.has(v));
}
function genderSwap3(g, e) {
  const a = withoutAccents2(g);
  const b = withoutAccents2(e);
  if (a === b || a.length < 3 || b.length < 3) return false;
  const swap = (x, y) => x.endsWith("o") && `${x.slice(0, -1)}a` === y || x.endsWith("os") && `${x.slice(0, -2)}as` === y || x.endsWith("es") && `${x.slice(0, -2)}as` === y || /[lnrsz]$/.test(x) && `${x}a` === y;
  return swap(a, b) || swap(b, a);
}
var isVerbForm = (w) => tablesOf(w).length > 0 || w in IRREGULAR_SUBJUNCTIVE;
var THIRD_PERSON = /* @__PURE__ */ new Set([
  "es",
  "está",
  "son",
  "están",
  "era",
  "eran",
  "fue",
  "fueron",
  "estaba",
  "estaban",
  "estuvo",
  "estuvieron"
]);
var SECOND_PERSON = /* @__PURE__ */ new Set(["tú", "usted", "ustedes"]);
var SPEAKER_WORDS = /^encantad[oa]s?$|^bienvenid[oa]s?$/;
function genderUnknown(g, e, expected, at) {
  if (!genderSwap3(g, e)) return false;
  if (SPEAKER_WORDS.test(e)) return true;
  if (!ADJECTIVE_CONTEXT.has(expected[at - 1] ?? "")) return false;
  for (let i = at - 1; i >= Math.max(0, at - 3); i--) {
    const w = expected[i];
    if (SER_OR_ESTAR.has(w))
      return !THIRD_PERSON.has(w) || expected.some((x) => SECOND_PERSON.has(x));
  }
  return true;
}
var SER_OR_ESTAR = /* @__PURE__ */ new Set([...SER, ...ESTAR, ...ESTAR_LOOSE]);
var CLITICS = /* @__PURE__ */ new Set(["me", "te", "le", "nos", "les"]);
var GUSTAR = /^(gust|encant)/;
var ARTICLES3 = /* @__PURE__ */ new Set(["el", "la", "los", "las", "un", "una"]);
var ENGLISH_ONLY = /* @__PURE__ */ new Set([
  "and",
  "the",
  "is",
  "are",
  "am",
  "was",
  "were",
  "very",
  "but",
  "with",
  "of",
  "to",
  "in",
  "on",
  "at",
  "for",
  "from",
  "i",
  "you",
  "my",
  "your",
  "his",
  "her",
  "our",
  "it",
  "this",
  "that",
  "yes",
  "please",
  "thanks",
  "thank",
  "hello",
  "hi",
  "what",
  "where",
  "how",
  "because",
  "have",
  "has",
  "too",
  "also",
  "not",
  "do",
  "does",
  "we",
  "they",
  "she",
  "or",
  "so",
  "good",
  "friend",
  "friends"
]);
var ES_FALSE_FRIENDS = [
  {
    word: "embarazada",
    given: /^embarazad[oa]s?$/,
    means: "pregnant",
    looksLike: "embarrassed",
    right: /^(avergonzad|apenad)[oa]s?$/,
    rightShow: "avergonzado / avergonzada"
  },
  {
    word: "actualmente",
    given: /^actualmente$/,
    means: "currently",
    looksLike: "actually",
    right: /^(realidad|realmente|hecho)$/,
    rightShow: "en realidad"
  },
  {
    word: "asistir",
    given: /^asist/,
    means: "to attend",
    looksLike: "to assist",
    right: /^ayud/,
    rightShow: "ayudar"
  },
  {
    word: "realizar",
    given: /^reali[zc]/,
    means: "to carry out",
    looksLike: "to realize",
    right: /^cuenta$/,
    rightShow: "darse cuenta"
  },
  {
    word: "librería",
    given: /^librer[ií]as?$/,
    means: "bookstore",
    looksLike: "library",
    right: /^bibliotecas?$/,
    rightShow: "biblioteca"
  },
  {
    word: "carpeta",
    given: /^carpetas?$/,
    means: "folder",
    looksLike: "carpet",
    right: /^alfombras?$/,
    rightShow: "alfombra"
  },
  {
    word: "éxito",
    given: /^[eé]xitos?$/,
    means: "success",
    looksLike: "exit",
    right: /^salidas?$/,
    rightShow: "salida"
  },
  {
    word: "sopa",
    given: /^sopas?$/,
    means: "soup",
    looksLike: "soap",
    right: /^jab[oó]n(es)?$/,
    rightShow: "jabón"
  },
  {
    word: "ropa",
    given: /^ropas?$/,
    means: "clothes",
    looksLike: "rope",
    right: /^cuerdas?$/,
    rightShow: "cuerda"
  },
  {
    word: "largo",
    given: /^larg[oa]s?$/,
    means: "long",
    looksLike: "large",
    right: /^grandes?$/,
    rightShow: "grande"
  },
  {
    word: "colegio",
    given: /^colegios?$/,
    means: "school",
    looksLike: "college",
    right: /^universidad(es)?$/,
    rightShow: "universidad"
  },
  {
    word: "lectura",
    given: /^lecturas?$/,
    means: "reading",
    looksLike: "lecture",
    right: /^(conferencias?|clases?)$/,
    rightShow: "conferencia"
  },
  {
    word: "recordar",
    given: /^recuerd|^record/,
    means: "to remember",
    looksLike: "to record",
    right: /^grab/,
    rightShow: "grabar"
  },
  {
    word: "sensible",
    given: /^sensibles?$/,
    means: "sensitive",
    looksLike: "sensible",
    right: /^sensat[oa]s?$/,
    rightShow: "sensato"
  },
  {
    word: "introducir",
    given: /^introduc|^introduj/,
    means: "to insert",
    looksLike: "to introduce",
    right: /^present/,
    rightShow: "presentar"
  },
  {
    word: "pariente",
    given: /^parientes?$/,
    means: "relative",
    looksLike: "parent",
    right: /^padres?$/,
    rightShow: "padres"
  },
  {
    word: "fábrica",
    given: /^f[aá]bricas?$/,
    means: "factory",
    looksLike: "fabric",
    right: /^telas?$/,
    rightShow: "tela"
  }
];
var falseFriendOf = (w) => ES_FALSE_FRIENDS.find((f) => f.given.test(w));
var ES_EXPRESSIONS = [
  "hola",
  "adiós",
  "buenos días",
  "buenas tardes",
  "buenas noches",
  "gracias",
  "muchas gracias",
  "por favor",
  "de nada",
  "perdón",
  "lo siento",
  "con permiso",
  "disculpe",
  "mucho gusto",
  "encantado",
  "encantada",
  "hasta luego",
  "hasta mañana",
  "hasta pronto",
  "bienvenido",
  "bienvenida"
];
var EXPRESSION_WORDS3 = ES_EXPRESSIONS.map((e) => words(e, "es"));
function findExpression2(ws, fuzzy) {
  let best = null;
  EXPRESSION_WORDS3.forEach((expr, k) => {
    for (let i = 0; i + expr.length <= ws.length; i++) {
      const chunk = ws.slice(i, i + expr.length).join(" ");
      const target = expr.join(" ");
      const exact = chunk === target;
      if (!exact && !(fuzzy && withoutAccents2(chunk) === withoutAccents2(target))) {
        if (!(fuzzy && target.length >= 5 && looksLikeTypo(chunk, target))) continue;
      }
      const d = exact ? 0 : editDistance(chunk, target);
      if (!best || expr.length > best.len || expr.length === best.len && d < best.d) {
        best = { expr: ES_EXPRESSIONS[k], start: i, len: expr.length, d };
      }
    }
  });
  return best;
}
var containsExpression = (ws, expr) => ` ${ws.join(" ")} `.includes(` ${words(expr, "es").join(" ")} `);
function spanishSpelling(g) {
  let out = g.replace(/ph/g, "f").replace(/th/g, "t").replace(/tions$/, "ciones").replace(/tion$/, "ción").replace(/sion$/, "sión").replace(/([bdfgmpstz])\1/g, "$1");
  if (/^s[bcdfgklmnpqtv]/.test(out)) out = `e${out}`;
  return out;
}
function englishSpelling(g, e) {
  const fixed = spanishSpelling(g);
  if (fixed === g) return null;
  const a = withoutAccents2(fixed);
  const b = withoutAccents2(e);
  if (a === b) return "high";
  if (`${a}e` === b) return "medium";
  return null;
}
function classify4(ctx) {
  const tags = [];
  const used = /* @__PURE__ */ new Set();
  const tag = (op, t) => {
    if (t) tags.push(t);
    for (const o of Array.isArray(op) ? op : [op]) used.add(o);
  };
  const choice = ctx.input.response.kind === "option";
  const { expected, given, ops } = ctx;
  const nonEq = ops.filter((o) => o.op !== "eq");
  const touching = (test) => nonEq.filter(
    (o) => !used.has(o) && (o.op !== "del" && test(o.given) || o.op !== "ins" && test(o.expected))
  );
  const span = (list) => {
    const idx = list.map((o) => ops.indexOf(o)).sort((a, b) => a - b);
    return ops.slice(idx[0], idx.at(-1) + 1).filter((o) => o.op !== "eq" && !used.has(o));
  };
  for (let i = 0; i + 1 < expected.length; i++) {
    const clitic = expected[i];
    const verb = expected[i + 1];
    if (!CLITICS.has(clitic) || !GUSTAR.test(verb)) continue;
    const at = given.findIndex((w) => GUSTAR.test(w));
    if (at < 0) break;
    if (given[at - 1] === clitic && given[at] === verb) break;
    const before = given[at - 1];
    const phrase = before !== void 0 && (SUBJECTS3.has(before) || CLITICS.has(before) || before === "tu") ? `${before} ${given[at]}` : given[at];
    const aMi = / a (mí|ti|él|ella|usted|nosotros|nosotras|ellos|ellas|ustedes) /.test(
      ` ${expected.join(" ")} `
    );
    const ops_ = touching(
      (w) => w === clitic || GUSTAR.test(w) || SUBJECTS3.has(w) || w === "tu" || w === "mí" || w === "ti" || aMi && w === "a"
    );
    if (ops_.length > 0) {
      tag(span(ops_), {
        pattern: "es.gustar",
        given: phrase,
        expected: `${clitic} ${verb}`,
        pair: [phrase, `${clitic} ${verb}`],
        confidence: "high"
      });
    }
    break;
  }
  for (const w of given) {
    const ff = falseFriendOf(w);
    if (!ff || expected.includes(w) || !expected.some((x) => ff.right.test(x))) continue;
    const rightWords = new Set(words(ff.rightShow, "es"));
    const ops_ = touching((x) => x === w || ff.right.test(x) || rightWords.has(x));
    if (ops_.length === 0) continue;
    const right = expected.filter((x) => ff.right.test(x)).join(" ");
    tag(span(ops_), {
      pattern: "es.false_friend",
      given: w,
      expected: right,
      pair: [ff.word, ff.looksLike],
      confidence: "high"
    });
  }
  for (const [k, o] of ops.entries()) {
    if (used.has(o)) continue;
    if (o.op === "sub") {
      const { given: g, expected: e } = o;
      const pair = [g, e];
      const before = expected[o.at - 1];
      if (withoutAccents2(g) === withoutAccents2(e)) {
        tag(
          o,
          choice ? { pattern: "es.accent", given: g, expected: e, pair, confidence: "high" } : null
        );
        continue;
      }
      if (subjunctiveSlot(expected, o.at) && indicativeForSubjunctive(g, e)) {
        tag(o, { pattern: "es.subjunctive", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if (SER.has(g) && ESTAR.has(e) || (ESTAR.has(g) || ESTAR_LOOSE.has(g)) && SER.has(e)) {
        tag(o, { pattern: "es.ser_estar", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if (pairIn3(/* @__PURE__ */ new Set(["por|para"]), g, e)) {
        tag(o, { pattern: "es.por_para", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      const aspect = aspectVerdict(g, e, expected);
      if (aspect) {
        tag(
          o,
          aspect === "tag" ? { pattern: "es.past_aspect", given: g, expected: e, pair, confidence: "high" } : null
        );
        continue;
      }
      if (otherPerson3(g, e, subjectBefore(expected, o.at))) {
        tag(o, { pattern: "es.verb_person", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if (genderUnknown(g, e, expected, o.at)) {
        tag(o, null);
        continue;
      }
      if (pairIn3(GENDER_PAIRS2, g, e) || genderSwap3(g, e) && before !== void 0 && ADJECTIVE_CONTEXT.has(before) && !isVerbForm(g) && !isVerbForm(e)) {
        tag(o, { pattern: "es.gender", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if (ENGLISH_ONLY.has(g)) {
        tag(o, { pattern: "es.english_leak", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if (!choice && !ctx.properNouns.has(e)) {
        const spelled = englishSpelling(g, e);
        if (spelled) {
          tag(o, {
            pattern: "es.spelling_english",
            given: g,
            expected: e,
            pair,
            confidence: spelled
          });
          continue;
        }
      }
      if (!choice && sameVerb2(g, e)) {
        tag(o, { pattern: "confusion", given: g, expected: e, pair, confidence: "medium" });
        continue;
      }
    } else if (o.op === "del") {
      const next = ops.slice(k + 1).find((p) => p.op !== "ins");
      if (!choice && ARTICLES3.has(o.expected) && next !== void 0 && (next.op === "eq" || next.op === "sub" && looksLikeTypo(next.given, next.expected))) {
        tag(o, { pattern: "es.article", given: "", expected: o.expected, confidence: "medium" });
      }
    } else if (o.op === "ins") {
      if (ENGLISH_ONLY.has(o.given)) {
        tag(o, { pattern: "es.english_leak", given: o.given, expected: "", confidence: "high" });
        continue;
      }
      const prev = ops[k - 1];
      const next = ops[k + 1];
      if ((o.given === "un" || o.given === "una") && prev?.op === "eq" && SER.has(prev.expected) && next?.op === "eq" && expected.length - next.at <= 2) {
        tag(o, { pattern: "es.article", given: o.given, expected: "", confidence: "high" });
      }
    }
  }
  return { tags, used };
}
function wholeAnswer3(ctx) {
  if (ctx.input.response.kind !== "text") return null;
  const wanted = findExpression2(ctx.expected, false);
  const wrote = findExpression2(ctx.given, true);
  if (!wanted || !wrote || wanted.expr === wrote.expr) return null;
  if (containsExpression(ctx.expected, wrote.expr)) return null;
  const exact = ctx.given.slice(wrote.start, wrote.start + wrote.len).join(" ") === wrote.expr;
  return [
    {
      pattern: "confusion",
      given: wrote.expr,
      expected: wanted.expr,
      pair: [wrote.expr, wanted.expr],
      confidence: exact ? "high" : "medium"
    }
  ];
}
function ignore2(ctx) {
  if (ctx.input.response.kind !== "text") return null;
  const english = ctx.given.filter((w) => ENGLISH_ONLY.has(w)).length;
  if (ctx.given.length >= 3 && english * 2 >= ctx.given.length) return "off_target";
  const wanted = findExpression2(ctx.expected, false);
  if (!wanted || wanted.len !== ctx.expected.length) return null;
  return findExpression2(ctx.given, true) ? null : "off_target";
}
var MOVABLE = /* @__PURE__ */ new Set([
  "ayer",
  "hoy",
  "mañana",
  "siempre",
  "también",
  "ahora",
  "luego",
  "después",
  "anoche",
  "normalmente",
  "aquí",
  "allí"
]);
function possiblyValid2(ctx) {
  const nonEq = ctx.ops.filter((o) => o.op !== "eq");
  if (nonEq.length === 0) return false;
  if (nonEq.every(
    (o) => o.op === "del" && SUBJECTS3.has(o.expected) || o.op === "ins" && SUBJECTS3.has(o.given) || o.op === "sub" && genderUnknown(o.given, o.expected, ctx.expected, o.at) || // «Ayer tenía fiebre» por «Ayer tuve fiebre»: los dos tiempos valen.
    o.op === "sub" && aspectVerdict(o.given, o.expected, ctx.expected) === "doubtful"
  )) {
    return true;
  }
  if (ctx.input.response.kind !== "text" || ctx.given.length !== ctx.expected.length) return false;
  const sorted = (ws) => [...ws].sort().join(" ");
  if (sorted(ctx.given) !== sorted(ctx.expected)) return false;
  const rest = (ws) => ws.filter((w) => !MOVABLE.has(w)).join(" ");
  return rest(ctx.given) === rest(ctx.expected);
}
function retag3(t) {
  if (t.pattern === "vocab_meaning" && t.pair) {
    const [word, chosen] = t.pair.map((x) => x.toLowerCase().trim());
    const ff = falseFriendOf(word);
    if (ff && words(chosen).join(" ") === words(ff.looksLike.replace(/^to /, "")).join(" ")) {
      return { ...t, pattern: "es.false_friend", pair: [ff.word, ff.looksLike] };
    }
  }
  if (t.pattern === "confusion" && t.pair) {
    const [a, b] = t.pair;
    if (SER.has(a) && ESTAR.has(b) || ESTAR.has(a) && SER.has(b)) {
      return { ...t, pattern: "es.ser_estar" };
    }
    if (pairIn3(/* @__PURE__ */ new Set(["por|para"]), a, b)) return { ...t, pattern: "es.por_para" };
    if (otherPerson3(a, b, false)) return { ...t, pattern: "es.verb_person" };
  }
  return t;
}
registerRulePack("es", "en", { classify: classify4, wholeAnswer: wholeAnswer3, ignore: ignore2, retag: retag3, possiblyValid: possiblyValid2 });
function esConjugationOf(...forms) {
  for (const f of forms) {
    const [table] = tablesOf(f.toLowerCase());
    if (table) {
      return ES_CONJUGATIONS[table].map((x, i) => `${PERSONS3[i]} ${x}`).join(" · ");
    }
  }
  return null;
}

// shared/errorPatternsPtEs.ts
var withoutAccents3 = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").normalize("NFC");
var PERSONS4 = ["eu", "você/ele/ela", "nós", "vocês/eles/elas"];
var PT_CONJUGATIONS = {
  "ser present": ["sou", "é", "somos", "são"],
  "estar present": ["estou", "está", "estamos", "estão"],
  "ter present": ["tenho", "tem", "temos", "têm"],
  "ir present": ["vou", "vai", "vamos", "vão"],
  "fazer present": ["faço", "faz", "fazemos", "fazem"],
  "poder present": ["posso", "pode", "podemos", "podem"],
  "querer present": ["quero", "quer", "queremos", "querem"],
  "saber present": ["sei", "sabe", "sabemos", "sabem"],
  "dizer present": ["digo", "diz", "dizemos", "dizem"],
  "vir present": ["venho", "vem", "vimos", "vêm"],
  "dar present": ["dou", "dá", "damos", "dão"],
  "ver present": ["vejo", "vê", "vemos", "veem"],
  "ser preterite": ["fui", "foi", "fomos", "foram"],
  "ter preterite": ["tive", "teve", "tivemos", "tiveram"],
  "estar preterite": ["estive", "esteve", "estivemos", "estiveram"],
  "fazer preterite": ["fiz", "fez", "fizemos", "fizeram"]
};
var tablesOf2 = (w) => Object.entries(PT_CONJUGATIONS).filter(([, forms]) => forms.includes(w)).map(([key]) => key);
var REGULAR2 = {
  "ar present": ["o", "a", "amos", "am"],
  "er present": ["o", "e", "emos", "em"],
  "ir present": ["o", "e", "imos", "em"],
  "ar preterite": ["ei", "ou", "amos", "aram"],
  "er preterite": ["i", "eu", "emos", "eram"],
  "ir preterite": ["i", "iu", "imos", "iram"]
};
function regularReadings2(w) {
  const out = [];
  for (const [paradigm, endings] of Object.entries(REGULAR2)) {
    endings.forEach((ending, person) => {
      if (!w.endsWith(ending)) return;
      const stem = w.slice(0, -ending.length);
      if (stem.length >= 3) out.push({ stem, paradigm, person });
    });
  }
  return out;
}
var SUBJECTS4 = /* @__PURE__ */ new Set(["eu", "você", "ele", "ela", "nós", "vocês", "eles", "elas", "tu"]);
function subjectBefore2(expected, at) {
  const b = expected[at - 1];
  if (b !== void 0 && SUBJECTS4.has(b)) return true;
  return b === "não" && SUBJECTS4.has(expected[at - 2] ?? "");
}
function otherPerson4(g, e, withSubject) {
  if (g === e) return false;
  const te = new Set(tablesOf2(e));
  if (tablesOf2(g).some((t) => te.has(t))) return true;
  if (!withSubject) return false;
  const re = regularReadings2(e);
  return regularReadings2(g).some(
    (a) => re.some((b) => a.stem === b.stem && a.paradigm === b.paradigm && a.person !== b.person)
  );
}
function ptConjugationOf(...forms) {
  for (const f of forms) {
    const [table] = tablesOf2(f.toLowerCase());
    if (table) return PT_CONJUGATIONS[table].map((x, i) => `${PERSONS4[i]} ${x}`).join(" · ");
  }
  return null;
}
var SER_ESTAR = /* @__PURE__ */ new Set([
  ...PT_CONJUGATIONS["ser present"],
  ...PT_CONJUGATIONS["estar present"],
  ...PT_CONJUGATIONS["ser preterite"],
  ...PT_CONJUGATIONS["estar preterite"],
  "era",
  "eram",
  "estava",
  "estavam",
  "ficou",
  "fica"
]);
var GOSTAR = /^gost/;
var DE_FORMS = /* @__PURE__ */ new Set([
  "de",
  "do",
  "da",
  "dos",
  "das",
  "dele",
  "dela",
  "deles",
  "delas",
  "disso"
]);
var GUSTA = /^gust/;
var CONTRACTIONS3 = [
  ...["em", "en"].flatMap((p) => [
    { parts: [p, "o"], into: "no" },
    { parts: [p, "a"], into: "na" },
    { parts: [p, "os"], into: "nos" },
    { parts: [p, "as"], into: "nas" },
    { parts: [p, "el"], into: "no" },
    { parts: [p, "la"], into: "na" },
    { parts: [p, "este"], into: "neste" },
    { parts: [p, "esta"], into: "nesta" }
  ]),
  { parts: ["de", "o"], into: "do" },
  { parts: ["de", "a"], into: "da" },
  { parts: ["de", "os"], into: "dos" },
  { parts: ["de", "as"], into: "das" },
  { parts: ["de", "ele"], into: "dele" },
  { parts: ["de", "ela"], into: "dela" },
  { parts: ["de", "este"], into: "deste" },
  { parts: ["de", "esta"], into: "desta" },
  { parts: ["a", "o"], into: "ao" },
  { parts: ["a", "os"], into: "aos" },
  { parts: ["a", "a"], into: "à" },
  { parts: ["a", "as"], into: "às" },
  { parts: ["por", "o"], into: "pelo" },
  { parts: ["por", "a"], into: "pela" },
  { parts: ["por", "os"], into: "pelos" },
  { parts: ["por", "as"], into: "pelas" }
];
var GENDER_PAIRS3 = /* @__PURE__ */ new Set([
  "o|a",
  "os|as",
  "um|uma",
  "uns|umas",
  "meu|minha",
  "meus|minhas",
  "teu|tua",
  "seu|sua",
  "seus|suas",
  "nosso|nossa",
  "este|esta",
  "esse|essa",
  "aquele|aquela",
  "do|da",
  "dos|das",
  "no|na",
  "nos|nas",
  "ao|à",
  "pelo|pela",
  "muito|muita",
  "todo|toda",
  "outro|outra"
]);
var pairIn4 = (set, a, b) => set.has(`${a}|${b}`) || set.has(`${b}|${a}`);
var PT_GENDER_ES = {
  leite: "m",
  sangue: "m",
  nariz: "m",
  mel: "m",
  costume: "m",
  legume: "m",
  viagem: "f",
  árvore: "f",
  ponte: "f",
  dor: "f",
  cor: "f",
  mensagem: "f",
  garagem: "f",
  paisagem: "f",
  origem: "f",
  ordem: "f",
  equipe: "f",
  análise: "f",
  bagagem: "f",
  passagem: "f"
};
var ADJECTIVE_CONTEXT2 = /* @__PURE__ */ new Set([...SER_ESTAR, "muito", "muita", "tão", "mais", "menos"]);
function genderSwap4(g, e) {
  const a = withoutAccents3(g);
  const b = withoutAccents3(e);
  if (a === b || a.length < 3 || b.length < 3) return false;
  const swap = (x, y) => x.endsWith("o") && `${x.slice(0, -1)}a` === y || x.endsWith("os") && `${x.slice(0, -2)}as` === y || x.endsWith("ao") && `${x.slice(0, -2)}a` === y || x.endsWith("es") && `${x.slice(0, -2)}esa` === y || /[lr]$/.test(x) && `${x}a` === y;
  return swap(a, b) || swap(b, a);
}
var isVerbForm2 = (w) => tablesOf2(w).length > 0;
var THIRD_PERSON2 = /* @__PURE__ */ new Set([
  "é",
  "está",
  "são",
  "estão",
  "era",
  "eram",
  "foi",
  "foram",
  "estava",
  "estavam",
  "fica",
  "ficou",
  "ficam"
]);
var SECOND_PERSON2 = /* @__PURE__ */ new Set(["você", "vocês", "tu"]);
var SPEAKER_WORDS2 = /^obrigad[oa]s?$|^bem-vind[oa]s?$/;
function genderUnknown2(g, e, expected, at) {
  if (!genderSwap4(g, e)) return false;
  if (SPEAKER_WORDS2.test(e)) return true;
  if (!ADJECTIVE_CONTEXT2.has(expected[at - 1] ?? "")) return false;
  for (let i = at - 1; i >= Math.max(0, at - 3); i--) {
    const w = expected[i];
    if (SER_ESTAR.has(w)) return !THIRD_PERSON2.has(w) || expected.some((x) => SECOND_PERSON2.has(x));
  }
  return true;
}
function sameVerb3(g, e) {
  if (g === e) return false;
  const te = new Set(tablesOf2(e).map((t) => t.split(" ")[0]));
  if (tablesOf2(g).some((t) => te.has(t.split(" ")[0]))) return true;
  const stems = (w) => {
    const out = new Set(regularReadings2(w).map((r) => r.stem));
    const inf = /^(.{3,})(ar|er|ir)$/.exec(w);
    if (inf) out.add(inf[1]);
    return out;
  };
  const se = stems(e);
  return [...stems(g)].some((x) => se.has(x));
}
var SPANISH_ONLY4 = /* @__PURE__ */ new Set([
  "y",
  "el",
  "los",
  "las",
  "la",
  "lo",
  "le",
  "del",
  "al",
  "muy",
  "pero",
  "con",
  "yo",
  "soy",
  "eres",
  "es",
  "son",
  "estoy",
  "una",
  "un",
  "hay",
  "también",
  "hola",
  "gracias",
  "bueno",
  "buena",
  "mucho",
  "mucha",
  "hoy",
  "ahora",
  "donde",
  "dónde",
  "cuando",
  "entonces",
  "usted",
  "ustedes",
  "nosotros",
  "ellos",
  "ellas",
  "ella",
  "él",
  "mi",
  "mis",
  "su",
  "sus",
  "tengo",
  "tiene",
  "quiero",
  "puedo",
  "en",
  "llamo",
  "llama"
]);
var PT_FALSE_FRIENDS = [
  {
    word: "apelido",
    given: /^apelidos?$/,
    means: "apodo",
    looksLike: "apellido",
    right: /^sobrenomes?$/,
    rightShow: "sobrenome"
  },
  {
    word: "oficina",
    given: /^oficinas?$/,
    means: "taller mecánico",
    looksLike: "oficina",
    right: /^escrit[oó]rios?$/,
    rightShow: "escritório"
  },
  {
    word: "cena",
    given: /^cenas?$/,
    means: "escena",
    looksLike: "cena",
    right: /^jantar(es)?$/,
    rightShow: "jantar"
  },
  {
    word: "vaso",
    given: /^vasos?$/,
    means: "maceta o inodoro",
    looksLike: "vaso",
    right: /^copos?$/,
    rightShow: "copo"
  },
  {
    word: "largo",
    given: /^larg[oa]s?$/,
    means: "ancho",
    looksLike: "largo",
    right: /^(comprid|long)[oa]s?$/,
    rightShow: "comprido"
  },
  {
    word: "esquisito",
    given: /^esquisit[oa]s?$/,
    means: "raro",
    looksLike: "exquisito",
    right: /^(delicios|gostos)[oa]s?$/,
    rightShow: "delicioso / gostoso"
  },
  {
    word: "borracha",
    given: /^borrachas?$/,
    means: "goma de borrar",
    looksLike: "borracha",
    right: /^b[eê]bad[oa]s?$/,
    rightShow: "bêbada"
  },
  {
    word: "propina",
    given: /^propinas?$/,
    means: "soborno",
    looksLike: "propina",
    right: /^gorjetas?$/,
    rightShow: "gorjeta"
  },
  {
    word: "acordar",
    given: /^acord/,
    means: "despertar",
    looksLike: "acordar(se)",
    right: /^lembr/,
    rightShow: "lembrar"
  },
  {
    word: "brincar",
    given: /^brinc/,
    means: "jugar (los niños)",
    looksLike: "brincar",
    right: /^pul/,
    rightShow: "pular"
  },
  {
    word: "rato",
    given: /^ratos?$/,
    means: "ratón",
    looksLike: "rato",
    right: /^(momentos?|pouco)$/,
    rightShow: "momento"
  },
  {
    word: "logo",
    given: /^logo$/,
    means: "enseguida",
    looksLike: "luego",
    right: /^depois$/,
    rightShow: "depois"
  },
  {
    word: "polvo",
    given: /^polvos?$/,
    means: "pulpo",
    looksLike: "polvo",
    right: /^p[oó]$/,
    rightShow: "pó"
  }
];
var falseFriendOf2 = (w) => PT_FALSE_FRIENDS.find((f) => f.given.test(w));
var PT_EXPRESSIONS = [
  "oi",
  "olá",
  "tchau",
  "bom dia",
  "boa tarde",
  "boa noite",
  "obrigado",
  "obrigada",
  "muito obrigado",
  "muito obrigada",
  "por favor",
  "de nada",
  "desculpa",
  "desculpe",
  "com licença",
  "prazer",
  "muito prazer",
  "até logo",
  "até amanhã",
  "até mais",
  "tudo bem",
  "bem-vindo",
  "bem-vinda"
];
var EXPRESSION_WORDS4 = PT_EXPRESSIONS.map((e) => words(e, "pt"));
function findExpression3(ws, fuzzy) {
  let best = null;
  EXPRESSION_WORDS4.forEach((expr, k) => {
    for (let i = 0; i + expr.length <= ws.length; i++) {
      const chunk = ws.slice(i, i + expr.length).join(" ");
      const target = expr.join(" ");
      const exact = chunk === target;
      const close = fuzzy && (withoutAccents3(chunk) === withoutAccents3(target) || target.length >= 5 && looksLikeTypo(chunk, target));
      if (!exact && !close) continue;
      const d = exact ? 0 : editDistance(chunk, target);
      if (!best || expr.length > best.len || expr.length === best.len && d < best.d) {
        best = { expr: PT_EXPRESSIONS[k], start: i, len: expr.length, d };
      }
    }
  });
  return best;
}
var containsExpression2 = (ws, expr) => ` ${ws.join(" ")} `.includes(` ${words(expr, "pt").join(" ")} `);
var SPANISH_TO_PT = [
  [/ñ/g, "nh"],
  [/ll/g, "lh"],
  [/ciones$/, "ções"],
  [/ción$|cion$/, "ção"],
  [/siones$/, "sões"],
  [/sión$|sion$/, "são"],
  [/dad$/, "dade"],
  [/iud/, "id"],
  [/j/g, "lh"],
  [/bles$/, "veis"],
  [/ble$/, "vel"],
  [/ón$|on$/, "ão"],
  [/an$/, "am"],
  [/z/g, "ç"],
  [/ue/g, "o"],
  [/ie/g, "e"]
];
function spanishSpelling2(g, e) {
  const dist = (x) => editDistance(withoutAccents3(x), withoutAccents3(e));
  let out = g;
  for (const [re, to] of SPANISH_TO_PT) {
    const next = out.replace(re, to);
    if (next !== out && dist(next) < dist(out)) out = next;
  }
  if (out === g) return null;
  if (dist(out) === 0) return "high";
  return e.length >= 8 && dist(out) <= 1 ? "medium" : null;
}
function classify5(ctx) {
  const tags = [];
  const used = /* @__PURE__ */ new Set();
  const tag = (op, t) => {
    if (t) tags.push(t);
    for (const o of Array.isArray(op) ? op : [op]) used.add(o);
  };
  const choice = ctx.input.response.kind === "option";
  const { expected, given, ops } = ctx;
  const nonEq = ops.filter((o) => o.op !== "eq");
  const touching = (test) => nonEq.filter(
    (o) => !used.has(o) && (o.op !== "del" && test(o.given) || o.op !== "ins" && test(o.expected))
  );
  const span = (list) => {
    const idx = list.map((o) => ops.indexOf(o)).sort((a, b) => a - b);
    return ops.slice(idx[0], idx.at(-1) + 1).filter((o) => o.op !== "eq" && !used.has(o));
  };
  const gi = expected.findIndex((w) => GOSTAR.test(w));
  const di = [gi + 1, gi + 2].find((i) => gi >= 0 && DE_FORMS.has(expected[i] ?? ""));
  if (gi >= 0 && di !== void 0) {
    const de = expected[di];
    const at = given.findIndex((w) => GOSTAR.test(w) || GUSTA.test(w));
    const wroteDe = DE_FORMS.has(given[at + 1] ?? "") || DE_FORMS.has(given[at + 2] ?? "");
    if (at >= 0 && !wroteDe) {
      const spanishWay = GUSTA.test(given[at]) || given[at - 1] === "me";
      const near = nonEq.filter(
        (o) => !used.has(o) && (o.op === "del" && (o.at === di || o.at === gi - 1) || o.op === "sub" && (o.at === di || o.at === gi || o.at === gi - 1) || o.op === "ins" && (o.at === gi || o.at === gi + 1) && ["me", "o", "a", "os", "as"].includes(o.given))
      );
      const missingDe = near.some((o) => (o.op === "del" || o.op === "sub") && o.expected === de);
      if (near.length > 0 && (missingDe || spanishWay)) {
        const phrase = [
          ...given[at - 1] === "me" ? ["me"] : [],
          given[at],
          ...ARTICLES4.has(given[at + 1] ?? "") ? [given[at + 1]] : []
        ];
        tag(span(near), {
          pattern: "pt.gostar_de",
          given: phrase.join(" "),
          expected: `${expected[gi]} ${de}`,
          pair: [phrase.join(" "), `${expected[gi]} ${de}`],
          confidence: "high"
        });
      }
    }
  }
  const givenText = ` ${given.join(" ")} `;
  for (const c of CONTRACTIONS3) {
    const parts = c.parts.join(" ");
    if (givenText.includes(` ${parts} `) && expected.includes(c.into)) {
      const ops_ = touching((w) => c.parts.includes(w) || w === c.into);
      if (ops_.length > 0) {
        tag(span(ops_), {
          pattern: "pt.contraction",
          given: parts,
          expected: c.into,
          pair: [parts, c.into],
          confidence: "high"
        });
      }
    }
  }
  for (const w of given) {
    const ff = falseFriendOf2(w);
    if (!ff || expected.includes(w) || !expected.some((x) => ff.right.test(x))) continue;
    const ops_ = touching((x) => x === w || ff.right.test(x));
    if (ops_.length === 0) continue;
    tag(span(ops_), {
      pattern: "pt.false_friend",
      given: w,
      expected: expected.filter((x) => ff.right.test(x)).join(" "),
      pair: [ff.word, ff.looksLike],
      confidence: "high"
    });
  }
  for (const o of ops) {
    if (used.has(o)) continue;
    if (o.op === "sub") {
      const { given: g, expected: e } = o;
      const pair = [g, e];
      const before = expected[o.at - 1];
      const after = expected[o.at + 1];
      if (withoutAccents3(g) === withoutAccents3(e)) {
        tag(
          o,
          choice ? { pattern: "pt.accent", given: g, expected: e, pair, confidence: "high" } : null
        );
        continue;
      }
      if (otherPerson4(g, e, subjectBefore2(expected, o.at))) {
        tag(o, { pattern: "pt.verb_person", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if (genderUnknown2(g, e, expected, o.at)) {
        tag(o, null);
        continue;
      }
      if (pairIn4(GENDER_PAIRS3, g, e)) {
        const differs = after !== void 0 && PT_GENDER_ES[after] !== void 0;
        tag(o, {
          pattern: differs ? "pt.gender_es" : "pt.gender",
          given: differs ? `${g} ${after}` : g,
          expected: differs ? `${e} ${after}` : e,
          pair: differs ? [`${g} ${after}`, `${e} ${after}`] : pair,
          confidence: "high"
        });
        continue;
      }
      if (genderSwap4(g, e) && before !== void 0 && ADJECTIVE_CONTEXT2.has(before) && !isVerbForm2(g) && !isVerbForm2(e)) {
        tag(o, { pattern: "pt.gender", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if (SPANISH_ONLY4.has(g) || g === "no" && e === "não") {
        tag(o, { pattern: "pt.spanish_leak", given: g, expected: e, pair, confidence: "high" });
        continue;
      }
      if (!choice) {
        const spelled = spanishSpelling2(g, e);
        if (spelled && (spelled === "high" || !ctx.properNouns.has(e))) {
          tag(o, { pattern: "pt.spelling_es", given: g, expected: e, pair, confidence: spelled });
          continue;
        }
      }
      if (!choice && (sameVerb3(g, e) || genderSwap4(g, e))) {
        tag(o, { pattern: "confusion", given: g, expected: e, pair, confidence: "medium" });
        continue;
      }
    } else if (o.op === "ins") {
      if (SPANISH_ONLY4.has(o.given)) {
        tag(o, { pattern: "pt.spanish_leak", given: o.given, expected: "", confidence: "high" });
      }
    }
  }
  return { tags, used };
}
function wholeAnswer4(ctx) {
  if (ctx.input.response.kind !== "text") return null;
  const wanted = findExpression3(ctx.expected, false);
  const wrote = findExpression3(ctx.given, true);
  if (!wanted || !wrote || wanted.expr === wrote.expr) return null;
  if (containsExpression2(ctx.expected, wrote.expr)) return null;
  if (withoutAccents3(wrote.expr).replace(/a$/, "o") === withoutAccents3(wanted.expr).replace(/a$/, "o"))
    return null;
  const exact = ctx.given.slice(wrote.start, wrote.start + wrote.len).join(" ") === wrote.expr;
  return [
    {
      pattern: "confusion",
      given: wrote.expr,
      expected: wanted.expr,
      pair: [wrote.expr, wanted.expr],
      confidence: exact ? "high" : "medium"
    }
  ];
}
function ignore3(ctx) {
  if (ctx.input.response.kind !== "text") return null;
  const spanish = ctx.given.filter((w) => SPANISH_ONLY4.has(w)).length;
  if (ctx.given.length >= 3 && spanish * 2 > ctx.given.length) return "off_target";
  const wanted = findExpression3(ctx.expected, false);
  if (!wanted || wanted.len !== ctx.expected.length) return null;
  return findExpression3(ctx.given, true) ? null : "off_target";
}
var POSSESSIVES2 = /* @__PURE__ */ new Set([
  "meu",
  "minha",
  "meus",
  "minhas",
  "seu",
  "sua",
  "seus",
  "suas",
  "nosso",
  "nossa",
  "nossos",
  "nossas",
  "teu",
  "tua"
]);
var ARTICLES4 = /* @__PURE__ */ new Set(["o", "a", "os", "as"]);
function possiblyValid3(ctx) {
  const nonEq = ctx.ops.filter((o) => o.op !== "eq");
  if (nonEq.length === 0) return false;
  return nonEq.every((o) => {
    const k = ctx.ops.indexOf(o);
    const next = ctx.ops[k + 1];
    const nextWord = next ? next.op === "del" ? next.expected : next.given : void 0;
    if (o.op === "del") {
      if (SUBJECTS4.has(o.expected)) return true;
      const word = ctx.expected[o.at + 1] ?? "";
      return ARTICLES4.has(o.expected) && (POSSESSIVES2.has(word) || ctx.properNouns.has(word));
    }
    if (o.op === "sub") return genderUnknown2(o.given, o.expected, ctx.expected, o.at);
    if (o.op === "ins") {
      if (SUBJECTS4.has(o.given)) return true;
      return ARTICLES4.has(o.given) && nextWord !== void 0 && (POSSESSIVES2.has(nextWord) || ctx.properNouns.has(nextWord));
    }
    return false;
  });
}
function retag4(t) {
  if (t.pattern === "vocab_meaning" && t.pair) {
    const [word, chosen] = t.pair.map((x) => x.toLowerCase().trim());
    const ff = falseFriendOf2(word);
    if (ff && withoutAccents3(chosen) === withoutAccents3(ff.looksLike.replace(/\(.*\)/, ""))) {
      return { ...t, pattern: "pt.false_friend", pair: [ff.word, ff.looksLike] };
    }
    if (tablesOf2(word).length > 0) return { ...t, pattern: "pt.verb_person" };
  }
  if (t.pattern === "confusion" && t.pair && otherPerson4(t.pair[0], t.pair[1], false)) {
    return { ...t, pattern: "pt.verb_person" };
  }
  return t;
}
registerRulePack("pt", "es", { classify: classify5, wholeAnswer: wholeAnswer4, ignore: ignore3, retag: retag4, possiblyValid: possiblyValid3 });

// shared/coachKits.ts
var courseKey = (c) => `${c.target}<${c.source}`;
var duel = (sentence, answer, wrong, help) => ({
  sentence,
  answer,
  options: [answer, ...wrong],
  help
});
var KITS = {};
function registerCoachKit(target, source, kit) {
  KITS[`${target}<${source}`] = kit;
}
var coachKit = (c) => KITS[courseKey(c)] ?? null;
var kitCourses = () => Object.keys(KITS);

// shared/coachText.ts
var pairOf = (s) => {
  const ex = s.examples[0];
  return [ex?.given ?? s.pair?.[0] ?? "", ex?.expected ?? s.pair?.[1] ?? ""];
};
var named = (names) => (code) => names[code] ?? code;
var guillemets = (w) => `«${w}»`;
var curly = (w) => `“${w}”`;
var NNBSP = " ";
var frQuote = (w) => `«${NNBSP}${w}${NNBSP}»`;
function genericCopies(q6, t) {
  return {
    confusion: (s) => {
      const [a, b] = s.pair ?? pairOf(s);
      return { title: t.confusion(q6(a), q6(b)), explain: t.confusionExplain };
    },
    sound_alike: (s) => {
      const [g, e] = pairOf(s);
      const phrase = g.includes(" ") || e.includes(" ");
      return {
        title: t.soundAlike(q6(e), q6(g)),
        explain: phrase ? t.soundAlikePhraseExplain : t.soundAlikeExplain
      };
    },
    vocab_meaning: (s) => {
      const [word, chosen] = s.pair ?? ["", ""];
      const right = s.examples[0]?.expected ?? "";
      return {
        title: t.meaningTitle(q6(word), q6(chosen)),
        explain: t.meaningExplain(q6(word), q6(right))
      };
    },
    spelling: (s) => {
      const [g, e] = pairOf(s);
      return { title: t.spelling(q6(g), q6(e)), explain: t.spellingExplain };
    },
    missing_word: (s) => {
      const [, e] = pairOf(s);
      return { title: t.missing(q6(e)), explain: t.missingExplain };
    },
    word_order: () => ({ title: t.orderTitle, explain: t.orderExplain })
  };
}
var ES_NAMES = {
  en: "inglés",
  es: "español",
  it: "italiano",
  fr: "francés",
  pt: "portugués",
  zh: "chino"
};
var ES = {
  q: guillemets,
  lang: named(ES_NAMES),
  pick: "Elige la correcta",
  build: "Arma la frase",
  spell: "Escríbela bien",
  meaning: (w) => `¿Qué significa ${guillemets(w)}?`,
  answerIn: (c) => `¿Qué responderías en ${named(ES_NAMES)(c)}?`,
  writeFixIn: (c) => `Escríbelo bien en ${named(ES_NAMES)(c)}`,
  writeIn: (c) => `Escríbelo en ${named(ES_NAMES)(c)}`,
  youAnswered: (g) => `Antes respondiste: ${guillemets(g)}`,
  badgeError: "🎯 Tu error real",
  badgeBefore: (g) => `🎯 Antes: ${guillemets(g)}`,
  badgeChose: (g) => `🎯 Antes elegiste ${guillemets(g)}`,
  spellHint: (g) => `escribiste ${guillemets(g)}`,
  yourPattern: "Tu patrón",
  short: { word_order: "Orden", missing_word: "Frase completa", spelling: "Ortografía" },
  generic: genericCopies(guillemets, {
    confusion: (a, b) => `Confundes ${a} con ${b}`,
    confusionExplain: "Son parecidas, pero no significan lo mismo. Vamos a practicarlas una al lado de la otra.",
    soundAlike: (e, g) => `Al escuchar confundes ${e} con ${g}`,
    soundAlikeExplain: "Suenan parecido. Fíjate en la sílaba fuerte y en cómo termina cada una.",
    soundAlikePhraseExplain: "Escucha la frase entera antes de elegir: quién es el sujeto y cómo termina el verbo cambian todo.",
    meaningTitle: (w, c) => `${w} no es ${c}`,
    meaningExplain: (w, r) => `${w} significa ${r}.`,
    spelling: (g, e) => `Escribes ${g} en lugar de ${e}`,
    spellingExplain: "Es la palabra correcta con alguna letra cambiada. Vamos a escribirla un par de veces.",
    missing: (e) => `Te olvidas de ${e}`,
    missingExplain: "La frase necesita esa palabra para estar completa.",
    orderTitle: "El orden de las palabras",
    orderExplain: "Las palabras están bien, pero en otro orden. Vamos a armar frases parecidas."
  }),
  fallbackTitle: "Un error que se repite",
  times: (n) => n === 1 ? "Te pasó 1 vez" : `Te pasó ${n} veces`
};
var EN_NAMES = {
  en: "English",
  es: "Spanish",
  it: "Italian",
  fr: "French",
  pt: "Portuguese",
  zh: "Chinese"
};
var EN = {
  q: curly,
  lang: named(EN_NAMES),
  pick: "Choose the right one",
  build: "Build the sentence",
  spell: "Spell it right",
  meaning: (w) => `What does ${curly(w)} mean?`,
  answerIn: (c) => `What would you answer in ${named(EN_NAMES)(c)}?`,
  writeFixIn: (c) => `Write it correctly in ${named(EN_NAMES)(c)}`,
  writeIn: (c) => `Write it in ${named(EN_NAMES)(c)}`,
  youAnswered: (g) => `Before, you answered: ${curly(g)}`,
  badgeError: "🎯 Your real mistake",
  badgeBefore: (g) => `🎯 Before: ${curly(g)}`,
  badgeChose: (g) => `🎯 You chose ${curly(g)}`,
  spellHint: (g) => `you wrote ${curly(g)}`,
  yourPattern: "Your pattern",
  short: { word_order: "Word order", missing_word: "Full sentence", spelling: "Spelling" },
  generic: genericCopies(curly, {
    confusion: (a, b) => `You mix up ${a} and ${b}`,
    confusionExplain: "They look alike but don’t mean the same. Let’s practice them side by side.",
    soundAlike: (e, g) => `When listening, you mix up ${e} and ${g}`,
    soundAlikeExplain: "They sound alike. Listen for the stressed syllable and how each one ends.",
    soundAlikePhraseExplain: "Listen to the whole phrase before choosing: who the subject is and how the verb ends change everything.",
    meaningTitle: (w, c) => `${w} isn’t ${c}`,
    meaningExplain: (w, r) => `${w} means ${r}.`,
    spelling: (g, e) => `You write ${g} instead of ${e}`,
    spellingExplain: "It’s the right word with a letter off. Let’s write it a couple of times.",
    missing: (e) => `You leave out ${e}`,
    missingExplain: "The sentence needs that word to be complete.",
    orderTitle: "Word order",
    orderExplain: "The words are right, but in a different order. Let’s build similar sentences."
  }),
  fallbackTitle: "A mistake you repeat",
  times: (n) => n === 1 ? "Happened once" : `Happened ${n} times`
};
var IT_NAMES = {
  en: "inglese",
  es: "spagnolo",
  it: "italiano",
  fr: "francese",
  pt: "portoghese",
  zh: "cinese"
};
var IT = {
  q: guillemets,
  lang: named(IT_NAMES),
  pick: "Scegli quella giusta",
  build: "Componi la frase",
  spell: "Scrivila bene",
  meaning: (w) => `Che cosa significa ${guillemets(w)}?`,
  answerIn: (c) => `Che cosa risponderesti in ${named(IT_NAMES)(c)}?`,
  writeFixIn: (c) => `Scrivilo bene in ${named(IT_NAMES)(c)}`,
  writeIn: (c) => `Scrivilo in ${named(IT_NAMES)(c)}`,
  youAnswered: (g) => `Prima avevi risposto: ${guillemets(g)}`,
  badgeError: "🎯 Il tuo errore vero",
  badgeBefore: (g) => `🎯 Prima: ${guillemets(g)}`,
  badgeChose: (g) => `🎯 Prima hai scelto ${guillemets(g)}`,
  spellHint: (g) => `hai scritto ${guillemets(g)}`,
  yourPattern: "Il tuo schema",
  short: { word_order: "Ordine", missing_word: "Frase completa", spelling: "Ortografia" },
  generic: genericCopies(guillemets, {
    confusion: (a, b) => `Confondi ${a} con ${b}`,
    confusionExplain: "Si somigliano, ma non vogliono dire la stessa cosa. Le esercitiamo una accanto all’altra.",
    soundAlike: (e, g) => `Ascoltando confondi ${e} con ${g}`,
    soundAlikeExplain: "Suonano simili. Fai attenzione alla sillaba accentata e a come finisce ciascuna.",
    soundAlikePhraseExplain: "Ascolta tutta la frase prima di scegliere: chi è il soggetto e come finisce il verbo cambiano tutto.",
    meaningTitle: (w, c) => `${w} non è ${c}`,
    meaningExplain: (w, r) => `${w} significa ${r}.`,
    spelling: (g, e) => `Scrivi ${g} invece di ${e}`,
    spellingExplain: "È la parola giusta con qualche lettera sbagliata. La scriviamo un paio di volte.",
    missing: (e) => `Ti dimentichi ${e}`,
    missingExplain: "La frase ha bisogno di quella parola per essere completa.",
    orderTitle: "L’ordine delle parole",
    orderExplain: "Le parole sono giuste, ma in un altro ordine. Costruiamo frasi simili."
  }),
  fallbackTitle: "Un errore che si ripete",
  times: (n) => n === 1 ? "Ti è successo 1 volta" : `Ti è successo ${n} volte`
};
var FR_NAMES = {
  en: "anglais",
  es: "espagnol",
  it: "italien",
  fr: "français",
  pt: "portugais",
  zh: "chinois"
};
var FR = {
  q: frQuote,
  lang: named(FR_NAMES),
  pick: "Choisis la bonne réponse",
  build: "Construis la phrase",
  spell: "Écris-le correctement",
  meaning: (w) => `Que veut dire ${frQuote(w)}${NNBSP}?`,
  answerIn: (c) => `Que répondrais-tu en ${named(FR_NAMES)(c)}${NNBSP}?`,
  writeFixIn: (c) => `Écris-le correctement en ${named(FR_NAMES)(c)}`,
  writeIn: (c) => `Écris-le en ${named(FR_NAMES)(c)}`,
  youAnswered: (g) => `Tu avais répondu${NNBSP}: ${frQuote(g)}`,
  badgeError: "🎯 Ta vraie erreur",
  badgeBefore: (g) => `🎯 Avant${NNBSP}: ${frQuote(g)}`,
  badgeChose: (g) => `🎯 Tu avais choisi ${frQuote(g)}`,
  spellHint: (g) => `tu as écrit ${frQuote(g)}`,
  yourPattern: "Ton point faible",
  short: { word_order: "Ordre", missing_word: "Phrase complète", spelling: "Orthographe" },
  generic: genericCopies(frQuote, {
    confusion: (a, b) => `Tu confonds ${a} et ${b}`,
    confusionExplain: "Ils se ressemblent, mais ne veulent pas dire la même chose. On les travaille côte à côte.",
    soundAlike: (e, g) => `À l’écoute, tu confonds ${e} et ${g}`,
    soundAlikeExplain: "Ils se ressemblent à l’oreille. Repère la syllabe accentuée et la fin de chaque mot.",
    soundAlikePhraseExplain: "Écoute toute la phrase avant de choisir : le sujet et la fin du verbe changent tout.",
    meaningTitle: (w, c) => `${w} ne veut pas dire ${c}`,
    meaningExplain: (w, r) => `${w} veut dire ${r}.`,
    spelling: (g, e) => `Tu écris ${g} au lieu de ${e}`,
    spellingExplain: "C’est le bon mot, avec une lettre qui change. On va l’écrire deux ou trois fois.",
    missing: (e) => `Tu oublies ${e}`,
    missingExplain: "La phrase a besoin de ce mot pour être complète.",
    orderTitle: "L’ordre des mots",
    orderExplain: "Les mots sont bons, mais dans un autre ordre. On va construire des phrases semblables."
  }),
  fallbackTitle: "Une erreur qui revient",
  times: (n) => n === 1 ? "C’est arrivé 1 fois" : `C’est arrivé ${n} fois`
};
var PT_NAMES = {
  en: "inglês",
  es: "espanhol",
  it: "italiano",
  fr: "francês",
  pt: "português",
  zh: "chinês"
};
var PT = {
  q: curly,
  lang: named(PT_NAMES),
  pick: "Escolha a certa",
  build: "Monte a frase",
  spell: "Escreva certo",
  meaning: (w) => `O que significa ${curly(w)}?`,
  answerIn: (c) => `O que você responderia em ${named(PT_NAMES)(c)}?`,
  writeFixIn: (c) => `Escreva certo em ${named(PT_NAMES)(c)}`,
  writeIn: (c) => `Escreva em ${named(PT_NAMES)(c)}`,
  youAnswered: (g) => `Antes você respondeu: ${curly(g)}`,
  badgeError: "🎯 Seu erro real",
  badgeBefore: (g) => `🎯 Antes: ${curly(g)}`,
  badgeChose: (g) => `🎯 Antes você escolheu ${curly(g)}`,
  spellHint: (g) => `você escreveu ${curly(g)}`,
  yourPattern: "Seu padrão",
  short: { word_order: "Ordem", missing_word: "Frase completa", spelling: "Ortografia" },
  generic: genericCopies(curly, {
    confusion: (a, b) => `Você confunde ${a} com ${b}`,
    confusionExplain: "São parecidas, mas não significam a mesma coisa. Vamos praticar uma ao lado da outra.",
    soundAlike: (e, g) => `Ao ouvir, você confunde ${e} com ${g}`,
    soundAlikeExplain: "Elas soam parecido. Repare na sílaba tônica e em como cada uma termina.",
    soundAlikePhraseExplain: "Ouça a frase inteira antes de escolher: quem é o sujeito e como o verbo termina mudam tudo.",
    meaningTitle: (w, c) => `${w} não é ${c}`,
    meaningExplain: (w, r) => `${w} significa ${r}.`,
    spelling: (g, e) => `Você escreve ${g} em vez de ${e}`,
    spellingExplain: "É a palavra certa com alguma letra trocada. Vamos escrevê-la algumas vezes.",
    missing: (e) => `Você esquece ${e}`,
    missingExplain: "A frase precisa dessa palavra para ficar completa.",
    orderTitle: "A ordem das palavras",
    orderExplain: "As palavras estão certas, mas em outra ordem. Vamos montar frases parecidas."
  }),
  fallbackTitle: "Um erro que se repete",
  times: (n) => n === 1 ? "Aconteceu 1 vez" : `Aconteceu ${n} vezes`
};
var COACH_TEXT = {
  es: ES,
  en: EN,
  it: IT,
  fr: FR,
  pt: PT
};
var coachText = (source) => COACH_TEXT[source] ?? ES;

// shared/coachKitEnEs.ts
var { q } = coachText("es");
var CATALOG = {
  "en.perfect_participle": (s) => {
    const [g, e] = pairOf(s);
    const varied3 = new Set(s.examples.map((x) => x.expected)).size > 1;
    return {
      title: varied3 ? "Con have/has no usas el participio" : g ? `Con have/has usas ${q(g)} en lugar de ${q(e)}` : "Te falta el have/has del present perfect",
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
  "en.l1_leak": (s) => {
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
  // El orden base del inglés (reemplaza al genérico).
  word_order: () => ({
    title: "El orden de las palabras",
    explain: "En inglés el orden base es quién + verbo + lo demás: «I play the guitar every day»."
  })
};
var SHORT = {
  "en.perfect_participle": "have + participio",
  "en.perfect_time": "Present perfect",
  "en.past_tense": "Pasado",
  "en.verb_form": "Forma del verbo",
  "en.was_were": "was / were",
  "en.be_agreement": "am / is / are",
  "en.third_person_s": "La -s de he/she",
  "en.false_friend": "Falso amigo",
  "en.l1_leak": "Sin español",
  "en.twice": "once / twice",
  "en.article": "Artículos",
  "en.a_an": "a / an",
  "en.too": "too"
};
var DRILLS = {
  "en.perfect_participle": {
    duels: [
      duel("She has ___ to the supermarket.", "gone", ["went", "go"], "Se fue al supermercado."),
      duel(
        "I have ___ three emails today.",
        "written",
        ["wrote", "write"],
        "Escribí tres mails hoy."
      ),
      duel("We have ___ a lot of photos.", "taken", ["took", "taking"], "Sacamos muchas fotos."),
      duel(
        "Have you ever ___ to a famous person?",
        "spoken",
        ["spoke", "speak"],
        "¿Alguna vez hablaste con alguien famoso?"
      ),
      duel("He has ___ his keys again.", "lost", ["lose", "losing"], "Perdió las llaves otra vez."),
      duel(
        "They have ___ that movie twice.",
        "seen",
        ["saw", "see"],
        "Vieron esa película dos veces."
      ),
      duel("I have never ___ sushi.", "eaten", ["ate", "eat"], "Nunca comí sushi."),
      duel("She has ___ the book already.", "read", ["reading", "reads"], "Ya leyó el libro.")
    ],
    builds: [
      { sentence: "She has gone to work.", help: "Se fue a trabajar." },
      { sentence: "I have written a long email.", help: "Escribí un mail largo." },
      { sentence: "We have never seen snow.", help: "Nunca vimos nieve." }
    ]
  },
  "en.perfect_time": {
    duels: [
      duel("I ___ to Paris two years ago.", "went", ["have gone"], "Fui a París hace dos años."),
      duel(
        "I have visited five countries ___.",
        "so far",
        ["ago", "yesterday"],
        "Hasta ahora visité cinco países."
      ),
      duel("She ___ me yesterday.", "called", ["has called"], "Me llamó ayer."),
      duel(
        "We have lived here ___ 2020.",
        "since",
        ["ago", "last year"],
        "Vivimos aquí desde 2020."
      ),
      duel(
        "They ___ the house last year.",
        "bought",
        ["have bought"],
        "Compraron la casa el año pasado."
      ),
      duel("Have you finished ___?", "yet", ["yesterday", "ago"], "¿Ya terminaste?")
    ],
    builds: [
      { sentence: "I saw her two days ago.", help: "La vi hace dos días." },
      { sentence: "We have been here since Monday.", help: "Estamos aquí desde el lunes." }
    ]
  },
  "en.past_tense": {
    duels: [
      duel("Yesterday I ___ a long email.", "wrote", ["write"], "Ayer escribí un mail largo."),
      duel("Last week we ___ to the beach.", "went", ["go"], "La semana pasada fuimos a la playa."),
      duel(
        "She ___ a new phone on Monday.",
        "bought",
        ["buys", "buy"],
        "El lunes se compró un teléfono nuevo."
      ),
      duel("I ___ the train this morning.", "took", ["take"], "Esta mañana tomé el tren."),
      duel(
        "He ___ me the truth last night.",
        "told",
        ["tells", "tell"],
        "Anoche me dijo la verdad."
      ),
      duel("We ___ pizza for dinner yesterday.", "ate", ["eat"], "Ayer cenamos pizza.")
    ],
    builds: [
      { sentence: "I wrote a letter yesterday.", help: "Ayer escribí una carta." },
      { sentence: "We went to the cinema last night.", help: "Anoche fuimos al cine." }
    ]
  },
  "en.was_were": {
    duels: [
      duel("She ___ very happy.", "was", ["were"], "Ella estaba muy feliz."),
      duel("They ___ at home last night.", "were", ["was"], "Anoche estaban en casa."),
      duel("I ___ tired after work.", "was", ["were"], "Estaba cansado después del trabajo."),
      duel("You ___ right!", "were", ["was"], "¡Tenías razón!"),
      duel("The children ___ in the garden.", "were", ["was"], "Los niños estaban en el jardín."),
      duel(
        "My brother ___ a student last year.",
        "was",
        ["were"],
        "Mi hermano era estudiante el año pasado."
      ),
      duel("We ___ late for the class.", "were", ["was"], "Llegamos tarde a la clase.")
    ],
    builds: [
      { sentence: "They were very happy.", help: "Estaban muy felices." },
      { sentence: "I was a student last year.", help: "El año pasado era estudiante." }
    ]
  },
  "en.be_agreement": {
    duels: [
      duel("I ___ a teacher.", "am", ["is", "are"], "Soy profesor."),
      duel("They ___ tired.", "are", ["is", "am"], "Están cansados."),
      duel("She ___ my sister.", "is", ["are", "am"], "Ella es mi hermana."),
      duel("We ___ from Mexico.", "are", ["is", "am"], "Somos de México."),
      duel("It ___ cold today.", "is", ["are", "am"], "Hoy hace frío."),
      duel("You ___ very kind.", "are", ["is", "am"], "Eres muy amable.")
    ],
    builds: [
      { sentence: "We are from Argentina.", help: "Somos de Argentina." },
      { sentence: "She is my best friend.", help: "Ella es mi mejor amiga." }
    ]
  },
  "en.third_person_s": {
    duels: [
      duel("She ___ tennis on Sundays.", "plays", ["play"], "Ella juega al tenis los domingos."),
      duel("He ___ in a bank.", "works", ["work"], "Él trabaja en un banco."),
      duel(
        "My mother ___ coffee every morning.",
        "drinks",
        ["drink"],
        "Mi mamá toma café todas las mañanas."
      ),
      duel("It ___ a lot in April.", "rains", ["rain"], "Llueve mucho en abril."),
      duel("They ___ English at school.", "study", ["studies"], "Estudian inglés en la escuela."),
      duel(
        "Tom ___ to music every day.",
        "listens",
        ["listen"],
        "Tom escucha música todos los días."
      ),
      duel("She ___ TV at night.", "watches", ["watch"], "Ella mira televisión a la noche.")
    ],
    builds: [
      { sentence: "He plays the guitar every day.", help: "Él toca la guitarra todos los días." },
      { sentence: "She lives in London.", help: "Ella vive en Londres." }
    ]
  },
  "en.false_friend": {
    duels: [
      duel("I wrote a very ___ email.", "long", ["large"], "Escribí un mail muy largo."),
      duel("I ___ live in Madrid.", "currently", ["actually"], "Actualmente vivo en Madrid."),
      duel(
        "She is ___. The baby comes in May.",
        "pregnant",
        ["embarrassed"],
        "Está embarazada. El bebé llega en mayo."
      ),
      duel(
        "I need to ___ the meeting at nine.",
        "attend",
        ["assist"],
        "Tengo que asistir a la reunión a las nueve."
      ),
      duel(
        "He is very ___: he cries at every movie.",
        "sensitive",
        ["sensible"],
        "Es muy sensible: llora en todas las películas."
      ),
      duel(
        "I bought a novel at the ___.",
        "bookstore",
        ["library"],
        "Compré una novela en la librería."
      ),
      duel(
        "Put the papers in the blue ___.",
        "folder",
        ["carpet"],
        "Pon los papeles en la carpeta azul."
      ),
      duel("The party was a great ___.", "success", ["exit"], "La fiesta fue un gran éxito."),
      duel(
        "They had an ___ about money.",
        "argument",
        ["discussion"],
        "Tuvieron una discusión por dinero."
      ),
      duel(
        "My cousins and uncles are my ___.",
        "relatives",
        ["parents"],
        "Mis primos y tíos son mis parientes."
      )
    ],
    builds: [
      { sentence: "I wrote a long email.", help: "Escribí un mail largo." },
      { sentence: "I currently work from home.", help: "Actualmente trabajo desde casa." }
    ]
  },
  "en.l1_leak": {
    duels: [
      duel("___ name is Ana.", "My", ["Mi"], "Mi nombre es Ana."),
      duel("Bread ___ milk, please.", "and", ["y"], "Pan y leche, por favor."),
      duel("This is ___ brother.", "my", ["mi"], "Este es mi hermano."),
      duel("I live ___ Buenos Aires.", "in", ["en"], "Vivo en Buenos Aires."),
      duel("She is ___ friend.", "my", ["mi"], "Ella es mi amiga."),
      duel("Coffee ___ tea?", "or", ["o"], "¿Café o té?")
    ],
    builds: [
      { sentence: "My name is Ana.", help: "Mi nombre es Ana." },
      { sentence: "I like bread and cheese.", help: "Me gusta el pan y el queso." }
    ]
  },
  "en.twice": {
    duels: [
      duel(
        "I have been to England ___.",
        "twice",
        ["two times"],
        "Estuve en Inglaterra dos veces."
      ),
      duel(
        "I go to the gym ___ a week.",
        "twice",
        ["two times"],
        "Voy al gimnasio dos veces por semana."
      ),
      duel("I only saw him ___.", "once", ["one time"], "Lo vi una sola vez."),
      duel("We meet ___ a month.", "once", ["one time"], "Nos vemos una vez por mes.")
    ],
    builds: [
      { sentence: "I have been there twice.", help: "Estuve allí dos veces." },
      { sentence: "We eat out once a week.", help: "Comemos afuera una vez por semana." }
    ]
  },
  "en.article": {
    duels: [
      duel("I am ___ teacher.", "a", ["(nada)"], "Soy profesor."),
      duel("I like ___ music.", "(nada)", ["the"], "Me gusta la música."),
      duel("She is ___ engineer.", "an", ["(nada)"], "Ella es ingeniera."),
      duel("___ life is beautiful.", "(nada)", ["The"], "La vida es hermosa."),
      duel("He has ___ car.", "a", ["(nada)"], "Él tiene auto."),
      duel("I play ___ guitar.", "the", ["(nada)"], "Toco la guitarra.")
    ],
    builds: [
      { sentence: "I am a doctor.", help: "Soy médico." },
      { sentence: "I love music.", help: "Me encanta la música." }
    ]
  },
  "en.a_an": {
    duels: [
      duel("I eat ___ apple every day.", "an", ["a"], "Como una manzana todos los días."),
      duel("She has ___ car.", "a", ["an"], "Ella tiene un auto."),
      duel("It takes ___ hour.", "an", ["a"], "Lleva una hora."),
      duel("He goes to ___ university in Spain.", "a", ["an"], "Va a una universidad en España."),
      duel("I need ___ umbrella.", "an", ["a"], "Necesito un paraguas."),
      duel("This is ___ easy question.", "an", ["a"], "Esta es una pregunta fácil.")
    ],
    builds: [
      { sentence: "I have an orange and a banana.", help: "Tengo una naranja y una banana." }
    ]
  },
  "en.too": {
    duels: [
      duel(
        "— Nice to meet you. — Nice to meet you ___.",
        "too",
        ["also"],
        "— Encantado. — Igualmente."
      ),
      duel(
        "— Have a nice day! — You ___!",
        "too",
        ["also"],
        "— ¡Que tengas un lindo día! — ¡Igualmente!"
      ),
      duel(
        "— I love you. — I love you ___.",
        "too",
        ["also"],
        "— Te quiero. — Yo también te quiero."
      ),
      duel("— I am hungry. — Me ___!", "too", ["also"], "— Tengo hambre. — ¡Yo también!")
    ],
    builds: [{ sentence: "Nice to meet you too.", help: "Encantado de conocerte también." }]
  }
};
var PROBES = {
  // A1: lo primero que se le escapa a un hispanohablante.
  basic: [
    {
      kind: "choice",
      pattern: "en.be_agreement",
      sentence: "They ___ tired.",
      answer: "are",
      wrong: ["is"],
      help: "Están cansados."
    },
    {
      kind: "choice",
      pattern: "en.third_person_s",
      sentence: "She ___ tennis on Sundays.",
      answer: "plays",
      wrong: ["play"],
      help: "Ella juega al tenis los domingos."
    },
    {
      kind: "choice",
      pattern: "en.a_an",
      sentence: "I eat ___ apple every day.",
      answer: "an",
      wrong: ["a"],
      help: "Como una manzana todos los días."
    },
    {
      kind: "choice",
      pattern: "en.false_friend",
      sentence: "I wrote a very ___ email.",
      answer: "long",
      wrong: ["large"],
      help: "Escribí un correo muy largo."
    },
    {
      kind: "choice",
      pattern: "en.too",
      sentence: "— Nice to meet you. — Nice to meet you ___.",
      answer: "too",
      wrong: ["also"],
      help: "— Encantado. — Igualmente."
    },
    { kind: "write", source: "Mi hermano es alto.", answer: "My brother is tall.", accepted: [] }
  ],
  // A2 en adelante: tiempos verbales y calcos.
  intermediate: [
    {
      kind: "choice",
      pattern: "en.was_were",
      sentence: "They ___ at home last night.",
      answer: "were",
      wrong: ["was"],
      help: "Anoche estaban en casa."
    },
    {
      kind: "choice",
      pattern: "en.perfect_participle",
      sentence: "She has ___ to the supermarket.",
      answer: "gone",
      wrong: ["went", "go"],
      help: "Se fue al supermercado."
    },
    {
      kind: "choice",
      pattern: "en.perfect_time",
      sentence: "I ___ to Paris two years ago.",
      answer: "went",
      wrong: ["have gone"],
      help: "Fui a París hace dos años."
    },
    {
      kind: "choice",
      pattern: "en.twice",
      sentence: "I have been to England ___.",
      answer: "twice",
      wrong: ["two times"],
      help: "Estuve en Inglaterra dos veces."
    },
    {
      kind: "choice",
      pattern: "en.false_friend",
      sentence: "I ___ live in Madrid.",
      answer: "currently",
      wrong: ["actually"],
      help: "Actualmente vivo en Madrid."
    },
    {
      kind: "write",
      source: "Ayer escribí un correo largo.",
      answer: "Yesterday I wrote a long email.",
      accepted: ["I wrote a long email yesterday."]
    }
  ]
};
registerCoachKit("en", "es", { catalog: CATALOG, short: SHORT, drills: DRILLS, probes: PROBES });

// shared/coachKitItEs.ts
var { q: q2 } = coachText("es");
var PASSATO2 = /^(ho|hai|ha|abbiamo|avete|hanno|sono|sei|è|siamo|siete)\s+\S+$/i;
var EXPRESSION_MEANING = {
  ciao: "hola o adiós, entre amigos",
  buongiorno: "buenos días",
  buonasera: "buenas tardes o buenas noches, al saludar",
  buonanotte: "buenas noches, al irse a dormir",
  arrivederci: "adiós",
  "a presto": "hasta pronto",
  "a dopo": "hasta luego",
  "a domani": "hasta mañana",
  prego: "de nada (o «adelante», al ofrecer algo)",
  grazie: "gracias",
  piacere: "mucho gusto",
  scusa: "perdón (a un amigo)",
  scusi: "perdón (de usted)",
  "per favore": "por favor",
  salve: "hola, más formal"
};
var same = (title, explain) => {
  return (s) => {
    const [g, e] = pairOf(s);
    return { title: title(g, e), explain };
  };
};
var CATALOG2 = {
  // Dos expresiones del curso: qué significa cada una (si no, el texto genérico).
  confusion: (s, target) => {
    const [a, b] = s.pair ?? pairOf(s);
    const ma = EXPRESSION_MEANING[a];
    const mb = EXPRESSION_MEANING[b];
    if (ma && mb) {
      return {
        title: `Confundes ${q2(a)} con ${q2(b)}`,
        explain: `${q2(a)} es ${ma}; ${q2(b)} es ${mb}.`
      };
    }
    return coachText("es").generic.confusion(s, target);
  },
  "it.aux_choice": same(
    (g, e) => `Usas ${q2(g)} en lugar de ${q2(e)} en el pasado`,
    "La mayoría de los verbos forman el passato prossimo con «avere»: ho dormito, ho mangiato. Con «essere» van los de movimiento o cambio (sono andato, è nata) y los reflexivos (mi sono alzato)."
  ),
  "it.aux_missing": same(
    (_, e) => `Te falta ${q2(e)} antes del participio`,
    "En español el pasado es una sola palabra (hablé). En italiano el passato prossimo lleva dos: ho parlato, sono andato."
  ),
  "it.participle": (s) => {
    const [g, e] = pairOf(s);
    const varied3 = new Set(s.examples.map((x) => x.expected)).size > 1;
    return {
      title: varied3 ? "Con ho/ha no usas el participio" : `Con ho/ha usas ${q2(g)} en lugar de ${q2(e)}`,
      explain: "Después de ho, hai, ha… va el participio: ho fatto, ho preso, ho parlato. No el presente (faccio, prendo, parlo)."
    };
  },
  "it.passato": (s) => {
    const [g, e] = pairOf(s);
    const word = s.pair?.[0] ?? "";
    const explain = "«Ho + participio» es el pasado que más se usa en italiano: «ho letto» es «leí» y «ho visto» es «vi». Con ieri, sabato o la settimana scorsa va este pasado.";
    if (PASSATO2.test(word)) return { title: `${q2(word)} es pasado: ${q2(e)}`, explain };
    return { title: `Te quedas en presente: ${q2(g)} en lugar de ${q2(e)}`, explain };
  },
  "it.verb_person": (s) => {
    const [g, e] = pairOf(s);
    const word = s.pair?.[0] ?? "";
    const table = conjugationOf(g, e, word);
    const explain = table ? `Cada persona tiene su forma: ${table}.` : "Cada persona tiene su forma: io parlo, tu parli, lui/lei parla, noi parliamo, voi parlate, loro parlano.";
    if (new Set(s.examples.map((x) => x.expected)).size > 1) {
      return { title: "Mezclas las personas del verbo", explain };
    }
    if (conjugationOf(word) && !conjugationOf(g)) {
      return { title: `${q2(word)} es ${q2(e)}, no ${q2(g)}`, explain };
    }
    return { title: `Cambias la persona del verbo: ${q2(g)} en lugar de ${q2(e)}`, explain };
  },
  "it.lui_lei": () => ({
    title: "Confundes «lui» y «lei»",
    explain: "Parece al revés, pero «lui» es él y «lei» es ella. «Lei» con mayúscula también es «usted»."
  }),
  "it.spanish_leak": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e ? `Se te cuela el español: ${q2(g)} en lugar de ${q2(e)}` : `Se te cuela el español: ${q2(g)}`,
      explain: "Pasa cuando escribes rápido pensando en español: «y» es «e», «que» es «che», «bueno» es «buono». Lee la frase en voz baja antes de enviarla."
    };
  },
  "it.spelling_c": same(
    (g, e) => `Escribes ${q2(g)} en lugar de ${q2(e)}`,
    "En italiano «ci» y «ce» suenan como «chi» y «che» del español: arrivederci, cena. Con h, «chi» y «che» suenan como «qui» y «que»: chiave, perché."
  ),
  "it.spelling_bv": same(
    (g, e) => `Escribes ${q2(g)} en lugar de ${q2(e)}`,
    "En español la b y la v suenan igual; en italiano no, y cada palabra lleva la suya: arrivederci, bevuto, vino, bambino."
  ),
  "it.double_consonant": same(
    (g, e) => `Te falta la doble: ${q2(g)} en lugar de ${q2(e)}`,
    "En italiano las consonantes dobles se escriben y se pronuncian más largas: mamma, tutto, bella, notte. Cambian el significado: «nono» es noveno y «nonno», abuelo."
  ),
  "it.spelling_gn_gli": same(
    (g, e) => `Escribes ${q2(g)} en lugar de ${q2(e)}`,
    "La ñ del español se escribe «gn» en italiano (spagnolo, montagna). Y donde el español tiene «li» o «j» suele ir «gli»: familia → famiglia, hijo → figlio."
  ),
  "it.gender": same(
    (g, e) => `Cambias el género: ${q2(g)} en lugar de ${q2(e)}`,
    "La palabra tiene que coincidir con la persona o la cosa: un ragazzo simpatico, una ragazza simpatica. Fíjate en el artículo (il/la, un/una)."
  ),
  "it.article_form": same(
    (g, e) => `Usas ${q2(g)} en lugar de ${q2(e)}`,
    "Antes de s + consonante, z, ps y gn va «lo» (lo studente, lo zaino) y en plural «gli». Antes de vocal va «l’» (l’amico), y en plural también «gli» (gli amici)."
  ),
  "it.possessive_article": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e ? `Te falta ${q2(e)} antes del posesivo` : `Sobra ${q2(g)} con un familiar`,
      explain: "En italiano el posesivo lleva artículo: la mia casa, il tuo libro, i miei amici. Sin artículo sólo con un familiar en singular: mia sorella, tuo padre."
    };
  },
  "it.false_friend": (s) => {
    const [word] = s.pair ?? pairOf(s);
    const ff = IT_FALSE_FRIENDS[word];
    if (!ff) {
      return {
        title: `Falso amigo: ${q2(word)}`,
        explain: `${q2(word)} se parece al español, pero significa otra cosa.`
      };
    }
    const right = ff.right?.[0];
    return {
      title: `Falso amigo: ${q2(word)} significa ${q2(ff.means)}`,
      explain: `Se parece a ${q2(ff.looksLike)}, pero no es lo mismo.${right ? ` Para decir ${q2(ff.looksLike)}: ${q2(right)}.` : ""}`
    };
  }
};
var SHORT2 = {
  "it.aux_choice": "avere / essere",
  "it.aux_missing": "ho + participio",
  "it.participle": "Participio",
  "it.passato": "Passato prossimo",
  "it.verb_person": "Persona del verbo",
  "it.lui_lei": "lui / lei",
  "it.spanish_leak": "Sin español",
  "it.spelling_c": "ci / chi",
  "it.spelling_bv": "b / v",
  "it.double_consonant": "Dobles",
  "it.spelling_gn_gli": "gn / gli",
  "it.gender": "Género",
  "it.article_form": "il / lo / gli",
  "it.possessive_article": "la mia / mia",
  "it.false_friend": "Falso amigo"
};
var DRILLS2 = {
  "it.aux_choice": {
    duels: [
      duel("Ieri ___ andata al mare.", "sono", ["ho"], "Ayer fui a la playa."),
      duel("Sabato ___ dormito fino a tardi.", "ho", ["sono"], "El sábado dormí hasta tarde."),
      duel("Marco ___ arrivato alle nove.", "è", ["ha"], "Marco llegó a las nueve."),
      duel("Noi ___ mangiato una pizza.", "abbiamo", ["siamo"], "Comimos una pizza."),
      duel("Le amiche ___ uscite insieme.", "sono", ["hanno"], "Las amigas salieron juntas."),
      duel("Mi ___ alzato presto.", "sono", ["ho"], "Me levanté temprano.")
    ],
    builds: [
      { sentence: "Sono andata al cinema.", help: "Fui al cine." },
      { sentence: "Ho dormito molto bene.", help: "Dormí muy bien." },
      { sentence: "Marco è tornato a casa.", help: "Marco volvió a casa." }
    ]
  },
  "it.aux_missing": {
    duels: [
      duel("Ieri ___ con mia sorella.", "ho parlato", ["parlato"], "Ayer hablé con mi hermana."),
      duel(
        "La settimana scorsa ___ a Roma.",
        "sono andato",
        ["andato"],
        "La semana pasada fui a Roma."
      ),
      duel("Stamattina ___ un caffè.", "ho bevuto", ["bevuto"], "Esta mañana tomé un café."),
      duel(
        "Ieri sera ___ un bel film.",
        "abbiamo visto",
        ["visto"],
        "Anoche vimos una buena película."
      ),
      duel("Domenica ___ la spesa.", "ho fatto", ["fatto"], "El domingo hice las compras.")
    ],
    builds: [
      { sentence: "Ho parlato con Luca.", help: "Hablé con Luca." },
      { sentence: "Abbiamo mangiato molto.", help: "Comimos mucho." }
    ]
  },
  "it.participle": {
    duels: [
      duel(
        "Ho ___ la spesa al supermercato.",
        "fatto",
        ["faccio", "fare"],
        "Hice las compras en el supermercado."
      ),
      duel("Hai ___ il libro?", "letto", ["leggi", "leggere"], "¿Leíste el libro?"),
      duel(
        "Abbiamo ___ il treno delle otto.",
        "preso",
        ["prendiamo", "prendere"],
        "Tomamos el tren de las ocho."
      ),
      duel(
        "Ho ___ una lettera a mia nonna.",
        "scritto",
        ["scrivo", "scrivere"],
        "Le escribí una carta a mi abuela."
      ),
      duel("Che cosa hai ___?", "detto", ["dici", "dire"], "¿Qué dijiste?"),
      duel("Ho ___ la porta.", "aperto", ["apro", "aprire"], "Abrí la puerta.")
    ],
    builds: [
      { sentence: "Ho fatto colazione.", help: "Desayuné." },
      { sentence: "Hai visto Marco?", help: "¿Viste a Marco?" }
    ]
  },
  "it.passato": {
    duels: [
      duel("Ieri ___ un libro.", "ho letto", ["leggo"], "Ayer leí un libro."),
      duel("Sabato ___ un bel film.", "ho visto", ["vedo"], "El sábado vi una buena película."),
      duel(
        "La settimana scorsa ___ a Milano.",
        "siamo andati",
        ["andiamo"],
        "La semana pasada fuimos a Milán."
      ),
      duel("Ieri sera ___ la pizza.", "abbiamo mangiato", ["mangiamo"], "Anoche comimos pizza."),
      duel(
        "L’anno scorso ___ in Italia.",
        "ho lavorato",
        ["lavoro"],
        "El año pasado trabajé en Italia."
      )
    ],
    builds: [
      { sentence: "Ho visto un bel film.", help: "Vi una buena película." },
      { sentence: "Abbiamo mangiato la pizza.", help: "Comimos la pizza." }
    ]
  },
  "it.verb_person": {
    duels: [
      duel("Tu ___ di Roma?", "sei", ["sono", "è"], "¿Eres de Roma?"),
      duel(
        "I miei amici ___ una casa al mare.",
        "hanno",
        ["ha", "abbiamo"],
        "Mis amigos tienen una casa en la playa."
      ),
      duel("Noi ___ italiano.", "parliamo", ["parlano", "parla"], "Hablamos italiano."),
      duel("Voi ___ stanchi?", "siete", ["siamo", "sono"], "¿Están cansados?"),
      duel("Lei ___ al cinema stasera.", "va", ["vado", "vai"], "Ella va al cine esta noche."),
      duel("Io ___ un caffè, grazie.", "prendo", ["prende", "prendi"], "Yo tomo un café, gracias.")
    ],
    builds: [
      { sentence: "Loro sono di Milano.", help: "Ellos son de Milán." },
      { sentence: "Tu hai un fratello?", help: "¿Tienes un hermano?" }
    ]
  },
  "it.lui_lei": {
    duels: [
      duel("Questa è Giulia. ___ è italiana.", "Lei", ["Lui"], "Esta es Giulia. Ella es italiana."),
      duel(
        "Questo è Marco. ___ è mio fratello.",
        "Lui",
        ["Lei"],
        "Este es Marco. Él es mi hermano."
      ),
      duel(
        "Conosci Anna? ___ lavora in banca.",
        "Lei",
        ["Lui"],
        "¿Conoces a Anna? Ella trabaja en un banco."
      ),
      duel(
        "Paolo non c’è. ___ è al lavoro.",
        "Lui",
        ["Lei"],
        "Paolo no está. Él está en el trabajo."
      ),
      duel(
        "Mia madre si chiama Rosa. ___ è molto simpatica.",
        "Lei",
        ["Lui"],
        "Mi madre se llama Rosa. Ella es muy simpática."
      )
    ],
    builds: [
      { sentence: "Lei è mia sorella.", help: "Ella es mi hermana." },
      { sentence: "Lui è il mio amico.", help: "Él es mi amigo." }
    ]
  },
  "it.spanish_leak": {
    duels: [
      duel("Molto bene, ___ tu?", "e", ["y"], "Muy bien, ¿y tú?"),
      duel("Penso ___ hai ragione.", "che", ["que"], "Creo que tienes razón."),
      duel("Il caffè è molto ___.", "buono", ["bueno"], "El café es muy bueno."),
      duel("Ho una bicicletta ___.", "nuova", ["nueva"], "Tengo una bicicleta nueva."),
      duel("___ notte!", "Buona", ["Buena"], "¡Buenas noches!"),
      duel("Grazie ___!", "mille", ["mil"], "¡Mil gracias!")
    ],
    builds: [
      { sentence: "Marco e Anna sono qui.", help: "Marco y Anna están aquí." },
      { sentence: "Il gelato è buono.", help: "El helado es bueno." }
    ]
  },
  "it.spelling_c": {
    duels: [
      duel("___, a domani!", "Arrivederci", ["Arrivederchi"], "¡Adiós, hasta mañana!"),
      duel("La ___ è alle otto.", "cena", ["chena"], "La cena es a las ocho."),
      duel("___ non vieni?", "Perché", ["Perqué"], "¿Por qué no vienes?"),
      duel("Ho perso le ___.", "chiavi", ["ciavi"], "Perdí las llaves."),
      duel("Mi piace la ___ italiana.", "cucina", ["cuchina"], "Me gusta la cocina italiana."),
      duel("___ è quel ragazzo?", "Chi", ["Ci"], "¿Quién es ese chico?")
    ],
    builds: [
      { sentence: "Ciao, ci vediamo domani.", help: "Hola, nos vemos mañana." },
      { sentence: "Chi viene a cena?", help: "¿Quién viene a cenar?" }
    ]
  },
  "it.spelling_bv": {
    duels: [
      duel("___, a presto!", "Arrivederci", ["Arribederci"], "¡Adiós, hasta pronto!"),
      duel("Ho ___ un caffè.", "bevuto", ["bebuto"], "Tomé un café."),
      duel("Un bicchiere di ___ rosso.", "vino", ["bino"], "Una copa de vino tinto."),
      duel("Il ___ dorme.", "bambino", ["vambino"], "El niño duerme."),
      duel("Vado in ___ ad agosto.", "vacanza", ["bacanza"], "Me voy de vacaciones en agosto."),
      duel("Che ___ giornata!", "bella", ["vella"], "¡Qué día tan bonito!")
    ],
    builds: [
      { sentence: "Il vino è buono.", help: "El vino es bueno." },
      { sentence: "Vado in vacanza.", help: "Me voy de vacaciones." }
    ]
  },
  "it.double_consonant": {
    duels: [
      duel("Mia ___ si chiama Rosa.", "mamma", ["mama"], "Mi mamá se llama Rosa."),
      duel("Ho capito ___.", "tutto", ["tuto"], "Entendí todo."),
      duel("Mio ___ ha ottanta anni.", "nonno", ["nono"], "Mi abuelo tiene ochenta años."),
      duel("Roma è una città ___.", "bella", ["bela"], "Roma es una ciudad hermosa."),
      duel("Buona ___!", "notte", ["note"], "¡Buenas noches!"),
      duel("Un ___, per favore.", "cappuccino", ["capuccino"], "Un capuchino, por favor.")
    ],
    builds: [
      { sentence: "La mamma è bella.", help: "La mamá es hermosa." },
      { sentence: "Mio nonno è simpatico.", help: "Mi abuelo es simpático." }
    ]
  },
  "it.spelling_gn_gli": {
    duels: [
      duel("La mia ___ è grande.", "famiglia", ["familia"], "Mi familia es grande."),
      duel("Parlo ___ e italiano.", "spagnolo", ["spañolo"], "Hablo español e italiano."),
      duel("Il ___ è a destra.", "bagno", ["baño"], "El baño está a la derecha."),
      duel("Mio ___ ha dieci anni.", "figlio", ["filio"], "Mi hijo tiene diez años."),
      duel("A ___ andiamo al mare.", "luglio", ["lulio"], "En julio vamos a la playa."),
      duel("Andiamo in ___.", "montagna", ["montaña"], "Vamos a la montaña.")
    ],
    builds: [
      { sentence: "Mia figlia parla spagnolo.", help: "Mi hija habla español." },
      { sentence: "La famiglia è in montagna.", help: "La familia está en la montaña." }
    ]
  },
  "it.gender": {
    duels: [
      duel("Maria è ___.", "simpatica", ["simpatico"], "María es simpática."),
      duel("Ho una ___ italiana.", "amica", ["amico"], "Tengo una amiga italiana."),
      duel("___ casa è grande.", "La", ["Il"], "La casa es grande."),
      duel("Il ragazzo è ___.", "alto", ["alta"], "El chico es alto."),
      duel("Le ragazze sono ___.", "stanche", ["stanchi"], "Las chicas están cansadas."),
      duel("Ho comprato ___ macchina.", "una", ["un"], "Compré un auto.")
    ],
    builds: [
      { sentence: "Anna è una ragazza simpatica.", help: "Anna es una chica simpática." },
      { sentence: "Il libro è nuovo.", help: "El libro es nuevo." }
    ]
  },
  "it.article_form": {
    duels: [
      duel("___ studente è in classe.", "Lo", ["Il"], "El estudiante está en clase."),
      duel("Ho visto ___ amici di Marco.", "gli", ["i"], "Vi a los amigos de Marco."),
      duel("Dov’è ___ zaino?", "lo", ["il"], "¿Dónde está la mochila?"),
      duel("___ zii arrivano domani.", "Gli", ["I"], "Los tíos llegan mañana."),
      duel("Ho ___ zio a Napoli.", "uno", ["un"], "Tengo un tío en Nápoles."),
      duel("Dove sono ___ spaghetti?", "gli", ["i"], "¿Dónde están los espaguetis?")
    ],
    builds: [
      { sentence: "Lo studente è bravo.", help: "El estudiante es bueno." },
      { sentence: "Gli amici sono qui.", help: "Los amigos están aquí." }
    ]
  },
  "it.possessive_article": {
    duels: [
      duel(
        "___ casa è vicino alla stazione.",
        "La mia",
        ["Mia"],
        "Mi casa está cerca de la estación."
      ),
      duel("___ sorella si chiama Laura.", "Mia", ["La mia"], "Mi hermana se llama Laura."),
      duel("___ amici sono simpatici.", "I miei", ["Miei"], "Mis amigos son simpáticos."),
      duel("Questo è ___ libro.", "il mio", ["mio"], "Este es mi libro."),
      duel("___ padre lavora a Milano.", "Mio", ["Il mio"], "Mi padre trabaja en Milán."),
      duel("Dov’è ___ telefono?", "il tuo", ["tuo"], "¿Dónde está tu teléfono?")
    ],
    builds: [
      { sentence: "La mia casa è piccola.", help: "Mi casa es pequeña." },
      { sentence: "Mio fratello è alto.", help: "Mi hermano es alto." }
    ]
  },
  "it.false_friend": {
    duels: [
      duel("___ di casa alle otto.", "Esco", ["Salgo"], "Salgo de casa a las ocho."),
      duel("L’___ mangia l’erba.", "asino", ["burro"], "El burro come hierba."),
      duel("Questa strada è molto ___.", "lunga", ["larga"], "Esta calle es muy larga."),
      duel(
        "Prendiamo l’ascensore e ___ al quinto piano.",
        "saliamo",
        ["usciamo"],
        "Tomamos el ascensor y subimos al quinto piso."
      ),
      duel("Metti l’___ nell’insalata?", "olio", ["aceto"], "¿Le pones aceite a la ensalada?")
    ],
    builds: [
      { sentence: "Esco con gli amici.", help: "Salgo con los amigos." },
      { sentence: "Saliamo al secondo piano.", help: "Subimos al segundo piso." }
    ]
  }
};
var PROBES2 = {
  // A1: los primeros tropiezos de un hispanohablante.
  basic: [
    {
      kind: "choice",
      pattern: "it.verb_person",
      sentence: "Tu ___ di Napoli?",
      answer: "sei",
      wrong: ["sono"],
      help: "¿Eres de Nápoles?"
    },
    {
      kind: "choice",
      pattern: "it.lui_lei",
      sentence: "Questa è Chiara. ___ è di Firenze.",
      answer: "Lei",
      wrong: ["Lui"],
      help: "Esta es Chiara. Ella es de Florencia."
    },
    {
      kind: "choice",
      pattern: "it.gender",
      sentence: "Sofia è molto ___.",
      answer: "alta",
      wrong: ["alto"],
      help: "Sofía es muy alta."
    },
    {
      kind: "choice",
      pattern: "it.article_form",
      sentence: "___ zaino è sulla sedia.",
      answer: "Lo",
      wrong: ["Il"],
      help: "La mochila está en la silla."
    },
    {
      kind: "choice",
      pattern: "it.spanish_leak",
      sentence: "Io ___ Luca siamo amici.",
      answer: "e",
      wrong: ["y"],
      help: "Luca y yo somos amigos."
    },
    {
      kind: "write",
      source: "Mi familia es grande.",
      answer: "La mia famiglia è grande.",
      accepted: []
    }
  ],
  // A2 en adelante: el passato prossimo, los artículos y los falsos amigos.
  intermediate: [
    {
      kind: "choice",
      pattern: "it.aux_choice",
      sentence: "Ieri Giulia ___ partita per Roma.",
      answer: "è",
      wrong: ["ha"],
      help: "Ayer Giulia se fue a Roma."
    },
    {
      kind: "choice",
      pattern: "it.passato",
      sentence: "La settimana scorsa ___ una mostra.",
      answer: "ho visitato",
      wrong: ["visito"],
      help: "La semana pasada visité una exposición."
    },
    {
      kind: "choice",
      pattern: "it.article_form",
      sentence: "Ho invitato ___ studenti a cena.",
      answer: "gli",
      wrong: ["i"],
      help: "Invité a los estudiantes a cenar."
    },
    {
      kind: "choice",
      pattern: "it.possessive_article",
      sentence: "___ macchina è nel garage.",
      answer: "La mia",
      wrong: ["Mia"],
      help: "Mi auto está en el garaje."
    },
    {
      kind: "choice",
      pattern: "it.false_friend",
      sentence: "Ogni mattina ___ di casa alle sette.",
      answer: "esco",
      wrong: ["salgo"],
      help: "Todas las mañanas salgo de casa a las siete."
    },
    {
      kind: "write",
      source: "Ayer comí con mis amigos.",
      answer: "Ieri ho mangiato con i miei amici.",
      accepted: ["Ho mangiato con i miei amici ieri."]
    }
  ]
};
registerCoachKit("it", "es", { catalog: CATALOG2, short: SHORT2, drills: DRILLS2, probes: PROBES2 });

// shared/coachKitFrEs.ts
var { q: q3 } = coachText("es");
var EXPRESSION_MEANING2 = {
  bonjour: "buenos días o hola",
  bonsoir: "buenas tardes o buenas noches, al saludar",
  "bonne nuit": "buenas noches, al irse a dormir",
  salut: "un hola o un adiós entre amigos",
  "au revoir": "adiós",
  "à bientôt": "hasta pronto",
  "à demain": "hasta mañana",
  "à plus tard": "hasta luego",
  merci: "gracias",
  "de rien": "de nada",
  "s'il vous plaît": "por favor (de usted)",
  "s'il te plaît": "por favor (de tú)",
  pardon: "perdón",
  "excusez-moi": "disculpe",
  enchanté: "mucho gusto",
  enchantée: "mucho gusto",
  bienvenue: "bienvenido"
};
var same2 = (title, explain) => {
  return (s) => {
    const [g, e] = pairOf(s);
    return { title: title(g, e), explain };
  };
};
var CATALOG3 = {
  // Dos expresiones del curso: qué significa cada una (si no, el texto genérico).
  confusion: (s, target) => {
    const [a, b] = s.pair ?? pairOf(s);
    const ma = EXPRESSION_MEANING2[a];
    const mb = EXPRESSION_MEANING2[b];
    if (ma && mb) {
      return {
        title: `Confundes ${q3(a)} con ${q3(b)}`,
        explain: `${q3(a)} es ${ma}; ${q3(b)} es ${mb}.`
      };
    }
    return coachText("es").generic.confusion(s, target);
  },
  "fr.aux_choice": same2(
    (g, e) => `Usas ${q3(g)} en lugar de ${q3(e)} en el pasado`,
    "La mayoría de los verbos forman el passé composé con «avoir»: j’ai mangé, j’ai dormi. Con «être» van los de movimiento o cambio (je suis allé, elle est née) y los pronominales (je me suis levé)."
  ),
  "fr.aux_missing": same2(
    (_, e) => `Te falta ${q3(e)} antes del participio`,
    "En español el pasado es una sola palabra (hablé). En francés el passé composé lleva dos: j’ai parlé, je suis allé."
  ),
  "fr.participle": (s) => {
    const [g, e] = pairOf(s);
    const varied3 = new Set(s.examples.map((x) => x.expected)).size > 1;
    return {
      title: varied3 ? "Con avoir no usas el participio" : `Con avoir usas ${q3(g)} en lugar de ${q3(e)}`,
      explain: "Después de ai, as, a… va el participio: j’ai fait, j’ai pris, j’ai parlé. No el presente (je fais, je prends)."
    };
  },
  "fr.e_er": same2(
    (g, e) => `Confundes ${q3(g)} con ${q3(e)}`,
    "Suenan igual, pero no son lo mismo: después de avoir o être va el participio (j’ai mangé); después de otro verbo o de una preposición, el infinitivo (je vais manger, pour manger). Truco: si ahí cabe «vendre», va -er; si cabe «vendu», va -é."
  ),
  "fr.verb_person": (s) => {
    const [g, e] = pairOf(s);
    const word = s.pair?.[0] ?? "";
    const table = frConjugationOf(g, e, word);
    const explain = table ? `Cada persona tiene su forma: ${table}.` : "Cada persona tiene su forma: je parle, tu parles, il/elle parle, nous parlons, vous parlez, ils/elles parlent. Muchas terminaciones no se pronuncian, pero se escriben.";
    if (new Set(s.examples.map((x) => x.expected)).size > 1) {
      return { title: "Mezclas las personas del verbo", explain };
    }
    if (frConjugationOf(word) && !frConjugationOf(g)) {
      return { title: `${q3(word)} es ${q3(e)}, no ${q3(g)}`, explain };
    }
    return { title: `Cambias la persona del verbo: ${q3(g)} en lugar de ${q3(e)}`, explain };
  },
  "fr.gender": same2(
    (g, e) => `Cambias el género: ${q3(g)} en lugar de ${q3(e)}`,
    "La palabra tiene que coincidir con la persona o la cosa: un ami français, une amie française. Fíjate en el artículo (le/la, un/une) y en la -e del femenino."
  ),
  "fr.elision": same2(
    (g, e) => `Falta el apóstrofo: ${q3(g)} en lugar de ${q3(e)}`,
    "Antes de vocal o de h muda, le, la, je, de, ne y que pierden la vocal: l’ami, j’aime, d’accord, je n’ai pas."
  ),
  "fr.contraction": same2(
    (g, e) => `${q3(g)} se dice ${q3(e)}`,
    "à + le = au, à + les = aux, de + le = du, de + les = des: je vais au cinéma, le livre du professeur. Con la y con l’ no cambia: à la plage, de l’école."
  ),
  "fr.negation": () => ({
    title: "Te falta el «pas» de la negación",
    explain: "En francés la negación tiene dos partes alrededor del verbo: je ne parle pas, il n’est pas là."
  }),
  "fr.spanish_leak": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e ? `Se te cuela el español: ${q3(g)} en lugar de ${q3(e)}` : `Se te cuela el español: ${q3(g)}`,
      explain: "Pasa cuando escribes rápido pensando en español: «y» es «et», «muy» es «très», «pero» es «mais» y «no» es «ne… pas». Lee la frase en voz baja antes de enviarla."
    };
  },
  "fr.spelling_sounds": same2(
    (g, e) => `Escribes ${q3(g)} en lugar de ${q3(e)}`,
    "Escribes el sonido como en español. En francés el sonido «u» se escribe «ou» (vous, pour), «ua» se escribe «oi» (moi, bonsoir) y la ñ, «gn» (Espagne, montagne)."
  ),
  "fr.accent": same2(
    (g, e) => `El acento: ${q3(g)} en lugar de ${q3(e)}`,
    "En francés el acento cambia el sonido o el significado: a (tiene) y à (a), ou (o) y où (dónde), é (como la e del español) y è (más abierta)."
  ),
  "fr.false_friend": (s) => {
    const [word] = s.pair ?? pairOf(s);
    const ff = FR_FALSE_FRIENDS[word];
    if (!ff) {
      return {
        title: `Falso amigo: ${q3(word)}`,
        explain: `${q3(word)} se parece al español, pero significa otra cosa.`
      };
    }
    const right = ff.right?.[0];
    return {
      title: `Falso amigo: ${q3(word)} significa ${q3(ff.means)}`,
      explain: `Se parece a ${q3(ff.looksLike)}, pero no es lo mismo.${right ? ` Para decir ${q3(ff.looksLike)}: ${q3(right)}.` : ""}`
    };
  }
};
var SHORT3 = {
  "fr.aux_choice": "avoir / être",
  "fr.aux_missing": "j’ai + participio",
  "fr.participle": "Participio",
  "fr.e_er": "-é / -er",
  "fr.verb_person": "Persona del verbo",
  "fr.gender": "Género",
  "fr.elision": "l’ / j’",
  "fr.contraction": "au / du",
  "fr.negation": "ne… pas",
  "fr.spanish_leak": "Sin español",
  "fr.spelling_sounds": "Cómo se escribe",
  "fr.accent": "Acentos",
  "fr.false_friend": "Falso amigo"
};
var DRILLS3 = {
  "fr.aux_choice": {
    duels: [
      duel("Hier, je ___ allé au cinéma.", "suis", ["ai"], "Ayer fui al cine."),
      duel("Nous ___ mangé une pizza.", "avons", ["sommes"], "Comimos una pizza."),
      duel("Elle ___ née à Lyon.", "est", ["a"], "Nació en Lyon."),
      duel("Ils ___ arrivés en retard.", "sont", ["ont"], "Llegaron tarde."),
      duel("Tu ___ dormi huit heures?", "as", ["es"], "¿Dormiste ocho horas?"),
      duel("Ce matin, je me ___ levé tôt.", "suis", ["ai"], "Esta mañana me levanté temprano.")
    ],
    builds: [
      { sentence: "Je suis allé au marché.", help: "Fui al mercado." },
      { sentence: "Nous avons dormi à l'hôtel.", help: "Dormimos en el hotel." }
    ]
  },
  "fr.aux_missing": {
    duels: [
      duel("Hier, ___ avec ma sœur.", "j'ai parlé", ["parlé"], "Ayer hablé con mi hermana."),
      duel("Samedi, ___ à Paris.", "je suis allé", ["allé"], "El sábado fui a París."),
      duel("Ce matin, ___ un café.", "j'ai bu", ["bu"], "Esta mañana tomé un café."),
      duel("Hier soir, ___ un film.", "nous avons vu", ["vu"], "Anoche vimos una película."),
      duel("Dimanche, ___ les courses.", "j'ai fait", ["fait"], "El domingo hice las compras.")
    ],
    builds: [
      { sentence: "J'ai parlé avec Léa.", help: "Hablé con Léa." },
      { sentence: "Nous avons mangé ensemble.", help: "Comimos juntos." }
    ]
  },
  "fr.participle": {
    duels: [
      duel("J'ai ___ mes devoirs.", "fait", ["fais", "faire"], "Hice mis tareas."),
      duel("Tu as ___ le livre?", "lu", ["lis", "lire"], "¿Leíste el libro?"),
      duel(
        "Nous avons ___ le train de huit heures.",
        "pris",
        ["prenons", "prendre"],
        "Tomamos el tren de las ocho."
      ),
      duel(
        "Il a ___ une lettre à sa mère.",
        "écrit",
        ["écrire", "écris"],
        "Le escribió una carta a su madre."
      ),
      duel("Qu'est-ce que tu as ___?", "dit", ["dis", "dire"], "¿Qué dijiste?"),
      duel("J'ai ___ la fenêtre.", "ouvert", ["ouvre", "ouvrir"], "Abrí la ventana.")
    ],
    builds: [
      { sentence: "J'ai fait un gâteau.", help: "Hice un pastel." },
      { sentence: "Tu as vu Marc?", help: "¿Viste a Marc?" }
    ]
  },
  "fr.e_er": {
    duels: [
      duel("J'ai ___ une pomme.", "mangé", ["manger"], "Comí una manzana."),
      duel("Je vais ___ avec Paul.", "parler", ["parlé"], "Voy a hablar con Paul."),
      duel("Elle a ___ la porte.", "fermé", ["fermer"], "Cerró la puerta."),
      duel("Tu veux ___ au cinéma?", "aller", ["allé"], "¿Quieres ir al cine?"),
      duel(
        "Nous avons ___ toute la journée.",
        "travaillé",
        ["travailler"],
        "Trabajamos todo el día."
      ),
      duel("Il faut ___ le dîner.", "préparer", ["préparé"], "Hay que preparar la cena.")
    ],
    builds: [
      { sentence: "J'ai mangé une pomme.", help: "Comí una manzana." },
      { sentence: "Je vais parler français.", help: "Voy a hablar francés." }
    ]
  },
  "fr.verb_person": {
    duels: [
      duel("Tu ___ de Paris?", "es", ["suis", "est"], "¿Eres de París?"),
      duel(
        "Mes amis ___ une maison à la mer.",
        "ont",
        ["a", "avons"],
        "Mis amigos tienen una casa en la playa."
      ),
      duel("Nous ___ français.", "parlons", ["parlent", "parlez"], "Hablamos francés."),
      duel("Vous ___ fatigués?", "êtes", ["sommes", "sont"], "¿Están cansados?"),
      duel("Elle ___ au cinéma ce soir.", "va", ["vais", "vont"], "Ella va al cine esta noche."),
      duel("Ils ___ du café.", "prennent", ["prend", "prenons"], "Ellos toman café.")
    ],
    builds: [
      { sentence: "Ils sont de Lyon.", help: "Ellos son de Lyon." },
      { sentence: "Tu as un frère?", help: "¿Tienes un hermano?" }
    ]
  },
  "fr.gender": {
    duels: [
      duel("Marie est très ___.", "grande", ["grand"], "Marie es muy alta."),
      duel("J'ai une amie ___.", "française", ["français"], "Tengo una amiga francesa."),
      duel("___ maison est grande.", "La", ["Le"], "La casa es grande."),
      duel("C'est ___ bonne idée.", "une", ["un"], "Es una buena idea."),
      duel("Le garçon est ___.", "petit", ["petite"], "El chico es bajo."),
      duel("Voici ___ sœur.", "ma", ["mon"], "Esta es mi hermana.")
    ],
    builds: [
      { sentence: "Léa est une fille sympa.", help: "Léa es una chica simpática." },
      { sentence: "Le livre est nouveau.", help: "El libro es nuevo." }
    ]
  },
  "fr.elision": {
    duels: [
      duel("___ s'appelle Hugo.", "L'ami", ["Le ami"], "El amigo se llama Hugo."),
      duel("___ le chocolat.", "J'aime", ["Je aime"], "Me gusta el chocolate."),
      duel("Je ___ pas faim.", "n'ai", ["ne ai"], "No tengo hambre."),
      duel("Elle va à ___.", "l'école", ["la école"], "Ella va a la escuela."),
      duel("Un verre ___.", "d'eau", ["de eau"], "Un vaso de agua."),
      duel("Il dit ___ est malade.", "qu'il", ["que il"], "Dice que está enfermo.")
    ],
    builds: [
      { sentence: "J'habite à Paris.", help: "Vivo en París." },
      { sentence: "L'hôtel est petit.", help: "El hotel es pequeño." }
    ]
  },
  "fr.contraction": {
    duels: [
      duel("Je vais ___ cinéma.", "au", ["à le"], "Voy al cine."),
      duel("C'est le livre ___ professeur.", "du", ["de le"], "Es el libro del profesor."),
      duel("Il parle ___ enfants.", "aux", ["à les"], "Les habla a los niños."),
      duel("Je reviens ___ marché.", "du", ["de le"], "Vuelvo del mercado."),
      duel("On va ___ restaurant ce soir.", "au", ["à le"], "Esta noche vamos al restaurante."),
      duel("Elle va ___ plage.", "à la", ["au"], "Ella va a la playa.")
    ],
    builds: [
      { sentence: "Je vais au parc.", help: "Voy al parque." },
      { sentence: "Le chat du voisin dort.", help: "El gato del vecino duerme." }
    ]
  },
  "fr.negation": {
    duels: [
      duel("Je ne parle ___ anglais.", "pas", ["no"], "No hablo inglés."),
      duel("Il ___ là.", "n'est pas", ["no est"], "No está."),
      duel("Nous ___ ce film.", "n'aimons pas", ["no aimons"], "No nos gusta esta película."),
      duel("Tu ne manges ___?", "pas", ["no"], "¿No comes?"),
      duel("Elle ___ de voiture.", "n'a pas", ["no a"], "Ella no tiene auto.")
    ],
    builds: [
      { sentence: "Je ne parle pas chinois.", help: "No hablo chino." },
      { sentence: "Il ne travaille pas.", help: "No trabaja." }
    ]
  },
  "fr.spanish_leak": {
    duels: [
      duel("Paul ___ Marie sont amis.", "et", ["y"], "Paul y Marie son amigos."),
      duel("C'est ___ bon!", "très", ["muy"], "¡Es muy bueno!"),
      duel("J'aime le café, ___ pas le thé.", "mais", ["pero"], "Me gusta el café, pero no el té."),
      duel("Je vais au parc ___ mon chien.", "avec", ["con"], "Voy al parque con mi perro."),
      duel("___ suis étudiant.", "Je", ["Yo"], "Soy estudiante."),
      duel("Elle ___ médecin.", "est", ["es"], "Ella es médica.")
    ],
    builds: [
      { sentence: "Paul et Léa sont là.", help: "Paul y Léa están aquí." },
      { sentence: "C'est très beau.", help: "Es muy bonito." }
    ]
  },
  "fr.spelling_sounds": {
    duels: [
      duel("___ êtes français?", "Vous", ["Vus"], "¿Es usted francés?"),
      duel("C'est ___ toi.", "pour", ["pur"], "Es para ti."),
      duel("Ça va? Oui, et ___?", "toi", ["tua"], "¿Cómo estás? Bien, ¿y tú?"),
      duel("Je parle ___.", "espagnol", ["español"], "Hablo español."),
      duel("Nous allons à la ___.", "montagne", ["montaña"], "Vamos a la montaña."),
      duel("Où est la ___?", "douche", ["duche"], "¿Dónde está la ducha?")
    ],
    builds: [
      { sentence: "Nous parlons espagnol.", help: "Hablamos español." },
      { sentence: "Bonsoir, c'est pour vous.", help: "Buenas noches, es para usted." }
    ]
  },
  "fr.accent": {
    duels: [
      duel("___ est la gare?", "Où", ["Ou"], "¿Dónde está la estación?"),
      duel("Je vais ___ Paris.", "à", ["a"], "Voy a París."),
      duel("Il ___ faim.", "a", ["à"], "Tiene hambre."),
      duel("Mon ___ s'appelle Luc.", "frère", ["frére"], "Mi hermano se llama Luc."),
      duel("C'est un ___ bon film.", "très", ["tres"], "Es una película muy buena.")
    ],
    builds: [
      { sentence: "Où est mon frère?", help: "¿Dónde está mi hermano?" },
      { sentence: "Je vais à la gare.", help: "Voy a la estación." }
    ]
  },
  "fr.false_friend": {
    duels: [
      duel("Cette rue est très ___.", "longue", ["large"], "Esta calle es muy larga."),
      duel("Le serveur va vous ___.", "servir", ["attendre"], "El mesero va a atenderlos."),
      duel("Je ne ___ pas la question.", "comprends", ["entends"], "No entiendo la pregunta."),
      duel("Tu ___ tes chaussures?", "enlèves", ["quittes"], "¿Te quitas los zapatos?"),
      duel(
        "Elle est ___ de huit mois.",
        "enceinte",
        ["embarrassée"],
        "Está embarazada de ocho meses."
      ),
      duel("Je ___ de la maison à huit heures.", "sors", ["salis"], "Salgo de casa a las ocho.")
    ],
    builds: [
      { sentence: "Je sors avec mes amis.", help: "Salgo con mis amigos." },
      { sentence: "Je ne comprends pas.", help: "No entiendo." }
    ]
  }
};
var PROBES3 = {
  // A1: los primeros tropiezos de un hispanohablante.
  basic: [
    {
      kind: "choice",
      pattern: "fr.verb_person",
      sentence: "Vous ___ de Madrid?",
      answer: "êtes",
      wrong: ["sont"],
      help: "¿Es usted de Madrid?"
    },
    {
      kind: "choice",
      pattern: "fr.gender",
      sentence: "Ma sœur est ___.",
      answer: "petite",
      wrong: ["petit"],
      help: "Mi hermana es baja."
    },
    {
      kind: "choice",
      pattern: "fr.elision",
      sentence: "___ à Lyon.",
      answer: "J'habite",
      wrong: ["Je habite"],
      help: "Vivo en Lyon."
    },
    {
      kind: "choice",
      pattern: "fr.contraction",
      sentence: "On va ___ parc?",
      answer: "au",
      wrong: ["à le"],
      help: "¿Vamos al parque?"
    },
    {
      kind: "choice",
      pattern: "fr.negation",
      sentence: "Je ne mange ___ de viande.",
      answer: "pas",
      wrong: ["no"],
      help: "No como carne."
    },
    {
      kind: "write",
      source: "Mi hermano no habla inglés.",
      answer: "Mon frère ne parle pas anglais.",
      accepted: []
    }
  ],
  // A2 en adelante: el passé composé, las contracciones y los falsos amigos.
  intermediate: [
    {
      kind: "choice",
      pattern: "fr.aux_choice",
      sentence: "Samedi, elle ___ partie à Rome.",
      answer: "est",
      wrong: ["a"],
      help: "El sábado se fue a Roma."
    },
    {
      kind: "choice",
      pattern: "fr.e_er",
      sentence: "Hier, j'ai ___ un bon livre.",
      answer: "acheté",
      wrong: ["acheter"],
      help: "Ayer compré un buen libro."
    },
    {
      kind: "choice",
      pattern: "fr.participle",
      sentence: "Nous avons ___ un taxi.",
      answer: "pris",
      wrong: ["prenons"],
      help: "Tomamos un taxi."
    },
    {
      kind: "choice",
      pattern: "fr.contraction",
      sentence: "C'est la voiture ___ voisin.",
      answer: "du",
      wrong: ["de le"],
      help: "Es el auto del vecino."
    },
    {
      kind: "choice",
      pattern: "fr.false_friend",
      sentence: "Pardon, je ne ___ pas cette phrase.",
      answer: "comprends",
      wrong: ["entends"],
      help: "Perdón, no entiendo esta frase."
    },
    {
      kind: "write",
      source: "Ayer fui al cine con mis amigos.",
      answer: "Hier, je suis allé au cinéma avec mes amis.",
      accepted: [
        "Hier, je suis allée au cinéma avec mes amis.",
        "Je suis allé au cinéma avec mes amis hier.",
        "Je suis allée au cinéma avec mes amis hier."
      ]
    }
  ]
};
registerCoachKit("fr", "es", { catalog: CATALOG3, short: SHORT3, drills: DRILLS3, probes: PROBES3 });

// shared/coachKitEsEn.ts
var { q: q4 } = coachText("en");
var EXPRESSION_MEANING3 = {
  hola: "hello",
  adiós: "goodbye",
  "buenos días": "good morning",
  "buenas tardes": "good afternoon",
  "buenas noches": "good evening or good night",
  gracias: "thank you",
  "muchas gracias": "thank you very much",
  "por favor": "please",
  "de nada": "you’re welcome",
  perdón: "sorry or excuse me",
  "lo siento": "I’m sorry",
  "con permiso": "excuse me, to get past",
  disculpe: "excuse me, to get someone’s attention",
  "mucho gusto": "nice to meet you",
  encantado: "nice to meet you",
  encantada: "nice to meet you",
  "hasta luego": "see you later",
  "hasta mañana": "see you tomorrow",
  "hasta pronto": "see you soon",
  bienvenido: "welcome",
  bienvenida: "welcome"
};
var same3 = (title, explain) => {
  return (s) => {
    const [g, e] = pairOf(s);
    return { title: title(g, e), explain };
  };
};
var varied = (s) => new Set(s.examples.map((x) => x.expected)).size > 1;
var CATALOG4 = {
  // Dos expresiones del curso: qué significa cada una (si no, el texto genérico).
  confusion: (s, target) => {
    const [a, b] = s.pair ?? pairOf(s);
    const ma = EXPRESSION_MEANING3[a];
    const mb = EXPRESSION_MEANING3[b];
    if (ma && mb) {
      return {
        title: `You mix up ${q4(a)} and ${q4(b)}`,
        explain: `${q4(a)} means ${ma}; ${q4(b)} means ${mb}.`
      };
    }
    return coachText("en").generic.confusion(s, target);
  },
  "es.ser_estar": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: varied(s) ? "You mix up ser and estar" : `You use ${q4(g)} instead of ${q4(e)}`,
      explain: "Both mean “to be”. Ser is for what something is: who you are, where you’re from, your job, what it’s like (soy de México, es alta). Estar is for where something is and how it is right now (estoy en casa, está cansada)."
    };
  },
  "es.gender": same3(
    (g, e) => `Gender: ${q4(g)} instead of ${q4(e)}`,
    "Every Spanish noun is masculine or feminine, and the words around it agree: el libro rojo, la casa roja. Most nouns ending in -o are masculine and most ending in -a are feminine, but not all: el problema, la mano."
  ),
  "es.por_para": same3(
    (g, e) => `You use ${q4(g)} instead of ${q4(e)}`,
    "Para points to a goal, a person or a deadline: para ti, para aprender, para el lunes. Por is the reason, the way or the time of day: gracias por todo, por teléfono, por la mañana."
  ),
  "es.subjunctive": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: varied(s) ? "You skip the subjunctive" : `Subjunctive: ${q4(e)}, not ${q4(g)}`,
      explain: "When you want, hope or need someone else to do something, the second verb goes in the subjunctive: quiero que vengas, espero que estés bien, ojalá haga sol. The vowel flips: habla → hable, come → coma."
    };
  },
  "es.past_aspect": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: varied(s) ? "Preterite or imperfect" : `You use ${q4(g)} instead of ${q4(e)}`,
      explain: "Both are past tenses. The preterite tells what happened once and is finished: ayer fui al cine, anoche comí pizza. The imperfect tells what used to happen: de niño iba al parque todos los días."
    };
  },
  "es.verb_person": (s) => {
    const [g, e] = pairOf(s);
    const table = esConjugationOf(g, e);
    const explain = table ? `Each person has its own form: ${table}.` : "Each person has its own ending: yo hablo, tú hablas, él/ella habla, nosotros hablamos, ellos/ellas hablan.";
    return {
      title: varied(s) ? "You mix up the verb forms" : `Wrong verb form: ${q4(g)} instead of ${q4(e)}`,
      explain
    };
  },
  "es.gustar": same3(
    (g, e) => `“Gustar” works backwards: ${q4(e)}, not ${q4(g)}`,
    "Gustar works like “to please”: the thing you like is the subject. Me gusta el café (coffee pleases me), me gustan los perros (dogs please me), ¿te gusta bailar? Never “yo gusto”."
  ),
  "es.article": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: g ? `No ${q4(g)} here` : `You leave out ${q4(e)}`,
      explain: "Spanish uses “the” where English doesn’t: me gusta el café, el español es fácil, la señora López. But no “un/una” with a job after ser: soy profesor, es médica."
    };
  },
  "es.false_friend": (s) => {
    const [word] = s.pair ?? pairOf(s);
    const ff = falseFriendOf(word);
    if (!ff) {
      return {
        title: `False friend: ${q4(word)}`,
        explain: `${q4(word)} looks like English, but it means something else.`
      };
    }
    return {
      title: `False friend: ${q4(ff.word)} means ${q4(ff.means)}`,
      explain: `It looks like ${q4(ff.looksLike)}, but it isn’t. For ${q4(ff.looksLike)}, say ${q4(ff.rightShow)}.`
    };
  },
  "es.english_leak": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e ? `English slips in: ${q4(g)} instead of ${q4(e)}` : `English slips in: ${q4(g)}`,
      explain: "It happens when you type fast and think in English: “and” is “y”, “very” is “muy”, “but” is “pero”, “the” is “el” or “la”. Read the sentence back before you send it."
    };
  },
  "es.accent": same3(
    (g, e) => `The accent: ${q4(g)} instead of ${q4(e)}`,
    "In Spanish the written accent can change the word: si (if) and sí (yes), tu (your) and tú (you), el (the) and él (he), esta (this) and está (is), mi (my) and mí (me)."
  ),
  "es.spelling_english": same3(
    (g, e) => `You write ${q4(g)} instead of ${q4(e)}`,
    "You spell it the English way. Spanish writes f for ph (foto), t for th (teatro), rarely doubles a consonant (profesor, clase) and turns -tion into -ción (información)."
  )
};
var SHORT4 = {
  "es.ser_estar": "ser / estar",
  "es.gender": "Gender",
  "es.por_para": "por / para",
  "es.subjunctive": "Subjunctive",
  "es.past_aspect": "Preterite / imperfect",
  "es.verb_person": "Verb forms",
  "es.gustar": "gustar",
  "es.article": "Articles",
  "es.false_friend": "False friend",
  "es.english_leak": "No English",
  "es.accent": "Accents",
  "es.spelling_english": "Spanish spelling"
};
var DRILLS4 = {
  "es.ser_estar": {
    duels: [
      duel("Mi madre ___ médica.", "es", ["está"], "My mother is a doctor."),
      duel("Hoy ___ muy cansado.", "estoy", ["soy"], "I’m very tired today."),
      duel("Lima ___ en Perú.", "está", ["es"], "Lima is in Peru."),
      duel("Nosotros ___ de Colombia.", "somos", ["estamos"], "We’re from Colombia."),
      duel("¿Dónde ___ el baño?", "está", ["es"], "Where is the bathroom?"),
      duel("Ana ___ alta y simpática.", "es", ["está"], "Ana is tall and nice.")
    ],
    builds: [
      { sentence: "Mi hermano es profesor.", help: "My brother is a teacher." },
      { sentence: "Estoy en casa con mi familia.", help: "I’m at home with my family." }
    ]
  },
  "es.gender": {
    duels: [
      duel("___ casa es grande.", "La", ["El"], "The house is big."),
      duel("Mi hermana es muy ___.", "alta", ["alto"], "My sister is very tall."),
      duel("Tengo ___ perro negro.", "un", ["una"], "I have a black dog."),
      duel("La sopa está ___.", "fría", ["frío"], "The soup is cold."),
      duel("Es ___ problema difícil.", "un", ["una"], "It’s a hard problem."),
      duel("Las flores son ___.", "bonitas", ["bonitos"], "The flowers are pretty.")
    ],
    builds: [
      { sentence: "La casa es blanca.", help: "The house is white." },
      { sentence: "Tengo una amiga mexicana.", help: "I have a Mexican friend." }
    ]
  },
  "es.por_para": {
    duels: [
      duel("Este regalo es ___ ti.", "para", ["por"], "This present is for you."),
      duel("Gracias ___ tu ayuda.", "por", ["para"], "Thanks for your help."),
      duel("Estudio español ___ viajar.", "para", ["por"], "I study Spanish to travel."),
      duel(
        "Hablo con mi madre ___ teléfono.",
        "por",
        ["para"],
        "I talk to my mother on the phone."
      ),
      duel("Trabajo ___ la mañana.", "por", ["para"], "I work in the morning."),
      duel("Necesito el informe ___ el lunes.", "para", ["por"], "I need the report by Monday.")
    ],
    builds: [
      { sentence: "Este café es para ti.", help: "This coffee is for you." },
      { sentence: "Gracias por la invitación.", help: "Thanks for the invitation." }
    ]
  },
  "es.subjunctive": {
    duels: [
      duel(
        "Quiero que tú ___ a mi fiesta.",
        "vengas",
        ["vienes"],
        "I want you to come to my party."
      ),
      duel("Espero que ___ bien.", "estés", ["estás"], "I hope you’re well."),
      duel("Ojalá ___ sol mañana.", "haga", ["hace"], "I hope it’s sunny tomorrow."),
      duel(
        "Mi madre quiere que yo ___ más.",
        "estudie",
        ["estudio"],
        "My mother wants me to study more."
      ),
      duel("Necesito que me ___.", "ayudes", ["ayudas"], "I need you to help me."),
      duel(
        "Te llamo para que ___ la noticia.",
        "sepas",
        ["sabes"],
        "I’m calling so you know the news."
      )
    ],
    builds: [
      { sentence: "Quiero que vengas mañana.", help: "I want you to come tomorrow." },
      { sentence: "Espero que tengas un buen día.", help: "I hope you have a good day." }
    ]
  },
  "es.past_aspect": {
    duels: [
      duel("Ayer ___ al cine con Ana.", "fui", ["iba"], "Yesterday I went to the movies with Ana."),
      duel(
        "De niño, ___ al parque todos los días.",
        "iba",
        ["fui"],
        "As a child, I went to the park every day."
      ),
      duel("Anoche ___ una pizza.", "comí", ["comía"], "Last night I ate a pizza."),
      duel(
        "De niña, ___ con mi abuela todos los domingos.",
        "cocinaba",
        ["cociné"],
        "As a girl, I cooked with my grandmother every Sunday."
      ),
      duel("De repente, ___ el teléfono.", "sonó", ["sonaba"], "Suddenly, the phone rang."),
      duel(
        "Normalmente ___ a las siete.",
        "desayunábamos",
        ["desayunamos"],
        "We usually had breakfast at seven."
      )
    ],
    builds: [
      { sentence: "Ayer compré un libro.", help: "Yesterday I bought a book." },
      {
        sentence: "De niño jugaba al fútbol todos los días.",
        help: "As a child, I played soccer every day."
      }
    ]
  },
  "es.verb_person": {
    duels: [
      duel("Tú ___ de Chile, ¿verdad?", "eres", ["es", "soy"], "You’re from Chile, right?"),
      duel("Nosotros ___ dos hijos.", "tenemos", ["tienen"], "We have two children."),
      duel("Mis padres ___ en Bogotá.", "viven", ["vive"], "My parents live in Bogotá."),
      duel(
        "Yo ___ español en la universidad.",
        "estudio",
        ["estudia"],
        "I study Spanish at college."
      ),
      duel(
        "¿Ustedes ___ a la playa mañana?",
        "van",
        ["vamos"],
        "Are you going to the beach tomorrow?"
      ),
      duel("Ella no ___ nadar.", "sabe", ["sé"], "She can’t swim.")
    ],
    builds: [
      { sentence: "Nosotros vivimos en Quito.", help: "We live in Quito." },
      { sentence: "Tú tienes un gato negro.", help: "You have a black cat." }
    ]
  },
  "es.gustar": {
    duels: [
      duel("A Ana le ___ los perros.", "gustan", ["gusta"], "Ana likes dogs."),
      duel("___ gusta el chocolate.", "Me", ["Yo"], "I like chocolate."),
      duel("¿Te ___ bailar?", "gusta", ["gustas"], "Do you like dancing?"),
      duel("A nosotros nos ___ la música.", "gusta", ["gustamos"], "We like music."),
      duel("Me ___ las películas de terror.", "encantan", ["encanta"], "I love horror movies.")
    ],
    builds: [
      { sentence: "Me gusta el café.", help: "I like coffee." },
      { sentence: "A mi hermano le gustan los gatos.", help: "My brother likes cats." }
    ]
  },
  "es.article": {
    duels: [
      duel("___ es fácil.", "El español", ["Español"], "Spanish is easy."),
      duel("Me gusta ___.", "el café", ["café"], "I like coffee."),
      duel("Mi padre es ___.", "profesor", ["un profesor"], "My father is a teacher."),
      duel("Ana es ___.", "médica", ["una médica"], "Ana is a doctor."),
      duel("___ vive aquí.", "La señora López", ["Señora López"], "Mrs. López lives here."),
      duel("Odio ___.", "el frío", ["frío"], "I hate the cold.")
    ],
    builds: [
      { sentence: "Me gusta el chocolate.", help: "I like chocolate." },
      { sentence: "Mi madre es enfermera.", help: "My mother is a nurse." }
    ]
  },
  "es.false_friend": {
    duels: [
      duel(
        "Estoy muy ___, no sé qué decir.",
        "avergonzado",
        ["embarazado"],
        "I’m so embarrassed, I don’t know what to say."
      ),
      duel(
        "Pido libros prestados en la ___.",
        "biblioteca",
        ["librería"],
        "I borrow books at the library."
      ),
      duel(
        "¿Me puedes ___ con la tarea?",
        "ayudar",
        ["asistir"],
        "Can you help me with my homework?"
      ),
      duel(
        "¿Dónde está la ___? Me quiero ir.",
        "salida",
        ["éxito"],
        "Where’s the exit? I want to leave."
      ),
      duel(
        "Necesito ___ para lavarme las manos.",
        "jabón",
        ["sopa"],
        "I need soap to wash my hands."
      ),
      duel(
        "La casa es muy ___: tiene seis cuartos.",
        "grande",
        ["larga"],
        "The house is very large: it has six rooms."
      )
    ],
    builds: [
      { sentence: "Estudio en la biblioteca.", help: "I study at the library." },
      { sentence: "Quiero ayudar a mi amigo.", help: "I want to help my friend." }
    ]
  },
  "es.english_leak": {
    duels: [
      duel("Ana ___ Luis son amigos.", "y", ["and"], "Ana and Luis are friends."),
      duel("La casa es ___ grande.", "muy", ["very"], "The house is very big."),
      duel("Quiero té, ___ no café.", "pero", ["but"], "I want tea, but not coffee."),
      duel(
        "Voy al cine ___ mis amigos.",
        "con",
        ["with"],
        "I’m going to the movies with my friends."
      ),
      duel("___ libro es mío.", "El", ["The"], "The book is mine."),
      duel("Mi hermano ___ alto.", "es", ["is"], "My brother is tall.")
    ],
    builds: [
      { sentence: "Pedro y Ana son muy simpáticos.", help: "Pedro and Ana are very nice." },
      { sentence: "Quiero agua con hielo.", help: "I want water with ice." }
    ]
  },
  "es.accent": {
    duels: [
      duel("___ es mi amigo Pedro.", "Él", ["El"], "He’s my friend Pedro."),
      duel("¿Dónde ___ tu hermano?", "está", ["esta"], "Where’s your brother?"),
      duel("___ casa es mía.", "Esta", ["Está"], "This house is mine."),
      duel("¿Quieres café? ___, gracias.", "Sí", ["Si"], "Do you want coffee? Yes, please."),
      duel("___ eres mi mejor amiga.", "Tú", ["Tu"], "You’re my best friend."),
      duel("Este regalo es para ___.", "mí", ["mi"], "This present is for me.")
    ],
    builds: [
      { sentence: "Él está en su casa.", help: "He’s at his house." },
      { sentence: "Tú tienes mi libro.", help: "You have my book." }
    ]
  },
  "es.spelling_english": {
    duels: [
      duel("Me gusta la ___.", "fotografía", ["photografía"], "I like photography."),
      duel(
        "Mi ___ de español es muy bueno.",
        "profesor",
        ["professor"],
        "My Spanish teacher is very good."
      ),
      duel("Necesito más ___.", "información", ["information"], "I need more information."),
      duel(
        "Vamos al ___ esta noche.",
        "teatro",
        ["theatro"],
        "We’re going to the theater tonight."
      ),
      duel("Hoy es un día ___.", "especial", ["special"], "Today is a special day."),
      duel("La ___ empieza a las ocho.", "clase", ["class"], "The class starts at eight.")
    ],
    builds: [
      { sentence: "El profesor tiene una foto.", help: "The teacher has a photo." },
      { sentence: "La información es importante.", help: "The information is important." }
    ]
  }
};
var PROBES4 = {
  // A1: los primeros tropiezos de un angloparlante.
  basic: [
    {
      kind: "choice",
      pattern: "es.ser_estar",
      sentence: "Hoy mi hermana ___ enferma.",
      answer: "está",
      wrong: ["es"],
      help: "My sister is sick today."
    },
    {
      kind: "choice",
      pattern: "es.gender",
      sentence: "Mi casa es muy ___.",
      answer: "bonita",
      wrong: ["bonito"],
      help: "My house is very pretty."
    },
    {
      kind: "choice",
      pattern: "es.gustar",
      sentence: "A mí me ___ los gatos.",
      answer: "gustan",
      wrong: ["gusta"],
      help: "I like cats."
    },
    {
      kind: "choice",
      pattern: "es.verb_person",
      sentence: "Nosotros ___ estudiantes.",
      answer: "somos",
      wrong: ["son"],
      help: "We’re students."
    },
    {
      kind: "choice",
      pattern: "es.accent",
      sentence: "¿Dónde ___ el baño?",
      answer: "está",
      wrong: ["esta"],
      help: "Where’s the bathroom?"
    },
    {
      kind: "write",
      source: "My sister is a doctor and she is tired.",
      answer: "Mi hermana es médica y está cansada.",
      accepted: [
        "Mi hermana es doctora y está cansada.",
        "Mi hermana es médica y ella está cansada.",
        "Mi hermana es doctora y ella está cansada."
      ]
    }
  ],
  // A2 en adelante: por / para, el subjuntivo, el pasado y los falsos amigos.
  intermediate: [
    {
      kind: "choice",
      pattern: "es.por_para",
      sentence: "Estudio mucho ___ aprobar el examen.",
      answer: "para",
      wrong: ["por"],
      help: "I study a lot to pass the exam."
    },
    {
      kind: "choice",
      pattern: "es.subjunctive",
      sentence: "Espero que tú ___ a la fiesta.",
      answer: "vengas",
      wrong: ["vienes"],
      help: "I hope you come to the party."
    },
    {
      kind: "choice",
      pattern: "es.past_aspect",
      sentence: "De niño, ___ al fútbol todos los días.",
      answer: "jugaba",
      wrong: ["jugué"],
      help: "As a child, I played soccer every day."
    },
    {
      kind: "choice",
      pattern: "es.false_friend",
      sentence: "Me caí en la calle. ¡Qué ___!",
      answer: "vergüenza",
      wrong: ["embarazada"],
      help: "I fell in the street. How embarrassing!"
    },
    {
      kind: "choice",
      pattern: "es.article",
      sentence: "Me encanta ___.",
      answer: "el chocolate",
      wrong: ["chocolate"],
      help: "I love chocolate."
    },
    {
      kind: "write",
      source: "Yesterday I went to the library with my friends.",
      answer: "Ayer fui a la biblioteca con mis amigos.",
      accepted: [
        "Ayer fui a la biblioteca con mis amigas.",
        "Fui a la biblioteca con mis amigos ayer.",
        "Fui a la biblioteca con mis amigas ayer.",
        "Ayer yo fui a la biblioteca con mis amigos."
      ]
    }
  ]
};
registerCoachKit("es", "en", { catalog: CATALOG4, short: SHORT4, drills: DRILLS4, probes: PROBES4 });

// shared/coachKitPtEs.ts
var { q: q5 } = coachText("es");
var EXPRESSION_MEANING4 = {
  oi: "hola",
  olá: "hola",
  tchau: "adiós",
  "bom dia": "buenos días",
  "boa tarde": "buenas tardes",
  "boa noite": "buenas noches",
  obrigado: "gracias",
  obrigada: "gracias",
  "muito obrigado": "muchas gracias",
  "muito obrigada": "muchas gracias",
  "por favor": "por favor",
  "de nada": "de nada",
  desculpa: "perdón",
  desculpe: "disculpe",
  "com licença": "con permiso",
  prazer: "mucho gusto",
  "muito prazer": "mucho gusto",
  "até logo": "hasta luego",
  "até amanhã": "hasta mañana",
  "até mais": "hasta luego",
  "tudo bem": "¿todo bien?, ¿cómo estás?",
  "bem-vindo": "bienvenido",
  "bem-vinda": "bienvenida"
};
var same4 = (title, explain) => {
  return (s) => {
    const [g, e] = pairOf(s);
    return { title: title(g, e), explain };
  };
};
var varied2 = (s) => new Set(s.examples.map((x) => x.expected)).size > 1;
var CATALOG5 = {
  // Dos expresiones del curso: qué significa cada una (si no, el texto genérico).
  confusion: (s, target) => {
    const [a, b] = s.pair ?? pairOf(s);
    const ma = EXPRESSION_MEANING4[a];
    const mb = EXPRESSION_MEANING4[b];
    if (ma && mb) {
      return {
        title: `Confundes ${q5(a)} con ${q5(b)}`,
        explain: `${q5(a)} es ${q5(ma)}; ${q5(b)} es ${q5(mb)}.`
      };
    }
    return coachText("es").generic.confusion(s, target);
  },
  "pt.verb_person": (s) => {
    const [g, e] = pairOf(s);
    const word = s.pair?.[0] ?? "";
    const table = ptConjugationOf(g, e, word);
    const explain = table ? `Cada persona tiene su forma: ${table}. Con «você» el verbo va como con «ele»: você é, você tem.` : "Cada persona tiene su forma: eu falo, você/ele/ela fala, nós falamos, vocês/eles/elas falam. Con «você» el verbo va como con «ele».";
    if (varied2(s)) return { title: "Mezclas las personas del verbo", explain };
    if (ptConjugationOf(word) && !ptConjugationOf(g)) {
      return { title: `${q5(word)} es ${q5(e)}, no ${q5(g)}`, explain };
    }
    return { title: `Cambias la persona del verbo: ${q5(g)} en lugar de ${q5(e)}`, explain };
  },
  "pt.gostar_de": same4(
    (g, e) => `Con gostar va «de»: ${q5(e)}, no ${q5(g)}`,
    "Gostar funciona al revés que «gustar»: la persona es el sujeto y lo que gusta va con «de». Eu gosto de chocolate, ela gosta do Brasil, você gosta de dançar? Nunca «me gosta»."
  ),
  "pt.contraction": same4(
    (g, e) => `${q5(g)} se dice ${q5(e)}`,
    "En portugués em, de, a y por se juntan con el artículo: em + o = no, em + a = na, de + o = do, de + a = da, a + a = à, por + o = pelo. Eu moro no Brasil, a casa da Ana, vou à praia."
  ),
  "pt.gender_es": same4(
    (g, e) => `En portugués es ${q5(e)}, no ${q5(g)}`,
    "Algunas palabras cambian de género respecto del español: o leite, o sangue, o nariz, o mel; a viagem, a árvore, a ponte, a dor, a cor, a mensagem. Casi todas las que terminan en -agem son femeninas."
  ),
  "pt.gender": same4(
    (g, e) => `Cambias el género: ${q5(g)} en lugar de ${q5(e)}`,
    "Como en español, el artículo y el adjetivo concuerdan con la palabra: o livro novo, a casa nova, ela é brasileira. Ojo con meu/minha y um/uma: minha mãe, uma amiga."
  ),
  "pt.spanish_leak": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e ? `Se te cuela el español: ${q5(g)} en lugar de ${q5(e)}` : `Se te cuela el español: ${q5(g)}`,
      explain: "Pasa cuando escribes rápido pensando en español: «y» es «e», «muy» es «muito», «pero» es «mas», «con» es «com» y «hay» es «tem». Lee la frase en voz baja antes de enviarla."
    };
  },
  "pt.spelling_es": same4(
    (g, e) => `Escribes ${q5(g)} en lugar de ${q5(e)}`,
    "Escribes la palabra como en español. En portugués la ñ es «nh» (amanhã), la ll es «lh» (mulher), -ción es -ção (canção), -dad es -dade (cidade), -ble es -vel (possível) y el plural de los verbos termina en -m (eles falam)."
  ),
  "pt.accent": same4(
    (g, e) => `La tilde: ${q5(g)} en lugar de ${q5(e)}`,
    "En portugués la tilde cambia la palabra: e (y) y é (es), esta (esta) y está (está), nao no existe: es «não». La ~ marca el sonido nasal: mão, irmã, pão."
  ),
  "pt.false_friend": (s) => {
    const [word] = s.pair ?? pairOf(s);
    const ff = falseFriendOf2(word);
    if (!ff) {
      return {
        title: `Falso amigo: ${q5(word)}`,
        explain: `${q5(word)} se parece al español, pero significa otra cosa.`
      };
    }
    return {
      title: `Falso amigo: ${q5(ff.word)} significa ${q5(ff.means)}`,
      explain: `Se parece a ${q5(ff.looksLike)}, pero no es lo mismo. Para decir ${q5(ff.looksLike)}: ${q5(ff.rightShow)}.`
    };
  }
};
var SHORT5 = {
  "pt.verb_person": "Persona del verbo",
  "pt.gostar_de": "gostar de",
  "pt.contraction": "no / da / à",
  "pt.gender_es": "Género distinto",
  "pt.gender": "Género",
  "pt.spanish_leak": "Sin español",
  "pt.spelling_es": "Cómo se escribe",
  "pt.accent": "Tildes",
  "pt.false_friend": "Falso amigo"
};
var DRILLS5 = {
  "pt.verb_person": {
    duels: [
      duel("Você ___ brasileiro?", "é", ["sou", "são"], "¿Eres brasileño?"),
      duel("Nós ___ dois filhos.", "temos", ["tem", "têm"], "Tenemos dos hijos."),
      duel("Meus pais ___ em Recife.", "moram", ["mora"], "Mis padres viven en Recife."),
      duel("Eu ___ português.", "falo", ["fala"], "Hablo portugués."),
      duel("Vocês ___ à praia amanhã?", "vão", ["vai", "vamos"], "¿Van a la playa mañana?"),
      duel("Ela não ___ nadar.", "sabe", ["sei"], "Ella no sabe nadar.")
    ],
    builds: [
      { sentence: "Nós moramos em Salvador.", help: "Vivimos en Salvador." },
      { sentence: "Você tem um gato preto.", help: "Tienes un gato negro." }
    ]
  },
  "pt.gostar_de": {
    duels: [
      duel("Eu ___ chocolate.", "gosto de", ["gosto"], "Me gusta el chocolate."),
      duel("Ela ___ futebol.", "gosta de", ["gosta o"], "Le gusta el fútbol."),
      duel("Você ___ dançar?", "gosta de", ["gosta"], "¿Te gusta bailar?"),
      duel(
        "Nós ___ música brasileira.",
        "gostamos de",
        ["nos gosta"],
        "Nos gusta la música brasileña."
      ),
      duel("Eu gosto ___ Brasil.", "do", ["o"], "Me gusta Brasil.")
    ],
    builds: [
      { sentence: "Eu gosto de café.", help: "Me gusta el café." },
      { sentence: "Meu irmão gosta de gatos.", help: "A mi hermano le gustan los gatos." }
    ]
  },
  "pt.contraction": {
    duels: [
      duel("Eu moro ___ Brasil.", "no", ["em o"], "Vivo en Brasil."),
      duel("A casa ___ Ana é grande.", "da", ["de a"], "La casa de Ana es grande."),
      duel("Vamos ___ praia?", "à", ["a a"], "¿Vamos a la playa?"),
      duel("O livro está ___ mesa.", "na", ["em a"], "El libro está en la mesa."),
      duel("Eu vou ___ cinema.", "ao", ["a o"], "Voy al cine."),
      duel("Passamos ___ parque.", "pelo", ["por o"], "Pasamos por el parque.")
    ],
    builds: [
      { sentence: "A Júlia mora no Rio.", help: "Júlia vive en Río." },
      { sentence: "Eu vou à escola de ônibus.", help: "Voy a la escuela en autobús." }
    ]
  },
  "pt.gender_es": {
    duels: [
      duel("___ leite está frio.", "O", ["A"], "La leche está fría."),
      duel("___ viagem foi ótima.", "A", ["O"], "El viaje fue excelente."),
      duel("Gosto muito ___ cor azul.", "da", ["do"], "Me gusta mucho el color azul."),
      duel("Recebi ___ mensagem do Lucas.", "a", ["o"], "Recibí el mensaje de Lucas."),
      duel("Tem ___ árvore grande no jardim.", "uma", ["um"], "Hay un árbol grande en el jardín."),
      duel("Estou com ___ dor de cabeça.", "uma", ["um"], "Tengo dolor de cabeza.")
    ],
    builds: [
      { sentence: "A viagem foi longa.", help: "El viaje fue largo." },
      { sentence: "O leite está na geladeira.", help: "La leche está en el refrigerador." }
    ]
  },
  "pt.gender": {
    duels: [
      duel("___ casa é nova.", "A", ["O"], "La casa es nueva."),
      duel("A Júlia é ___.", "brasileira", ["brasileiro"], "Júlia es brasileña."),
      duel("Esta é ___ irmã.", "minha", ["meu"], "Esta es mi hermana."),
      duel("Tenho ___ amiga em Lisboa.", "uma", ["um"], "Tengo una amiga en Lisboa."),
      duel("O quarto é muito ___.", "pequeno", ["pequena"], "El cuarto es muy pequeño."),
      duel("Ela é ___.", "espanhola", ["espanhol"], "Ella es española.")
    ],
    builds: [
      { sentence: "Minha mãe é professora.", help: "Mi madre es profesora." },
      { sentence: "O carro novo é vermelho.", help: "El auto nuevo es rojo." }
    ]
  },
  "pt.spanish_leak": {
    duels: [
      duel("O Pedro ___ a Ana são amigos.", "e", ["y"], "Pedro y Ana son amigos."),
      duel("A casa é ___ grande.", "muito", ["muy"], "La casa es muy grande."),
      duel("Quero chá, ___ não café.", "mas", ["pero"], "Quiero té, pero no café."),
      duel("Vou ao cinema ___ meus amigos.", "com", ["con"], "Voy al cine con mis amigos."),
      duel("___ um banco aqui perto?", "Tem", ["Hay"], "¿Hay un banco cerca de aquí?"),
      duel("___ sou de Lima.", "Eu", ["Yo"], "Soy de Lima.")
    ],
    builds: [
      { sentence: "Eu e minha irmã somos altas.", help: "Mi hermana y yo somos altas." },
      { sentence: "Tem muita gente na rua.", help: "Hay mucha gente en la calle." }
    ]
  },
  "pt.spelling_es": {
    duels: [
      duel("Eu gosto desta ___.", "canção", ["canción"], "Me gusta esta canción."),
      duel("São Paulo é uma ___ enorme.", "cidade", ["ciudad"], "São Paulo es una ciudad enorme."),
      duel("Até ___!", "amanhã", ["mañana"], "¡Hasta mañana!"),
      duel("A ___ do Pedro é médica.", "mulher", ["mujer"], "La esposa de Pedro es médica."),
      duel("Eles ___ português.", "falam", ["falan"], "Ellos hablan portugués."),
      duel("Não é ___.", "possível", ["posible"], "No es posible.")
    ],
    builds: [
      { sentence: "A cidade tem uma estação nova.", help: "La ciudad tiene una estación nueva." },
      { sentence: "Eles falam espanhol.", help: "Ellos hablan español." }
    ]
  },
  "pt.accent": {
    duels: [
      duel("Ela ___ brasileira.", "é", ["e"], "Ella es brasileña."),
      duel("Eu ___ falo alemão.", "não", ["nao"], "No hablo alemán."),
      duel("Onde ___ o banheiro?", "está", ["esta"], "¿Dónde está el baño?"),
      duel("O Lucas ___ a Ana são irmãos.", "e", ["é"], "Lucas y Ana son hermanos."),
      duel("Minha ___ mora em Belém.", "irmã", ["irma"], "Mi hermana vive en Belém."),
      duel("Quero um ___ com queijo.", "pão", ["pao"], "Quiero un pan con queso.")
    ],
    builds: [
      { sentence: "A Ana não é médica.", help: "Ana no es médica." },
      { sentence: "Minha irmã está em casa.", help: "Mi hermana está en casa." }
    ]
  },
  "pt.false_friend": {
    duels: [
      duel("Qual é o seu ___? Silva.", "sobrenome", ["apelido"], "¿Cuál es tu apellido? Silva."),
      duel(
        "Eu trabalho num ___ no centro.",
        "escritório",
        ["oficina"],
        "Trabajo en una oficina en el centro."
      ),
      duel("Vamos ___ às oito?", "jantar", ["cena"], "¿Cenamos a las ocho?"),
      duel("Quero um ___ de água.", "copo", ["vaso"], "Quiero un vaso de agua."),
      duel("Este bolo está ___!", "delicioso", ["esquisito"], "¡Este pastel está exquisito!"),
      duel(
        "Deixei uma ___ para o garçom.",
        "gorjeta",
        ["propina"],
        "Le dejé una propina al mesero."
      )
    ],
    builds: [
      { sentence: "Meu sobrenome é Costa.", help: "Mi apellido es Costa." },
      { sentence: "Ela trabalha num escritório.", help: "Ella trabaja en una oficina." }
    ]
  }
};
var PROBES5 = {
  // A1: los primeros tropiezos de un hispanohablante.
  basic: [
    {
      kind: "choice",
      pattern: "pt.verb_person",
      sentence: "Nós ___ estudantes.",
      answer: "somos",
      wrong: ["são"],
      help: "Somos estudiantes."
    },
    {
      kind: "choice",
      pattern: "pt.gostar_de",
      sentence: "Eu ___ futebol.",
      answer: "gosto de",
      wrong: ["gosto"],
      help: "Me gusta el fútbol."
    },
    {
      kind: "choice",
      pattern: "pt.contraction",
      sentence: "Eu moro ___ Argentina.",
      answer: "na",
      wrong: ["em a"],
      help: "Vivo en Argentina."
    },
    {
      kind: "choice",
      pattern: "pt.spanish_leak",
      sentence: "Eu falo espanhol ___ português.",
      answer: "e",
      wrong: ["y"],
      help: "Hablo español y portugués."
    },
    {
      kind: "choice",
      pattern: "pt.accent",
      sentence: "O Lucas ___ meu amigo.",
      answer: "é",
      wrong: ["e"],
      help: "Lucas es mi amigo."
    },
    {
      kind: "write",
      source: "A mi madre le gusta el té.",
      answer: "Minha mãe gosta de chá.",
      accepted: ["A minha mãe gosta de chá."]
    }
  ],
  // A2 en adelante: el género distinto, los falsos amigos y cómo se escribe.
  intermediate: [
    {
      kind: "choice",
      pattern: "pt.gender_es",
      sentence: "___ viagem foi muito boa.",
      answer: "A",
      wrong: ["O"],
      help: "El viaje fue muy bueno."
    },
    {
      kind: "choice",
      pattern: "pt.false_friend",
      sentence: "Meu ___ é Oliveira.",
      answer: "sobrenome",
      wrong: ["apelido"],
      help: "Mi apellido es Oliveira."
    },
    {
      kind: "choice",
      pattern: "pt.spelling_es",
      sentence: "Moro numa ___ pequena.",
      answer: "cidade",
      wrong: ["ciudad"],
      help: "Vivo en una ciudad pequeña."
    },
    {
      kind: "choice",
      pattern: "pt.contraction",
      sentence: "Ontem eu fui ___ praia.",
      answer: "à",
      wrong: ["a a"],
      help: "Ayer fui a la playa."
    },
    {
      kind: "choice",
      pattern: "pt.gostar_de",
      sentence: "Meus filhos ___ sorvete.",
      answer: "gostam de",
      wrong: ["les gosta"],
      help: "A mis hijos les gusta el helado."
    },
    {
      kind: "write",
      source: "Ayer fui a la playa con mis amigos.",
      answer: "Ontem eu fui à praia com meus amigos.",
      accepted: [
        "Ontem fui à praia com meus amigos.",
        "Ontem eu fui à praia com os meus amigos.",
        "Ontem fui à praia com os meus amigos.",
        "Eu fui à praia com meus amigos ontem."
      ]
    }
  ]
};
registerCoachKit("pt", "es", { catalog: CATALOG5, short: SHORT5, drills: DRILLS5, probes: PROBES5 });

// shared/errorPatternCatalog.ts
function describePattern(s, course) {
  const copy = coachKit(course)?.catalog[s.pattern] ?? coachText(course.source).generic[s.pattern];
  return copy ? copy(s, course.target) : { title: coachText(course.source).fallbackTitle, explain: "" };
}
var timesLabel = (n, source) => coachText(source).times(n);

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
var CLASSIFIER_VERSION = "patterns.1.3.0";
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
var PATTERN_COURSES = kitCourses().filter(hasRulePack);
function buildCoachPatterns(recent, limit = 5) {
  const classifications = recent.rows.map(classificationFromRow);
  const course = { target: recent.target_language, source: recent.source_language };
  const supported = PATTERN_COURSES.includes(`${course.target}<${course.source}`);
  const patterns = (supported ? summarizePatterns(classifications) : []).slice(0, limit).map((s) => {
    const copy = describePattern(s, course);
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
  coachKit,
  coachText,
  courseKey,
  describePattern,
  errorInputFromRow,
  summarizePatterns,
  timesLabel
};
