import type { WritingTaskDef } from '../../../shared/writing';
import type { ZhUnitDef } from '../../zh-course';
import { dialogue, ex, question, reading, reply, tone, w, write, ZH_B1_RATE } from '../helpers';
import { b1, common, howTo, pattern } from './writing-helpers';

/**
 * Chino B1 U9 «Medio ambiente y sociedad» (docs/ZH_B1.md §3): 被 ampliado (con y sin quien lo hace),
 * 虽然…但是 / 可是, 不但…而且 y 越来越 para los cambios. Cultura: la separación de la basura en Shanghái, el
 * smog, las bicicletas compartidas, plantar árboles como voluntario.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const VECINOS = dialogue(
  'zh.stim.b1-u9-wumai',
  'Wang Ming y Li Hua, vecinos, hablan de la contaminación.',
  [
    ['王明', '今天的雾霾太大了，空气很不好。'],
    ['李华', '对，空气被污染了，我不想出去跑步了。'],
    ['王明', '城市里的人越来越多，问题也越来越多。'],
    ['李华', '我觉得大家应该多骑自行车。'],
    ['王明', '我同意。我现在每天骑自行车上班。'],
    ['李华', '虽然骑自行车有点儿累，但是对身体好，也不污染空气。'],
  ],
  ZH_B1_RATE,
);

const RADIO = dialogue(
  'zh.stim.b1-u9-laji',
  'En un programa de radio, Liu Yang le pregunta a Zhao Jing por la separación de la basura en Shanghái.',
  [
    ['刘洋', '赵静，上海人现在每天都要分垃圾，是吗？'],
    ['赵静', '对。塑料可以回收，别的垃圾不能回收。'],
    ['刘洋', '开始的时候，大家习惯吗？'],
    ['赵静', '开始的时候不太习惯，可是现在大家都习惯了。'],
    ['刘洋', '你觉得这个办法怎么样？'],
    ['赵静', '虽然有点儿累，但是对环境很好。'],
    ['刘洋', '现在上海的环境越来越好了吗？'],
    ['赵静', '对。不但空气好了，而且大家也更喜欢保护环境了。'],
  ],
  ZH_B1_RATE,
);

const ARTICULO = reading(
  'zh.stim.b1-u9-zixingche',
  'post',
  'Un artículo sobre las bicicletas compartidas en China.',
  [
    '在中国的很多城市，你可以用手机找到共享自行车。',
    '打开软件，就可以骑走。',
    '这样不但方便，而且可以减少污染。',
    '可是有的人用完以后，把自行车扔在公园里。',
    '很多自行车被弄坏了，这样很浪费。',
  ],
  { title: '共享自行车' },
);

const CARTEL = reading(
  'zh.stim.b1-u9-zhongshu',
  'notice',
  'Un cartel que busca voluntarios para plantar árboles.',
  [
    '保护环境，大家一起来！',
    '这个星期六上午，我们去公园种树。',
    '我们在找二十个志愿者。',
    '请自己带水，别带塑料杯。',
    '想参加的人，请在微信上报名。',
  ],
  { title: '欢迎参加！' },
);

export const ZH_B1_U09: ZhUnitDef = {
  names: [],
  support: ['扔', '种', '减少', '共享', '骑'],
  unit: {
    position: 9,
    title: 'Medio ambiente y sociedad',
    titleEn: '环境 Environment',
    description:
      'Habla del medio ambiente y de la ciudad con 被, matiza con 虽然…但是 y suma argumentos con 不但…而且.',
    emoji: '♻️',
    objective:
      'Puedes hablar de problemas del medio ambiente y de la ciudad, explicar qué se hace para resolverlos y dar una opinión matizada.',
    grammar: {
      title: '被 · 虽然…但是 · 不但…而且 · 越来越',
      explanation:
        'Con 被 la oración empieza por lo que sufre la acción: objeto + 被 + (quien lo hace) + verbo + algo más: 我的自行车被人偷了; sin agente: 空气被污染了. Como con 把, el verbo no va solo: lleva 了 o un complemento (被弄坏了, 被扔在公园里). 虽然 A，但是 / 可是 B es «aunque A, B»: en chino se usan los dos conectores juntos. 不但 A，而且 B es «no sólo A, sino también B». Para los cambios, 越来越 (A2): 环境越来越好.',
      examples: [
        { target: '我的自行车被人偷了。', base: 'Me robaron la bicicleta.' },
        {
          target: '虽然有点儿累，但是对环境很好。',
          base: 'Aunque cansa un poco, es bueno para el medio ambiente.',
        },
        {
          target: '骑自行车不但方便，而且不污染空气。',
          base: 'Andar en bicicleta no sólo es práctico, sino que no contamina el aire.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U9), sin revisión nativa. Revisar: (1) 被 sin agente (空气被污染了) y con 人 genérico (被人偷了); (2) 虽然…但是 y 虽然…可是 (los dos aceptados); 但是 con 不但 se marca como incorrecto; (3) 不但 con pinyin búdàn; (4) 空 de 空气 (kōng) frente a 有空 (kòng): se declara como polifónico; (5) apoyo: 扔, 种 (zhòng, plantar), 减少, 共享, 骑; (6) «分垃圾» por separar la basura y «塑料杯» por vaso de plástico; (7) 志愿者 sin 当 (做志愿者).',
    },
    words: [
      w(
        'zh-b1-huanjing',
        '环境',
        'huánjìng',
        'medio ambiente',
        '我们要保护环境。',
        'Tenemos que proteger el medio ambiente.',
        ['environment'],
        { acceptedTranslations: ['ambiente', 'entorno'], emoji: '🌳' },
      ),
      w(
        'zh-b1-baohu',
        '保护',
        'bǎohù',
        'proteger',
        '大家都应该保护环境。',
        'Todos deberíamos proteger el medio ambiente.',
        ['environment'],
        { acceptedTranslations: ['cuidar', 'protección'] },
      ),
      w(
        'zh-b1-wuran',
        '污染',
        'wūrǎn',
        'contaminación, contaminar',
        '城市里的空气被污染了。',
        'El aire de la ciudad está contaminado.',
        ['environment'],
        { acceptedTranslations: ['contaminación', 'contaminar'], emoji: '🏭' },
      ),
      w(
        'zh-b1-laji',
        '垃圾',
        'lājī',
        'basura',
        '别把垃圾扔在公园里。',
        'No tires basura en el parque.',
        ['environment'],
        { acceptedTranslations: ['residuos'], emoji: '🗑️' },
      ),
      w(
        'zh-b1-huishou',
        '回收',
        'huíshōu',
        'reciclar',
        '塑料可以回收。',
        'El plástico se puede reciclar.',
        ['environment'],
        { acceptedTranslations: ['reciclaje'], emoji: '♻️' },
      ),
      w(
        'zh-b1-suliao',
        '塑料',
        'sùliào',
        'plástico',
        '很多塑料被回收了。',
        'Se recicló mucho plástico.',
        ['environment'],
        {},
      ),
      w(
        'zh-b1-jieyue',
        '节约',
        'jiéyuē',
        'ahorrar (recursos)',
        '我们要节约用水。',
        'Tenemos que ahorrar agua.',
        ['environment'],
        { acceptedTranslations: ['economizar', 'ahorrar'] },
      ),
      w(
        'zh-b1-langfei',
        '浪费',
        'làngfèi',
        'desperdiciar',
        '别浪费，菜要吃完。',
        'No desperdicies; hay que terminar la comida.',
        ['environment'],
        { acceptedTranslations: ['desperdicio', 'malgastar'] },
      ),
      w(
        'zh-b1-kongqi',
        '空气',
        'kōngqì',
        'aire',
        '今天的空气很不好。',
        'El aire de hoy está muy malo.',
        ['environment'],
        { emoji: '💨' },
      ),
      w(
        'zh-b1-suiran',
        '虽然',
        'suīrán',
        'aunque',
        '虽然有点儿累，但是对身体很好。',
        'Aunque cansa un poco, hace muy bien.',
        ['grammar'],
        { acceptedTranslations: ['a pesar de que'] },
      ),
      w(
        'zh-b1-budan',
        '不但',
        'búdàn',
        'no sólo',
        '骑自行车不但方便，而且不污染空气。',
        'Andar en bicicleta no sólo es práctico, sino que no contamina.',
        ['grammar'],
        { acceptedTranslations: ['no solo'] },
      ),
      w(
        'zh-b1-erqie',
        '而且',
        'érqiě',
        'además, sino también',
        '这个城市很大，而且很漂亮。',
        'Esta ciudad es grande y además muy linda.',
        ['grammar'],
        { acceptedTranslations: ['además', 'sino también', 'y además'] },
      ),
      w(
        'zh-b1-shu',
        '树',
        'shù',
        'árbol',
        '我们去公园种树。',
        'Vamos a plantar árboles al parque.',
        ['nature'],
        { acceptedTranslations: ['árboles'], emoji: '🌳' },
      ),
      w(
        'zh-b1-shehui',
        '社会',
        'shèhuì',
        'sociedad',
        '环境问题也是社会问题。',
        'Los problemas ambientales también son problemas sociales.',
        ['society'],
        { acceptedTranslations: ['social'] },
      ),
      w(
        'zh-b1-zhiyuanzhe',
        '志愿者',
        'zhìyuànzhě',
        'voluntario',
        '我想做志愿者。',
        'Quiero ser voluntario.',
        ['society', 'people'],
        { acceptedTranslations: ['voluntaria'], emoji: '🙋' },
      ),
      w('zh-b1-wumai', '雾霾', 'wùmái', 'smog', '今天有雾霾。', 'Hoy hay smog.', ['environment'], {
        acceptedTranslations: ['niebla contaminante', 'esmog'],
        emoji: '🌫️',
      }),
      w(
        'zh-b1-zixingche',
        '自行车',
        'zìxíngchē',
        'bicicleta',
        '我每天骑自行车上班。',
        'Voy en bicicleta al trabajo todos los días.',
        ['transport'],
        { acceptedTranslations: ['bici'], emoji: '🚲' },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: '环境问题',
        objective: 'Nombrar problemas del medio ambiente en la ciudad.',
        intro: {
          explanation:
            '环境 es el medio ambiente (y también el entorno). 污染 es contaminación y también contaminar: 空气污染, 污染空气. 空气 es el aire; fíjate que en 空气 el carácter 空 se lee kōng, no kòng como en 有空. 雾霾 es el smog, frecuente en el invierno del norte de China. 自行车 es la bicicleta: 骑自行车 (andar en bicicleta).',
          examples: [
            {
              target: '这个城市的空气不好，常常有雾霾。',
              base: 'El aire de esta ciudad es malo; a menudo hay smog.',
            },
            { target: '我每天骑自行车上班。', base: 'Voy en bicicleta al trabajo todos los días.' },
          ],
        },
        takeaways: [
          'Hablas de la contaminación, el aire y el smog.',
          'Cuentas cómo te mueves por la ciudad (骑自行车).',
        ],
        exercises: [
          ex.translationChoice(
            '环境',
            'medio ambiente',
            ['aire', 'contaminación, contaminar', 'smog'],
            ['zh-b1-huanjing'],
            { id: 'zh.ex.qrt55itfkkanid' },
          ),
          ex.matchPairs(
            [
              ['污染', 'contaminación, contaminar'],
              ['空气', 'aire'],
              ['雾霾', 'smog'],
              ['自行车', 'bicicleta'],
            ],
            ['zh-b1-wuran', 'zh-b1-kongqi', 'zh-b1-wumai', 'zh-b1-zixingche'],
            { id: 'zh.ex.ndek2tzgjg3q5g' },
          ),
          ex.fillBlank(
            '今天有___，空气很不好。',
            'Hoy hay smog; el aire está muy malo.',
            '雾霾',
            ['环境', '自行车', '城市'],
            ['zh-b1-wumai'],
            {
              id: 'zh.ex.jkoz91m4pw68r1',
              skill: 'vocabulary',
              explanation: '有雾霾: hay smog.',
            },
          ),
          ex.fillBlank(
            '城市里的空气被___了。',
            'El aire de la ciudad está contaminado.',
            '污染',
            ['雾霾', '环境', '自行车'],
            ['zh-b1-wuran'],
            {
              id: 'zh.ex.g431isqz4dl9uz',
              explanation: '空气被污染了: el aire fue contaminado (está contaminado).',
            },
          ),
          tone('空气', 'kōngqì', ['kòngqì', 'kōngqí', 'kǒngqǐ'], ['zh-b1-kongqi'], {
            id: 'zh.ex.v10epe27tp4050',
            explanation: 'En 空气, 空 se lee kōng (primer tono), no kòng como en 有空.',
          }),
          ex.listenChoice(
            '我每天骑自行车上班。',
            ['我每天坐地铁上班。', '我每天骑自行车上学。', '我不骑自行车上班。'],
            ['zh-b1-zixingche'],
            { id: 'zh.ex.kmgs9qt2d63uic' },
          ),
          ex.orderWords(
            '这个 城市 常常 有 雾霾。',
            'En esta ciudad a menudo hay smog.',
            ['zh-b1-wumai'],
            { id: 'zh.ex.qtdkg7cjw6bape' },
          ),
          write(
            'El aire de hoy está muy malo.',
            'jīntiān de kōngqì hěn bù hǎo',
            '今天的空气很不好',
            ['zh-b1-kongqi'],
            {
              id: 'zh.ex.rrfhstkibq84y6',
              accepted: [
                'jīntiān kōngqì hěn bù hǎo',
                '今天空气很不好',
                'jīntiān de kōngqì bù hǎo',
                '今天的空气不好',
              ],
            },
          ),
          reply(
            '你的城市环境怎么样？',
            'Responde cómo es el medio ambiente donde vives (por ejemplo, muy bueno).',
            'wǒ de chéngshì huánjìng hěn hǎo',
            '我的城市环境很好',
            ['zh-b1-huanjing'],
            {
              id: 'zh.ex.2jzgnt8r5c4rz0',
              accepted: [
                'hěn hǎo',
                '很好',
                'huánjìng hěn hǎo',
                '环境很好',
                'bú tài hǎo',
                '不太好',
                'huánjìng bú tài hǎo',
                '环境不太好',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: '虽然…但是 · 不但…而且',
        objective: 'Matizar una opinión y sumar argumentos.',
        intro: {
          explanation:
            '虽然 A，但是 / 可是 B es «aunque A, B». A diferencia del español, en chino se usan los dos conectores juntos: 虽然有点儿累，但是对身体好. 不但 A，而且 B es «no sólo A, sino también B»: 不但方便，而且不污染空气. 社会 es la sociedad.',
          examples: [
            {
              target: '虽然骑自行车有点儿累，但是对身体好。',
              base: 'Aunque andar en bicicleta cansa un poco, hace bien.',
            },
            {
              target: '骑自行车不但方便，而且不污染空气。',
              base: 'Andar en bicicleta no sólo es práctico, sino que no contamina el aire.',
            },
          ],
        },
        takeaways: ['Matizas con 虽然…但是.', 'Sumas argumentos con 不但…而且.'],
        exercises: [
          ex.translationChoice(
            '虽然',
            'aunque',
            ['no sólo', 'además, sino también', 'sociedad'],
            ['zh-b1-suiran'],
            { id: 'zh.ex.t14ez5zz75gy8k' },
          ),
          ex.fillBlank(
            '虽然有点儿累，___对身体很好。',
            'Aunque cansa un poco, hace muy bien.',
            '但是',
            ['而且', '所以', '因为'],
            ['zh-b1-suiran'],
            {
              id: 'zh.ex.1onvjix21rzqcr',
              explanation: '虽然 va con 但是 o 可是: aunque…, (pero)….',
            },
          ),
          ex.fillBlank(
            '骑自行车不但方便，___不污染空气。',
            'Andar en bicicleta no sólo es práctico, sino que tampoco contamina el aire.',
            '而且',
            ['但是', '虽然', '所以'],
            ['zh-b1-budan', 'zh-b1-erqie'],
            {
              id: 'zh.ex.c9i6d3eglqid4s',
              explanation: '不但 va con 而且: no sólo…, sino también….',
            },
          ),
          ex.fillBlank(
            '环境问题也是___问题。',
            'Los problemas ambientales también son problemas sociales.',
            '社会',
            ['虽然', '而且', '不但'],
            ['zh-b1-shehui'],
            {
              id: 'zh.ex.mfrsv4lc0q1t05',
              skill: 'vocabulary',
              explanation: '社会问题: problema social.',
            },
          ),
          tone('虽然', 'suīrán', ['suírán', 'suīràn', 'suǐrán'], ['zh-b1-suiran'], {
            id: 'zh.ex.6yfj15jv4ksdgt',
          }),
          ex.listenChoice(
            '虽然很远，但是我每天都骑自行车。',
            [
              '因为很远，所以我不骑自行车。',
              '虽然很近，但是我不骑自行车。',
              '虽然很远，但是我每天都坐地铁。',
            ],
            ['zh-b1-suiran', 'zh-b1-zixingche'],
            { id: 'zh.ex.xxkwqoqhvb3xwj' },
          ),
          question(
            'zh.ex.y4ioy3upzew6eh',
            VECINOS,
            '¿Por qué Li Hua ya no quiere salir a correr?',
            'Porque el aire está contaminado',
            ['Porque llueve', 'Porque está cansado', 'Porque le duele la cabeza'],
            ['zh-b1-wuran'],
            'Li Hua dice 空气被污染了，我不想出去跑步了.',
          ),
          question(
            'zh.ex.qjgkwnd8o3m02m',
            VECINOS,
            '¿Cómo va Wang Ming al trabajo ahora?',
            'En bicicleta',
            ['En metro', 'En taxi', 'Caminando'],
            ['zh-b1-zixingche'],
            'Wang Ming dice 我现在每天骑自行车上班.',
          ),
          write(
            'Aunque está lejos, voy en bicicleta.',
            'suīrán hěn yuǎn, dànshì wǒ qí zìxíngchē qù',
            '虽然很远，但是我骑自行车去',
            ['zh-b1-suiran', 'zh-b1-zixingche'],
            {
              id: 'zh.ex.n3sufayauvjl3s',
              accepted: ['suīrán hěn yuǎn, kěshì wǒ qí zìxíngchē qù', '虽然很远，可是我骑自行车去'],
            },
          ),
          reply(
            '骑自行车怎么样？',
            'Responde con 不但…而且 (es práctico y hace bien).',
            'bú dàn fāngbiàn, érqiě duì shēntǐ hǎo',
            '不但方便，而且对身体好',
            ['zh-b1-budan', 'zh-b1-erqie'],
            {
              id: 'zh.ex.x0tdt80n3jnbdo',
              accepted: [
                'qí zìxíngchē bú dàn fāngbiàn, érqiě duì shēntǐ hǎo',
                '骑自行车不但方便，而且对身体好',
                'bú dàn fāngbiàn, érqiě duì shēntǐ hěn hǎo',
                '不但方便，而且对身体很好',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: '被',
        objective: 'Contar qué le pasó a algo con 被: basura, reciclaje y robos.',
        intro: {
          explanation:
            '被 (A2) pone primero lo que sufre la acción: objeto + 被 + (quien lo hace) + verbo + algo más: 我的自行车被人偷了. Si no importa quién, se omite: 很多塑料被回收了. Como con 把, el verbo no va solo: lleva 了 o un complemento (被扔在公园里). 垃圾 es la basura, 回收 reciclar y 塑料 el plástico.',
          examples: [
            { target: '很多塑料被回收了。', base: 'Se recicló mucho plástico.' },
            { target: '垃圾被人扔在公园里。', base: 'Alguien tiró basura en el parque.' },
          ],
        },
        takeaways: [
          'Cuentas qué le pasó a algo con 被.',
          'Hablas de basura, plástico y reciclaje.',
        ],
        exercises: [
          ex.translationChoice('垃圾', 'basura', ['plástico', 'reciclar', 'aire'], ['zh-b1-laji'], {
            id: 'zh.ex.1j3m2o9bnyy9te',
          }),
          ex.matchPairs(
            [
              ['垃圾', 'basura'],
              ['回收', 'reciclar'],
              ['塑料', 'plástico'],
              ['污染', 'contaminación, contaminar'],
            ],
            ['zh-b1-laji', 'zh-b1-huishou', 'zh-b1-suliao', 'zh-b1-wuran'],
            { id: 'zh.ex.t7fra4okbt7bkh' },
          ),
          ex.fillBlank(
            '我的自行车___人偷了。',
            'Me robaron la bicicleta.',
            '被',
            ['把', '给', '对'],
            ['zh-b1-zixingche'],
            {
              id: 'zh.ex.j8gh6kp04tuc5q',
              explanation: 'Lo que sufre la acción va primero y luego 被: 自行车被人偷了.',
            },
          ),
          ex.fillBlank(
            '塑料可以___。',
            'El plástico se puede reciclar.',
            '回收',
            ['垃圾', '雾霾', '空气'],
            ['zh-b1-huishou', 'zh-b1-suliao'],
            {
              id: 'zh.ex.46fodfepqp04q1',
              skill: 'vocabulary',
              explanation: '回收: reciclar.',
            },
          ),
          tone('垃圾', 'lājī', ['lǎjī', 'lājí', 'làjǐ'], ['zh-b1-laji'], {
            id: 'zh.ex.zdy23284kvul83',
          }),
          ex.listenChoice(
            '垃圾被人扔在公园里。',
            ['垃圾被人放在门口。', '我把垃圾扔在公园里。', '公园里没有垃圾。'],
            ['zh-b1-laji'],
            { id: 'zh.ex.gxnt7t53dawvg6' },
          ),
          ex.orderWords(
            '很多 塑料 被 回收 了。',
            'Se recicló mucho plástico.',
            ['zh-b1-suliao', 'zh-b1-huishou'],
            { id: 'zh.ex.5ailtk1mwojj4m' },
          ),
          ex.translationChoice(
            '塑料',
            'plástico',
            ['basura', 'reciclar', 'bicicleta'],
            ['zh-b1-suliao'],
            { id: 'zh.ex.migy8awawakamz' },
          ),
          write(
            'Me robaron la bicicleta.',
            'wǒ de zìxíngchē bèi tōu le',
            '我的自行车被偷了',
            ['zh-b1-zixingche'],
            {
              id: 'zh.ex.m0cf7j40cpvulv',
              accepted: ['wǒ de zìxíngchē bèi rén tōu le', '我的自行车被人偷了'],
            },
          ),
          reply(
            '你们家回收塑料吗？',
            'Responde que sí, que todos los días.',
            'wǒmen měitiān dōu huíshōu sùliào',
            '我们每天都回收塑料',
            ['zh-b1-huishou'],
            {
              id: 'zh.ex.jzrn6tsgoqakou',
              accepted: [
                'huíshōu',
                '回收',
                'wǒmen huíshōu sùliào',
                '我们回收塑料',
                'duì, wǒmen huíshōu',
                '对，我们回收',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: '节约和浪费',
        objective: 'Hablar de ahorrar recursos y de lo que cambia en la ciudad.',
        intro: {
          explanation:
            '节约 es ahorrar agua, luz o recursos (节约用水), y 浪费 desperdiciar. 保护 es proteger: 保护环境. Para contar cambios sirve 越来越: 环境越来越好, 人越来越多.',
          examples: [
            { target: '我们要节约用水。', base: 'Tenemos que ahorrar agua.' },
            { target: '别浪费，菜要吃完。', base: 'No desperdicies; hay que terminar la comida.' },
          ],
        },
        takeaways: [
          'Dices qué hay que ahorrar con 节约 y qué no desperdiciar con 浪费.',
          'Cuentas cambios con 越来越.',
        ],
        exercises: [
          ex.translationChoice(
            '浪费',
            'desperdiciar',
            ['ahorrar (recursos)', 'proteger', 'reciclar'],
            ['zh-b1-langfei'],
            { id: 'zh.ex.7wwixb5qp8ool0' },
          ),
          ex.fillBlank(
            '我们要___用水。',
            'Tenemos que ahorrar agua.',
            '节约',
            ['浪费', '保护', '回收'],
            ['zh-b1-jieyue'],
            {
              id: 'zh.ex.xntc3fhv44fp8m',
              explanation: '节约用水: ahorrar agua.',
            },
          ),
          ex.fillBlank(
            '大家都应该___环境。',
            'Todos deberíamos proteger el medio ambiente.',
            '保护',
            ['节约', '浪费', '回收'],
            ['zh-b1-baohu'],
            {
              id: 'zh.ex.3648mtuywj3my2',
              explanation: '保护环境: proteger el medio ambiente.',
            },
          ),
          tone('浪费', 'làngfèi', ['lángfèi', 'làngfēi', 'lǎngféi'], ['zh-b1-langfei'], {
            id: 'zh.ex.w5g5pf93arwleo',
          }),
          ex.listenChoice(
            '别浪费，菜要吃完。',
            ['别浪费，水要喝完。', '我们浪费了很多菜。', '菜太多了，吃不完。'],
            ['zh-b1-langfei'],
            { id: 'zh.ex.8eywrm9o5z9q5y' },
          ),
          question(
            'zh.ex.eu5y1v31v129gr',
            RADIO,
            '¿Qué tienen que hacer todos los días en Shanghái?',
            'Separar la basura',
            ['Andar en bicicleta', 'Plantar árboles', 'Comprar bolsas de plástico'],
            ['zh-b1-laji'],
            'Liu Yang pregunta 上海人现在每天都要分垃圾，是吗？ y Zhao Jing responde 对.',
          ),
          question(
            'zh.ex.6khy2mscw5ul75',
            RADIO,
            '¿Qué opina Zhao Jing del sistema?',
            'Aunque cansa un poco, es bueno para el medio ambiente',
            ['Que es inútil', 'Que es demasiado caro', 'Que nadie lo respeta'],
            ['zh-b1-suiran'],
            'Zhao Jing dice 虽然有点儿累，但是对环境很好.',
          ),
          question(
            'zh.ex.g300e9j086jo58',
            ARTICULO,
            '¿Por qué se desperdician muchas bicicletas compartidas?',
            'Porque algunas personas las tiran y terminan rotas',
            ['Porque nadie las usa', 'Porque son muy caras', 'Porque no hay aplicación'],
            ['zh-b1-langfei'],
            'El artículo dice 有的人…把自行车扔在公园里 y 很多自行车被弄坏了，这样很浪费.',
          ),
          write(
            'Tenemos que proteger el medio ambiente.',
            'wǒmen yào bǎohù huánjìng',
            '我们要保护环境',
            ['zh-b1-baohu', 'zh-b1-huanjing'],
            {
              id: 'zh.ex.76fryima1rwxdj',
              accepted: [
                'wǒmen yīnggāi bǎohù huánjìng',
                '我们应该保护环境',
                'dàjiā yào bǎohù huánjìng',
                '大家要保护环境',
              ],
            },
          ),
          reply(
            '你怎么节约用水？',
            'Cuenta algo que haces para ahorrar agua (por ejemplo, te bañas rápido: 洗澡洗得很快).',
            'wǒ xǐzǎo xǐ de hěn kuài',
            '我洗澡洗得很快',
            ['zh-b1-jieyue'],
            {
              id: 'zh.ex.0aywh308nw627i',
              accepted: ['xǐzǎo xǐ de hěn kuài', '洗澡洗得很快', 'wǒ xǐzǎo hěn kuài', '我洗澡很快'],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: '志愿者',
        objective: 'Proponer y contar acciones para cuidar el barrio.',
        intro: {
          explanation:
            '志愿者 es el voluntario (者 es «el que hace»). 种树 es plantar árboles (种 se lee zhòng). Para invitar: 我们一起去…吧, 欢迎参加！ Con 不但…而且 y 虽然…但是 puedes explicar por qué vale la pena.',
          examples: [
            {
              target: '这个星期六我们去公园种树。',
              base: 'Este sábado vamos a plantar árboles en el parque.',
            },
            { target: '我想做志愿者。', base: 'Quiero ser voluntario.' },
          ],
        },
        takeaways: ['Propones una actividad para el barrio.', 'Hablas de ser voluntario.'],
        exercises: [
          ex.translationChoice(
            '志愿者',
            'voluntario',
            ['árbol', 'sociedad', 'bicicleta'],
            ['zh-b1-zhiyuanzhe'],
            { id: 'zh.ex.e35i7pe8i67vsy' },
          ),
          ex.fillBlank(
            '这个星期六我们去公园种___。',
            'Este sábado vamos a plantar árboles en el parque.',
            '树',
            ['垃圾', '空气', '塑料'],
            ['zh-b1-shu'],
            {
              id: 'zh.ex.aadacat2yrfwvm',
              skill: 'vocabulary',
              explanation: '种树: plantar árboles.',
            },
          ),
          tone(
            '志愿者',
            'zhìyuànzhě',
            ['zhíyuànzhě', 'zhìyuánzhě', 'zhìyuànzhè'],
            ['zh-b1-zhiyuanzhe'],
            { id: 'zh.ex.mga539oi091ihv' },
          ),
          ex.listenChoice(
            '我想做志愿者。',
            ['我不想做志愿者。', '我想做老师。', '我想找志愿者。'],
            ['zh-b1-zhiyuanzhe'],
            { id: 'zh.ex.qiy2yyaolec90u' },
          ),
          question(
            'zh.ex.67p8sw0l1k9e8s',
            CARTEL,
            '¿Qué van a hacer los voluntarios?',
            'Plantar árboles en el parque',
            ['Juntar basura en la calle', 'Reciclar plástico', 'Limpiar el río'],
            ['zh-b1-shu'],
            'El cartel dice 这个星期六上午，我们去公园种树.',
          ),
          question(
            'zh.ex.fee00iqcd8weqw',
            CARTEL,
            '¿Qué piden que no lleven?',
            'Vasos de plástico',
            ['Agua', 'El celular', 'Bicicletas'],
            ['zh-b1-suliao'],
            'El cartel dice 请自己带水，别带塑料杯.',
          ),
          question(
            'zh.ex.01cv4m7wep4uuc',
            ARTICULO,
            '¿Qué ventajas tienen las bicicletas compartidas?',
            'Son prácticas y reducen la contaminación',
            ['Son gratis y rápidas', 'No hace falta celular', 'Se pueden dejar en cualquier lado'],
            ['zh-b1-budan'],
            'El artículo dice 这样不但方便，而且可以减少污染.',
          ),
          ex.orderWords(
            '我们 一起 去 公园 种 树 吧。',
            'Vamos juntos a plantar árboles al parque.',
            ['zh-b1-shu'],
            { id: 'zh.ex.nhbgo8rbynupd9' },
          ),
          write(
            'Quiero ser voluntario.',
            'wǒ xiǎng zuò zhìyuànzhě',
            '我想做志愿者',
            ['zh-b1-zhiyuanzhe'],
            { id: 'zh.ex.nmo3ni8ssoj2xb' },
          ),
          reply(
            '你做过志愿者吗？',
            'Responde que sí, que fuiste voluntario alguna vez (做过).',
            'zuò guo',
            '做过',
            ['zh-b1-zhiyuanzhe'],
            {
              id: 'zh.ex.rym7mfu47rd45b',
              accepted: [
                'wǒ zuò guo',
                '我做过',
                'wǒ zuò guo zhìyuànzhě',
                '我做过志愿者',
                'wǒ céngjīng zuò guo zhìyuànzhě',
                '我曾经做过志愿者',
              ],
            },
          ),
        ],
      },
    ],
  },
};

/** Tarea de escritura de la unidad (docs/ZH_B1.md). */
export const ZH_B1_U09_WRITING: readonly WritingTaskDef[] = [
  {
    ...b1,
    id: 'zh.b1.wt.huanjing',
    kind: 'guided',
    codes: [],
    lesson: 'zh-b1-u09-l05',
    title: 'Tu ciudad y el medio ambiente',
    instructions: `Cuenta cómo es el medio ambiente en tu ciudad o tu barrio: qué problemas hay (被污染了…), qué hacen tú y tus vecinos, y qué opinas (虽然…但是, 不但…而且). ${howTo}`,
    prompts: [
      '你的城市环境怎么样？ (Nǐ de chéngshì huánjìng zěnmeyàng?)',
      '你做什么保护环境？ (Nǐ zuò shénme bǎohù huánjìng?)',
    ],
    requirements: [
      pattern('bei', 'Usas 被', [['被', 'bèi']]),
      pattern('connector', 'Unes ideas con 虽然…但是 o 不但…而且', [
        ['虽然', 'suīrán'],
        ['不但', 'búdàn'],
        ['而且', 'érqiě'],
      ]),
      ...common(4),
    ],
    model:
      '我们的城市越来越大，人也越来越多。有的时候有雾霾，空气被污染了。虽然很多人觉得分垃圾很累，但是我们每天都回收塑料。我每天骑自行车上班，不但对身体好，而且不污染空气。我希望大家都能保护环境。',
    modelReading:
      'Wǒmen de chéngshì yuèláiyuè dà, rén yě yuèláiyuè duō. Yǒu de shíhou yǒu wùmái, kōngqì bèi wūrǎn le. Suīrán hěn duō rén juéde fēn lājī hěn lèi, dànshì wǒmen měitiān dōu huíshōu sùliào. Wǒ měitiān qí zìxíngchē shàngbān, búdàn duì shēntǐ hǎo, érqiě bù wūrǎn kōngqì. Wǒ xīwàng dàjiā dōu néng bǎohù huánjìng.',
    checklist: [
      'Cuento un problema del medio ambiente con 被.',
      'Matizo con 虽然…但是 o sumo con 不但…而且.',
      'Digo qué hago yo para cuidar el medio ambiente.',
    ],
  },
];
