/**
 * Pinyin para el chino que la app muestra fuera del curso (Ranked: banco de palabras, frases,
 * imágenes y Word Rush). El diccionario de la app sólo conoce el vocabulario del curso: a Ranked le
 * faltaba pinyin («蛋糕» sin nada encima) y una palabra del curso suelta podía leerse mal en otro
 * contexto (教 jiāo en 教育, 种 zhòng en 这种). Se genera con pinyin-pro (sólo para este script, no
 * entra a la app) y se guarda en src/features/learning/zhFallbackReadings.generated.ts:
 *
 * - ZH_FALLBACK_READINGS: palabras enteras que el curso no enseña (蛋糕 dàngāo), separadas con su
 *   contexto. Sólo se usan donde el curso no encuentra nada: lo del curso no cambia.
 * - ZH_TEXT_READINGS: para cada texto de Ranked que con los diccionarios se leería mal, su lectura en
 *   contexto (una sílaba por carácter; «r» = erhua). La app la usa cuando muestra ese texto exacto.
 *
 * Criterio por carácter cuando el diccionario y el contexto no coinciden (ver decide()):
 * - Palabra del curso de varios caracteres con tono neutro (早上 zǎoshang, 知道 zhīdao): manda el curso.
 * - 一 y 不 con su cambio de tono (yí ge, bú shì), y 个 neutro (ge): como escribe el curso.
 * - Lo que vino del respaldo: la lectura en contexto.
 * - El resto (得 de/dé, 过 guo/guò, …) se decidió a mano en MANUAL, texto por texto.
 *
 * Uso: npm run content:zh-readings (después de cambiar el banco de Ranked). El test
 * src/features/learning/__tests__/zhFallbackReadings.test.ts avisa si algo quedó sin decidir.
 */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { OutputFormat, pinyin, segment } from 'pinyin-pro';

import { HAN } from '../shared/languages';
import { splitPinyin } from '../shared/pinyinSyllables';
import {
  joinSyllables,
  readingDictionary,
  segmentReadings,
  type ReadingDictionary,
} from '../shared/readings';
import { zhCourseDictionary, zhRankedTexts } from '../content/zh-ranked-texts';

const OUT = join(__dirname, '../src/features/learning/zhFallbackReadings.generated.ts');

const isAllHan = (s: string) => s.length > 0 && [...s].every((ch) => HAN.test(ch));
const norm = (s: string) => s.normalize('NFC').toLowerCase();
const toneless = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '');

/** 儿 que es una palabra o parte de una (女儿 nǚ'ér), no erhua. */
const NOT_ERHUA = new Set(['女儿', '儿子', '儿童', '婴儿', '幼儿', '孤儿', '健儿', '胎儿', '儿女']);

/**
 * Correcciones a pinyin-pro, revisadas a mano (2026-12-05, lectura de todo el chino de Ranked). Se
 * aplican donde aparezca la secuencia, en cualquier texto, y mandan sobre el curso y el contexto.
 */
export const WORD_FIXES: Readonly<Record<string, string>> = {
  // Lecturas de diccionario que pinyin-pro erra.
  一朝一夕: 'yì zhāo yì xī',
  粘贴: 'zhān tiē',
  一针见血: 'yì zhēn jiàn xiě',
  一言为定: 'yì yán wéi dìng',
  // 为 wéi («ser, como»): 选为, 以…为.
  选为: 'xuǎn wéi',
  以事实为依据: 'yǐ shì shí wéi yī jù',
  // 应 yīng («deber»), no yìng (responder).
  我们应尽量: 'wǒ men yīng jǐn liàng',
  // 地 de, partícula de adverbio (no dì, «suelo»).
  深深地: 'shēn shēn de',
  深刻地: 'shēn kè de',
  废寝忘食地: 'fèi qǐn wàng shí de',
  // 难 + 得 (de): «tan difícil que…», no 难得 nándé («raro»).
  难得让人: 'nán de ràng rén',
  // 中 + 行不通, no 中行 zhōngháng (Banco de China).
  实践中行不通: 'shí jiàn zhōng xíng bu tōng',
  // 过 guo de experiencia.
  遇到过: 'yù dào guo',
  // 不 neutro en los complementos potenciales (como los diccionarios: shòubuliǎo).
  受不了: 'shòu bu liǎo',
  吃不完: 'chī bu wán',
  吃不成: 'chī bu chéng',
  听不懂: 'tīng bu dǒng',
  想不起来: 'xiǎng bu qǐ lái',
  搬不动: 'bān bu dòng',
  看不清楚: 'kàn bu qīng chu',
  离不开: 'lí bu kāi',
  说不出: 'shuō bu chū',
  行不通: 'xíng bu tōng',
  来不及: 'lái bu jí',
  // Tono neutro de uso general.
  商量: 'shāng liang',
  意思: 'yì si',
};

/** Palabras que pinyin-pro separa mal en una frase: no entran al respaldo. */
const BAD_TOKENS = new Set(['中行']);

/**
 * Sílabas en contexto (la frase entera: 了 le / liǎo, 得 de / dé), una por carácter chino; el 儿 de
 * erhua (差点儿, 这儿) es «r». `fixed`: posiciones corregidas por WORD_FIXES.
 */
function contextSyllables(text: string): string[] & { fixed?: Set<number> } {
  const chars = [...text];
  const sylls = pinyin(text, { type: 'array', toneType: 'symbol' });
  if (sylls.length !== chars.length) return [];
  const out: string[] & { fixed?: Set<number> } = chars.map((ch, i) => {
    if (!HAN.test(ch)) return ch;
    const prev = chars[i - 1];
    const erhua =
      ch === '儿' &&
      prev !== undefined &&
      HAN.test(prev) &&
      !NOT_ERHUA.has(prev + ch) &&
      !NOT_ERHUA.has(ch + (chars[i + 1] ?? ''));
    return erhua ? 'r' : norm(sylls[i]!);
  });
  out.fixed = new Set();
  for (const [word, reading] of Object.entries(WORD_FIXES)) {
    const fix = reading.split(' ');
    const len = [...word].length;
    for (let at = text.indexOf(word); at >= 0; at = text.indexOf(word, at + 1)) {
      const from = [...text.slice(0, at)].length;
      for (let k = 0; k < len; k++) {
        out[from + k] = fix[k]!;
        out.fixed.add(from + k);
      }
    }
  }
  return out;
}

/** Lectura de una palabra del diccionario → sílabas por carácter («zǎoshang» → zǎo, shang). */
function wordSyllables(hanzi: string, reading: string): string[] | null {
  const chars = [...hanzi];
  const parts = reading.split(/[\s'’-]+/).flatMap((p) => splitPinyin(p) ?? [null]);
  if (parts.some((p) => p === null)) return null;
  const sylls = parts.map((p) => norm(p!));
  // Erhua (一点儿 yìdiǎnr): la última sílaba lleva la «r» del 儿.
  if (sylls.length === chars.length - 1 && chars.at(-1) === '儿' && sylls.at(-1)!.endsWith('r'))
    return [...sylls.slice(0, -1), sylls.at(-1)!.slice(0, -1), 'r'];
  return sylls.length === chars.length ? sylls : null;
}

interface Shown {
  syll: string | null;
  source: 'curso' | 'respaldo' | null;
  word: string;
}

/** Lo que mostrarían los diccionarios, carácter por carácter. */
function shownSyllables(text: string, dict: ReadingDictionary, fallback: ReadingDictionary) {
  const out: Shown[] = [];
  for (const seg of segmentReadings(text, dict, fallback)) {
    const sylls = seg.reading && HAN.test(seg.text) ? wordSyllables(seg.text, seg.reading) : null;
    const source = seg.reading ? (dict.has(seg.text) ? 'curso' : 'respaldo') : null;
    [...seg.text].forEach((_, i) => out.push({ syll: sylls?.[i] ?? null, source, word: seg.text }));
  }
  return out;
}

/**
 * Decididos a mano: «texto|posición» → sílaba (posición = índice del carácter en el texto). Cada uno
 * revisado en contexto (2026-12-05). `null` = lo que muestra el diccionario está bien.
 */
export const MANUAL: Readonly<Record<string, string | null>> = {
  // 得 dé (obtener) en palabras y chengyu; de (partícula de grado) después de un verbo o adjetivo.
  '一举两得|3': 'dé',
  '不得不|1': 'dé',
  '不得而知|1': 'dé',
  '事故的原因至今不得而知。|8': 'dé',
  '他凭借自己的努力获得了成功。|9': 'dé',
  '凭借自己的努力他获得了成功。|9': 'dé',
  '他的努力终于得到了回报。|6': 'dé',
  '值得|1': 'dé',
  '这种现象值得深思。|5': 'dé',
  '这部电影值得一看。|5': 'dé',
  '哭笑不得|3': 'dé',
  '她不得不放弃这个机会。|2': 'dé',
  '得不偿失|0': 'dé',
  '得到|0': 'dé',
  '得寸进尺|0': 'dé',
  '获得|1': 'dé',
  '该项目尚未获得批准。|6': 'dé',
  '这次旅行真是一举两得。|9': 'dé',
  '这项政策已得到广泛支持。|5': 'dé',
  '他忙得没时间吃饭。|2': null,
  '他紧张得手都在发抖。|3': null,
  '他累得说不出话来。|2': null,
  '他跑得越来越快。|2': null,
  '她唱得特别好听。|2': null,
  '她对孩子关怀得无微不至。|6': null,
  '她激动得哭了起来。|3': null,
  '孩子们玩得忘了时间。|4': null,
  '我把房间打扫得干干净净。|6': null,
  '这个箱子重得搬不动。|5': null,
  '这件衣服洗得很干净。|5': null,
  '这场比赛输得太可惜了。|5': null,
  '这道菜做得太咸了。|4': null,
  // Ficha suelta de una frase para ordenar (唱得, 洗得…): la partícula.
  '得|0': null,
  // 了 liǎo en 了如指掌, 一目了然 y 受不了; suelto (ficha de frase) es la partícula le.
  '一目了然|2': 'liǎo',
  '了如指掌|0': 'liǎo',
  '他对这里了如指掌。|4': 'liǎo',
  '受不了|2': 'liǎo',
  '我实在受不了这么热的天气。|5': 'liǎo',
  '这么热的天气我实在受不了。|11': 'liǎo',
  '了|0': null,
  // 过 guo de experiencia (去过, 遇到过); guò como verbo o en palabras (错过, 过敏, 通过).
  '你去过什么地方？|2': null,
  '去过|1': null,
  '我从来没去过国外。|5': null,
  '我从来没遇到过这种情况。|6': null,
  '这种情况我从来没遇到过。|10': null,
  '遇到过|2': null,
  '过|0': null,
  '我差点儿错过火车。|5': 'guò',
  '错过|1': 'guò',
  // «Enseña muy bien»: 教 jiāo (verbo) y 得 de (partícula), como en el curso.
  '陈老师教得很好。|3': null,
  '陈老师教得很好。|4': null,
  '过敏|0': 'guò',
  '通过|1': 'guò',
  // 着 zháo en 着急.
  '着急|0': 'zháo',
  '你越着急越容易出错。|2': 'zháo',
  // 几 jī en 几乎; 好 hào en 好高骛远; 更 gēng en 更新 y 自力更生; 要 yāo en 要求.
  '几乎|0': 'jī',
  '好高骛远|0': 'hào',
  '更新|0': 'gēng',
  '自力更生|2': 'gēng',
  '要求|0': 'yāo',
  '这份工作对英语的要求很高。|8': 'yāo',
  // 教 jiào en sustantivos (教育, 教训, 宗教…); suelto (ficha de frase) es el verbo jiāo.
  '宗教|1': 'jiào',
  '教堂|0': 'jiào',
  '教授|0': 'jiào',
  '教育|0': 'jiào',
  '教训|0': 'jiào',
  '我们务必吸取这次的教训。|9': 'jiào',
  '由此可见教育的作用至关重要。|4': 'jiào',
  '教|0': null,
  // 种 zhǒng (clase) en 这种; el curso tiene 种 zhòng (plantar).
  '这种|1': 'zhǒng',
  '这种做法势必引起不满。|1': 'zhǒng',
  '这种情况我从来没遇到过。|1': 'zhǒng',
  '这种现象值得深思。|1': 'zhǒng',
  '我从来没遇到过这种情况。|8': 'zhǒng',
  // 谁: el curso usa shéi (la lectura más común hablada).
  '谁|0': null,
  '那是谁的包？|2': null,
  // Fichas sueltas: 地 viene de frases con adverbio (深深地…): de; 应 de «我们应尽量…»: yīng.
  '地|0': 'de',
  '应|0': 'yīng',
};

type Decision = { syll: string } | { unresolved: string };

function decide(text: string, i: number, shown: Shown, ctx: string, fixed: boolean): Decision {
  const ch = [...text][i]!;
  // Lo revisado a mano manda, aunque el curso y pinyin-pro coincidan (地 dì en 深深地).
  const manual = MANUAL[`${text}|${i}`];
  if (manual !== undefined) return { syll: manual ?? shown.syll ?? ctx };
  if (fixed) return { syll: ctx };
  if (shown.syll !== null && norm(shown.syll) === ctx) return { syll: shown.syll };
  if (shown.syll === null || shown.source === 'respaldo') return { syll: ctx };
  // Palabra del curso de varios caracteres: su tono neutro es el del curso (早上 zǎoshang).
  if ([...shown.word].length > 1 && toneless(shown.syll) === toneless(ctx))
    return { syll: shown.syll };
  // Cambio de tono de 一 y 不, y 个 neutro: como lo escribe el curso en las frases.
  if ((ch === '一' || ch === '不') && toneless(shown.syll) === toneless(ctx)) return { syll: ctx };
  if (ch === '个' && ctx === 'ge') return { syll: ctx };
  return { unresolved: `${ch}: ${shown.syll} (curso «${shown.word}») vs ${ctx}` };
}

export interface ZhReadingsBuild {
  fallback: Record<string, string>;
  texts: Record<string, string>;
  unresolved: string[];
}

const sortedObject = (entries: Iterable<[string, string]>) =>
  Object.fromEntries([...entries].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));

export function buildZhReadings(): ZhReadingsBuild {
  const dict = readingDictionary(zhCourseDictionary());
  const rankedTexts = zhRankedTexts();

  // 1. Respaldo: palabras enteras (con su lectura en contexto) que el curso no tiene.
  const fallback = new Map<string, string>();
  for (const text of rankedTexts) {
    const ctx = contextSyllables(text);
    const add = (hanzi: string, sylls: string[]) => {
      if (!isAllHan(hanzi) || dict.has(hanzi) || fallback.has(hanzi) || BAD_TOKENS.has(hanzi))
        return;
      // 儿 suelto es ér (la «r» del erhua sólo va pegada a la palabra).
      if (sylls.length === 1 && sylls[0] === 'r') return;
      fallback.set(hanzi, joinSyllables(sylls));
    };
    // Palabra suelta del banco (蛋糕) o chengyu: entera (pinyin-pro a veces la parte en caracteres).
    if (isAllHan(text) && [...text].length <= 4) add(text, ctx);
    let pos = 0;
    for (const token of segment(text, { format: OutputFormat.AllSegment, segmentit: 2 })) {
      const from = pos;
      pos += [...token.origin].length;
      add(token.origin, ctx.slice(from, pos));
    }
  }

  // 2. Textos que con los diccionarios se leerían mal: su lectura en contexto.
  const texts = new Map<string, string>();
  const unresolved: string[] = [];
  for (const text of rankedTexts) {
    const chars = [...text];
    const ctx = contextSyllables(text);
    const shown = shownSyllables(text, dict, fallback);
    if (ctx.length !== chars.length || shown.length !== chars.length) {
      unresolved.push(`${text}: no se pudo alinear`);
      continue;
    }
    const final: string[] = [];
    let differs = false;
    chars.forEach((ch, i) => {
      if (!HAN.test(ch)) return;
      const d = decide(text, i, shown[i]!, ctx[i]!, ctx.fixed?.has(i) ?? false);
      if ('unresolved' in d) {
        unresolved.push(`${text}|${i} ${d.unresolved}`);
        final.push(shown[i]!.syll ?? ctx[i]!);
        return;
      }
      if (d.syll !== shown[i]!.syll) differs = true;
      final.push(d.syll);
    });
    if (differs) texts.set(text, final.join(' '));
  }
  return { fallback: sortedObject(fallback), texts: sortedObject(texts), unresolved };
}

if (require.main === module) {
  const { fallback, texts, unresolved } = buildZhReadings();
  const entries = (o: Record<string, string>) =>
    Object.entries(o)
      .map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`)
      .join('\n');
  writeFileSync(
    OUT,
    `// Generado por scripts/build-zh-fallback-readings.ts (npm run content:zh-readings). No editar a mano.\n\n` +
      `/** Palabras del chino de Ranked que el curso no enseña, con su pinyin. */\n` +
      `export const ZH_FALLBACK_READINGS: Readonly<Record<string, string>> = {\n${entries(fallback)}\n};\n\n` +
      `/** Textos de Ranked con su pinyin en contexto: una sílaba por carácter chino («r» = erhua). */\n` +
      `export const ZH_TEXT_READINGS: Readonly<Record<string, string>> = {\n${entries(texts)}\n};\n`,
  );
  console.log(
    `${Object.keys(fallback).length} palabras, ${Object.keys(texts).length} textos → ${OUT}`,
  );
  if (unresolved.length) {
    console.log(`Sin decidir (${unresolved.length}):\n${unresolved.join('\n')}`);
    process.exitCode = 1;
  }
}
