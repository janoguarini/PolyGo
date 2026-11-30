import type { WritingTaskDef } from '../../../shared/writing';
import type { ZhUnitDef } from '../../zh-course';
import { dialogue, ex, question, reading, reply, tone, w, write, ZH_B1_RATE } from '../helpers';
import { b1, common, howTo, pattern } from './writing-helpers';

/**
 * Chino B1 U1 «Experiencias de vida» (docs/ZH_B1.md §3): 过 ampliado con 曾经…过 y 从来没…过, 过 (experiencia
 * sin fecha) frente a 了 / 是…的 (hecho con fecha), 第一次, y hablar de sueños y oportunidades.
 * Cultura: los guerreros de terracota de Xi'an, el hot pot de Chengdú, los pandas, la Ciudad Prohibida.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const RADIO = dialogue(
  'zh.stim.b1-u1-diantai',
  'En un programa de radio, Liu Yang entrevista a Lin Xiaoyu, una viajera.',
  [
    ['刘洋', '今天我们请来了林小雨。小雨，你去过多少个国家？'],
    ['林小雨', '我去过二十多个国家，也去过中国很多城市。'],
    ['刘洋', '你最难忘的经历是什么？'],
    ['林小雨', '在西安看兵马俑。我从来没看过那么特别的地方。'],
    ['刘洋', '你曾经吃过什么特别的东西吗？'],
    ['林小雨', '在成都我第一次吃了火锅，非常辣，可是很好吃！'],
    ['刘洋', '还有什么地方你没去过？'],
    ['林小雨', '我还没去过云南。那是我的梦想，我明年一定去。'],
  ],
  ZH_B1_RATE,
);

const LISTA = reading(
  'zh.stim.b1-u1-sanshi',
  'post',
  'Zhao Jing cumple treinta años y escribe una publicación sobre su vida.',
  [
    '我下个月就三十岁了！我想说说我的经历。',
    '我去过十五个国家，最喜欢日本。',
    '我在西班牙留学过一年。',
    '我曾经在北京工作过两年。',
    '我从来没学过开车。',
    '我还没去过故宫，可是明年一定去！',
    '你们呢？你们有什么特别的经历？',
  ],
  { title: '三十岁以前的经历', from: '赵静' },
);

const FIESTA = dialogue(
  'zh.stim.b1-u1-chengdu',
  'En una fiesta en Chengdú, Liu Yang conversa con Mark, un estudiante extranjero.',
  [
    ['刘洋', '马克，你是第一次来成都吗？'],
    ['马克', '不是，我来过两次。第一次是2019年，跟大学同学一起来的。'],
    ['刘洋', '你吃过火锅吗？'],
    ['马克', '吃过！我第一次吃的时候，觉得太辣了。可是现在我特别喜欢。'],
    ['刘洋', '那你看过熊猫吗？'],
    ['马克', '还没看过。我一直很想去看熊猫。'],
    ['刘洋', '成都的熊猫很有名。我们周末一起去吧！'],
    ['马克', '太好了！'],
  ],
  ZH_B1_RATE,
);

const CORREO = reading(
  'zh.stim.b1-u1-xian',
  'email',
  'Anna le escribe a Zhang Li durante un viaje a Xi’an.',
  [
    '张丽，你好！',
    '我现在在西安。这次旅游非常难忘。',
    '昨天我去看了兵马俑，人特别多。',
    '西安给我的印象很好，这儿的文化和历史都很有意思。',
    '你去年也来过西安，是不是？你最喜欢什么地方？',
    '下个星期我回北京。',
  ],
  { from: '安娜', to: '张丽' },
);

export const ZH_B1_U01: ZhUnitDef = {
  names: ['刘洋', '林小雨', '小雨', '马克', '赵静', '西安', '成都', '云南', '日本'],
  support: ['兵马俑', '火锅', '有名', '一定', '历史'],
  unit: {
    position: 1,
    title: 'Experiencias de vida',
    titleEn: '经历 Experiences',
    description:
      'Cuenta experiencias con 曾经…过 y 从来没…过, distingue 过 (experiencia) de 了 (hecho con fecha) y habla de tus sueños.',
    emoji: '🌍',
    objective:
      'Puedes hablar de tus experiencias de vida, preguntar si alguien alguna vez hizo algo y contar cuándo pasó y qué impresión te dejó.',
    grammar: {
      title: '曾经…过 · 从来没…过 · 过 frente a 了 · 第一次',
      explanation:
        'Verbo + 过 (A2) cuenta una experiencia: algo que hiciste alguna vez, sin decir cuándo. En B1 se refuerza con 曾经 antes del verbo (曾经去过, un poco más formal) y se niega con fuerza con 从来没(有)…过 (nunca jamás): 我从来没吃过火锅. 还没…过 es «todavía no». En cuanto dices cuándo pasó (去年, 2019年, 昨天), cuentas un hecho concreto con 了 o con 是…的: 我去年去了西安 / 我是去年去的. 第一次 (la primera vez) va antes del verbo: 我第一次来中国. Cuántas veces: verbo + 过 + número + 次 (去过两次).',
      examples: [
        { target: '我曾经在上海工作过两年。', base: 'Alguna vez trabajé dos años en Shanghái.' },
        { target: '我从来没去过云南。', base: 'Nunca fui a Yunnan.' },
        { target: '我去过西安，我是去年去的。', base: 'Estuve en Xi’an; fui el año pasado.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U1), sin revisión nativa. Revisar: (1) 曾经…过 frente a 过 solo (曾经 suena más escrito o formal); (2) 从来没…过 (nunca, experiencia) frente a 从来不 (costumbre), que no se enseña acá; (3) «去年我去过云南» también se oye en el habla; acá se enseña 了 / 是…的 cuando hay fecha y se evita ese contraste en los ejercicios; (4) 第一次 con pinyin dì yī cì (el ordinal no cambia de tono); (5) 经历 «experiencia (vivida)» frente a 经验 «experiencia (práctica)» de U5; (6) apoyo: 兵马俑, 火锅, 有名, 一定 (yídìng), 历史; (7) «成都的熊猫很有名» y «我一直很想去看熊猫» (一直 con el sentido de «siempre, todo el tiempo»).',
    },
    words: [
      w(
        'zh-b1-jingli',
        '经历',
        'jīnglì',
        'experiencia (vivida)',
        '他的经历很有意思。',
        'Su experiencia es muy interesante.',
        ['experiences'],
        { acceptedTranslations: ['vivencia'], emoji: '🌟' },
      ),
      w(
        'zh-b1-cengjing',
        '曾经',
        'céngjīng',
        'alguna vez (antes)',
        '我曾经在上海工作过。',
        'Alguna vez trabajé en Shanghái.',
        ['experiences', 'grammar'],
        { acceptedTranslations: ['alguna vez', 'en otro tiempo'] },
      ),
      w(
        'zh-b1-conglai',
        '从来',
        'cónglái',
        'nunca (从来没…过)',
        '我从来没吃过火锅。',
        'Nunca comí hot pot.',
        ['experiences', 'grammar'],
        { acceptedTranslations: ['nunca', 'jamás'] },
      ),
      w(
        'zh-b1-di-yi-ci',
        '第一次',
        'dì yī cì',
        'la primera vez',
        '这是我第一次来中国。',
        'Es la primera vez que vengo a China.',
        ['experiences', 'frequency'],
        { acceptedTranslations: ['primera vez', 'por primera vez'] },
      ),
      w(
        'zh-b1-nanwang',
        '难忘',
        'nánwàng',
        'inolvidable',
        '那次旅游非常难忘。',
        'Ese viaje fue inolvidable.',
        ['experiences', 'adjectives'],
      ),
      w(
        'zh-b1-jihui',
        '机会',
        'jīhuì',
        'oportunidad',
        '如果有机会，我想去云南。',
        'Si tengo la oportunidad, quiero ir a Yunnan.',
        ['dreams'],
        { acceptedTranslations: ['ocasión'] },
      ),
      w(
        'zh-b1-mengxiang',
        '梦想',
        'mèngxiǎng',
        'sueño (meta)',
        '我的梦想是去中国留学。',
        'Mi sueño es estudiar en China.',
        ['dreams'],
        { acceptedTranslations: ['sueño'], emoji: '💭' },
      ),
      w(
        'zh-b1-shixian',
        '实现',
        'shíxiàn',
        'cumplir, hacer realidad',
        '去年我实现了我的梦想。',
        'El año pasado cumplí mi sueño.',
        ['dreams'],
        { acceptedTranslations: ['cumplir', 'hacer realidad', 'realizar'] },
      ),
      w(
        'zh-b1-guojia',
        '国家',
        'guójiā',
        'país',
        '你去过几个国家？',
        '¿Cuántos países conoces?',
        ['places'],
        { emoji: '🗺️' },
      ),
      w(
        'zh-b1-chengshi',
        '城市',
        'chéngshì',
        'ciudad',
        '上海是一个很大的城市。',
        'Shanghái es una ciudad muy grande.',
        ['places'],
        { emoji: '🏙️' },
      ),
      w(
        'zh-b1-wenhua',
        '文化',
        'wénhuà',
        'cultura',
        '我很喜欢中国文化。',
        'Me gusta mucho la cultura china.',
        ['culture'],
      ),
      w(
        'zh-b1-yinxiang',
        '印象',
        'yìnxiàng',
        'impresión',
        '西安给我的印象很好。',
        'Xi’an me dejó una muy buena impresión.',
        ['experiences'],
      ),
      w(
        'zh-b1-tebie',
        '特别',
        'tèbié',
        'especial, especialmente',
        '成都的火锅特别好吃。',
        'El hot pot de Chengdú es especialmente rico.',
        ['adjectives'],
        { acceptedTranslations: ['especial', 'especialmente', 'muy'] },
      ),
      w(
        'zh-b1-shijie',
        '世界',
        'shìjiè',
        'mundo',
        '世界上有很多国家。',
        'En el mundo hay muchos países.',
        ['places'],
        { emoji: '🌍' },
      ),
      w(
        'zh-b1-liuxue',
        '留学',
        'liúxué',
        'estudiar en el extranjero',
        '她在西班牙留学过一年。',
        'Estudió un año en España.',
        ['studies'],
        { acceptedTranslations: ['estudiar afuera'] },
      ),
      w(
        'zh-b1-changshi',
        '尝试',
        'chángshì',
        'intentar, probar algo nuevo',
        '我喜欢尝试新的东西。',
        'Me gusta probar cosas nuevas.',
        ['experiences'],
        { acceptedTranslations: ['intentar', 'probar'] },
      ),
      w(
        'zh-b1-xiongmao',
        '熊猫',
        'xióngmāo',
        'panda',
        '成都的熊猫很有名。',
        'Los pandas de Chengdú son muy famosos.',
        ['animals', 'culture'],
        { emoji: '🐼' },
      ),
      w(
        'zh-b1-gugong',
        '故宫',
        'Gùgōng',
        'la Ciudad Prohibida',
        '故宫在北京。',
        'La Ciudad Prohibida está en Pekín.',
        ['culture', 'places'],
        { acceptedTranslations: ['Ciudad Prohibida', 'el Palacio Imperial'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: '你曾经…过吗？',
        objective: 'Preguntar y contar experiencias con 曾经…过.',
        intro: {
          explanation:
            '过 después del verbo ya lo conoces: cuenta una experiencia, algo que hiciste alguna vez. En B1 puedes reforzarlo con 曾经 antes del verbo: 我曾经在北京工作过 (alguna vez trabajé en Pekín). 曾经 suena un poco más formal; en la conversación muchas veces basta con 过. La negación sigue siendo 没…过. 经历 es la experiencia vivida, lo que te pasó; 国家 es país, 城市 ciudad y 世界 mundo.',
          examples: [
            { target: '我曾经在北京工作过。', base: 'Alguna vez trabajé en Pekín.' },
            { target: '你去过几个国家？', base: '¿Cuántos países conoces?' },
          ],
        },
        takeaways: [
          'Cuentas experiencias con 曾经 + verbo + 过.',
          'Preguntas cuántos países o ciudades conoce alguien.',
        ],
        exercises: [
          ex.translationChoice(
            '经历',
            'experiencia (vivida)',
            ['oportunidad', 'cultura', 'impresión'],
            ['zh-b1-jingli'],
            { id: 'zh.ex.na4u9l7ugr2wa7' },
          ),
          ex.matchPairs(
            [
              ['国家', 'país'],
              ['城市', 'ciudad'],
              ['世界', 'mundo'],
              ['熊猫', 'panda'],
            ],
            ['zh-b1-guojia', 'zh-b1-chengshi', 'zh-b1-shijie', 'zh-b1-xiongmao'],
            { id: 'zh.ex.9rbsfkj3d8a250' },
          ),
          ex.fillBlank(
            '我___在上海工作过。',
            'Alguna vez trabajé en Shanghái.',
            '曾经',
            ['马上', '正在', '一起'],
            ['zh-b1-cengjing'],
            {
              id: 'zh.ex.m9sv3mwe83ie7r',
              explanation:
                '曾经 + verbo + 过 cuenta algo que hiciste alguna vez. 马上 es «enseguida», 正在 «estar haciendo» y 一起 «juntos».',
            },
          ),
          ex.fillBlank(
            '你去过几个___？——我去过五个国家。',
            '¿Cuántos países conoces? — Conozco cinco países.',
            '国家',
            ['城市', '世界', '经历'],
            ['zh-b1-guojia'],
            {
              id: 'zh.ex.r29nkkqi4doh44',
              skill: 'vocabulary',
              explanation: 'La respuesta habla de 国家 (países): la pregunta usa la misma palabra.',
            },
          ),
          tone('世界', 'shìjiè', ['shíjiè', 'shìjiē', 'shǐjié'], ['zh-b1-shijie'], {
            id: 'zh.ex.6htbw4mwu5um3c',
          }),
          ex.listenChoice(
            '我曾经去过很多城市。',
            ['我曾经去过很多国家。', '我没去过很多城市。', '我想去很多城市。'],
            ['zh-b1-cengjing', 'zh-b1-chengshi'],
            { id: 'zh.ex.twxbp1cmi3vfwb' },
          ),
          ex.orderWords(
            '我 曾经 在 成都 看 过 熊猫。',
            'Alguna vez vi pandas en Chengdú.',
            ['zh-b1-cengjing', 'zh-b1-xiongmao'],
            { id: 'zh.ex.xzhilpbmt6s2md' },
          ),
          write(
            'Estuve en muchas ciudades de China.',
            'wǒ qù guo Zhōngguó hěn duō chéngshì',
            '我去过中国很多城市',
            ['zh-b1-chengshi'],
            {
              id: 'zh.ex.hoscq307ssju26',
              accepted: [
                'wǒ qù guo hěn duō Zhōngguó chéngshì',
                '我去过很多中国城市',
                'wǒ céngjīng qù guo Zhōngguó hěn duō chéngshì',
                '我曾经去过中国很多城市',
              ],
            },
          ),
          reply(
            '你去过几个国家？',
            'Responde con la cantidad de países que conoces (por ejemplo, tres).',
            'wǒ qù guo sān ge guójiā',
            '我去过三个国家',
            ['zh-b1-guojia'],
            {
              id: 'zh.ex.1v7769nqpodnhk',
              accepted: [
                'sān ge',
                '三个',
                'sān ge guójiā',
                '三个国家',
                'wǒ qù guo liǎng ge guójiā',
                '我去过两个国家',
                'wǒ qù guo wǔ ge guójiā',
                '我去过五个国家',
                'wǒ qù guo yí ge guójiā',
                '我去过一个国家',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: '从来没…过',
        objective: 'Decir que nunca hiciste algo y contar la primera vez.',
        intro: {
          explanation:
            '从来没(有) + verbo + 过 es «nunca jamás, en toda mi vida»: es más fuerte que 没…过. 我从来没吃过火锅. 第一次 (la primera vez) va antes del verbo: 这是我第一次来中国. Fíjate en el pinyin: en 第一次, 一 se lee con primer tono (dì yī cì). 尝试 es probar algo nuevo, intentar. 特别 es especial, y delante de un adjetivo «especialmente»: 特别好吃.',
          examples: [
            { target: '我从来没去过故宫。', base: 'Nunca fui a la Ciudad Prohibida.' },
            { target: '这是我第一次来中国。', base: 'Es la primera vez que vengo a China.' },
          ],
        },
        takeaways: [
          'Dices que nunca hiciste algo con 从来没…过.',
          'Cuentas la primera vez con 第一次 + verbo.',
        ],
        exercises: [
          ex.translationChoice(
            '从来',
            'nunca (从来没…过)',
            ['alguna vez (antes)', 'la primera vez', 'especial, especialmente'],
            ['zh-b1-conglai'],
            { id: 'zh.ex.ajvajp7ckqff3d' },
          ),
          ex.fillBlank(
            '我从来___吃过火锅。',
            'Nunca comí hot pot.',
            '没',
            ['不', '了', '都'],
            ['zh-b1-conglai'],
            {
              id: 'zh.ex.ovqlvvomyu2z23',
              explanation:
                'Con 过 la negación es 没: 从来没吃过. 从来不 habla de una costumbre, no de una experiencia.',
            },
          ),
          ex.fillBlank(
            '这是我___来中国。',
            'Es la primera vez que vengo a China.',
            '第一次',
            ['从来', '曾经', '特别'],
            ['zh-b1-di-yi-ci'],
            {
              id: 'zh.ex.csypv0ti1fd4j2',
              explanation: '第一次 + verbo: la primera vez que haces algo.',
            },
          ),
          tone('特别', 'tèbié', ['tèbiè', 'tébié', 'tēbié'], ['zh-b1-tebie'], {
            id: 'zh.ex.ial4z29p29l3qg',
          }),
          ex.listenChoice(
            '我从来没去过故宫。',
            ['我曾经去过故宫。', '我第一次去故宫。', '我还没去过长城。'],
            ['zh-b1-conglai', 'zh-b1-gugong'],
            { id: 'zh.ex.rrn98y91fzkuop' },
          ),
          ex.orderWords(
            '我 想 尝试 很多 新 东西。',
            'Quiero probar muchas cosas nuevas.',
            ['zh-b1-changshi'],
            { id: 'zh.ex.n36ywtclkn9c3r' },
          ),
          question(
            'zh.ex.b6v5kvmm8n8xen',
            FIESTA,
            '¿Es la primera vez que Mark viene a Chengdú?',
            'No, ya vino dos veces',
            ['Sí, llegó esta semana', 'Sí, vino con su universidad', 'No, vive en Chengdú'],
            ['zh-b1-di-yi-ci'],
            'Mark responde 不是，我来过两次: ya vino dos veces; la primera fue en 2019 con sus compañeros.',
          ),
          question(
            'zh.ex.6g7rpno6j4zstu',
            FIESTA,
            '¿Qué le propone Liu Yang a Mark?',
            'Ir juntos a ver los pandas el fin de semana',
            ['Comer hot pot esta noche', 'Visitar su universidad', 'Ir a Pekín en tren'],
            ['zh-b1-xiongmao'],
            'Liu Yang dice 成都的熊猫很有名。我们周末一起去吧！',
          ),
          write(
            'Nunca fui a la Ciudad Prohibida.',
            'wǒ cónglái méi qù guo Gùgōng',
            '我从来没去过故宫',
            ['zh-b1-conglai', 'zh-b1-gugong'],
            {
              id: 'zh.ex.6qip80necrote9',
              accepted: [
                'wǒ cónglái méiyǒu qù guo Gùgōng',
                '我从来没有去过故宫',
                'wǒ méi qù guo Gùgōng',
                '我没去过故宫',
              ],
            },
          ),
          reply(
            '你吃过饺子吗？',
            'Responde que nunca los comiste (从来没…过).',
            'wǒ cónglái méi chī guo',
            '我从来没吃过',
            ['zh-b1-conglai'],
            {
              id: 'zh.ex.fo8uw86ygji6mg',
              accepted: [
                'cónglái méi chī guo',
                '从来没吃过',
                'wǒ cónglái méi chī guo jiǎozi',
                '我从来没吃过饺子',
                'wǒ cónglái méiyǒu chī guo',
                '我从来没有吃过',
                'méi chī guo',
                '没吃过',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: '过 y 了',
        objective:
          'Distinguir la experiencia (过) del hecho con fecha (了, 是…的) y dar tu impresión.',
        intro: {
          explanation:
            '过 cuenta una experiencia sin fecha: 我去过西安. Cuando dices cuándo pasó, cuentas un hecho concreto con 了 o, para dar el detalle, con 是…的: 我是去年去的. Con 从来没 y 还没 siempre va 过, nunca 了. 印象 es la impresión que algo te deja: 西安给我的印象很好. 难忘 es inolvidable, 文化 cultura y 留学 estudiar en el extranjero.',
          examples: [
            { target: '我去过西安，我是去年去的。', base: 'Estuve en Xi’an; fui el año pasado.' },
            { target: '那次旅游非常难忘。', base: 'Ese viaje fue inolvidable.' },
          ],
        },
        takeaways: [
          'Usas 过 para la experiencia y 了 o 是…的 cuando dices cuándo pasó.',
          'Cuentas qué impresión te dejó un lugar con 印象 y 难忘.',
        ],
        exercises: [
          ex.translationChoice(
            '难忘',
            'inolvidable',
            ['especial, especialmente', 'impresión', 'cultura'],
            ['zh-b1-nanwang'],
            { id: 'zh.ex.x2mhbjfqjji41g' },
          ),
          ex.matchPairs(
            [
              ['印象', 'impresión'],
              ['文化', 'cultura'],
              ['留学', 'estudiar en el extranjero'],
              ['难忘', 'inolvidable'],
            ],
            ['zh-b1-yinxiang', 'zh-b1-wenhua', 'zh-b1-liuxue', 'zh-b1-nanwang'],
            { id: 'zh.ex.7cbaec5e7mmcex' },
          ),
          ex.fillBlank(
            '我是去年去西班牙留学___。',
            'Me fui a estudiar a España el año pasado.',
            '的',
            ['过', '吧', '吗'],
            ['zh-b1-liuxue'],
            {
              id: 'zh.ex.7dkdwda9line7o',
              explanation:
                'Para dar el detalle de algo que ya pasó (cuándo), se usa 是…的: 我是去年去的.',
            },
          ),
          ex.fillBlank(
            '西安给我的___很好。',
            'Xi’an me dejó una muy buena impresión.',
            '印象',
            ['文化', '世界', '国家'],
            ['zh-b1-yinxiang'],
            {
              id: 'zh.ex.9bzmxmikrpbjcs',
              skill: 'vocabulary',
              explanation: 'A给我的印象很好: A me dejó una buena impresión.',
            },
          ),
          tone('文化', 'wénhuà', ['wènhuà', 'wénhuā', 'wěnhuá'], ['zh-b1-wenhua'], {
            id: 'zh.ex.8aazd3urcsxixr',
          }),
          ex.listenChoice(
            '我在西班牙留学过一年。',
            ['我在西班牙工作过一年。', '我想去西班牙留学。', '我在中国留学过一年。'],
            ['zh-b1-liuxue'],
            { id: 'zh.ex.kg0e95dmbeko04' },
          ),
          question(
            'zh.ex.cwp1rkf00nizpv',
            CORREO,
            '¿Qué le pareció Xi’an a Anna?',
            'Le dejó una muy buena impresión',
            [
              'No le gustó porque había mucha gente',
              'Le pareció una ciudad muy nueva',
              'Todavía no la conoce',
            ],
            ['zh-b1-yinxiang'],
            'Anna escribe 西安给我的印象很好，这儿的文化和历史都很有意思.',
          ),
          question(
            'zh.ex.wiie1t610f3wuo',
            LISTA,
            '¿Dónde estudió Zhao Jing en el extranjero?',
            'En España, durante un año',
            [
              'En Japón, durante dos años',
              'En Pekín, durante un año',
              'Nunca estudió en el extranjero',
            ],
            ['zh-b1-liuxue'],
            'Zhao Jing escribe 我在西班牙留学过一年. En Pekín trabajó (工作过两年).',
          ),
          write(
            'Ese viaje fue inolvidable.',
            'nà cì lǚyóu fēicháng nánwàng',
            '那次旅游非常难忘',
            ['zh-b1-nanwang'],
            {
              id: 'zh.ex.mrplaxuikzzhpk',
              accepted: [
                'nà cì lǚyóu hěn nánwàng',
                '那次旅游很难忘',
                'nà cì lǚyóu tèbié nánwàng',
                '那次旅游特别难忘',
              ],
            },
          ),
          reply(
            '你喜欢中国文化吗？',
            'Responde que sí, que te gusta mucho.',
            'wǒ hěn xǐhuan Zhōngguó wénhuà',
            '我很喜欢中国文化',
            ['zh-b1-wenhua'],
            {
              id: 'zh.ex.zx9sj9t5is06z3',
              accepted: [
                'xǐhuan',
                '喜欢',
                'hěn xǐhuan',
                '很喜欢',
                'wǒ xǐhuan Zhōngguó wénhuà',
                '我喜欢中国文化',
                'wǒ fēicháng xǐhuan Zhōngguó wénhuà',
                '我非常喜欢中国文化',
                'wǒ hěn xǐhuan',
                '我很喜欢',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: '梦想和机会',
        objective: 'Hablar de tus sueños y de las oportunidades que quieres aprovechar.',
        intro: {
          explanation:
            '梦想 es un sueño en el sentido de meta de vida: 我的梦想是去世界很多国家旅游. Para cumplirlo se usa 实现: 实现梦想. 机会 es oportunidad; con 有 dices que se presenta: 如果有机会，我想去云南. Fíjate que 梦想 no es el sueño de cuando duermes.',
          examples: [
            {
              target: '我的梦想是去世界很多国家旅游。',
              base: 'Mi sueño es viajar por muchos países del mundo.',
            },
            { target: '去年我实现了我的梦想。', base: 'El año pasado cumplí mi sueño.' },
          ],
        },
        takeaways: [
          'Cuentas tu sueño con 我的梦想是….',
          'Dices qué harías si tienes la oportunidad con 如果有机会.',
        ],
        exercises: [
          ex.translationChoice(
            '机会',
            'oportunidad',
            ['sueño (meta)', 'experiencia (vivida)', 'mundo'],
            ['zh-b1-jihui'],
            { id: 'zh.ex.yeslgmi6tkw4f8' },
          ),
          ex.fillBlank(
            '去年我___了我的梦想：我去了中国！',
            'El año pasado cumplí mi sueño: ¡fui a China!',
            '实现',
            ['尝试', '留学', '经历'],
            ['zh-b1-shixian', 'zh-b1-mengxiang'],
            {
              id: 'zh.ex.tlt4juoxazp0ij',
              explanation: 'Un sueño se cumple con 实现: 实现梦想.',
            },
          ),
          ex.fillBlank(
            '如果有___，我想去云南看看。',
            'Si tengo la oportunidad, quiero ir a conocer Yunnan.',
            '机会',
            ['梦想', '印象', '文化'],
            ['zh-b1-jihui'],
            {
              id: 'zh.ex.cuiyovvt01zw9j',
              skill: 'vocabulary',
              explanation: '有机会 es «tener la oportunidad».',
            },
          ),
          tone('梦想', 'mèngxiǎng', ['méngxiǎng', 'mèngxiāng', 'měngxiàng'], ['zh-b1-mengxiang'], {
            id: 'zh.ex.sia7ni6kkainnv',
          }),
          ex.listenChoice(
            '我的梦想是去世界很多国家旅游。',
            [
              '我的梦想是去中国很多城市旅游。',
              '我的梦想是在世界很多国家工作。',
              '我的经历是去世界很多国家旅游。',
            ],
            ['zh-b1-mengxiang'],
            { id: 'zh.ex.vs6uqmcrw99bfm' },
          ),
          question(
            'zh.ex.9bt7l97lp1ettg',
            RADIO,
            '¿Cuántos países conoce Lin Xiaoyu?',
            'Más de veinte',
            ['Exactamente diez', 'Sólo China y Japón', 'Unos cinco'],
            ['zh-b1-guojia'],
            'Ella dice 我去过二十多个国家: más de veinte países, y también muchas ciudades de China.',
          ),
          question(
            'zh.ex.pemsbb559u7rp7',
            RADIO,
            '¿Qué comió por primera vez en Chengdú?',
            'Hot pot, muy picante pero rico',
            ['Jiaozi muy dulces', 'Pescado sin picante', 'Nada: nunca fue a Chengdú'],
            ['zh-b1-di-yi-ci'],
            'Ella cuenta 在成都我第一次吃了火锅，非常辣，可是很好吃.',
          ),
          question(
            'zh.ex.nb54iktxi503sx',
            LISTA,
            '¿Qué no aprendió nunca Zhao Jing?',
            'A manejar',
            ['A hablar español', 'A cocinar', 'A trabajar en Pekín'],
            ['zh-b1-conglai'],
            'Zhao Jing escribe 我从来没学过开车: nunca aprendió a manejar.',
          ),
          write(
            'Mi sueño es estudiar en China.',
            'wǒ de mèngxiǎng shì qù Zhōngguó liúxué',
            '我的梦想是去中国留学',
            ['zh-b1-mengxiang', 'zh-b1-liuxue'],
            {
              id: 'zh.ex.vlvfnnwx1uf0jd',
              accepted: ['wǒ de mèngxiǎng shì zài Zhōngguó liúxué', '我的梦想是在中国留学'],
            },
          ),
          reply(
            '你的梦想是什么？',
            'Cuenta tu sueño con 我的梦想是 + verbo.',
            'wǒ de mèngxiǎng shì qù Zhōngguó lǚyóu',
            '我的梦想是去中国旅游',
            ['zh-b1-mengxiang'],
            {
              id: 'zh.ex.f9ef7nld46q16g',
              accepted: [
                'qù Zhōngguó lǚyóu',
                '去中国旅游',
                'wǒ de mèngxiǎng shì qù Zhōngguó liúxué',
                '我的梦想是去中国留学',
                'wǒ de mèngxiǎng shì qù shìjiè hěn duō guójiā lǚyóu',
                '我的梦想是去世界很多国家旅游',
                'wǒ de mèngxiǎng shì kàn xióngmāo',
                '我的梦想是看熊猫',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: '我最难忘的经历',
        objective: 'Contar una experiencia completa: qué hiciste, cuándo fue y qué te pareció.',
        intro: {
          explanation:
            'Para contar una experiencia en orden: primero la experiencia con 过 o 曾经…过, después el detalle con 是…的 o 了 (cuándo, con quién), y al final la impresión (难忘, 印象, 特别). Así suena natural: 我曾经去过云南。我是去年去的。那次经历非常难忘.',
          examples: [
            {
              target: '我曾经去过云南。我是去年去的。',
              base: 'Alguna vez fui a Yunnan. Fui el año pasado.',
            },
            {
              target: '那次经历非常难忘，我很想再去一次。',
              base: 'Esa experiencia fue inolvidable; tengo muchas ganas de volver.',
            },
          ],
        },
        takeaways: [
          'Cuentas una experiencia en orden: 过, 是…的 y tu impresión.',
          'Usas 第一次 y 难忘 para dar color al relato.',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['梦想', 'sueño (meta)'],
              ['实现', 'cumplir, hacer realidad'],
              ['机会', 'oportunidad'],
              ['尝试', 'intentar, probar algo nuevo'],
            ],
            ['zh-b1-mengxiang', 'zh-b1-shixian', 'zh-b1-jihui', 'zh-b1-changshi'],
            { id: 'zh.ex.umzwcoa5qqy7le' },
          ),
          ex.fillBlank(
            '我___去过云南，那次经历非常难忘。',
            'Alguna vez fui a Yunnan; esa experiencia fue inolvidable.',
            '曾经',
            ['马上', '刚才', '正在'],
            ['zh-b1-cengjing', 'zh-b1-jingli'],
            {
              id: 'zh.ex.wnjaavcm9ysfcd',
              explanation: '曾经 va antes del verbo con 过. 刚才 (hace un rato) pide 了, no 过.',
            },
          ),
          tone('机会', 'jīhuì', ['jíhuì', 'jīhuí', 'jǐhuī'], ['zh-b1-jihui'], {
            id: 'zh.ex.ej1ya0ajgigz4c',
          }),
          ex.listenChoice(
            '这是一个非常好的机会。',
            ['这是一个非常好的梦想。', '这是一个非常好的城市。', '这不是一个好的机会。'],
            ['zh-b1-jihui'],
            { id: 'zh.ex.walmwsq0l00poe' },
          ),
          ex.orderWords(
            '我 一定 要 实现 我的 梦想。',
            'Voy a cumplir mi sueño, sí o sí.',
            ['zh-b1-shixian', 'zh-b1-mengxiang'],
            { id: 'zh.ex.f50szeiiaw3k9k' },
          ),
          question(
            'zh.ex.ta9omofkijqppj',
            RADIO,
            '¿Qué lugar no conoce todavía Lin Xiaoyu?',
            'Yunnan, y piensa ir el año que viene',
            ['Xi’an', 'Chengdú', 'Japón'],
            ['zh-b1-mengxiang'],
            'Ella dice 我还没去过云南。那是我的梦想，我明年一定去.',
          ),
          question(
            'zh.ex.zmrbuvs08i483c',
            CORREO,
            '¿Qué le pregunta Anna a Zhang Li?',
            'Si ella también estuvo en Xi’an el año pasado y qué lugar le gustó más',
            ['Cuándo va a viajar a Xi’an', 'Si alguna vez vio pandas', 'Dónde puede comer hot pot'],
            ['zh-b1-jingli'],
            'Anna escribe 你去年也来过西安，是不是？你最喜欢什么地方？',
          ),
          question(
            'zh.ex.zff53o3nik18pm',
            FIESTA,
            '¿Qué le pareció el hot pot a Mark la primera vez?',
            'Demasiado picante, aunque ahora le encanta',
            ['Muy dulce', 'Muy caro', 'No lo probó nunca'],
            ['zh-b1-di-yi-ci'],
            'Mark dice 我第一次吃的时候，觉得太辣了。可是现在我特别喜欢.',
          ),
          write(
            'Es la primera vez que como hot pot.',
            'zhè shì wǒ dì yī cì chī huǒguō',
            '这是我第一次吃火锅',
            ['zh-b1-di-yi-ci'],
            {
              id: 'zh.ex.re7okc9g2xx92e',
              accepted: ['wǒ dì yī cì chī huǒguō', '我第一次吃火锅'],
            },
          ),
          reply(
            '你最难忘的经历是什么？',
            'Cuenta tu experiencia más inolvidable en una oración (por ejemplo, ver pandas en China).',
            'wǒ zuì nánwàng de jīnglì shì zài Zhōngguó kàn xióngmāo',
            '我最难忘的经历是在中国看熊猫',
            ['zh-b1-nanwang', 'zh-b1-jingli'],
            {
              id: 'zh.ex.r5nicka8bc99q2',
              accepted: [
                'zài Zhōngguó kàn xióngmāo',
                '在中国看熊猫',
                'wǒ zuì nánwàng de jīnglì shì qù Gùgōng',
                '我最难忘的经历是去故宫',
                'wǒ zuì nánwàng de jīnglì shì qù Zhōngguó liúxué',
                '我最难忘的经历是去中国留学',
                'wǒ zuì nánwàng de jīnglì shì zài Chéngdū chī huǒguō',
                '我最难忘的经历是在成都吃火锅',
              ],
            },
          ),
        ],
      },
    ],
  },
};

/** Tareas de escritura de la unidad (docs/ZH_B1.md). */
export const ZH_B1_U01_WRITING: readonly WritingTaskDef[] = [
  {
    ...b1,
    id: 'zh.b1.wt.jingli',
    kind: 'guided',
    codes: [],
    lesson: 'zh-b1-u01-l05',
    title: 'Una experiencia inolvidable',
    instructions: `Cuenta una experiencia inolvidable (real o inventada): qué hiciste alguna vez (曾经…过 o 从来没…过), cuándo fue (了 o 是…的) y qué impresión te dejó. ${howTo}`,
    prompts: [
      '你最难忘的经历是什么？ (Nǐ zuì nánwàng de jīnglì shì shénme?)',
      '你是什么时候去的？ (Nǐ shì shénme shíhou qù de?)',
    ],
    requirements: [
      pattern('experience', 'Cuentas una experiencia con 过 (曾经…过 o 从来没…过)', [
        ['过', 'guo'],
      ]),
      pattern('when', 'Dices cuándo fue (去年, 是…的, 的时候…)', [
        ['去年', 'qùnián'],
        ['是', 'shì'],
        ['的时候', 'de shíhou'],
      ]),
      pattern('impression', 'Das tu impresión (难忘, 印象, 特别)', [
        ['难忘', 'nánwàng'],
        ['印象', 'yìnxiàng'],
        ['特别', 'tèbié'],
      ]),
      ...common(4),
    ],
    model:
      '我曾经去过云南。我是去年去的，跟我的朋友一起。我们在那儿第一次吃了很辣的菜。云南给我的印象特别好，那次经历非常难忘。我很想再去一次。',
    modelReading:
      'Wǒ céngjīng qù guo Yúnnán. Wǒ shì qùnián qù de, gēn wǒ de péngyou yìqǐ. Wǒmen zài nàr dì yī cì chī le hěn là de cài. Yúnnán gěi wǒ de yìnxiàng tèbié hǎo, nà cì jīnglì fēicháng nánwàng. Wǒ hěn xiǎng zài qù yí cì.',
    checklist: [
      'Cuento la experiencia con 过 (曾经…过 o 从来没…过).',
      'Digo cuándo fue con 了 o 是…的.',
      'Cuento qué impresión me dejó (难忘, 印象, 特别).',
    ],
  },
];
