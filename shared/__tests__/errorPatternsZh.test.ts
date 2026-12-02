import { zhFullDictionary } from '../../content/zh-checks';
import { coachKit } from '../coachKits';
import {
  classifyError,
  describePattern,
  summarizePatterns,
  type ErrorInput,
  type PatternSummary,
} from '../coachPatterns';
import { buildCoachSession } from '../coachSession';
import { words } from '../errorPatterns';
import { ZH_EXPRESSIONS, ZH_SPANISH_WORDS } from '../errorPatternsZhEs';
import { splitPinyin } from '../pinyinSyllables';
import { unreadHan } from '../readings';
import { expectPlayable } from './fixtures/coachPlayable';

/**
 * Chino para hispanohablantes. Al 2026-12-02 no hay intentos de chino en producción: todos los casos
 * son típicos, escritos a mano. Las respuestas se escriben como en el curso: pinyin con espacios por
 * palabra (la canónica) y valen los caracteres, el pinyin sin espacios y los números de tono.
 */
const zh = (e: Omit<ErrorInput, 'target' | 'source' | 'accepted'> & { accepted?: string[] }) =>
  ({ target: 'zh', source: 'es', accepted: [], ...e }) as ErrorInput;
const text = (value: string) => ({ kind: 'text', value }) as const;
const option = (value: string) => ({ kind: 'option', value }) as const;
const course = { target: 'zh', source: 'es' };

/** La respuesta canónica en pinyin y sus aceptadas (caracteres y pinyin sin espacios), como el curso. */
const item = (pinyin: string, hanzi: string, more: string[] = []) => ({
  expected: pinyin,
  accepted: [hanzi, pinyin.replace(/\s+/g, ''), ...more],
});
const write = (it: ReturnType<typeof item>, answer: string, stimulus = 'x') =>
  classifyError(
    zh({
      type: 'translate_write',
      stimulus,
      expected: it.expected,
      accepted: it.accepted,
      response: text(answer),
    }),
  );
const patterns = (it: ReturnType<typeof item>, answer: string, stimulus?: string) =>
  write(it, answer, stimulus).tags.map((t) => t.pattern);
const pick = (sentence: string, expected: string, chosen: string) =>
  classifyError(
    zh({
      type: 'fill_blank',
      stimulus: sentence,
      expected,
      options: [expected, chosen],
      response: option(chosen),
    }),
  ).tags.map((t) => t.pattern);
const title = (it: ReturnType<typeof item>, answer: string, stimulus?: string) =>
  describePattern(summarizePatterns([write(it, answer, stimulus)])[0]!, course).title;

describe('sílabas de pinyin', () => {
  it('separa con la menor cantidad de sílabas, en el apóstrofo y con erhua', () => {
    expect(splitPinyin('xian')).toEqual(['xian']);
    expect(splitPinyin("Xī'ān")).toEqual(['xī', 'ān']);
    expect(splitPinyin('shǒujī')).toEqual(['shǒu', 'jī']);
    expect(splitPinyin('nǎr')).toEqual(['nǎr']);
    expect(splitPinyin('yìdiǎnr')).toEqual(['yì', 'diǎnr']);
    expect(splitPinyin('lǜ')).toEqual(['lǜ']);
    expect(splitPinyin('duìbuqǐ')).toEqual(['duì', 'bu', 'qǐ']);
  });

  it('las palabras en español quedan enteras', () => {
    for (const w of ['pero', 'muy', 'con', 'es', 'y', 'el', 'soy', 'una', 'por']) {
      expect([w, splitPinyin(w)]).toEqual([w, null]);
    }
  });

  it('«shǒujī», «shǒu jī», «shou3ji1» y los caracteres se comparan por unidades', () => {
    expect(words('shǒujī', 'zh')).toEqual(['shǒu', 'jī']);
    expect(words('shǒu jī', 'zh')).toEqual(['shǒu', 'jī']);
    expect(words('shou3ji1', 'zh')).toEqual(['shǒu', 'jī']);
    expect(words('我 是 很 高。', 'zh')).toEqual(['我', '是', '很', '高']);
  });

  it('ninguna palabra de «español que se cuela» es pinyin válido', () => {
    for (const w of ZH_SPANISH_WORDS) expect([w, splitPinyin(w)]).toEqual([w, null]);
  });
});

describe('reglas de chino (casos típicos de hispanohablantes)', () => {
  const books = item('wǒ yǒu liǎng běn shū', '我有两本书');

  it('clasificador: en pinyin con marcas, con números, sin espacios y en caracteres', () => {
    expect(patterns(books, 'wǒ yǒu liǎng ge shū')).toEqual(['zh.measure_word']);
    expect(patterns(books, 'wo3 you3 liang3 ge4 shu1')).toEqual(['zh.measure_word']);
    expect(patterns(books, 'wǒyǒuliǎnggeshū')).toEqual(['zh.measure_word']);
    expect(patterns(books, '我有两个书')).toEqual(['zh.measure_word']);
    expect(patterns(books, 'wǒ yǒu liǎng shū')).toEqual(['zh.measure_word']);
    expect(pick('我有两___书。', '本', '个')).toEqual(['zh.measure_word']);
    expect(title(books, '我有两个书')).toBe('Clasificador: «个» en lugar de «本»');
    expect(title(books, 'wǒ yǒu liǎng shū')).toBe('Te falta el clasificador: «liǎng běn»');
    // Algo que no es clasificador (岁): una confusión, no el clasificador.
    expect(pick('我有两___书。', '本', '岁')).toEqual(['confusion']);
  });

  it('是 con adjetivos', () => {
    const tall = item('wǒ hěn gāo', '我很高');
    expect(patterns(tall, 'wǒ shì gāo')).toEqual(['zh.shi_adjective']);
    expect(patterns(tall, 'wo3 shi4 hen3 gao1')).toEqual(['zh.shi_adjective']);
    expect(patterns(tall, '我是很高')).toEqual(['zh.shi_adjective']);
    expect(pick('我___高。', '很', '是')).toEqual(['zh.shi_adjective']);
    expect(title(tall, '我是高')).toBe('Con un adjetivo no va 是: «很高», no «是高»');
  });

  it('的: falta o sobra; con la familia se puede quitar', () => {
    const mine = item('zhè shì wǒ de shū', '这是我的书');
    expect(patterns(mine, '这是我书')).toEqual(['zh.de']);
    expect(patterns(mine, 'zhè shì wǒ shū')).toEqual(['zh.de']);
    expect(title(mine, '这是我书')).toBe('Te falta 的: «我的书», no «我书»');
    const school = item('wǒ xuéxiào hěn dà', '我学校很大');
    // 的 de más (no delante de la familia): probable, no seguro.
    const sobra = write(item('tā shì lǎoshī', '他是老师'), '他的是老师');
    expect(sobra.tags.map((t) => [t.pattern, t.confidence])).toEqual([['zh.de', 'medium']]);
    expect(title(item('tā shì lǎoshī', '他是老师'), '他的是老师')).toBe(
      'Sobra 的: «他是», no «他的是»',
    );
    expect(write(school, '我的学校很大').ignored).toBe('possibly_valid');
    expect(write(item('wǒ de māma shì lǎoshī', '我的妈妈是老师'), '我妈妈是老师').ignored).toBe(
      'possibly_valid',
    );
    expect(write(item('wǒ māma hěn máng', '我妈妈很忙'), 'wǒ de māma hěn máng').ignored).toBe(
      'possibly_valid',
    );
  });

  it('了 y 过', () => {
    const went = item('wǒ méi qù', '我没去');
    expect(patterns(went, '我没去了')).toEqual(['zh.le_guo']);
    expect(write(went, '我没去了').tags[0]?.confidence).toBe('medium');
    const been = item('wǒ qù guo Zhōngguó', '我去过中国');
    expect(patterns(been, '我去了中国')).toEqual(['zh.le_guo']);
    expect(patterns(been, 'wǒ qù le Zhōngguó')).toEqual(['zh.le_guo']);
    expect(title(been, '我去了中国')).toBe('«去了» en lugar de «去过»');
    const bought = item('wǒ mǎi le yì běn shū', '我买了一本书');
    expect(patterns(bought, '我买一本书')).toEqual(['zh.le_guo']);
    expect(title(bought, '我买一本书')).toBe('Te falta 了: «买了»');
    // «lè» es 乐, no 了.
    expect(patterns(bought, 'wǒ mǎi lè yì běn shū')).not.toContain('zh.le_guo');
  });

  it('不 y 没', () => {
    const money = item('wǒ méiyǒu qián', '我没有钱');
    expect(patterns(money, 'wǒ bù yǒu qián')).toEqual(['zh.bu_mei']);
    expect(patterns(money, '我不有钱')).toEqual(['zh.bu_mei']);
    expect(title(money, '我不有钱')).toBe('不 y 没: «没有», no «不有»');
    expect(pick('我___是老师。', '不', '没')).toEqual(['zh.bu_mei']);
  });

  it('吗: de más con palabra interrogativa, o que falta', () => {
    const name = item('nǐ jiào shénme míngzi', '你叫什么名字');
    expect(patterns(name, '你叫什么名字吗')).toEqual(['zh.ma_question']);
    expect(patterns(name, 'nǐ jiào shénme míngzi ma')).toEqual(['zh.ma_question']);
    expect(title(name, '你叫什么名字吗？')).toBe('Sobra 吗: «你叫什么名字»');
    const student = item('nǐ shì xuésheng ma', '你是学生吗');
    expect(patterns(student, '你是学生')).toEqual(['zh.ma_question']);
    expect(title(student, '你是学生')).toBe('Te falta 吗: «你是学生吗»');
  });

  it('二 y 两', () => {
    expect(patterns(books, 'wǒ yǒu èr běn shū')).toEqual(['zh.er_liang']);
    expect(patterns(books, '我有二本书')).toEqual(['zh.er_liang']);
    expect(title(books, '我有二本书')).toBe('二 y 两: «两本», no «二本»');
    expect(pick('我们有___十个学生。', '二', '两')).toEqual(['zh.er_liang']);
  });

  it('caracteres parecidos; 他/她 sólo con pista en la frase en español', () => {
    expect(patterns(item('wǒ zài jiā', '我在家'), '我再家')).toEqual(['zh.similar_char']);
    expect(pick('我去商店___水。', '买', '卖')).toEqual(['zh.similar_char']);
    expect(title(item('wǒ zài jiā', '我在家'), '我再家')).toBe('«再» en lugar de «在»');
    const sister = item('tā shì wǒ jiějie', '她是我姐姐');
    expect(patterns(sister, '他是我姐姐', 'Ella es mi hermana mayor.')).toEqual([
      'zh.similar_char',
    ]);
    // Sin pista («Es mi hermana mayor»), no se afirma.
    expect(write(sister, '他是我姐姐', 'Es mi hermana mayor.').ignored).toBe('possibly_valid');
    // Un carácter distinto nunca es tipeo.
    expect(patterns(item('wǒ ài nǐ ma', '我爱你吗'), '你爱你吗')).toEqual(['confusion']);
  });

  it('el cuándo y el dónde: detrás del verbo es error; al principio vale', () => {
    const tomorrow = item('wǒ míngtiān qù Běijīng', '我明天去北京', ['明天我去北京']);
    expect(patterns(tomorrow, '我去北京明天')).toEqual(['zh.time_place']);
    expect(patterns(tomorrow, 'wǒ qù Běijīng míngtiān')).toEqual(['zh.time_place']);
    expect(patterns(tomorrow, 'wo3 qu4 bei3jing1 ming2tian1')).toEqual(['zh.time_place']);
    expect(title(tomorrow, '我去北京明天')).toBe(
      'El cuándo y el dónde van antes del verbo: «我明天去北京»',
    );
    // El tiempo al principio (sin estar entre las aceptadas) es chino válido.
    const only = item('wǒ míngtiān qù Běijīng', '我明天去北京');
    expect(write(only, '明天我去北京').ignored).toBe('possibly_valid');
    expect(write(item('míngtiān wǒ qù Běijīng', '明天我去北京'), '我明天去北京').ignored).toBe(
      'possibly_valid',
    );
    const library = item('wǒ zài túshūguǎn kàn shū', '我在图书馆看书');
    expect(patterns(library, '我看书在图书馆')).toEqual(['zh.time_place']);
    expect(write(library, '在图书馆我看书').ignored).toBe('possibly_valid');
    expect(pick('我___。', '明天去北京', '去北京明天')).toEqual(['zh.time_place']);
  });

  it('也, 都, 一起 fuera de lugar', () => {
    expect(patterns(item('wǒ yě shì xuésheng', '我也是学生'), '也我是学生')).toEqual([
      'zh.adverb_order',
    ]);
    expect(patterns(item('wǒ yě shì xuésheng', '我也是学生'), 'yě wǒ shì xuésheng')).toEqual([
      'zh.adverb_order',
    ]);
    expect(patterns(item('wǒmen yìqǐ qù gōngyuán', '我们一起去公园'), '我们去公园一起')).toEqual([
      'zh.adverb_order',
    ]);
    expect(pick('___是学生。', '我也', '也我')).toEqual(['zh.adverb_order']);
  });

  it('tonos: una etiqueta; sin tonos, con la frase entera', () => {
    const chinese = item('wǒ shì Zhōngguó rén', '我是中国人');
    expect(patterns(chinese, 'wǒ shí Zhōngguó rén')).toEqual(['zh.tone']);
    expect(title(chinese, 'wǒ shí Zhōngguó rén')).toBe('El tono: «shí» en lugar de «shì»');
    expect(patterns(chinese, 'wo shi zhongguo ren')).toEqual(['zh.tone']);
    expect(title(chinese, 'wo shi zhongguo ren')).toBe('Escribes el pinyin sin tonos');
    expect(patterns(books, 'wo you liang ben shu')).toEqual(['zh.tone']);
  });

  it('tonos que no cuentan: 一 y 不, 个, la marca en un tono neutro, lo que la app perdona', () => {
    expect(write(item('yí ge rén', '一个人', ['yī ge rén']), 'yí gè rén').ignored).toBe(
      'possibly_valid',
    );
    expect(write(item('yí ge rén', '一个人', ['yī ge rén']), 'yì ge rén').ignored).toBe(
      'possibly_valid',
    );
    expect(write(item('xièxie', '谢谢'), 'xièxiè').ignored).toBe('possibly_valid');
    expect(write(item('wǒ qù guo Zhōngguó', '我去过中国'), 'wǒ qù guò Zhōngguó').ignored).toBe(
      'possibly_valid',
    );
    // «bú shi»: sin marcas de 1.er o 3.er tono el corrector de la app ya acepta la falta de tono.
    expect(write(item('bú shì', '不是', ['bù shì']), 'bù shi').ignored).toBe('possibly_valid');
    // Junto a otro error, el tono que la app perdona tampoco se cuenta.
    expect(
      patterns(item('wǒ méi qù guo Zhōngguó', '我没去过中国'), 'wǒ méi qù le Zhōngguo'),
    ).toEqual(['zh.le_guo']);
  });

  it('escuchar y elegir el tono (una sílaba o varias)', () => {
    const listen = (expected: string, chosen: string) =>
      classifyError(
        zh({
          type: 'listen_choice',
          stimulus: null,
          expected,
          options: [expected, chosen],
          response: option(chosen),
        }),
      ).tags.map((t) => [t.pattern, t.given, t.expected]);
    expect(listen('nà', 'nǎ')).toEqual([['zh.tone', 'nǎ', 'nà']]);
    expect(listen('nǐ hǎo', 'ní hāo')).toEqual([['zh.tone', 'ní hāo', 'nǐ hǎo']]);
    expect(pick('我想___一本书。', 'mǎi', 'mài')).toEqual(['zh.tone']);
  });

  it('el español que se cuela; las palabras españolas que son pinyin no se marcan', () => {
    const friends = item('wǒ hé nǐ shì péngyou', '我和你是朋友');
    expect(patterns(friends, 'wǒ y nǐ shì péngyou')).toEqual(['zh.spanish_leak']);
    expect(title(friends, 'wǒ y nǐ shì péngyou')).toBe(
      'Se te cuela el español: «y» en lugar de «hé»',
    );
    expect(patterns(item('wǒ hěn xǐhuan chá', '我很喜欢茶'), 'wǒ muy xǐhuan chá')).toEqual([
      'zh.spanish_leak',
    ]);
    // La frase entera en español: otra frase.
    expect(write(friends, 'yo y tu somos amigos').ignored).toBe('off_target');
    expect(write(books, 'tengo dos libros').ignored).toBe('off_target');
    // «ta» y «de» son pinyin: no son «español».
    expect(patterns(item('tā de shū', '他的书'), 'ta de shū')).toEqual(['zh.tone']);
  });

  it('expresiones confundidas, con lo que significa cada una', () => {
    const thanks = item('xièxie', '谢谢');
    const c = write(thanks, 'bú kèqi');
    expect(c.tags.map((t) => [t.pattern, ...(t.pair ?? [])])).toEqual([
      ['confusion', '不客气', '谢谢'],
    ]);
    expect(describePattern(summarizePatterns([c])[0]!, course)).toEqual({
      title: 'Confundes «不客气 (bú kèqi)» con «谢谢 (xièxie)»',
      explain: '«不客气» es «de nada»; «谢谢» es «gracias».',
    });
    expect(patterns(thanks, '再见')).toEqual(['confusion']);
    expect(patterns(item('zàijiàn', '再见'), 'xie xie')).toEqual(['confusion']);
    // No escribió ninguna expresión: no la recordaba.
    expect(write(thanks, 'hǎo').ignored).toBe('off_target');
    // 您好 por 你好: las dos saludan.
    expect(write(item('nǐ hǎo', '你好'), 'nín hǎo').ignored).toBe('possibly_valid');
  });

  it('armar la frase en otro orden', () => {
    const order = (expected: string, tokens: string[]) =>
      classifyError(
        zh({
          type: 'order_words',
          stimulus: null,
          expected,
          response: { kind: 'tokens', value: tokens },
        }),
      );
    expect(
      order('我明天去北京。', ['我', '去', '北京', '明天']).tags.map((t) => t.pattern),
    ).toEqual(['zh.time_place']);
    expect(order('我明天去北京。', ['明天', '我', '去', '北京']).ignored).toBe('possibly_valid');
    expect(order('我很高。', ['高', '很', '我']).tags.map((t) => t.pattern)).toEqual([
      'word_order',
    ]);
  });
});

describe('sesión', () => {
  it('con los patrones del banco: jugable y nombrando el chino', () => {
    const errs = [
      zh({
        type: 'translate_write',
        stimulus: 'Tengo dos libros.',
        ...item('wǒ yǒu liǎng běn shū', '我有两本书'),
        response: text('wǒ yǒu liǎng ge shū'),
      }),
      zh({
        type: 'translate_write',
        stimulus: 'Soy alto.',
        ...item('wǒ hěn gāo', '我很高'),
        response: text('我是很高'),
      }),
    ];
    const found = summarizePatterns(errs.map(classifyError)).map((s) => ({
      ...s,
      ...describePattern(s, course),
      pair: s.pair ?? null,
    }));
    const plan = buildCoachSession(found, 'seed', { course });
    expect(plan.exercises.length).toBeGreaterThanOrEqual(8);
    plan.exercises.forEach(expectPlayable);
    expect(plan.exercises.map((e) => e.prompt)).toContain('Escríbelo bien en chino');
  });

  it('una confusión de caracteres arma un duelo con su propia frase', () => {
    const c = classifyError(
      zh({
        type: 'translate_write',
        stimulus: 'Tengo tres hermanos mayores.',
        ...item('wǒ yǒu sān ge gēge', '我有三个哥哥'),
        response: text('我有三岁哥哥'),
      }),
    );
    const found = summarizePatterns([c]).map((s) => ({
      ...s,
      ...describePattern(s, course),
      pair: s.pair ?? null,
    }));
    const plan = buildCoachSession(found, 'seed', { course });
    const own = plan.exercises.find((e) => e.id.endsWith('-own'))!;
    expect(own.payload).toMatchObject({ sentence: '我有三___哥哥' });
    expectPlayable(own);
  });

  it('el orden alternativo válido de una frase para armar cuenta como bien', () => {
    const plan = buildCoachSession(
      [
        {
          key: 'zh.time_place',
          pattern: 'zh.time_place',
          count: 1,
          title: 't',
          explain: 'e',
          pair: null,
          examples: [],
        },
      ],
      'seed',
      { course, size: 40 },
    );
    const build = plan.exercises.find((e) => e.answer === '我明天去北京。')!;
    expect(build.acceptedAnswers).toEqual(['明天我去北京。']);
    expect(build.payload.type === 'order_words' && build.payload.tokens).toEqual(
      expect.arrayContaining(['我', '明天', '去', '北京']),
    );
  });
});

describe('lecturas', () => {
  it('todo el texto en caracteres del kit tiene pinyin', () => {
    const kit = coachKit(course)!;
    const dict = zhFullDictionary();
    const summary = (pattern: string): PatternSummary => ({
      key: pattern,
      pattern,
      count: 1,
      score: 1,
      pair: ['个', '本'],
      examples: [{ given: '个', expected: '本', givenText: '', expectedText: '' }],
    });
    const texts = [
      ...Object.values(kit.drills).flatMap((s) => [
        ...s.duels.flatMap((d) => [d.sentence, ...d.options]),
        ...s.builds.flatMap((b) => [b.sentence, ...(b.accepted ?? [])]),
      ]),
      ...(['basic', 'intermediate'] as const).flatMap((l) =>
        kit.probes[l].flatMap((p) =>
          p.kind === 'choice' ? [p.sentence, p.answer, ...p.wrong] : [p.answer, ...p.accepted],
        ),
      ),
      ...Object.entries(kit.catalog).flatMap(([pattern, copy]) =>
        Object.values(copy(summary(pattern), 'zh')),
      ),
      ...Object.values(kit.short),
      ...ZH_EXPRESSIONS.map((x) => x.han),
    ];
    expect([...new Set(texts.flatMap((t) => unreadHan(t, dict)))]).toEqual([]);
  });
});
