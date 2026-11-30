import type { WritingTaskDef } from '../../../shared/writing';
import type { ZhUnitDef } from '../../zh-course';
import { dialogue, ex, question, reading, reply, tone, w, write, ZH_B1_RATE } from '../helpers';
import { b1, common, howTo, pattern } from './writing-helpers';

/**
 * Chino B1 U7 «Salud y bienestar» (docs/ZH_B1.md §3): condiciones con 只要…就 (basta con) y 只有…才 (hace
 * falta), 才 «recién», 越…越 (cuanto más…), 要是…(的话)就 (si, coloquial) y consejos con 最好 / 应该 / 千万别.
 * Cultura: la medicina china, el estrés del trabajo, caminar después de comer.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const CONSULTA = dialogue(
  'zh.stim.b1-u7-yisheng',
  'Li Hua va a la consulta de una doctora porque duerme mal.',
  [
    ['医生', '你哪儿不舒服？'],
    ['李华', '我最近睡不好，心情也不好。'],
    ['医生', '你晚上几点睡觉？'],
    ['李华', '常常一点多才睡觉。工作压力很大，我常常熬夜。'],
    ['医生', '只有按时睡觉，身体才能好。你要早一点儿睡。'],
    ['李华', '我还常常头疼。'],
    ['医生', '你最好每天散步半个小时，多吃蔬菜和水果。咖啡别喝太多。'],
    ['李华', '好，谢谢医生。'],
  ],
  ZH_B1_RATE,
);

const ARTICULO = reading(
  'zh.stim.b1-u7-shuimian',
  'post',
  'Un artículo con consejos para dormir mejor.',
  [
    '很多人晚上睡不好。下面是几个建议：',
    '一、每天按时睡觉，按时起床。',
    '二、睡觉以前别看手机。',
    '三、晚上别喝咖啡和茶。',
    '四、只要每天散步半个小时，就能睡得更好。',
    '五、心情不好的时候，可以听听音乐。',
  ],
  { title: '怎么睡得更好？' },
);

const AMIGAS = dialogue(
  'zh.stim.b1-u7-yali',
  'Zhang Li ve muy cansada a su amiga Zhao Jing.',
  [
    ['张丽', '赵静，你怎么了？我看你很累。'],
    ['赵静', '最近工作压力太大了，天天加班。'],
    ['张丽', '你要放松一下。我们周末一起去爬山吧！'],
    ['赵静', '我太累了，周末就想在家睡觉。'],
    ['张丽', '越累越要运动！运动以后，心情会越来越好。'],
    ['赵静', '要是你跟我一起去，我就去。'],
    ['张丽', '太好了！星期六早上我给你打电话。'],
  ],
  ZH_B1_RATE,
);

const ANIMO = reading(
  'zh.stim.b1-u7-jianfei',
  'message',
  'Liu Yang le manda un mensaje de ánimo a Mark, que empezó a bajar de peso.',
  [
    '马克，你开始减肥了，太好了！',
    '减肥的时候，心情常常不好。',
    '可是你千万别不吃饭！',
    '你要多吃蔬菜和水果，别吃太多肉。',
    '还有，千万别抽烟了，抽烟对身体很不好。',
    '只要你坚持，就一定能成功！',
  ],
  { from: '刘洋', to: '马克' },
);

export const ZH_B1_U07: ZhUnitDef = {
  names: [],
  support: ['睡', '的话'],
  unit: {
    position: 7,
    title: 'Salud y bienestar',
    titleEn: '健康 Health',
    description:
      'Da consejos de salud, habla del estrés y pon condiciones con 只要…就, 只有…才, 越…越 y 要是…就.',
    emoji: '🧘',
    objective:
      'Puedes dar y pedir consejos de salud, hablar del estrés y de hábitos sanos, y poner condiciones (basta con…, sólo si…, cuanto más…).',
    grammar: {
      title: '只要…就 · 只有…才 · 越…越 · 要是…就 · 千万别',
      explanation:
        '只要 A，就 B: con tal de que pase A, pasa B (basta con A): 只要每天散步，就能睡得更好. 只有 A，才 B: sólo si pasa A, pasa B (A es imprescindible): 只有按时睡觉，身体才能好. Con 只有 va 才, nunca 就. 才 solo también es «recién» (más tarde de lo esperado): 他十二点才睡觉. 越 A 越 B es «cuanto más A, más B»: 越运动，身体越好 (越来越, de A2, es «cada vez más»). 要是…(的话)，就… es como 如果…就, más coloquial. 千万 + 别 es «por nada del mundo»: 千万别熬夜！',
      examples: [
        {
          target: '只要每天散步，就能睡得更好。',
          base: 'Con sólo caminar todos los días, vas a dormir mejor.',
        },
        {
          target: '只有按时睡觉，身体才能好。',
          base: 'Sólo si duermes a la hora vas a estar bien de salud.',
        },
        { target: '越运动，身体越好。', base: 'Cuanto más ejercicio haces, mejor estás.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U7), sin revisión nativa. Revisar: (1) el contraste 只要…就 / 只有…才 (los ejercicios marcan 就 como incorrecto con 只有); (2) 才 «recién» (十二点才睡觉) y la elección de distractores para no dar por mal 就 («ya a las doce»), que también es gramatical; (3) 越…越 con sujeto y sin él (越累越要运动); (4) 要是…的话 (el apoyo 的话); (5) 千万别 y «千万别不吃饭» (doble negación); (6) «看中医» por «ir al médico de medicina china»; (7) 睡 suelto como apoyo (睡不好, 睡得更好).',
    },
    words: [
      w(
        'zh-b1-zhiyao',
        '只要',
        'zhǐyào',
        'con tal de que',
        '只要每天散步，就能睡得更好。',
        'Con sólo caminar todos los días, vas a dormir mejor.',
        ['grammar'],
        { acceptedTranslations: ['siempre que', 'basta con'] },
      ),
      w(
        'zh-b1-zhiyou',
        '只有',
        'zhǐyǒu',
        'sólo si',
        '只有按时睡觉，身体才能好。',
        'Sólo si duermes a la hora vas a estar bien de salud.',
        ['grammar'],
        { acceptedTranslations: ['solo si', 'únicamente si'] },
      ),
      w(
        'zh-b1-cai',
        '才',
        'cái',
        'recién, sólo entonces',
        '他昨天十二点才睡觉。',
        'Ayer recién se acostó a las doce.',
        ['grammar'],
        { acceptedTranslations: ['recién', 'sólo entonces', 'apenas'] },
      ),
      w(
        'zh-b1-yue',
        '越',
        'yuè',
        'cuanto más (越…越)',
        '越运动，身体越好。',
        'Cuanto más ejercicio haces, mejor estás.',
        ['grammar'],
        { acceptedTranslations: ['cuanto más'] },
      ),
      w(
        'zh-b1-yaoshi-si',
        '要是',
        'yàoshi',
        'si (coloquial)',
        '要是你累了，就休息一下。',
        'Si estás cansado, descansa un poco.',
        ['grammar'],
        { acceptedTranslations: ['si'] },
      ),
      w(
        'zh-b1-yali',
        '压力',
        'yālì',
        'estrés, presión',
        '我最近压力很大。',
        'Últimamente tengo mucho estrés.',
        ['health', 'feelings'],
        { acceptedTranslations: ['estrés', 'presión'], emoji: '😫' },
      ),
      w(
        'zh-b1-jianfei',
        '减肥',
        'jiǎnféi',
        'bajar de peso',
        '他想减肥。',
        'Quiere bajar de peso.',
        ['health'],
        { acceptedTranslations: ['adelgazar', 'hacer dieta'] },
      ),
      w(
        'zh-b1-chouyan',
        '抽烟',
        'chōuyān',
        'fumar',
        '抽烟对身体很不好。',
        'Fumar hace muy mal.',
        ['health'],
        { emoji: '🚬' },
      ),
      w(
        'zh-b1-aoye',
        '熬夜',
        'áoyè',
        'desvelarse',
        '别熬夜，对身体不好。',
        'No te desveles, hace mal.',
        ['health'],
        { acceptedTranslations: ['trasnochar', 'quedarse despierto hasta tarde'], emoji: '🌙' },
      ),
      w(
        'zh-b1-xinqing',
        '心情',
        'xīnqíng',
        'estado de ánimo',
        '我今天心情很好。',
        'Hoy estoy de muy buen ánimo.',
        ['feelings'],
        { acceptedTranslations: ['ánimo', 'humor'] },
      ),
      w(
        'zh-b1-yingyang',
        '营养',
        'yíngyǎng',
        'nutrición',
        '水果很有营养。',
        'La fruta es muy nutritiva.',
        ['health', 'food'],
        { acceptedTranslations: ['nutrientes'] },
      ),
      w(
        'zh-b1-shucai',
        '蔬菜',
        'shūcài',
        'verduras',
        '你要多吃蔬菜。',
        'Tienes que comer más verduras.',
        ['food'],
        { acceptedTranslations: ['verdura', 'vegetales'], emoji: '🥦' },
      ),
      w(
        'zh-b1-shuiguo',
        '水果',
        'shuǐguǒ',
        'fruta',
        '我每天都吃水果。',
        'Como fruta todos los días.',
        ['food'],
        { acceptedTranslations: ['frutas'], emoji: '🍎' },
      ),
      w(
        'zh-b1-sanbu',
        '散步',
        'sànbù',
        'pasear, caminar',
        '吃饭以后，我们去公园散步吧。',
        'Después de comer, vamos a pasear al parque.',
        ['health'],
        { acceptedTranslations: ['pasear', 'dar un paseo', 'caminar'], emoji: '🚶' },
      ),
      w(
        'zh-b1-qianwan',
        '千万',
        'qiānwàn',
        'sin falta (千万别: de ninguna manera)',
        '你千万别抽烟！',
        '¡Por nada del mundo fumes!',
        ['grammar'],
        { acceptedTranslations: ['sin falta', 'de ninguna manera'] },
      ),
      w(
        'zh-b1-zhongyi',
        '中医',
        'Zhōngyī',
        'medicina china',
        '我奶奶常常看中医。',
        'Mi abuela suele ir al médico de medicina china.',
        ['health', 'culture'],
        { acceptedTranslations: ['medicina tradicional china', 'médico de medicina china'] },
      ),
      w(
        'zh-b1-anshi',
        '按时',
        'ànshí',
        'a tiempo, a la hora',
        '你要按时吃药。',
        'Tienes que tomar el remedio a la hora.',
        ['health', 'time'],
        { acceptedTranslations: ['puntualmente', 'a la hora'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: '压力和心情',
        objective: 'Hablar del estrés, del ánimo y de hábitos que ayudan.',
        intro: {
          explanation:
            '压力 es presión o estrés: 工作压力很大 (hay mucha presión en el trabajo). 心情 es el estado de ánimo: 心情很好 / 心情不好. 熬夜 es quedarse despierto hasta muy tarde y 散步 pasear o caminar sin apuro; en China mucha gente sale a caminar después de cenar.',
          examples: [
            {
              target: '最近工作压力很大，我常常熬夜。',
              base: 'Últimamente hay mucha presión en el trabajo; a menudo me quedo despierto hasta tarde.',
            },
            {
              target: '吃饭以后，我们去公园散步吧。',
              base: 'Después de comer, vamos a pasear al parque.',
            },
          ],
        },
        takeaways: [
          'Hablas del estrés con 压力 y del ánimo con 心情.',
          'Cuentas hábitos buenos y malos (散步, 熬夜).',
        ],
        exercises: [
          ex.translationChoice(
            '压力',
            'estrés, presión',
            ['estado de ánimo', 'desvelarse', 'pasear, caminar'],
            ['zh-b1-yali'],
            { id: 'zh.ex.olan5jyvyhf3sl' },
          ),
          ex.matchPairs(
            [
              ['压力', 'estrés, presión'],
              ['心情', 'estado de ánimo'],
              ['熬夜', 'desvelarse'],
              ['散步', 'pasear, caminar'],
            ],
            ['zh-b1-yali', 'zh-b1-xinqing', 'zh-b1-aoye', 'zh-b1-sanbu'],
            { id: 'zh.ex.6lwktqeqt31tna' },
          ),
          ex.fillBlank(
            '最近工作___很大，我常常熬夜。',
            'Últimamente hay mucha presión en el trabajo; a menudo me quedo despierto hasta tarde.',
            '压力',
            ['心情', '散步', '熬夜'],
            ['zh-b1-yali', 'zh-b1-aoye'],
            {
              id: 'zh.ex.6b2vzwm4xdtk1s',
              skill: 'vocabulary',
              explanation: '工作压力很大: hay mucha presión en el trabajo.',
            },
          ),
          ex.fillBlank(
            '吃饭以后，我们去公园___吧。',
            'Después de comer, vamos a pasear al parque.',
            '散步',
            ['熬夜', '压力', '心情'],
            ['zh-b1-sanbu'],
            {
              id: 'zh.ex.sr3fznrwtftqml',
              skill: 'vocabulary',
              explanation: '去公园散步: ir a pasear al parque.',
            },
          ),
          tone('心情', 'xīnqíng', ['xìnqíng', 'xīnqīng', 'xǐnqǐng'], ['zh-b1-xinqing'], {
            id: 'zh.ex.a0cusi1342u7o8',
          }),
          ex.listenChoice(
            '我今天心情很好。',
            ['我今天心情不好。', '我今天身体很好。', '我昨天心情很好。'],
            ['zh-b1-xinqing'],
            { id: 'zh.ex.tjbbhyebenqykq' },
          ),
          ex.orderWords('别 熬夜，对 身体 不好。', 'No te desveles, hace mal.', ['zh-b1-aoye'], {
            id: 'zh.ex.xsk64jzrw39r8n',
          }),
          write(
            'Últimamente tengo mucho estrés.',
            'wǒ zuìjìn yālì hěn dà',
            '我最近压力很大',
            ['zh-b1-yali'],
            {
              id: 'zh.ex.7xmrwgibvt83ov',
              accepted: [
                'zuìjìn wǒ yālì hěn dà',
                '最近我压力很大',
                'wǒ zuìjìn de yālì hěn dà',
                '我最近的压力很大',
              ],
            },
          ),
          reply(
            '你心情不好的时候做什么？',
            'Cuenta qué haces (por ejemplo, salir a caminar).',
            'wǒ qù sànbù',
            '我去散步',
            ['zh-b1-sanbu', 'zh-b1-xinqing'],
            {
              id: 'zh.ex.hhytv9ddtxu498',
              accepted: [
                'sànbù',
                '散步',
                'wǒ tīng yīnyuè',
                '我听音乐',
                'wǒ qù yùndòng',
                '我去运动',
                'wǒ shuìjiào',
                '我睡觉',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: '只要…就…',
        objective: 'Decir que basta con algo para conseguir un resultado.',
        intro: {
          explanation:
            '只要 A，就 B: con tal de que pase A, pasa B; basta con A: 只要每天散步，就能睡得更好. 按时 es a la hora, puntualmente: 按时吃饭, 按时吃药. 蔬菜 son las verduras y 水果 la fruta.',
          examples: [
            {
              target: '只要每天散步半个小时，就能睡得更好。',
              base: 'Con sólo caminar media hora por día, vas a dormir mejor.',
            },
            { target: '你要按时吃药。', base: 'Tienes que tomar el remedio a la hora.' },
          ],
        },
        takeaways: [
          'Dices que basta con algo con 只要…就.',
          'Hablas de comer bien y a la hora (蔬菜, 水果, 按时).',
        ],
        exercises: [
          ex.translationChoice(
            '只要',
            'con tal de que',
            ['a tiempo, a la hora', 'fruta', 'verduras'],
            ['zh-b1-zhiyao'],
            { id: 'zh.ex.dqvqs7z404btic' },
          ),
          ex.fillBlank(
            '只要你多吃蔬菜，身体___会好。',
            'Con tal de que comas más verduras, vas a estar bien.',
            '就',
            ['吧', '吗', '呢'],
            ['zh-b1-zhiyao', 'zh-b1-shucai'],
            {
              id: 'zh.ex.ixi94y1ma49bmk',
              explanation: '只要 va con 就: 只要…，就….',
            },
          ),
          ex.fillBlank(
            '你要___吃药。',
            'Tienes que tomar el remedio a la hora.',
            '按时',
            ['水果', '蔬菜', '只要'],
            ['zh-b1-anshi'],
            {
              id: 'zh.ex.1f0vt4efoprqvy',
              explanation: '按时 + verbo: hacer algo a la hora.',
            },
          ),
          tone('蔬菜', 'shūcài', ['shùcài', 'shūcāi', 'shǔcái'], ['zh-b1-shucai'], {
            id: 'zh.ex.fk74rmpgkb58s5',
          }),
          ex.listenChoice(
            '只要每天散步，就能睡得更好。',
            [
              '只要每天锻炼，就能睡得更好。',
              '每天散步，可是睡得不好。',
              '只要每天散步，就能吃得更好。',
            ],
            ['zh-b1-zhiyao', 'zh-b1-sanbu'],
            { id: 'zh.ex.f51iw58tsc8fet' },
          ),
          ex.matchPairs(
            [
              ['蔬菜', 'verduras'],
              ['水果', 'fruta'],
              ['按时', 'a tiempo, a la hora'],
              ['只要', 'con tal de que'],
            ],
            ['zh-b1-shucai', 'zh-b1-shuiguo', 'zh-b1-anshi', 'zh-b1-zhiyao'],
            { id: 'zh.ex.pj47qf5hd8c7xh' },
          ),
          question(
            'zh.ex.0b53cxgyoo401a',
            ARTICULO,
            'Según el artículo, ¿qué no conviene hacer antes de dormir?',
            'Mirar el celular',
            ['Escuchar música', 'Caminar', 'Leer un libro'],
            ['zh-b1-anshi'],
            'El artículo dice 睡觉以前别看手机.',
          ),
          question(
            'zh.ex.gx1v86lqmngctt',
            ARTICULO,
            '¿Qué pasa si caminas media hora por día?',
            'Duermes mejor',
            ['Bajas de peso enseguida', 'Ya no tienes estrés', 'Puedes tomar café de noche'],
            ['zh-b1-zhiyao'],
            'El artículo dice 只要每天散步半个小时，就能睡得更好.',
          ),
          write('Como mucha fruta.', 'wǒ chī hěn duō shuǐguǒ', '我吃很多水果', ['zh-b1-shuiguo'], {
            id: 'zh.ex.s9by4hwikfdh4p',
          }),
          reply(
            '你按时吃饭吗？',
            'Responde que sí, que comes a la hora todos los días.',
            'wǒ měitiān dōu ànshí chī fàn',
            '我每天都按时吃饭',
            ['zh-b1-anshi'],
            {
              id: 'zh.ex.i8nsfs0b7lpgzi',
              accepted: [
                'ànshí',
                '按时',
                'wǒ ànshí chī fàn',
                '我按时吃饭',
                'duì, wǒ ànshí chī fàn',
                '对，我按时吃饭',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: '只有…才…',
        objective: 'Decir que algo es imprescindible, y que algo pasó más tarde de lo esperado.',
        intro: {
          explanation:
            '只有 A，才 B: sólo si pasa A, pasa B; A es imprescindible: 只有按时睡觉，身体才能好. Con 只有 va 才, nunca 就. 才 solo también es «recién», cuando algo pasa más tarde de lo esperado: 他十二点才睡觉. 中医 es la medicina china (看中医: ir al médico de medicina china) y 营养 la nutrición: 很有营养 (muy nutritivo).',
          examples: [
            {
              target: '只有按时睡觉，身体才能好。',
              base: 'Sólo si duermes a la hora vas a estar bien de salud.',
            },
            { target: '他昨天十二点才睡觉。', base: 'Ayer recién se acostó a las doce.' },
          ],
        },
        takeaways: [
          'Dices que algo es imprescindible con 只有…才.',
          'Dices que algo pasó tarde con 才.',
        ],
        exercises: [
          ex.translationChoice(
            '才',
            'recién, sólo entonces',
            ['sólo si', 'con tal de que', 'nutrición'],
            ['zh-b1-cai'],
            { id: 'zh.ex.7uduifx52fpffx' },
          ),
          ex.fillBlank(
            '只有按时睡觉，身体___能好。',
            'Sólo si duermes a la hora vas a estar bien de salud.',
            '才',
            ['就', '也', '都'],
            ['zh-b1-zhiyou', 'zh-b1-cai'],
            {
              id: 'zh.ex.7qve1t9wy3tlky',
              explanation: '只有 va con 才: 只有…，才…. 就 va con 只要.',
            },
          ),
          ex.fillBlank(
            '他昨天十二点___睡觉。',
            'Ayer recién se acostó a las doce.',
            '才',
            ['都', '吗', '呢'],
            ['zh-b1-cai'],
            {
              id: 'zh.ex.f9zedxperzu0sn',
              explanation: '才 + verbo: recién, más tarde de lo esperado.',
            },
          ),
          ex.fillBlank(
            '你要多吃水果，水果很有___。',
            'Tienes que comer más fruta; la fruta es muy nutritiva.',
            '营养',
            ['中医', '只有', '按时'],
            ['zh-b1-yingyang'],
            {
              id: 'zh.ex.phnabkx9bcnkkn',
              skill: 'vocabulary',
              explanation: '很有营养: muy nutritivo.',
            },
          ),
          tone('营养', 'yíngyǎng', ['yīngyǎng', 'yíngyáng', 'yǐngyàng'], ['zh-b1-yingyang'], {
            id: 'zh.ex.dtqgjnayp8tbly',
          }),
          ex.listenChoice(
            '我奶奶常常看中医。',
            ['我奶奶常常看医生。', '我奶奶不喜欢看中医。', '我妈妈常常看中医。'],
            ['zh-b1-zhongyi'],
            { id: 'zh.ex.lukamht07ir7kz' },
          ),
          question(
            'zh.ex.8ymaoye6xw5068',
            CONSULTA,
            '¿Por qué duerme mal Li Hua?',
            'Tiene mucho estrés en el trabajo y se desvela',
            [
              'Toma demasiado té',
              'Tiene un perro que hace ruido',
              'Trabaja de noche en un hospital',
            ],
            ['zh-b1-yali'],
            'Li Hua dice 工作压力很大，我常常熬夜, y que se acuesta a la una (一点多才睡觉).',
          ),
          question(
            'zh.ex.ggm5nq7tyh3wzr',
            CONSULTA,
            '¿Qué le dice la doctora sobre el sueño?',
            'Que sólo si se acuesta a la hora va a estar bien',
            ['Que duerma la siesta', 'Que tome un remedio para dormir', 'Que tome más café'],
            ['zh-b1-zhiyou'],
            'La doctora dice 只有按时睡觉，身体才能好。你要早一点儿睡.',
          ),
          write(
            'Sólo si te esfuerzas vas a tener éxito.',
            'zhǐyǒu nǔlì, cái néng chénggōng',
            '只有努力，才能成功',
            ['zh-b1-zhiyou', 'zh-b1-cai'],
            {
              id: 'zh.ex.2m9nse6p4scvmd',
              accepted: [
                'zhǐyǒu nǐ nǔlì, nǐ cái néng chénggōng',
                '只有你努力，你才能成功',
                'zhǐyǒu nǔlì cái néng chénggōng',
                '只有努力才能成功',
              ],
            },
          ),
          reply(
            '你看过中医吗？',
            'Responde que sí, que fuiste alguna vez (看过).',
            'kàn guo',
            '看过',
            ['zh-b1-zhongyi'],
            {
              id: 'zh.ex.arnba2xdir9twu',
              accepted: [
                'wǒ kàn guo',
                '我看过',
                'wǒ kàn guo Zhōngyī',
                '我看过中医',
                'wǒ céngjīng kàn guo Zhōngyī',
                '我曾经看过中医',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: '越…越…',
        objective: 'Decir «cuanto más…, más…» y hablar de malos hábitos.',
        intro: {
          explanation:
            '越 A 越 B es «cuanto más A, más B»: 越运动，身体越好; 越累越要运动 (cuanto más cansado, más tienes que moverte). No lo confundas con 越来越 (A2), «cada vez más»: 他越来越累. 减肥 es bajar de peso y 抽烟 fumar.',
          examples: [
            { target: '越运动，身体越好。', base: 'Cuanto más ejercicio haces, mejor estás.' },
            { target: '我越学越喜欢中文。', base: 'Cuanto más estudio chino, más me gusta.' },
          ],
        },
        takeaways: [
          'Dices «cuanto más…, más…» con 越…越.',
          'Hablas de bajar de peso y de dejar de fumar.',
        ],
        exercises: [
          ex.translationChoice(
            '越',
            'cuanto más (越…越)',
            ['bajar de peso', 'fumar', 'con tal de que'],
            ['zh-b1-yue'],
            { id: 'zh.ex.uccrdp14nv5e38' },
          ),
          ex.fillBlank(
            '___运动，身体越好。',
            'Cuanto más ejercicio haces, mejor estás.',
            '越',
            ['才', '就', '也'],
            ['zh-b1-yue'],
            {
              id: 'zh.ex.6mfcgpzc70s01z',
              explanation: '越 A 越 B: cuanto más A, más B.',
            },
          ),
          ex.fillBlank(
            '他想___，所以不吃肉了。',
            'Quiere bajar de peso, así que dejó de comer carne.',
            '减肥',
            ['抽烟', '熬夜', '散步'],
            ['zh-b1-jianfei'],
            {
              id: 'zh.ex.cy9xjr9ywhngcb',
              skill: 'vocabulary',
              explanation: 'Deja la carne porque quiere bajar de peso: 减肥.',
            },
          ),
          ex.fillBlank(
            '抽烟对身体很不好，你别___了。',
            'Fumar hace muy mal; deja de fumar.',
            '抽烟',
            ['减肥', '散步', '营养'],
            ['zh-b1-chouyan'],
            {
              id: 'zh.ex.qkwk5k1t7qpf9w',
              skill: 'vocabulary',
              explanation: '别 + verbo + 了: deja de hacerlo.',
            },
          ),
          tone('减肥', 'jiǎnféi', ['jiānféi', 'jiǎnfèi', 'jiànfēi'], ['zh-b1-jianfei'], {
            id: 'zh.ex.hwnx1eu2ejtz0d',
          }),
          ex.listenChoice(
            '越累越要运动。',
            ['越累越想睡觉。', '越来越累了。', '太累了，别运动了。'],
            ['zh-b1-yue'],
            { id: 'zh.ex.uheoyjqqtgubr6' },
          ),
          question(
            'zh.ex.pbc0mvi0ty7d51',
            CONSULTA,
            '¿Qué le recomienda la doctora, además de acostarse a la hora?',
            'Caminar media hora por día y comer más verduras y fruta',
            ['Hacer horas extra', 'Tomar más café', 'Ir al gimnasio de noche'],
            ['zh-b1-sanbu'],
            'La doctora dice 你最好每天散步半个小时，多吃蔬菜和水果。咖啡别喝太多.',
          ),
          ex.matchPairs(
            [
              ['越', 'cuanto más'],
              ['减肥', 'bajar de peso'],
              ['抽烟', 'fumar'],
              ['营养', 'nutrición'],
            ],
            ['zh-b1-yue', 'zh-b1-jianfei', 'zh-b1-chouyan', 'zh-b1-yingyang'],
            { id: 'zh.ex.l6h4108o4d4znc' },
          ),
          write(
            'Cuanto más estudio, más me gusta.',
            'wǒ yuè xué yuè xǐhuan',
            '我越学越喜欢',
            ['zh-b1-yue'],
            {
              id: 'zh.ex.8xmkndnv80613t',
              accepted: ['yuè xué yuè xǐhuan', '越学越喜欢'],
            },
          ),
          reply(
            '你抽烟吗？',
            'Responde que no, que no fumas.',
            'wǒ bù chōuyān',
            '我不抽烟',
            ['zh-b1-chouyan'],
            {
              id: 'zh.ex.d0wsoj9fno8j82',
              accepted: [
                'bù chōuyān',
                '不抽烟',
                'wǒ cónglái bù chōuyān',
                '我从来不抽烟',
                'wǒ yǐjīng bù chōuyān le',
                '我已经不抽烟了',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: '要是…就… · 千万别…',
        objective: 'Poner condiciones en la conversación y dar consejos firmes.',
        intro: {
          explanation:
            '要是…(的话)，就… es como 如果…就, pero más coloquial: 要是你跟我一起去，我就去. 千万 + 别 o 不 es «por nada del mundo»: 千万别熬夜！ y 千万要… es «sí o sí». Junto con 最好 y 应该, sirve para dar consejos de salud.',
          examples: [
            { target: '要是你累了，就休息一下。', base: 'Si estás cansado, descansa un poco.' },
            { target: '你千万别抽烟！', base: '¡Por nada del mundo fumes!' },
          ],
        },
        takeaways: ['Pones condiciones con 要是…就.', 'Das consejos firmes con 千万别.'],
        exercises: [
          ex.translationChoice(
            '要是',
            'si (coloquial)',
            ['sin falta (千万别: de ninguna manera)', 'medicina china', 'estado de ánimo'],
            ['zh-b1-yaoshi-si'],
            { id: 'zh.ex.5tar1z9fhjlq11' },
          ),
          ex.fillBlank(
            '___你累了，就休息一下。',
            'Si estás cansado, descansa un poco.',
            '要是',
            ['只有', '越', '千万'],
            ['zh-b1-yaoshi-si'],
            {
              id: 'zh.ex.vu4h5yxvldxbib',
              explanation: '要是…，就…: si…, entonces….',
            },
          ),
          ex.fillBlank(
            '你___别熬夜！',
            '¡Por nada del mundo te desveles!',
            '千万',
            ['要是', '只要', '越'],
            ['zh-b1-qianwan'],
            {
              id: 'zh.ex.620qdh31lzu2ox',
              explanation: '千万别 + verbo: por nada del mundo.',
            },
          ),
          tone('千万', 'qiānwàn', ['qiánwàn', 'qiānwǎn', 'qiǎnwán'], ['zh-b1-qianwan'], {
            id: 'zh.ex.pawq2k8868dzh1',
          }),
          ex.listenChoice(
            '要是明天下雨的话，我们就不去了。',
            [
              '要是明天不下雨，我们就去。',
              '明天下雨，我们也去。',
              '要是明天下雨的话，我们就在家。',
            ],
            ['zh-b1-yaoshi-si'],
            { id: 'zh.ex.qin267m6mdyp3p' },
          ),
          question(
            'zh.ex.wrsggmafupnqbl',
            AMIGAS,
            '¿Por qué está cansada Zhao Jing?',
            'Tiene mucho estrés y hace horas extra todos los días',
            ['Hace mucho deporte', 'Se mudó hace poco', 'Está enferma'],
            ['zh-b1-yali'],
            'Zhao Jing dice 最近工作压力太大了，天天加班.',
          ),
          question(
            'zh.ex.kz7t98qzdfr26k',
            AMIGAS,
            '¿Con qué condición acepta ir a la montaña?',
            'Si Zhang Li va con ella',
            ['Si no llueve', 'Si van en tren', 'Si vuelven temprano'],
            ['zh-b1-yaoshi-si'],
            'Zhao Jing dice 要是你跟我一起去，我就去.',
          ),
          question(
            'zh.ex.2awe3p4pfjaz9n',
            ANIMO,
            '¿Qué le pide Liu Yang a Mark que no haga por nada del mundo?',
            'Dejar de comer y fumar',
            ['Comer verduras', 'Caminar todos los días', 'Tomar agua'],
            ['zh-b1-qianwan'],
            'Liu Yang escribe 千万别不吃饭 y 千万别抽烟了.',
          ),
          write(
            '¡Por nada del mundo fumes!',
            'nǐ qiānwàn bié chōuyān',
            '你千万别抽烟',
            ['zh-b1-qianwan', 'zh-b1-chouyan'],
            {
              id: 'zh.ex.u8v8107wyjqu3z',
              accepted: ['qiānwàn bié chōuyān', '千万别抽烟'],
            },
          ),
          reply(
            '要是你压力很大，你会做什么？',
            'Responde con 要是…就 (por ejemplo, salir a caminar).',
            'yàoshi wǒ yālì hěn dà, wǒ jiù qù sànbù',
            '要是我压力很大，我就去散步',
            ['zh-b1-yaoshi-si'],
            {
              id: 'zh.ex.ux7941dn2au9wz',
              accepted: [
                'wǒ jiù qù sànbù',
                '我就去散步',
                'wǒ qù sànbù',
                '我去散步',
                'yàoshi yālì hěn dà, wǒ jiù qù sànbù',
                '要是压力很大，我就去散步',
              ],
            },
          ),
        ],
      },
    ],
  },
};

/** Tarea de escritura de la unidad (docs/ZH_B1.md). */
export const ZH_B1_U07_WRITING: readonly WritingTaskDef[] = [
  {
    ...b1,
    id: 'zh.b1.wt.jiankang',
    kind: 'guided',
    codes: [],
    lesson: 'zh-b1-u07-l05',
    title: 'Consejos para un amigo con estrés',
    instructions: `Escríbele a un amigo que tiene mucho estrés y duerme mal: dale consejos de salud y ponle condiciones (只要…就, 只有…才, 要是…就). ${howTo}`,
    prompts: [
      '你的朋友最近压力很大。你有什么建议？ (Nǐ de péngyou zuìjìn yālì hěn dà. Nǐ yǒu shénme jiànyì?)',
    ],
    requirements: [
      pattern('condition', 'Pones una condición (只要…就, 只有…才, 要是…就)', [
        ['只要', 'zhǐyào'],
        ['只有', 'zhǐyǒu'],
        ['要是', 'yàoshi'],
      ]),
      pattern('advice', 'Das un consejo (最好, 应该, 千万别)', [
        ['最好', 'zuìhǎo'],
        ['应该', 'yīnggāi'],
        ['千万', 'qiānwàn'],
      ]),
      ...common(4),
    ],
    model:
      '刘洋，我知道你最近压力很大。你千万别熬夜，最好每天按时睡觉。只要每天散步半个小时，心情就会好一点儿。你也应该多吃蔬菜和水果。要是你想跟我说说，就给我打电话吧！',
    modelReading:
      'Liú Yáng, wǒ zhīdao nǐ zuìjìn yālì hěn dà. Nǐ qiānwàn bié áoyè, zuìhǎo měitiān ànshí shuìjiào. Zhǐyào měitiān sànbù bàn ge xiǎoshí, xīnqíng jiù huì hǎo yìdiǎnr. Nǐ yě yīnggāi duō chī shūcài hé shuǐguǒ. Yàoshi nǐ xiǎng gēn wǒ shuōshuo, jiù gěi wǒ dǎ diànhuà ba!',
    checklist: [
      'Le digo a mi amigo que entiendo su problema.',
      'Pongo una condición con 只要…就, 只有…才 o 要是…就.',
      'Doy consejos con 最好, 应该 o 千万别.',
    ],
  },
];
