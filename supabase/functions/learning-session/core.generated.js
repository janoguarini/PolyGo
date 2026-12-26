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
  },
  {
    // Alemán A1–B1 (docs/DE_A1_A2.md, docs/DE_B1.md): abierto con la versión 1.0 de la app. Sin
    // Ranked (no hay banco de Word Rush en alemán): la pestaña muestra «Próximamente».
    code: "de",
    name: "Alemán",
    inName: "en alemán",
    alName: "al alemán",
    flag: "🇩🇪",
    status: "available",
    ranked: false,
    speechLocale: "de-DE",
    script: "latin",
    variant: "Alemán estándar de Alemania",
    levels: ["A1", "A2", "B1"]
  },
  {
    // Japonés A1–B1 (docs/JA_A1_A2.md, docs/JA_B1.md), con romaji encima: abierto con la versión 1.0
    // de la app. Sin Ranked, como el alemán.
    code: "ja",
    name: "Japonés",
    inName: "en japonés",
    alName: "al japonés",
    flag: "🇯🇵",
    status: "available",
    ranked: false,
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
  Object.keys(CONTRACTIONS).map((c) => [c.replace(/'/g, ""), c]).filter(([bare]) => !["its", "were", "well", "ill", "hell", "shell"].includes(bare))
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
  const words = canonicalForm(fixed.text).split(" ");
  const candidates = expected.map((e) => canonicalForm(e).split(" "));
  if (candidates.some((c) => sameUpToPronouns(words, c))) return ok;
  const open = (w, c) => containsRun(w, c) || w.length >= 3 && w.length < c.length && sameUpToPronouns(c.slice(0, w.length), w);
  if (options.open && candidates.some((c) => open(words, c))) return ok;
  if (rules.germanSpelling) {
    const folded = germanFold(words.join(" "));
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
  const display = expected[0] ?? "";
  if (canonical.length === 0) return { correct: false, expected: display };
  const candidates = expected.map(canonicalForm);
  if (candidates.includes(canonical)) return { correct: true, typo: false, expected: display };
  if (rules.flexible) {
    const flexible = flexibleVerdict(given, expected, allowTypo, options, rules);
    if (flexible) return { correct: true, typo: flexible === "typo", expected: display };
  }
  if (allowTypo && !rules.wordTypos) {
    const close = candidates.some(
      (c) => c.length >= TYPO_MIN_LENGTH && editDistance(c, canonical) === 1 && (rules.apostropheTypo || !apostropheOnly(c, canonical))
    );
    if (close) return { correct: true, typo: true, expected: display };
  }
  return { correct: false, expected: display };
}
function serializeAnswer(answer) {
  switch (answer.kind) {
    case "text":
    case "option":
      return answer.value;
    case "tokens":
      return answer.value.join(" ");
    case "pairs":
      return answer.value.map((p) => `${p.left}=${p.right}`).join("|");
  }
}

// shared/grading.ts
var NORMALIZER_V1 = "polygo.answers.v1";
var DRAFT = "https://json-schema.org/draft/2020-12/schema";
var GRADING_MODES = [
  {
    id: "exact_option.v1",
    mode: "exact_option",
    version: 1,
    schema: {
      $schema: DRAFT,
      $id: "polygo.grading.exact_option.v1",
      type: "object",
      properties: { mode: { const: "exact_option" }, mode_version: { const: 1 } },
      required: ["mode", "mode_version"],
      additionalProperties: false
    }
  },
  {
    id: "normalized_text.v1",
    mode: "normalized_text",
    version: 1,
    schema: {
      $schema: DRAFT,
      $id: "polygo.grading.normalized_text.v1",
      type: "object",
      properties: {
        mode: { const: "normalized_text" },
        mode_version: { const: 1 },
        normalizer: { const: NORMALIZER_V1 },
        typo_tolerance: { type: "boolean" }
      },
      required: ["mode", "mode_version", "normalizer", "typo_tolerance"],
      additionalProperties: false
    }
  },
  {
    id: "pair_set.v1",
    mode: "pair_set",
    version: 1,
    schema: {
      $schema: DRAFT,
      $id: "polygo.grading.pair_set.v1",
      type: "object",
      properties: { mode: { const: "pair_set" }, mode_version: { const: 1 } },
      required: ["mode", "mode_version"],
      additionalProperties: false
    }
  }
];
function schemaProblems(schema, value, at = "$") {
  const problems = [];
  if ("const" in schema && JSON.stringify(value) !== JSON.stringify(schema.const)) {
    problems.push(`${at}: debe ser ${JSON.stringify(schema.const)}`);
  }
  if (schema.enum && !schema.enum.some((v) => JSON.stringify(v) === JSON.stringify(value))) {
    problems.push(`${at}: fuera de ${JSON.stringify(schema.enum)}`);
  }
  switch (schema.type) {
    case "object": {
      if (typeof value !== "object" || value === null || Array.isArray(value)) {
        problems.push(`${at}: debe ser un objeto`);
        return problems;
      }
      const obj = value;
      for (const key of schema.required ?? []) {
        if (!(key in obj)) problems.push(`${at}.${key}: falta`);
      }
      for (const [key, v] of Object.entries(obj)) {
        const sub = schema.properties?.[key];
        if (sub) problems.push(...schemaProblems(sub, v, `${at}.${key}`));
        else if (schema.additionalProperties === false) problems.push(`${at}.${key}: no permitido`);
      }
      break;
    }
    case "boolean":
      if (typeof value !== "boolean") problems.push(`${at}: debe ser booleano`);
      break;
    case "integer":
      if (!Number.isInteger(value)) problems.push(`${at}: debe ser entero`);
      break;
    case "string":
      if (typeof value !== "string") problems.push(`${at}: debe ser texto`);
      break;
  }
  return problems;
}
function gradingSpecProblems(spec) {
  const s = spec;
  const def = GRADING_MODES.find((m) => s && m.mode === s.mode && m.version === s.mode_version);
  if (!def) return [`modo de corrección desconocido: ${JSON.stringify(spec)}`];
  return schemaProblems(def.schema, spec);
}
var KINDS = {
  exact_option: ["option"],
  normalized_text: ["text", "tokens"],
  pair_set: ["pairs"]
};
var InvalidResponseError = class extends Error {
};
function gradeWithSpec(spec, content, answer, rules) {
  const problems = gradingSpecProblems(spec);
  if (problems.length) throw new Error(`grading_spec inválido: ${problems.join("; ")}`);
  if (!KINDS[spec.mode].includes(answer.kind)) {
    throw new InvalidResponseError(`${spec.mode} no acepta respuestas ${answer.kind}`);
  }
  const display = content.answer;
  const verdict = (ok) => ok ? { correct: true, typo: false, expected: display } : { correct: false, expected: display };
  switch (spec.mode) {
    case "exact_option":
      return verdict(answer.kind === "option" && answer.value === content.answer);
    case "normalized_text": {
      const given = answer.kind === "tokens" ? answer.value.join(" ") : answer.kind === "text" ? answer.value : "";
      const open = content.payload?.type === "short_answer";
      return verdictForText(
        given,
        [content.answer, ...content.accepted_answers],
        spec.typo_tolerance,
        rules ?? TEXT_RULES,
        { open }
      );
    }
    case "pair_set": {
      const payload = content.payload;
      if (payload?.type !== "match_pairs" || !payload.pairs || answer.kind !== "pairs") {
        return verdict(false);
      }
      const solution = new Map(payload.pairs.map((p) => [p.left, p.right]));
      return verdict(
        answer.value.length === solution.size && answer.value.every((p) => solution.get(p.left) === p.right)
      );
    }
  }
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
var choiceSeed = (sessionId, exerciseId) => `${sessionId}:${exerciseId}`;

// shared/learningSession.ts
var LEARNING_GRADER = {
  grader: "shared/grading.ts#gradeWithSpec",
  grader_version: "1.3.0"
};
var TEXT_RULES_BY_GRADER = {
  "1.0.0": { apostropheTypo: true },
  // Corrección flexible (2026-12-02, v8): tipeo medido sobre la frase entera (congelada).
  "1.1.0": { apostropheTypo: true, flexible: true },
  // Tipeo por palabra (2026-12-02): «has write» ya no pasa por «has written». = TEXT_RULES.
  "1.2.0": { apostropheTypo: true, flexible: true, wordTypos: true },
  // Alemán sin teclado alemán (2026-12-07): «Strasse» = «Straße», SÓLO en ítems de alemán
  // (rulesForContent). Japonés en romaji o kana (2026-12-07), SÓLO en ítems de japonés. En los
  // demás idiomas corrige exactamente como la 1.2.0.
  "1.3.0": {
    apostropheTypo: true,
    flexible: true,
    wordTypos: true,
    germanSpelling: true,
    japanese: true
  }
};
var GRADER_RULES = TEXT_RULES_BY_GRADER[LEARNING_GRADER.grader_version];
var MAX_ATTEMPTS_PER_PRESENTATION = 3;
var MAX_SESSION_ATTEMPTS = 200;
var MAX_REVIEW_ATTEMPTS = 3;
var LearningSessionError = class extends Error {
  constructor(code, message) {
    super(message ?? code);
    this.code = code;
  }
  code;
};
function presentationOrders(sessionId, plan) {
  const orders = {};
  for (const entry of plan) {
    if (entry.option_set_id === null) continue;
    if (!entry.option_count || entry.option_count < 2) {
      throw new LearningSessionError("invalid_plan", `${entry.exercise_id}: sin opciones`);
    }
    orders[entry.exercise_id] = shuffleOrderV1(
      entry.option_count,
      choiceSeed(sessionId, entry.exercise_id)
    );
  }
  return orders;
}
var VERDICTS = ["correct", "typo", "incorrect"];
var MAX_TEXT = 500;
var MAX_TOKENS = 40;
var MAX_PAIRS = 12;
var isStr = (v, max = MAX_TEXT) => typeof v === "string" && [...v].length <= max;
function parseUserAnswer(raw) {
  const a = raw;
  if (!a || typeof a !== "object") throw new LearningSessionError("invalid_answer");
  switch (a.kind) {
    case "option":
    case "text":
      if (isStr(a.value)) return { kind: a.kind, value: a.value };
      break;
    case "tokens":
      if (Array.isArray(a.value) && a.value.length <= MAX_TOKENS && a.value.every((t) => isStr(t, 100))) {
        return { kind: "tokens", value: a.value };
      }
      break;
    case "pairs":
      if (Array.isArray(a.value) && a.value.length <= MAX_PAIRS && a.value.every(
        (p) => p && typeof p === "object" && isStr(p.left, 200) && isStr(p.right, 200)
      )) {
        return {
          kind: "pairs",
          value: a.value.map((p) => ({
            left: p.left,
            right: p.right
          }))
        };
      }
      break;
  }
  throw new LearningSessionError("invalid_answer");
}
function parseAssists(raw) {
  if (raw === void 0 || raw === null) return {};
  if (typeof raw !== "object" || Array.isArray(raw))
    throw new LearningSessionError("invalid_assists");
  const out = {};
  for (const [k, v] of Object.entries(raw)) {
    if (!/^[a-z_]{1,40}$/.test(k)) throw new LearningSessionError("invalid_assists");
    if (typeof v === "boolean" || Number.isInteger(v) && v >= 0 && v < 1e4) {
      out[k] = v;
    } else {
      throw new LearningSessionError("invalid_assists");
    }
  }
  return out;
}
var sameMultiset = (a, b) => a.length === b.length && [...a].sort().join("\0") === [...b].sort().join("\0");
function presentedProblem(p, answer) {
  switch (answer.kind) {
    case "option":
      return !p.option_texts || !p.option_order || !p.option_texts.includes(answer.value);
    case "tokens": {
      const payload = p.payload;
      return payload?.type !== "order_words" || !Array.isArray(payload.tokens) ? true : !sameMultiset(answer.value, payload.tokens);
    }
    case "pairs": {
      const payload = p.payload;
      if (payload?.type !== "match_pairs" || !Array.isArray(payload.pairs)) return true;
      const lefts = answer.value.map((x) => x.left);
      const rights = answer.value.map((x) => x.right);
      return new Set(lefts).size !== lefts.length || new Set(rights).size !== rights.length || !sameMultiset(
        lefts,
        payload.pairs.map((x) => x.left)
      ) || !sameMultiset(
        rights,
        payload.pairs.map((x) => x.right)
      );
    }
    case "text":
      return false;
  }
}
var clipAnswer = (s) => [...s].slice(0, MAX_TEXT).join("");
var clipMs = (ms) => typeof ms === "number" && Number.isFinite(ms) ? Math.min(Math.max(Math.round(ms), 0), 6e5) : 0;
var KNOWN_ASSISTS = /* @__PURE__ */ new Set([
  "audio_replays",
  "slow_audio_plays",
  "prompt_audio_plays",
  "reading_visible",
  "reading_toggles",
  "hints_revealed",
  "spoken",
  "speech_attempts",
  "cant_listen"
]);
function lenientAssists(raw, onDrop) {
  const out = {};
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    if (raw !== void 0 && raw !== null) onDrop("(no es un objeto)");
    return out;
  }
  for (const [k, v] of Object.entries(raw)) {
    const ok = KNOWN_ASSISTS.has(k) && (typeof v === "boolean" || Number.isInteger(v) && v >= 0 && v < 1e4);
    if (ok) out[k] = v;
    else onDrop(k);
  }
  return out;
}
function gradeLessonAttempts(snapshots, rawAttempts, options = {}) {
  if (!Array.isArray(rawAttempts) || rawAttempts.length === 0 || rawAttempts.length > MAX_SESSION_ATTEMPTS) {
    throw new LearningSessionError("invalid_attempts");
  }
  const lenient = options.lenient === true;
  const byId = new Map(snapshots.map((s) => [s.presentation_id, s]));
  const history = /* @__PURE__ */ new Map();
  const attempts = [];
  const gradings = [];
  const issues = [];
  for (const [index, raw] of rawAttempts.entries()) {
    const a = raw;
    const p = a && typeof a.presentation_id === "number" ? byId.get(a.presentation_id) : void 0;
    const exerciseId = p?.exercise_id ?? null;
    const skip = (code, detail) => {
      if (!lenient) throw new LearningSessionError(code);
      issues.push({ code, index, exercise_id: exerciseId, ...detail ? { detail } : {} });
    };
    if (!a || !p || !p.exercise_id) {
      skip(
        "presentation_not_found",
        a && typeof a === "object" ? `presentation_id=${String(a.presentation_id)}` : void 0
      );
      continue;
    }
    let answer;
    try {
      answer = parseUserAnswer(a.answer);
    } catch (err) {
      if (!(err instanceof LearningSessionError)) throw err;
      const kind = a.answer?.kind;
      skip("invalid_answer", `kind=${typeof kind === "string" ? kind : typeof kind}`);
      continue;
    }
    const assists = lenient ? lenientAssists(
      a.assists,
      (key) => issues.push({ code: "assist_dropped", index, exercise_id: exerciseId, detail: key })
    ) : parseAssists(a.assists);
    let clientVerdict = null;
    if (a.client_verdict !== void 0 && a.client_verdict !== null) {
      if (VERDICTS.includes(a.client_verdict)) clientVerdict = a.client_verdict;
      else if (!lenient) throw new LearningSessionError("invalid_client_verdict");
      else issues.push({ code: "invalid_client_verdict", index, exercise_id: exerciseId });
    }
    const seen = history.get(p.presentation_id) ?? { count: 0, solved: false };
    if (seen.solved || seen.count >= MAX_ATTEMPTS_PER_PRESENTATION) {
      skip(
        "invalid_sequence",
        `${seen.solved ? "after_solved" : "too_many"} client=${String(a.client_verdict)}`
      );
      continue;
    }
    const attemptNo = seen.count + 1;
    const { correct, grading } = gradeOne(
      p,
      answer,
      assists,
      clientVerdict,
      attemptNo
    );
    history.set(p.presentation_id, { count: attemptNo, solved: correct });
    attempts.push({
      exercise_id: p.exercise_id,
      answer: clipAnswer(serializeAnswer(answer)),
      correct,
      first_try: attemptNo === 1,
      response_ms: clipMs(a.response_ms)
    });
    gradings.push(grading);
  }
  if (attempts.length === 0) throw new LearningSessionError("invalid_attempts");
  return { attempts, gradings, issues };
}
function gradePresented(p, answer, rules) {
  if (presentedProblem(p, answer)) return { status: "invalid_response", verdict: null };
  try {
    const v = gradeWithSpec(
      p.grading_spec,
      { answer: p.answer, accepted_answers: p.accepted_answers ?? [], payload: p.payload },
      answer,
      rules
    );
    return { status: "valid", verdict: v.correct ? v.typo ? "typo" : "correct" : "incorrect" };
  } catch (err) {
    if (!(err instanceof InvalidResponseError)) throw err;
    return { status: "invalid_response", verdict: null };
  }
}
function gradeOne(p, answer, assists, clientVerdict, attemptNo) {
  {
    if (gradingSpecProblems(p.grading_spec).length) {
      throw new LearningSessionError("invalid_grading_spec", p.item_id);
    }
    const { status, verdict } = gradePresented(p, answer, rulesForContent(GRADER_RULES, p.item_id));
    const correct = verdict === "correct" || verdict === "typo";
    return {
      correct,
      grading: {
        presentation_id: p.presentation_id,
        attempt_no: attemptNo,
        response: answer,
        status,
        verdict,
        client_verdict: clientVerdict,
        selected_option: status === "valid" && answer.kind === "option" && p.option_texts ? p.option_texts.indexOf(answer.value) : null,
        assists
      }
    };
  }
}
function reviewPresentationOrders(sessionId, entries) {
  const orders = {};
  for (const e of entries) {
    if (e.option_count === null) continue;
    if (!Number.isInteger(e.option_count) || e.option_count < 2) {
      throw new LearningSessionError("invalid_plan", `${e.item_id}: sin opciones`);
    }
    orders[e.item_id] = shuffleOrderV1(e.option_count, `${sessionId}:${e.item_id}`);
  }
  return orders;
}
function gradeReviewAttempts(snapshots, rawAttempts, wordByItem) {
  if (!Array.isArray(rawAttempts) || rawAttempts.length === 0 || rawAttempts.length > snapshots.length) {
    throw new LearningSessionError("invalid_attempts");
  }
  const done = /* @__PURE__ */ new Set();
  const attempts = [];
  const gradings = [];
  for (const raw of rawAttempts) {
    const one = gradeReviewAnswer(snapshots, raw, wordByItem);
    if (done.has(one.grading.presentation_id)) throw new LearningSessionError("invalid_sequence");
    done.add(one.grading.presentation_id);
    attempts.push(one.attempt);
    gradings.push(one.grading);
  }
  return { attempts, gradings };
}
var LEARNING_CONTRACT = 2;
function parseClientInfo(raw) {
  const c = raw && typeof raw === "object" ? raw : {};
  const contract = Number.isInteger(c.contract) && c.contract >= 1 && c.contract <= 1e3 ? c.contract : 1;
  const version = typeof c.app_version === "string" && /^[0-9A-Za-z._+-]{1,40}$/.test(c.app_version) ? c.app_version : null;
  const platform = c.platform === "ios" || c.platform === "android" || c.platform === "web" ? c.platform : null;
  return { contract, app_version: version, platform };
}
function gradeRecordedAttempts(snapshots, rawAttempts, planItems) {
  if (!Array.isArray(rawAttempts) || rawAttempts.length === 0 || rawAttempts.length > snapshots.length) {
    throw new LearningSessionError("invalid_attempts");
  }
  const done = /* @__PURE__ */ new Set();
  return rawAttempts.map((raw) => {
    const { grading, attempt, responseMs } = gradeReviewAnswer(snapshots, raw, planItems);
    if (done.has(grading.presentation_id)) throw new LearningSessionError("invalid_sequence");
    done.add(grading.presentation_id);
    return { ...grading, response_ms: responseMs, answer_text: attempt.answer };
  });
}
function gradeReviewAnswer(snapshots, raw, wordByItem, attemptNo = 1) {
  if (!Number.isInteger(attemptNo) || attemptNo < 1 || attemptNo > MAX_REVIEW_ATTEMPTS) {
    throw new LearningSessionError("invalid_attempt_no");
  }
  const a = raw;
  const p = a && typeof a.presentation_id === "number" ? snapshots.find((s) => s.presentation_id === a.presentation_id) : void 0;
  if (!a || !p || p.exercise_id !== null) throw new LearningSessionError("presentation_not_found");
  const word = wordByItem[p.item_id];
  if (!word) throw new LearningSessionError("presentation_not_found");
  const answer = parseUserAnswer(a.answer);
  const assists = parseAssists(a.assists);
  const clientVerdict = a.client_verdict === void 0 || a.client_verdict === null ? null : VERDICTS.includes(a.client_verdict) ? a.client_verdict : (() => {
    throw new LearningSessionError("invalid_client_verdict");
  })();
  const { correct, grading } = gradeOne(p, answer, assists, clientVerdict, attemptNo);
  const responseMs = clipMs(a.response_ms);
  return {
    attempt: {
      word_id: word,
      answer: clipAnswer(serializeAnswer(answer)),
      correct,
      first_try: true,
      response_ms: responseMs
    },
    grading,
    responseMs
  };
}
var keyGraderVersion = (itemId) => isGermanContent(itemId) || isJapaneseContent(itemId) ? LEARNING_GRADER.grader_version : "1.2.0";
var reviewGradingKey = (p) => ({
  grader_version: keyGraderVersion(p.item_id),
  grading_spec: p.grading_spec,
  answer: p.answer,
  accepted_answers: p.accepted_answers ?? null,
  payload: p.payload,
  option_texts: p.option_texts ?? null,
  option_order: p.option_order ?? null,
  explanation: p.explanation_es ?? null
});
function withGradingKeys(items, snapshots) {
  const byId = new Map(
    snapshots.filter((s) => s.exercise_id === null).map((s) => [s.presentation_id, s])
  );
  return items.map((item) => {
    const p = byId.get(item.presentation_id);
    return { ...item, grading_key: p ? reviewGradingKey(p) : null };
  });
}
function gradeWithKey(key, answer) {
  const rules = Object.prototype.hasOwnProperty.call(TEXT_RULES_BY_GRADER, key.grader_version) ? TEXT_RULES_BY_GRADER[key.grader_version] : void 0;
  if (!rules || gradingSpecProblems(key.grading_spec).length) return null;
  try {
    return gradePresented(key, answer, rules);
  } catch {
    return null;
  }
}
export {
  KNOWN_ASSISTS,
  LEARNING_CONTRACT,
  LEARNING_GRADER,
  LearningSessionError,
  MAX_ATTEMPTS_PER_PRESENTATION,
  MAX_REVIEW_ATTEMPTS,
  MAX_SESSION_ATTEMPTS,
  TEXT_RULES_BY_GRADER,
  gradeLessonAttempts,
  gradeRecordedAttempts,
  gradeReviewAnswer,
  gradeReviewAttempts,
  gradeWithKey,
  parseClientInfo,
  parseUserAnswer,
  presentationOrders,
  reviewGradingKey,
  reviewPresentationOrders,
  withGradingKeys
};
