import type { WritingTaskDef } from '../../../shared/writing';
import type { ZhUnitDef } from '../../zh-course';
import { dialogue, ex, question, reading, reply, tone, w, write, ZH_B1_RATE } from '../helpers';
import { b1, common, howTo, pattern } from './writing-helpers';

/**
 * Chino B1 U4 «Planes y metas» (docs/ZH_B1.md §3): 计划 / 打算 / 希望, 将来, 为了 + meta, (等)…以后就,
 * 一…就 (en cuanto) y 快…了 / 要…了 (está por pasar). Cultura: mudarse a Shenzhen, los propósitos de Año
 * Nuevo, abrir una cafetería, la jubilación de los padres.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const PAREJA = dialogue(
  'zh.stim.b1-u4-banjia',
  'Zhang Li y Li Hua, una pareja, hablan de mudarse a Shenzhen.',
  [
    ['张丽', '李华，我们年底搬家吧！'],
    ['李华', '你想搬到哪儿？'],
    ['张丽', '搬到深圳。深圳一家公司给了我一个工作机会。'],
    ['李华', '太好了！可是深圳的房子很贵。'],
    ['张丽', '对，所以我们要努力存钱。'],
    ['李华', '我希望将来我们能买自己的房子。'],
    ['张丽', '一定可以！我们先找一个小房子，以后再买。'],
    ['李华', '好，那我们决定了：年底搬家！'],
  ],
  ZH_B1_RATE,
);

const PROPOSITOS = reading(
  'zh.stim.b1-u4-xinnian',
  'post',
  'Mark publica sus propósitos para el año nuevo.',
  [
    '新的一年开始了！这是我的计划：',
    '我要每天锻炼半个小时。',
    '为了去中国留学，我要努力学中文。',
    '我要多看书，不想天天看手机了。',
    '我还要存钱，年底去云南旅游。',
    '我希望我的计划都能成功！',
  ],
  { title: '新年计划', from: '马克' },
);

const ORIENTACION = dialogue(
  'zh.stim.b1-u4-jianglai',
  'El profesor Chen habla con Lin Xiaoyu sobre su futuro.',
  [
    ['陈老师', '小雨，你快毕业了。你将来想做什么？'],
    ['林小雨', '我还没决定。我想做老师，也想开一家咖啡馆。'],
    ['陈老师', '你的目标是什么？'],
    ['林小雨', '我希望做自己喜欢的工作。'],
    ['陈老师', '这是一个很大的选择。你可以先去咖啡馆工作，看看你是不是喜欢。'],
    ['林小雨', '好，我毕业以后就去试试。'],
  ],
  ZH_B1_RATE,
);

const CINCO = reading(
  'zh.stim.b1-u4-wunian',
  'post',
  'Liu Yang escribe cómo imagina su vida dentro de cinco años.',
  [
    '我今年二十八岁。五年以后，我想改变很多事。',
    '我要换一个工作，做我自己喜欢的事。',
    '为了这个目标，我每个月都存钱。',
    '我打算三十岁以前搬家，搬到一个小城市。',
    '我爸爸明年就要退休了，我希望可以常常回家看他。',
  ],
  { title: '五年以后的我', from: '刘洋' },
);

export const ZH_B1_U04: ZhUnitDef = {
  names: ['深圳'],
  support: ['搬'],
  unit: {
    position: 4,
    title: 'Planes y metas',
    titleEn: '计划 Plans',
    description:
      'Habla de tus metas con 计划, 希望 y 将来, di para qué haces algo con 为了 y qué harás cuando algo pase (…以后就, 一…就, 快…了).',
    emoji: '🎯',
    objective:
      'Puedes hablar de tus metas y planes, decir para qué haces algo, qué harás cuando pase algo y qué está por ocurrir.',
    grammar: {
      title: '计划 / 打算 / 希望 · 为了 · …以后就 · 一…就 · 快…了',
      explanation:
        '计划 (plan, planear) es un poco más formal que 打算: 我计划明年去中国. 希望 (esperar, desear) va con un verbo o con una oración entera: 我希望你来. 将来 es el futuro o «en el futuro». 为了 + meta va al principio de la oración: 为了去中国留学，我每天学中文 (para ir a estudiar…). Para lo que harás cuando algo pase: (等) + acción + 以后，… 就 …: 等我毕业以后，我就去中国. 一 + acción 1 + 就 + acción 2 es «en cuanto»: 我一下班就回家. 快…了 o (就)要…了 dicen que algo está por pasar: 我快毕业了, 爸爸明年就要退休了.',
      examples: [
        {
          target: '为了去中国留学，我每天学中文。',
          base: 'Para ir a estudiar a China, estudio chino todos los días.',
        },
        { target: '等我毕业以后，我就去中国。', base: 'Cuando me gradúe, me voy a China.' },
        { target: '我爸爸快退休了。', base: 'Mi papá está por jubilarse.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U4), sin revisión nativa. Revisar: (1) 计划 frente a 打算 (registro); (2) 希望 + oración (我希望你明年来中国) y «我希望你成功»; (3) 为了 siempre al principio de la oración en los ejercicios; (4) 等…以后，我就… y 一…就 (我们一搬家就请你来玩); (5) 快…了 frente a 要…了 y 快要…了 (los tres aceptados en la escritura); (6) 选择 traducido «elegir, elección»: «这是一个很大的选择» como «es una decisión muy grande»; (7) 搬 suelto como apoyo (搬到深圳); (8) «开一家咖啡馆» con 家 como clasificador de negocios.',
    },
    words: [
      w(
        'zh-b1-jihua',
        '计划',
        'jìhuà',
        'plan, planear',
        '我计划明年去中国。',
        'Planeo ir a China el año que viene.',
        ['plans'],
        { acceptedTranslations: ['plan', 'planear', 'planificar'], emoji: '🗓️' },
      ),
      w(
        'zh-b1-jianglai',
        '将来',
        'jiānglái',
        'futuro',
        '你将来想做什么？',
        '¿Qué quieres hacer en el futuro?',
        ['plans', 'time'],
        { acceptedTranslations: ['en el futuro', 'el futuro'] },
      ),
      w(
        'zh-b1-xiwang',
        '希望',
        'xīwàng',
        'esperar, desear',
        '我希望你明年来中国。',
        'Espero que vengas a China el año que viene.',
        ['plans', 'feelings'],
        { acceptedTranslations: ['esperar', 'desear', 'esperanza'] },
      ),
      w(
        'zh-b1-mubiao',
        '目标',
        'mùbiāo',
        'meta, objetivo',
        '我的目标是说好中文。',
        'Mi meta es hablar bien chino.',
        ['plans'],
        { acceptedTranslations: ['meta', 'objetivo'], emoji: '🎯' },
      ),
      w(
        'zh-b1-weile',
        '为了',
        'wèile',
        'para (con el fin de)',
        '为了买房子，我每个月都存钱。',
        'Para comprar una casa, ahorro todos los meses.',
        ['grammar', 'plans'],
        { acceptedTranslations: ['para', 'con el fin de'] },
      ),
      w(
        'zh-b1-cun-qian',
        '存钱',
        'cún qián',
        'ahorrar dinero',
        '我们在存钱。',
        'Estamos ahorrando.',
        ['money', 'plans'],
        { acceptedTranslations: ['ahorrar'], emoji: '🐷' },
      ),
      w(
        'zh-b1-banjia',
        '搬家',
        'bānjiā',
        'mudarse',
        '我们年底搬家。',
        'Nos mudamos a fin de año.',
        ['home', 'plans'],
        { acceptedTranslations: ['mudanza'], emoji: '📦' },
      ),
      w(
        'zh-b1-fangzi',
        '房子',
        'fángzi',
        'casa',
        '深圳的房子很贵。',
        'Las casas en Shenzhen son muy caras.',
        ['home'],
        { acceptedTranslations: ['vivienda'], emoji: '🏠' },
      ),
      w(
        'zh-b1-chenggong',
        '成功',
        'chénggōng',
        'tener éxito',
        '我希望你成功！',
        '¡Espero que tengas éxito!',
        ['plans'],
        { acceptedTranslations: ['éxito', 'lograrlo'] },
      ),
      w(
        'zh-b1-nuli',
        '努力',
        'nǔlì',
        'esforzarse',
        '他学习很努力。',
        'Estudia con mucho esfuerzo.',
        ['plans'],
        { acceptedTranslations: ['esfuerzo', 'esforzado'], emoji: '💪' },
      ),
      w(
        'zh-b1-jueding',
        '决定',
        'juédìng',
        'decidir',
        '我们决定年底搬家。',
        'Decidimos mudarnos a fin de año.',
        ['plans'],
        { acceptedTranslations: ['decisión'] },
      ),
      w(
        'zh-b1-tuixiu',
        '退休',
        'tuìxiū',
        'jubilarse',
        '我爸爸快退休了。',
        'Mi papá está por jubilarse.',
        ['work', 'plans'],
        { acceptedTranslations: ['retirarse', 'jubilación'] },
      ),
      w(
        'zh-b1-ziji',
        '自己',
        'zìjǐ',
        'uno mismo, propio',
        '我想做自己喜欢的工作。',
        'Quiero hacer un trabajo que me guste a mí.',
        ['grammar'],
        { acceptedTranslations: ['uno mismo', 'propio', 'sí mismo'] },
      ),
      w(
        'zh-b1-kafeiguan',
        '咖啡馆',
        'kāfēiguǎn',
        'cafetería',
        '我想开一家咖啡馆。',
        'Quiero abrir una cafetería.',
        ['places'],
        { acceptedTranslations: ['café'], emoji: '☕' },
      ),
      w(
        'zh-b1-niandi',
        '年底',
        'niándǐ',
        'fin de año',
        '年底我们去旅游。',
        'A fin de año nos vamos de viaje.',
        ['time'],
        { acceptedTranslations: ['a fin de año', 'final del año'] },
      ),
      w(
        'zh-b1-xuanze',
        '选择',
        'xuǎnzé',
        'elegir, elección',
        '这是一个很大的选择。',
        'Es una decisión muy grande.',
        ['plans'],
        { acceptedTranslations: ['elegir', 'elección', 'opción'] },
      ),
      w(
        'zh-b1-gaibian',
        '改变',
        'gǎibiàn',
        'cambiar',
        '我想改变很多事。',
        'Quiero cambiar muchas cosas.',
        ['plans'],
        { acceptedTranslations: ['cambio', 'transformar'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: '我的计划',
        objective: 'Contar tus planes y lo que esperas del futuro.',
        intro: {
          explanation:
            '计划 es plan y también planear: 我的计划是…, 我计划明年去中国 (un poco más formal que 打算). 希望 es esperar o desear, con un verbo o con una oración: 我希望你来. 将来 es el futuro o «en el futuro»: 你将来想做什么？ 目标 es la meta.',
          examples: [
            { target: '我计划明年去中国。', base: 'Planeo ir a China el año que viene.' },
            { target: '我希望你明年来中国。', base: 'Espero que vengas a China el año que viene.' },
          ],
        },
        takeaways: [
          'Cuentas tus planes con 计划 y tus deseos con 希望.',
          'Preguntas por el futuro con 将来.',
        ],
        exercises: [
          ex.translationChoice(
            '计划',
            'plan, planear',
            ['futuro', 'meta, objetivo', 'esperar, desear'],
            ['zh-b1-jihua'],
            { id: 'zh.ex.ijv9rv5irs73d5' },
          ),
          ex.matchPairs(
            [
              ['计划', 'plan, planear'],
              ['将来', 'futuro'],
              ['希望', 'esperar, desear'],
              ['目标', 'meta, objetivo'],
            ],
            ['zh-b1-jihua', 'zh-b1-jianglai', 'zh-b1-xiwang', 'zh-b1-mubiao'],
            { id: 'zh.ex.awbeyti35jygfe' },
          ),
          ex.fillBlank(
            '你___想做什么？',
            '¿Qué quieres hacer en el futuro?',
            '将来',
            ['计划', '目标', '希望'],
            ['zh-b1-jianglai'],
            {
              id: 'zh.ex.4qj8jrsyv37321',
              explanation: '将来 (en el futuro) va antes del verbo, como otras palabras de tiempo.',
            },
          ),
          ex.fillBlank(
            '我___你明年来中国。',
            'Espero que vengas a China el año que viene.',
            '希望',
            ['计划', '将来', '目标'],
            ['zh-b1-xiwang'],
            {
              id: 'zh.ex.60oy5kepbbxrok',
              explanation: '希望 puede llevar una oración entera: 我希望 + 你明年来中国.',
            },
          ),
          tone('希望', 'xīwàng', ['xíwàng', 'xīwáng', 'xǐwǎng'], ['zh-b1-xiwang'], {
            id: 'zh.ex.udpk65ijad1cej',
          }),
          ex.listenChoice(
            '我的目标是明年去中国留学。',
            [
              '我的计划是明年去中国旅游。',
              '我的目标是今年去中国留学。',
              '我的梦想是明年去中国留学。',
            ],
            ['zh-b1-mubiao'],
            { id: 'zh.ex.xdvv9tppt039bp' },
          ),
          ex.orderWords(
            '我 计划 明年 去 中国。',
            'Planeo ir a China el año que viene.',
            ['zh-b1-jihua'],
            { id: 'zh.ex.xx33zvijijwppt' },
          ),
          write(
            'Mi meta es hablar bien chino.',
            'wǒ de mùbiāo shì shuō hǎo Zhōngwén',
            '我的目标是说好中文',
            ['zh-b1-mubiao'],
            { id: 'zh.ex.01vw4lvtqswbjj' },
          ),
          reply(
            '你将来想做什么？',
            'Di qué quieres hacer en el futuro (我将来想…).',
            'wǒ jiānglái xiǎng zuò lǎoshī',
            '我将来想做老师',
            ['zh-b1-jianglai'],
            {
              id: 'zh.ex.6uubjvl89036qx',
              accepted: [
                'zuò lǎoshī',
                '做老师',
                'wǒ jiānglái xiǎng zuò yīshēng',
                '我将来想做医生',
                'wǒ jiānglái xiǎng qù Zhōngguó gōngzuò',
                '我将来想去中国工作',
                'wǒ jiānglái xiǎng qù Zhōngguó',
                '我将来想去中国',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: '为了…',
        objective: 'Decir para qué haces algo.',
        intro: {
          explanation:
            '为了 + meta (para…, con el fin de…) va al principio de la oración: 为了买房子，我每个月都存钱. No lo confundas con 因为 (porque), que da la causa. 存钱 es ahorrar dinero, 努力 esforzarse (努力学习) y 成功 tener éxito: 我希望你成功！',
          examples: [
            {
              target: '为了买房子，我每个月都存钱。',
              base: 'Para comprar una casa, ahorro todos los meses.',
            },
            { target: '我希望你成功！', base: '¡Espero que tengas éxito!' },
          ],
        },
        takeaways: [
          'Dices para qué haces algo con 为了 al principio.',
          'Hablas de esfuerzo y éxito con 努力 y 成功.',
        ],
        exercises: [
          ex.translationChoice(
            '为了',
            'para (con el fin de)',
            ['tener éxito', 'esforzarse', 'ahorrar dinero'],
            ['zh-b1-weile'],
            { id: 'zh.ex.cke0e6iw0w4kw4' },
          ),
          ex.fillBlank(
            '___买房子，我每个月都存钱。',
            'Para comprar una casa, ahorro todos los meses.',
            '为了',
            ['所以', '但是', '可是'],
            ['zh-b1-weile', 'zh-b1-fangzi'],
            {
              id: 'zh.ex.afv9z9ewkmomy5',
              explanation: '为了 + meta, al principio: para comprar una casa…',
            },
          ),
          ex.fillBlank(
            '他学习很___，每天都学到很晚。',
            'Estudia con mucho esfuerzo; todos los días estudia hasta tarde.',
            '努力',
            ['为了', '房子', '存钱'],
            ['zh-b1-nuli'],
            {
              id: 'zh.ex.m39fi05je6bhm9',
              explanation: '学习很努力: estudia con esfuerzo.',
            },
          ),
          tone('努力', 'nǔlì', ['nùlì', 'nǔlí', 'núlǐ'], ['zh-b1-nuli'], {
            id: 'zh.ex.9wc0hgzj2e710p',
          }),
          ex.listenChoice(
            '为了买房子，我们在存钱。',
            [
              '为了去旅游，我们在存钱。',
              '为了买房子，我们在工作。',
              '因为买了房子，我们没有钱了。',
            ],
            ['zh-b1-weile', 'zh-b1-cun-qian'],
            { id: 'zh.ex.eosbql9mb6obcr' },
          ),
          ex.matchPairs(
            [
              ['存钱', 'ahorrar dinero'],
              ['房子', 'casa'],
              ['努力', 'esforzarse'],
              ['成功', 'tener éxito'],
            ],
            ['zh-b1-cun-qian', 'zh-b1-fangzi', 'zh-b1-nuli', 'zh-b1-chenggong'],
            { id: 'zh.ex.74b57h1plmhrtu' },
          ),
          ex.orderWords('我 希望 你 成功！', '¡Espero que tengas éxito!', ['zh-b1-chenggong'], {
            id: 'zh.ex.mj2vwkpgbv135y',
          }),
          ex.translationChoice(
            '存钱',
            'ahorrar dinero',
            ['casa', 'esforzarse', 'para (con el fin de)'],
            ['zh-b1-cun-qian'],
            { id: 'zh.ex.vedwjebjv1cs2i' },
          ),
          write(
            'Para ir a China, estudio chino todos los días.',
            'wèile qù Zhōngguó, wǒ měitiān xué Zhōngwén',
            '为了去中国，我每天学中文',
            ['zh-b1-weile'],
            {
              id: 'zh.ex.8fekfhc3161yj5',
              accepted: [
                'wèile qù Zhōngguó, wǒ měitiān dōu xué Zhōngwén',
                '为了去中国，我每天都学中文',
              ],
            },
          ),
          reply(
            '你为什么存钱？',
            'Responde con 为了…: para viajar.',
            'wèile qù lǚyóu',
            '为了去旅游',
            ['zh-b1-weile', 'zh-b1-cun-qian'],
            {
              id: 'zh.ex.ib86rt4z21u4jk',
              accepted: [
                'wèile lǚyóu',
                '为了旅游',
                'wèile mǎi fángzi',
                '为了买房子',
                'wèile qù Zhōngguó',
                '为了去中国',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: '…以后就… · 一…就…',
        objective: 'Decir qué harás cuando pase algo y qué haces en cuanto pasa.',
        intro: {
          explanation:
            'Para lo que harás cuando algo pase: (等) + acción + 以后，… + 就 + …: 等我毕业以后，我就去中国. 就 marca que una cosa sigue a la otra. 一 + acción 1 + 就 + acción 2 es «en cuanto»: 我一下班就回家. 决定 es decidir, 自己 uno mismo o propio (自己的房子), 年底 fin de año y 搬家 mudarse.',
          examples: [
            { target: '等我毕业以后，我就去中国。', base: 'Cuando me gradúe, me voy a China.' },
            {
              target: '我们一搬家就请你来玩。',
              base: 'En cuanto nos mudemos, te invitamos a venir.',
            },
          ],
        },
        takeaways: [
          'Dices qué harás cuando algo pase con …以后就.',
          'Dices «en cuanto» con 一…就.',
        ],
        exercises: [
          ex.translationChoice(
            '决定',
            'decidir',
            ['mudarse', 'fin de año', 'uno mismo, propio'],
            ['zh-b1-jueding'],
            { id: 'zh.ex.gwllzg70jnbfeg' },
          ),
          ex.fillBlank(
            '等我毕业以后，我___去中国留学。',
            'Cuando me gradúe, me voy a estudiar a China.',
            '就',
            ['吧', '吗', '呢'],
            ['zh-b1-liuxue'],
            {
              id: 'zh.ex.3b566ph13x6x2e',
              explanation: '…以后，(sujeto) 就 + verbo: 就 marca lo que sigue.',
            },
          ),
          ex.fillBlank(
            '我们___搬家就请你来玩。',
            'En cuanto nos mudemos, te invitamos a venir.',
            '一',
            ['也', '都', '还'],
            ['zh-b1-banjia'],
            {
              id: 'zh.ex.17k6y29masbmr2',
              explanation: '一…就…: en cuanto pasa una cosa, pasa la otra.',
            },
          ),
          ex.fillBlank(
            '我们___年底搬家。',
            'Decidimos mudarnos a fin de año.',
            '决定',
            ['自己', '房子', '目标'],
            ['zh-b1-jueding', 'zh-b1-niandi'],
            {
              id: 'zh.ex.e9bzhbed22yb4r',
              explanation: '决定 + lo que decides hacer: 决定年底搬家.',
            },
          ),
          tone('搬家', 'bānjiā', ['bànjiā', 'bānjià', 'bǎnjiá'], ['zh-b1-banjia'], {
            id: 'zh.ex.jcml36u65y0jlt',
          }),
          ex.listenChoice(
            '我想买自己的房子。',
            ['我想买一个大房子。', '我不想买自己的房子。', '我想卖自己的房子。'],
            ['zh-b1-ziji', 'zh-b1-fangzi'],
            { id: 'zh.ex.qpo53z6o0mem6h' },
          ),
          question(
            'zh.ex.9b0vcd5iavrpjm',
            PAREJA,
            '¿Cuándo quieren mudarse?',
            'A fin de año',
            ['El mes que viene', 'Cuando se jubilen', 'En cinco años'],
            ['zh-b1-niandi'],
            'Zhang Li propone 我们年底搬家吧！ y al final deciden 年底搬家！',
          ),
          question(
            'zh.ex.7oz05i7hszy6y0',
            PAREJA,
            '¿Qué van a hacer primero?',
            'Buscar una casa chica y comprar más adelante',
            ['Comprar enseguida una casa grande', 'Quedarse en su ciudad', 'Abrir una cafetería'],
            ['zh-b1-fangzi'],
            'Zhang Li dice 我们先找一个小房子，以后再买.',
          ),
          write(
            'Decidí ir a China después de graduarme.',
            'wǒ juédìng bìyè yǐhòu qù Zhōngguó',
            '我决定毕业以后去中国',
            ['zh-b1-jueding'],
            { id: 'zh.ex.jms9ry4f58mt1d' },
          ),
          reply(
            '你们什么时候搬家？',
            'Responde que se mudan a fin de año.',
            'wǒmen niándǐ bānjiā',
            '我们年底搬家',
            ['zh-b1-banjia', 'zh-b1-niandi'],
            {
              id: 'zh.ex.qymdeodaxjr526',
              accepted: [
                'niándǐ bānjiā',
                '年底搬家',
                'niándǐ',
                '年底',
                'wǒ niándǐ bānjiā',
                '我年底搬家',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: '快…了',
        objective: 'Decir que algo está por pasar y hablar de grandes decisiones.',
        intro: {
          explanation:
            '快…了 y (就)要…了 dicen que algo está por pasar: 我快毕业了 (estoy por graduarme), 爸爸明年就要退休了. Con una fecha concreta se usa 就要…了, no 快…了. 退休 es jubilarse, 改变 cambiar (algo importante), 选择 elegir o elección, y 咖啡馆 cafetería.',
          examples: [
            { target: '我爸爸快退休了。', base: 'Mi papá está por jubilarse.' },
            { target: '这是一个很大的选择。', base: 'Es una decisión muy grande.' },
          ],
        },
        takeaways: [
          'Dices que algo está por pasar con 快…了 o 要…了.',
          'Hablas de cambios y decisiones con 改变 y 选择.',
        ],
        exercises: [
          ex.translationChoice(
            '选择',
            'elegir, elección',
            ['cambiar', 'jubilarse', 'cafetería'],
            ['zh-b1-xuanze'],
            { id: 'zh.ex.e4jbs7kyf3t1n1' },
          ),
          ex.matchPairs(
            [
              ['退休', 'jubilarse'],
              ['改变', 'cambiar'],
              ['选择', 'elegir, elección'],
              ['咖啡馆', 'cafetería'],
            ],
            ['zh-b1-tuixiu', 'zh-b1-gaibian', 'zh-b1-xuanze', 'zh-b1-kafeiguan'],
            { id: 'zh.ex.u6lap9oza4bzm1' },
          ),
          ex.fillBlank(
            '我爸爸快退休___。',
            'Mi papá está por jubilarse.',
            '了',
            ['过', '着', '的'],
            ['zh-b1-tuixiu'],
            {
              id: 'zh.ex.myp03jrnwdadey',
              explanation: '快…了: algo está por pasar. El 了 final es obligatorio.',
            },
          ),
          ex.fillBlank(
            '我想开一家___。',
            'Quiero abrir una cafetería.',
            '咖啡馆',
            ['选择', '改变', '退休'],
            ['zh-b1-kafeiguan'],
            {
              id: 'zh.ex.h2cx4ncslx5s7o',
              skill: 'vocabulary',
              explanation: '开一家咖啡馆: abrir una cafetería (家 es el clasificador de negocios).',
            },
          ),
          tone('退休', 'tuìxiū', ['tuíxiū', 'tuìxiù', 'tuǐxiú'], ['zh-b1-tuixiu'], {
            id: 'zh.ex.gu7a70cu1ob4lc',
          }),
          ex.listenChoice(
            '这是一个很大的选择。',
            ['这是一个很大的改变。', '这是一个很小的选择。', '这是一个很好的选择。'],
            ['zh-b1-xuanze'],
            { id: 'zh.ex.pp1vrtug6oxaaq' },
          ),
          question(
            'zh.ex.sdp9rj71tpf76f',
            ORIENTACION,
            '¿Qué está por hacer Lin Xiaoyu?',
            'Graduarse',
            ['Jubilarse', 'Mudarse a Shenzhen', 'Casarse'],
            ['zh-b1-jianglai'],
            'El profesor Chen dice 小雨，你快毕业了: está por graduarse.',
          ),
          question(
            'zh.ex.ezk1b6d35qvara',
            ORIENTACION,
            '¿Qué le aconseja el profesor Chen?',
            'Trabajar primero en una cafetería para ver si le gusta',
            ['Ser profesora como él', 'Abrir ya su propia cafetería', 'Estudiar en el extranjero'],
            ['zh-b1-kafeiguan'],
            'El profesor le dice 你可以先去咖啡馆工作，看看你是不是喜欢.',
          ),
          write(
            'Mi papá está por jubilarse.',
            'wǒ bàba kuài tuìxiū le',
            '我爸爸快退休了',
            ['zh-b1-tuixiu'],
            {
              id: 'zh.ex.nktd9iehigg7u4',
              accepted: [
                'wǒ bàba yào tuìxiū le',
                '我爸爸要退休了',
                'wǒ bàba kuài yào tuìxiū le',
                '我爸爸快要退休了',
              ],
            },
          ),
          reply(
            '你喜欢你的选择吗？',
            'Responde que sí, que te gusta mucho tu elección.',
            'wǒ hěn xǐhuan wǒ de xuǎnzé',
            '我很喜欢我的选择',
            ['zh-b1-xuanze'],
            {
              id: 'zh.ex.qir1hpohejpe70',
              accepted: [
                'xǐhuan',
                '喜欢',
                'hěn xǐhuan',
                '很喜欢',
                'wǒ xǐhuan wǒ de xuǎnzé',
                '我喜欢我的选择',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: '五年以后',
        objective: 'Contar cómo imaginas tu vida dentro de unos años.',
        intro: {
          explanation:
            'Para hablar de tu vida dentro de unos años, combina lo que viste: tiempo + 以后 (五年以后), 希望 o 打算 + lo que quieres, 为了 + la meta y lo que haces ahora para lograrla. 自己 (propio) aparece mucho: 自己的房子, 自己喜欢的工作.',
          examples: [
            {
              target: '五年以后，我想改变很多事。',
              base: 'Dentro de cinco años quiero cambiar muchas cosas.',
            },
            {
              target: '为了这个目标，我每个月都存钱。',
              base: 'Para esta meta, ahorro todos los meses.',
            },
          ],
        },
        takeaways: [
          'Imaginas tu futuro con 以后, 希望 y 自己.',
          'Explicas qué haces hoy para tu meta con 为了.',
        ],
        exercises: [
          ex.fillBlank(
            '五年以后，我想___很多事。',
            'Dentro de cinco años quiero cambiar muchas cosas.',
            '改变',
            ['退休', '咖啡馆', '房子'],
            ['zh-b1-gaibian'],
            {
              id: 'zh.ex.v4tu4jd5rbg72s',
              explanation: '改变很多事: cambiar muchas cosas.',
            },
          ),
          ex.fillBlank(
            '我想做___喜欢的工作。',
            'Quiero hacer un trabajo que me guste a mí.',
            '自己',
            ['目标', '选择', '将来'],
            ['zh-b1-ziji'],
            {
              id: 'zh.ex.m3dkyqtkvwoz96',
              explanation: '自己喜欢的工作: un trabajo que a uno mismo le gusta.',
            },
          ),
          tone('成功', 'chénggōng', ['chènggōng', 'chénggòng', 'chěnggōng'], ['zh-b1-chenggong'], {
            id: 'zh.ex.3gxwh8oyfgv7cl',
          }),
          ex.listenChoice(
            '我一毕业就开自己的咖啡馆。',
            ['我毕业以后去咖啡馆工作。', '我一毕业就开自己的饭馆。', '我不想开自己的咖啡馆。'],
            ['zh-b1-ziji', 'zh-b1-kafeiguan'],
            { id: 'zh.ex.k82nq19ovtn9uk' },
          ),
          ex.orderWords(
            '为了 这个 目标，我 每个月 都 存钱。',
            'Para esta meta, ahorro todos los meses.',
            ['zh-b1-mubiao', 'zh-b1-cun-qian'],
            { id: 'zh.ex.hhyj11suendjqj' },
          ),
          question(
            'zh.ex.fwvzsimdkp3ymv',
            PROPOSITOS,
            '¿Para qué quiere estudiar mucho chino Mark?',
            'Para ir a estudiar a China',
            ['Para trabajar en una cafetería', 'Para mudarse a Shenzhen', 'Para leer el diario'],
            ['zh-b1-weile'],
            'Mark escribe 为了去中国留学，我要努力学中文.',
          ),
          question(
            'zh.ex.eyym7z68jcj2ce',
            CINCO,
            '¿Qué va a pasar con el papá de Liu Yang?',
            'Se jubila el año que viene',
            ['Se muda a una ciudad chica', 'Abre una cafetería', 'Cambia de trabajo'],
            ['zh-b1-tuixiu'],
            'Liu Yang escribe 我爸爸明年就要退休了.',
          ),
          question(
            'zh.ex.yyxiegjv6kq6je',
            CINCO,
            '¿Qué hace Liu Yang para alcanzar su meta?',
            'Ahorra todos los meses',
            ['Estudia chino todos los días', 'Trabaja los fines de semana', 'Vende su casa'],
            ['zh-b1-mubiao'],
            'Él escribe 为了这个目标，我每个月都存钱.',
          ),
          write(
            'Quiero tener mi propia casa.',
            'wǒ xiǎng yǒu zìjǐ de fángzi',
            '我想有自己的房子',
            ['zh-b1-ziji', 'zh-b1-fangzi'],
            {
              id: 'zh.ex.gg5ttbxthjf4gc',
              accepted: ['wǒ xiǎng mǎi zìjǐ de fángzi', '我想买自己的房子'],
            },
          ),
          reply(
            '五年以后，你希望做什么？',
            'Responde con 我希望… (por ejemplo, trabajar en China).',
            'wǒ xīwàng zài Zhōngguó gōngzuò',
            '我希望在中国工作',
            ['zh-b1-xiwang'],
            {
              id: 'zh.ex.4vsgl9klftp44u',
              accepted: [
                'zài Zhōngguó gōngzuò',
                '在中国工作',
                'wǒ xīwàng qù Zhōngguó gōngzuò',
                '我希望去中国工作',
                'wǒ xīwàng yǒu zìjǐ de fángzi',
                '我希望有自己的房子',
                'wǒ xīwàng kāi yì jiā kāfēiguǎn',
                '我希望开一家咖啡馆',
              ],
            },
          ),
        ],
      },
    ],
  },
};

/** Tareas de escritura de la unidad (docs/ZH_B1.md): la guiada y la libre del final de U4. */
export const ZH_B1_U04_WRITING: readonly WritingTaskDef[] = [
  {
    ...b1,
    id: 'zh.b1.wt.mubiao',
    kind: 'guided',
    codes: [],
    lesson: 'zh-b1-u04-l05',
    title: 'Tus metas',
    instructions: `Cuenta una meta tuya: qué quieres lograr, para qué, qué haces para conseguirlo y qué harás cuando pase algo (…以后就). ${howTo}`,
    prompts: [
      '你的目标是什么？ (Nǐ de mùbiāo shì shénme?)',
      '为了这个目标，你做什么？ (Wèile zhège mùbiāo, nǐ zuò shénme?)',
    ],
    requirements: [
      pattern('plan', 'Cuentas tus planes (计划, 打算, 希望)', [
        ['计划', 'jìhuà'],
        ['打算', 'dǎsuan'],
        ['希望', 'xīwàng'],
      ]),
      pattern('purpose', 'Dices para qué con 为了', [['为了', 'wèile']]),
      pattern('when', 'Dices qué harás cuando pase algo (…以后 o 一…就)', [
        ['以后', 'yǐhòu'],
        ['就', 'jiù'],
      ]),
      ...common(4),
    ],
    model:
      '我的目标是去中国工作。为了这个目标，我每天都努力学中文。我计划明年去北京留学。等我毕业以后，我就在中国找工作。我希望我能成功！',
    modelReading:
      'Wǒ de mùbiāo shì qù Zhōngguó gōngzuò. Wèile zhège mùbiāo, wǒ měitiān dōu nǔlì xué Zhōngwén. Wǒ jìhuà míngnián qù Běijīng liúxué. Děng wǒ bìyè yǐhòu, wǒ jiù zài Zhōngguó zhǎo gōngzuò. Wǒ xīwàng wǒ néng chénggōng!',
    checklist: [
      'Digo cuál es mi meta y para qué (为了).',
      'Cuento qué hago ahora para lograrla.',
      'Uso …以后就 o 一…就 para lo que haré después.',
    ],
  },
  {
    ...b1,
    id: 'zh.b1.wt.shinian',
    kind: 'free',
    codes: [],
    lesson: 'zh-b1-u04-final',
    title: 'Tu vida dentro de diez años',
    instructions: `Imagina tu vida dentro de diez años: dónde vives, qué haces, qué cambió y qué sueños cumpliste. ${howTo}`,
    prompts: ['十年以后，你在哪儿？', '你希望做什么？'],
    requirements: [
      pattern(
        'future',
        'Pista: habla del futuro (将来, 希望, 计划)',
        [
          ['将来', 'jiānglái'],
          ['希望', 'xīwàng'],
          ['计划', 'jìhuà'],
        ],
        true,
      ),
      pattern(
        'change',
        'Pista: di qué cambió (改变, 搬家, 退休)',
        [
          ['改变', 'gǎibiàn'],
          ['搬家', 'bānjiā'],
          ['退休', 'tuìxiū'],
        ],
        true,
      ),
      ...common(4, true),
    ],
    model:
      '十年以后，我希望有自己的房子和一家小咖啡馆。我会说很好的中文，也会常常去中国旅游。我的家人都很健康。我爸爸妈妈退休了，我们常常一起吃饭。我希望我的梦想都能实现！',
    modelReading:
      'Shí nián yǐhòu, wǒ xīwàng yǒu zìjǐ de fángzi hé yì jiā xiǎo kāfēiguǎn. Wǒ huì shuō hěn hǎo de Zhōngwén, yě huì chángcháng qù Zhōngguó lǚyóu. Wǒ de jiārén dōu hěn jiànkāng. Wǒ bàba māma tuìxiū le, wǒmen chángcháng yìqǐ chīfàn. Wǒ xīwàng wǒ de mèngxiǎng dōu néng shíxiàn!',
    checklist: [
      'Cuento dónde estoy y qué hago dentro de diez años.',
      'Digo qué cambió en mi vida.',
      'Termino con un deseo (我希望…).',
    ],
  },
];
