import type { WritingTaskDef } from '../../../shared/writing';
import type { ZhUnitDef } from '../../zh-course';
import { dialogue, ex, question, reading, reply, tone, w, write, ZH_B1_RATE } from '../helpers';
import { b1, common, howTo, pattern } from './writing-helpers';

/**
 * Chino B1 U11 «Opiniones y relaciones» (docs/ZH_B1.md §3): opinar con 我认为 y 对…来说, comparar con
 * 比…得多 / 多了, 没有…那么, 不如 y 跟…一样, resaltar con 连…都, y hablar de amistad (信任, 尊重, 理解,
 * 吵架). Cultura: trabajar desde casa, la ciudad frente al campo.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const AMIGOS = dialogue(
  'zh.stim.b1-u11-nongcun',
  'Anna y Wang Ming comparan vivir en la ciudad o en el campo.',
  [
    ['安娜', '王明，你喜欢住在城市还是农村？'],
    ['王明', '我喜欢城市。城市比农村热闹得多，也方便多了。'],
    ['安娜', '可是城市没有农村那么安静。我觉得农村的空气也比城市好。'],
    ['王明', '对，可是农村的工作不如城市多。'],
    ['安娜', '对我来说，安静比热闹好。'],
    ['王明', '我们的观点不一样，可是我理解你。'],
  ],
  ZH_B1_RATE,
);

const DEBATE = dialogue(
  'zh.stim.b1-u11-taolun',
  'En clase, el profesor Chen propone un debate sobre trabajar desde casa.',
  [
    ['陈老师', '今天我们讨论一个问题：在家工作好不好？'],
    ['马克', '我支持在家工作。我认为在家工作比在公司方便得多。'],
    ['林小雨', '我反对。在家工作没有在公司那么热闹，我觉得很无聊。'],
    ['马克', '可是在家工作不用坐地铁，连早饭都可以在家吃。'],
    ['林小雨', '对我来说，跟同事一起工作更有意思。'],
    ['陈老师', '你们的观点都很好。'],
  ],
  ZH_B1_RATE,
);

const CARTA = reading(
  'zh.stim.b1-u11-chaojia',
  'post',
  'Zhao Jing le escribe a una columna de consejos.',
  [
    '我和我的好朋友认识十年了。',
    '上个星期我们吵架了，因为她没有告诉我她要搬家。',
    '我觉得她不信任我。',
    '可是她说她太忙了，忘了。',
    '我不理解：连搬家这样的大事，她都不告诉我！',
    '我应该怎么办？',
  ],
  { title: '我和我的好朋友吵架了', from: '赵静' },
);

const FORO = reading(
  'zh.stim.b1-u11-chengshi',
  'post',
  'En un foro, varias personas opinan sobre vivir en la ciudad o en el campo.',
  [
    '刘洋：我认为城市更好。工作机会多，买东西也方便。',
    '张丽：我不同意。城市太热闹了，连晚上都有很多人。',
    '李华：农村的空气比城市好得多，可是去医院很不方便。',
    '赵静：我觉得城市和农村都有优点，也都有缺点。',
  ],
  { title: '城市还是农村？' },
);

export const ZH_B1_U11: ZhUnitDef = {
  names: [],
  support: ['住', '来说'],
  unit: {
    position: 11,
    title: 'Opiniones y relaciones',
    titleEn: '观点 Opinions',
    description:
      'Da tu opinión con 我认为 y 对…来说, compara con 比…得多, 没有…那么 y 不如, resalta con 连…都 y habla de amistad.',
    emoji: '💬',
    objective:
      'Puedes dar una opinión con argumentos, comparar dos opciones, aceptar o rechazar la opinión de otro con cortesía y hablar de amistad y confianza.',
    grammar: {
      title: 'Comparar (比…得多, 没有…那么, 不如) · 连…都 · 我认为 · 对…来说',
      explanation:
        'Para comparar: A 比 B + adjetivo + 得多 / 多了 (mucho más) o + 一点儿 (un poco más); A 比 B 更 + adjetivo; A 跟 B 一样 / 不一样; A 没有 B 那么 + adjetivo (A no es tan… como B); A 不如 B (+ adjetivo): A no es tan bueno (o tan… ) como B. Con 比 nunca va 很: 城市比农村热闹得多. 连 A 都 / 也 + verbo es «incluso A, hasta A»: 他连早饭都没吃 (ni siquiera desayunó). Para opinar: 我认为… (más formal que 我觉得) y 对 + persona + 来说 (para…, desde el punto de vista de…).',
      examples: [
        { target: '城市比农村热闹得多。', base: 'La ciudad es mucho más animada que el campo.' },
        { target: '坐公交车不如坐地铁快。', base: 'El autobús no es tan rápido como el metro.' },
        {
          target: '他太忙了，连早饭都没吃。',
          base: 'Estaba tan ocupado que ni siquiera desayunó.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U11), sin revisión nativa. Revisar: (1) 不如 con y sin adjetivo (农村的工作不如城市多); en los ejercicios no se usa 比 como distractor de 不如 porque cambiaría el sentido pero sería gramatical; (2) 没有…那么 y 不如…那么 (el segundo también se oye; no se usa como distractor); (3) 连…都 / 也 con negación (连早饭都没吃); (4) 认为 (wéi) y 为 como polifónico; (5) 讨论 (debatir) frente a 吵架 (pelearse); (6) 来说 y 住 como apoyo; (7) «我们的友谊已经十年了».',
    },
    words: [
      w(
        'zh-b1-renwei',
        '认为',
        'rènwéi',
        'opinar, considerar',
        '我认为在家工作很方便。',
        'Opino que trabajar desde casa es muy práctico.',
        ['opinions'],
        { acceptedTranslations: ['opinar', 'considerar', 'creer'] },
      ),
      w(
        'zh-b1-buru',
        '不如',
        'bùrú',
        'no ser tan bueno como',
        '坐公交车不如坐地铁快。',
        'El autobús no es tan rápido como el metro.',
        ['grammar', 'opinions'],
        { acceptedTranslations: ['no ser tan… como', 'ser peor que'] },
      ),
      w(
        'zh-b1-lian',
        '连',
        'lián',
        'incluso (连…都)',
        '他太忙了，连早饭都没吃。',
        'Estaba tan ocupado que ni siquiera desayunó.',
        ['grammar'],
        { acceptedTranslations: ['incluso', 'hasta', 'ni siquiera'] },
      ),
      w(
        'zh-b1-guandian',
        '观点',
        'guāndiǎn',
        'punto de vista',
        '我支持你的观点。',
        'Apoyo tu punto de vista.',
        ['opinions'],
        { acceptedTranslations: ['opinión', 'perspectiva'] },
      ),
      w(
        'zh-b1-youdian',
        '优点',
        'yōudiǎn',
        'ventaja, punto fuerte',
        '在家工作有很多优点。',
        'Trabajar desde casa tiene muchas ventajas.',
        ['opinions'],
        { acceptedTranslations: ['ventaja', 'virtud', 'punto fuerte'], emoji: '👍' },
      ),
      w(
        'zh-b1-quedian',
        '缺点',
        'quēdiǎn',
        'desventaja, defecto',
        '对我来说，这不是缺点。',
        'Para mí, eso no es una desventaja.',
        ['opinions'],
        { acceptedTranslations: ['desventaja', 'defecto', 'punto débil'], emoji: '👎' },
      ),
      w(
        'zh-b1-zhichi',
        '支持',
        'zhīchí',
        'apoyar',
        '我支持在家工作。',
        'Estoy a favor de trabajar desde casa.',
        ['opinions'],
        { acceptedTranslations: ['estar a favor', 'apoyo'] },
      ),
      w(
        'zh-b1-fandui',
        '反对',
        'fǎnduì',
        'estar en contra',
        '我反对这个计划。',
        'Estoy en contra de este plan.',
        ['opinions'],
        { acceptedTranslations: ['oponerse', 'en contra'] },
      ),
      w(
        'zh-b1-taolun',
        '讨论',
        'tǎolùn',
        'debatir',
        '我们今天讨论这个问题。',
        'Hoy debatimos este tema.',
        ['opinions'],
        { acceptedTranslations: ['discutir un tema', 'debate'] },
      ),
      w(
        'zh-b1-youyi',
        '友谊',
        'yǒuyì',
        'amistad',
        '我们的友谊已经十年了。',
        'Nuestra amistad ya tiene diez años.',
        ['relationships'],
        { emoji: '🤝' },
      ),
      w(
        'zh-b1-xinren',
        '信任',
        'xìnrèn',
        'confiar',
        '我很信任我的朋友。',
        'Confío mucho en mis amigos.',
        ['relationships'],
        { acceptedTranslations: ['confianza', 'confiar en'] },
      ),
      w(
        'zh-b1-zunzhong',
        '尊重',
        'zūnzhòng',
        'respetar',
        '我尊重你的选择。',
        'Respeto tu decisión.',
        ['relationships'],
        { acceptedTranslations: ['respeto'] },
      ),
      w(
        'zh-b1-chaojia',
        '吵架',
        'chǎojià',
        'pelearse',
        '他们昨天吵架了。',
        'Ayer se pelearon.',
        ['relationships'],
        { acceptedTranslations: ['discutir', 'pelear'], emoji: '😠' },
      ),
      w(
        'zh-b1-lijie',
        '理解',
        'lǐjiě',
        'comprender',
        '我们的观点不一样，可是我理解你。',
        'No pensamos igual, pero te entiendo.',
        ['relationships'],
        { acceptedTranslations: ['entender', 'comprensión'] },
      ),
      w(
        'zh-b1-nongcun',
        '农村',
        'nóngcūn',
        'el campo (zona rural)',
        '我奶奶住在农村。',
        'Mi abuela vive en el campo.',
        ['places'],
        { acceptedTranslations: ['campo', 'zona rural'], emoji: '🌾' },
      ),
      w(
        'zh-b1-anjing',
        '安静',
        'ānjìng',
        'tranquilo',
        '农村很安静。',
        'El campo es muy tranquilo.',
        ['adjectives'],
        { acceptedTranslations: ['silencioso'], emoji: '🤫' },
      ),
      w(
        'zh-b1-renao',
        '热闹',
        'rènao',
        'animado, bullicioso',
        '城市比农村热闹得多。',
        'La ciudad es mucho más animada que el campo.',
        ['adjectives'],
        { acceptedTranslations: ['animado', 'bullicioso', 'con mucho movimiento'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: '我认为…',
        objective: 'Dar tu opinión y decir si estás a favor o en contra.',
        intro: {
          explanation:
            '认为 es opinar o considerar, un poco más formal que 觉得: 我认为…. 观点 es el punto de vista. 讨论 es debatir o discutir un tema (sin pelearse). 支持 es apoyar o estar a favor y 反对 estar en contra: 你支持还是反对？',
          examples: [
            {
              target: '我认为在家工作很方便。',
              base: 'Opino que trabajar desde casa es muy práctico.',
            },
            { target: '我支持你的观点。', base: 'Apoyo tu punto de vista.' },
          ],
        },
        takeaways: [
          'Das tu opinión con 我认为.',
          'Dices si estás a favor (支持) o en contra (反对).',
        ],
        exercises: [
          ex.translationChoice(
            '认为',
            'opinar, considerar',
            ['punto de vista', 'apoyar', 'debatir'],
            ['zh-b1-renwei'],
            { id: 'zh.ex.zofrj7nbdynte5' },
          ),
          ex.matchPairs(
            [
              ['观点', 'punto de vista'],
              ['讨论', 'debatir'],
              ['支持', 'apoyar'],
              ['反对', 'estar en contra'],
            ],
            ['zh-b1-guandian', 'zh-b1-taolun', 'zh-b1-zhichi', 'zh-b1-fandui'],
            { id: 'zh.ex.3efr91u7co2rud' },
          ),
          ex.fillBlank(
            '我___在家工作很方便。',
            'Opino que trabajar desde casa es muy práctico.',
            '认为',
            ['观点', '讨论', '反对'],
            ['zh-b1-renwei'],
            {
              id: 'zh.ex.10prf0uu8cwyn2',
              explanation: '我认为 + oración: opino que….',
            },
          ),
          ex.fillBlank(
            '你___还是反对？',
            '¿Estás a favor o en contra?',
            '支持',
            ['观点', '讨论', '认为'],
            ['zh-b1-zhichi', 'zh-b1-fandui'],
            {
              id: 'zh.ex.kf2n5w2q3spi8u',
              explanation: '支持 (a favor) es lo contrario de 反对 (en contra).',
            },
          ),
          tone('观点', 'guāndiǎn', ['guàndiǎn', 'guāndiān', 'guǎndiàn'], ['zh-b1-guandian'], {
            id: 'zh.ex.6853tyvk4qohev',
          }),
          ex.listenChoice(
            '我们今天讨论这个问题。',
            ['我们明天讨论这个问题。', '我们今天不讨论这个问题。', '我们今天讨论那个问题。'],
            ['zh-b1-taolun'],
            { id: 'zh.ex.nmie30nji996h4' },
          ),
          ex.orderWords(
            '我 支持 你 的 观点。',
            'Apoyo tu punto de vista.',
            ['zh-b1-zhichi', 'zh-b1-guandian'],
            { id: 'zh.ex.7whf165kzds8tm' },
          ),
          write('Estoy en contra.', 'wǒ fǎnduì', '我反对', ['zh-b1-fandui'], {
            id: 'zh.ex.zcz4o64zwcc0ox',
          }),
          reply(
            '你认为在家工作好吗？',
            'Da tu opinión con 我认为… (por ejemplo, que es muy práctico).',
            'wǒ rènwéi zài jiā gōngzuò hěn fāngbiàn',
            '我认为在家工作很方便',
            ['zh-b1-renwei'],
            {
              id: 'zh.ex.9mreormkk1z79q',
              accepted: [
                'wǒ rènwéi hěn fāngbiàn',
                '我认为很方便',
                'wǒ rènwéi hěn hǎo',
                '我认为很好',
                'wǒ rènwéi bù hǎo',
                '我认为不好',
                'wǒ rènwéi zài jiā gōngzuò hěn wúliáo',
                '我认为在家工作很无聊',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: '优点和缺点',
        objective: 'Hablar de ventajas y desventajas, y decir qué es mejor para ti.',
        intro: {
          explanation:
            '优点 es una ventaja o virtud y 缺点 una desventaja o defecto: 每个人都有优点和缺点. 对 + persona + 来说 es «para…, desde el punto de vista de…»: 对我来说，在家工作更好. (El 对 de 对…感兴趣 ya lo conoces.)',
          examples: [
            { target: '在家工作有很多优点。', base: 'Trabajar desde casa tiene muchas ventajas.' },
            { target: '对我来说，这不是缺点。', base: 'Para mí, eso no es una desventaja.' },
          ],
        },
        takeaways: [
          'Hablas de ventajas (优点) y desventajas (缺点).',
          'Dices qué es mejor para ti con 对我来说.',
        ],
        exercises: [
          ex.translationChoice(
            '缺点',
            'desventaja, defecto',
            ['ventaja, punto fuerte', 'punto de vista', 'estar en contra'],
            ['zh-b1-quedian'],
            { id: 'zh.ex.hu23wz8axhhqax' },
          ),
          ex.fillBlank(
            '在家工作有很多___。',
            'Trabajar desde casa tiene muchas ventajas.',
            '优点',
            ['认为', '反对', '来说'],
            ['zh-b1-youdian'],
            {
              id: 'zh.ex.glv9xvcg5wmvxe',
              skill: 'vocabulary',
              explanation: '优点: ventaja.',
            },
          ),
          ex.fillBlank(
            '对我___，这不是缺点。',
            'Para mí, eso no es una desventaja.',
            '来说',
            ['认为', '观点', '支持'],
            ['zh-b1-quedian', 'zh-b1-dui'],
            {
              id: 'zh.ex.vnnlpdejpoum8e',
              explanation: '对 + persona + 来说: para alguien.',
            },
          ),
          tone('优点', 'yōudiǎn', ['yóudiǎn', 'yōudiān', 'yǒudiàn'], ['zh-b1-youdian'], {
            id: 'zh.ex.9s95nyi5u66w0v',
          }),
          ex.listenChoice(
            '对我来说，在家工作更好。',
            ['对我来说，在公司工作更好。', '我认为在家工作不好。', '对他来说，在家工作更好。'],
            ['zh-b1-dui'],
            { id: 'zh.ex.db7uj71yw2qwbj' },
          ),
          ex.matchPairs(
            [
              ['优点', 'ventaja, punto fuerte'],
              ['缺点', 'desventaja, defecto'],
              ['认为', 'opinar, considerar'],
              ['观点', 'punto de vista'],
            ],
            ['zh-b1-youdian', 'zh-b1-quedian', 'zh-b1-renwei', 'zh-b1-guandian'],
            { id: 'zh.ex.cdcyxj21yptqqa' },
          ),
          ex.orderWords(
            '每个 人 都 有 优点 和 缺点。',
            'Toda persona tiene virtudes y defectos.',
            ['zh-b1-youdian', 'zh-b1-quedian'],
            { id: 'zh.ex.9aevk9gpvrk1he' },
          ),
          ex.translationChoice(
            '优点',
            'ventaja, punto fuerte',
            ['desventaja, defecto', 'debatir', 'apoyar'],
            ['zh-b1-youdian'],
            { id: 'zh.ex.on64qfzmw8oe6g' },
          ),
          write(
            'Para mí, trabajar desde casa es mejor.',
            'duì wǒ lái shuō, zài jiā gōngzuò gèng hǎo',
            '对我来说，在家工作更好',
            ['zh-b1-dui'],
            { id: 'zh.ex.ib0c86dmx8ox3k' },
          ),
          reply(
            '在家工作有什么缺点？',
            'Da una desventaja (por ejemplo, que es aburrido: 很无聊).',
            'hěn wúliáo',
            '很无聊',
            ['zh-b1-quedian'],
            {
              id: 'zh.ex.i9284xwk2n5w85',
              accepted: [
                'zài jiā gōngzuò hěn wúliáo',
                '在家工作很无聊',
                'tài wúliáo le',
                '太无聊了',
                'quēdiǎn shì hěn wúliáo',
                '缺点是很无聊',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: '比…得多 · 没有…那么 · 不如',
        objective: 'Comparar dos lugares u opciones con matices.',
        intro: {
          explanation:
            'Ya sabes comparar con 比. Ahora con matices: A 比 B + adjetivo + 得多 / 多了 (mucho más) o + 一点儿 (un poco más). A 没有 B 那么 + adjetivo: A no es tan… como B. A 不如 B (+ adjetivo): A no es tan bueno (o tan…) como B. Con 比 nunca va 很. 农村 es el campo, 安静 tranquilo, 热闹 animado, con mucho movimiento, y 理解 comprender a alguien.',
          examples: [
            {
              target: '城市比农村热闹得多。',
              base: 'La ciudad es mucho más animada que el campo.',
            },
            {
              target: '城市没有农村那么安静。',
              base: 'La ciudad no es tan tranquila como el campo.',
            },
          ],
        },
        takeaways: [
          'Comparas con 比…得多 / 多了.',
          'Dices que algo no es tan… como otra cosa con 没有…那么 o 不如.',
        ],
        exercises: [
          ex.translationChoice(
            '不如',
            'no ser tan bueno como',
            ['tranquilo', 'animado, bullicioso', 'el campo (zona rural)'],
            ['zh-b1-buru'],
            { id: 'zh.ex.rvjbr6o6azmu77' },
          ),
          ex.fillBlank(
            '城市比农村热闹___。',
            'La ciudad es mucho más animada que el campo.',
            '得多',
            ['一样', '那么', '不如'],
            ['zh-b1-renao', 'zh-b1-nongcun'],
            {
              id: 'zh.ex.9ieq4m45f074yz',
              explanation: 'A 比 B + adjetivo + 得多: mucho más.',
            },
          ),
          ex.fillBlank(
            '城市___农村那么安静。',
            'La ciudad no es tan tranquila como el campo.',
            '没有',
            ['比', '跟', '对'],
            ['zh-b1-anjing'],
            {
              id: 'zh.ex.mp6dqrvve69jfo',
              explanation: 'A 没有 B 那么 + adjetivo: A no es tan… como B.',
            },
          ),
          ex.fillBlank(
            '坐公交车___坐地铁快。',
            'El autobús no es tan rápido como el metro.',
            '不如',
            ['跟', '对', '把'],
            ['zh-b1-buru'],
            {
              id: 'zh.ex.0o7gbsamtvocl5',
              explanation: 'A 不如 B + adjetivo: A no es tan… como B.',
            },
          ),
          tone('热闹', 'rènao', ['rěnao', 'rēnao', 'rénao'], ['zh-b1-renao'], {
            id: 'zh.ex.xelbzrfvipavhi',
          }),
          ex.listenChoice(
            '农村比城市安静多了。',
            ['城市比农村安静多了。', '农村没有城市那么安静。', '农村跟城市一样安静。'],
            ['zh-b1-nongcun', 'zh-b1-anjing'],
            { id: 'zh.ex.7qrp0busjt47u0' },
          ),
          question(
            'zh.ex.v6vkm2pcaopiub',
            AMIGOS,
            '¿Por qué prefiere Wang Ming la ciudad?',
            'Porque es mucho más animada y práctica que el campo',
            ['Porque es más tranquila', 'Porque el aire es mejor', 'Porque vive su familia'],
            ['zh-b1-renao'],
            'Wang Ming dice 城市比农村热闹得多，也方便多了.',
          ),
          question(
            'zh.ex.txt1stpvh0s069',
            AMIGOS,
            '¿Qué dice Wang Ming al final?',
            'Que piensan distinto, pero que la entiende',
            ['Que ella tiene razón', 'Que se va a mudar al campo', 'Que no quiere hablar más'],
            ['zh-b1-lijie'],
            'Wang Ming dice 我们的观点不一样，可是我理解你.',
          ),
          write(
            'El campo no es tan animado como la ciudad.',
            'nóngcūn méiyǒu chéngshì nàme rènao',
            '农村没有城市那么热闹',
            ['zh-b1-nongcun', 'zh-b1-renao'],
            {
              id: 'zh.ex.2zez3taiy3ael3',
              accepted: ['nóngcūn bùrú chéngshì rènao', '农村不如城市热闹'],
            },
          ),
          reply(
            '你喜欢城市还是农村？',
            'Responde que prefieres el campo porque es más tranquilo (农村比城市安静).',
            'wǒ xǐhuan nóngcūn, nóngcūn bǐ chéngshì ānjìng',
            '我喜欢农村，农村比城市安静',
            ['zh-b1-nongcun', 'zh-b1-anjing'],
            {
              id: 'zh.ex.uk9fm030pyb6v3',
              accepted: [
                'nóngcūn',
                '农村',
                'wǒ xǐhuan nóngcūn',
                '我喜欢农村',
                'nóngcūn bǐ chéngshì ānjìng',
                '农村比城市安静',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: '连…都…',
        objective: 'Resaltar algo sorprendente con 连…都 y defender una postura en un debate.',
        intro: {
          explanation:
            '连 A 都 (o 也) + verbo es «incluso A, hasta A»: resalta algo sorprendente o extremo. 他连早饭都没吃 (ni siquiera desayunó), 连我妈妈都会用微信 (hasta mi mamá sabe usar WeChat). 吵架 es pelearse con enojo, distinto de 讨论 (debatir).',
          examples: [
            {
              target: '他太忙了，连早饭都没吃。',
              base: 'Estaba tan ocupado que ni siquiera desayunó.',
            },
            { target: '连我妈妈都会用微信。', base: 'Hasta mi mamá sabe usar WeChat.' },
          ],
        },
        takeaways: [
          'Resaltas algo sorprendente con 连…都.',
          'Distingues 讨论 (debatir) de 吵架 (pelearse).',
        ],
        exercises: [
          ex.translationChoice(
            '连',
            'incluso (连…都)',
            ['pelearse', 'comprender', 'apoyar'],
            ['zh-b1-lian'],
            { id: 'zh.ex.gdusdgyso46lrv' },
          ),
          ex.fillBlank(
            '他太忙了，___早饭都没吃。',
            'Estaba tan ocupado que ni siquiera desayunó.',
            '连',
            ['比', '跟', '对'],
            ['zh-b1-lian'],
            {
              id: 'zh.ex.mogpmcwu2d79us',
              explanation: '连 + lo sorprendente + 都 + verbo.',
            },
          ),
          ex.fillBlank(
            '连我妈妈___会用微信。',
            'Hasta mi mamá sabe usar WeChat.',
            '都',
            ['就', '才', '还'],
            ['zh-b1-lian'],
            {
              id: 'zh.ex.443pa4a8ctut75',
              explanation: '连 va con 都 o 也.',
            },
          ),
          ex.fillBlank(
            '他们昨天___了，现在还不高兴。',
            'Ayer se pelearon y todavía están enojados.',
            '吵架',
            ['连', '观点', '不如'],
            ['zh-b1-chaojia'],
            {
              id: 'zh.ex.vn6979ekwh98wf',
              skill: 'vocabulary',
              explanation: '吵架了: se pelearon.',
            },
          ),
          tone('吵架', 'chǎojià', ['chāojià', 'chǎojiā', 'chàojiǎ'], ['zh-b1-chaojia'], {
            id: 'zh.ex.h95uch5py6xkbe',
          }),
          ex.listenChoice(
            '连我妈妈都会用微信。',
            ['我妈妈不会用微信。', '连我奶奶都会用微信。', '我妈妈也会用微信。'],
            ['zh-b1-lian'],
            { id: 'zh.ex.3v3j4vvqty7ej2' },
          ),
          question(
            'zh.ex.kqt0cctrmjg1xx',
            DEBATE,
            '¿Qué opina Mark del trabajo desde casa?',
            'Está a favor: le parece mucho más práctico',
            [
              'Está en contra: le parece aburrido',
              'No tiene opinión',
              'Prefiere trabajar en un café',
            ],
            ['zh-b1-zhichi'],
            'Mark dice 我支持在家工作。我认为在家工作比在公司方便得多.',
          ),
          question(
            'zh.ex.79bpxf52azif7r',
            DEBATE,
            '¿Por qué está en contra Lin Xiaoyu?',
            'Porque en casa no hay tanto movimiento como en la oficina y se aburre',
            ['Porque su casa es chica', 'Porque no tiene internet', 'Porque vive lejos'],
            ['zh-b1-fandui'],
            'Ella dice 在家工作没有在公司那么热闹，我觉得很无聊.',
          ),
          write(
            'Ni siquiera desayuné.',
            'wǒ lián zǎofàn dōu méi chī',
            '我连早饭都没吃',
            ['zh-b1-lian'],
            {
              id: 'zh.ex.zqo03d20muq85u',
              accepted: ['wǒ lián zǎofàn yě méi chī', '我连早饭也没吃'],
            },
          ),
          reply(
            '你常常跟朋友吵架吗？',
            'Responde que no, que nunca se pelean (从来不吵架).',
            'wǒmen cónglái bù chǎojià',
            '我们从来不吵架',
            ['zh-b1-chaojia'],
            {
              id: 'zh.ex.diwnzfuhjhud0j',
              accepted: [
                'cónglái bù chǎojià',
                '从来不吵架',
                'bù chǎojià',
                '不吵架',
                'wǒmen bù chǎojià',
                '我们不吵架',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: '友谊',
        objective: 'Hablar de amistad, confianza y respeto, y opinar con cortesía.',
        intro: {
          explanation:
            '友谊 es la amistad. 信任 es confiar en alguien (y la confianza). 尊重 es respetar a las personas o sus decisiones. Para no estar de acuerdo con cortesía: 我理解你的观点，但是…, 我尊重你的选择.',
          examples: [
            { target: '我很信任我的朋友。', base: 'Confío mucho en mis amigos.' },
            { target: '我尊重你的选择。', base: 'Respeto tu decisión.' },
          ],
        },
        takeaways: [
          'Hablas de amistad y confianza (友谊, 信任).',
          'Muestras respeto aunque no estés de acuerdo (尊重, 理解).',
        ],
        exercises: [
          ex.translationChoice(
            '友谊',
            'amistad',
            ['confiar', 'respetar', 'pelearse'],
            ['zh-b1-youyi'],
            { id: 'zh.ex.xh5liogejj6y3l' },
          ),
          ex.fillBlank(
            '我很___我的朋友。',
            'Confío mucho en mis amigos.',
            '信任',
            ['友谊', '吵架', '连'],
            ['zh-b1-xinren'],
            {
              id: 'zh.ex.w2gfdaaxb6ylcr',
              skill: 'vocabulary',
              explanation: '信任 + persona: confiar en alguien.',
            },
          ),
          ex.fillBlank(
            '我___你的选择。',
            'Respeto tu decisión.',
            '尊重',
            ['友谊', '连', '不如'],
            ['zh-b1-zunzhong'],
            {
              id: 'zh.ex.x6fopblo21hi2k',
              skill: 'vocabulary',
              explanation: '尊重你的选择: respetar tu decisión.',
            },
          ),
          tone('友谊', 'yǒuyì', ['yóuyì', 'yǒuyī', 'yòuyǐ'], ['zh-b1-youyi'], {
            id: 'zh.ex.8l9h0yhjshagf8',
          }),
          ex.listenChoice(
            '我们的友谊已经十年了。',
            ['我们的友谊已经五年了。', '我们认识十年了。', '我们的友谊才一年。'],
            ['zh-b1-youyi'],
            { id: 'zh.ex.nhcfd5lxv3wqg7' },
          ),
          question(
            'zh.ex.3m1opnyyj2m53k',
            CARTA,
            '¿Por qué se pelearon Zhao Jing y su amiga?',
            'Porque la amiga no le contó que se mudaba',
            ['Porque la amiga se olvidó de su cumpleaños', 'Por dinero', 'Por un novio'],
            ['zh-b1-chaojia'],
            'Zhao Jing escribe 我们吵架了，因为她没有告诉我她要搬家.',
          ),
          question(
            'zh.ex.mpjgcjg3diu7zx',
            CARTA,
            '¿Qué siente Zhao Jing?',
            'Que su amiga no confía en ella',
            ['Que su amiga tiene razón', 'Que ya no quiere verla', 'Que está muy feliz'],
            ['zh-b1-xinren'],
            'Ella escribe 我觉得她不信任我.',
          ),
          question(
            'zh.ex.pen30qlj5gztw5',
            FORO,
            '¿Qué opina Zhao Jing en el foro?',
            'Que la ciudad y el campo tienen ventajas y desventajas',
            ['Que la ciudad es mucho mejor', 'Que el campo es aburrido', 'Que no le importa'],
            ['zh-b1-youdian'],
            'Zhao Jing escribe 我觉得城市和农村都有优点，也都有缺点.',
          ),
          write(
            'Respeto tu punto de vista.',
            'wǒ zūnzhòng nǐ de guāndiǎn',
            '我尊重你的观点',
            ['zh-b1-zunzhong', 'zh-b1-guandian'],
            { id: 'zh.ex.lmok0sggv5tqws' },
          ),
          reply(
            '你信任你的朋友吗？',
            'Responde que sí, que confías mucho en ellos.',
            'wǒ hěn xìnrèn tāmen',
            '我很信任他们',
            ['zh-b1-xinren'],
            {
              id: 'zh.ex.kwgvyx843ht3m7',
              accepted: [
                'xìnrèn',
                '信任',
                'hěn xìnrèn',
                '很信任',
                'wǒ hěn xìnrèn wǒ de péngyou',
                '我很信任我的朋友',
                'wǒ xìnrèn tāmen',
                '我信任他们',
              ],
            },
          ),
        ],
      },
    ],
  },
};

/** Tarea de escritura de la unidad (docs/ZH_B1.md). */
export const ZH_B1_U11_WRITING: readonly WritingTaskDef[] = [
  {
    ...b1,
    id: 'zh.b1.wt.guandian',
    kind: 'guided',
    codes: [],
    lesson: 'zh-b1-u11-l05',
    title: 'Tu opinión',
    instructions: `¿Ciudad o campo? (o elige otro tema: trabajar en casa o en la oficina). Da tu opinión, compara las dos opciones con ventajas y desventajas y muestra respeto por la opinión contraria. ${howTo}`,
    prompts: [
      '你认为住在城市好还是住在农村好？ (Nǐ rènwéi zhù zài chéngshì hǎo háishi zhù zài nóngcūn hǎo?)',
    ],
    requirements: [
      pattern('opinion', 'Das tu opinión (我认为 o 对我来说)', [
        ['认为', 'rènwéi'],
        ['来说', 'láishuō'],
      ]),
      pattern('compare', 'Comparas (比, 没有…那么 o 不如)', [
        ['比', 'bǐ'],
        ['那么', 'nàme'],
        ['不如', 'bùrú'],
      ]),
      ...common(4),
    ],
    model:
      '我认为在农村住比在城市住好。农村没有城市那么热闹，可是安静多了，空气也好得多。城市的工作机会比农村多，这是城市的优点。可是对我来说，安静比热闹好。我理解喜欢城市的人，也尊重他们的观点。',
    modelReading:
      'Wǒ rènwéi zài nóngcūn zhù bǐ zài chéngshì zhù hǎo. Nóngcūn méiyǒu chéngshì nàme rènao, kěshì ānjìng duō le, kōngqì yě hǎo de duō. Chéngshì de gōngzuò jīhuì bǐ nóngcūn duō, zhè shì chéngshì de yōudiǎn. Kěshì duì wǒ lái shuō, ānjìng bǐ rènao hǎo. Wǒ lǐjiě xǐhuan chéngshì de rén, yě zūnzhòng tāmen de guāndiǎn.',
    checklist: [
      'Doy mi opinión con 我认为 o 对我来说.',
      'Comparo con 比, 没有…那么 o 不如.',
      'Termino mostrando respeto (理解, 尊重).',
    ],
  },
];
