import type { WritingTaskDef } from '../../../shared/writing';
import type { ZhUnitDef } from '../../zh-course';
import { dialogue, ex, question, reading, reply, tone, w, write, ZH_B1_RATE } from '../helpers';
import { b1, common, howTo, pattern } from './writing-helpers';

/**
 * Chino B1 U6 «Viajes y cultura» (docs/ZH_B1.md §3): el complemento potencial (听得懂 / 听不懂, 看不懂,
 * 找不到, 买不到, 来不及), recomendar con 建议 y 最好, problemas en la estación (推迟, 取消, 排队) y
 * costumbres y cortesía en China (los palillos, quién paga, no regalar un reloj). Cultura: Guilin, el tren
 * de alta velocidad.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const PERDIDO = dialogue(
  'zh.stim.b1-u6-ditu',
  'En Pekín, Mark le pregunta el camino a una persona del lugar.',
  [
    ['马克', '请问，故宫怎么走？我看不懂这个地图。'],
    ['当地人', '你会说中文吗？'],
    ['马克', '会一点儿。你别说得太快，我听得懂。'],
    ['当地人', '好。你一直走，然后往左走。'],
    ['马克', '远吗？'],
    ['当地人', '不远，走路十分钟。'],
    ['马克', '谢谢您！'],
  ],
  ZH_B1_RATE,
);

const ESTACION = dialogue(
  'zh.stim.b1-u6-gaotie',
  'Mark quiere comprar boletos del tren de alta velocidad en la estación.',
  [
    ['马克', '你好，我要两张去上海的高铁票。'],
    ['服务员', '对不起，今天的票都卖完了，买不到了。'],
    ['马克', '糟糕！明天早上的呢？'],
    ['服务员', '明天早上八点的还有。可是今天下雨，有的高铁推迟了，有的取消了。'],
    ['马克', '我们的朋友今天晚上在上海等我们。'],
    ['服务员', '那你们可以坐飞机。坐高铁已经来不及了。'],
    ['马克', '好，谢谢您！'],
  ],
  ZH_B1_RATE,
);

const GUIA = reading(
  'zh.stim.b1-u6-guilin',
  'post',
  'Consejos de una guía de viajes para quien visita Guilin.',
  [
    '桂林的风景特别漂亮，每年都有很多人来旅游。',
    '我建议你请一个当地的导游。',
    '景点的门票可以在网上买。',
    '夏天人很多，你最好早一点儿去。',
    '别忘了带地图和雨伞，桂林常常下雨。',
  ],
  { title: '桂林旅游建议' },
);

const COSTUMBRES = dialogue(
  'zh.stim.b1-u6-xisu',
  'Anna le pregunta a Wang Ming por las costumbres de la mesa en China.',
  [
    ['安娜', '王明，在中国吃饭，有什么习俗？'],
    ['王明', '有很多。别把筷子放在米饭里，很不礼貌。'],
    ['安娜', '还有呢？'],
    ['王明', '大家常常一起点菜，一起吃。'],
    ['安娜', '谁买单？'],
    ['王明', '常常是请你吃饭的人买单。'],
    ['安娜', '在西班牙，大家常常自己付自己的。'],
    ['王明', '文化不一样，习俗也不一样。'],
  ],
  ZH_B1_RATE,
);

const CINCO = reading(
  'zh.stim.b1-u6-wujian',
  'post',
  'Una publicación con cinco cosas que no conviene hacer de viaje en China.',
  [
    '一、别在博物馆里打电话。',
    '二、坐高铁、买门票的时候，要排队。',
    '三、别把筷子放在米饭里。',
    '四、拍照片以前，最好问一下当地人。',
    '五、别送别人钟。',
  ],
  { title: '在中国旅游，别做这五件事' },
);

export const ZH_B1_U06: ZhUnitDef = {
  names: ['桂林'],
  support: ['来得及'],
  unit: {
    position: 6,
    title: 'Viajes y cultura',
    titleEn: '旅行 Travel and culture',
    description:
      'Di si puedes o no hacer algo con el complemento potencial (听不懂, 买不到, 来不及), recomienda con 建议 y 最好 y respeta las costumbres locales.',
    emoji: '🧳',
    objective:
      'Puedes recomendar lugares y costumbres a un visitante, resolver un problema con los boletos o un retraso y comportarte con cortesía en China.',
    grammar: {
      title: 'Complemento potencial (听得懂 / 买不到) · 建议 · 最好',
      explanation:
        'El complemento potencial dice si algo se puede lograr: verbo + 得 + resultado (sí) o verbo + 不 + resultado (no): 听得懂 / 听不懂 (entender o no al escuchar), 看得懂 / 看不懂 (al leer), 找不到 (no poder encontrar), 买不到 (no conseguir comprar), 来得及 / 来不及 (llegar o no a tiempo). En estas formas 得 y 不 suenan átonos (tīng bu dǒng). Es distinto de 不 + verbo, que es no querer o no hacer: 我不听 (no escucho). Para recomendar: 我建议你 + verbo (te sugiero…) o 你最好 + verbo (lo mejor es que…).',
      examples: [
        { target: '你别说得太快，我听不懂。', base: 'No hables tan rápido, que no te entiendo.' },
        {
          target: '今天的票都卖完了，买不到了。',
          base: 'Los boletos de hoy se agotaron; ya no se consiguen.',
        },
        { target: '你最好早一点儿去。', base: 'Lo mejor es que vayas un poco temprano.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U6), sin revisión nativa. Revisar: (1) el pinyin del complemento potencial con 不 y 得 átonos (tīng bu dǒng, mǎi bu dào, lái bu jí); la app muestra el tono de diccionario de 不 en las formas armadas (听不懂) y sólo 来不及 / 来得及 vienen como palabra o apoyo; (2) 来得及 como apoyo; (3) 最好 + verbo frente a 建议你 + verbo; (4) 酒店 frente a 宾馆 (A2); (5) costumbres: no clavar los palillos en el arroz, paga quien invita, no regalar un reloj (送钟); (6) «当地人» como hablante del diálogo; (7) «签证» con 申请签证 (también 办签证, no enseñado).',
    },
    words: [
      w(
        'zh-b1-fengjing',
        '风景',
        'fēngjǐng',
        'paisaje',
        '桂林的风景特别漂亮。',
        'El paisaje de Guilin es especialmente lindo.',
        ['travel', 'nature'],
        { emoji: '🏞️' },
      ),
      w(
        'zh-b1-jiudian',
        '酒店',
        'jiǔdiàn',
        'hotel',
        '我们的酒店在博物馆旁边。',
        'Nuestro hotel está al lado del museo.',
        ['travel', 'places'],
        { emoji: '🏨' },
      ),
      w(
        'zh-b1-daoyou',
        '导游',
        'dǎoyóu',
        'guía turístico',
        '我们请了一个当地的导游。',
        'Contratamos a un guía local.',
        ['travel', 'people'],
        { acceptedTranslations: ['guía'] },
      ),
      w(
        'zh-b1-jianyi',
        '建议',
        'jiànyì',
        'sugerir, sugerencia',
        '我建议你坐高铁去。',
        'Te sugiero ir en tren de alta velocidad.',
        ['travel'],
        { acceptedTranslations: ['sugerir', 'sugerencia', 'recomendar', 'consejo'] },
      ),
      w(
        'zh-b1-zuihao',
        '最好',
        'zuìhǎo',
        'es mejor (que)',
        '你最好早一点儿去。',
        'Lo mejor es que vayas un poco temprano.',
        ['grammar'],
        { acceptedTranslations: ['lo mejor es', 'mejor'] },
      ),
      w(
        'zh-b1-laibuji',
        '来不及',
        'láibují',
        'no llegar a tiempo',
        '快走吧，来不及了！',
        '¡Vámonos rápido, que no llegamos!',
        ['travel', 'time'],
        { acceptedTranslations: ['no dar tiempo', 'ser demasiado tarde'] },
      ),
      w(
        'zh-b1-qianzheng',
        '签证',
        'qiānzhèng',
        'visa',
        '去中国以前，你要申请签证。',
        'Antes de ir a China tienes que pedir la visa.',
        ['travel'],
        { emoji: '🛂' },
      ),
      w(
        'zh-b1-jingdian',
        '景点',
        'jǐngdiǎn',
        'lugar turístico',
        '这个景点人很多。',
        'En este lugar turístico hay mucha gente.',
        ['travel', 'places'],
        { acceptedTranslations: ['atracción turística'] },
      ),
      w(
        'zh-b1-menpiao',
        '门票',
        'ménpiào',
        'entrada',
        '博物馆的门票多少钱？',
        '¿Cuánto cuesta la entrada del museo?',
        ['travel'],
        { acceptedTranslations: ['boleto de entrada', 'ticket'], emoji: '🎟️' },
      ),
      w(
        'zh-b1-gaotie',
        '高铁',
        'gāotiě',
        'tren de alta velocidad',
        '从北京到上海坐高铁很快。',
        'De Pekín a Shanghái en tren de alta velocidad es muy rápido.',
        ['transport'],
        { acceptedTranslations: ['tren bala'], emoji: '🚄' },
      ),
      w(
        'zh-b1-bowuguan',
        '博物馆',
        'bówùguǎn',
        'museo',
        '我想去博物馆。',
        'Quiero ir al museo.',
        ['places', 'culture'],
        { emoji: '🏛️' },
      ),
      w(
        'zh-b1-tuichi',
        '推迟',
        'tuīchí',
        'retrasar, posponer',
        '高铁推迟了一个小时。',
        'El tren se retrasó una hora.',
        ['travel'],
        { acceptedTranslations: ['retrasar', 'posponer', 'aplazar'] },
      ),
      w(
        'zh-b1-quxiao',
        '取消',
        'qǔxiāo',
        'cancelar',
        '下雨了，有的高铁取消了。',
        'Llovió y algunos trenes se cancelaron.',
        ['travel'],
        { acceptedTranslations: ['anular'] },
      ),
      w(
        'zh-b1-xisu',
        '习俗',
        'xísú',
        'costumbre (local)',
        '每个地方都有自己的习俗。',
        'Cada lugar tiene sus costumbres.',
        ['culture'],
        { acceptedTranslations: ['costumbre', 'costumbres', 'tradición'] },
      ),
      w(
        'zh-b1-limao',
        '礼貌',
        'lǐmào',
        'cortesía, educado',
        '别把筷子放在米饭里，不礼貌。',
        'No dejes los palillos en el arroz; es de mala educación.',
        ['culture'],
        { acceptedTranslations: ['cortesía', 'educación', 'educado'] },
      ),
      w(
        'zh-b1-ditu',
        '地图',
        'dìtú',
        'mapa',
        '我看不懂这个地图。',
        'No entiendo este mapa.',
        ['travel', 'objects'],
        { emoji: '🗺️' },
      ),
      w(
        'zh-b1-dangdi',
        '当地',
        'dāngdì',
        'local, del lugar',
        '你最好请一个当地的导游。',
        'Lo mejor es contratar a un guía local.',
        ['travel'],
        { acceptedTranslations: ['local'] },
      ),
      w(
        'zh-b1-paidui',
        '排队',
        'páiduì',
        'hacer fila',
        '买门票的时候要排队。',
        'Para comprar la entrada hay que hacer fila.',
        ['travel'],
        { acceptedTranslations: ['hacer cola'], emoji: '🧍' },
      ),
      w(
        'zh-b1-na',
        '拿',
        'ná',
        'tomar, llevar (en la mano)',
        '你拿着地图，我们走吧。',
        'Toma el mapa y vamos.',
        ['verbs'],
        { acceptedTranslations: ['tomar', 'agarrar', 'llevar'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: '去哪儿玩？',
        objective: 'Hablar de lugares turísticos, entradas y guías.',
        intro: {
          explanation:
            '风景 es el paisaje: 桂林的风景很漂亮. 景点 es un lugar turístico, y para entrar a muchos hace falta 门票 (la entrada). 博物馆 es el museo y 导游 el guía turístico: 请一个导游 (contratar a un guía).',
          examples: [
            {
              target: '桂林的风景特别漂亮。',
              base: 'El paisaje de Guilin es especialmente lindo.',
            },
            { target: '博物馆的门票多少钱？', base: '¿Cuánto cuesta la entrada del museo?' },
          ],
        },
        takeaways: [
          'Hablas de paisajes y lugares turísticos.',
          'Preguntas por la entrada y el guía.',
        ],
        exercises: [
          ex.translationChoice(
            '风景',
            'paisaje',
            ['lugar turístico', 'entrada', 'museo'],
            ['zh-b1-fengjing'],
            { id: 'zh.ex.0otncw2l3ndogn' },
          ),
          ex.matchPairs(
            [
              ['景点', 'lugar turístico'],
              ['门票', 'entrada'],
              ['博物馆', 'museo'],
              ['导游', 'guía turístico'],
            ],
            ['zh-b1-jingdian', 'zh-b1-menpiao', 'zh-b1-bowuguan', 'zh-b1-daoyou'],
            { id: 'zh.ex.e4s4tbvecjbiq7' },
          ),
          ex.fillBlank(
            '桂林的___特别漂亮。',
            'El paisaje de Guilin es especialmente lindo.',
            '风景',
            ['导游', '当时', '记得'],
            ['zh-b1-fengjing'],
            {
              id: 'zh.ex.0gjcgnvotyel7u',
              skill: 'vocabulary',
              explanation: 'Lo que es lindo en Guilin es el paisaje: 风景.',
            },
          ),
          ex.fillBlank(
            '博物馆的___多少钱？',
            '¿Cuánto cuesta la entrada del museo?',
            '门票',
            ['风景', '导游', '景点'],
            ['zh-b1-menpiao'],
            {
              id: 'zh.ex.eb6al073rbq91h',
              skill: 'vocabulary',
              explanation: 'Lo que se paga para entrar es 门票.',
            },
          ),
          tone('风景', 'fēngjǐng', ['fèngjǐng', 'fēngjīng', 'fěngjìng'], ['zh-b1-fengjing'], {
            id: 'zh.ex.jny6d1nba3yc97',
          }),
          ex.listenChoice(
            '我们请了一个导游。',
            ['我们请了一个老师。', '我们没请导游。', '我们请了两个导游。'],
            ['zh-b1-daoyou'],
            { id: 'zh.ex.d0apofv2pnzvtv' },
          ),
          ex.orderWords(
            '这个 景点 的 门票 很 贵。',
            'La entrada de este lugar turístico es muy cara.',
            ['zh-b1-jingdian', 'zh-b1-menpiao'],
            { id: 'zh.ex.orqyzoq9d6ogyq' },
          ),
          write('Quiero ir al museo.', 'wǒ xiǎng qù bówùguǎn', '我想去博物馆', ['zh-b1-bowuguan'], {
            id: 'zh.ex.yruzgmb61wzw19',
          }),
          reply(
            '你喜欢去博物馆吗？',
            'Responde que sí, que te gusta mucho.',
            'wǒ hěn xǐhuan qù bówùguǎn',
            '我很喜欢去博物馆',
            ['zh-b1-bowuguan'],
            {
              id: 'zh.ex.bekx4ndzgt0r6h',
              accepted: [
                'xǐhuan',
                '喜欢',
                'hěn xǐhuan',
                '很喜欢',
                'wǒ xǐhuan qù bówùguǎn',
                '我喜欢去博物馆',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: '听得懂吗？',
        objective: 'Decir si puedes o no entender, leer o encontrar algo.',
        intro: {
          explanation:
            'El complemento potencial dice si algo se puede lograr: verbo + 得 + resultado (sí) o verbo + 不 + resultado (no). 听得懂 / 听不懂 (entender o no al escuchar), 看得懂 / 看不懂 (al leer), 找不到 (no poder encontrar). 得 y 不 suenan átonos: tīng bu dǒng. 地图 es mapa, 当地 local (当地人: la gente del lugar) y 拿 tomar o llevar en la mano.',
          examples: [
            {
              target: '你别说得太快，我听不懂。',
              base: 'No hables tan rápido, que no te entiendo.',
            },
            { target: '我看不懂这个地图。', base: 'No entiendo este mapa.' },
          ],
        },
        takeaways: [
          'Dices que no entiendes con 听不懂 o 看不懂.',
          'Dices que no encuentras algo con 找不到.',
        ],
        exercises: [
          ex.translationChoice(
            '地图',
            'mapa',
            ['local, del lugar', 'tomar, llevar (en la mano)', 'paisaje'],
            ['zh-b1-ditu'],
            { id: 'zh.ex.lk2humoj8qizyv' },
          ),
          ex.fillBlank(
            '当地人说得太快，我听___懂。',
            'La gente del lugar habla demasiado rápido; no le entiendo.',
            '不',
            ['得', '没', '了'],
            ['zh-b1-dangdi'],
            {
              id: 'zh.ex.j3e0unhwunizyo',
              explanation:
                'No poder entender es 听不懂. 听得懂 sería sí entender, y 没 no va dentro de esta estructura.',
            },
          ),
          ex.fillBlank(
            '这个地图我看___懂，没问题。',
            'Este mapa lo entiendo bien, no hay problema.',
            '得',
            ['不', '了', '过'],
            ['zh-b1-ditu'],
            {
              id: 'zh.ex.c3xe2cgyxufnky',
              explanation: '看得懂: puedo entenderlo al leer.',
            },
          ),
          ex.fillBlank(
            '你___着地图，我们走吧。',
            'Toma el mapa y vamos.',
            '拿',
            ['吃', '听', '笑'],
            ['zh-b1-na'],
            {
              id: 'zh.ex.e3lv6a8ogru1mc',
              explanation: '拿着: llevar algo en la mano.',
            },
          ),
          tone('地图', 'dìtú', ['dítú', 'dìtū', 'dǐtǔ'], ['zh-b1-ditu'], {
            id: 'zh.ex.ibwof7fe40138o',
          }),
          ex.listenChoice(
            '我找不到我的地图。',
            ['我找得到我的地图。', '我找不到我的护照。', '我没有地图。'],
            ['zh-b1-ditu'],
            { id: 'zh.ex.y4g9uwu8abv0h0' },
          ),
          question(
            'zh.ex.6omckxe7zhwo2d',
            PERDIDO,
            '¿Por qué Mark le pide ayuda a una persona del lugar?',
            'Porque no entiende el mapa',
            [
              'Porque perdió el pasaporte',
              'Porque no habla nada de chino',
              'Porque llegó tarde al tren',
            ],
            ['zh-b1-ditu'],
            'Mark dice 故宫怎么走？我看不懂这个地图.',
          ),
          question(
            'zh.ex.lr03k7dq74932w',
            PERDIDO,
            '¿Cómo se llega a la Ciudad Prohibida?',
            'Derecho y después a la izquierda; son diez minutos caminando',
            [
              'En metro, son treinta minutos',
              'A la derecha; está muy lejos',
              'Hay que tomar un taxi',
            ],
            ['zh-b1-dangdi'],
            'La persona dice 你一直走，然后往左走 y 不远，走路十分钟.',
          ),
          write(
            'No encuentro el museo.',
            'wǒ zhǎo bu dào bówùguǎn',
            '我找不到博物馆',
            ['zh-b1-bowuguan'],
            { id: 'zh.ex.co8n3w4axga352' },
          ),
          reply(
            '你听得懂当地人说的中文吗？',
            'Responde que no, que no lo entiendes (听不懂).',
            'tīng bu dǒng',
            '听不懂',
            ['zh-b1-dangdi'],
            {
              id: 'zh.ex.q4sbnbwv8yfj7e',
              accepted: ['wǒ tīng bu dǒng', '我听不懂', 'bù dǒng', '不懂'],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: '买不到票',
        objective: 'Resolver problemas en la estación: boletos agotados, retrasos y cancelaciones.',
        intro: {
          explanation:
            '高铁 es el tren de alta velocidad. 买不到票 es que no se consiguen boletos. 来不及 es no llegar a tiempo (lo contrario, 来得及). 推迟 es retrasar o posponer, 取消 cancelar y 排队 hacer fila, algo que en China se hace en estaciones, museos y tiendas.',
          examples: [
            {
              target: '今天的票都卖完了，买不到了。',
              base: 'Los boletos de hoy se agotaron; ya no se consiguen.',
            },
            { target: '快走吧，来不及了！', base: '¡Vámonos rápido, que no llegamos!' },
          ],
        },
        takeaways: [
          'Dices que no se consiguen boletos con 买不到.',
          'Hablas de retrasos y cancelaciones con 推迟 y 取消.',
        ],
        exercises: [
          ex.translationChoice(
            '来不及',
            'no llegar a tiempo',
            ['retrasar, posponer', 'cancelar', 'hacer fila'],
            ['zh-b1-laibuji'],
            { id: 'zh.ex.0ux7bbjqqo9vet' },
          ),
          ex.matchPairs(
            [
              ['高铁', 'tren de alta velocidad'],
              ['推迟', 'retrasar, posponer'],
              ['取消', 'cancelar'],
              ['排队', 'hacer fila'],
            ],
            ['zh-b1-gaotie', 'zh-b1-tuichi', 'zh-b1-quxiao', 'zh-b1-paidui'],
            { id: 'zh.ex.3a43i19wvc4ydy' },
          ),
          ex.fillBlank(
            '今天的高铁票都卖完了，___不到了。',
            'Los boletos de tren de hoy se agotaron; ya no se consiguen.',
            '买',
            ['卖', '来', '看'],
            ['zh-b1-gaotie'],
            {
              id: 'zh.ex.rwh1bpyjq5a7z2',
              explanation: '买不到: no se puede conseguir comprando.',
            },
          ),
          ex.fillBlank(
            '因为下雨，飞机___了两个小时。',
            'Por la lluvia, el avión se retrasó dos horas.',
            '推迟',
            ['取消', '排队', '来不及'],
            ['zh-b1-tuichi'],
            {
              id: 'zh.ex.uu2de7s4v5t3d1',
              explanation:
                '推迟了两个小时: se retrasó dos horas. Algo cancelado (取消) no lleva duración.',
            },
          ),
          tone('排队', 'páiduì', ['pàiduì', 'páiduī', 'pǎiduí'], ['zh-b1-paidui'], {
            id: 'zh.ex.wusvtl7bz8eyqo',
          }),
          ex.listenChoice(
            '快走吧，来不及了！',
            ['快走吧，来得及！', '别走了，来不及了！', '快走吧，太晚了！'],
            ['zh-b1-laibuji'],
            { id: 'zh.ex.85nlpeeluesqrv' },
          ),
          question(
            'zh.ex.l56bfalpv0wozn',
            ESTACION,
            '¿Por qué Mark no puede comprar boletos para hoy?',
            'Porque se agotaron',
            [
              'Porque son demasiado caros',
              'Porque no tiene el pasaporte',
              'Porque la estación está cerrada',
            ],
            ['zh-b1-gaotie'],
            'El empleado dice 今天的票都卖完了，买不到了.',
          ),
          question(
            'zh.ex.btv4ji9tkju4qh',
            ESTACION,
            '¿Qué pasó con algunos trenes por la lluvia?',
            'Algunos se retrasaron y otros se cancelaron',
            ['Salieron todos antes', 'Funcionaron normalmente', 'Los cambiaron por autobuses'],
            ['zh-b1-quxiao'],
            'El empleado explica 有的高铁推迟了，有的取消了.',
          ),
          write(
            'El tren se retrasó una hora.',
            'gāotiě tuīchí le yí ge xiǎoshí',
            '高铁推迟了一个小时',
            ['zh-b1-gaotie', 'zh-b1-tuichi'],
            { id: 'zh.ex.rsv5a6xai8y281' },
          ),
          reply(
            '还来得及吗？',
            'Responde que no, que ya no llegan a tiempo.',
            'lái bu jí le',
            '来不及了',
            ['zh-b1-laibuji'],
            {
              id: 'zh.ex.l2ge9w8htj9zk8',
              accepted: ['láibují', '来不及', 'yǐjīng lái bu jí le', '已经来不及了'],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: '我建议你…',
        objective: 'Recomendar qué hacer en un viaje.',
        intro: {
          explanation:
            'Para recomendar: 我建议你 + verbo (te sugiero que…) o 你最好 + verbo (lo mejor es que…): 你最好早一点儿去. 建议 también es la sugerencia: 你有什么建议？ 酒店 es hotel (palabra más moderna que 宾馆) y 签证 la visa: 申请签证.',
          examples: [
            { target: '我建议你坐高铁去。', base: 'Te sugiero ir en tren de alta velocidad.' },
            {
              target: '夏天人很多，你最好早一点儿去。',
              base: 'En verano hay mucha gente; lo mejor es que vayas temprano.',
            },
          ],
        },
        takeaways: ['Recomiendas con 我建议你….', 'Dices qué es mejor hacer con 你最好….'],
        exercises: [
          ex.translationChoice(
            '建议',
            'sugerir, sugerencia',
            ['es mejor (que)', 'visa', 'hotel'],
            ['zh-b1-jianyi'],
            { id: 'zh.ex.cv3eat6wcjk87y' },
          ),
          ex.fillBlank(
            '我___你坐高铁去，很快。',
            'Te sugiero ir en tren de alta velocidad; es muy rápido.',
            '建议',
            ['最好', '签证', '酒店'],
            ['zh-b1-jianyi'],
            {
              id: 'zh.ex.qplxmadevt6xo3',
              explanation: '我建议你 + verbo: te sugiero que…',
            },
          ),
          ex.fillBlank(
            '夏天人很多，你___早一点儿去。',
            'En verano hay mucha gente; lo mejor es que vayas temprano.',
            '最好',
            ['酒店', '签证', '门票'],
            ['zh-b1-zuihao'],
            {
              id: 'zh.ex.x63wyuvpy7qk7p',
              explanation: '你最好 + verbo: lo mejor es que…',
            },
          ),
          ex.fillBlank(
            '去中国以前，你要申请___。',
            'Antes de ir a China, tienes que pedir la visa.',
            '签证',
            ['酒店', '门票', '建议'],
            ['zh-b1-qianzheng'],
            {
              id: 'zh.ex.jqhc4p5oqmy8o2',
              skill: 'vocabulary',
              explanation: '申请签证: pedir la visa.',
            },
          ),
          tone('签证', 'qiānzhèng', ['qiánzhèng', 'qiānzhēng', 'qiǎnzhěng'], ['zh-b1-qianzheng'], {
            id: 'zh.ex.u72t76q177fjze',
          }),
          ex.listenChoice(
            '我们的酒店在博物馆旁边。',
            ['我们的酒店在公园旁边。', '我们的宾馆在博物馆旁边。', '我们的酒店不在博物馆旁边。'],
            ['zh-b1-jiudian'],
            { id: 'zh.ex.lw9fry7aqnvryu' },
          ),
          question(
            'zh.ex.2y5u7ps804onuq',
            GUIA,
            '¿Qué recomienda la guía para el verano?',
            'Ir temprano porque hay mucha gente',
            ['No ir en verano', 'Llevar ropa de abrigo', 'Ir sin guía'],
            ['zh-b1-zuihao'],
            'La guía dice 夏天人很多，你最好早一点儿去.',
          ),
          question(
            'zh.ex.8vjpj3uhi8gls4',
            GUIA,
            '¿Dónde se pueden comprar las entradas?',
            'En internet',
            ['Sólo en el hotel', 'Al guía', 'En la estación de tren'],
            ['zh-b1-menpiao'],
            'La guía escribe 景点的门票可以在网上买.',
          ),
          write(
            'Te sugiero contratar a un guía local.',
            'wǒ jiànyì nǐ qǐng yí ge dāngdì de dǎoyóu',
            '我建议你请一个当地的导游',
            ['zh-b1-jianyi', 'zh-b1-daoyou'],
            {
              id: 'zh.ex.x4ygc2vu7ipqby',
              accepted: ['nǐ zuìhǎo qǐng yí ge dāngdì de dǎoyóu', '你最好请一个当地的导游'],
            },
          ),
          reply(
            '你有什么建议？',
            'Da un consejo con 你最好… (por ejemplo, ir en tren de alta velocidad).',
            'nǐ zuìhǎo zuò gāotiě',
            '你最好坐高铁',
            ['zh-b1-zuihao'],
            {
              id: 'zh.ex.nud72h8qkqrv3n',
              accepted: [
                'wǒ jiànyì nǐ zuò gāotiě',
                '我建议你坐高铁',
                'nǐ zuìhǎo zǎo yìdiǎnr qù',
                '你最好早一点儿去',
                'nǐ zuìhǎo dài dìtú',
                '你最好带地图',
                'nǐ zuìhǎo qǐng yí ge dǎoyóu',
                '你最好请一个导游',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: '习俗和礼貌',
        objective: 'Conocer costumbres de China y comportarte con cortesía.',
        intro: {
          explanation:
            '习俗 son las costumbres de un lugar y 礼貌 la cortesía (很有礼貌: muy educado; 不礼貌: de mala educación). En China no se dejan los palillos clavados en el arroz, se hace fila (排队), muchas veces paga quien invita y no se regala un reloj (送钟 suena como acompañar a alguien en su muerte). De viaje, 你最好… respetar las costumbres locales (当地的习俗).',
          examples: [
            {
              target: '别把筷子放在米饭里，不礼貌。',
              base: 'No dejes los palillos en el arroz; es de mala educación.',
            },
            { target: '每个地方都有自己的习俗。', base: 'Cada lugar tiene sus costumbres.' },
          ],
        },
        takeaways: [
          'Hablas de costumbres con 习俗 y de cortesía con 礼貌.',
          'Das consejos para no ofender a nadie en un viaje.',
        ],
        exercises: [
          ex.translationChoice(
            '礼貌',
            'cortesía, educado',
            ['costumbre (local)', 'local, del lugar', 'hacer fila'],
            ['zh-b1-limao'],
            { id: 'zh.ex.pitsw8nztz38uh' },
          ),
          ex.fillBlank(
            '别把筷子放在米饭里，不___。',
            'No dejes los palillos en el arroz; es de mala educación.',
            '礼貌',
            ['习俗', '当地', '风景'],
            ['zh-b1-limao'],
            {
              id: 'zh.ex.hzvc265g0ku8q3',
              explanation: '不礼貌: de mala educación.',
            },
          ),
          ex.fillBlank(
            '每个地方都有自己的___。',
            'Cada lugar tiene sus costumbres.',
            '习俗',
            ['礼貌', '排队', '推迟'],
            ['zh-b1-xisu'],
            {
              id: 'zh.ex.ulk80a73jhcgid',
              skill: 'vocabulary',
              explanation: '习俗: las costumbres de un lugar.',
            },
          ),
          tone('习俗', 'xísú', ['xīsú', 'xísù', 'xǐsǔ'], ['zh-b1-xisu'], {
            id: 'zh.ex.vvwnzxckcb0v0x',
          }),
          ex.listenChoice(
            '买门票的时候要排队。',
            ['买门票的时候不用排队。', '坐高铁的时候要排队。', '买门票的时候要等。'],
            ['zh-b1-paidui', 'zh-b1-menpiao'],
            { id: 'zh.ex.2tupehvazovjg4' },
          ),
          question(
            'zh.ex.w3743v06t9fff8',
            COSTUMBRES,
            '¿Qué no hay que hacer con los palillos?',
            'Dejarlos clavados en el arroz',
            ['Usarlos para comer pescado', 'Compartirlos', 'Usarlos con la mano izquierda'],
            ['zh-b1-limao'],
            'Wang Ming dice 别把筷子放在米饭里，很不礼貌.',
          ),
          question(
            'zh.ex.f5eg3z3r69lhhz',
            COSTUMBRES,
            '¿Quién suele pagar la cuenta en China?',
            'La persona que invita',
            ['Cada uno paga lo suyo', 'El más joven', 'El que comió más'],
            ['zh-b1-xisu'],
            'Wang Ming explica 常常是请你吃饭的人买单; en España, en cambio, 大家常常自己付自己的.',
          ),
          question(
            'zh.ex.i6mcmz19bu73zm',
            CINCO,
            '¿Qué conviene hacer antes de sacarle una foto a la gente del lugar?',
            'Preguntarles',
            ['Pagarles', 'Hacer fila', 'Llamar a un guía'],
            ['zh-b1-dangdi'],
            'La publicación dice 拍照片以前，最好问一下当地人.',
          ),
          write('Hay que hacer fila.', 'yào páiduì', '要排队', ['zh-b1-paidui'], {
            id: 'zh.ex.ybqh9c08k70qd3',
            accepted: ['wǒmen yào páiduì', '我们要排队'],
          }),
          reply(
            '别人请你吃饭，你应该说什么？',
            'Responde con una frase de cortesía: «gracias» (谢谢您).',
            'xièxie nín',
            '谢谢您',
            ['zh-b1-limao'],
            {
              id: 'zh.ex.6ivsptqaz0r970',
              accepted: [
                'xièxie',
                '谢谢',
                'xièxie nǐ',
                '谢谢你',
                'tài xièxie nín le',
                '太谢谢您了',
              ],
            },
          ),
        ],
      },
    ],
  },
};

/** Tarea de escritura de la unidad (docs/ZH_B1.md). */
export const ZH_B1_U06_WRITING: readonly WritingTaskDef[] = [
  {
    ...b1,
    id: 'zh.b1.wt.lvxing-jianyi',
    kind: 'guided',
    codes: [],
    lesson: 'zh-b1-u06-l05',
    title: 'Consejos para un visitante',
    instructions: `Da consejos a alguien que va a visitar tu ciudad o un lugar de China: qué ver, cómo moverse, qué problemas puede tener (买不到, 来不及…) y qué costumbres respetar. ${howTo}`,
    prompts: ['你有什么建议？ (Nǐ yǒu shénme jiànyì?)', '你最好做什么？ (Nǐ zuìhǎo zuò shénme?)'],
    requirements: [
      pattern('advice', 'Das consejos (建议 o 最好)', [
        ['建议', 'jiànyì'],
        ['最好', 'zuìhǎo'],
      ]),
      pattern('potential', 'Usas un complemento potencial (买不到, 听不懂, 来不及…)', [
        ['不到', 'bu dào'],
        ['不懂', 'bu dǒng'],
        ['得懂', 'de dǒng'],
        ['来不及', 'láibují'],
      ]),
      ...common(4),
    ],
    model:
      '如果你来桂林，我建议你请一个当地的导游。夏天人很多，你最好早一点儿买门票，晚了就买不到了。别忘了带雨伞，桂林常常下雨。吃饭的时候，别把筷子放在米饭里，不礼貌。',
    modelReading:
      'Rúguǒ nǐ lái Guìlín, wǒ jiànyì nǐ qǐng yí ge dāngdì de dǎoyóu. Xiàtiān rén hěn duō, nǐ zuìhǎo zǎo yìdiǎnr mǎi ménpiào, wǎn le jiù mǎi bu dào le. Bié wàng le dài yǔsǎn, Guìlín chángcháng xià yǔ. Chīfàn de shíhou, bié bǎ kuàizi fàng zài mǐfàn li, bù lǐmào.',
    checklist: [
      'Doy consejos con 我建议你 o 你最好.',
      'Aviso de un problema con 买不到, 听不懂 o 来不及.',
      'Cuento una costumbre que hay que respetar.',
    ],
  },
];
