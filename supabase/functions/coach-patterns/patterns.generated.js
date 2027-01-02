// GENERADO por scripts/build-functions.ts desde shared/ (npm run functions:build). No editar.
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
  },
  {
    // Alemán A1–B1 (docs/DE_A1_A2.md, docs/DE_B1.md): abierto con la versión 1.0 de la app.
    // Ranked desde la 1.1.0 (docs/RANKED_DE_JA.md; languages.ranked_available).
    code: "de",
    name: "Alemán",
    inName: "en alemán",
    alName: "al alemán",
    flag: "🇩🇪",
    status: "available",
    ranked: true,
    speechLocale: "de-DE",
    script: "latin",
    variant: "Alemán estándar de Alemania",
    levels: ["A1", "A2", "B1"]
  },
  {
    // Japonés A1–B1 (docs/JA_A1_A2.md, docs/JA_B1.md), con romaji encima: abierto con la versión 1.0
    // de la app. Ranked desde la 1.1.0, como el alemán.
    code: "ja",
    name: "Japonés",
    inName: "en japonés",
    alName: "al japonés",
    flag: "🇯🇵",
    status: "available",
    ranked: true,
    speechLocale: "ja-JP",
    script: "ja",
    variant: "Japonés estándar (hiragana, katakana y kanji básicos, con romaji)",
    levels: ["A1", "A2", "B1"]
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
var VERBS = IRREGULAR.split(";").map((v) => v.trim().split(/\s+/)).filter((p) => p.length === 3).map(([base2, past, participle]) => ({
  base: base2,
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
var confusable = (a, b) => CONFUSABLE.has(`${a}|${b}`);

// shared/japanese.ts
var JA_CHAR = new RegExp(`[\\u3041-\\u3096\\u30A1-\\u30FAー${HAN.source.slice(1, -1)}]`, "u");
var toHiragana = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 96));
var BASE = {
  あ: "a",
  い: "i",
  う: "u",
  え: "e",
  お: "o",
  か: "ka",
  き: "ki",
  く: "ku",
  け: "ke",
  こ: "ko",
  が: "ga",
  ぎ: "gi",
  ぐ: "gu",
  げ: "ge",
  ご: "go",
  さ: "sa",
  し: "shi",
  す: "su",
  せ: "se",
  そ: "so",
  ざ: "za",
  じ: "ji",
  ず: "zu",
  ぜ: "ze",
  ぞ: "zo",
  た: "ta",
  ち: "chi",
  つ: "tsu",
  て: "te",
  と: "to",
  だ: "da",
  ぢ: "ji",
  づ: "zu",
  で: "de",
  ど: "do",
  な: "na",
  に: "ni",
  ぬ: "nu",
  ね: "ne",
  の: "no",
  は: "ha",
  ひ: "hi",
  ふ: "fu",
  へ: "he",
  ほ: "ho",
  ば: "ba",
  び: "bi",
  ぶ: "bu",
  べ: "be",
  ぼ: "bo",
  ぱ: "pa",
  ぴ: "pi",
  ぷ: "pu",
  ぺ: "pe",
  ぽ: "po",
  ま: "ma",
  み: "mi",
  む: "mu",
  め: "me",
  も: "mo",
  や: "ya",
  ゆ: "yu",
  よ: "yo",
  ら: "ra",
  り: "ri",
  る: "ru",
  れ: "re",
  ろ: "ro",
  わ: "wa",
  ゐ: "i",
  ゑ: "e",
  を: "o",
  ん: "n",
  ゔ: "vu",
  ぁ: "a",
  ぃ: "i",
  ぅ: "u",
  ぇ: "e",
  ぉ: "o",
  ゎ: "wa"
};
var DIGRAPH = {
  きゃ: "kya",
  きゅ: "kyu",
  きょ: "kyo",
  ぎゃ: "gya",
  ぎゅ: "gyu",
  ぎょ: "gyo",
  しゃ: "sha",
  しゅ: "shu",
  しょ: "sho",
  じゃ: "ja",
  じゅ: "ju",
  じょ: "jo",
  しぇ: "she",
  じぇ: "je",
  ちゃ: "cha",
  ちゅ: "chu",
  ちょ: "cho",
  ちぇ: "che",
  ぢゃ: "ja",
  ぢゅ: "ju",
  ぢょ: "jo",
  にゃ: "nya",
  にゅ: "nyu",
  にょ: "nyo",
  ひゃ: "hya",
  ひゅ: "hyu",
  ひょ: "hyo",
  びゃ: "bya",
  びゅ: "byu",
  びょ: "byo",
  ぴゃ: "pya",
  ぴゅ: "pyu",
  ぴょ: "pyo",
  みゃ: "mya",
  みゅ: "myu",
  みょ: "myo",
  りゃ: "rya",
  りゅ: "ryu",
  りょ: "ryo",
  てぃ: "ti",
  でぃ: "di",
  とぅ: "tu",
  どぅ: "du",
  てゅ: "tyu",
  でゅ: "dyu",
  ふぁ: "fa",
  ふぃ: "fi",
  ふぇ: "fe",
  ふぉ: "fo",
  ふゅ: "fyu",
  うぃ: "wi",
  うぇ: "we",
  うぉ: "wo",
  ゔぁ: "va",
  ゔぃ: "vi",
  ゔぇ: "ve",
  ゔぉ: "vo",
  つぁ: "tsa",
  つぃ: "tsi",
  つぇ: "tse",
  つぉ: "tso",
  いぇ: "ye"
};
var MACRON = { a: "ā", i: "ī", u: "ū", e: "ē", o: "ō" };
function kanaToRomaji(text) {
  const s = toHiragana(text);
  let out = "";
  let geminate = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === "っ") {
      geminate = true;
      continue;
    }
    if (c === "ー") {
      const m = /([aiueo])$/.exec(out);
      if (m) out = out.slice(0, -1) + MACRON[m[1]];
      continue;
    }
    const pair = s.slice(i, i + 2);
    let syl = DIGRAPH[pair];
    if (syl) i++;
    else syl = BASE[c];
    if (syl === void 0) {
      if (geminate) geminate = false;
      out += c;
      continue;
    }
    if (geminate) {
      out += syl.startsWith("ch") ? "t" : /^[aiueon]/.test(syl) ? "" : syl[0];
      geminate = false;
    }
    if (c === "ん") {
      const next = toHiragana(s.slice(i + 1, i + 2));
      const nextSyl = next ? BASE[next] ?? "" : "";
      out += /^[aiueoy]/.test(nextSyl) ? "n'" : "n";
      continue;
    }
    out += syl;
  }
  return out;
}
var PUNCT = /[。、！？・「」『』（）()〜~…,.!?¿¡:;'"“”‘’\-–—]/g;
var UNMACRON = { ā: "a", ī: "i", ū: "u", ē: "e", ō: "o", â: "a", î: "i", û: "u", ê: "e", ô: "o" };
function jaFold(text) {
  let s = kanaToRomaji(text.normalize("NFC").toLowerCase()).replace(/[āīūēōâîûêô]/g, (c) => UNMACRON[c]).replace(PUNCT, "").replace(/[\s　]+/g, "");
  s = s.replace(/sy/g, "sh").replace(/zy|jy|dy/g, "j").replace(/ty/g, "ch").replace(/c(?=[aueo])/g, "k").replace(/cch/g, "tch").replace(/(?<!t)si/g, "shi").replace(/ti/g, "chi").replace(/(?<![t])tu/g, "tsu").replace(/zi|di/g, "ji").replace(/du/g, "zu").replace(/hu/g, "fu").replace(/m(?=[bpm])/g, "n").replace(/nn/g, "n").replace(/wo/g, "o").replace(/(?<![sc])ha/g, "wa").replace(/(?<![sc])he/g, "e").replace(/ou|oo/g, "o").replace(/uu/g, "u").replace(/aa/g, "a").replace(/ii/g, "i").replace(/ee/g, "e");
  return s;
}
var ROMAJI_KANA = (() => {
  const map = {};
  for (const [kana, romaji] of Object.entries(BASE))
    if (!/[ぁぃぅぇぉゎゐゑをんぢづ]/.test(kana)) map[romaji] ??= kana;
  for (const [kana, romaji] of Object.entries(DIGRAPH)) if (!/[ぢ]/.test(kana)) map[romaji] ??= kana;
  Object.assign(map, {
    // Wapuro / Kunrei y lo que escriben los teclados japoneses.
    si: "し",
    ti: "ち",
    tu: "つ",
    hu: "ふ",
    zi: "じ",
    di: "ぢ",
    du: "づ",
    wo: "を",
    sya: "しゃ",
    syu: "しゅ",
    syo: "しょ",
    tya: "ちゃ",
    tyu: "ちゅ",
    tyo: "ちょ",
    cya: "ちゃ",
    cyu: "ちゅ",
    cyo: "ちょ",
    zya: "じゃ",
    zyu: "じゅ",
    zyo: "じょ",
    jya: "じゃ",
    jyu: "じゅ",
    jyo: "じょ",
    dya: "ぢゃ",
    dyu: "ぢゅ",
    dyo: "ぢょ",
    thi: "てぃ",
    dhi: "でぃ",
    twu: "とぅ",
    dwu: "どぅ",
    ca: "か",
    cu: "く",
    co: "こ",
    qa: "くぁ",
    la: "ぁ",
    li: "ぃ",
    lu: "ぅ",
    le: "ぇ",
    lo: "ぉ",
    xa: "ぁ",
    xi: "ぃ",
    xu: "ぅ",
    xe: "ぇ",
    xo: "ぉ",
    xtu: "っ",
    ltu: "っ",
    xtsu: "っ",
    ltsu: "っ",
    xya: "ゃ",
    xyu: "ゅ",
    xyo: "ょ",
    lya: "ゃ",
    lyu: "ゅ",
    lyo: "ょ",
    va: "ゔぁ",
    vi: "ゔぃ",
    vu: "ゔ",
    ve: "ゔぇ",
    vo: "ゔぉ"
  });
  return map;
})();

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
var TYPO_MIN_LENGTH = 8;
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
var apostropheOnly = (a, b) => a !== b && a.replace(/'/g, "") === b.replace(/'/g, "");
var TEXT_RULES_V1 = { apostropheTypo: false };
var TEXT_RULES = { apostropheTypo: true, flexible: true, wordTypos: true };
var isGermanContent = (id) => !!id && /^de[efip]?[.-]/.test(id);
var isJapaneseContent = (id) => !!id && /^(?:ja[efi]?|jpt)[.-]/.test(id);
function rulesForContent(rules, id) {
  const { germanSpelling: _g, japanese: _j, ...rest } = rules;
  if (!rules.flexible) return rest;
  if (isGermanContent(id)) return { ...rest, germanSpelling: true };
  if (isJapaneseContent(id)) return { ...rest, japanese: true };
  return rest;
}
var germanFold = (s) => s.replace(/ß/g, "ss").replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue");
var SWAPPABLE = [
  /* @__PURE__ */ new Set(["his", "her", "their"]),
  /* @__PURE__ */ new Set(["him", "her"]),
  /* @__PURE__ */ new Set(["himself", "herself"])
];
var swappable = (a, b) => SWAPPABLE.some((g) => g.has(a) && g.has(b));
function sameUpToPronouns(a, b) {
  return a.length === b.length && a.every((w, i) => w === b[i] || swappable(w, b[i]));
}
function containsRun(hay, needle) {
  if (needle.length === 0 || needle.length > hay.length) return false;
  for (let i = 0; i + needle.length <= hay.length; i++) {
    if (sameUpToPronouns(hay.slice(i, i + needle.length), needle)) return true;
  }
  return false;
}
var BARE_CONTRACTIONS = Object.fromEntries(
  Object.keys(CONTRACTIONS).map((c) => [c.replace(/'/g, ""), c]).filter(([bare2]) => !["its", "were", "well", "ill", "hell", "shell"].includes(bare2))
);
function repairContractions(given) {
  let repaired = false;
  const text = normalizeAnswer(given).split(" ").map((w) => {
    const fixed = BARE_CONTRACTIONS[w];
    if (!fixed) return w;
    repaired = true;
    return fixed;
  }).join(" ");
  return { text, repaired };
}
var looseForm = (raw) => normalizeAnswer(raw).replace(/'/g, "");
var PINYIN_TONES = /[āēīōūǖǎěǐǒǔǚ]/;
var withoutAccents = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").normalize("NFC");
var typoAllowance = (length) => length >= 14 ? 2 : length >= 6 ? 1 : 0;
var stemOf = (w) => w.replace(/(ing|ed|es|s|d)$/, "");
function typoDistance(a, b) {
  const d = Array.from(
    { length: a.length + 1 },
    (_, i) => Array.from({ length: b.length + 1 }, (_2, j) => i === 0 ? j : j === 0 ? i : 0)
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}
var doubledLetter = (a, b) => a.replace(/(.)\1+/g, "$1") === b.replace(/(.)\1+/g, "$1");
var wordAllowance = (length) => length >= 14 ? 2 : length >= 4 ? 1 : 0;
function wordTypo(target, given) {
  if (HAN.test(target) || HAN.test(given)) return false;
  if (sameVerb(target, given) || confusable(target, given)) return false;
  if (stemOf(target) === stemOf(given)) return false;
  if (doubledLetter(target, given)) return true;
  const allowance = wordAllowance(Math.min(target.length, given.length));
  return allowance > 0 && typoDistance(target, given) <= allowance;
}
var MAX_WORD_TYPOS = 2;
function typoByWord(target, given) {
  if (Math.min(target.length, given.length) < 6) return false;
  const tw = target.split(" ");
  const gw = given.split(" ");
  if (tw.length !== gw.length) return target.replace(/[ -]/g, "") === given.replace(/[ -]/g, "");
  let typos = 0;
  for (let i = 0; i < tw.length; i++) {
    const t = tw[i];
    const g = gw[i];
    if (t === g || swappable(t, g)) continue;
    if (!wordTypo(t, g)) return false;
    typos++;
  }
  return typos > 0 && typos <= MAX_WORD_TYPOS;
}
function flexibleVerdict(given, expected, allowTypo, options, rules) {
  const fixed = allowTypo ? repairContractions(given) : { text: given, repaired: false };
  const ok = fixed.repaired ? "typo" : "correct";
  const words2 = canonicalForm(fixed.text).split(" ");
  const candidates = expected.map((e) => canonicalForm(e).split(" "));
  if (candidates.some((c) => sameUpToPronouns(words2, c))) return ok;
  const open = (w, c) => containsRun(w, c) || w.length >= 3 && w.length < c.length && sameUpToPronouns(c.slice(0, w.length), w);
  if (options.open && candidates.some((c) => open(words2, c))) return ok;
  if (rules.germanSpelling) {
    const folded = germanFold(words2.join(" "));
    if (candidates.some((c) => germanFold(c.join(" ")) === folded)) return ok;
  }
  if (rules.japanese) {
    const folded = jaFold(given);
    if (folded && expected.some((e) => jaFold(e) === folded)) return ok;
    if (allowTypo && folded.length >= TYPO_MIN_LENGTH && /^[a-z']+$/.test(folded) && expected.some((e) => {
      const f = jaFold(e);
      return /^[a-z']+$/.test(f) && editDistance(f, folded) === 1;
    }))
      return "typo";
  }
  if (!allowTypo) return null;
  const loose = looseForm(given);
  const looseWords = loose.split(" ");
  for (const e of expected) {
    const target = looseForm(e);
    if (target === loose) return "typo";
    if (!PINYIN_TONES.test(target) && withoutAccents(target) === withoutAccents(loose))
      return "typo";
    if (options.open && open(looseWords, target.split(" "))) return "typo";
    if (rules.wordTypos) {
      if (typoByWord(target, loose)) return "typo";
    } else {
      const allowance = typoAllowance(Math.min(target.length, loose.length));
      if (allowance > 0 && editDistance(target, loose) <= allowance) return "typo";
    }
    const tw = target.split(" ");
    if (tw.length === looseWords.length && tw.every((w, i) => w === looseWords[i] || swappable(w, looseWords[i]))) {
      return "typo";
    }
  }
  return null;
}
function verdictForText(given, expected, allowTypo, rules = TEXT_RULES_V1, options = {}) {
  const canonical = canonicalForm(given);
  const display2 = expected[0] ?? "";
  if (canonical.length === 0) return { correct: false, expected: display2 };
  const candidates = expected.map(canonicalForm);
  if (candidates.includes(canonical)) return { correct: true, typo: false, expected: display2 };
  if (rules.flexible) {
    const flexible = flexibleVerdict(given, expected, allowTypo, options, rules);
    if (flexible) return { correct: true, typo: flexible === "typo", expected: display2 };
  }
  if (allowTypo && !rules.wordTypos) {
    const close = candidates.some(
      (c) => c.length >= TYPO_MIN_LENGTH && editDistance(c, canonical) === 1 && (rules.apostropheTypo || !apostropheOnly(c, canonical))
    );
    if (close) return { correct: true, typo: true, expected: display2 };
  }
  return { correct: false, expected: display2 };
}
function checkAnswer(exercise, answer) {
  const expected = [exercise.answer, ...exercise.acceptedAnswers];
  const display2 = exercise.answer;
  switch (answer.kind) {
    case "option":
      return answer.value === exercise.answer ? { correct: true, typo: false, expected: display2 } : { correct: false, expected: display2 };
    case "tokens":
      return verdictForText(
        answer.value.join(" "),
        expected,
        false,
        rulesForContent(TEXT_RULES, exercise.id)
      );
    case "text":
      return verdictForText(
        answer.value,
        expected,
        exercise.type !== "complete_word",
        rulesForContent(TEXT_RULES, exercise.id),
        { open: exercise.type === "short_answer" }
      );
    case "pairs": {
      if (exercise.payload.type !== "match_pairs") return { correct: false, expected: display2 };
      const solution = new Map(exercise.payload.pairs.map((p) => [p.left, p.right]));
      const ok = answer.value.length === solution.size && answer.value.every((p) => solution.get(p.left) === p.right);
      return ok ? { correct: true, typo: false, expected: display2 } : { correct: false, expected: display2 };
    }
  }
}

// shared/pinyinSyllables.ts
var FINALS_BY_INITIAL = {
  "": "a ai an ang ao e ei en eng er o ou",
  b: "a ai an ang ao ei en eng i ian iao ie in ing o u",
  p: "a ai an ang ao ei en eng i ian iao ie in ing o ou u",
  m: "a ai an ang ao e ei en eng i ian iao ie in ing iu o ou u",
  f: "a an ang ei en eng o ou u",
  d: "a ai an ang ao e ei en eng i ia ian iao ie ing iu ong ou u uan ui un uo",
  t: "a ai an ang ao e eng i ian iao ie ing ong ou u uan ui un uo",
  n: "a ai an ang ao e ei en eng i ian iang iao ie in ing iu ong ou u uan uo ü üe",
  l: "a ai an ang ao e ei eng i ia ian iang iao ie in ing iu o ong ou u uan un uo ü üe",
  g: "a ai an ang ao e ei en eng ong ou u ua uai uan uang ui un uo",
  k: "a ai an ang ao e ei en eng ong ou u ua uai uan uang ui un uo",
  h: "a ai an ang ao e ei en eng ong ou u ua uai uan uang ui un uo",
  j: "i ia ian iang iao ie in ing iong iu u uan ue un",
  q: "i ia ian iang iao ie in ing iong iu u uan ue un",
  x: "i ia ian iang iao ie in ing iong iu u uan ue un",
  zh: "a ai an ang ao e ei en eng i ong ou u ua uai uan uang ui un uo",
  ch: "a ai an ang ao e en eng i ong ou u ua uai uan uang ui un uo",
  sh: "a ai an ang ao e ei en eng i ou u ua uai uan uang ui un uo",
  r: "an ang ao e en eng i ong ou u ua uan ui un uo",
  z: "a ai an ang ao e ei en eng i ong ou u uan ui un uo",
  c: "a ai an ang ao e en eng i ong ou u uan ui un uo",
  s: "a ai an ang ao e en eng i ong ou u uan ui un uo",
  y: "a an ang ao e i in ing o ong ou u uan ue un",
  w: "a ai an ang ei en eng o u"
};
var PINYIN_SYLLABLES = new Set(
  Object.entries(FINALS_BY_INITIAL).flatMap(
    ([initial, finals]) => finals.split(" ").map((f) => initial + f)
  )
);
var plainChar = (ch) => /[ǖǘǚǜü]/.test(ch) ? "ü" : ch.normalize("NFD").replace(/\p{M}/gu, "");
var toneless = (s) => [...s.normalize("NFC").toLowerCase()].map(plainChar).join("");
var TONE_OF_MARK = { "̄": 1, "́": 2, "̌": 3, "̀": 4 };
function toneOf(syllable) {
  for (const ch of syllable.normalize("NFD")) {
    const t = TONE_OF_MARK[ch];
    if (t) return t;
  }
  return 0;
}
var hasToneMark = (s) => [...s].some((ch) => toneOf(ch) > 0);
function splitPlain(plain2, marked) {
  const n = plain2.length;
  const best = Array.from({ length: n + 1 }, () => Infinity);
  const cut = Array.from({ length: n + 1 }, () => 0);
  best[n] = 0;
  for (let i = n - 1; i >= 0; i--) {
    for (let len = Math.min(7, n - i); len >= 1; len--) {
      const piece = plain2.slice(i, i + len);
      if (i > 0 && /^[aoe]/.test(piece)) continue;
      const atEnd = i + len === n;
      const erhua = atEnd && piece.length > 1 && piece.endsWith("r") && PINYIN_SYLLABLES.has(piece.slice(0, -1)) && marked(i, i + len - 1);
      if (!PINYIN_SYLLABLES.has(piece) && !erhua) continue;
      const total = 1 + best[i + len];
      if (total < best[i]) {
        best[i] = total;
        cut[i] = len;
      }
    }
  }
  if (!Number.isFinite(best[0])) return null;
  const lengths = [];
  for (let i = 0; i < n; i += cut[i]) lengths.push(cut[i]);
  return lengths;
}
function splitPinyin(word) {
  const text = word.normalize("NFC").toLowerCase();
  if (!text || !/^[\p{L}']+$/u.test(text)) return null;
  const out = [];
  for (const part of text.split("'")) {
    if (!part) continue;
    const plain2 = [...part].map(plainChar).join("");
    if (plain2.length !== part.length || !/^[a-zü]+$/.test(plain2)) return null;
    const marked = (from, to) => hasToneMark(part.slice(from, to));
    const lengths = splitPlain(plain2, marked);
    if (!lengths) return null;
    let at = 0;
    for (const len of lengths) {
      out.push(part.slice(at, at + len));
      at += len;
    }
  }
  return out.length > 0 ? out : null;
}
var isPinyin = (word) => splitPinyin(word) !== null;
function zhUnits(token) {
  const out = [];
  let run = "";
  const flush = () => {
    if (run) out.push(...splitPinyin(run) ?? [run]);
    run = "";
  };
  for (const ch of token) {
    if (HAN.test(ch)) {
      flush();
      out.push(ch);
    } else {
      run += ch;
    }
  }
  flush();
  return out;
}

// shared/errorPatterns.ts
function words(raw, target) {
  const text = canonicalForm(raw);
  if (!text) return [];
  if (target === "zh") return text.split(" ").flatMap(zhUnits);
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
  if (HAN.test(given) || HAN.test(expected)) return false;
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
function closestExpected(given, candidates, target) {
  const g = words(given, target);
  let best = candidates[0] ?? "";
  let bestCost = Infinity;
  for (const c of candidates) {
    const cost = opCost(align(g, words(c, target)));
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
  return {
    given: answer,
    expected: closestExpected(answer, [input.expected, ...input.accepted], input.target)
  };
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
    const other = wrong.find((q10) => q10.left !== p.left && correct.get(q10.left) === p.right);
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
  const base2 = {
    givenText: texts.given,
    expectedText: texts.expected,
    context: contextOf(input)
  };
  if (input.type === "complete_word") {
    const g = given.join("");
    const e = expected.join("");
    if (g.length > 0 && g.length < e.length / 2 && e.includes(g)) {
      return { tags: [], ignored: "not_an_answer", ...base2 };
    }
  }
  if (given.length === 0) return { tags: [], ignored: "not_an_answer", ...base2 };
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
  if (pack?.possiblyValid?.(ctx)) return { tags: [], ignored: "possibly_valid", ...base2 };
  const whole = pack?.wholeAnswer?.(ctx);
  if (whole && whole.length > 0) return { tags: whole.slice(0, MAX_TAGS), ...base2 };
  const ignored = pack?.ignore?.(ctx);
  if (ignored) return { tags: [], ignored, ...base2 };
  if (input.response.kind !== "option") {
    const near = ops.filter(
      (o) => o.op === "eq" || o.op === "sub" && looksLikeTypo(o.given, o.expected)
    ).length;
    if (near < Math.ceil(expected.length * 0.4)) {
      return { tags: [], ignored: "off_target", ...base2 };
    }
    const missing = ops.filter((o) => o.op === "del").length;
    if (expected.length >= 3 && missing * 2 >= expected.length) {
      return { tags: [], ignored: "off_target", ...base2 };
    }
    const last = ops.filter((o) => o.op !== "ins").at(-1);
    if (last?.op === "sub" && last.at === expected.length - 1 && last.given.length * 2 <= last.expected.length && last.expected.startsWith(last.given)) {
      return { tags: [], ignored: "not_an_answer", ...base2 };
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
      ...base2
    };
  }
  const fromPack = pack?.classify(ctx) ?? { tags: [], used: /* @__PURE__ */ new Set() };
  const tags = [...fromPack.tags];
  tags.push(...retagged(genericTags(ctx, fromPack.used), input));
  return { tags: dedupe(tags).slice(0, MAX_TAGS), ...base2 };
}
function genericTags(ctx, used) {
  const tags = [];
  const pending2 = ctx.ops.filter((o) => o.op !== "eq" && !used.has(o));
  const choice = ctx.input.response.kind === "option";
  if (pending2.length > 0 && ctx.input.response.kind === "tokens" && ctx.given.length === ctx.expected.length && [...ctx.given].sort().join(" ") === [...ctx.expected].sort().join(" ")) {
    return [
      {
        pattern: "word_order",
        given: ctx.given.join(" "),
        expected: ctx.expected.join(" "),
        confidence: "high"
      }
    ];
  }
  for (const o of pending2) {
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
function topicKeyOf(t) {
  if (!BY_PAIR.has(t.pattern)) return t.pattern;
  const pair = t.pair ? [...t.pair].sort().join("↔") : t.expected;
  return `${t.pattern}:${pair}`;
}
function summarizePatterns(errors) {
  const groups = /* @__PURE__ */ new Map();
  for (const c of errors) {
    if (c.ignored) continue;
    for (const t of c.tags) {
      const key = topicKeyOf(t);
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
  const base2 = participleBase(w);
  if (IRREGULAR_PARTICIPLES2[base2]) return IRREGULAR_PARTICIPLES2[base2];
  const m = /^(\p{L}{2,})(at|ut|it)o$/u.exec(base2);
  if (!m || base2.length < 5) return null;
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
  for (const base2 of [w, participleBase2(w)]) {
    if (IRREGULAR_PARTICIPLES3[base2]) return IRREGULAR_PARTICIPLES3[base2];
    if (base2.length >= 3 && base2.endsWith("é")) return `${base2.slice(0, -1)}er`;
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
var withoutAccents2 = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").normalize("NFC");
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
      if (withoutAccents2(g) === withoutAccents2(e)) {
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
var withoutAccents3 = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").normalize("NFC");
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
  const a = withoutAccents3(g);
  const b = withoutAccents3(e);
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
      if (!exact && !(fuzzy && withoutAccents3(chunk) === withoutAccents3(target))) {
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
  const a = withoutAccents3(fixed);
  const b = withoutAccents3(e);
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
      if (withoutAccents3(g) === withoutAccents3(e)) {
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
var withoutAccents4 = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").normalize("NFC");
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
  const a = withoutAccents4(g);
  const b = withoutAccents4(e);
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
      const close = fuzzy && (withoutAccents4(chunk) === withoutAccents4(target) || target.length >= 5 && looksLikeTypo(chunk, target));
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
  const dist = (x) => editDistance(withoutAccents4(x), withoutAccents4(e));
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
      if (withoutAccents4(g) === withoutAccents4(e)) {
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
  if (withoutAccents4(wrote.expr).replace(/a$/, "o") === withoutAccents4(wanted.expr).replace(/a$/, "o"))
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
    if (ff && withoutAccents4(chosen) === withoutAccents4(ff.looksLike.replace(/\(.*\)/, ""))) {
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

// shared/errorPatternsZhEs.ts
var PY = Object.fromEntries(
  `个 gè ge|本 běn|只 zhī zhǐ|杯 bēi|张 zhāng|件 jiàn|条 tiáo|位 wèi|口 kǒu|块 kuài|瓶 píng|碗 wǎn|双 shuāng|辆 liàng|家 jiā|节 jié|次 cì|份 fèn|把 bǎ|支 zhī|一 yī yí yì|二 èr|三 sān|四 sì|五 wǔ|六 liù|七 qī|八 bā|九 jiǔ|十 shí|两 liǎng|几 jǐ|这 zhè zhèi zhèr|那 nà nèi nàr|哪 nǎ něi nǎr|每 měi|是 shì|很 hěn|太 tài|非 fēi|常 cháng|真 zhēn|特 tè|别 bié|高 gāo|好 hǎo|忙 máng|累 lèi|大 dà|小 xiǎo|贵 guì|漂 piào|亮 liàng liang|冷 lěng|热 rè|饿 è|渴 kě|兴 xìng|便 pián|宜 yi|多 duō|少 shǎo shao|远 yuǎn|近 jìn|新 xīn|难 nán|的 de|得 de|地 de dì|了 le|过 guò guo|不 bù bú bu|没 méi|吗 ma|呢 ne|我 wǒ|你 nǐ|他 tā|她 tā|它 tā|您 nín|们 men|爸 bà ba|妈 mā ma|哥 gē ge|姐 jiě jie|弟 dì di|妹 mèi mei|朋 péng|友 yǒu you|老 lǎo|儿 ér er|女 nǚ|丈 zhàng|妻 qī|先 xiān|学 xué|公 gōng|国 guó|同 tóng|男 nán|奶 nǎi nai|爷 yé ye|什 shén|么 me|谁 shéi shuí|怎 zěn|为 wèi|今 jīn|明 míng|昨 zuó|天 tiān|后 hòu|前 qián|现 xiàn|在 zài|早 zǎo|上 shàng shang|午 wǔ|中 zhōng|下 xià|晚 wǎn|周 zhōu|末 mò|年 nián|去 qù|以 yǐ|刚 gāng|才 cái|星 xīng|期 qī|日 rì|点 diǎn|半 bàn|也 yě|都 dōu|还 hái|经 jīng|起 qǐ qi|就 jiù|再 zài|谢 xiè xie|客 kè|气 qì qi|见 jiàn|对 duì|关 guān|系 xì xi|安 ān|意 yì|思 sī si`.split("|").map((entry) => {
    const [han, ...forms] = entry.split(" ");
    return [han, forms];
  })
);
var isHan = (u) => u !== void 0 && HAN.test(u);
var isPinyinUnit = (u) => u !== void 0 && !isHan(u) && isPinyin(u);
var keyOf = (u) => isHan(u) ? u : toneless(u);
function isChar(u, ch) {
  if (u === void 0) return false;
  if (u === ch) return true;
  if (isHan(u)) return false;
  const k = toneless(u);
  const t = toneOf(u);
  return (PY[ch] ?? []).some((f) => toneless(f) === k && (t === 0 || toneOf(f) === t));
}
function keyIs(u, ch) {
  if (u === void 0) return false;
  if (u === ch) return true;
  if (isHan(u)) return false;
  const k = toneless(u);
  return (PY[ch] ?? []).some((f) => toneless(f) === k);
}
var anyOf = (u, chars) => [...chars].some((ch) => isChar(u, ch));
function wordAt(units, i, word, match = isChar) {
  return [...word].every((ch, k) => match(units[i + k], ch));
}
var join = (units) => {
  const us = units.filter((u) => Boolean(u));
  return us.some(isHan) ? us.join("") : us.join(" ");
};
var HAN_SPACES2 = new RegExp(`\\s*(${HAN.source})\\s*`, "gu");
var display = (s) => s.trim().replace(HAN_SPACES2, "$1").replace(/[。？！.!?]+$/u, "");
var NUMBERS = "一二三四五六七八九十两几";
var DEMONSTRATIVES = "这那哪每";
var MEASURES = "个本只杯张件条位口块瓶碗双辆家节次份把支";
var DEGREE = ["很", "太", "非常", "真", "特别"];
var ADJECTIVES = [
  "高兴",
  "漂亮",
  "便宜",
  "高",
  "好",
  "忙",
  "累",
  "大",
  "小",
  "贵",
  "冷",
  "热",
  "饿",
  "渴",
  "多",
  "少",
  "远",
  "近",
  "新",
  "难"
];
var PRONOUNS = "我你他她它您";
var KIN = "爸妈哥姐弟妹家朋老儿女丈妻先太学公国同男奶爷";
var QUESTION_WORDS = ["什么", "哪", "谁", "几", "多少", "怎么"];
var TIME_WORDS = [
  "今天",
  "明天",
  "昨天",
  "后天",
  "前天",
  "现在",
  "早上",
  "上午",
  "中午",
  "下午",
  "晚上",
  "每天",
  "周末",
  "今年",
  "明年",
  "去年",
  "以前",
  "以后",
  "刚才"
];
var ADVERBS = ["常常", "经常", "一起", "也", "都", "还", "只", "就", "再"];
var SIMILAR = [
  "在再",
  "的得",
  "的地",
  "得地",
  "做作",
  "做坐",
  "买卖",
  "那哪",
  "大太",
  "人入",
  "己已",
  "未末",
  "午牛",
  "土士",
  "天夫",
  "白百"
];
var similar = (a, b) => SIMILAR.some((p) => p === a + b || p === b + a);
var ZH_SPANISH_WORDS = /* @__PURE__ */ new Set([
  "y",
  "el",
  "él",
  "los",
  "las",
  "es",
  "soy",
  "eres",
  "son",
  "estoy",
  "con",
  "muy",
  "pero",
  "una",
  "un",
  "no",
  "del",
  "al",
  "por",
  "para",
  "hay",
  "tengo",
  "quiero",
  "hola",
  "gracias",
  "ella",
  "ellos",
  "nosotros",
  "también",
  "bien",
  "hoy",
  "libro",
  "perro",
  "gato",
  "madre",
  "padre"
]);
var ZH_EXPRESSIONS = [
  { han: "你好", pinyin: "nǐ hǎo", meaning: "hola" },
  { han: "您好", pinyin: "nín hǎo", meaning: "hola (formal)" },
  { han: "谢谢", pinyin: "xièxie", meaning: "gracias" },
  { han: "不客气", pinyin: "bú kèqi", meaning: "de nada" },
  { han: "再见", pinyin: "zàijiàn", meaning: "adiós" },
  { han: "对不起", pinyin: "duìbuqǐ", meaning: "perdón" },
  { han: "没关系", pinyin: "méi guānxi", meaning: "no pasa nada" },
  { han: "早上好", pinyin: "zǎoshang hǎo", meaning: "buenos días" },
  { han: "晚上好", pinyin: "wǎnshang hǎo", meaning: "buenas noches (al saludar)" },
  { han: "你呢", pinyin: "nǐ ne", meaning: "¿y tú?" }
];
var isMeasure = (u) => anyOf(u, MEASURES);
var isNumberOrDemonstrative = (u) => anyOf(u, NUMBERS + DEMONSTRATIVES);
var isPronoun = (u) => anyOf(u, PRONOUNS);
var isKin = (u) => anyOf(u, KIN);
var isDe = (u) => isChar(u, "的");
var pronounBefore = (units, i) => isPronoun(units[i - 1]) || isChar(units[i - 1], "们") && isPronoun(units[i - 2]);
var hasQuestionWord = (units) => units.some((_, i) => QUESTION_WORDS.some((w) => wordAt(units, i, w)));
function adjectivePhrase(units, i) {
  for (const d of DEGREE) {
    if (!wordAt(units, i, d)) continue;
    const adj2 = ADJECTIVES.find((a) => wordAt(units, i + d.length, a));
    return d.length + (adj2?.length ?? 0);
  }
  const adj = ADJECTIVES.find((a) => wordAt(units, i, a));
  return adj?.length ?? 0;
}
var toneOnly = (g, e) => g !== e && isPinyinUnit(g) && isPinyinUnit(e) && toneless(g) === toneless(e);
function harmlessTone({ g, e }) {
  const k = toneless(e);
  if (k === "yi" || k === "bu" || k === "ge") return true;
  return toneOf(e) === 0 && toneOf(g) > 0;
}
function appForgives(ctx, pairs) {
  if (ctx.input.response.kind !== "text" || pairs.length === 0) return false;
  const tokens = canonicalForm(ctx.expectedText).split(" ").map(zhUnits);
  if (tokens.flat().length !== ctx.expected.length) return false;
  const swap = new Map(pairs.map((p) => [p.at, p.g]));
  let k = 0;
  const candidate = tokens.map(
    (us) => us.map((u) => {
      const out = swap.get(k) ?? u;
      k++;
      return out;
    }).join("")
  ).join(" ");
  return verdictForText(candidate, [ctx.input.expected, ...ctx.input.accepted], true, TEXT_RULES, {
    open: ctx.input.type === "short_answer"
  }).correct;
}
function countedTones(ctx, pairs) {
  const counted = pairs.filter((p) => !harmlessTone(p));
  return appForgives(ctx, counted) ? [] : counted;
}
function toneTag(ctx, counted) {
  if (counted.length === 0) return [];
  const pinyin = ctx.given.filter(isPinyinUnit);
  const bare2 = pinyin.length >= 2 && pinyin.every((u) => toneOf(u) === 0);
  const given = bare2 ? display(ctx.givenText) : counted.map((p) => p.g).join(" ");
  const expected = bare2 ? display(ctx.expectedText) : counted.map((p) => p.e).join(" ");
  return [{ pattern: "zh.tone", given, expected, pair: [given, expected], confidence: "high" }];
}
function timeAt(units, i) {
  const word = TIME_WORDS.find((w) => wordAt(units, i, w, keyIs));
  if (word) return word.length;
  if (wordAt(units, i, "星期", keyIs) && anyOf(units[i + 2], "一二三四五六天日")) return 3;
  if (keyIs(units[i], "周") && anyOf(units[i + 1], "一二三四五六日")) return 2;
  let n = 0;
  while (anyOf(units[i + n], NUMBERS)) n++;
  if (n > 0 && keyIs(units[i + n], "点")) return n + 1 + (keyIs(units[i + n + 1], "半") ? 1 : 0);
  return 0;
}
function blocksOf(units) {
  const out = [];
  const inTime = /* @__PURE__ */ new Set();
  for (let i = 0; i < units.length; ) {
    let len = 0;
    for (let step = timeAt(units, i); step > 0; step = timeAt(units, i + len)) len += step;
    if (len > 0) {
      out.push({ kind: "time", start: i, len });
      for (let k = i; k < i + len; k++) inTime.add(k);
      i += len;
    } else i++;
  }
  units.forEach((u, i) => {
    if (inTime.has(i) || !keyIs(u, "在")) return;
    for (let len = Math.min(6, units.length - i); len >= 2; len--) {
      out.push({ kind: "place", start: i, len });
    }
  });
  units.forEach((_, i) => {
    const adv = ADVERBS.find((a) => wordAt(units, i, a) && (a !== "再" || isHan(units[i])));
    if (adv) out.push({ kind: "adverb", start: i, len: adv.length });
  });
  return out;
}
var subjectOnly = (units) => units.length > 0 && units.length <= 3 && units.every((u, i) => isPronoun(u) || i > 0 && isChar(u, "们"));
function orderMove(ctx) {
  const g = ctx.given;
  const e = ctx.expected;
  if (g.length !== e.length || g.length < 2) return null;
  const gk = g.map(keyOf);
  const ek = e.map(keyOf);
  if (gk.join("|") === ek.join("|")) return null;
  for (const b of blocksOf(e)) {
    const bk = ek.slice(b.start, b.start + b.len);
    for (let q10 = 0; q10 + b.len <= g.length; q10++) {
      if (q10 === b.start || !bk.every((k, i) => gk[q10 + i] === k)) continue;
      const gRest = g.map((_, i) => i).filter((i) => i < q10 || i >= q10 + b.len);
      const eRest = e.map((_, i) => i).filter((i) => i < b.start || i >= b.start + b.len);
      if (!gRest.every((gi, n) => gk[gi] === ek[eRest[n]])) continue;
      const pairs = [
        ...bk.map((_, i) => ({ g: g[q10 + i], e: e[b.start + i], at: b.start + i })),
        ...gRest.map((gi, n) => ({ g: g[gi], e: e[eRest[n]], at: eRest[n] }))
      ].filter((p) => toneOnly(p.g, p.e));
      const later = q10 > b.start;
      let error;
      if (b.kind === "time") {
        error = later && q10 > 0 && !subjectOnly(g.slice(0, q10)) && !(b.start === 0 && q10 <= 3);
      } else if (b.kind === "place") {
        error = later;
      } else {
        error = true;
      }
      return { kind: b.kind, error, tones: pairs };
    }
  }
  return null;
}
function genderSignal(input) {
  const s = (input.stimulus ?? "").toLowerCase();
  const f = /(?<!\p{L})ellas?(?!\p{L})/u.test(s);
  const m = /(?<!\p{L})(él|ellos)(?!\p{L})/u.test(s);
  if (f && !m) return "她";
  if (m && !f) return "他";
  return null;
}
var heShe = (g, e) => g === "他" && e === "她" || g === "她" && e === "他";
function givenIndex(ops) {
  const out = /* @__PURE__ */ new Map();
  let gi = 0;
  for (const o of ops) {
    if (o.op === "del") continue;
    out.set(o, gi++);
  }
  return out;
}
var optionalDe = (units, i) => pronounBefore(units, i) && isKin(units[i + 1]);
function classify6(ctx) {
  const tags = [];
  const used = /* @__PURE__ */ new Set();
  const tag = (o, t) => {
    if (t) tags.push(t);
    used.add(o);
  };
  const { given, expected, ops } = ctx;
  const gi = givenIndex(ops);
  const tones = [];
  const signal = genderSignal(ctx.input);
  for (const o of ops) {
    if (o.op === "eq") continue;
    const j = o.at;
    const prev = expected[j - 1];
    if (o.op === "sub") {
      const { given: g, expected: e } = o;
      const next = expected[j + 1];
      if (toneOnly(g, e)) {
        tones.push({ g, e, at: j });
        used.add(o);
        continue;
      }
      if (ZH_SPANISH_WORDS.has(g)) {
        tag(o, {
          pattern: "zh.spanish_leak",
          given: g,
          expected: e,
          pair: [g, e],
          confidence: "high"
        });
        continue;
      }
      if (isChar(g, "二") && isChar(e, "两") || isChar(g, "两") && isChar(e, "二")) {
        const pair = [join([g, next]), join([e, next])];
        tag(o, {
          pattern: "zh.er_liang",
          given: pair[0],
          expected: pair[1],
          pair,
          confidence: "high"
        });
        continue;
      }
      if (isChar(g, "不") && isChar(e, "没") || isChar(g, "没") && isChar(e, "不")) {
        const pair = [join([g, next]), join([e, next])];
        tag(o, {
          pattern: "zh.bu_mei",
          given: pair[0],
          expected: pair[1],
          pair,
          confidence: "high"
        });
        continue;
      }
      if (isChar(g, "了") && isChar(e, "过") || isChar(g, "过") && isChar(e, "了")) {
        const pair = [join([prev, g]), join([prev, e])];
        tag(o, {
          pattern: "zh.le_guo",
          given: pair[0],
          expected: pair[1],
          pair,
          confidence: "high"
        });
        continue;
      }
      if (isMeasure(e) && isNumberOrDemonstrative(prev) && isMeasure(g)) {
        tag(o, {
          pattern: "zh.measure_word",
          given: g,
          expected: e,
          pair: [g, e],
          confidence: "high"
        });
        continue;
      }
      if (isChar(g, "是") && adjectivePhrase(expected, j) > 0) {
        const adj = expected.slice(j + 1, j + adjectivePhrase(expected, j));
        const pair = [join([g, ...adj]), join([e, ...adj])];
        tag(o, {
          pattern: "zh.shi_adjective",
          given: pair[0],
          expected: pair[1],
          pair,
          confidence: "high"
        });
        continue;
      }
      if (heShe(g, e)) {
        tag(
          o,
          signal === e ? {
            pattern: "zh.similar_char",
            given: g,
            expected: e,
            pair: [g, e],
            confidence: "high"
          } : null
        );
        continue;
      }
      if (isHan(g) && isHan(e) && similar(g, e)) {
        const confidence = ctx.input.response.kind === "option" ? "high" : "medium";
        tag(o, { pattern: "zh.similar_char", given: g, expected: e, pair: [g, e], confidence });
        continue;
      }
    } else if (o.op === "del") {
      const e = o.expected;
      const next = expected[j + 1];
      if (isMeasure(e) && isNumberOrDemonstrative(prev)) {
        tag(o, {
          pattern: "zh.measure_word",
          given: "",
          expected: join([prev, e]),
          pair: [join([prev, next]), join([prev, e, next])],
          confidence: "high"
        });
        continue;
      }
      if (isDe(e)) {
        if (optionalDe(expected, j)) {
          tag(o, null);
          continue;
        }
        if (isHan(e) ? e === "的" : pronounBefore(expected, j)) {
          const pair = [join([prev, next]), join([prev, e, next])];
          tag(o, { pattern: "zh.de", given: pair[0], expected: pair[1], pair, confidence: "high" });
          continue;
        }
      }
      if (isChar(e, "了")) {
        const pair = [join([prev]), join([prev, e])];
        tag(o, {
          pattern: "zh.le_guo",
          given: pair[0],
          expected: pair[1],
          pair,
          confidence: "high"
        });
        continue;
      }
      if (isChar(e, "吗") && j === expected.length - 1 && !hasQuestionWord(expected)) {
        const pair = [display(ctx.givenText), display(ctx.expectedText)];
        tag(o, {
          pattern: "zh.ma_question",
          given: pair[0],
          expected: pair[1],
          pair,
          confidence: "high"
        });
        continue;
      }
    } else {
      const u = o.given;
      const k = gi.get(o);
      const gPrev = given[k - 1];
      const gNext = given[k + 1];
      if (ZH_SPANISH_WORDS.has(u)) {
        tag(o, { pattern: "zh.spanish_leak", given: u, expected: "", confidence: "high" });
        continue;
      }
      if (isChar(u, "是") && adjectivePhrase(expected, j) > 0) {
        const adj = expected.slice(j, j + adjectivePhrase(expected, j));
        const pair = [join([u, ...adj]), join(adj)];
        tag(o, {
          pattern: "zh.shi_adjective",
          given: pair[0],
          expected: pair[1],
          pair,
          confidence: "high"
        });
        continue;
      }
      if (isDe(u) && (isHan(u) ? u === "的" : pronounBefore(given, k))) {
        if (optionalDe(given, k)) {
          tag(o, null);
          continue;
        }
        const pair = [join([gPrev, u, gNext]), join([gPrev, gNext])];
        tag(o, { pattern: "zh.de", given: pair[0], expected: pair[1], pair, confidence: "medium" });
        continue;
      }
      if (isChar(u, "了")) {
        const pair = [join([gPrev, u]), join([gPrev])];
        tag(o, {
          pattern: "zh.le_guo",
          given: pair[0],
          expected: pair[1],
          pair,
          confidence: "medium"
        });
        continue;
      }
      if (isChar(u, "吗") && hasQuestionWord(expected)) {
        const pair = [display(ctx.givenText), display(ctx.expectedText)];
        tag(o, {
          pattern: "zh.ma_question",
          given: pair[0],
          expected: pair[1],
          pair,
          confidence: "high"
        });
        continue;
      }
    }
  }
  tags.push(...toneTag(ctx, countedTones(ctx, tones)));
  return { tags, used };
}
function findExpression4(units) {
  let best = null;
  for (const x of ZH_EXPRESSIONS) {
    const len = [...x.han].length;
    if (best && len <= [...best.han].length) continue;
    if (units.some((_, i) => wordAt(units, i, x.han, keyIs))) best = x;
  }
  return best;
}
var sameGreeting = (a, b) => [a, b].every((x) => x === "你好" || x === "您好");
function wholeAnswer5(ctx) {
  const { given: g, expected: e } = ctx;
  if (ctx.input.type === "listen_choice" && g.length === e.length && g.some((u, i) => toneOnly(u, e[i])) && g.every((u, i) => u === e[i] || toneOnly(u, e[i]))) {
    const pair = [display(ctx.givenText), display(ctx.expectedText)];
    return [{ pattern: "zh.tone", given: pair[0], expected: pair[1], pair, confidence: "high" }];
  }
  if (ctx.input.response.kind === "text") {
    const wanted = findExpression4(ctx.expected);
    const wrote = findExpression4(ctx.given);
    if (wanted && wrote && wanted.han !== wrote.han && !sameGreeting(wanted.han, wrote.han) && !ctx.expected.some((_, i) => wordAt(ctx.expected, i, wrote.han, keyIs))) {
      return [
        {
          pattern: "confusion",
          given: wrote.han,
          expected: wanted.han,
          pair: [wrote.han, wanted.han],
          confidence: "high"
        }
      ];
    }
  }
  const move = orderMove(ctx);
  if (!move) {
    const sorted = (us) => [...us].sort().join("|");
    if (ctx.input.response.kind === "tokens" && sorted(g) === sorted(e) && g.join() !== e.join()) {
      const pair = [display(ctx.givenText), display(ctx.expectedText)];
      return [{ pattern: "word_order", given: pair[0], expected: pair[1], confidence: "high" }];
    }
    return null;
  }
  if (!move.error) {
    const tones = toneTag(ctx, countedTones(ctx, move.tones));
    return tones.length > 0 ? tones : null;
  }
  const given = display(ctx.givenText);
  const expected = display(ctx.expectedText);
  return [
    {
      pattern: move.kind === "adverb" ? "zh.adverb_order" : "zh.time_place",
      given,
      expected,
      pair: [given, expected],
      confidence: "high"
    },
    ...toneTag(ctx, countedTones(ctx, move.tones))
  ];
}
function ignore4(ctx) {
  if (ctx.input.response.kind !== "text") return null;
  const tokens = canonicalForm(ctx.givenText).split(" ").filter(Boolean);
  const spanish = tokens.filter(
    (t) => !HAN.test(t) && /^\p{L}+$/u.test(t) && (ZH_SPANISH_WORDS.has(t) || !isPinyin(t))
  ).length;
  if (tokens.length >= 2 && spanish * 2 > tokens.length) return "off_target";
  const wanted = findExpression4(ctx.expected);
  if (!wanted || [...wanted.han].length !== ctx.expected.length) return null;
  return findExpression4(ctx.given) ? null : "off_target";
}
function possiblyValid4(ctx) {
  const move = orderMove(ctx);
  if (move) return !move.error && countedTones(ctx, move.tones).length === 0;
  if (ctx.input.response.kind === "text") {
    const wanted = findExpression4(ctx.expected);
    const wrote = findExpression4(ctx.given);
    if (wanted && wrote && sameGreeting(wanted.han, wrote.han) && wanted.han !== wrote.han) {
      return ctx.expected.length === [...wanted.han].length;
    }
  }
  const nonEq = ctx.ops.filter((o) => o.op !== "eq");
  if (nonEq.length === 0) return false;
  const gi = givenIndex(ctx.ops);
  const signal = genderSignal(ctx.input);
  const tones = [];
  const harmless = nonEq.every((o) => {
    if (o.op === "sub") {
      if (toneOnly(o.given, o.expected)) {
        tones.push({ g: o.given, e: o.expected, at: o.at });
        return true;
      }
      return heShe(o.given, o.expected) && signal !== o.expected;
    }
    if (o.op === "del") return isDe(o.expected) && optionalDe(ctx.expected, o.at);
    return isDe(o.given) && optionalDe(ctx.given, gi.get(o));
  });
  return harmless && countedTones(ctx, tones).length === 0;
}
function retag5(t) {
  if ((t.pattern === "sound_alike" || t.pattern === "confusion") && t.pair) {
    const [a, b] = t.pair.map((x) => words(x, "zh"));
    if (a && b && a.length === b.length && a.some((u, i) => toneOnly(u, b[i]))) {
      if (a.every((u, i) => u === b[i] || toneOnly(u, b[i]))) return { ...t, pattern: "zh.tone" };
    }
    if (t.pattern === "confusion" && isHan(t.pair[0]) && similar(t.pair[0], t.pair[1])) {
      return { ...t, pattern: "zh.similar_char" };
    }
  }
  return t;
}
registerRulePack("zh", "es", { classify: classify6, wholeAnswer: wholeAnswer5, ignore: ignore4, retag: retag5, possiblyValid: possiblyValid4 });

// shared/errorPatternsEnIt.ts
var FALSE_FRIENDS2 = {
  actually: { right: ["currently", "now", "nowadays"], word: "attualmente" },
  library: { right: ["bookstore", "bookshop"], word: "libreria" },
  camera: { right: ["room", "bedroom"], word: "camera" },
  argument: { right: ["topic", "subject"], word: "argomento" },
  eventually: { right: ["possibly", "maybe"], word: "eventualmente" },
  sensible: { right: ["sensitive"], word: "sensibile" },
  parents: { right: ["relatives"], word: "parenti" },
  morbid: { right: ["soft"], word: "morbido" },
  factory: { right: ["farm"], word: "fattoria" },
  fabric: { right: ["factory"], word: "fabbrica" },
  educated: { right: ["polite"], word: "educato" },
  annoyed: { right: ["bored"], word: "annoiato" },
  lecture: { right: ["reading"], word: "lettura" },
  magazine: { right: ["warehouse", "storeroom"], word: "magazzino" },
  romance: { right: ["novel"], word: "romanzo" },
  sympathetic: { right: ["friendly", "nice"], word: "simpatico" },
  notice: { right: ["news"], word: "notizia" },
  convenient: { right: ["cheap"], word: "conveniente" },
  delusion: { right: ["disappointment"], word: "delusione" },
  crude: { right: ["raw"], word: "crudo" },
  rumor: { right: ["noise"], word: "rumore" },
  rumour: { right: ["noise"], word: "rumore" },
  pretend: { right: ["expect"], word: "pretendere" },
  assist: { right: ["attend", "watch"], word: "assistere" }
};
var ITALIAN_ONLY = /* @__PURE__ */ new Set([
  "il",
  "gli",
  "della",
  "dello",
  "delle",
  "nel",
  "nella",
  "alla",
  "sono",
  "è",
  "con",
  "molto",
  "di",
  "che",
  "non",
  "mio",
  "miei",
  "mie",
  "tuo",
  "tua",
  "suo",
  "sua",
  "nostro",
  "nostra",
  "io",
  "lui",
  "lei",
  "noi",
  "voi",
  "loro",
  "ho",
  "hai",
  "abbiamo",
  "hanno",
  "sei",
  "siamo",
  "sta",
  "sto",
  "ciao",
  "grazie",
  "anche",
  "perché",
  "perche",
  "quando",
  "dove",
  "questo",
  "questa",
  "quello",
  "quella",
  "bene",
  "buongiorno",
  "sì",
  "più",
  "oggi",
  "ieri",
  "domani",
  "sempre",
  "mai",
  "ancora",
  "tutto",
  "cosa",
  "una",
  "uno"
]);
registerRulePack("en", "it", englishRulePack({ falseFriends: FALSE_FRIENDS2, leak: ITALIAN_ONLY }));
var falseFriendSourceIt = (word) => FALSE_FRIENDS2[word]?.word ?? null;

// shared/errorPatternsEnFr.ts
var FALSE_FRIENDS3 = {
  actually: { right: ["currently", "now", "nowadays"], word: "actuellement" },
  library: { right: ["bookstore", "bookshop"], word: "librairie" },
  sensible: { right: ["sensitive"], word: "sensible" },
  assist: { right: ["attend"], word: "assister" },
  eventually: { right: ["possibly", "maybe"], word: "éventuellement" },
  deception: { right: ["disappointment"], word: "déception" },
  injury: { right: ["insult"], word: "injure" },
  lecture: { right: ["reading"], word: "lecture" },
  coin: { right: ["corner"], word: "coin" },
  journey: { right: ["day"], word: "journée" },
  location: { right: ["rental"], word: "location" },
  sympathetic: { right: ["friendly", "nice"], word: "sympathique" },
  chance: { right: ["luck"], word: "chance" },
  rest: { right: ["stay"], word: "rester" },
  prevent: { right: ["warn", "tell"], word: "prévenir" },
  demand: { right: ["ask"], word: "demander" },
  attend: { right: ["wait"], word: "attendre" },
  resume: { right: ["summary"], word: "résumé" },
  formation: { right: ["training"], word: "formation" },
  grand: { right: ["big", "tall"], word: "grand" },
  large: { right: ["wide"], word: "large" },
  crayon: { right: ["pencil"], word: "crayon" },
  cave: { right: ["cellar"], word: "cave" },
  reunion: { right: ["meeting"], word: "réunion" },
  costume: { right: ["suit"], word: "costume" }
};
var FRENCH_ONLY = /* @__PURE__ */ new Set([
  "je",
  "j'ai",
  "j'aime",
  "suis",
  "est",
  "c'est",
  "et",
  "avec",
  "très",
  "mon",
  "mes",
  "ton",
  "tes",
  "sa",
  "ses",
  "notre",
  "votre",
  "le",
  "les",
  "du",
  "des",
  "une",
  "un",
  "que",
  "qui",
  "dans",
  "nous",
  "vous",
  "ils",
  "elle",
  "elles",
  "oui",
  "merci",
  "bonjour",
  "salut",
  "aussi",
  "mais",
  "parce",
  "quand",
  "où",
  "ou",
  "ai",
  "avons",
  "sont",
  "bien",
  "beaucoup",
  "aujourd'hui",
  "hier",
  "demain",
  "toujours",
  "jamais",
  "être",
  "avoir",
  "ne",
  "au",
  "aux",
  "ce",
  "cette"
]);
registerRulePack("en", "fr", englishRulePack({ falseFriends: FALSE_FRIENDS3, leak: FRENCH_ONLY }));
var falseFriendSourceFr = (word) => FALSE_FRIENDS3[word]?.word ?? null;

// shared/errorPatternsEnPt.ts
var FALSE_FRIENDS4 = {
  pretend: { right: ["intend", "plan"], word: "pretender" },
  push: { right: ["pull"], word: "puxar" },
  parents: { right: ["relatives"], word: "parentes" },
  exquisite: { right: ["strange", "weird"], word: "esquisito" },
  actually: { right: ["currently", "now", "nowadays"], word: "atualmente" },
  library: { right: ["bookstore", "bookshop"], word: "livraria" },
  eventually: { right: ["possibly", "maybe", "occasionally"], word: "eventualmente" },
  lunch: { right: ["snack"], word: "lanche" },
  college: { right: ["school"], word: "colégio" },
  intend: { right: ["understand"], word: "entender" },
  costume: { right: ["custom", "habit"], word: "costume" },
  prejudice: { right: ["damage", "loss"], word: "prejuízo" },
  legends: { right: ["subtitles"], word: "legendas" },
  data: { right: ["date"], word: "data" },
  notice: { right: ["news"], word: "notícia" },
  realize: { right: ["carry", "do", "make"], word: "realizar" },
  injury: { right: ["insult"], word: "injúria" },
  fabric: { right: ["factory"], word: "fábrica" },
  sensible: { right: ["sensitive"], word: "sensível" },
  attend: { right: ["answer"], word: "atender" },
  assist: { right: ["watch"], word: "assistir" },
  resume: { right: ["summary"], word: "resumo" },
  cigar: { right: ["cigarette"], word: "cigarro" },
  comprehensive: { right: ["understanding"], word: "compreensivo" },
  policy: { right: ["police"], word: "polícia" },
  exit: { right: ["success"], word: "êxito" }
};
var PORTUGUESE_ONLY = /* @__PURE__ */ new Set([
  "eu",
  "sou",
  "é",
  "com",
  "muito",
  "muita",
  "meu",
  "minha",
  "meus",
  "minhas",
  "seu",
  "sua",
  "nosso",
  "nossa",
  "os",
  "um",
  "uma",
  "de",
  "da",
  "dos",
  "das",
  "que",
  "para",
  "por",
  "não",
  "nao",
  "sim",
  "obrigado",
  "obrigada",
  "olá",
  "tchau",
  "também",
  "tambem",
  "mas",
  "porque",
  "quando",
  "onde",
  "isso",
  "isto",
  "este",
  "esta",
  "ele",
  "ela",
  "eles",
  "elas",
  "nós",
  "você",
  "voce",
  "vocês",
  "tenho",
  "estou",
  "está",
  "são",
  "bem",
  "hoje",
  "ontem",
  "amanhã",
  "sempre",
  "nunca",
  "em",
  "na",
  "nas",
  "num",
  "numa",
  "mais"
]);
registerRulePack(
  "en",
  "pt",
  englishRulePack({ falseFriends: FALSE_FRIENDS4, leak: PORTUGUESE_ONLY })
);
var falseFriendSourcePt = (word) => FALSE_FRIENDS4[word]?.word ?? null;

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
function genericCopies(q10, t) {
  return {
    confusion: (s) => {
      const [a, b] = s.pair ?? pairOf(s);
      return { title: t.confusion(q10(a), q10(b)), explain: t.confusionExplain };
    },
    sound_alike: (s) => {
      const [g, e] = pairOf(s);
      const phrase = g.includes(" ") || e.includes(" ");
      return {
        title: t.soundAlike(q10(e), q10(g)),
        explain: phrase ? t.soundAlikePhraseExplain : t.soundAlikeExplain
      };
    },
    vocab_meaning: (s) => {
      const [word, chosen] = s.pair ?? ["", ""];
      const right = s.examples[0]?.expected ?? "";
      return {
        title: t.meaningTitle(q10(word), q10(chosen)),
        explain: t.meaningExplain(q10(word), q10(right))
      };
    },
    spelling: (s) => {
      const [g, e] = pairOf(s);
      return { title: t.spelling(q10(g), q10(e)), explain: t.spellingExplain };
    },
    missing_word: (s) => {
      const [, e] = pairOf(s);
      return { title: t.missing(q10(e)), explain: t.missingExplain };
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
  zh: "chino",
  de: "alemán",
  ja: "japonés"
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
  badgeRanked: (o) => o ? `⚔️ Fallada en Ranked vs. ${o}` : "⚔️ Fallada en Ranked",
  hear: "¿Qué escuchaste?",
  sayIt: "¿Cómo se dice?",
  rankedTitle: "Tus errores de Ranked",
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
  zh: "Chinese",
  de: "German",
  ja: "Japanese"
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
  badgeRanked: (o) => o ? `⚔️ Missed in Ranked vs. ${o}` : "⚔️ Missed in Ranked",
  hear: "What did you hear?",
  sayIt: "How do you say it?",
  rankedTitle: "Your Ranked mistakes",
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
  zh: "cinese",
  de: "tedesco",
  ja: "giapponese"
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
  badgeRanked: (o) => o ? `⚔️ Sbagliata in Ranked vs. ${o}` : "⚔️ Sbagliata in Ranked",
  hear: "Che cosa hai sentito?",
  sayIt: "Come si dice?",
  rankedTitle: "I tuoi errori in Ranked",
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
  zh: "chinois",
  de: "allemand",
  ja: "japonais"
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
  badgeRanked: (o) => o ? `⚔️ Ratée en Ranked contre ${o}` : "⚔️ Ratée en Ranked",
  hear: "Qu’as-tu entendu ?",
  sayIt: "Comment dit-on ?",
  rankedTitle: "Tes erreurs en Ranked",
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
  zh: "chinês",
  de: "alemão",
  ja: "japonês"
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
  badgeRanked: (o) => o ? `⚔️ Errou no Ranked vs. ${o}` : "⚔️ Errou no Ranked",
  hear: "O que você ouviu?",
  sayIt: "Como se diz?",
  rankedTitle: "Seus erros no Ranked",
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
    const varied4 = new Set(s.examples.map((x) => x.expected)).size > 1;
    return {
      title: varied4 ? "Con have/has no usas el participio" : g ? `Con have/has usas ${q(g)} en lugar de ${q(e)}` : "Te falta el have/has del present perfect",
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
    const varied4 = new Set(s.examples.map((x) => x.expected)).size > 1;
    return {
      title: varied4 ? "Con ho/ha no usas el participio" : `Con ho/ha usas ${q2(g)} en lugar de ${q2(e)}`,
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
    const varied4 = new Set(s.examples.map((x) => x.expected)).size > 1;
    return {
      title: varied4 ? "Con avoir no usas el participio" : `Con avoir usas ${q3(g)} en lugar de ${q3(e)}`,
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

// shared/coachKitZhEs.ts
var { q: q6 } = coachText("es");
var expression = (han) => ZH_EXPRESSIONS.find((x) => x.han === han);
var fullExpected = (s, fallback) => {
  const t = (s.examples[0]?.expectedText ?? "").trim().replace(/s*([㐀-鿿])s*/gu, "$1").replace(/[。？！.!?]+$/u, "");
  return t || fallback;
};
var varied3 = (s) => new Set(s.examples.map((x) => x.expected)).size > 1;
var SIMILAR_INFO = {
  在: "在 (zài) es «estar en»",
  再: "再 (zài) es «otra vez»",
  的: "的 (de) une al dueño con lo que tiene",
  得: "得 (de) va después de un verbo, antes de cómo se hace",
  买: "买 (mǎi) es «comprar»",
  卖: "卖 (mài) es «vender»",
  那: "那 (nà) es «ese, eso»",
  哪: "哪 (nǎ) es «¿cuál?»",
  大: "大 (dà) es «grande»",
  太: "太 (tài) es «demasiado»",
  他: "他 (tā) es «él»",
  她: "她 (tā) es «ella»"
};
var CATALOG6 = {
  // Dos expresiones del curso: qué significa cada una (si no, el texto genérico).
  confusion: (s, target) => {
    const [a, b] = s.pair ?? pairOf(s);
    const xa = expression(a);
    const xb = expression(b);
    if (xa && xb) {
      return {
        title: `Confundes ${q6(`${xa.han} (${xa.pinyin})`)} con ${q6(`${xb.han} (${xb.pinyin})`)}`,
        explain: `${q6(xa.han)} es ${q6(xa.meaning)}; ${q6(xb.han)} es ${q6(xb.meaning)}.`
      };
    }
    return coachText("es").generic.confusion(s, target);
  },
  "zh.measure_word": (s) => {
    const [g, e] = pairOf(s);
    const explain = "Entre un número (o 这, 那) y el sustantivo va un clasificador: 两本书 (liǎng běn shū), 一杯茶 (yì bēi chá), 一件衣服 (yí jiàn yīfu). 个 (gè) es el más general, pero los libros van con 本 (běn), las bebidas con 杯 (bēi) y la ropa con 件 (jiàn).";
    if (varied3(s)) return { title: "Te equivocas de clasificador", explain };
    if (!g) return { title: `Te falta el clasificador: ${q6(e)}`, explain };
    return { title: `Clasificador: ${q6(g)} en lugar de ${q6(e)}`, explain };
  },
  "zh.shi_adjective": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Con un adjetivo no va 是: ${q6(e)}, no ${q6(g)}`,
      explain: "En chino el adjetivo funciona como un verbo: «soy alto» es 我很高 (wǒ hěn gāo), sin 是 (shì). En lugar de 是 se pone 很 (hěn), que aquí casi no significa «muy». 是 va con sustantivos: 我是学生 (wǒ shì xuésheng)."
    };
  },
  "zh.de": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e.length > g.length ? `Te falta 的: ${q6(e)}, no ${q6(g)}` : `Sobra 的: ${q6(e)}, no ${q6(g)}`,
      explain: "的 (de) une al dueño con lo que tiene: 我的书 (wǒ de shū), 老师的手机 (lǎoshī de shǒujī). Con la familia y lo cercano se suele quitar: 我妈妈 (wǒ māma), 我家 (wǒ jiā), 我朋友 (wǒ péngyou)."
    };
  },
  "zh.le_guo": (s) => {
    const [g, e] = pairOf(s);
    const le = (x) => /了|(^|\s)le(\s|$)/.test(x);
    const guo = (x) => /过|(^|\s)gu[oò](\s|$)/.test(x);
    const title = le(g) && guo(e) || guo(g) && le(e) ? `${q6(g)} en lugar de ${q6(e)}` : le(e) && !le(g) ? `Te falta 了: ${q6(e)}` : `Sobra 了: ${q6(g)}`;
    return {
      title,
      explain: "了 (le) después del verbo dice que la acción ya pasó: 我买了一本书 (wǒ mǎi le yì běn shū). 过 (guo) cuenta una experiencia, algo que hiciste alguna vez: 我去过中国 (wǒ qù guo Zhōngguó). Con 没 (méi) no va 了: 我没去 (wǒ méi qù), 我没去过 (wǒ méi qù guo)."
    };
  },
  "zh.bu_mei": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `不 y 没: ${q6(e)}, no ${q6(g)}`,
      explain: "不 (bù) niega el presente, el futuro y los gustos: 我不喝咖啡 (wǒ bù hē kāfēi). 没 (méi) niega lo que pasó, y 有 (yǒu) se niega siempre con 没: 我没去 (wǒ méi qù), 我没有钱 (wǒ méiyǒu qián). Nunca «不有»."
    };
  },
  "zh.ma_question": (s) => {
    const [g, e] = pairOf(s);
    const extra = /吗|(^|\s)ma(\s|$)/.test(g) && !/吗|(^|\s)ma(\s|$)/.test(e);
    return {
      title: extra ? `Sobra 吗: ${q6(fullExpected(s, e))}` : `Te falta 吗: ${q6(fullExpected(s, e))}`,
      explain: "吗 (ma) al final convierte una afirmación en una pregunta de sí o no: 你是学生吗？ (nǐ shì xuésheng ma?). Si la pregunta ya tiene 什么 (shénme), 哪儿 (nǎr), 谁 (shéi), 几 (jǐ) o 多少 (duōshao), no lleva 吗."
    };
  },
  "zh.er_liang": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `二 y 两: ${q6(e)}, no ${q6(g)}`,
      explain: "二 (èr) es el 2 al contar y dentro de los números: 十二 (shí'èr), 二十 (èrshí). Delante de un clasificador va 两 (liǎng): 两个 (liǎng ge), 两本书 (liǎng běn shū), 两点 (liǎng diǎn)."
    };
  },
  "zh.similar_char": (s) => {
    const [g, e] = pairOf(s);
    const info = [SIMILAR_INFO[e], SIMILAR_INFO[g]].filter(Boolean);
    if (varied3(s)) {
      return {
        title: "Confundes caracteres parecidos",
        explain: "Se parecen o suenan igual, pero son caracteres distintos: mira bien cuál eliges."
      };
    }
    return {
      title: `${q6(g)} en lugar de ${q6(e)}`,
      explain: info.length === 2 ? `${info[0]}; ${info[1]}. Se parecen, pero no significan lo mismo.` : "Se parecen o suenan igual, pero son caracteres distintos: mira bien cuál eliges."
    };
  },
  "zh.time_place": (s) => {
    const [, e] = pairOf(s);
    return {
      title: `El cuándo y el dónde van antes del verbo: ${q6(fullExpected(s, e))}`,
      explain: "En chino el cuándo y el dónde van antes del verbo, nunca al final: 我明天去北京 (wǒ míngtiān qù Běijīng), 我在家吃饭 (wǒ zài jiā chīfàn). El cuándo también puede ir al principio: 明天我去北京."
    };
  },
  "zh.adverb_order": (s) => {
    const [, e] = pairOf(s);
    return {
      title: `也, 都 y 一起 van antes del verbo: ${q6(fullExpected(s, e))}`,
      explain: "也 (yě), 都 (dōu), 还 (hái), 常常 (chángcháng) y 一起 (yìqǐ) van después del sujeto y antes del verbo: 我也是学生 (wǒ yě shì xuésheng), 我们一起去 (wǒmen yìqǐ qù). Nunca al principio ni al final."
    };
  },
  "zh.tone": (s) => {
    const [g, e] = pairOf(s);
    const explain = "En chino el tono cambia la palabra: mā (妈, mamá), mǎ (马, caballo), mà (骂, regañar). Escribe la marca (ā á ǎ à) o el número después de la sílaba: ma3.";
    if (g.includes(" ") && !hasToneMark(g) && hasToneMark(e)) {
      return { title: "Escribes el pinyin sin tonos", explain };
    }
    if (varied3(s)) return { title: "Te equivocas de tono", explain };
    return { title: `El tono: ${q6(g)} en lugar de ${q6(e)}`, explain };
  },
  "zh.spanish_leak": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e ? `Se te cuela el español: ${q6(g)} en lugar de ${q6(e)}` : `Se te cuela el español: ${q6(g)}`,
      explain: "Pasa cuando escribes rápido pensando en español: «y» es 和 (hé), «muy» es 很 (hěn), «pero» es 但是 (dànshì), «con» es 跟 (gēn) y «es» es 是 (shì)."
    };
  }
};
var SHORT6 = {
  "zh.measure_word": "Clasificadores",
  "zh.shi_adjective": "是 con adjetivos",
  "zh.de": "的",
  "zh.le_guo": "了 y 过",
  "zh.bu_mei": "不 o 没",
  "zh.ma_question": "Preguntas con 吗",
  "zh.er_liang": "二 o 两",
  "zh.similar_char": "Caracteres parecidos",
  "zh.time_place": "Cuándo y dónde",
  "zh.adverb_order": "也, 都, 一起",
  "zh.tone": "Tonos",
  "zh.spanish_leak": "Sin español"
};
var DRILLS6 = {
  "zh.measure_word": {
    duels: [
      duel("我有两___书。", "本", ["个"], "Tengo dos libros."),
      duel("我想喝一___茶。", "杯", ["个"], "Quiero tomar una taza de té."),
      duel("那___衣服很贵。", "件", ["本"], "Esa ropa es cara."),
      duel("我要一___咖啡。", "杯", ["本"], "Quiero un café."),
      duel("他买了三___书。", "本", ["件"], "Él compró tres libros."),
      duel("妈妈吃了一___米饭。", "碗", ["本"], "Mamá comió un plato de arroz.")
    ],
    builds: [
      { sentence: "我 有 两 本 书。", help: "Tengo dos libros." },
      { sentence: "我 想 喝 一 杯 茶。", help: "Quiero tomar una taza de té." }
    ]
  },
  "zh.shi_adjective": {
    duels: [
      duel("我___高。", "很", ["是"], "Soy alto."),
      duel("今天___冷。", "很", ["是"], "Hoy hace frío."),
      duel("这本书___贵。", "很", ["是很"], "Este libro es caro."),
      duel("她___漂亮。", "很", ["是"], "Ella es bonita."),
      duel("我们___累。", "很", ["是"], "Estamos cansados."),
      duel("爸爸___忙。", "很", ["是"], "Papá está ocupado.")
    ],
    builds: [
      { sentence: "今天 很 热。", help: "Hoy hace calor." },
      { sentence: "我 妈妈 很 忙。", help: "Mi mamá está ocupada." }
    ]
  },
  "zh.de": {
    duels: [
      duel("这是___书。", "我的", ["我"], "Este es mi libro."),
      duel("那是___手机。", "他的", ["他"], "Ese es su celular."),
      duel("这是老师___书。", "的", ["是"], "Este es el libro del maestro."),
      duel("我___猫很小。", "的", ["是"], "Mi gato es pequeño."),
      duel("这是谁___咖啡？", "的", ["是"], "¿De quién es este café?")
    ],
    builds: [
      { sentence: "这 是 我 的 书。", help: "Este es mi libro." },
      { sentence: "他 的 手机 很 贵。", help: "Su celular es caro." }
    ]
  },
  "zh.le_guo": {
    duels: [
      duel("我没去___中国。", "过", ["了"], "Nunca he ido a China."),
      duel("太贵___！", "了", ["过"], "¡Es demasiado caro!"),
      duel("我没吃___饺子。", "过", ["了"], "Nunca he comido jiaozi."),
      duel("太好___！", "了", ["过"], "¡Qué bien!"),
      duel("他们没来___我家。", "过", ["了"], "Nunca han venido a mi casa.")
    ],
    builds: [
      { sentence: "我 没 去 过 北京。", help: "Nunca he ido a Pekín." },
      { sentence: "我 买 了 一 本 书。", help: "Compré un libro." }
    ]
  },
  "zh.bu_mei": {
    duels: [
      duel("我___有钱。", "没", ["不"], "No tengo dinero."),
      duel("我___是老师。", "不", ["没"], "No soy maestro."),
      duel("昨天我___去学校。", "没", ["不"], "Ayer no fui a la escuela."),
      duel("我___喜欢咖啡。", "不", ["没"], "No me gusta el café."),
      duel("她___有手机。", "没", ["不"], "Ella no tiene celular.")
    ],
    builds: [
      { sentence: "我 没有 钱。", help: "No tengo dinero." },
      { sentence: "我 不 是 学生。", help: "No soy estudiante." }
    ]
  },
  "zh.ma_question": {
    duels: [
      duel("你叫___？", "什么名字", ["什么名字吗"], "¿Cómo te llamas?"),
      duel("他是___？", "谁", ["谁吗"], "¿Quién es él?"),
      duel("你去___？", "哪儿", ["哪儿吗"], "¿Adónde vas?"),
      duel("这本书___？", "多少钱", ["多少钱吗"], "¿Cuánto cuesta este libro?"),
      duel("现在___？", "几点", ["几点吗"], "¿Qué hora es?")
    ],
    builds: [
      { sentence: "你 叫 什么 名字？", help: "¿Cómo te llamas?" },
      { sentence: "你 是 老师 吗？", help: "¿Eres maestro?" }
    ]
  },
  "zh.er_liang": {
    duels: [
      duel("我有___个哥哥。", "两", ["二"], "Tengo dos hermanos mayores."),
      duel("我买了___本书。", "两", ["二"], "Compré dos libros."),
      duel("我们有___十个学生。", "二", ["两"], "Tenemos veinte estudiantes."),
      duel("今天是十___号。", "二", ["两"], "Hoy es el doce."),
      duel("现在___点。", "两", ["二"], "Son las dos.")
    ],
    builds: [
      { sentence: "我 有 两 个 妹妹。", help: "Tengo dos hermanas menores." },
      { sentence: "现在 两 点。", help: "Son las dos." }
    ]
  },
  "zh.similar_char": {
    duels: [
      duel("我___家。", "在", ["再"], "Estoy en casa."),
      duel("明天___见！", "再", ["在"], "¡Hasta mañana!"),
      duel("我去商店___水。", "买", ["卖"], "Voy a la tienda a comprar agua."),
      duel("你是___国人？", "哪", ["那"], "¿De qué país eres?"),
      duel("这个___贵了！", "太", ["大"], "¡Esto es demasiado caro!"),
      duel("他是我___朋友。", "的", ["得"], "Él es mi amigo.")
    ],
    builds: [
      { sentence: "我 在 学校 学习。", help: "Estudio en la escuela." },
      { sentence: "你 是 哪 国 人？", help: "¿De qué país eres?" }
    ]
  },
  "zh.time_place": {
    duels: [
      duel("我___。", "明天去北京", ["去北京明天"], "Mañana voy a Pekín."),
      duel("他___。", "在家吃饭", ["吃饭在家"], "Él come en casa."),
      duel("我们___。", "晚上看电视", ["看电视晚上"], "En la noche vemos la tele."),
      duel("妈妈___。", "在医院工作", ["工作在医院"], "Mamá trabaja en el hospital."),
      duel("你___？", "几点去学校", ["去学校几点"], "¿A qué hora vas a la escuela?")
    ],
    builds: [
      {
        sentence: "我 明天 去 北京。",
        help: "Mañana voy a Pekín.",
        accepted: ["明天我去北京。"]
      },
      { sentence: "他 在 家 吃饭。", help: "Él come en casa." }
    ]
  },
  "zh.adverb_order": {
    duels: [
      duel("___是学生。", "我也", ["也我"], "Yo también soy estudiante."),
      duel("我们___。", "一起去公园", ["去公园一起"], "Vamos juntos al parque."),
      duel("___喜欢咖啡。", "他们都", ["都他们"], "A todos ellos les gusta el café."),
      duel("他___。", "常常看书", ["看书常常"], "Él lee a menudo."),
      duel("妈妈___。", "也很忙", ["很忙也"], "Mamá también está ocupada.")
    ],
    builds: [
      { sentence: "我 也 是 学生。", help: "Yo también soy estudiante." },
      { sentence: "我们 一起 去 公园。", help: "Vamos juntos al parque." }
    ]
  },
  // Opciones en pinyin y el carácter que se pregunta fuera de la frase (su pinyin lo delataría).
  "zh.tone": {
    duels: [
      duel("我想___一本书。", "mǎi", ["mài"], "Quiero comprar un libro."),
      duel("我___中国人。", "shì", ["shí"], "Soy chino."),
      duel("他___茶。", "hē", ["hé"], "Él bebe té."),
      duel("这是我___。", "māma", ["mǎma"], "Esta es mi mamá."),
      duel("我们明天___北京。", "qù", ["qū"], "Mañana vamos a Pekín."),
      duel("___好！", "nǐ", ["ní"], "¡Hola!")
    ],
    builds: [
      { sentence: "我 想 买 水。", help: "Quiero comprar agua." },
      { sentence: "他 喝 茶。", help: "Él bebe té." }
    ]
  },
  "zh.spanish_leak": {
    duels: [
      duel("我___你都是学生。", "和", ["y"], "Tú y yo somos estudiantes."),
      duel("我___喜欢茶。", "很", ["muy"], "Me gusta mucho el té."),
      duel("我喜欢茶，___不喜欢咖啡。", "但是", ["pero"], "Me gusta el té, pero no el café."),
      duel("我___妈妈去商店。", "跟", ["con"], "Voy a la tienda con mi mamá."),
      duel("他___老师。", "是", ["es"], "Él es maestro.")
    ],
    builds: [
      { sentence: "我 和 你 是 朋友。", help: "Tú y yo somos amigos." },
      { sentence: "我 很 喜欢 茶。", help: "Me gusta mucho el té." }
    ]
  }
};
var PROBES6 = {
  // A1: los primeros tropiezos de un hispanohablante.
  basic: [
    {
      kind: "choice",
      pattern: "zh.measure_word",
      sentence: "我有三___书。",
      answer: "本",
      wrong: ["个"],
      help: "Tengo tres libros."
    },
    {
      kind: "choice",
      pattern: "zh.shi_adjective",
      sentence: "他___忙。",
      answer: "很",
      wrong: ["是"],
      help: "Él está ocupado."
    },
    {
      kind: "choice",
      pattern: "zh.bu_mei",
      sentence: "我___有猫。",
      answer: "没",
      wrong: ["不"],
      help: "No tengo gato."
    },
    {
      kind: "choice",
      pattern: "zh.ma_question",
      sentence: "你住___？",
      answer: "哪儿",
      wrong: ["哪儿吗"],
      help: "¿Dónde vives?"
    },
    {
      kind: "choice",
      pattern: "zh.tone",
      sentence: "我们___水。",
      answer: "hē",
      wrong: ["hè"],
      help: "Bebemos agua."
    },
    {
      kind: "write",
      source: "Tengo dos libros.",
      answer: "wǒ yǒu liǎng běn shū",
      accepted: ["我有两本书", "wǒyǒuliǎngběnshū"]
    }
  ],
  // A2 en adelante: 了/过, el orden, 二/两 y los caracteres parecidos.
  intermediate: [
    {
      kind: "choice",
      pattern: "zh.le_guo",
      sentence: "我没去___上海。",
      answer: "过",
      wrong: ["了"],
      help: "Nunca he ido a Shanghái."
    },
    {
      kind: "choice",
      pattern: "zh.time_place",
      sentence: "王明___。",
      answer: "明天去学校",
      wrong: ["去学校明天"],
      help: "Wang Ming va a la escuela mañana."
    },
    {
      kind: "choice",
      pattern: "zh.adverb_order",
      sentence: "___是老师。",
      answer: "他也",
      wrong: ["也他"],
      help: "Él también es maestro."
    },
    {
      kind: "choice",
      pattern: "zh.er_liang",
      sentence: "我买了___个苹果。",
      answer: "两",
      wrong: ["二"],
      help: "Compré dos manzanas."
    },
    {
      kind: "choice",
      pattern: "zh.similar_char",
      sentence: "我想___一个手机。",
      answer: "买",
      wrong: ["卖"],
      help: "Quiero comprar un celular."
    },
    {
      kind: "write",
      source: "Ayer no fui a la escuela.",
      answer: "wǒ zuótiān méi qù xuéxiào",
      accepted: [
        "我昨天没去学校",
        "wǒzuótiānméiqùxuéxiào",
        "zuótiān wǒ méi qù xuéxiào",
        "昨天我没去学校",
        "zuótiānwǒméiqùxuéxiào"
      ]
    }
  ]
};
registerCoachKit("zh", "es", { catalog: CATALOG6, short: SHORT6, drills: DRILLS6, probes: PROBES6 });

// shared/coachKitEnIt.ts
var { q: q7 } = coachText("it");
var CATALOG7 = {
  "en.perfect_participle": (s) => {
    const [g, e] = pairOf(s);
    const varied4 = new Set(s.examples.map((x) => x.expected)).size > 1;
    return {
      title: varied4 ? "Con have/has non usi il participio" : g ? `Con have/has usi ${q7(g)} invece di ${q7(e)}` : "Ti manca il have/has del present perfect",
      explain: "Dopo have, has o had va il participio: «has gone», «have taken», «have written». Non il passato («went») né la forma in -ing."
    };
  },
  "en.perfect_time": (s) => {
    const [g] = pairOf(s);
    const verb = /^(have|has|had)\b/.test(g);
    return {
      title: g && !verb ? `Usi ${q7(g)} con il present perfect` : "Mescoli il present perfect con un tempo concluso",
      explain: "In italiano «sono andato ieri» va bene, in inglese no: con «ago», «yesterday» o «last year» si usa il past simple («I went… two years ago»), non «I have gone»."
    };
  },
  "en.past_tense": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Resti al presente: ${q7(g)} invece di ${q7(e)}`,
      explain: "Se in italiano dici «ho scritto», «sono andato», «ho preso», in inglese il verbo va al passato: wrote, went, took."
    };
  },
  "en.verb_form": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Cambi la forma del verbo: ${q7(g)} invece di ${q7(e)}`,
      explain: "È il verbo giusto, ma non nella forma che chiede la frase. Guarda cosa c’è prima (he/she, have, to…)."
    };
  },
  "en.was_were": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Confondi ${q7(g)} con ${q7(e)}`,
      explain: "I/he/she/it → was. You/we/they → were. «She was happy», «They were happy»."
    };
  },
  "en.be_agreement": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Confondi ${q7(g)} con ${q7(e)}`,
      explain: "I → am. He/she/it → is. You/we/they → are."
    };
  },
  "en.third_person_s": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Ti sfugge la -s: ${q7(g)} invece di ${q7(e)}`,
      explain: "Con he, she o it il verbo al presente prende la -s: «she plays», «he works», «it rains»."
    };
  },
  "en.false_friend": (s) => {
    const [g, e] = pairOf(s);
    const italian = falseFriendSourceIt(g);
    return {
      // «camera» se escribe igual en inglés y en italiano: «camera non è camera» no se entiende.
      title: italian === g ? `Falso amico: in inglese ${q7(g)} è un’altra cosa` : `Falso amico: ${q7(g)} non è ${italian ? q7(italian) : "quello che sembra"}`,
      explain: italian === g ? `In inglese ${q7(g)} non ha il significato italiano. Quello che cercavi è ${q7(e)}.` : `${q7(g)} somiglia all’italiano, ma vuol dire un’altra cosa. Quello che cercavi è ${q7(e)}.`
    };
  },
  "en.l1_leak": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e ? `Ti scappa l’italiano: ${q7(g)} invece di ${q7(e)}` : `Ti scappa l’italiano: ${q7(g)}`,
      explain: "Succede quando scrivi in fretta pensando in italiano. Rileggi la frase a bassa voce prima di inviarla."
    };
  },
  "en.twice": () => ({
    title: "Traduci «due volte» parola per parola",
    explain: "In inglese si dice «once» (una volta) e «twice» (due volte). Da tre in poi: «three times»."
  }),
  "en.article": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e ? `Ti manca l’articolo ${q7(e)}` : `Metti l’articolo ${q7(g)} di troppo`,
      explain: "L’articolo inglese non coincide sempre con l’italiano: «I am a teacher» (con «a», anche se dici «sono insegnante»), ma «I like music» (senza «the», anche se dici «mi piace la musica»)."
    };
  },
  "en.a_an": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Usi ${q7(g)} invece di ${q7(e)}`,
      explain: "«An» va prima di un suono vocalico: «an apple», «an hour». Altrimenti «a»: «a car», «a university»."
    };
  },
  "en.too": () => ({
    title: "Ti manca il «too» quando ricambi un saluto",
    explain: "Per ricambiare si aggiunge «too» alla fine: «Nice to meet you too», «You too»."
  }),
  word_order: () => ({
    title: "L’ordine delle parole",
    explain: "In inglese l’ordine base è chi + verbo + il resto: «I play the guitar every day». L’aggettivo va prima del nome: «a red car»."
  })
};
var SHORT7 = {
  "en.perfect_participle": "have + participio",
  "en.perfect_time": "Present perfect",
  "en.past_tense": "Passato",
  "en.verb_form": "Forma del verbo",
  "en.was_were": "was / were",
  "en.be_agreement": "am / is / are",
  "en.third_person_s": "La -s di he/she",
  "en.false_friend": "Falso amico",
  "en.l1_leak": "Niente italiano",
  "en.twice": "once / twice",
  "en.article": "Articoli",
  "en.a_an": "a / an",
  "en.too": "too"
};
var DRILLS7 = {
  "en.perfect_participle": {
    duels: [
      duel("She has ___ to the supermarket.", "gone", ["went", "go"], "È andata al supermercato."),
      duel(
        "I have ___ three emails today.",
        "written",
        ["wrote", "write"],
        "Oggi ho scritto tre email."
      ),
      duel(
        "We have ___ a lot of photos.",
        "taken",
        ["took", "taking"],
        "Abbiamo fatto tante foto."
      ),
      duel(
        "Have you ever ___ to a famous person?",
        "spoken",
        ["spoke", "speak"],
        "Hai mai parlato con una persona famosa?"
      ),
      duel(
        "He has ___ his keys again.",
        "lost",
        ["lose", "losing"],
        "Ha perso di nuovo le chiavi."
      ),
      duel(
        "They have ___ that movie twice.",
        "seen",
        ["saw", "see"],
        "Hanno visto quel film due volte."
      ),
      duel("I have never ___ sushi.", "eaten", ["ate", "eat"], "Non ho mai mangiato sushi."),
      duel("She has ___ the book already.", "read", ["reading", "reads"], "Ha già letto il libro.")
    ],
    builds: [
      { sentence: "She has gone to work.", help: "È andata al lavoro." },
      { sentence: "I have written a long email.", help: "Ho scritto un’email lunga." },
      { sentence: "We have never seen snow.", help: "Non abbiamo mai visto la neve." }
    ]
  },
  "en.perfect_time": {
    duels: [
      duel(
        "I ___ to Paris two years ago.",
        "went",
        ["have gone"],
        "Sono andato a Parigi due anni fa."
      ),
      duel(
        "I have visited five countries ___.",
        "so far",
        ["ago", "yesterday"],
        "Finora ho visitato cinque paesi."
      ),
      duel("She ___ me yesterday.", "called", ["has called"], "Mi ha chiamato ieri."),
      duel("We have lived here ___ 2020.", "since", ["ago", "last year"], "Viviamo qui dal 2020."),
      duel(
        "They ___ the house last year.",
        "bought",
        ["have bought"],
        "Hanno comprato la casa l’anno scorso."
      ),
      duel("Have you finished ___?", "yet", ["yesterday", "ago"], "Hai già finito?")
    ],
    builds: [
      { sentence: "I saw her two days ago.", help: "L’ho vista due giorni fa." },
      { sentence: "We have been here since Monday.", help: "Siamo qui da lunedì." }
    ]
  },
  "en.past_tense": {
    duels: [
      duel("Yesterday I ___ a long email.", "wrote", ["write"], "Ieri ho scritto un’email lunga."),
      duel(
        "Last week we ___ to the beach.",
        "went",
        ["go"],
        "La settimana scorsa siamo andati al mare."
      ),
      duel(
        "She ___ a new phone on Monday.",
        "bought",
        ["buys", "buy"],
        "Lunedì si è comprata un telefono nuovo."
      ),
      duel("I ___ the train this morning.", "took", ["take"], "Stamattina ho preso il treno."),
      duel(
        "He ___ me the truth last night.",
        "told",
        ["tells", "tell"],
        "Ieri sera mi ha detto la verità."
      ),
      duel(
        "We ___ pizza for dinner yesterday.",
        "ate",
        ["eat"],
        "Ieri a cena abbiamo mangiato la pizza."
      )
    ],
    builds: [
      { sentence: "I wrote a letter yesterday.", help: "Ieri ho scritto una lettera." },
      { sentence: "We went to the cinema last night.", help: "Ieri sera siamo andati al cinema." }
    ]
  },
  "en.was_were": {
    duels: [
      duel("She ___ very happy.", "was", ["were"], "Era molto felice."),
      duel("They ___ at home last night.", "were", ["was"], "Ieri sera erano a casa."),
      duel("I ___ tired after work.", "was", ["were"], "Ero stanco dopo il lavoro."),
      duel("You ___ right!", "were", ["was"], "Avevi ragione!"),
      duel("The children ___ in the garden.", "were", ["was"], "I bambini erano in giardino."),
      duel(
        "My brother ___ a student last year.",
        "was",
        ["were"],
        "L’anno scorso mio fratello era studente."
      ),
      duel("We ___ late for the class.", "were", ["was"], "Eravamo in ritardo per la lezione.")
    ],
    builds: [
      { sentence: "They were very happy.", help: "Erano molto felici." },
      { sentence: "I was a student last year.", help: "L’anno scorso ero studente." }
    ]
  },
  "en.be_agreement": {
    duels: [
      duel("I ___ a teacher.", "am", ["is", "are"], "Sono insegnante."),
      duel("They ___ tired.", "are", ["is", "am"], "Sono stanchi."),
      duel("She ___ my sister.", "is", ["are", "am"], "Lei è mia sorella."),
      duel("We ___ from Italy.", "are", ["is", "am"], "Siamo italiani."),
      duel("It ___ cold today.", "is", ["are", "am"], "Oggi fa freddo."),
      duel("You ___ very kind.", "are", ["is", "am"], "Sei molto gentile.")
    ],
    builds: [
      { sentence: "We are from Italy.", help: "Siamo italiani." },
      { sentence: "She is my best friend.", help: "Lei è la mia migliore amica." }
    ]
  },
  "en.third_person_s": {
    duels: [
      duel("She ___ tennis on Sundays.", "plays", ["play"], "La domenica gioca a tennis."),
      duel("He ___ in a bank.", "works", ["work"], "Lavora in banca."),
      duel(
        "My mother ___ coffee every morning.",
        "drinks",
        ["drink"],
        "Mia madre beve il caffè ogni mattina."
      ),
      duel("It ___ a lot in April.", "rains", ["rain"], "Ad aprile piove molto."),
      duel("They ___ English at school.", "study", ["studies"], "Studiano inglese a scuola."),
      duel(
        "Tom ___ to music every day.",
        "listens",
        ["listen"],
        "Tom ascolta musica tutti i giorni."
      ),
      duel("She ___ TV at night.", "watches", ["watch"], "La sera guarda la TV.")
    ],
    builds: [
      { sentence: "He plays the guitar every day.", help: "Suona la chitarra tutti i giorni." },
      { sentence: "She lives in London.", help: "Abita a Londra." }
    ]
  },
  "en.false_friend": {
    duels: [
      duel("I ___ live in Rome.", "currently", ["actually"], "Attualmente vivo a Roma."),
      duel(
        "I bought a novel at the ___.",
        "bookstore",
        ["library"],
        "Ho comprato un romanzo in libreria."
      ),
      duel("My ___ has a big window.", "room", ["camera"], "La mia camera ha una finestra grande."),
      duel(
        "Football is my favorite ___ of conversation.",
        "topic",
        ["argument"],
        "Il calcio è il mio argomento di conversazione preferito."
      ),
      duel(
        "He is very ___: he cries at every movie.",
        "sensitive",
        ["sensible"],
        "È molto sensibile: piange a ogni film."
      ),
      duel(
        "My cousins and uncles are my ___.",
        "relatives",
        ["parents"],
        "I miei cugini e i miei zii sono i miei parenti."
      ),
      duel("This bed is very ___.", "soft", ["morbid"], "Questo letto è molto morbido."),
      duel(
        "The ___ is full of boxes.",
        "warehouse",
        ["magazine"],
        "Il magazzino è pieno di scatole."
      )
    ],
    builds: [
      { sentence: "I currently work from home.", help: "Attualmente lavoro da casa." },
      { sentence: "My room is very small.", help: "La mia camera è molto piccola." }
    ]
  },
  "en.l1_leak": {
    duels: [
      duel("___ name is Marco.", "My", ["Mio"], "Mi chiamo Marco."),
      duel("Coffee ___ milk, please.", "with", ["con"], "Un caffè con latte, per favore."),
      duel("I am ___ tired.", "very", ["molto"], "Sono molto stanco."),
      duel("This is ___ brother.", "my", ["mio"], "Questo è mio fratello."),
      duel("I do ___ eat meat.", "not", ["non"], "Non mangio carne."),
      duel("___ live in Milan.", "We", ["Noi"], "Noi abitiamo a Milano.")
    ],
    builds: [
      { sentence: "My name is Marco.", help: "Mi chiamo Marco." },
      { sentence: "I like coffee with milk.", help: "Mi piace il caffè con il latte." }
    ]
  },
  "en.twice": {
    duels: [
      duel(
        "I have been to England ___.",
        "twice",
        ["two times"],
        "Sono stato in Inghilterra due volte."
      ),
      duel(
        "I go to the gym ___ a week.",
        "twice",
        ["two times"],
        "Vado in palestra due volte a settimana."
      ),
      duel("I only saw him ___.", "once", ["one time"], "L’ho visto solo una volta."),
      duel("We meet ___ a month.", "once", ["one time"], "Ci vediamo una volta al mese.")
    ],
    builds: [
      { sentence: "I have been there twice.", help: "Ci sono stato due volte." },
      { sentence: "We eat out once a week.", help: "Mangiamo fuori una volta a settimana." }
    ]
  },
  "en.article": {
    duels: [
      duel("I am ___ teacher.", "a", ["(niente)"], "Sono insegnante."),
      duel("I like ___ music.", "(niente)", ["the"], "Mi piace la musica."),
      duel("She is ___ engineer.", "an", ["(niente)"], "Fa l’ingegnere."),
      duel("___ life is beautiful.", "(niente)", ["The"], "La vita è bella."),
      duel("He has ___ car.", "a", ["(niente)"], "Ha la macchina."),
      duel("I play ___ guitar.", "the", ["(niente)"], "Suono la chitarra.")
    ],
    builds: [
      { sentence: "I am a doctor.", help: "Sono medico." },
      { sentence: "I love music.", help: "Amo la musica." }
    ]
  },
  "en.a_an": {
    duels: [
      duel("I eat ___ apple every day.", "an", ["a"], "Mangio una mela tutti i giorni."),
      duel("She has ___ car.", "a", ["an"], "Ha una macchina."),
      duel("It takes ___ hour.", "an", ["a"], "Ci vuole un’ora."),
      duel("He goes to ___ university in Spain.", "a", ["an"], "Va in un’università in Spagna."),
      duel("I need ___ umbrella.", "an", ["a"], "Mi serve un ombrello."),
      duel("This is ___ easy question.", "an", ["a"], "Questa è una domanda facile.")
    ],
    builds: [
      { sentence: "I have an orange and a banana.", help: "Ho un’arancia e una banana." },
      { sentence: "She is an English teacher.", help: "È un’insegnante di inglese." }
    ]
  },
  "en.too": {
    duels: [
      duel(
        "— Nice to meet you. — Nice to meet you ___.",
        "too",
        ["also"],
        "— Piacere. — Piacere mio."
      ),
      duel("— Have a nice day! — You ___!", "too", ["also"], "— Buona giornata! — Anche a te!"),
      duel("— I love you. — I love you ___.", "too", ["also"], "— Ti amo. — Anch’io ti amo."),
      duel("— I am hungry. — Me ___!", "too", ["also"], "— Ho fame. — Anch’io!")
    ],
    builds: [
      { sentence: "Nice to meet you too.", help: "Piacere mio." },
      { sentence: "I love you too.", help: "Anch’io ti amo." }
    ]
  }
};
var PROBES7 = {
  // A1: lo primero que se le escapa a quien habla italiano.
  basic: [
    {
      kind: "choice",
      pattern: "en.be_agreement",
      sentence: "They ___ tired.",
      answer: "are",
      wrong: ["is"],
      help: "Sono stanchi."
    },
    {
      kind: "choice",
      pattern: "en.third_person_s",
      sentence: "She ___ tennis on Sundays.",
      answer: "plays",
      wrong: ["play"],
      help: "La domenica gioca a tennis."
    },
    {
      kind: "choice",
      pattern: "en.a_an",
      sentence: "I eat ___ apple every day.",
      answer: "an",
      wrong: ["a"],
      help: "Mangio una mela tutti i giorni."
    },
    {
      kind: "choice",
      pattern: "en.false_friend",
      sentence: "My ___ has a big window.",
      answer: "room",
      wrong: ["camera"],
      help: "La mia camera ha una finestra grande."
    },
    {
      kind: "choice",
      pattern: "en.too",
      sentence: "— Nice to meet you. — Nice to meet you ___.",
      answer: "too",
      wrong: ["also"],
      help: "— Piacere. — Piacere mio."
    },
    { kind: "write", source: "Mio fratello è alto.", answer: "My brother is tall.", accepted: [] }
  ],
  // A2 en adelante: tiempos verbales y calcos.
  intermediate: [
    {
      kind: "choice",
      pattern: "en.was_were",
      sentence: "They ___ at home last night.",
      answer: "were",
      wrong: ["was"],
      help: "Ieri sera erano a casa."
    },
    {
      kind: "choice",
      pattern: "en.perfect_participle",
      sentence: "She has ___ to the supermarket.",
      answer: "gone",
      wrong: ["went", "go"],
      help: "È andata al supermercato."
    },
    {
      kind: "choice",
      pattern: "en.perfect_time",
      sentence: "I ___ to Paris two years ago.",
      answer: "went",
      wrong: ["have gone"],
      help: "Sono andato a Parigi due anni fa."
    },
    {
      kind: "choice",
      pattern: "en.twice",
      sentence: "I have been to England ___.",
      answer: "twice",
      wrong: ["two times"],
      help: "Sono stato in Inghilterra due volte."
    },
    {
      kind: "choice",
      pattern: "en.false_friend",
      sentence: "I ___ live in Rome.",
      answer: "currently",
      wrong: ["actually"],
      help: "Attualmente vivo a Roma."
    },
    {
      kind: "write",
      source: "Ieri ho scritto un’email lunga.",
      answer: "Yesterday I wrote a long email.",
      accepted: ["I wrote a long email yesterday."]
    }
  ]
};
registerCoachKit("en", "it", { catalog: CATALOG7, short: SHORT7, drills: DRILLS7, probes: PROBES7 });

// shared/coachKitEnFr.ts
var { q: q8 } = coachText("fr");
var CATALOG8 = {
  "en.perfect_participle": (s) => {
    const [g, e] = pairOf(s);
    const varied4 = new Set(s.examples.map((x) => x.expected)).size > 1;
    return {
      title: varied4 ? "Avec have/has, tu n’utilises pas le participe" : g ? `Avec have/has, tu mets ${q8(g)} au lieu de ${q8(e)}` : "Il te manque le have/has du present perfect",
      explain: "Après have, has ou had vient le participe passé : « has gone », « have taken », « have written ». Pas le prétérit (« went ») ni la forme en -ing."
    };
  },
  "en.perfect_time": (s) => {
    const [g] = pairOf(s);
    const verb = /^(have|has|had)\b/.test(g);
    return {
      title: g && !verb ? `Tu utilises ${q8(g)} avec le present perfect` : "Tu mélanges le present perfect et un moment terminé",
      explain: "En français, « je suis allé hier » passe très bien, en anglais non : avec « ago », « yesterday » ou « last year », on utilise le prétérit (« I went… two years ago »), pas « I have gone »."
    };
  },
  "en.past_tense": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Tu restes au présent : ${q8(g)} au lieu de ${q8(e)}`,
      explain: "Quand tu dis « j’ai écrit », « je suis allé », « j’ai pris », en anglais le verbe passe au prétérit : wrote, went, took."
    };
  },
  "en.verb_form": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Tu changes la forme du verbe : ${q8(g)} au lieu de ${q8(e)}`,
      explain: "C’est le bon verbe, mais pas à la forme que demande la phrase. Regarde ce qui vient avant (he/she, have, to…)."
    };
  },
  "en.was_were": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Tu confonds ${q8(g)} et ${q8(e)}`,
      explain: "I/he/she/it → was. You/we/they → were. « She was happy », « They were happy »."
    };
  },
  "en.be_agreement": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Tu confonds ${q8(g)} et ${q8(e)}`,
      explain: "I → am. He/she/it → is. You/we/they → are."
    };
  },
  "en.third_person_s": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Tu oublies le -s : ${q8(g)} au lieu de ${q8(e)}`,
      explain: "Avec he, she ou it, le verbe prend un -s au présent : « she plays », « he works », « it rains »."
    };
  },
  "en.false_friend": (s) => {
    const [g, e] = pairOf(s);
    const french = falseFriendSourceFr(g);
    return {
      // «coin» se escribe igual en inglés y en francés: «coin ne veut pas dire coin» no se entiende.
      title: french === g ? `Faux ami : en anglais, ${q8(g)}, c’est autre chose` : `Faux ami : ${q8(g)} ne veut pas dire ${french ? q8(french) : "ce que tu crois"}`,
      explain: french === g ? `En anglais, ${q8(g)} n’a pas le sens du français. Le mot que tu cherchais, c’est ${q8(e)}.` : `${q8(g)} ressemble au français, mais veut dire autre chose. Le mot que tu cherchais, c’est ${q8(e)}.`
    };
  },
  "en.l1_leak": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e ? `Le français s’invite : ${q8(g)} au lieu de ${q8(e)}` : `Le français s’invite : ${q8(g)}`,
      explain: "Ça arrive quand tu écris vite en pensant en français. Relis la phrase à voix basse avant de l’envoyer."
    };
  },
  "en.twice": () => ({
    title: "Tu traduis « deux fois » mot à mot",
    explain: "En anglais on dit « once » (une fois) et « twice » (deux fois). À partir de trois : « three times »."
  }),
  "en.article": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e ? `Il te manque l’article ${q8(e)}` : `Tu ajoutes l’article ${q8(g)} en trop`,
      explain: "L’article anglais ne suit pas toujours le français : « I am a teacher » (avec « a », même si tu dis « je suis professeur »), mais « I like music » (sans « the », même si tu dis « j’aime la musique »)."
    };
  },
  "en.a_an": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Tu mets ${q8(g)} au lieu de ${q8(e)}`,
      explain: "« An » se met devant un son de voyelle : « an apple », « an hour ». Sinon « a » : « a car », « a university »."
    };
  },
  "en.too": () => ({
    title: "Il te manque le « too » pour retourner une formule",
    explain: "Pour retourner la même chose, on ajoute « too » à la fin : « Nice to meet you too », « You too »."
  }),
  word_order: () => ({
    title: "L’ordre des mots",
    explain: "En anglais, l’ordre de base est qui + verbe + le reste : « I play the guitar every day ». L’adjectif se place avant le nom : « a red car »."
  })
};
var SHORT8 = {
  "en.perfect_participle": "have + participe",
  "en.perfect_time": "Present perfect",
  "en.past_tense": "Prétérit",
  "en.verb_form": "Forme du verbe",
  "en.was_were": "was / were",
  "en.be_agreement": "am / is / are",
  "en.third_person_s": "Le -s de he/she",
  "en.false_friend": "Faux ami",
  "en.l1_leak": "Sans français",
  "en.twice": "once / twice",
  "en.article": "Articles",
  "en.a_an": "a / an",
  "en.too": "too"
};
var DRILLS8 = {
  "en.perfect_participle": {
    duels: [
      duel(
        "She has ___ to the supermarket.",
        "gone",
        ["went", "go"],
        "Elle est allée au supermarché."
      ),
      duel(
        "I have ___ three emails today.",
        "written",
        ["wrote", "write"],
        "J’ai écrit trois e-mails aujourd’hui."
      ),
      duel(
        "We have ___ a lot of photos.",
        "taken",
        ["took", "taking"],
        "On a pris beaucoup de photos."
      ),
      duel(
        "Have you ever ___ to a famous person?",
        "spoken",
        ["spoke", "speak"],
        "Tu as déjà parlé à une célébrité ?"
      ),
      duel("He has ___ his keys again.", "lost", ["lose", "losing"], "Il a encore perdu ses clés."),
      duel(
        "They have ___ that movie twice.",
        "seen",
        ["saw", "see"],
        "Ils ont vu ce film deux fois."
      ),
      duel("I have never ___ sushi.", "eaten", ["ate", "eat"], "Je n’ai jamais mangé de sushis."),
      duel(
        "She has ___ the book already.",
        "read",
        ["reading", "reads"],
        "Elle a déjà lu le livre."
      )
    ],
    builds: [
      { sentence: "She has gone to work.", help: "Elle est partie au travail." },
      { sentence: "I have written a long email.", help: "J’ai écrit un long e-mail." },
      { sentence: "We have never seen snow.", help: "Nous n’avons jamais vu la neige." }
    ]
  },
  "en.perfect_time": {
    duels: [
      duel(
        "I ___ to Paris two years ago.",
        "went",
        ["have gone"],
        "Je suis allé à Paris il y a deux ans."
      ),
      duel(
        "I have visited five countries ___.",
        "so far",
        ["ago", "yesterday"],
        "J’ai visité cinq pays jusqu’ici."
      ),
      duel("She ___ me yesterday.", "called", ["has called"], "Elle m’a appelé hier."),
      duel(
        "We have lived here ___ 2020.",
        "since",
        ["ago", "last year"],
        "Nous habitons ici depuis 2020."
      ),
      duel(
        "They ___ the house last year.",
        "bought",
        ["have bought"],
        "Ils ont acheté la maison l’année dernière."
      ),
      duel("Have you finished ___?", "yet", ["yesterday", "ago"], "Tu as déjà fini ?")
    ],
    builds: [
      { sentence: "I saw her two days ago.", help: "Je l’ai vue il y a deux jours." },
      { sentence: "We have been here since Monday.", help: "Nous sommes ici depuis lundi." }
    ]
  },
  "en.past_tense": {
    duels: [
      duel("Yesterday I ___ a long email.", "wrote", ["write"], "Hier, j’ai écrit un long e-mail."),
      duel(
        "Last week we ___ to the beach.",
        "went",
        ["go"],
        "La semaine dernière, on est allés à la plage."
      ),
      duel(
        "She ___ a new phone on Monday.",
        "bought",
        ["buys", "buy"],
        "Lundi, elle s’est acheté un nouveau téléphone."
      ),
      duel("I ___ the train this morning.", "took", ["take"], "Ce matin, j’ai pris le train."),
      duel(
        "He ___ me the truth last night.",
        "told",
        ["tells", "tell"],
        "Hier soir, il m’a dit la vérité."
      ),
      duel(
        "We ___ pizza for dinner yesterday.",
        "ate",
        ["eat"],
        "Hier soir, on a mangé une pizza."
      )
    ],
    builds: [
      { sentence: "I wrote a letter yesterday.", help: "Hier, j’ai écrit une lettre." },
      { sentence: "We went to the cinema last night.", help: "Hier soir, on est allés au cinéma." }
    ]
  },
  "en.was_were": {
    duels: [
      duel("She ___ very happy.", "was", ["were"], "Elle était très heureuse."),
      duel("They ___ at home last night.", "were", ["was"], "Hier soir, ils étaient à la maison."),
      duel("I ___ tired after work.", "was", ["were"], "J’étais fatigué après le travail."),
      duel("You ___ right!", "were", ["was"], "Tu avais raison !"),
      duel(
        "The children ___ in the garden.",
        "were",
        ["was"],
        "Les enfants étaient dans le jardin."
      ),
      duel(
        "My brother ___ a student last year.",
        "was",
        ["were"],
        "L’année dernière, mon frère était étudiant."
      ),
      duel("We ___ late for the class.", "were", ["was"], "Nous étions en retard pour le cours.")
    ],
    builds: [
      { sentence: "They were very happy.", help: "Ils étaient très heureux." },
      { sentence: "I was a student last year.", help: "L’année dernière, j’étais étudiant." }
    ]
  },
  "en.be_agreement": {
    duels: [
      duel("I ___ a teacher.", "am", ["is", "are"], "Je suis professeur."),
      duel("They ___ tired.", "are", ["is", "am"], "Ils sont fatigués."),
      duel("She ___ my sister.", "is", ["are", "am"], "C’est ma sœur."),
      duel("We ___ from France.", "are", ["is", "am"], "Nous sommes français."),
      duel("It ___ cold today.", "is", ["are", "am"], "Il fait froid aujourd’hui."),
      duel("You ___ very kind.", "are", ["is", "am"], "Tu es très gentil.")
    ],
    builds: [
      { sentence: "We are from France.", help: "Nous sommes français." },
      { sentence: "She is my best friend.", help: "C’est ma meilleure amie." }
    ]
  },
  "en.third_person_s": {
    duels: [
      duel("She ___ tennis on Sundays.", "plays", ["play"], "Elle joue au tennis le dimanche."),
      duel("He ___ in a bank.", "works", ["work"], "Il travaille dans une banque."),
      duel(
        "My mother ___ coffee every morning.",
        "drinks",
        ["drink"],
        "Ma mère boit du café tous les matins."
      ),
      duel("It ___ a lot in April.", "rains", ["rain"], "Il pleut beaucoup en avril."),
      duel(
        "They ___ English at school.",
        "study",
        ["studies"],
        "Ils étudient l’anglais à l’école."
      ),
      duel(
        "Tom ___ to music every day.",
        "listens",
        ["listen"],
        "Tom écoute de la musique tous les jours."
      ),
      duel("She ___ TV at night.", "watches", ["watch"], "Elle regarde la télé le soir.")
    ],
    builds: [
      { sentence: "He plays the guitar every day.", help: "Il joue de la guitare tous les jours." },
      { sentence: "She lives in London.", help: "Elle habite à Londres." }
    ]
  },
  "en.false_friend": {
    duels: [
      duel("I ___ live in Lyon.", "currently", ["actually"], "Actuellement, j’habite à Lyon."),
      duel(
        "I bought a novel at the ___.",
        "bookstore",
        ["library"],
        "J’ai acheté un roman à la librairie."
      ),
      duel(
        "He is very ___: he cries at every movie.",
        "sensitive",
        ["sensible"],
        "Il est très sensible : il pleure à chaque film."
      ),
      duel(
        "Wait for me at the ___ of the street.",
        "corner",
        ["coin"],
        "Attends-moi au coin de la rue."
      ),
      duel(
        "The movie was a big ___: it was so boring.",
        "disappointment",
        ["deception"],
        "Le film a été une grosse déception : il était tellement ennuyeux."
      ),
      duel("We keep the wine in the ___.", "cellar", ["cave"], "On garde le vin à la cave."),
      duel(
        "I have a ___ at ten with my boss.",
        "meeting",
        ["reunion"],
        "J’ai une réunion à dix heures avec mon chef."
      ),
      duel("Good ___ with your exam!", "luck", ["chance"], "Bonne chance pour ton examen !")
    ],
    builds: [
      { sentence: "I currently work from home.", help: "Actuellement, je travaille à la maison." },
      { sentence: "The meeting is at ten.", help: "La réunion est à dix heures." }
    ]
  },
  "en.l1_leak": {
    duels: [
      duel("___ name is Julie.", "My", ["Mon"], "Je m’appelle Julie."),
      duel("Bread ___ cheese, please.", "and", ["et"], "Du pain et du fromage, s’il vous plaît."),
      duel("I am ___ tired.", "very", ["très"], "Je suis très fatigué."),
      duel("Coffee ___ milk, please.", "with", ["avec"], "Un café avec du lait, s’il vous plaît."),
      duel("___ live in Paris.", "We", ["Nous"], "Nous habitons à Paris."),
      duel("___, I am ready.", "Yes", ["Oui"], "Oui, je suis prêt.")
    ],
    builds: [
      { sentence: "My name is Julie.", help: "Je m’appelle Julie." },
      { sentence: "I like bread and cheese.", help: "J’aime le pain et le fromage." }
    ]
  },
  "en.twice": {
    duels: [
      duel(
        "I have been to England ___.",
        "twice",
        ["two times"],
        "Je suis allé en Angleterre deux fois."
      ),
      duel(
        "I go to the gym ___ a week.",
        "twice",
        ["two times"],
        "Je vais à la salle deux fois par semaine."
      ),
      duel("I only saw him ___.", "once", ["one time"], "Je ne l’ai vu qu’une fois."),
      duel("We meet ___ a month.", "once", ["one time"], "On se voit une fois par mois.")
    ],
    builds: [
      { sentence: "I have been there twice.", help: "J’y suis allé deux fois." },
      { sentence: "We eat out once a week.", help: "On mange dehors une fois par semaine." }
    ]
  },
  "en.article": {
    duels: [
      duel("I am ___ teacher.", "a", ["(rien)"], "Je suis professeur."),
      duel("I like ___ music.", "(rien)", ["the"], "J’aime la musique."),
      duel("She is ___ engineer.", "an", ["(rien)"], "Elle est ingénieure."),
      duel("___ life is beautiful.", "(rien)", ["The"], "La vie est belle."),
      duel("He is ___ doctor.", "a", ["(rien)"], "Il est médecin."),
      duel("I play ___ guitar.", "the", ["(rien)"], "Je joue de la guitare.")
    ],
    builds: [
      { sentence: "I am a doctor.", help: "Je suis médecin." },
      { sentence: "I love music.", help: "J’adore la musique." }
    ]
  },
  "en.a_an": {
    duels: [
      duel("I eat ___ apple every day.", "an", ["a"], "Je mange une pomme tous les jours."),
      duel("She has ___ car.", "a", ["an"], "Elle a une voiture."),
      duel("It takes ___ hour.", "an", ["a"], "Ça prend une heure."),
      duel(
        "He goes to ___ university in Spain.",
        "a",
        ["an"],
        "Il va dans une université en Espagne."
      ),
      duel("I need ___ umbrella.", "an", ["a"], "J’ai besoin d’un parapluie."),
      duel("This is ___ easy question.", "an", ["a"], "C’est une question facile.")
    ],
    builds: [
      { sentence: "I have an orange and a banana.", help: "J’ai une orange et une banane." },
      { sentence: "She is an English teacher.", help: "Elle est professeure d’anglais." }
    ]
  },
  "en.too": {
    duels: [
      duel(
        "— Nice to meet you. — Nice to meet you ___.",
        "too",
        ["also"],
        "— Enchanté. — Enchanté aussi."
      ),
      duel("— Have a nice day! — You ___!", "too", ["also"], "— Bonne journée ! — Toi aussi !"),
      duel(
        "— I love you. — I love you ___.",
        "too",
        ["also"],
        "— Je t’aime. — Moi aussi, je t’aime."
      ),
      duel("— I am hungry. — Me ___!", "too", ["also"], "— J’ai faim. — Moi aussi !")
    ],
    builds: [
      { sentence: "Nice to meet you too.", help: "Enchanté aussi." },
      { sentence: "I love you too.", help: "Moi aussi, je t’aime." }
    ]
  }
};
var PROBES8 = {
  // A1 : ce qui échappe d’abord à un francophone.
  basic: [
    {
      kind: "choice",
      pattern: "en.be_agreement",
      sentence: "They ___ tired.",
      answer: "are",
      wrong: ["is"],
      help: "Ils sont fatigués."
    },
    {
      kind: "choice",
      pattern: "en.third_person_s",
      sentence: "She ___ tennis on Sundays.",
      answer: "plays",
      wrong: ["play"],
      help: "Elle joue au tennis le dimanche."
    },
    {
      kind: "choice",
      pattern: "en.a_an",
      sentence: "I eat ___ apple every day.",
      answer: "an",
      wrong: ["a"],
      help: "Je mange une pomme tous les jours."
    },
    {
      kind: "choice",
      pattern: "en.false_friend",
      sentence: "Good ___ with your exam!",
      answer: "luck",
      wrong: ["chance"],
      help: "Bonne chance pour ton examen !"
    },
    {
      kind: "choice",
      pattern: "en.too",
      sentence: "— Nice to meet you. — Nice to meet you ___.",
      answer: "too",
      wrong: ["also"],
      help: "— Enchanté. — Enchanté aussi."
    },
    { kind: "write", source: "Mon frère est grand.", answer: "My brother is tall.", accepted: [] }
  ],
  // A2 et plus : temps verbaux et calques.
  intermediate: [
    {
      kind: "choice",
      pattern: "en.was_were",
      sentence: "They ___ at home last night.",
      answer: "were",
      wrong: ["was"],
      help: "Hier soir, ils étaient à la maison."
    },
    {
      kind: "choice",
      pattern: "en.perfect_participle",
      sentence: "She has ___ to the supermarket.",
      answer: "gone",
      wrong: ["went", "go"],
      help: "Elle est allée au supermarché."
    },
    {
      kind: "choice",
      pattern: "en.perfect_time",
      sentence: "I ___ to Paris two years ago.",
      answer: "went",
      wrong: ["have gone"],
      help: "Je suis allé à Paris il y a deux ans."
    },
    {
      kind: "choice",
      pattern: "en.twice",
      sentence: "I have been to England ___.",
      answer: "twice",
      wrong: ["two times"],
      help: "Je suis allé en Angleterre deux fois."
    },
    {
      kind: "choice",
      pattern: "en.false_friend",
      sentence: "I ___ live in Lyon.",
      answer: "currently",
      wrong: ["actually"],
      help: "Actuellement, j’habite à Lyon."
    },
    {
      kind: "write",
      source: "Hier, j’ai écrit un long e-mail.",
      answer: "Yesterday I wrote a long email.",
      accepted: ["I wrote a long email yesterday."]
    }
  ]
};
registerCoachKit("en", "fr", { catalog: CATALOG8, short: SHORT8, drills: DRILLS8, probes: PROBES8 });

// shared/coachKitEnPt.ts
var { q: q9 } = coachText("pt");
var CATALOG9 = {
  "en.perfect_participle": (s) => {
    const [g, e] = pairOf(s);
    const varied4 = new Set(s.examples.map((x) => x.expected)).size > 1;
    return {
      title: varied4 ? "Com have/has você não usa o particípio" : g ? `Com have/has você usa ${q9(g)} em vez de ${q9(e)}` : "Falta o have/has do present perfect",
      explain: "Depois de have, has ou had vem o particípio: “has gone”, “have taken”, “have written”. Não o passado (“went”) nem a forma com -ing."
    };
  },
  "en.perfect_time": (s) => {
    const [g] = pairOf(s);
    const verb = /^(have|has|had)\b/.test(g);
    return {
      title: g && !verb ? `Você usa ${q9(g)} com o present perfect` : "Você mistura o present perfect com um tempo terminado",
      explain: "O present perfect (“I have visited”) fala de algo sem um momento terminado. Com “ago”, “yesterday” ou “last year” vai o passado simples: “I visited… two years ago”."
    };
  },
  "en.past_tense": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Você fica no presente: ${q9(g)} em vez de ${q9(e)}`,
      explain: "Se em português você diz “escrevi”, “fui”, “peguei”, em inglês o verbo muda para o passado: wrote, went, took."
    };
  },
  "en.verb_form": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Você muda a forma do verbo: ${q9(g)} em vez de ${q9(e)}`,
      explain: "É o verbo certo, mas não na forma que a frase pede. Repare no que vem antes (he/she, have, to…)."
    };
  },
  "en.was_were": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Você confunde ${q9(g)} com ${q9(e)}`,
      explain: "I/he/she/it → was. You/we/they → were. “She was happy”, “They were happy”."
    };
  },
  "en.be_agreement": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Você confunde ${q9(g)} com ${q9(e)}`,
      explain: "I → am. He/she/it → is. You/we/they → are."
    };
  },
  "en.third_person_s": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `O -s escapa: ${q9(g)} em vez de ${q9(e)}`,
      explain: "Com he, she ou it o verbo no presente leva -s: “she plays”, “he works”, “it rains”."
    };
  },
  "en.false_friend": (s) => {
    const [g, e] = pairOf(s);
    const portuguese = falseFriendSourcePt(g);
    return {
      // «data» se escribe igual en inglés y en portugués: «data não é data» no se entiende.
      title: portuguese === g ? `Falso amigo: em inglês ${q9(g)} é outra coisa` : `Falso amigo: ${q9(g)} não é ${portuguese ? q9(portuguese) : "o que parece"}`,
      explain: portuguese === g ? `Em inglês ${q9(g)} não tem o sentido do português. O que você queria é ${q9(e)}.` : `${q9(g)} parece português, mas significa outra coisa. O que você queria é ${q9(e)}.`
    };
  },
  "en.l1_leak": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e ? `O português escapa: ${q9(g)} em vez de ${q9(e)}` : `O português escapa: ${q9(g)}`,
      explain: "Acontece quando você escreve rápido pensando em português. Leia a frase baixinho antes de enviar."
    };
  },
  "en.twice": () => ({
    title: "Você traduz “duas vezes” palavra por palavra",
    explain: "Em inglês se diz “once” (uma vez) e “twice” (duas vezes). A partir de três: “three times”."
  }),
  "en.article": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e ? `Falta o artigo ${q9(e)}` : `Você coloca o artigo ${q9(g)} sobrando`,
      explain: "O artigo em inglês nem sempre bate com o português: “I am a teacher” (com “a”, mesmo que você diga “sou professor”), mas “I like music” (sem “the”, mesmo que você diga “gosto da música”)."
    };
  },
  "en.a_an": (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Você usa ${q9(g)} em vez de ${q9(e)}`,
      explain: "“An” vem antes de um som de vogal: “an apple”, “an hour”. Se não, “a”: “a car”, “a university”."
    };
  },
  "en.too": () => ({
    title: "Falta o “too” para devolver um cumprimento",
    explain: "Para devolver a mesma coisa, coloque “too” no final: “Nice to meet you too”, “You too”."
  }),
  word_order: () => ({
    title: "A ordem das palavras",
    explain: "Em inglês a ordem básica é quem + verbo + o resto: “I play the guitar every day”. O adjetivo vem antes do substantivo: “a red car”."
  })
};
var SHORT9 = {
  "en.perfect_participle": "have + particípio",
  "en.perfect_time": "Present perfect",
  "en.past_tense": "Passado",
  "en.verb_form": "Forma do verbo",
  "en.was_were": "was / were",
  "en.be_agreement": "am / is / are",
  "en.third_person_s": "O -s de he/she",
  "en.false_friend": "Falso amigo",
  "en.l1_leak": "Sem português",
  "en.twice": "once / twice",
  "en.article": "Artigos",
  "en.a_an": "a / an",
  "en.too": "too"
};
var DRILLS9 = {
  "en.perfect_participle": {
    duels: [
      duel("She has ___ to the supermarket.", "gone", ["went", "go"], "Ela foi ao supermercado."),
      duel(
        "I have ___ three emails today.",
        "written",
        ["wrote", "write"],
        "Escrevi três e-mails hoje."
      ),
      duel("We have ___ a lot of photos.", "taken", ["took", "taking"], "Tiramos muitas fotos."),
      duel(
        "Have you ever ___ to a famous person?",
        "spoken",
        ["spoke", "speak"],
        "Você já falou com alguém famoso?"
      ),
      duel(
        "He has ___ his keys again.",
        "lost",
        ["lose", "losing"],
        "Ele perdeu as chaves de novo."
      ),
      duel(
        "They have ___ that movie twice.",
        "seen",
        ["saw", "see"],
        "Eles viram esse filme duas vezes."
      ),
      duel("I have never ___ sushi.", "eaten", ["ate", "eat"], "Nunca comi sushi."),
      duel("She has ___ the book already.", "read", ["reading", "reads"], "Ela já leu o livro.")
    ],
    builds: [
      { sentence: "She has gone to work.", help: "Ela foi trabalhar." },
      { sentence: "I have written a long email.", help: "Escrevi um e-mail longo." },
      { sentence: "We have never seen snow.", help: "Nunca vimos neve." }
    ]
  },
  "en.perfect_time": {
    duels: [
      duel("I ___ to Paris two years ago.", "went", ["have gone"], "Fui a Paris há dois anos."),
      duel(
        "I have visited five countries ___.",
        "so far",
        ["ago", "yesterday"],
        "Até agora visitei cinco países."
      ),
      duel("She ___ me yesterday.", "called", ["has called"], "Ela me ligou ontem."),
      duel(
        "We have lived here ___ 2020.",
        "since",
        ["ago", "last year"],
        "Moramos aqui desde 2020."
      ),
      duel(
        "They ___ the house last year.",
        "bought",
        ["have bought"],
        "Eles compraram a casa no ano passado."
      ),
      duel("Have you finished ___?", "yet", ["yesterday", "ago"], "Você já terminou?")
    ],
    builds: [
      { sentence: "I saw her two days ago.", help: "Eu a vi há dois dias." },
      { sentence: "We have been here since Monday.", help: "Estamos aqui desde segunda." }
    ]
  },
  "en.past_tense": {
    duels: [
      duel("Yesterday I ___ a long email.", "wrote", ["write"], "Ontem escrevi um e-mail longo."),
      duel("Last week we ___ to the beach.", "went", ["go"], "Na semana passada fomos à praia."),
      duel(
        "She ___ a new phone on Monday.",
        "bought",
        ["buys", "buy"],
        "Na segunda ela comprou um celular novo."
      ),
      duel("I ___ the train this morning.", "took", ["take"], "Hoje de manhã peguei o trem."),
      duel(
        "He ___ me the truth last night.",
        "told",
        ["tells", "tell"],
        "Ontem à noite ele me contou a verdade."
      ),
      duel("We ___ pizza for dinner yesterday.", "ate", ["eat"], "Ontem jantamos pizza.")
    ],
    builds: [
      { sentence: "I wrote a letter yesterday.", help: "Ontem escrevi uma carta." },
      { sentence: "We went to the cinema last night.", help: "Ontem à noite fomos ao cinema." }
    ]
  },
  "en.was_were": {
    duels: [
      duel("She ___ very happy.", "was", ["were"], "Ela estava muito feliz."),
      duel("They ___ at home last night.", "were", ["was"], "Ontem à noite eles estavam em casa."),
      duel("I ___ tired after work.", "was", ["were"], "Eu estava cansado depois do trabalho."),
      duel("You ___ right!", "were", ["was"], "Você tinha razão!"),
      duel("The children ___ in the garden.", "were", ["was"], "As crianças estavam no jardim."),
      duel(
        "My brother ___ a student last year.",
        "was",
        ["were"],
        "No ano passado meu irmão era estudante."
      ),
      duel("We ___ late for the class.", "were", ["was"], "Chegamos atrasados à aula.")
    ],
    builds: [
      { sentence: "They were very happy.", help: "Eles estavam muito felizes." },
      { sentence: "I was a student last year.", help: "No ano passado eu era estudante." }
    ]
  },
  "en.be_agreement": {
    duels: [
      duel("I ___ a teacher.", "am", ["is", "are"], "Sou professor."),
      duel("They ___ tired.", "are", ["is", "am"], "Eles estão cansados."),
      duel("She ___ my sister.", "is", ["are", "am"], "Ela é minha irmã."),
      duel("We ___ from Brazil.", "are", ["is", "am"], "Somos do Brasil."),
      duel("It ___ cold today.", "is", ["are", "am"], "Hoje está frio."),
      duel("You ___ very kind.", "are", ["is", "am"], "Você é muito gentil.")
    ],
    builds: [
      { sentence: "We are from Brazil.", help: "Somos do Brasil." },
      { sentence: "She is my best friend.", help: "Ela é minha melhor amiga." }
    ]
  },
  "en.third_person_s": {
    duels: [
      duel("She ___ tennis on Sundays.", "plays", ["play"], "Ela joga tênis aos domingos."),
      duel("He ___ in a bank.", "works", ["work"], "Ele trabalha num banco."),
      duel(
        "My mother ___ coffee every morning.",
        "drinks",
        ["drink"],
        "Minha mãe toma café toda manhã."
      ),
      duel("It ___ a lot in April.", "rains", ["rain"], "Chove muito em abril."),
      duel("They ___ English at school.", "study", ["studies"], "Eles estudam inglês na escola."),
      duel(
        "Tom ___ to music every day.",
        "listens",
        ["listen"],
        "O Tom ouve música todos os dias."
      ),
      duel("She ___ TV at night.", "watches", ["watch"], "Ela assiste TV à noite.")
    ],
    builds: [
      { sentence: "He plays the guitar every day.", help: "Ele toca violão todos os dias." },
      { sentence: "She lives in London.", help: "Ela mora em Londres." }
    ]
  },
  "en.false_friend": {
    duels: [
      duel(
        "___ the door toward you to open it.",
        "Pull",
        ["Push"],
        "Puxe a porta na sua direção para abrir."
      ),
      duel("I ___ to travel next year.", "intend", ["pretend"], "Pretendo viajar no ano que vem."),
      duel(
        "My cousins and uncles are my ___.",
        "relatives",
        ["parents"],
        "Meus primos e tios são meus parentes."
      ),
      duel(
        "That man is very ___. He talks to his plants.",
        "strange",
        ["exquisite"],
        "Aquele homem é muito esquisito. Ele fala com as plantas."
      ),
      duel("I ___ live in São Paulo.", "currently", ["actually"], "Atualmente moro em São Paulo."),
      duel(
        "I bought a novel at the ___.",
        "bookstore",
        ["library"],
        "Comprei um romance na livraria."
      ),
      duel(
        "I watch movies with ___ in English.",
        "subtitles",
        ["legends"],
        "Assisto filmes com legendas em inglês."
      ),
      duel("What is the ___ of the party?", "date", ["data"], "Qual é a data da festa?")
    ],
    builds: [
      { sentence: "I intend to study tonight.", help: "Pretendo estudar hoje à noite." },
      { sentence: "Pull the door toward you.", help: "Puxe a porta na sua direção." }
    ]
  },
  "en.l1_leak": {
    duels: [
      duel("___ name is Lucas.", "My", ["Meu"], "Meu nome é Lucas."),
      duel("Coffee ___ milk, please.", "with", ["com"], "Café com leite, por favor."),
      duel("I am ___ tired.", "very", ["muito"], "Estou muito cansado."),
      duel("This is ___ brother.", "my", ["meu"], "Este é meu irmão."),
      duel("I do ___ eat meat.", "not", ["não"], "Eu não como carne."),
      duel("___ live in Rio.", "We", ["Nós"], "Nós moramos no Rio.")
    ],
    builds: [
      { sentence: "My name is Lucas.", help: "Meu nome é Lucas." },
      { sentence: "I like coffee with milk.", help: "Gosto de café com leite." }
    ]
  },
  "en.twice": {
    duels: [
      duel(
        "I have been to England ___.",
        "twice",
        ["two times"],
        "Já fui à Inglaterra duas vezes."
      ),
      duel(
        "I go to the gym ___ a week.",
        "twice",
        ["two times"],
        "Vou à academia duas vezes por semana."
      ),
      duel("I only saw him ___.", "once", ["one time"], "Só o vi uma vez."),
      duel("We meet ___ a month.", "once", ["one time"], "A gente se vê uma vez por mês.")
    ],
    builds: [
      { sentence: "I have been there twice.", help: "Já estive lá duas vezes." },
      { sentence: "We eat out once a week.", help: "Comemos fora uma vez por semana." }
    ]
  },
  "en.article": {
    duels: [
      duel("I am ___ teacher.", "a", ["(nada)"], "Sou professor."),
      duel("I like ___ music.", "(nada)", ["the"], "Gosto de música."),
      duel("She is ___ engineer.", "an", ["(nada)"], "Ela é engenheira."),
      duel("___ life is beautiful.", "(nada)", ["The"], "A vida é bela."),
      duel("He is ___ doctor.", "a", ["(nada)"], "Ele é médico."),
      duel("I play ___ guitar.", "the", ["(nada)"], "Toco violão.")
    ],
    builds: [
      { sentence: "I am a doctor.", help: "Sou médico." },
      { sentence: "I love music.", help: "Adoro música." }
    ]
  },
  "en.a_an": {
    duels: [
      duel("I eat ___ apple every day.", "an", ["a"], "Como uma maçã todo dia."),
      duel("She has ___ car.", "a", ["an"], "Ela tem um carro."),
      duel("It takes ___ hour.", "an", ["a"], "Leva uma hora."),
      duel(
        "He goes to ___ university in Spain.",
        "a",
        ["an"],
        "Ele estuda numa universidade na Espanha."
      ),
      duel("I need ___ umbrella.", "an", ["a"], "Preciso de um guarda-chuva."),
      duel("This is ___ easy question.", "an", ["a"], "Esta é uma pergunta fácil.")
    ],
    builds: [
      { sentence: "I have an orange and a banana.", help: "Tenho uma laranja e uma banana." },
      { sentence: "She is an English teacher.", help: "Ela é professora de inglês." }
    ]
  },
  "en.too": {
    duels: [
      duel(
        "— Nice to meet you. — Nice to meet you ___.",
        "too",
        ["also"],
        "— Prazer. — O prazer é meu."
      ),
      duel("— Have a nice day! — You ___!", "too", ["also"], "— Tenha um bom dia! — Você também!"),
      duel("— I love you. — I love you ___.", "too", ["also"], "— Te amo. — Também te amo."),
      duel("— I am hungry. — Me ___!", "too", ["also"], "— Estou com fome. — Eu também!")
    ],
    builds: [
      { sentence: "Nice to meet you too.", help: "O prazer é meu." },
      { sentence: "I love you too.", help: "Também te amo." }
    ]
  }
};
var PROBES9 = {
  // A1: o que primeiro escapa a quem fala português.
  basic: [
    {
      kind: "choice",
      pattern: "en.be_agreement",
      sentence: "They ___ tired.",
      answer: "are",
      wrong: ["is"],
      help: "Eles estão cansados."
    },
    {
      kind: "choice",
      pattern: "en.third_person_s",
      sentence: "She ___ tennis on Sundays.",
      answer: "plays",
      wrong: ["play"],
      help: "Ela joga tênis aos domingos."
    },
    {
      kind: "choice",
      pattern: "en.a_an",
      sentence: "I eat ___ apple every day.",
      answer: "an",
      wrong: ["a"],
      help: "Como uma maçã todo dia."
    },
    {
      kind: "choice",
      pattern: "en.false_friend",
      sentence: "___ the door toward you to open it.",
      answer: "Pull",
      wrong: ["Push"],
      help: "Puxe a porta na sua direção para abrir."
    },
    {
      kind: "choice",
      pattern: "en.too",
      sentence: "— Nice to meet you. — Nice to meet you ___.",
      answer: "too",
      wrong: ["also"],
      help: "— Prazer. — O prazer é meu."
    },
    { kind: "write", source: "Meu irmão é alto.", answer: "My brother is tall.", accepted: [] }
  ],
  // A2 em diante: tempos verbais e decalques.
  intermediate: [
    {
      kind: "choice",
      pattern: "en.was_were",
      sentence: "They ___ at home last night.",
      answer: "were",
      wrong: ["was"],
      help: "Ontem à noite eles estavam em casa."
    },
    {
      kind: "choice",
      pattern: "en.perfect_participle",
      sentence: "She has ___ to the supermarket.",
      answer: "gone",
      wrong: ["went", "go"],
      help: "Ela foi ao supermercado."
    },
    {
      kind: "choice",
      pattern: "en.perfect_time",
      sentence: "I ___ to Paris two years ago.",
      answer: "went",
      wrong: ["have gone"],
      help: "Fui a Paris há dois anos."
    },
    {
      kind: "choice",
      pattern: "en.twice",
      sentence: "I have been to England ___.",
      answer: "twice",
      wrong: ["two times"],
      help: "Já fui à Inglaterra duas vezes."
    },
    {
      kind: "choice",
      pattern: "en.false_friend",
      sentence: "I ___ to travel next year.",
      answer: "intend",
      wrong: ["pretend"],
      help: "Pretendo viajar no ano que vem."
    },
    {
      kind: "write",
      source: "Ontem escrevi um e-mail longo.",
      answer: "Yesterday I wrote a long email.",
      accepted: ["I wrote a long email yesterday."]
    }
  ]
};
registerCoachKit("en", "pt", { catalog: CATALOG9, short: SHORT9, drills: DRILLS9, probes: PROBES9 });

// shared/errorPatternCatalog.ts
function describePattern(s, course) {
  const copy = coachKit(course)?.catalog[s.pattern] ?? coachText(course.source).generic[s.pattern];
  return copy ? copy(s, course.target) : { title: coachText(course.source).fallbackTitle, explain: "" };
}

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
var CLASSIFIER_VERSION = "patterns.1.6.0";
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

// shared/shuffle.ts
function fnv1a(input) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function mulberry32(seed) {
  let a = fnv1a(seed);
  return () => {
    a = a + 1831565813 >>> 0;
    let t = a;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function shuffleOrderV1(n, seed) {
  if (!Number.isInteger(n) || n < 0) throw new Error(`shuffleOrderV1: n inválido (${n})`);
  const random = mulberry32(seed);
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

// shared/coachDiagnostic.ts
var diagnosticLevel = (cefr) => !cefr || cefr.toUpperCase().startsWith("A1") ? "basic" : "intermediate";
var BLANK2 = /_{2,}/;
var probesOf = (course, level) => coachKit(course)?.probes[level] ?? [];
function buildDiagnostic(course, level, seed) {
  const probes = probesOf(course, level);
  if (probes.length === 0) return null;
  const text = coachText(course.source);
  const exercises = probes.map((p, i) => {
    const common2 = {
      id: `coach-diag-${i}`,
      lessonId: null,
      position: i + 1,
      explanation: null,
      difficulty: 2,
      recommendedSeconds: 25,
      wordIds: []
    };
    if (p.kind === "choice") {
      const options = [p.answer, ...p.wrong];
      return {
        ...common2,
        type: "fill_blank",
        skill: "grammar",
        prompt: text.pick,
        payload: {
          type: "fill_blank",
          sentence: p.sentence,
          translation: p.help,
          options: shuffleOrderV1(options.length, `${seed}:${i}`).map((k) => options[k])
        },
        answer: p.answer,
        acceptedAnswers: []
      };
    }
    return {
      ...common2,
      type: "translate_write",
      skill: "translation",
      prompt: text.writeIn(course.target),
      payload: { type: "translate_write", source: p.source },
      answer: p.answer,
      acceptedAnswers: p.accepted
    };
  });
  return {
    course,
    level,
    exercises,
    sentences: probes.map((p) => p.kind === "choice" ? p.sentence : p.answer)
  };
}
function diagnosticPatterns(plan, answers, limit = 3) {
  const probes = probesOf(plan.course, plan.level);
  const classifications = [];
  for (const a of answers) {
    if (a.correct) continue;
    const i = plan.exercises.findIndex((e) => e.id === a.exerciseId);
    const probe = probes[i];
    if (!probe) continue;
    if (probe.kind === "choice") {
      if (a.response.kind !== "option") continue;
      const chosen = a.response.value;
      classifications.push({
        tags: [
          {
            pattern: probe.pattern,
            given: chosen,
            expected: probe.answer,
            pair: [chosen, probe.answer],
            confidence: "high"
          }
        ],
        givenText: probe.sentence.replace(BLANK2, chosen),
        expectedText: probe.sentence.replace(BLANK2, probe.answer),
        context: { exerciseType: "fill_blank", stimulus: probe.sentence, accepted: [probe.answer] }
      });
    } else {
      classifications.push(
        classifyError({
          target: plan.course.target,
          source: plan.course.source,
          type: "translate_write",
          stimulus: probe.source,
          expected: probe.answer,
          accepted: probe.accepted,
          response: a.response
        })
      );
    }
  }
  return summarizePatterns(classifications).slice(0, limit).map((s) => {
    const copy = describePattern(s, plan.course);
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
}

// shared/homophones.ts
var GROUPS = {
  en: `meet meat|buy by bye|see sea|two too to|four for|write right|know no|here hear|their there they're|
    son sun|one won|eight ate|our hour are|week weak|eye i|read red reed|wear where ware|whole hole|new knew|
    flour flower|wait weight|mail male|sale sail|tail tale|piece peace|plane plain|wood would|brake break|be bee|
    blue blew|aunt ant|dear deer|steak stake|cell sell|cent sent scent|board bored|road rode|rose rows|
    course coarse|hi high|pair pear|bear bare|hair hare|fair fare|heal heel he'll|stairs stares|
    weather whether|which witch|allowed aloud|past passed|guest guessed|missed mist|made maid|main mane|
    night knight|not knot|nose knows|pause paws|poor pour|principal principle|rain reign|root route|sweet suite|
    threw through|tide tied|toe tow|waist waste|war wore|way weigh|whose who's|your you're|its it's|
    cereal serial|check cheque|die dye|fur fir|hey hay|in inn|led lead|loan lone|morning mourning|none nun|
    or oar|pain pane|peak peek|pole poll|pray prey|profit prophet|ring wring|role roll|scene seen|seam seem|
    shoe shoo|sight site cite|sole soul|some sum|stationary stationery|steal steel|tea tee|team teem|
    vary very|wrap rap|wrote rote|council counsel|desert dessert|feat feet|find fined|great grate|
    heard herd|him hymn|medal meddle metal|been bean|beat beet|berry bury|birth berth|chord cord|flew flu|
    hall haul|higher hire|mussel muscle|pale pail|patience patients|raise rays|real reel|sauce source|
    sew so|soar sore|then than|time thyme|wine whine|we wee|we'll wheel|jeans genes|draft draught|
    complement compliment|bold bowled|cue queue|floor flaw|key quay|ceiling sealing|throne thrown|
    vein vain|side sighed|wail whale|affect effect|accept except|lie lye|lesson lessen|tire tyre`,
  es: `que qué|el él|tu tú|mi mí|si sí|te té|se sé|de dé|mas más|como cómo|cuando cuándo|donde dónde|
    quien quién|cual cuál|solo sólo|aun aún|hola ola|casa caza|cocer coser|tubo tuvo|vaca baca|haya halla|
    valla vaya|rayar rallar|cien sien|ciento siento|vez ves|voz vos|hecho echo|a ha ah|e he eh|o oh|hacia asia|
    bello vello|botar votar|barón varón|cima sima|abría habría|asta hasta|abrir habrir|hierba hierva|
    pozo poso|taza tasa|cerrar serrar|segar cegar|cesto sexto|ciervo siervo|revelar rebelar|calló cayó|
    pollo poyo|bienes vienes|grabar gravar|zumo sumo|maza masa|losa loza|desecho deshecho|errar herrar`,
  fr: `à a as|ou où|et est ai|ce se|ces ses c'est s'est sais sait|son sont|on ont|sa ça|la là|du dû|
    mer mère maire|père paire perd|vert verre vers ver|cent sans sang sent|dent dans dents d'en|temps tant tend|
    eau eaux haut au aux os oh|mot mots maux|peau pot|sot seau saut|beau beaux bot|toi toit|moi mois|
    foi fois foie|voix voit voie|soi soit soie|noix noie|doigt dois doit|roi rois|poids pois|fin faim|
    pain pin peint|vin vingt vain|main mains|bain bains|nom non|ton thon|don dont donc|pont ponds|
    compte conte comte|cour cours court|cou coup coût|tout tous toux|où houx|roue roux|boue bout|
    sel selle celle|cet cette sept set|quel quelle quels quelles|balle bal|cher chère chair|port porc pore|
    mur mûr|sur sûr|près prêt|très trait|mai mais mets met|lait laid les|quai qu'est|été étais était|
    en an|quand qu'en camp|champ chant|tante tente|signe cygne|date datte|encre ancre|faire fer|reine renne|
    cœur chœur|amande amende|auteur hauteur|hôtel autel|il ils île|elle elles aile ailes|si s'y six scie|
    ni nid n'y|lit lis lie|pris prix|mis mie|qui qu'il|plus plu|vu vue|nu nue|rue rues|dé des dès|
    clé clef|marché marcher|aller allé allée|jouer joué jouet|manger mangé|parler parlé|dîner dîné|
    déjeuner déjeuné|goûter goûté|entrée entrer entré|arrivée arriver arrivé|heure heures|fil fils|
    sale salle|pâte patte|tache tâche|mal malle mâle|pose pause|saint sain sein|ça sa|peu peux peut|
    deux d'eux|jeu jeux je|ail aïe|œuf œufs|leur leurs|air aire ère|voir voire|j'irai j'irais|
    un hein|vent vend|lent l'an|plan plant|rang rend|banc bans|grand grands|petit petits|chaud show|
    faut faux|trop trot|tôt taux|dos do|gros gras|numéro numéros|poli police polis|surprise surpris|noël noëls`,
  it: `anno hanno|a ha ah|o ho oh|ai hai ahi|e è eh|la là|si sì|da dà|ne né|se sé|li lì|te tè|di dì|lago l'ago|
    lungo l'ungo|d'oro doro|c'è ce|l'oro loro|luna l'una|letto l'etto|leva l'eva`,
  pt: `há a à ah|e é|o oh|mal mau|cela sela|cesta sexta|conserto concerto|acento assento|sem cem|
    sessão seção cessão|houve ouve|hora ora|trás traz|mas mais más|vês vez|nós noz|cozer coser|
    viagem viajem|passo paço|caçar cassar|voz vós|alto auto|calda cauda|soar suar|mel meu|sol sou|vou voo|
    bolsa bouça|cinto sinto|cento sento|cheque xeque|chá xá|acender ascender|cozinha cosinha|sexto cesto|
    comprimento cumprimento|por pôr|para pára|censo senso`,
  de: `meer mehr|seit seid|das dass|wal wahl|viel fiel|statt stadt|ist isst|wieder wider|lehre leere|
    rad rat|uhr ur|man mann|lied lid|saite seite|war wahr|bund bunt|tot tod|leib laib|sie sieh|ihr ihre|
    essen esse|ende ente|hängst hengst|nähme name|mal mahl|malen mahlen|waise weise|ware wahre|
    arm arme|fast fasst|hast hasst|küste küsste|lerche lärche|miene mine|moor mohr|mitte miete|
    rede räte|reh ree|ob opp|heute häute|wende wände|werden werten|bis biss|den denn|wen wenn|stil stiel`,
  zh: `他 她 它|的 得 地|在 再|做 坐 作|是 试 事 市|比 笔|尝 长 常|就 旧|完 玩|晚 碗|下 吓 夏|月 越|药 要|
    要是 钥匙|到 道|有 友|五 午|九 久|十 时 石|新 心|钱 前|书 输|话 画|张 章|座 做|以 已|公式 公事|
    会议 会意|权利 权力|报复 抱负|形式 形势|树 数 束|进 近|里 理 礼 李|油 游 由|带 戴 代`,
  ja: `え へ|かぜ 風邪|来ます 着ます きます|に 二|さん 三|は わ|を お|ご 五|いち 一|し 四|はな 花 鼻|
    はし 橋 箸|あめ 雨 飴|かみ 紙 髪 神|いま 今 居間|あつい 暑い 熱い 厚い|はやい 早い 速い|
    き 木 気|ひ 日 火|かう 買う 飼う|きる 切る 着る|みる 見る 診る|きく 聞く 聴く 菊|せき 席 咳|はち ハチ 八|くも クモ 雲|さい サイ|雇う 野党`
};
var clean = (s) => s.normalize("NFC").toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.,;:!?¿¡…。，、？！]/g, " ").replace(/\s+/g, " ").trim();
var index = new Map(
  Object.entries(GROUPS).map(([language, text]) => {
    const words2 = /* @__PURE__ */ new Map();
    text.split("|").forEach((group, i) => {
      for (const w of group.trim().split(/\s+/)) {
        const key = clean(w);
        words2.set(key, (words2.get(key) ?? /* @__PURE__ */ new Set()).add(i));
      }
    });
    return [language, words2];
  })
);
function soundsAlike(language, a, b) {
  const x = clean(a);
  const y = clean(b);
  if (x === y) return true;
  const words2 = index.get(language);
  const left = x.split(" ");
  const right = y.split(" ");
  if (!words2 || left.length !== right.length) return false;
  return left.every((w, i) => {
    const other = right[i];
    if (w === other) return true;
    const groups = words2.get(w);
    const theirs = words2.get(other);
    return Boolean(groups && theirs && [...groups].some((g) => theirs.has(g)));
  });
}

// shared/coachSession.ts
var COACH_PATTERN_SESSION = 12;
var COACH_MIN_PATTERN_SESSION = 8;
var MAX_PATTERNS = 3;
var QUOTAS = [5, 4, 3];
var RANKED_IN_SESSION = 4;
var RANKED_KEY = "ranked";
function shortLabel(p, kit, text) {
  const short = kit?.short[p.pattern] ?? text.short[p.pattern];
  if (short) return short;
  if (p.pair) return `${p.pair[0]} / ${p.pair[1]}`;
  return text.yourPattern;
}
function shuffled(items, seed) {
  return shuffleOrderV1(items.length, seed).map((i) => items[i]);
}
var norm = (s) => s.toLowerCase().replace(/[.,!?¿¡;:]/g, "").replace(/\s+/g, " ").trim();
var wordCount = (s) => norm(s).split(" ").filter(Boolean).length;
function base(id, explanation) {
  return {
    id,
    lessonId: null,
    position: 0,
    acceptedAnswers: [],
    explanation: explanation || null,
    difficulty: 2,
    recommendedSeconds: 25,
    wordIds: []
  };
}
var clip = (s, max = 32) => s.length > max ? `${s.slice(0, max - 1)}…` : s;
function fixExercise(p, id, target, text) {
  if (["vocab_meaning", "sound_alike"].includes(p.pattern)) return [];
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const ex of p.examples) {
    const ctx = ex.context;
    const given = ex.givenText.trim();
    const expected = ex.expectedText.trim();
    if (!ctx?.stimulus || !given || !expected || norm(given) === norm(expected)) continue;
    if (seen.has(norm(ctx.stimulus))) continue;
    const accepted = ctx.accepted.filter((a) => a !== expected);
    const fixId = `${id}-fix-${out.length}`;
    let built = null;
    if (ctx.exerciseType === "short_answer") {
      built = {
        kind: "error",
        badge: text.badgeError,
        exercise: {
          ...base(fixId, p.explain),
          type: "short_answer",
          skill: "grammar",
          prompt: text.answerIn(target),
          payload: {
            type: "short_answer",
            question: ctx.stimulus,
            translation: text.youAnswered(given)
          },
          answer: expected,
          acceptedAnswers: accepted
        }
      };
    } else if (ctx.exerciseType === "translate_write") {
      built = {
        kind: "error",
        badge: text.badgeBefore(clip(given)),
        exercise: {
          ...base(fixId, p.explain),
          type: "translate_write",
          skill: "grammar",
          prompt: text.writeFixIn(target),
          payload: { type: "translate_write", source: ctx.stimulus },
          answer: expected,
          acceptedAnswers: accepted
        }
      };
    } else if (ctx.exerciseType === "fill_blank" && ex.given && ex.expected && ex.given !== ex.expected) {
      built = {
        kind: "error",
        badge: text.badgeChose(clip(ex.given, 20)),
        exercise: {
          ...base(fixId, p.explain),
          type: "fill_blank",
          skill: "grammar",
          prompt: text.pick,
          payload: {
            type: "fill_blank",
            sentence: ctx.stimulus,
            translation: "",
            options: [ex.expected, ex.given]
          },
          answer: ex.expected
        }
      };
    }
    if (!built) continue;
    seen.add(norm(ctx.stimulus));
    out.push(built);
    if (out.length === 2) break;
  }
  return out;
}
function duelExercise(duel2, id, explain, seed, text) {
  return {
    kind: "pattern",
    exercise: {
      ...base(id, explain),
      type: "fill_blank",
      skill: "grammar",
      prompt: text.pick,
      payload: {
        type: "fill_blank",
        sentence: duel2.sentence,
        translation: duel2.help,
        options: shuffled(duel2.options, `${seed}:${id}`)
      },
      answer: duel2.answer
    }
  };
}
function buildExercise(build, id, explain, seed, text) {
  const tokens = build.sentence.replace(/[.,!?。？！，、]/g, "").split(/\s+/).filter(Boolean);
  return {
    kind: "pattern",
    exercise: {
      ...base(id, explain),
      type: "order_words",
      skill: "sentence_building",
      prompt: text.build,
      payload: {
        type: "order_words",
        tokens: shuffled(tokens, `${seed}:${id}`),
        translation: build.help
      },
      // Chino: la frase se escribe con espacios entre fichas y la respuesta va sin ellos.
      answer: joinHan(build.sentence),
      acceptedAnswers: (build.accepted ?? []).map(joinHan)
    }
  };
}
function joinHan(sentence) {
  return sentence.replace(
    /\s+/g,
    (space, at, all) => HAN.test(all[at - 1] ?? "") || HAN.test(all[at + space.length] ?? "") ? "" : space
  );
}
var escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function personalExercises(p, id, seed, text) {
  const ex = p.examples[0];
  if (!ex) return [];
  if ((p.pattern === "confusion" || p.pattern === "sound_alike") && ex.given && ex.expected) {
    const han = HAN.test(ex.expected);
    const re = han ? new RegExp(escape(ex.expected), "u") : new RegExp(`(?<!\\p{L})${escape(ex.expected)}(?!\\p{L})`, "iu");
    const match = ex.expectedText.match(re);
    const long = han ? [...ex.expectedText].filter((c) => HAN.test(c)).length >= 2 : wordCount(ex.expectedText) >= 2;
    if (match && long) {
      return [
        duelExercise(
          {
            sentence: ex.expectedText.replace(re, "___"),
            answer: match[0],
            options: [match[0], ex.given],
            help: ""
          },
          `${id}-own`,
          p.explain,
          seed,
          text
        )
      ];
    }
    return [];
  }
  if (p.pattern === "vocab_meaning" && p.pair) {
    const [word, chosen] = p.pair;
    const right = ex.expected;
    if (!word || !right || right === chosen) return [];
    return [
      {
        kind: "error",
        exercise: {
          ...base(`${id}-meaning`, p.explain),
          type: "translation_choice",
          skill: "vocabulary",
          prompt: text.meaning(word),
          payload: {
            type: "translation_choice",
            word,
            options: shuffled([right, chosen], `${seed}:${id}`)
          },
          answer: right
        }
      }
    ];
  }
  if (p.pattern === "spelling" && ex.given && ex.expected && /^[\p{L}'-]+$/u.test(ex.expected)) {
    const w = ex.expected;
    const masked = w.split("").map((c, i) => i > 0 && i < w.length - 1 && (ex.given[i] !== c || i % 2 === 1) ? "_" : c).join("");
    return [
      {
        kind: "error",
        exercise: {
          ...base(`${id}-spell`, p.explain),
          type: "complete_word",
          skill: "vocabulary",
          prompt: text.spell,
          payload: { type: "complete_word", masked, hint: text.spellHint(ex.given) },
          answer: w
        }
      }
    ];
  }
  return [];
}
function patternExercises(p, index2, seed, exclude, course, kit, text, extra = null) {
  const id = `coach-${index2}`;
  const fix = fixExercise(p, id, course.target, text);
  const own = personalExercises(p, id, seed, text);
  const bank = kit?.drills[p.pattern] ?? extra;
  const duels = shuffled(
    (bank?.duels ?? []).filter((x) => !exclude.has(norm(x.sentence))),
    `${seed}:${p.key}:duels`
  ).map((x, i) => duelExercise(x, `${id}-duel-${i}`, p.explain, seed, text));
  const builds = shuffled(bank?.builds ?? [], `${seed}:${p.key}:builds`).map(
    (x, i) => buildExercise(x, `${id}-build-${i}`, p.explain, seed, text)
  );
  return [
    ...fix,
    ...own,
    ...duels.slice(0, 2),
    ...builds.slice(0, 1),
    ...duels.slice(2),
    ...builds.slice(1)
  ];
}
var answerSide = (kind) => kind === "picture" ? "target" : kind === "sentence" ? "sentence" : "support";
function rankedExercises(mistakes, seed, text, max = RANKED_IN_SESSION, fill = [], complete = false, language = "") {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const m of mistakes) {
    if (out.length >= max) break;
    const key = `${m.kind}:${norm(m.prompt)}`;
    if (seen.has(key) || !m.prompt.trim() || !m.expected.trim()) continue;
    const id = `coach-ranked-${out.length}`;
    const badge = text.badgeRanked(m.opponent);
    let exercise = null;
    if (m.kind === "sentence") {
      const tokens = m.expected.replace(/[.,!?。？！，、]/g, "").split(/\s+/).filter(Boolean);
      if (tokens.length >= 2) {
        exercise = {
          ...base(id, ""),
          type: "order_words",
          skill: "sentence_building",
          prompt: text.build,
          payload: {
            type: "order_words",
            tokens: shuffled(tokens, `${seed}:${id}`),
            translation: m.prompt
          },
          answer: joinHan(m.expected),
          acceptedAnswers: m.accepted ?? []
        };
      }
    } else {
      const side = answerSide(m.kind);
      const options = [];
      const add = (o) => {
        const v = o?.trim();
        if (v && !options.some((x) => norm(x) === norm(v))) options.push(v);
      };
      add(m.expected);
      add(m.given);
      for (const other of shuffled(mistakes, `${seed}:${id}:others`)) {
        if (options.length >= 4) break;
        if (other === m || answerSide(other.kind) !== side) continue;
        if (m.kind === "audio" && soundsAlike(language, m.prompt, other.prompt)) continue;
        add(other.expected);
      }
      const short = options.length < (complete ? 4 : 2) && side !== "sentence";
      for (const w of !short ? [] : complete ? shuffled(fill, `${seed}:${id}:fill`) : fill) {
        if (options.length >= (complete ? 4 : 3)) break;
        if (norm(w.text) === norm(m.prompt) || norm(w.translation) === norm(m.expected)) continue;
        if (m.kind === "audio" && soundsAlike(language, m.prompt, w.text)) continue;
        if (complete && /[(（]/.test(w.translation)) continue;
        add(side === "target" ? w.text : w.translation);
      }
      if (options.length >= 2) {
        const shuffledOptions = shuffled(options, `${seed}:${id}:options`);
        if (m.kind === "picture") {
          exercise = {
            ...base(id, ""),
            type: "image_choice",
            skill: "vocabulary",
            prompt: text.sayIt,
            payload: { type: "image_choice", emoji: m.prompt, options: shuffledOptions },
            answer: m.expected.trim()
          };
        } else if (m.kind === "audio") {
          exercise = {
            ...base(id, ""),
            type: "listen_choice",
            skill: "listening",
            prompt: text.hear,
            payload: { type: "listen_choice", audioText: m.prompt, options: shuffledOptions },
            answer: m.expected.trim()
          };
        } else {
          exercise = {
            ...base(id, ""),
            type: "translation_choice",
            skill: "vocabulary",
            prompt: text.meaning(m.prompt),
            payload: { type: "translation_choice", word: m.prompt, options: shuffledOptions },
            answer: m.expected.trim()
          };
        }
      }
    }
    if (!exercise) continue;
    seen.add(key);
    out.push({ exercise, mistakeId: m.id, badge });
  }
  return out;
}
function buildCoachSession(patterns, seed, options) {
  const { course } = options;
  const kit = coachKit(course);
  const text = coachText(course.source);
  const total0 = options.size ?? COACH_PATTERN_SESSION;
  const ranked = rankedExercises(
    options.ranked ?? [],
    seed,
    text,
    RANKED_IN_SESSION,
    options.fill,
    false,
    options.course.target
  );
  const size = Math.max(0, total0 - ranked.length);
  const exclude = new Set((options.exclude ?? []).map(norm));
  const pools = patterns.map((p, i) => ({
    pattern: p,
    items: patternExercises(p, i, seed, exclude, course, kit, text)
  })).filter((x) => x.items.length > 0).slice(0, MAX_PATTERNS);
  const taken = pools.map((x, i) => x.items.slice(0, QUOTAS[i] ?? 2));
  let total = taken.reduce((n, t) => n + t.length, 0);
  for (let round = 0; total < size && round < size; round++) {
    let added = false;
    pools.forEach((x, i) => {
      if (total >= size) return;
      const next = x.items[taken[i].length];
      if (next) {
        taken[i].push(next);
        total++;
        added = true;
      }
    });
    if (!added) break;
  }
  const exercises = [];
  const patternOf2 = {};
  const badges = {};
  const rankedOf2 = {};
  for (const r of ranked) {
    exercises.push({ ...r.exercise, position: exercises.length + 1 });
    patternOf2[r.exercise.id] = RANKED_KEY;
    rankedOf2[r.exercise.id] = r.mistakeId;
    badges[r.exercise.id] = { kind: "ranked", label: r.badge };
  }
  const limit = exercises.length + size;
  taken.forEach((list, i) => {
    const p = pools[i].pattern;
    for (const { exercise, kind, badge } of list) {
      if (exercises.length >= limit) break;
      exercises.push({ ...exercise, position: exercises.length + 1 });
      patternOf2[exercise.id] = p.key;
      badges[exercise.id] = {
        kind,
        label: badge ?? (kind === "error" ? text.badgeError : `⚔️ ${shortLabel(p, kit, text)}`)
      };
    }
  });
  return {
    patterns: pools.map((x) => x.pattern),
    exercises,
    patternOf: patternOf2,
    badges,
    rankedOf: rankedOf2,
    rankedTitle: text.rankedTitle
  };
}
var isFixExercise = (e) => /-fix-\d+$/.test(e.id);
var isBankExercise = (e) => /-(duel|build)-\d+$/.test(e.id);
function coachItemKey(e) {
  const p = e.payload;
  const text = p.type === "fill_blank" ? p.sentence.replace(/_{2,}/, e.answer) : p.type === "short_answer" ? `${p.question} ${e.answer}` : p.type === "translation_choice" ? p.word : e.answer;
  return `${p.type}:${norm(text)}`.slice(0, 400);
}

// shared/plus.ts
var COACH = {
  sessionSize: 12,
  /** Mínimo de ejercicios para ofrecer una sesión (con menos, el Coach pide practicar más). */
  minSession: 10,
  /** Áreas débiles que trabaja una sesión (y que muestra el plan de mejora). */
  maxAreas: 3,
  /** Una sesión gasta una de las gratis sólo con estos ejercicios o más; con menos es corta y gratis. */
  chargeMin: 8,
  /** Ejercicios respondidos para que una sesión sume el día de racha. */
  streakMin: 5
};

// shared/coachStart.ts
var battleTopicKey = (battleId) => `ranked:${battleId}`;
function classifyRanked(row, course) {
  if (!PATTERN_COURSES.includes(courseKey(course)) || !row.given) return [];
  const common2 = { target: course.target, source: course.source, accepted: [] };
  if (row.kind === "sentence") {
    return classifyError({
      ...common2,
      type: "order_words",
      stimulus: row.prompt,
      expected: row.expected,
      response: { kind: "tokens", value: row.given.split(/\s+/).filter(Boolean) }
    }).tags;
  }
  const [given, expected] = row.kind === "picture" ? [row.given, row.expected] : [row.given_word, row.prompt];
  if (!given || given.trim().toLowerCase() === expected.trim().toLowerCase()) return [];
  return classifyError({
    ...common2,
    type: "image_choice",
    stimulus: null,
    expected,
    response: { kind: "option", value: given }
  }).tags;
}
function topicsOf(plan, ranked, own) {
  const topicOf = {};
  const topics = {};
  const items = {};
  const byId = new Map(ranked.map((m) => [m.id, m]));
  for (const exercise of plan.exercises) {
    const { id } = exercise;
    const mistake = plan.rankedOf[id] === void 0 ? void 0 : byId.get(plan.rankedOf[id]);
    if (mistake) {
      const tag = parseTags(mistake.tags)[0];
      const key = tag ? topicKeyOf(tag) : battleTopicKey(mistake.battle_id);
      topicOf[id] = key;
      items[id] = { key: `${mistake.kind}:${mistake.item_id}`, origin: "ranked" };
      topics[key] ??= tag ? {
        pattern: tag.pattern,
        pair: tag.pair ?? null,
        example: { given: tag.given, expected: tag.expected }
      } : { battle_id: mistake.battle_id, opponent: mistake.opponent };
      continue;
    }
    const pattern = plan.patterns.find((p) => p.key === plan.patternOf[id]);
    if (!pattern) continue;
    const example = pattern.examples[0];
    topicOf[id] = pattern.key;
    items[id] = {
      key: coachItemKey(exercise),
      origin: own.has(pattern.key) && !isBankExercise(exercise) ? "lesson" : "coach"
    };
    topics[pattern.key] ??= {
      pattern: pattern.pattern,
      pair: pattern.pair,
      example: example ? { given: example.given, expected: example.expected } : null
    };
  }
  return { topicOf, topics, items };
}
var mistakeOf = ({ id, kind, prompt, expected, given, opponent, times }) => ({
  id,
  kind,
  prompt,
  expected,
  given,
  opponent,
  times
});
function rankedPlan(rows, seed, course, fill) {
  const text = coachText(course.source);
  const built = rankedExercises(
    rows,
    seed,
    text,
    COACH_PATTERN_SESSION,
    fill,
    false,
    course.target
  );
  return {
    patterns: [],
    exercises: built.map((b, i) => ({ ...b.exercise, position: i + 1 })),
    patternOf: {},
    badges: Object.fromEntries(
      built.map((b) => [b.exercise.id, { label: b.badge, kind: "ranked" }])
    ),
    rankedOf: Object.fromEntries(built.map((b) => [b.exercise.id, b.mistakeId])),
    rankedTitle: text.rankedTitle
  };
}
var CoachStartError = class extends Error {
  constructor(code, status) {
    super(code);
    this.code = code;
    this.status = status;
  }
  code;
  status;
};
var RANKED_PENDING_LIMIT = 100;
var MAX_DIAGNOSTIC = 10;
function parseDiagnostic(raw) {
  if (raw === void 0 || raw === null) return null;
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > MAX_DIAGNOSTIC) {
    throw new CoachStartError("invalid_request", 400);
  }
  return raw.map((a) => {
    const response = parseAnswer(a?.response);
    if (typeof a?.exerciseId !== "string" || typeof a.correct !== "boolean" || !response) {
      throw new CoachStartError("invalid_request", 400);
    }
    return { exerciseId: a.exerciseId, correct: a.correct, response };
  });
}
async function startCoachSession(db, userId, request, loadPatterns) {
  const { sessionId, kind } = request;
  const answers = kind === "patterns" ? parseDiagnostic(request.diagnostic) : null;
  const ctx = await db("coach_start_context", {
    p_user: userId,
    p_session_id: sessionId,
    p_kind: kind
  });
  if (ctx.open) {
    const { session_id, free, payload: payload2 } = ctx.open;
    return { ...payload2, session_id, free, reused: true };
  }
  const course = { target: ctx.target_language, source: ctx.source_language };
  const exhausted = !ctx.plus && ctx.trial_remaining === 0;
  let patterns = [];
  if (kind === "patterns") {
    const loaded = await loadPatterns();
    if (!loaded.supported) throw new CoachStartError("course_unsupported", 409);
    patterns = loaded.patterns.slice(0, 3);
  }
  const own = new Set(patterns.map((p) => p.key));
  const { rows, fill } = await rankedOf(db, userId, course);
  if (kind === "ranked") {
    rows.sort(
      (a, b) => b.times - a.times || b.created_at.localeCompare(a.created_at) || a.id - b.id
    );
  }
  const diagnostic = kind === "patterns" ? buildDiagnostic(course, diagnosticLevel(request.level), sessionId) : null;
  if (diagnostic && answers) {
    const base2 = patterns;
    const found = diagnosticPatterns(diagnostic, answers);
    patterns = [...base2, ...found.filter((f) => !base2.some((b) => b.key === f.key))].slice(0, 3);
  }
  const build = (ranked) => {
    const seen = /* @__PURE__ */ new Set();
    const mistakes = ranked.filter((m) => {
      const key = `${m.kind}:${m.item_id}`;
      return !seen.has(key) && seen.add(key);
    }).slice(0, COACH_PATTERN_SESSION).map(mistakeOf);
    const plan = kind === "ranked" ? rankedPlan(mistakes, sessionId, course, fill) : buildCoachSession(patterns, sessionId, {
      course,
      ranked: mistakes,
      fill,
      exclude: answers && diagnostic ? diagnostic.sentences : []
    });
    const used = new Set(Object.values(plan.rankedOf));
    return {
      ...plan,
      ...topicsOf(plan, ranked, own),
      phase: "session",
      course,
      mistakes: kind === "ranked" ? mistakes.filter((m) => used.has(m.id)) : []
    };
  };
  let payload = build(rows);
  const charged = payload.exercises.length >= COACH.chargeMin;
  if (kind === "patterns" && !answers && (!charged || patterns.length === 0)) {
    if (!exhausted && diagnostic) {
      return { phase: "diagnostic", session_id: sessionId, plan: diagnostic, base: patterns };
    }
  }
  if (!charged && !ctx.plus) payload = build(rows.filter((r) => r.visible));
  if (payload.exercises.length === 0) {
    if (kind === "ranked") return { phase: rows.length > 0 && !ctx.plus ? "locked" : "empty" };
    if (exhausted && !answers) throw new CoachStartError("coach_trial_exhausted", 403);
    payload = { ...payload, phase: "clean" };
  }
  const started = await db("coach_start_session", {
    p_user: userId,
    p_session_id: sessionId,
    p_kind: kind,
    p_lang: course.target,
    p_source: course.source,
    p_diagnostic: answers?.length ?? 0,
    p_payload: payload
  });
  return {
    ...started.payload,
    session_id: started.session_id,
    free: started.free,
    reused: started.reused
  };
}
async function classifyPendingRanked(db, userId, course) {
  const where = { p_user: userId, p_source: course.source };
  try {
    const pending2 = await db("coach_pending_ranked", {
      ...where,
      p_lang: course.target,
      p_version: CLASSIFIER_VERSION,
      p_limit: RANKED_PENDING_LIMIT
    });
    if (pending2.length > 0) {
      await db("coach_save_ranked_topics", {
        ...where,
        p_version: CLASSIFIER_VERSION,
        // Con la clave del tema: la base la necesita para agrupar (coach_save_items).
        p_rows: pending2.map((r) => ({
          id: r.id,
          tags: classifyRanked(r, course).map((t) => ({ ...t, key: topicKeyOf(t) }))
        }))
      });
    }
  } catch (e) {
    console.error("coach-patterns: temas de Ranked:", e instanceof Error ? e.message : e);
  }
}
async function rankedOf(db, userId, course) {
  await classifyPendingRanked(db, userId, course);
  const found = await db("coach_ranked_candidates", {
    p_user: userId,
    p_source: course.source,
    p_lang: course.target
  });
  return found;
}

// shared/coachPairs.ts
var PAIR_PATTERNS = /* @__PURE__ */ new Set([
  "confusion",
  "sound_alike",
  "vocab_meaning"
]);
var plain = (s) => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/[¿?¡!.,;:«»"“”]/g, " ").replace(/\s+/g, " ").trim();
var bare = (s) => s.replace(
  /^(?:(?:the|an?|to|el|la|los|las|una?|le|les|une|il|lo|gli|i|uno|os?|as?|um|uma)\s+|[ld]['’])(?=\S)/iu,
  ""
);
var escape2 = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
var wordIn = (word, flags = "iu") => HAN.test(word) ? new RegExp(escape2(word), flags) : new RegExp(`(?<![\\p{L}'’])${escape2(word)}(?![\\p{L}'’])`, flags);
var meaningsOf = (raw) => [
  ...new Set(
    raw.flatMap((m) => m.replace(/\([^)]*\)/g, "").split(/[/,;]/)).map(plain).filter(Boolean)
  )
];
function sidesOf(pattern, pair, data) {
  const words2 = data.words.map((w) => ({
    text: bare(w.text),
    meanings: meaningsOf(w.meanings).map(bare)
  }));
  const byText = (t) => {
    const same5 = words2.filter((w) => plain(bare(w.text)) === plain(bare(t)));
    return same5[0] ? { text: same5[0].text, meanings: [...new Set(same5.flatMap((w) => w.meanings))] } : null;
  };
  if (pattern === "vocab_meaning") {
    const [word, chosen] = pair;
    const meaning = bare(meaningsOf([chosen])[0] ?? "");
    const other = words2.find((w) => plain(w.text) !== plain(word) && w.meanings.includes(meaning));
    return [byText(word), other ? byText(other.text) : null];
  }
  return [byText(pair[1]), byText(pair[0])];
}
function pairDrills(pattern, pair, data) {
  if (!pair || !data || !PAIR_PATTERNS.has(pattern)) return null;
  const [right, wrong] = sidesOf(pattern, pair, data);
  if (!right || !wrong || right.meanings.some((m) => wrong.meanings.includes(m))) return null;
  const seen = /* @__PURE__ */ new Set();
  const make = (answer, other) => {
    const says = (list, translation) => list.some((m) => wordIn(m).test(translation));
    return data.phrases.flatMap(({ text, translation }) => {
      const found = [...text.matchAll(wordIn(answer.text, "giu"))];
      const help = plain(translation);
      if (found.length !== 1 || text.includes("=") || seen.has(plain(text)) || plain(text) === plain(answer.text) || wordIn(other.text).test(text) || !says(answer.meanings, help) || says(other.meanings, help))
        return [];
      seen.add(plain(text));
      const [match] = found[0];
      const upper = match[0] !== match[0].toLowerCase();
      const trap = upper ? other.text[0].toUpperCase() + other.text.slice(1) : other.text;
      return [duel(text.replace(wordIn(answer.text), "___"), match, [trap], translation)];
    });
  };
  const [a, b] = [make(right, wrong), make(wrong, right)];
  const duels = [];
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (a[i]) duels.push(a[i]);
    if (b[i]) duels.push(b[i]);
  }
  return duels.length > 0 ? { duels: duels.slice(0, 24), builds: [] } : null;
}

// shared/coachRound.ts
var ROUND_WORDS = 24;
var ROUND_MIN_WORDS = 6;
function wordIn2(e, id) {
  const p = e.payload;
  const text = p.type === "translation_choice" ? p.word : p.type === "listen_choice" ? p.audioText : null;
  return text && norm(text) !== norm(e.answer) ? { id, text, translationEs: e.answer } : null;
}
function wordOf(i) {
  const id = i.word_ids[0] ?? i.key;
  if (i.exercise) return wordIn2(i.exercise, id);
  return (i.kind === "swipe" || i.kind === "audio" || i.kind === "connect") && i.prompt && i.expected ? { id, text: i.prompt, translationEs: i.expected } : null;
}
function collect(list, max) {
  const out = /* @__PURE__ */ new Map();
  for (const w of list) {
    if (out.size >= max) break;
    if (!w || out.has(norm(w.text))) continue;
    out.set(norm(w.text), { id: w.id, text: w.text, translationEs: w.translationEs });
  }
  return [...out.values()];
}
function extraRoundWords(ctx, exercises) {
  const own = exercises.map((e) => wordIn2(e, e.wordIds[0] ?? e.id));
  const session = collect(own, ROUND_WORDS);
  return session.length >= ROUND_MIN_WORDS ? session : collect([...session, ...roundWords(ctx)], ROUND_MIN_WORDS);
}
function roundWords(ctx) {
  const mine = [...ctx.items].sort((a, b) => a.state - b.state || (b.failed_at ?? "").localeCompare(a.failed_at ?? "")).map(wordOf);
  const seen = ctx.words.map((w) => ({ ...w, translationEs: w.translation }));
  return collect(
    [...mine, ...seen.filter((x) => x.failed), ...seen.filter((x) => !x.failed)],
    ROUND_WORDS
  );
}

// shared/coachPlan.ts
var PLAN_DAYS = 7;
var PLAN_SESSION = 10;
var CHECK_OF = { 3: 1, 5: 2, 7: 6 };
var daysPerDate = (plus) => plus ? 2 : 1;
var REPEATABLE = new Set(
  EXERCISE_TYPES.filter((t) => t !== "match_pairs" && t !== "context_choice")
);
function targetText(e) {
  const p = e.payload;
  if (p.type === "translation_choice") return p.word;
  if (p.type === "listen_choice") return p.audioText;
  if (p.type === "fill_blank") return p.sentence.replace(/_{2,}/, e.answer);
  return e.answer;
}
function unitOf(e, wordIds) {
  const words2 = norm(targetText(e)).split(" ").filter(Boolean).length;
  return wordIds.length === 1 && words2 <= 2 && e.type !== "fill_blank" ? `word:${wordIds[0]}` : coachItemKey(e);
}
var topicOfTag = (tag) => ({
  pattern: tag.pattern,
  pair: tag.pair ?? null,
  example: { given: tag.given, expected: tag.expected }
});
var unique = (list) => [...new Set(list)];
function lessonItems(rows) {
  const out = /* @__PURE__ */ new Map();
  for (const row of [...rows].sort((a, b) => a.attempt_id - b.attempt_id)) {
    const type = row.payload?.type;
    const response = parseAnswer(row.response);
    if (!response || !REPEATABLE.has(type)) continue;
    const accepted = unique([
      ...row.accepted_answers ?? [],
      ...row.current_answer ? [row.current_answer] : [],
      ...row.current_accepted ?? []
    ]).filter((a) => a && a !== row.answer);
    const exercise = {
      id: "",
      lessonId: null,
      position: 0,
      type,
      skill: type === "listen_choice" ? "listening" : "vocabulary",
      prompt: row.prompt,
      payload: row.payload,
      answer: row.answer,
      acceptedAnswers: accepted,
      explanation: row.explanation,
      difficulty: 2,
      recommendedSeconds: 25,
      wordIds: row.word_ids
    };
    const valid = row.ignored === "possibly_valid" || checkAnswer(exercise, response).correct;
    if (!valid && row.ignored) continue;
    const key = coachItemKey(exercise);
    const before = out.get(key);
    if (valid) {
      if (!before) {
        out.set(key, {
          ...common(row, exercise, key),
          failed_at: null,
          fails: 0,
          excused: true
        });
      }
      continue;
    }
    const tag = parseTags(row.tags)[0];
    out.set(key, {
      ...common(row, exercise, key),
      topic_key: tag ? topicKeyOf(tag) : null,
      topic: tag ? topicOfTag(tag) : null,
      failed_at: row.graded_at,
      fails: (before?.fails ?? 0) + 1,
      excused: false
    });
  }
  return [...out.values()];
}
function common(row, exercise, key) {
  const response = parseAnswer(row.response);
  const picked = response?.kind === "option" ? response.value : row.given_text;
  return {
    item_key: key,
    unit_key: unitOf(exercise, row.word_ids),
    topic_key: null,
    topic: null,
    exercise,
    kind: exercise.type,
    prompt: "word" in row.payload ? row.payload.word : "audioText" in row.payload ? row.payload.audioText : row.prompt,
    given: (exercise.type === "fill_blank" ? row.given_text : picked) || null,
    expected: row.expected_text || row.answer,
    word_ids: row.word_ids,
    lesson_id: row.lesson_id,
    lesson_title: row.lesson_title
  };
}
var isPattern = (t) => Boolean(t && "pattern" in t);
function topicsOfItems(items) {
  const groups = /* @__PURE__ */ new Map();
  for (const item of items) {
    if (!item.topic_key || !isPattern(item.topic) || !item.failed_at) continue;
    if (item.state === 2 || item.by_coach) continue;
    const times = Math.max(1, item.fails);
    const g = groups.get(item.topic_key) ?? {
      key: item.topic_key,
      topic: item.topic,
      reason: { times: 0, lessons: 0, ranked: 0, opponent: null },
      score: 0,
      items: []
    };
    g.reason.times += times;
    if (item.origin === "ranked") {
      g.reason.ranked += times;
      g.reason.opponent ??= item.opponent;
    } else g.reason.lessons += times;
    g.score += (PATTERN_WEIGHT[item.topic.pattern] ?? 1.2) * times * (item.state === 0 ? 1 : 0.5);
    g.items.push(item);
    groups.set(item.topic_key, g);
  }
  return [...groups.values()].sort(
    (a, b) => b.score - a.score || b.reason.times - a.reason.times || a.key.localeCompare(b.key)
  );
}
var KINDS = [
  "topic",
  "topic",
  "check",
  "topic",
  "check",
  "mistakes",
  "before_after"
];
var draft = (day, topic) => ({
  day,
  kind: KINDS[day - 1],
  topic_key: topic?.key ?? null,
  topic: topic?.topic ?? null,
  reason: topic?.reason ?? null
});
function orderTopics(ctx) {
  const states = new Map(ctx.topics.map((t) => [t.key, t]));
  const last = new Set((ctx.plan?.days ?? []).map((d) => d.topic_key).filter(Boolean));
  const topics = topicsOfItems(ctx.items).filter((t) => states.get(t.key)?.state !== 2);
  const struggling = (t) => last.has(t.key) && states.get(t.key)?.state === 0;
  return [...topics.filter(struggling), ...topics.filter((t) => !struggling(t))];
}
function buildWeek(ctx) {
  const [a = null, b = null, c = null] = orderTopics(ctx);
  return [
    draft(1, a),
    draft(2, b),
    draft(3, a),
    draft(4, c),
    draft(5, b),
    draft(6, null),
    draft(7, null)
  ];
}
function refreshWeek(ctx) {
  const plan = ctx.plan;
  if (!plan || plan.completed) return null;
  const next = plan.days.find((d) => !d.done_on)?.day ?? PLAN_DAYS + 1;
  const topics = orderTopics(ctx);
  const days = plan.days.map(({ day, kind, topic_key, topic, reason }) => ({
    day,
    kind,
    topic_key,
    topic,
    reason
  }));
  const at = (n) => days[n - 1];
  const open = (n) => !plan.days[n - 1].done_on && !plan.days[n - 1].charged;
  for (const n of [1, 2, 4]) {
    const movable = n === 4 && next + 1 < 4;
    if (!open(n) || at(n).topic_key && !movable) continue;
    const taken = new Set(
      [1, 2, 4].filter((m) => m !== n).map((m) => at(m).topic_key).filter(Boolean)
    );
    const topic = topics.find((t) => !taken.has(t.key)) ?? null;
    if (topic) days[n - 1] = draft(n, topic);
  }
  for (const [check, base2] of [
    [3, 1],
    [5, 2]
  ]) {
    if (!open(check)) continue;
    const { topic_key, topic, reason } = at(base2);
    days[check - 1] = { ...at(check), topic_key, topic, reason };
  }
  return days.some((d, i) => d.topic_key !== plan.days[i].topic_key) ? days : null;
}
function planToday(ctx) {
  const days = ctx.plan?.days ?? [];
  const next = ctx.plan?.completed ? void 0 : days.find((d) => !d.done_on);
  if (!next) return { status: "done", day: null, canAdvance: false };
  const locked = !ctx.plus && !next.charged && ctx.trial_remaining <= 0;
  const base2 = CHECK_OF[next.day];
  const waits = base2 !== void 0 && (days[base2 - 1]?.done_on ?? "") >= ctx.today;
  const allowed = (plus) => ctx.done_today < daysPerDate(plus) && !waits;
  if (ctx.done_today > 0 || !allowed(ctx.plus)) {
    return {
      status: "done",
      day: next.day,
      canAdvance: allowed(ctx.plus) && !locked,
      plusToday: !ctx.plus && allowed(true)
    };
  }
  return { status: locked ? "locked" : "ready", day: next.day, canAdvance: false };
}
function lockedDays(ctx) {
  if (ctx.plus) return /* @__PURE__ */ new Set();
  let left = ctx.trial_remaining;
  return new Set(
    (ctx.plan?.days ?? []).filter((d) => !d.done_on && !d.charged && left-- <= 0).map((d) => d.day)
  );
}
var summaryOf = (key, topic) => ({
  key,
  pattern: topic.pattern,
  count: 1,
  score: 1,
  examples: topic.example ? [{ ...topic.example, givenText: topic.example.given, expectedText: topic.example.expected }] : [],
  ...topic.pair ? { pair: topic.pair } : {}
});
var topicCopy = (key, topic, course) => describePattern(summaryOf(key, topic), course);
function patternOf(key, topic, course) {
  const s = summaryOf(key, topic);
  const copy = topicCopy(key, topic, course);
  return {
    key,
    pattern: s.pattern,
    count: s.count,
    title: copy.title,
    explain: copy.explain,
    pair: topic.pair,
    examples: s.examples
  };
}
var EXTRA_MAX = 10;
var EXTRA_NEW_WORDS = 5;
var TEXT_TYPES = /* @__PURE__ */ new Set(["translate_write", "short_answer", "complete_word"]);
function repeat(item, seed) {
  const e = item.exercise;
  if (!e) return null;
  const p = e.payload;
  const payload = p.type === "order_words" ? { ...p, tokens: shuffled(p.tokens, `${seed}:${item.key}`) } : "options" in p ? { ...p, options: shuffled(p.options, `${seed}:${item.key}`) } : p;
  return { ...e, payload };
}
var asMistake = (i) => ({
  id: i.mistake_id ?? 0,
  kind: i.kind,
  prompt: i.prompt ?? "",
  expected: i.expected ?? "",
  given: i.given,
  opponent: i.opponent,
  accepted: i.accepted
});
var meanings = (t) => t.split(/[/,;]/).map((x) => norm(x)).filter(Boolean);
function wordExercise(word, pool, seed, course, listen) {
  const mine = new Set(meanings(word.translation));
  const others = shuffled(pool, `${seed}:${word.id}`).filter(
    (w) => w.id !== word.id && !meanings(w.translation).some((m) => mine.has(m)) && !(listen && soundsAlike(course.target, word.text, w.text))
  );
  const wrong = [];
  for (const w of others) {
    if (wrong.length === 3) break;
    if (!wrong.some((x) => meanings(x).some((m) => meanings(w.translation).includes(m)))) {
      wrong.push(w.translation);
    }
  }
  if (wrong.length < 2) return null;
  const text = coachText(course.source);
  const options = shuffled([word.translation, ...wrong], `${seed}:${word.id}:options`);
  return {
    id: "",
    lessonId: null,
    position: 0,
    type: listen ? "listen_choice" : "translation_choice",
    skill: listen ? "listening" : "vocabulary",
    prompt: listen ? text.hear : text.meaning(word.text),
    payload: listen ? { type: "listen_choice", audioText: word.text, options } : { type: "translation_choice", word: word.text, options },
    answer: word.translation,
    acceptedAnswers: [],
    explanation: null,
    difficulty: 1,
    recommendedSeconds: 15,
    wordIds: [word.id]
  };
}
var byRecent = (a, b) => (b.failed_at ?? "").localeCompare(a.failed_at ?? "") || a.key.localeCompare(b.key);
function reviewParts(ctx) {
  const before = ctx.items.filter((i) => i.practiced && i.state < 2);
  const dayOf = (i) => [i.last_ok_on ?? "", i.last_fail_on ?? ""].sort().at(-1);
  const lastDay = before.map(dayOf).filter((d) => d && d < ctx.today).sort().at(-1);
  const escaped = before.filter(
    (i) => i.state === 0 && i.last_fail_on === lastDay && dayOf(i) === lastDay && (i.exercise !== null || i.mistake_id !== null)
  ).sort(byRecent)[0] ?? null;
  const ok = before.filter((i) => i.state === 1 && i.last_ok_on !== null && i.last_ok_on < ctx.today).sort((a, b) => a.last_ok_on.localeCompare(b.last_ok_on) || a.key.localeCompare(b.key));
  const phrase = ok.find((i) => (i.expected ?? "").trim().includes(" "));
  const ready = ok.length > 0 ? [.../* @__PURE__ */ new Set([...phrase ? [phrase] : [], ...ok])] : before.filter((i) => i.fixed && (i.last_fail_on ?? "") < ctx.today).sort(byRecent);
  return { escaped, ready: ready.filter((i) => i !== escaped).slice(0, 2) };
}
function reviewItems(ctx) {
  const { escaped, ready } = reviewParts(ctx);
  return [...escaped ? [escaped] : [], ...ready];
}
var MIN_KNOWN_ERRORS = 3;
var NEWS_EVERY = 10;
var knowsLittle = ({ plan, counts }) => plan?.week === 1 && !plan.started && !plan.days[0]?.done_on && counts.to_train < MIN_KNOWN_ERRORS;
function wrongText(i) {
  const given = i.given?.trim();
  if (!given || norm(given) === norm(i.expected ?? "")) return null;
  const p = i.exercise?.payload;
  if (p?.type === "fill_blank") {
    const words2 = (t) => t.split(/\s+/).length;
    const whole = given.includes(" ") && words2(given) >= words2(p.sentence) - 1;
    return { text: whole ? given : p.sentence.replace(/_{2,}/, given) };
  }
  if (p && "options" in p && i.prompt) return { text: given, word: i.prompt };
  if (!given.includes(" ") && i.prompt && !(i.expected ?? "").trim().includes(" "))
    return { text: given, word: i.prompt };
  return { text: given };
}
var ofTopic = (ctx, key) => ctx.items.filter((i) => i.topic_key === key && i.state < 2 && i.failed_at).sort((a, b) => a.state - b.state || byRecent(a, b));
var likeTitle = (items, pair) => {
  if (!pair) return [...items];
  const same5 = ({ topic }) => isPattern(topic) && topic.pair?.[0] === pair[0] && topic.pair[1] === pair[1] ? 0 : 1;
  return [...items].sort((a, b) => same5(a) - same5(b));
};
var pending = (ctx) => {
  const list = ctx.items.filter((i) => i.state === 0 && i.failed_at).sort(byRecent);
  return [
    ...list.filter((i) => i.origin === "ranked"),
    ...list.filter((i) => i.origin !== "ranked")
  ];
};
function focusOf(ctx) {
  const day = ctx.plan?.days.find((d) => !d.done_on);
  if (!day) return null;
  const { escaped, ready } = reviewParts(ctx);
  const first = (list, why) => {
    for (const i of list) {
      const wrong = i && wrongText(i);
      if (wrong) return { ...wrong, why, on: why === "escaped" ? i.last_fail_on : null };
    }
    return null;
  };
  const topic = day.topic_key ? likeTitle(
    ofTopic(ctx, day.topic_key).slice(0, day.kind === "check" ? 3 : 4),
    day.topic?.pair ?? null
  ) : [];
  return first([escaped], "escaped") ?? (day.kind === "topic" ? first(topic, "today") : null) ?? first(ready, "ready") ?? first(topic, day.kind === "check" ? "ready" : "today") ?? // Sin tema: lo que falta entrenar, en el orden en que lo trae la sesión.
  (day.topic_key || day.kind === "before_after" ? null : first(pending(ctx), "today")) ?? // La encontraron las 6 preguntas y todavía no la practicó.
  (day.topic?.example?.said ? { text: day.topic.example.said, why: "today", on: null } : null);
}
function newsOf(ctx) {
  if (!ctx.plan) return null;
  const last = ctx.intro_last?.at ? ctx.intro_last : ctx.plan.days.some((d) => d.done_on) ? { at: ctx.plan.created_at, on: ctx.plan.created_on } : null;
  if (!last?.at || !last.on || last.on >= ctx.today) return null;
  const since = Date.parse(last.at);
  const fresh = ctx.items.filter(
    (i) => i.state === 0 && (i.origin === "lesson" || i.origin === "ranked") && i.created_at !== void 0 && Date.parse(i.created_at) > since
  );
  if (fresh.length < NEWS_EVERY) return null;
  const course = { target: ctx.target_language, source: ctx.source_language };
  const left = ctx.plan.days.filter((d) => !d.done_on);
  const rest = left.find((d) => d.kind === "mistakes")?.day ?? null;
  const topics = topicsOfItems(fresh).flatMap((t) => {
    const wrong = likeTitle([...t.items].sort(byRecent), t.topic.pair).map(wrongText).find(Boolean) ?? null;
    if (!wrong) return [];
    const day = left.find((d) => d.topic_key === t.key)?.day ?? rest;
    return [{ title: topicCopy(t.key, t.topic, course).title, wrong, times: t.reason.times, day }];
  });
  const words2 = [...fresh].sort(byRecent).flatMap((i) => {
    const wrong = i.topic_key ? null : wrongText(i);
    return wrong?.word ? [{ title: wrong.word, wrong, times: Math.max(1, i.fails), day: rest }] : [];
  });
  return { errors: fresh.length, rows: [...topics, ...words2].slice(0, 3) };
}
function foundRows(ctx) {
  const course = { target: ctx.target_language, source: ctx.source_language };
  const rows = [1, 2, 4].flatMap((n) => {
    const d = ctx.plan?.days[n - 1];
    if (!d?.topic_key || !d.topic) return [];
    const wrong = likeTitle(ofTopic(ctx, d.topic_key), d.topic.pair).map(wrongText).find(Boolean) ?? null;
    const times = topicsOfItems(ctx.items).find((t) => t.key === d.topic_key)?.reason.times ?? 1;
    return [{ title: topicCopy(d.topic_key, d.topic, course).title, wrong, times, day: n }];
  });
  if (rows.length > 0) return rows;
  return ctx.items.filter((i) => i.state === 0 && i.failed_at).sort(byRecent).flatMap((i) => {
    const wrong = wrongText(i);
    return wrong?.word ? [{ title: wrong.word, wrong, times: Math.max(1, i.fails), day: null }] : [];
  }).slice(0, 3);
}
function withFound(ctx, patterns) {
  const quiz = patterns.map((p) => {
    const e = p.examples[0];
    return {
      key: `quiz:${p.key}`,
      unit: `quiz:${p.key}`,
      state: 0,
      origin: "coach",
      practiced: false,
      last_ok_on: null,
      last_fail_on: ctx.today,
      topic_key: p.key,
      topic: {
        pattern: p.pattern,
        pair: p.pair,
        // La frase entera: la tarjeta la muestra antes de que la practique.
        example: e ? { given: e.given, expected: e.expected, said: e.givenText } : null
      },
      exercise: null,
      kind: null,
      prompt: null,
      given: e?.givenText ?? null,
      expected: e?.expectedText ?? null,
      word_ids: [],
      lesson_id: null,
      lesson_title: null,
      battle_id: null,
      opponent: null,
      failed_at: `${ctx.today}T00:00:00Z`,
      fails: p.count,
      mistake_id: null,
      fixed: false
    };
  });
  const items = [...ctx.items, ...quiz];
  const days = refreshWeek({ ...ctx, items });
  if (!days || !ctx.plan) return { ...ctx, items };
  return {
    ...ctx,
    items,
    plan: { ...ctx.plan, days: ctx.plan.days.map((d, i) => ({ ...d, ...days[i] })) }
  };
}
function byBattle(exercises, items) {
  const groups = /* @__PURE__ */ new Map();
  for (const e of exercises) {
    const battle = revengeOf(items[e.id]);
    const key = battle ?? e.id;
    groups.set(key, [...groups.get(key) ?? [], e]);
  }
  return [...groups.values()].flat().map((e, i) => ({ ...e, position: i + 1 }));
}
var revengeOf = (i) => i?.origin === "ranked" && !i.review ? i.battle_id ?? null : null;
function checkOn(ctx) {
  const days = reviewItems(ctx).filter((i) => i.state === 1 || i.fixed).map((i) => i.last_ok_on ?? i.last_fail_on ?? "");
  return days.sort().at(-1) || null;
}
function sessionBuilder(ctx, seed, max) {
  const course = { target: ctx.target_language, source: ctx.source_language };
  const text = coachText(course.source);
  const exercises = [];
  const items = {};
  const topicOf = {};
  const topics = {};
  const rankedIds = {};
  const usedKeys = /* @__PURE__ */ new Set();
  const usedUnits = /* @__PURE__ */ new Set();
  const full = (limit = max) => exercises.length >= limit;
  const push = (exercise, item, topicKey, topic, second = false) => {
    const unit = item.unit ?? item.key;
    if (usedKeys.has(item.key) || usedUnits.has(unit) && !second) return false;
    usedKeys.add(item.key);
    usedUnits.add(unit);
    const n = exercises.length + 1;
    const own = item.origin === "lesson" && TEXT_TYPES.has(exercise.type);
    const id = own ? `plan-${n}-fix-0` : `plan-${n}`;
    exercises.push({ ...exercise, id, position: n });
    items[id] = item;
    if (topicKey && topic) {
      topicOf[id] = topicKey;
      topics[topicKey] ??= topic;
    }
    return true;
  };
  const fresh = ctx.items.filter(
    (i) => i.origin === "ranked" && !i.exercise && i.prompt && i.expected
  );
  const fill = ctx.words.map((w) => ({ text: w.text, translation: w.translation }));
  const rankedById = new Map(
    rankedExercises(fresh.map(asMistake), seed, text, fresh.length, fill, true, course.target).map(
      (b) => [b.mistakeId, b.exercise]
    )
  );
  const pushItem = (item, review = false) => {
    const exercise = repeat(item, seed) ?? (item.mistake_id !== null ? rankedById.get(item.mistake_id) : null);
    if (!exercise) return false;
    const done = push(
      exercise,
      {
        key: item.key,
        unit: item.unit,
        origin: item.origin,
        word_ids: item.word_ids,
        prompt: item.prompt,
        given: item.given,
        expected: item.expected,
        lesson_id: item.lesson_id,
        lesson_title: item.lesson_title,
        battle_id: item.battle_id,
        opponent: item.opponent,
        failed_at: item.failed_at,
        ...item.by_coach ? { by_coach: true } : {},
        fails: item.fails,
        state: item.state,
        last_ok_on: item.last_ok_on,
        ...review ? { review: true } : {}
      },
      item.topic_key,
      item.topic
    );
    if (done && item.mistake_id !== null) {
      rankedIds[exercises[exercises.length - 1].id] = item.mistake_id;
    }
    return done;
  };
  const pushItems = (list, limit, review = false) => {
    let added = 0;
    for (const item of list) {
      if (full() || added >= limit) break;
      if (pushItem(item, review)) added++;
    }
  };
  const pushWords = (list, upTo) => {
    for (const word of list) {
      if (full(upTo)) break;
      const e = wordExercise(word, ctx.words, seed, course, exercises.length % 2 === 1);
      if (!e) continue;
      push(
        e,
        {
          key: coachItemKey({ ...e, answer: word.text }),
          unit: `word:${word.id}`,
          origin: "word",
          word_ids: [word.id],
          prompt: word.text,
          expected: word.translation,
          failed_at: word.failed ? word.last_at : null,
          fails: word.failed ? 1 : 0,
          state: word.failed ? word.state : null
        },
        null,
        null
      );
    }
  };
  const pushNew = (list, upTo) => {
    const fresh2 = list.map((w) => ({
      id: w.id,
      text: w.text,
      translation: w.translation_es,
      emoji: w.emoji,
      failed: false,
      state: 0,
      last_at: null
    }));
    const pool = [...ctx.words, ...fresh2];
    const room = Math.min(upTo, Math.floor((max - exercises.length) / 2));
    const taught = fresh2.filter((w) => !usedUnits.has(`word:${w.id}`)).flatMap((word) => {
      const read = wordExercise(word, pool, seed, course, false);
      const listen = wordExercise(word, pool, seed, course, true);
      return read && listen ? [{ word, read, listen }] : [];
    }).slice(0, room);
    for (const which of ["read", "listen"]) {
      for (const t of taught) {
        const item = {
          key: `word:${t.word.id}:${which}`,
          unit: `word:${t.word.id}`,
          origin: "coach",
          word_ids: [t.word.id],
          prompt: t.word.text,
          expected: t.word.translation,
          new: true
        };
        push(t[which], item, null, null, which === "listen");
      }
    }
    const ids = new Set(taught.map((t) => t.word.id));
    return list.filter((w) => ids.has(w.id));
  };
  return {
    exercises,
    push,
    pushItem,
    pushItems,
    pushWords,
    pushNew,
    full,
    /** Lo que viaja, igual en las dos. */
    payload: () => ({
      patterns: [],
      exercises: byBattle(exercises, items),
      patternOf: {},
      badges: {},
      rankedOf: rankedIds,
      rankedTitle: text.rankedTitle,
      phase: "session",
      course,
      topicOf,
      topics,
      items,
      mistakes: [],
      counts: ctx.counts,
      round: roundWords(ctx)
    })
  };
}
function buildPlanDay(ctx, dayNumber, seed, diagnostic = null, pairs = null, fresh = []) {
  const course = { target: ctx.target_language, source: ctx.source_language };
  const plan = ctx.plan;
  const day = plan.days[dayNumber - 1];
  const text = coachText(course.source);
  const kit = coachKit(course);
  const built = sessionBuilder(ctx, seed, PLAN_SESSION);
  const { exercises, push, pushItem, pushItems, pushWords, pushNew, full } = built;
  const seen = new Set(ctx.seen);
  const pushDrills = (key, topic, index2, max) => {
    const pattern = diagnostic?.patterns.find((p) => p.key === key) ?? patternOf(key, topic, course);
    const built2 = patternExercises(
      pattern,
      index2,
      seed,
      new Set((diagnostic?.plan.sentences ?? []).map(norm)),
      course,
      kit,
      text,
      pairDrills(topic.pattern, topic.pair, pairs)
    ).map((b) => b.exercise);
    const isNew = (e) => !seen.has(coachItemKey(e));
    const known = new Map(ctx.items.map((i) => [i.key, i]));
    let added = 0;
    for (const e of [...built2.filter(isNew), ...built2.filter((x) => !isNew(x))]) {
      if (full() || added >= max) break;
      const mine = !isBankExercise(e) && diagnostic?.patterns.includes(pattern);
      const example = pattern.examples[0];
      const before = known.get(coachItemKey(e));
      const ok = push(
        e,
        {
          key: coachItemKey(e),
          origin: "coach",
          ...before ? {
            state: before.state,
            last_ok_on: before.last_ok_on,
            failed_at: before.failed_at,
            given: before.given,
            ...before.by_coach ? { by_coach: true } : {}
          } : {},
          ...isFixExercise(e) ? { fix: true } : {},
          // Lo falló recién, en las 6 preguntas.
          ...mine && example ? {
            given: example.givenText,
            expected: example.expectedText,
            failed_at: ctx.today,
            quiz: true
          } : {}
        },
        key,
        topic
      );
      if (ok) added++;
    }
  };
  const toTrain = ctx.items.filter((i) => i.state === 0 && i.failed_at).sort(byRecent);
  for (const item of reviewItems(ctx)) pushItem(item, true);
  const reviewed = exercises.length;
  if (day.topic_key && day.topic) {
    pushItems(ofTopic(ctx, day.topic_key), day.kind === "check" ? 3 : 4);
    pushDrills(day.topic_key, day.topic, 0, PLAN_SESSION - 2 - (exercises.length - reviewed));
  }
  if (diagnostic) {
    diagnostic.patterns.slice(0, 3).forEach((p, i) => {
      const example = p.examples[0];
      pushDrills(
        p.key,
        {
          pattern: p.pattern,
          pair: p.pair,
          example: example ? { given: example.given, expected: example.expected } : null
        },
        i + 1,
        4
      );
    });
  }
  if (day.kind === "mistakes") {
    pushItems(
      toTrain.filter((i) => (i.failed_at ?? "") >= plan.created_at),
      PLAN_SESSION
    );
  }
  if (day.kind === "before_after") {
    pushItems(
      ctx.items.filter(
        (i) => i.practiced && i.given && (i.last_ok_on ?? i.last_fail_on ?? "") >= plan.created_on
      ).sort((a, b) => a.state - b.state || byRecent(a, b)),
      PLAN_SESSION - 2
    );
  }
  pushItems(
    toTrain.filter((i) => i.origin === "ranked"),
    PLAN_SESSION
  );
  pushItems(
    toTrain.filter((i) => i.origin !== "ranked"),
    PLAN_SESSION
  );
  const own = exercises.length;
  pushWords(
    ctx.words.filter((w) => w.failed),
    PLAN_SESSION
  );
  const newWords = exercises.length < COACH_MIN_PATTERN_SESSION ? pushNew(fresh, EXTRA_NEW_WORDS) : [];
  pushWords(
    ctx.words.filter((w) => !w.failed),
    COACH_MIN_PATTERN_SESSION
  );
  const title = day.topic_key && day.topic ? topicCopy(day.topic_key, day.topic, course).title : null;
  return {
    own,
    payload: {
      ...built.payload(),
      plan: { id: plan.id, week: plan.week, day: dayNumber, kind: day.kind, title },
      topicKey: day.topic_key,
      ...newWords.length > 0 ? { newWords } : {}
    }
  };
}
function buildExtra(ctx, seed) {
  const plan = ctx.plan;
  const built = sessionBuilder(ctx, seed, EXTRA_MAX);
  const today = new Set(ctx.practiced);
  const ahead = new Set(plan.days.filter((d) => !d.done_on).map((d) => d.topic_key));
  const free = ctx.items.filter(
    (i) => !today.has(i.unit) && !today.has(i.key) && i.state < 2 && i.failed_at
  );
  const later = (i) => i.topic_key !== null && ahead.has(i.topic_key);
  const toTrain = free.filter((i) => i.state === 0).sort(byRecent);
  const gotIt = free.filter((i) => i.state === 1).sort(
    (a, b) => (a.last_ok_on ?? "").localeCompare(b.last_ok_on ?? "") || a.key.localeCompare(b.key)
  );
  const words2 = ctx.words.filter((w) => w.failed && !today.has(`word:${w.id}`));
  const add = (which) => {
    built.pushItems(toTrain.filter(which), EXTRA_MAX);
    if (which !== later)
      built.pushWords(
        words2.filter((w) => w.state === 0),
        EXTRA_MAX
      );
    built.pushItems(gotIt.filter(which), EXTRA_MAX, true);
    if (which !== later)
      built.pushWords(
        words2.filter((w) => w.state === 1),
        EXTRA_MAX
      );
  };
  add((i) => !later(i));
  add(later);
  const newWords = built.pushNew(ctx.new_words, EXTRA_NEW_WORDS);
  if (built.exercises.length === 0) return null;
  const last = plan.days.filter((d) => d.done_on).at(-1);
  return {
    ...built.payload(),
    plan: { id: plan.id, week: plan.week, day: last?.day ?? 1, kind: "mistakes", title: null },
    topicKey: null,
    round: extraRoundWords(ctx, built.exercises),
    extra: true,
    ...newWords.length > 0 ? { newWords } : {}
  };
}

// shared/coachPlanService.ts
var PENDING_LIMIT = 300;
var RECENT_LIMIT = 300;
var TOP_PATTERNS = 5;
var MAX_EXERCISE = 7500;
async function classifyPendingErrors(db, userId) {
  try {
    const pending2 = await db("coach_pending_errors", {
      p_user: userId,
      p_version: CLASSIFIER_VERSION,
      p_limit: PENDING_LIMIT
    });
    if (!pending2?.length) return;
    await db("coach_save_classifications", {
      p_user: userId,
      p_rows: pending2.map((row) => classificationRow(row))
    });
  } catch (e) {
    console.error("coach-patterns: clasificar:", e instanceof Error ? e.message : e);
  }
}
async function loadCoachPatterns(db, userId) {
  await classifyPendingErrors(db, userId);
  const recent = await db("coach_recent_classifications", {
    p_user: userId,
    p_limit: RECENT_LIMIT
  });
  return buildCoachPatterns(recent, TOP_PATTERNS);
}
var courseOf = (ctx) => ({
  target: ctx.target_language,
  source: ctx.source_language
});
var hasPlan = (ctx) => PATTERN_COURSES.includes(courseKey(courseOf(ctx)));
var context = (db, userId, timeZone) => db("coach_plan_context", {
  p_user: userId,
  p_tz: timeZone,
  p_materials: true
});
async function syncPlan(db, userId, timeZone) {
  await classifyPendingErrors(db, userId);
  const where = { p_user: userId, p_version: CLASSIFIER_VERSION };
  const [rows, course] = await Promise.all([
    db("coach_unsynced_errors", { ...where, p_limit: PENDING_LIMIT }),
    db("coach_course", { p_user: userId })
  ]);
  const active = Array.isArray(course) ? course[0] : course;
  await classifyPendingRanked(db, userId, active);
  await db("coach_save_items", {
    ...where,
    p_last: Math.max(0, ...rows.map((r) => r.attempt_id)),
    p_items: lessonItems(rows).filter(
      (i) => i.item_key.length <= 400 && JSON.stringify(i.exercise).length <= MAX_EXERCISE
    ),
    p_tz: timeZone
  });
  const ctx = await context(db, userId, timeZone);
  if (!hasPlan(ctx) || !ctx.started) return ctx;
  const fresh = !ctx.plan || ctx.plan.completed;
  const days = fresh ? buildWeek(ctx) : refreshWeek(ctx);
  if (!days) return ctx;
  await db("coach_save_plan", {
    p_user: userId,
    p_week: fresh ? (ctx.plan?.week ?? 0) + 1 : ctx.plan.week,
    p_summary: {
      errors: ctx.counts.to_train,
      lessons: ctx.counts.from_lessons,
      ranked: ctx.counts.from_ranked,
      // Los de esta semana: los que más le cuestan.
      topics: new Set(days.map((d) => d.topic_key).filter(Boolean)).size
    },
    p_days: days
  });
  return context(db, userId, timeZone);
}
async function coachHome(db, userId, timeZone) {
  if (await db("coach_plan_enabled", { p_user: userId }) !== true) return { enabled: false };
  const ctx = await syncPlan(db, userId, timeZone);
  const supported = hasPlan(ctx);
  const course = courseOf(ctx);
  const focus = supported && ctx.started ? focusOf(ctx) : null;
  const more = supported && ctx.plus && ctx.plan !== null && ctx.done_today > 0;
  const [pushItem, chest, fresh, extra] = await Promise.all([
    supported ? db("coach_push_item", { p_user: userId, p_tz: timeZone }) : null,
    supported ? db("coach_chest", {
      p_user: userId,
      p_target: course.target,
      p_source: course.source
    }) : null,
    supported && ctx.started && !focus && onlyNew(db, userId, ctx),
    more ? extraLeft(db, userId, timeZone) : null
  ]);
  const states = new Map(ctx.topics.map((t) => [t.key, t.state]));
  const locked = lockedDays(ctx);
  const { plan } = ctx;
  const errors = ctx.counts.to_train;
  return {
    enabled: true,
    supported,
    plus: ctx.plus,
    trial_limit: ctx.trial_limit,
    trial_remaining: ctx.trial_remaining,
    started: ctx.started,
    counts: ctx.counts,
    today: planToday(ctx),
    check_on: supported ? checkOn(ctx) : null,
    focus,
    fresh,
    news: supported && ctx.started ? newsOf(ctx) : null,
    ask_first: supported && ctx.started && knowsLittle(ctx),
    ...more ? { extra } : {},
    push_item: pushItem,
    chest,
    plan: plan && supported ? {
      id: plan.id,
      week: plan.week,
      intro: plan.week === 1 && !plan.intro_seen && errors >= MIN_KNOWN_ERRORS && !plan.days.some((d) => d.done_on) ? {
        errors,
        lessons: ctx.counts.from_lessons,
        ranked: ctx.counts.from_ranked,
        topics: new Set(plan.days.map((d) => d.topic_key).filter(Boolean)).size,
        rows: foundRows(ctx)
      } : null,
      days: plan.days.map((d) => {
        const copy = d.topic_key && d.topic ? topicCopy(d.topic_key, d.topic, course) : null;
        return {
          day: d.day,
          kind: d.kind,
          topic_key: d.topic_key,
          title: copy?.title ?? null,
          explain: copy?.explain ?? null,
          reason: d.reason,
          state: d.topic_key && states.get(d.topic_key) || 0,
          done_on: d.done_on,
          correct: d.correct,
          total: d.total,
          locked: locked.has(d.day),
          charged: d.charged
        };
      })
    } : null
  };
}
async function onlyNew(db, userId, ctx) {
  const day = ctx.plan?.days.find((d) => !d.done_on);
  if (day?.kind !== "topic" || day.topic_key || ctx.counts.to_train > 0) return false;
  const next = await db("coach_new_words", {
    p_user: userId,
    p_target: ctx.target_language,
    p_level: null,
    p_limit: 1
  });
  return next.length > 0;
}
async function assertFreeSession(db, userId) {
  if (await db("coach_plan_enabled", { p_user: userId }) !== true) return;
  const ctx = await db("coach_plan_context", {
    p_user: userId,
    p_tz: null,
    p_materials: false
  });
  if (hasPlan(ctx) && !ctx.plus) throw new CoachStartError("plan_only", 409);
}
async function startPlanDay(db, userId, request) {
  const { sessionId, day, timeZone } = request;
  const answers = parseDiagnostic(request.diagnostic);
  if (await db("coach_plan_enabled", { p_user: userId }) !== true) {
    throw new CoachStartError("plan_off", 409);
  }
  const open = await db("coach_open_plan_session", {
    p_user: userId,
    p_session_id: sessionId,
    p_tz: timeZone
  });
  if (open) return { ...open.payload, session_id: open.session_id, reused: true };
  const ctx = await syncPlan(db, userId, timeZone);
  const today = planToday(ctx);
  if (!ctx.plan || !hasPlan(ctx) || today.day !== day)
    throw new CoachStartError("plan_changed", 409);
  if (lockedDays(ctx).has(day)) throw new CoachStartError("coach_trial_exhausted", 403);
  if (today.status === "done" && !today.canAdvance) throw new CoachStartError("plan_wait", 409);
  const course = courseOf(ctx);
  const quiz = buildDiagnostic(course, diagnosticLevel(request.level), sessionId);
  const found = quiz && answers ? { plan: quiz, patterns: diagnosticPatterns(quiz, answers) } : null;
  const known = found?.patterns.length ? withFound(ctx, found.patterns) : ctx;
  const topic = known.plan.days[day - 1].topic;
  const pairs = topic?.pair && PAIR_PATTERNS.has(topic.pattern) ? await db("coach_pair_phrases", {
    p_target: course.target,
    p_source: course.source,
    p_words: topic.pair
  }) : null;
  const { items } = ctx;
  let built = buildPlanDay({ ...known, items }, day, sessionId, found, pairs);
  if (quiz && !answers && day === 1 && knowsLittle(ctx)) {
    return { phase: "diagnostic", session_id: sessionId, plan: quiz, base: [] };
  }
  if (built.own < COACH_MIN_PATTERN_SESSION) {
    const fresh = await db("coach_new_words", {
      p_user: userId,
      p_target: course.target,
      p_level: request.level,
      p_limit: 20
    });
    built = buildPlanDay({ ...known, items }, day, sessionId, found, pairs, fresh);
  }
  const { payload } = built;
  if (quiz && !answers && payload.exercises.length < COACH_MIN_PATTERN_SESSION) {
    return { phase: "diagnostic", session_id: sessionId, plan: quiz, base: [] };
  }
  const clean2 = payload.exercises.length === 0 || found && found.patterns.length === 0 && built.own === 0 && !payload.newWords;
  if (clean2 && !answers) throw new CoachStartError("nothing_to_train", 409);
  if (known !== ctx) {
    await db("coach_save_plan", {
      p_user: userId,
      p_week: ctx.plan.week,
      p_summary: {},
      p_days: known.plan.days.map(({ day: day2, kind, topic_key, topic: topic2, reason }) => ({
        day: day2,
        kind,
        topic_key,
        topic: topic2,
        reason
      }))
    });
  }
  const review = ctx.plan.days[day - 1].kind === "before_after" ? withTitles(
    await db("coach_week_review", { p_user: userId, p_plan: ctx.plan.id }),
    course
  ) : null;
  const session = clean2 ? {
    ...payload,
    phase: "clean",
    exercises: [],
    items: {},
    topicOf: {},
    topics: {},
    rankedOf: {},
    review
  } : { ...payload, review };
  const started = await db("coach_start_plan_day", {
    p_user: userId,
    p_session_id: sessionId,
    p_plan: ctx.plan.id,
    p_day: day,
    p_tz: timeZone,
    p_diagnostic: answers?.length ?? 0,
    p_payload: session
  });
  const wrong = answers?.filter((a) => !a.correct).length ?? 0;
  return {
    ...started.payload,
    session_id: started.session_id,
    reused: started.reused,
    ...answers && !started.reused ? {
      found: {
        errors: ctx.counts.to_train + wrong,
        right: answers.length - wrong,
        of: answers.length,
        rows: foundRows(known)
      }
    } : {}
  };
}
var extraContext = (db, userId, timeZone, level) => db("coach_extra_context", {
  p_user: userId,
  p_tz: timeZone,
  p_level: level
});
async function extraLeft(db, userId, timeZone) {
  const next = buildExtra(await extraContext(db, userId, timeZone, null), userId);
  if (!next) return null;
  return next.exercises.some((e) => !next.items[e.id]?.new) ? "errors" : "words";
}
async function startExtra(db, userId, {
  sessionId,
  timeZone,
  level
}) {
  if (await db("coach_plan_enabled", { p_user: userId }) !== true) {
    throw new CoachStartError("plan_off", 409);
  }
  const where = { p_user: userId, p_session_id: sessionId, p_tz: timeZone };
  const open = await db("coach_open_extra", where);
  if (open) return { ...open.payload, session_id: open.session_id, reused: true };
  const ready = await syncPlan(db, userId, timeZone);
  if (!ready.plus) throw new CoachStartError("plus_only", 403);
  if (!ready.plan || !hasPlan(ready) || ready.done_today === 0) {
    throw new CoachStartError("plan_pending", 409);
  }
  const payload = buildExtra(await extraContext(db, userId, timeZone, level), sessionId);
  if (!payload) return { phase: "none" };
  const started = await db("coach_start_extra", {
    ...where,
    p_payload: { ...payload, review: null }
  });
  return { ...started.payload, session_id: started.session_id, reused: started.reused === true };
}
function withTitles(review, course) {
  return {
    ...review,
    topics: review.topics.map(
      (t) => "pattern" in t.topic ? { ...t, title: topicCopy(t.key, t.topic, course).title } : t
    )
  };
}
async function weekReview(db, userId, planId) {
  const ctx = await db("coach_plan_context", {
    p_user: userId,
    p_tz: null,
    p_materials: false
  });
  if (!ctx.plan || !hasPlan(ctx)) return null;
  const review = await db("coach_week_review", {
    p_user: userId,
    p_plan: planId ?? ctx.plan.id
  });
  if (planId && !review.week) return null;
  return withTitles(review, courseOf(ctx));
}

// shared/coachFix.ts
var ID = "fix-1";
function buildFix(mistakes, fill, seed, course) {
  const text = coachText(course.source);
  const order = [
    ...mistakes.filter((m2) => m2.kind === "sentence"),
    ...mistakes.filter((m2) => m2.kind !== "sentence")
  ];
  const [built] = rankedExercises(order, seed, text, 1, fill, true, course.target);
  const m = order.find((x) => x.id === built?.mistakeId);
  if (!built || !m) return null;
  const key = m.key ?? `${m.kind}:${m.item_id}`;
  return {
    phase: "fix",
    exercises: [{ ...built.exercise, id: ID, position: 1 }],
    items: {
      [ID]: {
        key,
        unit: m.unit ?? key,
        origin: "ranked",
        word_ids: m.word_ids ?? [],
        prompt: m.prompt,
        given: m.given,
        expected: m.expected,
        battle_id: m.battle_id,
        opponent: m.opponent,
        failed_at: m.failed_at,
        fails: m.fails ?? 1
      }
    },
    topicOf: m.topic_key ? { [ID]: m.topic_key } : {},
    topics: m.topic_key && m.topic ? { [m.topic_key]: m.topic } : {},
    rankedOf: { [ID]: m.id }
  };
}
async function startRankedFix(db, userId, request) {
  const { sessionId, battleId } = request;
  if (await db("coach_plan_enabled", { p_user: userId }) !== true) return { phase: "none" };
  const found = await db("coach_course", { p_user: userId });
  const course = Array.isArray(found) ? found[0] : found;
  if (!PATTERN_COURSES.includes(courseKey(course))) return { phase: "none" };
  await classifyPendingRanked(db, userId, course);
  await db("coach_save_items", {
    p_user: userId,
    p_version: CLASSIFIER_VERSION,
    p_last: 0,
    p_items: [],
    p_tz: request.timeZone
  });
  const data = await db("coach_battle_fix", { p_user: userId, p_battle: battleId });
  if ("session_id" in data) {
    return data.payload ? { ...data.payload, session_id: data.session_id } : { phase: "none" };
  }
  const payload = buildFix(data.mistakes, data.fill, sessionId, course);
  if (!payload) return { phase: "none" };
  const saved = await db("coach_start_fix", {
    p_user: userId,
    p_session_id: sessionId,
    p_battle: battleId,
    p_payload: payload
  });
  if (!saved.payload) throw new CoachStartError("session_closed", 409);
  return { ...saved.payload, session_id: saved.session_id };
}
export {
  CoachStartError,
  assertFreeSession,
  coachHome,
  loadCoachPatterns,
  startCoachSession,
  startExtra,
  startPlanDay,
  startRankedFix,
  weekReview
};
