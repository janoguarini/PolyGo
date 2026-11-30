import type { WritingTaskDef } from '../../../shared/writing';
import type { ZhUnitDef } from '../../zh-course';
import { dialogue, ex, question, reading, reply, tone, w, write, ZH_B1_RATE } from '../helpers';
import { b1, common, howTo, pattern } from './writing-helpers';

/**
 * Chino B1 U10 «Noticias y medios» (docs/ZH_B1.md §3): el estilo indirecto (说, 听说, 据说, 告诉 + persona),
 * las preguntas indirectas (问我是不是 / 有没有 / 能不能), 让 + persona + verbo y 根据. Cultura: un tifón en
 * Cantón, titulares del día, un accidente con un testigo.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const TIFON = dialogue(
  'zh.stim.b1-u10-taifeng',
  'Un noticiero de radio: Liu Yang habla con un periodista que está en Cantón.',
  [
    ['刘洋', '大家好，现在是早上八点的新闻。今天晚上台风要到广州了。'],
    ['刘洋', '我们的记者现在在广州。你好！'],
    ['记者', '你好。这儿已经开始下雨了。'],
    ['刘洋', '政府有什么通知？'],
    ['记者', '政府通知大家今天下午早一点儿回家，别出去。学校也放假了。'],
    ['刘洋', '高铁和飞机呢？'],
    ['记者', '根据机场的通知，今天晚上的飞机都取消了。'],
  ],
  ZH_B1_RATE,
);

const TITULARES = reading(
  'zh.stim.b1-u10-toutiao',
  'post',
  'Los titulares del día en una app de noticias.',
  [
    '一、北京：明天开始，地铁晚上开到十二点。',
    '二、上海：一个小学生找到了一个钱包，把钱包给了警察。',
    '三、成都：熊猫“小雨”今天一岁了！',
    '四、深圳：昨天发生了一个事故，两个人受伤了。',
    '五、据说今年冬天会很冷。',
  ],
  { title: '今天的新闻' },
);

const TESTIGO = dialogue(
  'zh.stim.b1-u10-shigu',
  'Zhao Jing, periodista, habla con Wang Ming, que vio un accidente.',
  [
    ['赵静', '您好，我是记者。您看见那个事故了吗？'],
    ['王明', '看见了。一个出租车撞了一个骑自行车的人。'],
    ['赵静', '那个人受伤了吗？'],
    ['王明', '受伤了，可是没有什么大问题。'],
    ['赵静', '警察来了吗？'],
    ['王明', '来了。警察问我是不是看见了，让我告诉他们发生了什么。'],
    ['赵静', '谢谢您告诉我们。'],
  ],
  ZH_B1_RATE,
);

const RESUMEN = reading(
  'zh.stim.b1-u10-kaihui',
  'message',
  'Lin Xiaoyu les resume a sus compañeros lo que dijo el profesor en la reunión.',
  [
    '大家好！今天开会的时候，陈老师说下个星期一要考试。',
    '他告诉我们，考试以前要多看书。',
    '老师问大家有没有问题。',
    '他还让我们星期五以前把作业发给他。',
    '听说这次考试是一个小时。',
  ],
  { from: '林小雨' },
);

export const ZH_B1_U10: ZhUnitDef = {
  names: [],
  support: ['撞'],
  unit: {
    position: 10,
    title: 'Noticias y medios',
    titleEn: '新闻 News',
    description:
      'Cuenta una noticia y lo que te dijeron con 听说, 据说 y 告诉, transmite preguntas (问我是不是…) y pedidos (让我…).',
    emoji: '📰',
    objective:
      'Puedes contar una noticia, transmitir lo que dijo, preguntó o pidió otra persona y hablar de los medios que consultas.',
    grammar: {
      title: 'Estilo indirecto: 听说 · 据说 · 告诉 · 问…是不是 · 让',
      explanation:
        'En chino el estilo indirecto es simple: no cambian los tiempos ni los pronombres como en español. 听说 + oración (dicen que, oí que): 听说明天有台风; con la fuente: 我听朋友说…. 据说 (según dicen) es más formal y 根据 + fuente es «según»: 根据新闻…. 告诉 lleva a la persona: 他告诉我明天不上课. Una pregunta indirecta no lleva 吗: se usa la forma A-不-A o una palabra interrogativa: 他问我是不是学生, 他问我有没有时间, 他问我在哪儿工作. 让 + persona + verbo es pedirle, hacerle o dejarle hacer algo: 老师让我们写作业, 妈妈不让我熬夜.',
      examples: [
        { target: '听说明天有台风。', base: 'Dicen que mañana viene un tifón.' },
        {
          target: '警察问我是不是看见了事故。',
          base: 'El policía me preguntó si había visto el accidente.',
        },
        {
          target: '老师让我们星期五以前把作业发给他。',
          base: 'El profesor nos pidió que le mandemos la tarea antes del viernes.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U10), sin revisión nativa. Revisar: (1) 告诉 + persona frente a 说 (sin persona) y 跟/对…说; en los ejercicios no se usa 说 como distractor de 告诉 porque también sería gramatical; (2) preguntas indirectas con 是不是 / 有没有 y sin 吗; (3) 让 «pedir que» y «dejar» (妈妈不让我熬夜); (4) 据说 frente a 听说; (5) «一个出租车撞了…» (se prefirió 一个 al clasificador 辆, no enseñado) y 撞 como apoyo; (6) el titular «熊猫“小雨”» reutiliza el nombre 小雨; (7) «台风要到广州了» (要…了 de U4).',
    },
    words: [
      w(
        'zh-b1-xinwen',
        '新闻',
        'xīnwén',
        'noticias',
        '我每天早上看新闻。',
        'Todas las mañanas miro las noticias.',
        ['media'],
        { acceptedTranslations: ['noticia', 'noticiero'], emoji: '📰' },
      ),
      w(
        'zh-b1-baozhi',
        '报纸',
        'bàozhǐ',
        'periódico',
        '我爸爸每天看报纸。',
        'Mi papá lee el periódico todos los días.',
        ['media'],
        { acceptedTranslations: ['diario'], emoji: '🗞️' },
      ),
      w(
        'zh-b1-jizhe',
        '记者',
        'jìzhě',
        'periodista',
        '我姐姐是记者。',
        'Mi hermana es periodista.',
        ['media', 'jobs'],
        { acceptedTranslations: ['reportero'], emoji: '🎙️' },
      ),
      w(
        'zh-b1-tingshuo',
        '听说',
        'tīngshuō',
        'dicen que, oí que',
        '听说明天有台风。',
        'Dicen que mañana viene un tifón.',
        ['media', 'grammar'],
        { acceptedTranslations: ['dicen que', 'oí que', 'escuché que'] },
      ),
      w(
        'zh-b1-jushuo',
        '据说',
        'jùshuō',
        'según dicen',
        '据说今年冬天会很冷。',
        'Según dicen, este invierno va a ser muy frío.',
        ['media', 'grammar'],
        { acceptedTranslations: ['se dice que'] },
      ),
      w(
        'zh-b1-gaosu',
        '告诉',
        'gàosu',
        'decirle a alguien, contar',
        '老师告诉我们下个星期考试。',
        'El profesor nos dijo que la semana que viene hay examen.',
        ['verbs'],
        { acceptedTranslations: ['decir', 'contar', 'avisar a alguien'] },
      ),
      w(
        'zh-b1-tongzhi',
        '通知',
        'tōngzhī',
        'avisar, aviso',
        '政府通知大家别出去。',
        'El gobierno avisó a todos que no salgan.',
        ['media'],
        { acceptedTranslations: ['avisar', 'aviso', 'notificar'] },
      ),
      w(
        'zh-b1-rang',
        '让',
        'ràng',
        'hacer que, pedir que',
        '妈妈不让我熬夜。',
        'Mi mamá no me deja desvelarme.',
        ['grammar'],
        { acceptedTranslations: ['dejar', 'pedir que', 'hacer que'] },
      ),
      w(
        'zh-b1-shigu',
        '事故',
        'shìgù',
        'accidente',
        '昨天发生了一个事故。',
        'Ayer hubo un accidente.',
        ['news'],
        { emoji: '🚨' },
      ),
      w(
        'zh-b1-jingcha',
        '警察',
        'jǐngchá',
        'policía',
        '警察问我是不是看见了事故。',
        'El policía me preguntó si había visto el accidente.',
        ['news', 'jobs'],
        { emoji: '👮' },
      ),
      w(
        'zh-b1-dizhen',
        '地震',
        'dìzhèn',
        'terremoto',
        '昨天日本发生了地震。',
        'Ayer hubo un terremoto en Japón.',
        ['news', 'nature'],
        { acceptedTranslations: ['sismo'] },
      ),
      w(
        'zh-b1-taifeng',
        '台风',
        'táifēng',
        'tifón',
        '台风晚上到广州。',
        'El tifón llega a Cantón por la noche.',
        ['news', 'weather'],
        { acceptedTranslations: ['huracán'], emoji: '🌀' },
      ),
      w(
        'zh-b1-shoushang',
        '受伤',
        'shòushāng',
        'herirse, resultar herido',
        '两个人受伤了。',
        'Dos personas resultaron heridas.',
        ['news', 'health'],
        { acceptedTranslations: ['lastimarse', 'herido'] },
      ),
      w(
        'zh-b1-zhengfu',
        '政府',
        'zhèngfǔ',
        'gobierno',
        '政府通知大家今天早一点儿回家。',
        'El gobierno avisó a todos que hoy vuelvan temprano a casa.',
        ['society'],
        { emoji: '🏛️' },
      ),
      w(
        'zh-b1-xuanbu',
        '宣布',
        'xuānbù',
        'anunciar',
        '经理宣布了一个好消息。',
        'El gerente anunció una buena noticia.',
        ['media'],
        { acceptedTranslations: ['anunciar oficialmente', 'declarar'] },
      ),
      w(
        'zh-b1-jiemu',
        '节目',
        'jiémù',
        'programa (de radio o TV)',
        '这个节目很有意思。',
        'Este programa es muy interesante.',
        ['media'],
        { acceptedTranslations: ['programa'], emoji: '📺' },
      ),
      w(
        'zh-b1-genju',
        '根据',
        'gēnjù',
        'según',
        '根据新闻，台风晚上到。',
        'Según las noticias, el tifón llega por la noche.',
        ['grammar'],
        { acceptedTranslations: ['de acuerdo con'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: '新闻和报纸',
        objective: 'Hablar de los medios que consultas.',
        intro: {
          explanation:
            '新闻 son las noticias: 看新闻 (en la tele o el celular), 听新闻 (en la radio). 报纸 es el periódico (看报纸: leer el periódico; 看 sirve para leer). 节目 es un programa de radio o TV y 记者 el periodista.',
          examples: [
            { target: '我每天早上看新闻。', base: 'Todas las mañanas miro las noticias.' },
            { target: '我爸爸每天看报纸。', base: 'Mi papá lee el periódico todos los días.' },
          ],
        },
        takeaways: [
          'Cuentas cómo te informas (看新闻, 看报纸).',
          'Hablas de programas y periodistas.',
        ],
        exercises: [
          ex.translationChoice(
            '新闻',
            'noticias',
            ['periódico', 'periodista', 'programa (de radio o TV)'],
            ['zh-b1-xinwen'],
            { id: 'zh.ex.bl91bxsl1f74bn' },
          ),
          ex.matchPairs(
            [
              ['新闻', 'noticias'],
              ['报纸', 'periódico'],
              ['节目', 'programa (de radio o TV)'],
              ['记者', 'periodista'],
            ],
            ['zh-b1-xinwen', 'zh-b1-baozhi', 'zh-b1-jiemu', 'zh-b1-jizhe'],
            { id: 'zh.ex.1f23ogi90xkg3p' },
          ),
          ex.fillBlank(
            '我爸爸每天看___。',
            'Mi papá lee el periódico todos los días.',
            '报纸',
            ['当时', '记得', '而且'],
            ['zh-b1-baozhi'],
            {
              id: 'zh.ex.mnqpqwojl11gtk',
              skill: 'vocabulary',
              explanation: '看报纸: leer el periódico.',
            },
          ),
          ex.fillBlank(
            '这个___很有意思，我每个星期都看。',
            'Este programa es muy interesante; lo miro todas las semanas.',
            '节目',
            ['而且', '当时', '虽然'],
            ['zh-b1-jiemu'],
            {
              id: 'zh.ex.yav9z1zaro154s',
              skill: 'vocabulary',
              explanation: '节目: un programa de radio o TV.',
            },
          ),
          tone('新闻', 'xīnwén', ['xìnwén', 'xīnwèn', 'xǐnwěn'], ['zh-b1-xinwen'], {
            id: 'zh.ex.jzswj17vx8vmrm',
          }),
          ex.listenChoice(
            '我姐姐是记者。',
            ['我哥哥是记者。', '我姐姐是老师。', '我姐姐不是记者。'],
            ['zh-b1-jizhe'],
            { id: 'zh.ex.rvv5562vc9s7jy' },
          ),
          ex.orderWords(
            '我 每天 早上 看 新闻。',
            'Todas las mañanas miro las noticias.',
            ['zh-b1-xinwen'],
            { id: 'zh.ex.ap5ldfy37u6c5b' },
          ),
          write(
            'Mi papá lee el periódico todos los días.',
            'wǒ bàba měitiān kàn bàozhǐ',
            '我爸爸每天看报纸',
            ['zh-b1-baozhi'],
            {
              id: 'zh.ex.i3z6v5uzmldlir',
              accepted: ['wǒ bàba měitiān dōu kàn bàozhǐ', '我爸爸每天都看报纸'],
            },
          ),
          reply(
            '你常常看新闻吗？',
            'Responde que sí, que todos los días.',
            'wǒ měitiān dōu kàn xīnwén',
            '我每天都看新闻',
            ['zh-b1-xinwen'],
            {
              id: 'zh.ex.swfpiv4ui4d1gi',
              accepted: [
                'měitiān dōu kàn',
                '每天都看',
                'wǒ měitiān kàn xīnwén',
                '我每天看新闻',
                'chángcháng kàn',
                '常常看',
                'wǒ chángcháng kàn xīnwén',
                '我常常看新闻',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: '听说 · 据说',
        objective: 'Contar algo que oíste y decir según quién.',
        intro: {
          explanation:
            '听说 + oración es «dicen que, oí que»: 听说明天有台风. Para nombrar la fuente: 我听朋友说…. 据说 (según dicen) es más formal y no dice quién lo dijo. 根据 + fuente es «según»: 根据新闻…. 台风 es el tifón, frecuente en verano y otoño en el sur de China.',
          examples: [
            { target: '听说明天有台风。', base: 'Dicen que mañana viene un tifón.' },
            {
              target: '根据新闻，台风晚上到。',
              base: 'Según las noticias, el tifón llega por la noche.',
            },
          ],
        },
        takeaways: ['Cuentas lo que oíste con 听说 o 据说.', 'Das la fuente con 根据 o 我听…说.'],
        exercises: [
          ex.translationChoice(
            '据说',
            'según dicen',
            ['dicen que, oí que', 'según', 'tifón'],
            ['zh-b1-jushuo'],
            { id: 'zh.ex.tm2l832831why6' },
          ),
          ex.fillBlank(
            '___明天有台风，你别出去了。',
            'Dicen que mañana viene un tifón; mejor no salgas.',
            '听说',
            ['根据', '台风', '记者'],
            ['zh-b1-tingshuo', 'zh-b1-taifeng'],
            {
              id: 'zh.ex.4513hgwcle4l4n',
              explanation: '听说 + oración: dicen que…. 根据 necesita una fuente (根据新闻).',
            },
          ),
          ex.fillBlank(
            '___新闻，台风晚上到。',
            'Según las noticias, el tifón llega por la noche.',
            '根据',
            ['听说', '报纸', '节目'],
            ['zh-b1-genju'],
            {
              id: 'zh.ex.rdt8odlvm7o4g0',
              explanation: '根据 + fuente: según….',
            },
          ),
          ex.fillBlank(
            '我___朋友说，那个节目很有意思。',
            'Le oí decir a un amigo que ese programa es muy interesante.',
            '听',
            ['看', '写', '吃'],
            ['zh-b1-jiemu'],
            {
              id: 'zh.ex.stmo88tikvyyhq',
              explanation: '我听 + persona + 说…: se lo oí decir a alguien.',
            },
          ),
          tone('台风', 'táifēng', ['tàifēng', 'táifèng', 'tǎifēng'], ['zh-b1-taifeng'], {
            id: 'zh.ex.uvpgbxak9kuf2s',
          }),
          ex.listenChoice(
            '听说那个节目很有意思。',
            ['听说那个电影很有意思。', '我觉得那个节目很有意思。', '听说那个节目不好看。'],
            ['zh-b1-tingshuo', 'zh-b1-jiemu'],
            { id: 'zh.ex.czj0d070olbfap' },
          ),
          ex.matchPairs(
            [
              ['听说', 'dicen que, oí que'],
              ['据说', 'según dicen'],
              ['根据', 'según'],
              ['台风', 'tifón'],
            ],
            ['zh-b1-tingshuo', 'zh-b1-jushuo', 'zh-b1-genju', 'zh-b1-taifeng'],
            { id: 'zh.ex.mf5znlascthqxb' },
          ),
          ex.orderWords(
            '据说 今年 冬天 会 很 冷。',
            'Según dicen, este invierno va a ser muy frío.',
            ['zh-b1-jushuo'],
            { id: 'zh.ex.bxbabnruudtexd' },
          ),
          write(
            'Dicen que mañana va a llover.',
            'tīngshuō míngtiān huì xià yǔ',
            '听说明天会下雨',
            ['zh-b1-tingshuo'],
            {
              id: 'zh.ex.j75uy6qha461im',
              accepted: [
                'tīngshuō míngtiān xià yǔ',
                '听说明天下雨',
                'jùshuō míngtiān huì xià yǔ',
                '据说明天会下雨',
              ],
            },
          ),
          reply(
            '你听说了吗？明天有台风！',
            'Responde que sí, que ya te enteraste (听说了).',
            'tīngshuō le',
            '听说了',
            ['zh-b1-tingshuo'],
            {
              id: 'zh.ex.5vwqm2mnudgdbo',
              accepted: ['wǒ tīngshuō le', '我听说了', 'wǒ yǐjīng tīngshuō le', '我已经听说了'],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: '他告诉我…',
        objective: 'Transmitir lo que alguien te dijo o anunció.',
        intro: {
          explanation:
            '告诉 + persona + lo que se dice: 他告诉我明天不上课. (说 no lleva a la persona directamente: 他说…, 他跟我说….) En chino no cambian los tiempos al contar lo que dijo otro. 通知 es avisar de forma oficial o un aviso: 学校通知大家…. 宣布 es anunciar algo importante y 政府 el gobierno.',
          examples: [
            {
              target: '老师告诉我们下个星期考试。',
              base: 'El profesor nos dijo que la semana que viene hay examen.',
            },
            { target: '政府通知大家别出去。', base: 'El gobierno avisó a todos que no salgan.' },
          ],
        },
        takeaways: [
          'Transmites lo que te dijeron con 告诉 + persona.',
          'Hablas de avisos y anuncios (通知, 宣布).',
        ],
        exercises: [
          ex.translationChoice(
            '告诉',
            'decirle a alguien, contar',
            ['avisar, aviso', 'anunciar', 'gobierno'],
            ['zh-b1-gaosu'],
            { id: 'zh.ex.22h3xe68768lxc' },
          ),
          ex.fillBlank(
            '老师___我们下个星期考试。',
            'El profesor nos dijo que la semana que viene hay examen.',
            '告诉',
            ['政府', '节目', '据说'],
            ['zh-b1-gaosu'],
            {
              id: 'zh.ex.8gbiz8p55eq15b',
              explanation: '告诉 + persona + lo que se dice.',
            },
          ),
          ex.fillBlank(
            '政府___大家今天别出去。',
            'El gobierno avisó a todos que hoy no salgan.',
            '通知',
            ['政府', '报纸', '根据'],
            ['zh-b1-tongzhi', 'zh-b1-zhengfu'],
            {
              id: 'zh.ex.brys9x7a94xqxb',
              explanation: '通知 + personas + lo que deben hacer: un aviso oficial.',
            },
          ),
          ex.fillBlank(
            '经理___了一个好消息：大家都放假！',
            'El gerente anunció una buena noticia: ¡todos tienen vacaciones!',
            '宣布',
            ['政府', '节目', '记者'],
            ['zh-b1-xuanbu'],
            {
              id: 'zh.ex.b3cmnibtdn8im3',
              explanation: '宣布: anunciar (algo importante, ante todos).',
            },
          ),
          tone('政府', 'zhèngfǔ', ['zhēngfǔ', 'zhèngfú', 'zhěngfù'], ['zh-b1-zhengfu'], {
            id: 'zh.ex.wa5qrkfvlnqpi7',
          }),
          ex.listenChoice(
            '学校通知我们明天放假。',
            ['学校通知我们明天考试。', '学校没通知我们放假。', '老师告诉我们明天放假。'],
            ['zh-b1-tongzhi'],
            { id: 'zh.ex.49ntux1uzh3gwe' },
          ),
          question(
            'zh.ex.yxzfmuo9tmnoug',
            TIFON,
            '¿Qué les pidió el gobierno a todos?',
            'Volver temprano a casa y no salir',
            ['Ir a trabajar como siempre', 'Comprar comida', 'Viajar en tren'],
            ['zh-b1-zhengfu'],
            'El periodista dice 政府通知大家今天下午早一点儿回家，别出去.',
          ),
          question(
            'zh.ex.163obotcy9dqbt',
            TIFON,
            '¿Qué pasa con los vuelos de esta noche?',
            'Se cancelaron todos',
            ['Salen con retraso', 'Salen normalmente', 'Sólo se cancelaron algunos'],
            ['zh-b1-genju'],
            'El periodista dice 根据机场的通知，今天晚上的飞机都取消了.',
          ),
          write(
            'Ella me dijo que mañana no viene.',
            'tā gàosu wǒ míngtiān bù lái',
            '她告诉我明天不来',
            ['zh-b1-gaosu'],
            {
              id: 'zh.ex.l3y53xhz0bsh6p',
              accepted: ['tā gàosu wǒ tā míngtiān bù lái', '她告诉我她明天不来'],
            },
          ),
          reply(
            '谁告诉你的？',
            'Responde que te lo dijo tu profesor (我的老师告诉我的).',
            'wǒ de lǎoshī gàosu wǒ de',
            '我的老师告诉我的',
            ['zh-b1-gaosu'],
            {
              id: 'zh.ex.lroslyx77ltuls',
              accepted: [
                'lǎoshī gàosu wǒ de',
                '老师告诉我的',
                'wǒ de lǎoshī',
                '我的老师',
                'lǎoshī',
                '老师',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: '他问我…',
        objective: 'Contar lo que alguien te preguntó.',
        intro: {
          explanation:
            'Para contar una pregunta: 问 + persona + la pregunta sin 吗. Si era de sí o no, se usa la forma A-不-A: 他问我是不是学生 (si era estudiante), 他问我有没有时间, 他问我能不能来. Si tenía una palabra interrogativa, queda igual: 他问我在哪儿工作. 事故 es un accidente, 警察 la policía y 受伤 lastimarse o resultar herido.',
          examples: [
            {
              target: '警察问我是不是看见了事故。',
              base: 'El policía me preguntó si había visto el accidente.',
            },
            { target: '他问我有没有受伤。', base: 'Me preguntó si me había lastimado.' },
          ],
        },
        takeaways: [
          'Cuentas preguntas con 问 + 是不是 / 有没有.',
          'Hablas de accidentes y heridos.',
        ],
        exercises: [
          ex.translationChoice(
            '事故',
            'accidente',
            ['policía', 'herirse, resultar herido', 'terremoto'],
            ['zh-b1-shigu'],
            { id: 'zh.ex.6yiedinp3t0mnh' },
          ),
          ex.matchPairs(
            [
              ['事故', 'accidente'],
              ['警察', 'policía'],
              ['受伤', 'herirse, resultar herido'],
              ['新闻', 'noticias'],
            ],
            ['zh-b1-shigu', 'zh-b1-jingcha', 'zh-b1-shoushang', 'zh-b1-xinwen'],
            { id: 'zh.ex.3ma87mpzwkpja6' },
          ),
          ex.fillBlank(
            '警察问我___看见了事故。',
            'El policía me preguntó si había visto el accidente.',
            '是不是',
            ['吗', '什么', '怎么'],
            ['zh-b1-jingcha', 'zh-b1-shigu'],
            {
              id: 'zh.ex.e9r0n9kpyghzn7',
              explanation: 'En una pregunta indirecta no va 吗: 问我是不是….',
            },
          ),
          ex.fillBlank(
            '他问我有没有___。',
            'Me preguntó si me había lastimado.',
            '受伤',
            ['事故', '警察', '新闻'],
            ['zh-b1-shoushang'],
            {
              id: 'zh.ex.6q02zce7avc5m7',
              skill: 'vocabulary',
              explanation: '有没有受伤: si me lastimé o no.',
            },
          ),
          tone('警察', 'jǐngchá', ['jīngchá', 'jǐngchà', 'jìngchā'], ['zh-b1-jingcha'], {
            id: 'zh.ex.y2xdvqpbygsld7',
          }),
          ex.listenChoice(
            '昨天发生了一个事故，两个人受伤了。',
            [
              '昨天发生了一个事故，没有人受伤。',
              '今天发生了一个事故，两个人受伤了。',
              '昨天发生了两个事故。',
            ],
            ['zh-b1-shigu', 'zh-b1-shoushang'],
            { id: 'zh.ex.tqn6xmvdyc57ol' },
          ),
          question(
            'zh.ex.ar4olnagp50piu',
            TITULARES,
            '¿Qué hizo un alumno de primaria en Shanghái?',
            'Encontró una billetera y se la dio a la policía',
            ['Ganó un premio', 'Tuvo un accidente', 'Vio un panda'],
            ['zh-b1-jingcha'],
            'El titular dice 一个小学生找到了一个钱包，把钱包给了警察.',
          ),
          question(
            'zh.ex.kg55u45m3onk7h',
            TITULARES,
            '¿Qué pasó en Shenzhen?',
            'Hubo un accidente y dos personas resultaron heridas',
            ['Hubo un terremoto', 'Llegó un tifón', 'Abrieron un museo'],
            ['zh-b1-shigu'],
            'El titular dice 昨天发生了一个事故，两个人受伤了.',
          ),
          write(
            'El policía me preguntó si tenía tiempo.',
            'jǐngchá wèn wǒ yǒu méiyǒu shíjiān',
            '警察问我有没有时间',
            ['zh-b1-jingcha'],
            { id: 'zh.ex.ws2v9fu1y1wxrf' },
          ),
          reply(
            '你受伤了吗？',
            'Responde que no, que no te lastimaste.',
            'méi shòushāng',
            '没受伤',
            ['zh-b1-shoushang'],
            {
              id: 'zh.ex.z0zn0fiznf86l2',
              accepted: [
                'wǒ méi shòushāng',
                '我没受伤',
                'méiyǒu',
                '没有',
                'wǒ méiyǒu shòushāng',
                '我没有受伤',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: '让我…',
        objective: 'Contar lo que alguien te pidió o no te deja hacer.',
        intro: {
          explanation:
            '让 + persona + verbo es pedirle, hacerle o dejarle hacer algo a alguien: 老师让我们写作业 (el profesor nos pidió hacer la tarea), 妈妈不让我熬夜 (mi mamá no me deja desvelarme). En el habla también se usa 叫 de la misma forma. 地震 es un terremoto.',
          examples: [
            {
              target: '警察让我告诉他们发生了什么。',
              base: 'La policía me pidió que les contara qué pasó.',
            },
            { target: '妈妈不让我熬夜。', base: 'Mi mamá no me deja desvelarme.' },
          ],
        },
        takeaways: [
          'Transmites pedidos con 让 + persona + verbo.',
          'Cuentas una noticia completa con lo que dijeron, preguntaron y pidieron.',
        ],
        exercises: [
          ex.translationChoice(
            '让',
            'hacer que, pedir que',
            ['decirle a alguien, contar', 'avisar, aviso', 'según'],
            ['zh-b1-rang'],
            { id: 'zh.ex.e0ntrptp0xnzkt' },
          ),
          ex.fillBlank(
            '老师___我们星期五以前把作业发给他。',
            'El profesor nos pidió que le mandemos la tarea antes del viernes.',
            '让',
            ['给', '被', '把'],
            ['zh-b1-rang'],
            {
              id: 'zh.ex.wfc3ctnt3a7v4b',
              explanation: '让 + persona + verbo: pedirle a alguien que haga algo.',
            },
          ),
          ex.fillBlank(
            '昨天日本发生了___。',
            'Ayer hubo un terremoto en Japón.',
            '地震',
            ['记者', '报纸', '节目'],
            ['zh-b1-dizhen'],
            {
              id: 'zh.ex.0opszkkd051jn2',
              skill: 'vocabulary',
              explanation: '发生了地震: hubo un terremoto.',
            },
          ),
          tone('地震', 'dìzhèn', ['dízhèn', 'dìzhēn', 'dǐzhěn'], ['zh-b1-dizhen'], {
            id: 'zh.ex.4be34lnfkn5njq',
          }),
          ex.listenChoice(
            '妈妈不让我熬夜。',
            ['妈妈让我熬夜。', '爸爸不让我熬夜。', '妈妈不让我抽烟。'],
            ['zh-b1-rang'],
            { id: 'zh.ex.wmjnjhpd1osely' },
          ),
          question(
            'zh.ex.p7vinxbfwiuqfz',
            TESTIGO,
            '¿Qué vio Wang Ming?',
            'Un taxi chocó a una persona que iba en bicicleta',
            ['Dos autobuses chocaron', 'Un incendio', 'Un robo en el metro'],
            ['zh-b1-shigu'],
            'Wang Ming cuenta 一个出租车撞了一个骑自行车的人.',
          ),
          question(
            'zh.ex.axl902h6ang1y1',
            TESTIGO,
            '¿Qué le pidió la policía a Wang Ming?',
            'Que les contara qué había pasado',
            [
              'Que llevara al herido al hospital',
              'Que se fuera a su casa',
              'Que llamara a un periodista',
            ],
            ['zh-b1-rang'],
            'Wang Ming dice 警察问我是不是看见了，让我告诉他们发生了什么.',
          ),
          question(
            'zh.ex.mso3ay1rz6wtco',
            RESUMEN,
            '¿Qué les pidió el profesor Chen?',
            'Mandarle la tarea antes del viernes',
            ['Venir el sábado', 'Leer el periódico', 'No hacer preguntas'],
            ['zh-b1-rang'],
            'Xiaoyu escribe 他还让我们星期五以前把作业发给他. El examen es el lunes.',
          ),
          write(
            'Mi mamá no me deja desvelarme.',
            'māma bú ràng wǒ áoyè',
            '妈妈不让我熬夜',
            ['zh-b1-rang'],
            {
              id: 'zh.ex.813ykx82tg5bif',
              accepted: ['wǒ māma bú ràng wǒ áoyè', '我妈妈不让我熬夜'],
            },
          ),
          reply(
            '老师让你们做什么？',
            'Responde que el profesor les pidió hacer la tarea (写作业).',
            'lǎoshī ràng wǒmen xiě zuòyè',
            '老师让我们写作业',
            ['zh-b1-rang'],
            {
              id: 'zh.ex.0ueztu02rz1tak',
              accepted: ['ràng wǒmen xiě zuòyè', '让我们写作业', 'xiě zuòyè', '写作业'],
            },
          ),
        ],
      },
    ],
  },
};

/** Tarea de escritura de la unidad (docs/ZH_B1.md). */
export const ZH_B1_U10_WRITING: readonly WritingTaskDef[] = [
  {
    ...b1,
    id: 'zh.b1.wt.xinwen',
    kind: 'guided',
    codes: [],
    lesson: 'zh-b1-u10-l05',
    title: 'Lo que te contaron',
    instructions: `Cuenta una noticia que oíste o leíste y lo que te dijeron, preguntaron o pidieron otras personas (听说, 告诉, 问, 让). ${howTo}`,
    prompts: [
      '你听说了什么新闻？ (Nǐ tīngshuō le shénme xīnwén?)',
      '别人告诉你什么？ (Biérén gàosu nǐ shénme?)',
    ],
    requirements: [
      pattern('report', 'Cuentas lo que oíste o te dijeron (听说, 告诉, 据说)', [
        ['听说', 'tīngshuō'],
        ['告诉', 'gàosu'],
        ['据说', 'jùshuō'],
      ]),
      pattern('ask', 'Cuentas qué te preguntaron o pidieron (问 o 让)', [
        ['问', 'wèn'],
        ['让', 'ràng'],
      ]),
      ...common(4),
    ],
    model:
      '昨天我看了新闻。听说明天有台风，政府通知大家别出去。我的经理也告诉我们明天不用上班。我妈妈给我打电话，问我有没有吃的东西。她让我今天去超市买水和面条。',
    modelReading:
      'Zuótiān wǒ kàn le xīnwén. Tīngshuō míngtiān yǒu táifēng, zhèngfǔ tōngzhī dàjiā bié chūqù. Wǒ de jīnglǐ yě gàosu wǒmen míngtiān bú yòng shàngbān. Wǒ māma gěi wǒ dǎ diànhuà, wèn wǒ yǒu méiyǒu chī de dōngxi. Tā ràng wǒ jīntiān qù chāoshì mǎi shuǐ hé miàntiáo.',
    checklist: [
      'Cuento la noticia con 听说 o 据说.',
      'Transmito lo que me dijeron con 告诉.',
      'Cuento una pregunta (问我…) o un pedido (让我…).',
    ],
  },
];
