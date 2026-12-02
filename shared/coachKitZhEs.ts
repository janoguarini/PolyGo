/**
 * Kit del Coach para chino de hispanohablantes (zh<es): textos de sus patrones en español neutro con
 * «tú», banco de ejercicios A1–A2 escrito a mano (cada frase practica UN patrón de
 * errorPatternsZhEs.ts) y diagnóstico exprés. Se registra solo al importarse.
 *
 * - Las frases van en caracteres, como en content/zh: la sesión del Coach muestra el pinyin encima de
 *   cada carácter (un test verifica que todos tengan lectura). Por eso en los duelos de TONOS las
 *   opciones van en pinyin y el carácter que se pregunta no está en la frase: su lectura lo delataría.
 * - Duelos de orden: el sujeto queda fijo y se elige el resto en los dos órdenes.
 * - Frases para armar: con espacios entre las fichas («我 明天 去 北京。»).
 * - Lo que se escribe (diagnóstico) es pinyin con espacios por palabra, como en el curso; valen los
 *   caracteres, el pinyin sin espacios y el tono de diccionario de 不 y 一.
 */
import { duel, registerCoachKit, type CoachKit, type DrillSet } from './coachKits';
import { coachText, pairOf, type Copy } from './coachText';
import { ZH_EXPRESSIONS } from './errorPatternsZhEs';
import { hasToneMark } from './pinyinSyllables';

const { q } = coachText('es');

const expression = (han: string) => ZH_EXPRESSIONS.find((x) => x.han === han);

/**
 * La frase entera que iba (sin puntuación final ni espacios junto a los caracteres), para los patrones
 * de toda la frase: en el diagnóstico el ejemplo es sólo la opción («他也»), no la frase.
 */
const fullExpected = (s: Parameters<Copy>[0], fallback: string) => {
  const t = (s.examples[0]?.expectedText ?? '')
    .trim()
    .replace(/s*([㐀-鿿])s*/gu, '$1')
    .replace(/[。？！.!?]+$/u, '');
  return t || fallback;
};

const varied = (s: Parameters<Copy>[0]) => new Set(s.examples.map((x) => x.expected)).size > 1;

/** Lectura y significado de los caracteres parecidos (para la explicación). */
const SIMILAR_INFO: Record<string, string> = {
  在: '在 (zài) es «estar en»',
  再: '再 (zài) es «otra vez»',
  的: '的 (de) une al dueño con lo que tiene',
  得: '得 (de) va después de un verbo, antes de cómo se hace',
  买: '买 (mǎi) es «comprar»',
  卖: '卖 (mài) es «vender»',
  那: '那 (nà) es «ese, eso»',
  哪: '哪 (nǎ) es «¿cuál?»',
  大: '大 (dà) es «grande»',
  太: '太 (tài) es «demasiado»',
  他: '他 (tā) es «él»',
  她: '她 (tā) es «ella»',
};

const CATALOG: Record<string, Copy> = {
  // Dos expresiones del curso: qué significa cada una (si no, el texto genérico).
  confusion: (s, target) => {
    const [a, b] = s.pair ?? pairOf(s);
    const xa = expression(a);
    const xb = expression(b);
    if (xa && xb) {
      return {
        title: `Confundes ${q(`${xa.han} (${xa.pinyin})`)} con ${q(`${xb.han} (${xb.pinyin})`)}`,
        explain: `${q(xa.han)} es ${q(xa.meaning)}; ${q(xb.han)} es ${q(xb.meaning)}.`,
      };
    }
    return coachText('es').generic.confusion!(s, target);
  },
  'zh.measure_word': (s) => {
    const [g, e] = pairOf(s);
    const explain =
      'Entre un número (o 这, 那) y el sustantivo va un clasificador: 两本书 (liǎng běn shū), 一杯茶 (yì bēi chá), 一件衣服 (yí jiàn yīfu). 个 (gè) es el más general, pero los libros van con 本 (běn), las bebidas con 杯 (bēi) y la ropa con 件 (jiàn).';
    if (varied(s)) return { title: 'Te equivocas de clasificador', explain };
    if (!g) return { title: `Te falta el clasificador: ${q(e)}`, explain };
    return { title: `Clasificador: ${q(g)} en lugar de ${q(e)}`, explain };
  },
  'zh.shi_adjective': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `Con un adjetivo no va 是: ${q(e)}, no ${q(g)}`,
      explain:
        'En chino el adjetivo funciona como un verbo: «soy alto» es 我很高 (wǒ hěn gāo), sin 是 (shì). En lugar de 是 se pone 很 (hěn), que aquí casi no significa «muy». 是 va con sustantivos: 我是学生 (wǒ shì xuésheng).',
    };
  },
  'zh.de': (s) => {
    const [g, e] = pairOf(s);
    return {
      title:
        e.length > g.length ? `Te falta 的: ${q(e)}, no ${q(g)}` : `Sobra 的: ${q(e)}, no ${q(g)}`,
      explain:
        '的 (de) une al dueño con lo que tiene: 我的书 (wǒ de shū), 老师的手机 (lǎoshī de shǒujī). Con la familia y lo cercano se suele quitar: 我妈妈 (wǒ māma), 我家 (wǒ jiā), 我朋友 (wǒ péngyou).',
    };
  },
  'zh.le_guo': (s) => {
    const [g, e] = pairOf(s);
    const le = (x: string) => /了|(^|\s)le(\s|$)/.test(x);
    const guo = (x: string) => /过|(^|\s)gu[oò](\s|$)/.test(x);
    const title =
      (le(g) && guo(e)) || (guo(g) && le(e))
        ? `${q(g)} en lugar de ${q(e)}`
        : le(e) && !le(g)
          ? `Te falta 了: ${q(e)}`
          : `Sobra 了: ${q(g)}`;
    return {
      title,
      explain:
        '了 (le) después del verbo dice que la acción ya pasó: 我买了一本书 (wǒ mǎi le yì běn shū). 过 (guo) cuenta una experiencia, algo que hiciste alguna vez: 我去过中国 (wǒ qù guo Zhōngguó). Con 没 (méi) no va 了: 我没去 (wǒ méi qù), 我没去过 (wǒ méi qù guo).',
    };
  },
  'zh.bu_mei': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `不 y 没: ${q(e)}, no ${q(g)}`,
      explain:
        '不 (bù) niega el presente, el futuro y los gustos: 我不喝咖啡 (wǒ bù hē kāfēi). 没 (méi) niega lo que pasó, y 有 (yǒu) se niega siempre con 没: 我没去 (wǒ méi qù), 我没有钱 (wǒ méiyǒu qián). Nunca «不有».',
    };
  },
  'zh.ma_question': (s) => {
    const [g, e] = pairOf(s);
    const extra = /吗|(^|\s)ma(\s|$)/.test(g) && !/吗|(^|\s)ma(\s|$)/.test(e);
    return {
      title: extra ? `Sobra 吗: ${q(fullExpected(s, e))}` : `Te falta 吗: ${q(fullExpected(s, e))}`,
      explain:
        '吗 (ma) al final convierte una afirmación en una pregunta de sí o no: 你是学生吗？ (nǐ shì xuésheng ma?). Si la pregunta ya tiene 什么 (shénme), 哪儿 (nǎr), 谁 (shéi), 几 (jǐ) o 多少 (duōshao), no lleva 吗.',
    };
  },
  'zh.er_liang': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: `二 y 两: ${q(e)}, no ${q(g)}`,
      explain:
        "二 (èr) es el 2 al contar y dentro de los números: 十二 (shí'èr), 二十 (èrshí). Delante de un clasificador va 两 (liǎng): 两个 (liǎng ge), 两本书 (liǎng běn shū), 两点 (liǎng diǎn).",
    };
  },
  'zh.similar_char': (s) => {
    const [g, e] = pairOf(s);
    const info = [SIMILAR_INFO[e], SIMILAR_INFO[g]].filter(Boolean);
    if (varied(s)) {
      return {
        title: 'Confundes caracteres parecidos',
        explain: 'Se parecen o suenan igual, pero son caracteres distintos: mira bien cuál eliges.',
      };
    }
    return {
      title: `${q(g)} en lugar de ${q(e)}`,
      explain:
        info.length === 2
          ? `${info[0]}; ${info[1]}. Se parecen, pero no significan lo mismo.`
          : 'Se parecen o suenan igual, pero son caracteres distintos: mira bien cuál eliges.',
    };
  },
  'zh.time_place': (s) => {
    const [, e] = pairOf(s);
    return {
      title: `El cuándo y el dónde van antes del verbo: ${q(fullExpected(s, e))}`,
      explain:
        'En chino el cuándo y el dónde van antes del verbo, nunca al final: 我明天去北京 (wǒ míngtiān qù Běijīng), 我在家吃饭 (wǒ zài jiā chīfàn). El cuándo también puede ir al principio: 明天我去北京.',
    };
  },
  'zh.adverb_order': (s) => {
    const [, e] = pairOf(s);
    return {
      title: `也, 都 y 一起 van antes del verbo: ${q(fullExpected(s, e))}`,
      explain:
        '也 (yě), 都 (dōu), 还 (hái), 常常 (chángcháng) y 一起 (yìqǐ) van después del sujeto y antes del verbo: 我也是学生 (wǒ yě shì xuésheng), 我们一起去 (wǒmen yìqǐ qù). Nunca al principio ni al final.',
    };
  },
  'zh.tone': (s) => {
    const [g, e] = pairOf(s);
    const explain =
      'En chino el tono cambia la palabra: mā (妈, mamá), mǎ (马, caballo), mà (骂, regañar). Escribe la marca (ā á ǎ à) o el número después de la sílaba: ma3.';
    if (g.includes(' ') && !hasToneMark(g) && hasToneMark(e)) {
      return { title: 'Escribes el pinyin sin tonos', explain };
    }
    if (varied(s)) return { title: 'Te equivocas de tono', explain };
    return { title: `El tono: ${q(g)} en lugar de ${q(e)}`, explain };
  },
  'zh.spanish_leak': (s) => {
    const [g, e] = pairOf(s);
    return {
      title: e
        ? `Se te cuela el español: ${q(g)} en lugar de ${q(e)}`
        : `Se te cuela el español: ${q(g)}`,
      explain:
        'Pasa cuando escribes rápido pensando en español: «y» es 和 (hé), «muy» es 很 (hěn), «pero» es 但是 (dànshì), «con» es 跟 (gēn) y «es» es 是 (shì).',
    };
  },
};

const SHORT: Record<string, string> = {
  'zh.measure_word': 'Clasificadores',
  'zh.shi_adjective': '是 con adjetivos',
  'zh.de': '的',
  'zh.le_guo': '了 y 过',
  'zh.bu_mei': '不 o 没',
  'zh.ma_question': 'Preguntas con 吗',
  'zh.er_liang': '二 o 两',
  'zh.similar_char': 'Caracteres parecidos',
  'zh.time_place': 'Cuándo y dónde',
  'zh.adverb_order': '也, 都, 一起',
  'zh.tone': 'Tonos',
  'zh.spanish_leak': 'Sin español',
};

const DRILLS: Record<string, DrillSet> = {
  'zh.measure_word': {
    duels: [
      duel('我有两___书。', '本', ['个'], 'Tengo dos libros.'),
      duel('我想喝一___茶。', '杯', ['个'], 'Quiero tomar una taza de té.'),
      duel('那___衣服很贵。', '件', ['本'], 'Esa ropa es cara.'),
      duel('我要一___咖啡。', '杯', ['本'], 'Quiero un café.'),
      duel('他买了三___书。', '本', ['件'], 'Él compró tres libros.'),
      duel('妈妈吃了一___米饭。', '碗', ['本'], 'Mamá comió un plato de arroz.'),
    ],
    builds: [
      { sentence: '我 有 两 本 书。', help: 'Tengo dos libros.' },
      { sentence: '我 想 喝 一 杯 茶。', help: 'Quiero tomar una taza de té.' },
    ],
  },
  'zh.shi_adjective': {
    duels: [
      duel('我___高。', '很', ['是'], 'Soy alto.'),
      duel('今天___冷。', '很', ['是'], 'Hoy hace frío.'),
      duel('这本书___贵。', '很', ['是很'], 'Este libro es caro.'),
      duel('她___漂亮。', '很', ['是'], 'Ella es bonita.'),
      duel('我们___累。', '很', ['是'], 'Estamos cansados.'),
      duel('爸爸___忙。', '很', ['是'], 'Papá está ocupado.'),
    ],
    builds: [
      { sentence: '今天 很 热。', help: 'Hoy hace calor.' },
      { sentence: '我 妈妈 很 忙。', help: 'Mi mamá está ocupada.' },
    ],
  },
  'zh.de': {
    duels: [
      duel('这是___书。', '我的', ['我'], 'Este es mi libro.'),
      duel('那是___手机。', '他的', ['他'], 'Ese es su celular.'),
      duel('这是老师___书。', '的', ['是'], 'Este es el libro del maestro.'),
      duel('我___猫很小。', '的', ['是'], 'Mi gato es pequeño.'),
      duel('这是谁___咖啡？', '的', ['是'], '¿De quién es este café?'),
    ],
    builds: [
      { sentence: '这 是 我 的 书。', help: 'Este es mi libro.' },
      { sentence: '他 的 手机 很 贵。', help: 'Su celular es caro.' },
    ],
  },
  'zh.le_guo': {
    duels: [
      duel('我没去___中国。', '过', ['了'], 'Nunca he ido a China.'),
      duel('太贵___！', '了', ['过'], '¡Es demasiado caro!'),
      duel('我没吃___饺子。', '过', ['了'], 'Nunca he comido jiaozi.'),
      duel('太好___！', '了', ['过'], '¡Qué bien!'),
      duel('他们没来___我家。', '过', ['了'], 'Nunca han venido a mi casa.'),
    ],
    builds: [
      { sentence: '我 没 去 过 北京。', help: 'Nunca he ido a Pekín.' },
      { sentence: '我 买 了 一 本 书。', help: 'Compré un libro.' },
    ],
  },
  'zh.bu_mei': {
    duels: [
      duel('我___有钱。', '没', ['不'], 'No tengo dinero.'),
      duel('我___是老师。', '不', ['没'], 'No soy maestro.'),
      duel('昨天我___去学校。', '没', ['不'], 'Ayer no fui a la escuela.'),
      duel('我___喜欢咖啡。', '不', ['没'], 'No me gusta el café.'),
      duel('她___有手机。', '没', ['不'], 'Ella no tiene celular.'),
    ],
    builds: [
      { sentence: '我 没有 钱。', help: 'No tengo dinero.' },
      { sentence: '我 不 是 学生。', help: 'No soy estudiante.' },
    ],
  },
  'zh.ma_question': {
    duels: [
      duel('你叫___？', '什么名字', ['什么名字吗'], '¿Cómo te llamas?'),
      duel('他是___？', '谁', ['谁吗'], '¿Quién es él?'),
      duel('你去___？', '哪儿', ['哪儿吗'], '¿Adónde vas?'),
      duel('这本书___？', '多少钱', ['多少钱吗'], '¿Cuánto cuesta este libro?'),
      duel('现在___？', '几点', ['几点吗'], '¿Qué hora es?'),
    ],
    builds: [
      { sentence: '你 叫 什么 名字？', help: '¿Cómo te llamas?' },
      { sentence: '你 是 老师 吗？', help: '¿Eres maestro?' },
    ],
  },
  'zh.er_liang': {
    duels: [
      duel('我有___个哥哥。', '两', ['二'], 'Tengo dos hermanos mayores.'),
      duel('我买了___本书。', '两', ['二'], 'Compré dos libros.'),
      duel('我们有___十个学生。', '二', ['两'], 'Tenemos veinte estudiantes.'),
      duel('今天是十___号。', '二', ['两'], 'Hoy es el doce.'),
      duel('现在___点。', '两', ['二'], 'Son las dos.'),
    ],
    builds: [
      { sentence: '我 有 两 个 妹妹。', help: 'Tengo dos hermanas menores.' },
      { sentence: '现在 两 点。', help: 'Son las dos.' },
    ],
  },
  'zh.similar_char': {
    duels: [
      duel('我___家。', '在', ['再'], 'Estoy en casa.'),
      duel('明天___见！', '再', ['在'], '¡Hasta mañana!'),
      duel('我去商店___水。', '买', ['卖'], 'Voy a la tienda a comprar agua.'),
      duel('你是___国人？', '哪', ['那'], '¿De qué país eres?'),
      duel('这个___贵了！', '太', ['大'], '¡Esto es demasiado caro!'),
      duel('他是我___朋友。', '的', ['得'], 'Él es mi amigo.'),
    ],
    builds: [
      { sentence: '我 在 学校 学习。', help: 'Estudio en la escuela.' },
      { sentence: '你 是 哪 国 人？', help: '¿De qué país eres?' },
    ],
  },
  'zh.time_place': {
    duels: [
      duel('我___。', '明天去北京', ['去北京明天'], 'Mañana voy a Pekín.'),
      duel('他___。', '在家吃饭', ['吃饭在家'], 'Él come en casa.'),
      duel('我们___。', '晚上看电视', ['看电视晚上'], 'En la noche vemos la tele.'),
      duel('妈妈___。', '在医院工作', ['工作在医院'], 'Mamá trabaja en el hospital.'),
      duel('你___？', '几点去学校', ['去学校几点'], '¿A qué hora vas a la escuela?'),
    ],
    builds: [
      {
        sentence: '我 明天 去 北京。',
        help: 'Mañana voy a Pekín.',
        accepted: ['明天我去北京。'],
      },
      { sentence: '他 在 家 吃饭。', help: 'Él come en casa.' },
    ],
  },
  'zh.adverb_order': {
    duels: [
      duel('___是学生。', '我也', ['也我'], 'Yo también soy estudiante.'),
      duel('我们___。', '一起去公园', ['去公园一起'], 'Vamos juntos al parque.'),
      duel('___喜欢咖啡。', '他们都', ['都他们'], 'A todos ellos les gusta el café.'),
      duel('他___。', '常常看书', ['看书常常'], 'Él lee a menudo.'),
      duel('妈妈___。', '也很忙', ['很忙也'], 'Mamá también está ocupada.'),
    ],
    builds: [
      { sentence: '我 也 是 学生。', help: 'Yo también soy estudiante.' },
      { sentence: '我们 一起 去 公园。', help: 'Vamos juntos al parque.' },
    ],
  },
  // Opciones en pinyin y el carácter que se pregunta fuera de la frase (su pinyin lo delataría).
  'zh.tone': {
    duels: [
      duel('我想___一本书。', 'mǎi', ['mài'], 'Quiero comprar un libro.'),
      duel('我___中国人。', 'shì', ['shí'], 'Soy chino.'),
      duel('他___茶。', 'hē', ['hé'], 'Él bebe té.'),
      duel('这是我___。', 'māma', ['mǎma'], 'Esta es mi mamá.'),
      duel('我们明天___北京。', 'qù', ['qū'], 'Mañana vamos a Pekín.'),
      duel('___好！', 'nǐ', ['ní'], '¡Hola!'),
    ],
    builds: [
      { sentence: '我 想 买 水。', help: 'Quiero comprar agua.' },
      { sentence: '他 喝 茶。', help: 'Él bebe té.' },
    ],
  },
  'zh.spanish_leak': {
    duels: [
      duel('我___你都是学生。', '和', ['y'], 'Tú y yo somos estudiantes.'),
      duel('我___喜欢茶。', '很', ['muy'], 'Me gusta mucho el té.'),
      duel('我喜欢茶，___不喜欢咖啡。', '但是', ['pero'], 'Me gusta el té, pero no el café.'),
      duel('我___妈妈去商店。', '跟', ['con'], 'Voy a la tienda con mi mamá.'),
      duel('他___老师。', '是', ['es'], 'Él es maestro.'),
    ],
    builds: [
      { sentence: '我 和 你 是 朋友。', help: 'Tú y yo somos amigos.' },
      { sentence: '我 很 喜欢 茶。', help: 'Me gusta mucho el té.' },
    ],
  },
};

const PROBES: CoachKit['probes'] = {
  // A1: los primeros tropiezos de un hispanohablante.
  basic: [
    {
      kind: 'choice',
      pattern: 'zh.measure_word',
      sentence: '我有三___书。',
      answer: '本',
      wrong: ['个'],
      help: 'Tengo tres libros.',
    },
    {
      kind: 'choice',
      pattern: 'zh.shi_adjective',
      sentence: '他___忙。',
      answer: '很',
      wrong: ['是'],
      help: 'Él está ocupado.',
    },
    {
      kind: 'choice',
      pattern: 'zh.bu_mei',
      sentence: '我___有猫。',
      answer: '没',
      wrong: ['不'],
      help: 'No tengo gato.',
    },
    {
      kind: 'choice',
      pattern: 'zh.ma_question',
      sentence: '你住___？',
      answer: '哪儿',
      wrong: ['哪儿吗'],
      help: '¿Dónde vives?',
    },
    {
      kind: 'choice',
      pattern: 'zh.tone',
      sentence: '我们___水。',
      answer: 'hē',
      wrong: ['hè'],
      help: 'Bebemos agua.',
    },
    {
      kind: 'write',
      source: 'Tengo dos libros.',
      answer: 'wǒ yǒu liǎng běn shū',
      accepted: ['我有两本书', 'wǒyǒuliǎngběnshū'],
    },
  ],
  // A2 en adelante: 了/过, el orden, 二/两 y los caracteres parecidos.
  intermediate: [
    {
      kind: 'choice',
      pattern: 'zh.le_guo',
      sentence: '我没去___上海。',
      answer: '过',
      wrong: ['了'],
      help: 'Nunca he ido a Shanghái.',
    },
    {
      kind: 'choice',
      pattern: 'zh.time_place',
      sentence: '王明___。',
      answer: '明天去学校',
      wrong: ['去学校明天'],
      help: 'Wang Ming va a la escuela mañana.',
    },
    {
      kind: 'choice',
      pattern: 'zh.adverb_order',
      sentence: '___是老师。',
      answer: '他也',
      wrong: ['也他'],
      help: 'Él también es maestro.',
    },
    {
      kind: 'choice',
      pattern: 'zh.er_liang',
      sentence: '我买了___个苹果。',
      answer: '两',
      wrong: ['二'],
      help: 'Compré dos manzanas.',
    },
    {
      kind: 'choice',
      pattern: 'zh.similar_char',
      sentence: '我想___一个手机。',
      answer: '买',
      wrong: ['卖'],
      help: 'Quiero comprar un celular.',
    },
    {
      kind: 'write',
      source: 'Ayer no fui a la escuela.',
      answer: 'wǒ zuótiān méi qù xuéxiào',
      accepted: [
        '我昨天没去学校',
        'wǒzuótiānméiqùxuéxiào',
        'zuótiān wǒ méi qù xuéxiào',
        '昨天我没去学校',
        'zuótiānwǒméiqùxuéxiào',
      ],
    },
  ],
};

registerCoachKit('zh', 'es', { catalog: CATALOG, short: SHORT, drills: DRILLS, probes: PROBES });
