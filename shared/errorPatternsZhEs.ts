/**
 * Patrones de error del chino para hispanohablantes (curso zh<es). Se registra solo al importarse.
 *
 * Al 2026-12-02 no hay intentos de chino en producción: las reglas salen de lo que el español le hace
 * al chino, y cada una exige una señal inequívoca. Cada concepto se reconoce en caracteres Y en pinyin
 * (el alumno escribe pinyin con marcas o números, o caracteres): las palabras se comparan por unidades
 * (un carácter, o una sílaba de pinyin: words(…, 'zh')).
 *
 * - zh.measure_word: clasificador cambiado o que falta, sólo justo después de un número o de 这/那/哪/每.
 * - zh.shi_adjective: 是 delante de un adjetivo («我是高», «我是很高» por «我很高»).
 * - zh.de: 的 que falta o sobra (con la familia y lo cercano, «我妈妈», se puede quitar: no se cuenta).
 * - zh.le_guo: 了 que falta o sobra («我没去了»), o 了 en lugar de 过.
 * - zh.bu_mei: 不 por 没 o al revés («不有»).
 * - zh.ma_question: 吗 en una pregunta con palabra interrogativa, o que falta en una de sí o no.
 * - zh.er_liang: 二 por 两 o al revés.
 * - zh.similar_char: caracteres parecidos (在/再, 买/卖…); 他/她 sólo si la frase en español lo dice.
 * - zh.time_place: el cuándo o el dónde (在 + lugar) movidos detrás del verbo.
 * - zh.adverb_order: 也, 都, 还, 一起… fuera de su lugar.
 * - zh.tone: la misma sílaba con otro tono, o sin tono. No se cuenta el cambio de tono de 一 y 不, 个
 *   (gè / ge), la marca puesta en una sílaba de tono neutro (xièxiè), ni lo que el corrector de la app
 *   ya perdona (se pregunta al mismo corrector: algunas marcas faltantes pasan como tipeo).
 * - zh.spanish_leak: palabras del español que no son pinyin («y», «muy», «pero»).
 * Las expresiones del curso escritas una por otra (谢谢 por 不客气) son una confusión entre ellas.
 * Mover el tiempo al principio («明天我去»), el lugar más adelante, 的 con la familia o 他/她 sin pista
 * es chino válido o no se puede afirmar: se descarta (possibly_valid).
 */
import { canonicalForm, TEXT_RULES, verdictForText } from './answers';
import {
  registerRulePack,
  words,
  type AlignOp,
  type ErrorInput,
  type ErrorTag,
  type IgnoreReason,
  type RuleContext,
} from './errorPatterns';
import { HAN } from './languages';
import { isPinyin, toneless, toneOf, zhUnits } from './pinyinSyllables';

// ---------------------------------------------------------------------------------------------
// Caracteres y su pinyin
// ---------------------------------------------------------------------------------------------

/** Lecturas de los caracteres que usan las reglas (todas las formas posibles, con tono neutro). */
const PY: Readonly<Record<string, readonly string[]>> = Object.fromEntries(
  `个 gè ge|本 běn|只 zhī zhǐ|杯 bēi|张 zhāng|件 jiàn|条 tiáo|位 wèi|口 kǒu|块 kuài|瓶 píng|碗 wǎn|双 shuāng|辆 liàng|家 jiā|节 jié|次 cì|份 fèn|把 bǎ|支 zhī|一 yī yí yì|二 èr|三 sān|四 sì|五 wǔ|六 liù|七 qī|八 bā|九 jiǔ|十 shí|两 liǎng|几 jǐ|这 zhè zhèi zhèr|那 nà nèi nàr|哪 nǎ něi nǎr|每 měi|是 shì|很 hěn|太 tài|非 fēi|常 cháng|真 zhēn|特 tè|别 bié|高 gāo|好 hǎo|忙 máng|累 lèi|大 dà|小 xiǎo|贵 guì|漂 piào|亮 liàng liang|冷 lěng|热 rè|饿 è|渴 kě|兴 xìng|便 pián|宜 yi|多 duō|少 shǎo shao|远 yuǎn|近 jìn|新 xīn|难 nán|的 de|得 de|地 de dì|了 le|过 guò guo|不 bù bú bu|没 méi|吗 ma|呢 ne|我 wǒ|你 nǐ|他 tā|她 tā|它 tā|您 nín|们 men|爸 bà ba|妈 mā ma|哥 gē ge|姐 jiě jie|弟 dì di|妹 mèi mei|朋 péng|友 yǒu you|老 lǎo|儿 ér er|女 nǚ|丈 zhàng|妻 qī|先 xiān|学 xué|公 gōng|国 guó|同 tóng|男 nán|奶 nǎi nai|爷 yé ye|什 shén|么 me|谁 shéi shuí|怎 zěn|为 wèi|今 jīn|明 míng|昨 zuó|天 tiān|后 hòu|前 qián|现 xiàn|在 zài|早 zǎo|上 shàng shang|午 wǔ|中 zhōng|下 xià|晚 wǎn|周 zhōu|末 mò|年 nián|去 qù|以 yǐ|刚 gāng|才 cái|星 xīng|期 qī|日 rì|点 diǎn|半 bàn|也 yě|都 dōu|还 hái|经 jīng|起 qǐ qi|就 jiù|再 zài|谢 xiè xie|客 kè|气 qì qi|见 jiàn|对 duì|关 guān|系 xì xi|安 ān|意 yì|思 sī si`
    .split('|')
    .map((entry) => {
      const [han, ...forms] = entry.split(' ');
      return [han!, forms];
    }),
);

const isHan = (u: string | undefined) => u !== undefined && HAN.test(u);
const isPinyinUnit = (u: string | undefined) => u !== undefined && !isHan(u) && isPinyin(u);
/** Clave para comparar sin tono: el carácter, o la sílaba sin tono. */
const keyOf = (u: string) => (isHan(u) ? u : toneless(u));

/** ¿La unidad es este carácter? En pinyin, con el tono si lo lleva («le» es 了; «lè», 乐). */
function isChar(u: string | undefined, ch: string): boolean {
  if (u === undefined) return false;
  if (u === ch) return true;
  if (isHan(u)) return false;
  const k = toneless(u);
  const t = toneOf(u);
  return (PY[ch] ?? []).some((f) => toneless(f) === k && (t === 0 || toneOf(f) === t));
}

/** ¿La unidad es este carácter, sin mirar el tono? */
function keyIs(u: string | undefined, ch: string): boolean {
  if (u === undefined) return false;
  if (u === ch) return true;
  if (isHan(u)) return false;
  const k = toneless(u);
  return (PY[ch] ?? []).some((f) => toneless(f) === k);
}

const anyOf = (u: string | undefined, chars: string) => [...chars].some((ch) => isChar(u, ch));

/** ¿La palabra (caracteres) empieza en units[i]? */
function wordAt(
  units: readonly string[],
  i: number,
  word: string,
  match: (u: string | undefined, ch: string) => boolean = isChar,
): boolean {
  return [...word].every((ch, k) => match(units[i + k], ch));
}

/** Une unidades para mostrarlas: los caracteres pegados, el pinyin con espacios. */
const join = (units: readonly (string | undefined)[]) => {
  const us = units.filter((u): u is string => Boolean(u));
  return us.some(isHan) ? us.join('') : us.join(' ');
};

/** Una frase tal como la escribió, sin espacios junto a los caracteres. */
const HAN_SPACES = new RegExp(`\\s*(${HAN.source})\\s*`, 'gu');
const display = (s: string) =>
  s
    .trim()
    .replace(HAN_SPACES, '$1')
    .replace(/[。？！.!?]+$/u, '');

// ---------------------------------------------------------------------------------------------
// Listas
// ---------------------------------------------------------------------------------------------

const NUMBERS = '一二三四五六七八九十两几';
const DEMONSTRATIVES = '这那哪每';
const MEASURES = '个本只杯张件条位口块瓶碗双辆家节次份把支';
const DEGREE = ['很', '太', '非常', '真', '特别'];
const ADJECTIVES = [
  '高兴',
  '漂亮',
  '便宜',
  '高',
  '好',
  '忙',
  '累',
  '大',
  '小',
  '贵',
  '冷',
  '热',
  '饿',
  '渴',
  '多',
  '少',
  '远',
  '近',
  '新',
  '难',
];
const PRONOUNS = '我你他她它您';
/** Lo que sigue a un pronombre sin 的: la familia y lo cercano (我妈妈, 我家, 我朋友, 我们学校). */
const KIN = '爸妈哥姐弟妹家朋老儿女丈妻先太学公国同男奶爷';
const QUESTION_WORDS = ['什么', '哪', '谁', '几', '多少', '怎么'];
const TIME_WORDS = [
  '今天',
  '明天',
  '昨天',
  '后天',
  '前天',
  '现在',
  '早上',
  '上午',
  '中午',
  '下午',
  '晚上',
  '每天',
  '周末',
  '今年',
  '明年',
  '去年',
  '以前',
  '以后',
  '刚才',
];
/** 再 sólo en caracteres: en pinyin «zài» es también 在. */
const ADVERBS = ['常常', '经常', '一起', '也', '都', '还', '只', '就', '再'];

/** Caracteres que se parecen (o suenan igual) y se confunden al escribir. */
const SIMILAR: readonly string[] = [
  '在再',
  '的得',
  '的地',
  '得地',
  '做作',
  '做坐',
  '买卖',
  '那哪',
  '大太',
  '人入',
  '己已',
  '未末',
  '午牛',
  '土士',
  '天夫',
  '白百',
];
const similar = (a: string, b: string) => SIMILAR.some((p) => p === a + b || p === b + a);

/** Palabras del español que no son pinyin (un test lo verifica): «la», «mi», «tu», «yo», «de» sí lo son. */
export const ZH_SPANISH_WORDS: ReadonlySet<string> = new Set([
  'y',
  'el',
  'él',
  'los',
  'las',
  'es',
  'soy',
  'eres',
  'son',
  'estoy',
  'con',
  'muy',
  'pero',
  'una',
  'un',
  'no',
  'del',
  'al',
  'por',
  'para',
  'hay',
  'tengo',
  'quiero',
  'hola',
  'gracias',
  'ella',
  'ellos',
  'nosotros',
  'también',
  'bien',
  'hoy',
  'libro',
  'perro',
  'gato',
  'madre',
  'padre',
]);

/** Expresiones del curso y lo que significan. */
export const ZH_EXPRESSIONS: readonly { han: string; pinyin: string; meaning: string }[] = [
  { han: '你好', pinyin: 'nǐ hǎo', meaning: 'hola' },
  { han: '您好', pinyin: 'nín hǎo', meaning: 'hola (formal)' },
  { han: '谢谢', pinyin: 'xièxie', meaning: 'gracias' },
  { han: '不客气', pinyin: 'bú kèqi', meaning: 'de nada' },
  { han: '再见', pinyin: 'zàijiàn', meaning: 'adiós' },
  { han: '对不起', pinyin: 'duìbuqǐ', meaning: 'perdón' },
  { han: '没关系', pinyin: 'méi guānxi', meaning: 'no pasa nada' },
  { han: '早上好', pinyin: 'zǎoshang hǎo', meaning: 'buenos días' },
  { han: '晚上好', pinyin: 'wǎnshang hǎo', meaning: 'buenas noches (al saludar)' },
  { han: '你呢', pinyin: 'nǐ ne', meaning: '¿y tú?' },
];

const isMeasure = (u: string | undefined) => anyOf(u, MEASURES);
const isNumberOrDemonstrative = (u: string | undefined) => anyOf(u, NUMBERS + DEMONSTRATIVES);
const isPronoun = (u: string | undefined) => anyOf(u, PRONOUNS);
const isKin = (u: string | undefined) => anyOf(u, KIN);
/** 的 (en pinyin «de», que también puede ser 得 o 地). */
const isDe = (u: string | undefined) => isChar(u, '的');

/** ¿Hay un pronombre justo antes de units[i]? (我, 我们) */
const pronounBefore = (units: readonly string[], i: number) =>
  isPronoun(units[i - 1]) || (isChar(units[i - 1], '们') && isPronoun(units[i - 2]));

const hasQuestionWord = (units: readonly string[]) =>
  units.some((_, i) => QUESTION_WORDS.some((w) => wordAt(units, i, w)));

/** Lo que sigue a 是: un adjetivo, o un adverbio de grado y su adjetivo («很高»). Largo en unidades. */
function adjectivePhrase(units: readonly string[], i: number): number {
  for (const d of DEGREE) {
    if (!wordAt(units, i, d)) continue;
    const adj = ADJECTIVES.find((a) => wordAt(units, i + d.length, a));
    return d.length + (adj?.length ?? 0);
  }
  const adj = ADJECTIVES.find((a) => wordAt(units, i, a));
  return adj?.length ?? 0;
}

// ---------------------------------------------------------------------------------------------
// Tonos
// ---------------------------------------------------------------------------------------------

/** Una sílaba con otro tono: lo que puso, lo que iba y dónde está en el esperado. */
interface TonePair {
  g: string;
  e: string;
  at: number;
}

/** ¿La misma sílaba con otro tono (o sin tono)? */
const toneOnly = (g: string, e: string) =>
  g !== e && isPinyinUnit(g) && isPinyinUnit(e) && toneless(g) === toneless(e);

/** Diferencias de tono que no son error: 一 y 不 (cambian de tono), 个, la marca en un tono neutro. */
function harmlessTone({ g, e }: TonePair): boolean {
  const k = toneless(e);
  if (k === 'yi' || k === 'bu' || k === 'ge') return true;
  return toneOf(e) === 0 && toneOf(g) > 0;
}

/**
 * ¿El corrector de la app ya acepta la respuesta con sólo estos errores de tono? (sin marcas de 2.º o
 * 4.º tono en toda la frase, o una sílaba en una palabra larga, pasan como tipeo). Si los acepta, no
 * se cuentan: el Coach no marca lo que la app dio por bueno.
 */
function appForgives(ctx: RuleContext, pairs: readonly TonePair[]): boolean {
  if (ctx.input.response.kind !== 'text' || pairs.length === 0) return false;
  const tokens = canonicalForm(ctx.expectedText).split(' ').map(zhUnits);
  if (tokens.flat().length !== ctx.expected.length) return false;
  const swap = new Map(pairs.map((p) => [p.at, p.g]));
  let k = 0;
  const candidate = tokens
    .map((us) =>
      us
        .map((u) => {
          const out = swap.get(k) ?? u;
          k++;
          return out;
        })
        .join(''),
    )
    .join(' ');
  return verdictForText(candidate, [ctx.input.expected, ...ctx.input.accepted], true, TEXT_RULES, {
    open: ctx.input.type === 'short_answer',
  }).correct;
}

/** Los errores de tono que cuentan. */
function countedTones(ctx: RuleContext, pairs: readonly TonePair[]): TonePair[] {
  const counted = pairs.filter((p) => !harmlessTone(p));
  return appForgives(ctx, counted) ? [] : counted;
}

/** Una etiqueta por respuesta; si escribió todo sin tonos, con las frases enteras. */
function toneTag(ctx: RuleContext, counted: readonly TonePair[]): ErrorTag[] {
  if (counted.length === 0) return [];
  const pinyin = ctx.given.filter(isPinyinUnit);
  const bare = pinyin.length >= 2 && pinyin.every((u) => toneOf(u) === 0);
  const given = bare ? display(ctx.givenText) : counted.map((p) => p.g).join(' ');
  const expected = bare ? display(ctx.expectedText) : counted.map((p) => p.e).join(' ');
  return [{ pattern: 'zh.tone', given, expected, pair: [given, expected], confidence: 'high' }];
}

// ---------------------------------------------------------------------------------------------
// Orden: tiempo, lugar y adverbios
// ---------------------------------------------------------------------------------------------

type BlockKind = 'time' | 'place' | 'adverb';
interface Block {
  kind: BlockKind;
  start: number;
  len: number;
}

/** Largo de una expresión de tiempo que empieza en units[i] (0 si no hay). */
function timeAt(units: readonly string[], i: number): number {
  const word = TIME_WORDS.find((w) => wordAt(units, i, w, keyIs));
  if (word) return word.length;
  if (wordAt(units, i, '星期', keyIs) && anyOf(units[i + 2], '一二三四五六天日')) return 3;
  if (keyIs(units[i], '周') && anyOf(units[i + 1], '一二三四五六日')) return 2;
  // Número + 点 (三点, 十二点, 几点), con 半 si sigue.
  let n = 0;
  while (anyOf(units[i + n], NUMBERS)) n++;
  if (n > 0 && keyIs(units[i + n], '点')) return n + 1 + (keyIs(units[i + n + 1], '半') ? 1 : 0);
  return 0;
}

/** Bloques que se pueden mover en el esperado: tiempo (los seguidos, juntos), 在 + lugar, adverbios. */
function blocksOf(units: readonly string[]): Block[] {
  const out: Block[] = [];
  const inTime = new Set<number>();
  for (let i = 0; i < units.length;) {
    let len = 0;
    for (let step = timeAt(units, i); step > 0; step = timeAt(units, i + len)) len += step;
    if (len > 0) {
      out.push({ kind: 'time', start: i, len });
      for (let k = i; k < i + len; k++) inTime.add(k);
      i += len;
    } else i++;
  }
  units.forEach((u, i) => {
    if (inTime.has(i) || !keyIs(u, '在')) return;
    for (let len = Math.min(6, units.length - i); len >= 2; len--) {
      out.push({ kind: 'place', start: i, len });
    }
  });
  units.forEach((_, i) => {
    const adv = ADVERBS.find((a) => wordAt(units, i, a) && (a !== '再' || isHan(units[i])));
    if (adv) out.push({ kind: 'adverb', start: i, len: adv.length });
  });
  return out;
}

/** ¿Lo que va antes es sólo el sujeto (我, 我们, 他们)? */
const subjectOnly = (units: readonly string[]) =>
  units.length > 0 &&
  units.length <= 3 &&
  units.every((u, i) => isPronoun(u) || (i > 0 && isChar(u, '们')));

interface OrderMove {
  kind: BlockKind;
  /** ¿Es un error? (el tiempo o el lugar detrás del verbo, un adverbio fuera de lugar) */
  error: boolean;
  /** Errores de tono en lo demás. */
  tones: TonePair[];
}

/** Un bloque del esperado puesto en otro lugar, con todo lo demás igual (sin contar tonos). */
function orderMove(ctx: RuleContext): OrderMove | null {
  const g = ctx.given;
  const e = ctx.expected;
  if (g.length !== e.length || g.length < 2) return null;
  const gk = g.map(keyOf);
  const ek = e.map(keyOf);
  if (gk.join('|') === ek.join('|')) return null;
  for (const b of blocksOf(e)) {
    const bk = ek.slice(b.start, b.start + b.len);
    for (let q = 0; q + b.len <= g.length; q++) {
      if (q === b.start || !bk.every((k, i) => gk[q + i] === k)) continue;
      const gRest = g.map((_, i) => i).filter((i) => i < q || i >= q + b.len);
      const eRest = e.map((_, i) => i).filter((i) => i < b.start || i >= b.start + b.len);
      if (!gRest.every((gi, n) => gk[gi] === ek[eRest[n]!])) continue;
      const pairs: TonePair[] = [
        ...bk.map((_, i) => ({ g: g[q + i]!, e: e[b.start + i]!, at: b.start + i })),
        ...gRest.map((gi, n) => ({ g: g[gi]!, e: e[eRest[n]!]!, at: eRest[n]! })),
      ].filter((p) => toneOnly(p.g, p.e));
      const later = q > b.start;
      let error: boolean;
      if (b.kind === 'time') {
        // Al principio o detrás del sujeto también es chino («明天我去», «我明天去»).
        error = later && q > 0 && !subjectOnly(g.slice(0, q)) && !(b.start === 0 && q <= 3);
      } else if (b.kind === 'place') {
        error = later;
      } else {
        error = true;
      }
      return { kind: b.kind, error, tones: pairs };
    }
  }
  return null;
}

// ---------------------------------------------------------------------------------------------
// 他 / 她
// ---------------------------------------------------------------------------------------------

/** ¿La frase en español dice de quién se habla? «ella(s)» sin «él/ellos», o al revés. */
function genderSignal(input: ErrorInput): '她' | '他' | null {
  const s = (input.stimulus ?? '').toLowerCase();
  const f = /(?<!\p{L})ellas?(?!\p{L})/u.test(s);
  const m = /(?<!\p{L})(él|ellos)(?!\p{L})/u.test(s);
  if (f && !m) return '她';
  if (m && !f) return '他';
  return null;
}

const heShe = (g: string, e: string) => (g === '他' && e === '她') || (g === '她' && e === '他');

// ---------------------------------------------------------------------------------------------
// Reglas
// ---------------------------------------------------------------------------------------------

/** Índice en la respuesta de cada operación (las que tienen palabra de la persona). */
function givenIndex(ops: readonly AlignOp[]): Map<AlignOp, number> {
  const out = new Map<AlignOp, number>();
  let gi = 0;
  for (const o of ops) {
    if (o.op === 'del') continue;
    out.set(o, gi++);
  }
  return out;
}

/** ¿Este 的 se puede quitar o poner? (pronombre + familia o algo cercano) */
const optionalDe = (units: readonly string[], i: number) =>
  pronounBefore(units, i) && isKin(units[i + 1]);

function classify(ctx: RuleContext): { tags: ErrorTag[]; used: Set<AlignOp> } {
  const tags: ErrorTag[] = [];
  const used = new Set<AlignOp>();
  const tag = (o: AlignOp, t: ErrorTag | null) => {
    if (t) tags.push(t);
    used.add(o);
  };
  const { given, expected, ops } = ctx;
  const gi = givenIndex(ops);
  const tones: TonePair[] = [];
  const signal = genderSignal(ctx.input);

  for (const o of ops) {
    if (o.op === 'eq') continue;
    const j = o.at;
    const prev = expected[j - 1];

    if (o.op === 'sub') {
      const { given: g, expected: e } = o;
      const next = expected[j + 1];
      if (toneOnly(g, e)) {
        tones.push({ g, e, at: j });
        used.add(o);
        continue;
      }
      if (ZH_SPANISH_WORDS.has(g)) {
        tag(o, {
          pattern: 'zh.spanish_leak',
          given: g,
          expected: e,
          pair: [g, e],
          confidence: 'high',
        });
        continue;
      }
      if ((isChar(g, '二') && isChar(e, '两')) || (isChar(g, '两') && isChar(e, '二'))) {
        const pair = [join([g, next]), join([e, next])] as const;
        tag(o, {
          pattern: 'zh.er_liang',
          given: pair[0],
          expected: pair[1],
          pair,
          confidence: 'high',
        });
        continue;
      }
      if ((isChar(g, '不') && isChar(e, '没')) || (isChar(g, '没') && isChar(e, '不'))) {
        const pair = [join([g, next]), join([e, next])] as const;
        tag(o, {
          pattern: 'zh.bu_mei',
          given: pair[0],
          expected: pair[1],
          pair,
          confidence: 'high',
        });
        continue;
      }
      if ((isChar(g, '了') && isChar(e, '过')) || (isChar(g, '过') && isChar(e, '了'))) {
        const pair = [join([prev, g]), join([prev, e])] as const;
        tag(o, {
          pattern: 'zh.le_guo',
          given: pair[0],
          expected: pair[1],
          pair,
          confidence: 'high',
        });
        continue;
      }
      if (isMeasure(e) && isNumberOrDemonstrative(prev) && isMeasure(g)) {
        tag(o, {
          pattern: 'zh.measure_word',
          given: g,
          expected: e,
          pair: [g, e],
          confidence: 'high',
        });
        continue;
      }
      if (isChar(g, '是') && adjectivePhrase(expected, j) > 0) {
        const adj = expected.slice(j + 1, j + adjectivePhrase(expected, j));
        const pair = [join([g, ...adj]), join([e, ...adj])] as const;
        tag(o, {
          pattern: 'zh.shi_adjective',
          given: pair[0],
          expected: pair[1],
          pair,
          confidence: 'high',
        });
        continue;
      }
      if (heShe(g, e)) {
        // Sin una pista en la frase, las dos pueden valer: no se afirma nada.
        tag(
          o,
          signal === e
            ? {
                pattern: 'zh.similar_char',
                given: g,
                expected: e,
                pair: [g, e],
                confidence: 'high',
              }
            : null,
        );
        continue;
      }
      if (isHan(g) && isHan(e) && similar(g, e)) {
        const confidence = ctx.input.response.kind === 'option' ? 'high' : 'medium';
        tag(o, { pattern: 'zh.similar_char', given: g, expected: e, pair: [g, e], confidence });
        continue;
      }
    } else if (o.op === 'del') {
      const e = o.expected;
      const next = expected[j + 1];
      if (isMeasure(e) && isNumberOrDemonstrative(prev)) {
        tag(o, {
          pattern: 'zh.measure_word',
          given: '',
          expected: join([prev, e]),
          pair: [join([prev, next]), join([prev, e, next])],
          confidence: 'high',
        });
        continue;
      }
      if (isDe(e)) {
        if (optionalDe(expected, j)) {
          tag(o, null);
          continue;
        }
        // En pinyin «de» puede ser 的, 得 o 地: sólo tras un pronombre es seguro 的.
        if (isHan(e) ? e === '的' : pronounBefore(expected, j)) {
          const pair = [join([prev, next]), join([prev, e, next])] as const;
          tag(o, { pattern: 'zh.de', given: pair[0], expected: pair[1], pair, confidence: 'high' });
          continue;
        }
      }
      if (isChar(e, '了')) {
        const pair = [join([prev]), join([prev, e])] as const;
        tag(o, {
          pattern: 'zh.le_guo',
          given: pair[0],
          expected: pair[1],
          pair,
          confidence: 'high',
        });
        continue;
      }
      if (isChar(e, '吗') && j === expected.length - 1 && !hasQuestionWord(expected)) {
        const pair = [display(ctx.givenText), display(ctx.expectedText)] as const;
        tag(o, {
          pattern: 'zh.ma_question',
          given: pair[0],
          expected: pair[1],
          pair,
          confidence: 'high',
        });
        continue;
      }
    } else {
      const u = o.given;
      const k = gi.get(o)!;
      const gPrev = given[k - 1];
      const gNext = given[k + 1];
      if (ZH_SPANISH_WORDS.has(u)) {
        tag(o, { pattern: 'zh.spanish_leak', given: u, expected: '', confidence: 'high' });
        continue;
      }
      if (isChar(u, '是') && adjectivePhrase(expected, j) > 0) {
        const adj = expected.slice(j, j + adjectivePhrase(expected, j));
        const pair = [join([u, ...adj]), join(adj)] as const;
        tag(o, {
          pattern: 'zh.shi_adjective',
          given: pair[0],
          expected: pair[1],
          pair,
          confidence: 'high',
        });
        continue;
      }
      if (isDe(u) && (isHan(u) ? u === '的' : pronounBefore(given, k))) {
        if (optionalDe(given, k)) {
          tag(o, null);
          continue;
        }
        const pair = [join([gPrev, u, gNext]), join([gPrev, gNext])] as const;
        tag(o, { pattern: 'zh.de', given: pair[0], expected: pair[1], pair, confidence: 'medium' });
        continue;
      }
      if (isChar(u, '了')) {
        const pair = [join([gPrev, u]), join([gPrev])] as const;
        tag(o, {
          pattern: 'zh.le_guo',
          given: pair[0],
          expected: pair[1],
          pair,
          confidence: 'medium',
        });
        continue;
      }
      if (isChar(u, '吗') && hasQuestionWord(expected)) {
        const pair = [display(ctx.givenText), display(ctx.expectedText)] as const;
        tag(o, {
          pattern: 'zh.ma_question',
          given: pair[0],
          expected: pair[1],
          pair,
          confidence: 'high',
        });
        continue;
      }
    }
  }
  tags.push(...toneTag(ctx, countedTones(ctx, tones)));
  return { tags, used };
}

/** La expresión del curso más larga dentro de una frase (sin mirar tonos). */
function findExpression(units: readonly string[]): (typeof ZH_EXPRESSIONS)[number] | null {
  let best: (typeof ZH_EXPRESSIONS)[number] | null = null;
  for (const x of ZH_EXPRESSIONS) {
    const len = [...x.han].length;
    if (best && len <= [...best.han].length) continue;
    if (units.some((_, i) => wordAt(units, i, x.han, keyIs))) best = x;
  }
  return best;
}

/** 你好 / 您好: las dos saludan; no es un error. */
const sameGreeting = (a: string, b: string) => [a, b].every((x) => x === '你好' || x === '您好');

/**
 * La respuesta entera reconocida antes de descartarla: una expresión del curso por otra, o la frase
 * con un bloque movido (si no, con un bloque largo parecería «otra frase»).
 */
function wholeAnswer(ctx: RuleContext): ErrorTag[] | null {
  const { given: g, expected: e } = ctx;
  // Escuchar y elegir: la misma frase con otros tonos («ní hāo» por «nǐ hǎo») es el tono, no otra frase.
  if (
    ctx.input.type === 'listen_choice' &&
    g.length === e.length &&
    g.some((u, i) => toneOnly(u, e[i]!)) &&
    g.every((u, i) => u === e[i] || toneOnly(u, e[i]!))
  ) {
    const pair = [display(ctx.givenText), display(ctx.expectedText)] as const;
    return [{ pattern: 'zh.tone', given: pair[0], expected: pair[1], pair, confidence: 'high' }];
  }
  if (ctx.input.response.kind === 'text') {
    const wanted = findExpression(ctx.expected);
    const wrote = findExpression(ctx.given);
    if (
      wanted &&
      wrote &&
      wanted.han !== wrote.han &&
      !sameGreeting(wanted.han, wrote.han) &&
      !ctx.expected.some((_, i) => wordAt(ctx.expected, i, wrote.han, keyIs))
    ) {
      return [
        {
          pattern: 'confusion',
          given: wrote.han,
          expected: wanted.han,
          pair: [wrote.han, wanted.han],
          confidence: 'high',
        },
      ];
    }
  }
  const move = orderMove(ctx);
  if (!move) {
    // Armar la frase: las mismas fichas en otro orden (sin un bloque que se pueda nombrar).
    const sorted = (us: readonly string[]) => [...us].sort().join('|');
    if (ctx.input.response.kind === 'tokens' && sorted(g) === sorted(e) && g.join() !== e.join()) {
      const pair = [display(ctx.givenText), display(ctx.expectedText)] as const;
      return [{ pattern: 'word_order', given: pair[0], expected: pair[1], confidence: 'high' }];
    }
    return null;
  }
  // Un orden válido (el tiempo al principio) con algún tono mal: sólo el tono.
  if (!move.error) {
    const tones = toneTag(ctx, countedTones(ctx, move.tones));
    return tones.length > 0 ? tones : null;
  }
  const given = display(ctx.givenText);
  const expected = display(ctx.expectedText);
  return [
    {
      pattern: move.kind === 'adverb' ? 'zh.adverb_order' : 'zh.time_place',
      given,
      expected,
      pair: [given, expected],
      confidence: 'high',
    },
    ...toneTag(ctx, countedTones(ctx, move.tones)),
  ];
}

/** Escribió en español, o no recordaba la expresión: otra frase. */
function ignore(ctx: RuleContext): IgnoreReason | null {
  if (ctx.input.response.kind !== 'text') return null;
  const tokens = canonicalForm(ctx.givenText).split(' ').filter(Boolean);
  const spanish = tokens.filter(
    (t) => !HAN.test(t) && /^\p{L}+$/u.test(t) && (ZH_SPANISH_WORDS.has(t) || !isPinyin(t)),
  ).length;
  if (tokens.length >= 2 && spanish * 2 > tokens.length) return 'off_target';
  const wanted = findExpression(ctx.expected);
  if (!wanted || [...wanted.han].length !== ctx.expected.length) return null;
  return findExpression(ctx.given) ? null : 'off_target';
}

/**
 * Chino válido que la respuesta esperada no cubre, o lo que no se puede afirmar: el tiempo al
 * principio, el lugar más adelante, 的 con la familia, 他/她 sin pista, tonos que no cuentan.
 */
function possiblyValid(ctx: RuleContext): boolean {
  const move = orderMove(ctx);
  if (move) return !move.error && countedTones(ctx, move.tones).length === 0;
  if (ctx.input.response.kind === 'text') {
    const wanted = findExpression(ctx.expected);
    const wrote = findExpression(ctx.given);
    if (wanted && wrote && sameGreeting(wanted.han, wrote.han) && wanted.han !== wrote.han) {
      return ctx.expected.length === [...wanted.han].length;
    }
  }
  const nonEq = ctx.ops.filter((o) => o.op !== 'eq');
  if (nonEq.length === 0) return false;
  const gi = givenIndex(ctx.ops);
  const signal = genderSignal(ctx.input);
  const tones: TonePair[] = [];
  const harmless = nonEq.every((o) => {
    if (o.op === 'sub') {
      if (toneOnly(o.given, o.expected)) {
        tones.push({ g: o.given, e: o.expected, at: o.at });
        return true;
      }
      return heShe(o.given, o.expected) && signal !== o.expected;
    }
    if (o.op === 'del') return isDe(o.expected) && optionalDe(ctx.expected, o.at);
    return isDe(o.given) && optionalDe(ctx.given, gi.get(o)!);
  });
  return harmless && countedTones(ctx, tones).length === 0;
}

/** Lo genérico afinado con lo que se sabe del chino. */
function retag(t: ErrorTag): ErrorTag {
  if ((t.pattern === 'sound_alike' || t.pattern === 'confusion') && t.pair) {
    const [a, b] = t.pair.map((x) => words(x, 'zh'));
    if (a && b && a.length === b.length && a.some((u, i) => toneOnly(u, b[i]!))) {
      if (a.every((u, i) => u === b[i] || toneOnly(u, b[i]!))) return { ...t, pattern: 'zh.tone' };
    }
    if (t.pattern === 'confusion' && isHan(t.pair[0]) && similar(t.pair[0], t.pair[1])) {
      return { ...t, pattern: 'zh.similar_char' };
    }
  }
  return t;
}

registerRulePack('zh', 'es', { classify, wholeAnswer, ignore, retag, possiblyValid });
