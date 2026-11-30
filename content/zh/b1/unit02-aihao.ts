import type { WritingTaskDef } from '../../../shared/writing';
import type { ZhUnitDef } from '../../zh-course';
import { dialogue, ex, question, reading, reply, tone, w, write, ZH_B1_RATE } from '../helpers';
import { b1, common, howTo, pattern } from './writing-helpers';

/**
 * Chino B1 U2 «Hábitos y pasatiempos» (docs/ZH_B1.md §3): 着 (estado y acción que acompaña), la duración
 * hasta hoy con 了…了, 一直 y 坚持, 对…感兴趣 y 每…都. Cultura: caligrafía, taichí en el parque, ajedrez
 * chino y el baile en las plazas (广场舞).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const GIMNASIO = dialogue(
  'zh.stim.b1-u2-jianshen',
  'Wang Ming y Liu Yang hablan de hacer ejercicio.',
  [
    ['王明', '刘洋，你最近常常去健身房吗？'],
    ['刘洋', '对，我每天下班以后都去锻炼。'],
    ['王明', '你锻炼了多长时间了？'],
    ['刘洋', '我锻炼了一年了。开始的时候很累，可是我一直坚持。'],
    ['王明', '我也想锻炼，可是我觉得健身房很无聊。'],
    ['刘洋', '那你可以学太极拳。公园里每天早上都有人打太极拳。'],
    ['王明', '太好了，我明天就去试试。'],
  ],
  ZH_B1_RATE,
);

const CARTEL = reading(
  'zh.stim.b1-u2-baoming',
  'notice',
  'Un cartel en un centro cultural de Hangzhou.',
  [
    '你对中国文化感兴趣吗？',
    '我们有书法、画画、下棋和太极拳。',
    '每个星期六下午两点到四点。',
    '老师都很好，学生都很喜欢。',
    '想参加的朋友，请星期五以前报名。',
    '一个月三百块。',
  ],
  { title: '欢迎报名！' },
);

const ABUELA = dialogue(
  'zh.stim.b1-u2-guangchang',
  'Zhao Jing entrevista a una abuela que baila en la plaza de su barrio.',
  [
    ['赵静', '奶奶，您每天都来这儿跳广场舞吗？'],
    ['奶奶', '对，我跳了五年了。每天晚上七点，我们都在这儿跳。'],
    ['赵静', '您为什么喜欢跳广场舞？'],
    ['奶奶', '因为很放松，也可以认识很多朋友。一个人在家太无聊了！'],
    ['赵静', '跳舞的时候，你们听着什么音乐？'],
    ['奶奶', '我们听着中国音乐跳，大家都笑着跳。'],
    ['赵静', '您的家人觉得怎么样？'],
    ['奶奶', '他们都说跳舞对身体很好！'],
  ],
  ZH_B1_RATE,
);

const FORO = reading(
  'zh.stim.b1-u2-xin-aihao',
  'post',
  'En un foro, varias personas cuentan qué pasatiempo empezaron este año.',
  [
    '马克：我今年开始学书法了。写字很有意思。',
    '林小雨：我报名学了弹钢琴。我每天都坚持学半个小时。',
    '张丽：我对画画感兴趣，周末常常在公园画画。',
    '李华：我没有新爱好。下班以后我太累了，就想在家睡觉。',
  ],
  { title: '你今年开始了什么新爱好？' },
);

export const ZH_B1_U02: ZhUnitDef = {
  names: ['杭州'],
  support: ['跳', '弹', '您', '每'],
  unit: {
    position: 2,
    title: 'Hábitos y pasatiempos',
    titleEn: '爱好 Hobbies',
    description:
      'Habla de tus pasatiempos con 对…感兴趣, cuenta desde hace cuánto haces algo con 了…了 y describe acciones con 着.',
    emoji: '🎨',
    objective:
      'Puedes hablar de tus pasatiempos y costumbres, decir desde hace cuánto haces algo y qué te interesa, y describir cómo haces las cosas (听着音乐, 笑着说).',
    grammar: {
      title: '着 · 了…了 (hasta hoy) · 对…感兴趣 · 每…都',
      explanation:
        '着 (zhe, tono neutro) después del verbo describe un estado que sigue (电脑开着: la computadora está prendida) o una acción que acompaña a otra: verbo 1 + 着 + verbo 2 (听着音乐跑步, 笑着说). Para decir desde hace cuánto haces algo y que sigues haciéndolo: verbo + 了 + tiempo + 了 (我锻炼了一年了); con objeto se repite el verbo (我学书法学了两年了). 对 + algo + 感兴趣 es interesarse por algo (我对书法很感兴趣; negación: 不感兴趣). 每 + tiempo + 都: 每天都, 每个星期六都. 一直 es «todo el tiempo, sin parar» y 坚持 «seguir con algo aunque cueste».',
      examples: [
        { target: '我喜欢听着音乐跑步。', base: 'Me gusta correr escuchando música.' },
        { target: '我学书法学了两年了。', base: 'Hace dos años que estudio caligrafía.' },
        { target: '我对太极拳很感兴趣。', base: 'Me interesa mucho el taichí.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U2), sin revisión nativa. Revisar: (1) 着 de acción que acompaña (听着音乐跑步, 笑着说) frente a 在 / 正在; (2) 了…了 para la duración hasta hoy y la repetición del verbo con objeto (学书法学了两年了); (3) 打太极拳 como verbo habitual; 跳广场舞; (4) 下棋: «jugar al ajedrez» abarca el ajedrez chino (象棋) y el internacional; (5) 画画 como verbo (dibujar o pintar) y la lectura huàhuà; (6) 业余 se practica sobre todo en 业余时间; (7) 弹 y 跳 como apoyo sueltos (弹了三年, 跳了五年).',
    },
    words: [
      w(
        'zh-b1-aihao',
        '爱好',
        'àihào',
        'pasatiempo, afición',
        '我的爱好是下棋。',
        'Mi pasatiempo es jugar al ajedrez.',
        ['hobbies'],
        { acceptedTranslations: ['pasatiempo', 'afición', 'hobby'], emoji: '🎨' },
      ),
      w(
        'zh-b1-gan-xingqu',
        '感兴趣',
        'gǎn xìngqù',
        'interesarse',
        '我对书法很感兴趣。',
        'Me interesa mucho la caligrafía.',
        ['hobbies', 'feelings'],
        { acceptedTranslations: ['estar interesado', 'interesar'] },
      ),
      w(
        'zh-b1-dui',
        '对',
        'duì',
        'a, por, hacia (对…感兴趣)',
        '他对中国文化很感兴趣。',
        'Le interesa mucho la cultura china.',
        ['grammar'],
        { acceptedTranslations: ['por', 'hacia'] },
      ),
      w(
        'zh-b1-zhe',
        '着',
        'zhe',
        'partícula de estado (着)',
        '她笑着说：“没关系！”',
        'Dijo sonriendo: «¡No pasa nada!»',
        ['particle', 'grammar'],
        { acceptedTranslations: ['partícula 着'] },
      ),
      w(
        'zh-b1-jianchi',
        '坚持',
        'jiānchí',
        'seguir con, perseverar',
        '我每天坚持锻炼。',
        'Sigo haciendo ejercicio todos los días.',
        ['hobbies'],
        { acceptedTranslations: ['perseverar', 'seguir'] },
      ),
      w(
        'zh-b1-duanlian',
        '锻炼',
        'duànliàn',
        'hacer ejercicio, entrenar',
        '我锻炼了一年了。',
        'Hace un año que hago ejercicio.',
        ['sports'],
        { acceptedTranslations: ['entrenar', 'hacer ejercicio'], emoji: '🏋️' },
      ),
      w(
        'zh-b1-jianshenfang',
        '健身房',
        'jiànshēnfáng',
        'gimnasio',
        '我下班以后去健身房。',
        'Después del trabajo voy al gimnasio.',
        ['sports', 'places'],
        { emoji: '🏋️' },
      ),
      w(
        'zh-b1-huahua',
        '画画',
        'huàhuà',
        'dibujar, pintar',
        '周末我常常在公园画画。',
        'Los fines de semana suelo dibujar en el parque.',
        ['hobbies'],
        { acceptedTranslations: ['dibujar', 'pintar'], emoji: '🖌️' },
      ),
      w(
        'zh-b1-tan-gangqin',
        '弹钢琴',
        'tán gāngqín',
        'tocar el piano',
        '她弹钢琴弹得很好。',
        'Toca muy bien el piano.',
        ['hobbies', 'music'],
        { emoji: '🎹' },
      ),
      w(
        'zh-b1-shufa',
        '书法',
        'shūfǎ',
        'caligrafía',
        '书法是中国的传统文化。',
        'La caligrafía es parte de la cultura tradicional china.',
        ['hobbies', 'culture'],
        { emoji: '🖋️' },
      ),
      w(
        'zh-b1-taijiquan',
        '太极拳',
        'tàijíquán',
        'taichí',
        '公园里每天早上都有人打太极拳。',
        'En el parque hay gente que hace taichí todas las mañanas.',
        ['sports', 'culture'],
        { acceptedTranslations: ['tai chi'] },
      ),
      w(
        'zh-b1-xiaqi',
        '下棋',
        'xiàqí',
        'jugar al ajedrez',
        '我和朋友常常下棋。',
        'Mi amigo y yo jugamos a menudo al ajedrez.',
        ['hobbies'],
        { acceptedTranslations: ['jugar ajedrez'], emoji: '♟️' },
      ),
      w(
        'zh-b1-fangsong',
        '放松',
        'fàngsōng',
        'relajarse',
        '听音乐可以放松。',
        'Escuchar música te ayuda a relajarte.',
        ['feelings'],
        { acceptedTranslations: ['relajar'] },
      ),
      w(
        'zh-b1-wuliao',
        '无聊',
        'wúliáo',
        'aburrido',
        '一个人在家太无聊了。',
        'Estar solo en casa es demasiado aburrido.',
        ['feelings', 'adjectives'],
        { emoji: '🥱' },
      ),
      w(
        'zh-b1-yeyu',
        '业余',
        'yèyú',
        'tiempo libre (业余时间)',
        '你业余时间喜欢做什么？',
        '¿Qué te gusta hacer en tu tiempo libre?',
        ['hobbies'],
        { acceptedTranslations: ['tiempo libre', 'aficionado'] },
      ),
      w(
        'zh-b1-baoming',
        '报名',
        'bàomíng',
        'inscribirse',
        '我报名学太极拳了。',
        'Me inscribí para aprender taichí.',
        ['hobbies'],
        { acceptedTranslations: ['anotarse', 'inscribir'] },
      ),
      w(
        'zh-b1-guangchangwu',
        '广场舞',
        'guǎngchǎngwǔ',
        'baile en la plaza',
        '奶奶每天晚上跳广场舞。',
        'La abuela baila en la plaza todas las noches.',
        ['hobbies', 'culture'],
        { emoji: '💃' },
      ),
      w(
        'zh-b1-xiao',
        '笑',
        'xiào',
        'reír, sonreír',
        '你为什么笑？',
        '¿Por qué te ríes?',
        ['feelings'],
        { acceptedTranslations: ['reír', 'sonreír'], emoji: '😄' },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: '我的爱好',
        objective: 'Contar qué haces en tu tiempo libre.',
        intro: {
          explanation:
            '爱好 es pasatiempo o afición: 我的爱好是下棋. Para preguntar por el tiempo libre se usa 业余时间: 你业余时间喜欢做什么？ Fíjate que en 爱好 el carácter 好 se lee con cuarto tono (hào), no como en 你好. Pasatiempos: 画画 (dibujar, pintar), 弹钢琴 (tocar el piano), 下棋 (jugar al ajedrez).',
          examples: [
            { target: '你业余时间喜欢做什么？', base: '¿Qué te gusta hacer en tu tiempo libre?' },
            { target: '我的爱好是下棋。', base: 'Mi pasatiempo es jugar al ajedrez.' },
          ],
        },
        takeaways: [
          'Dices cuál es tu pasatiempo con 我的爱好是….',
          'Preguntas qué hace alguien en su tiempo libre (业余时间).',
        ],
        exercises: [
          ex.translationChoice(
            '爱好',
            'pasatiempo, afición',
            ['tiempo libre (业余时间)', 'gimnasio', 'caligrafía'],
            ['zh-b1-aihao'],
            { id: 'zh.ex.y76cvkx0o47vek' },
          ),
          ex.matchPairs(
            [
              ['画画', 'dibujar, pintar'],
              ['弹钢琴', 'tocar el piano'],
              ['下棋', 'jugar al ajedrez'],
              ['业余', 'tiempo libre'],
            ],
            ['zh-b1-huahua', 'zh-b1-tan-gangqin', 'zh-b1-xiaqi', 'zh-b1-yeyu'],
            { id: 'zh.ex.6z68dls7a876pu' },
          ),
          ex.fillBlank(
            '你业余时间喜欢做什么？——我喜欢___。',
            '¿Qué te gusta hacer en tu tiempo libre? — Me gusta tocar el piano.',
            '弹钢琴',
            ['下棋', '画画', '爱好'],
            ['zh-b1-tan-gangqin'],
            {
              id: 'zh.ex.oh65dvp711g82y',
              skill: 'vocabulary',
              explanation: 'Tocar el piano es 弹钢琴; 下棋 es jugar al ajedrez y 画画 dibujar.',
            },
          ),
          ex.fillBlank(
            '我的___是下棋。',
            'Mi pasatiempo es jugar al ajedrez.',
            '爱好',
            ['业余', '画画', '弹钢琴'],
            ['zh-b1-aihao'],
            {
              id: 'zh.ex.t0ci57sd3y7nr5',
              skill: 'vocabulary',
              explanation: '我的爱好是… presenta tu pasatiempo.',
            },
          ),
          tone('爱好', 'àihào', ['àihǎo', 'áihào', 'ǎihāo'], ['zh-b1-aihao'], {
            id: 'zh.ex.2r2b9fa76p2lbs',
            explanation: 'En 爱好, 好 se lee hào (cuarto tono), no hǎo como en 你好.',
          }),
          ex.listenChoice(
            '我业余时间喜欢画画。',
            ['我业余时间喜欢下棋。', '我工作的时候喜欢画画。', '我业余时间不喜欢画画。'],
            ['zh-b1-yeyu', 'zh-b1-huahua'],
            { id: 'zh.ex.8xvpmdxh39a07l' },
          ),
          ex.orderWords(
            '你 业余 时间 喜欢 做 什么？',
            '¿Qué te gusta hacer en tu tiempo libre?',
            ['zh-b1-yeyu'],
            { id: 'zh.ex.pfdcgpcktmbaow' },
          ),
          write(
            'Mi pasatiempo es tocar el piano.',
            'wǒ de àihào shì tán gāngqín',
            '我的爱好是弹钢琴',
            ['zh-b1-aihao', 'zh-b1-tan-gangqin'],
            {
              id: 'zh.ex.pz1pk87vns2lz1',
              accepted: ['wǒ xǐhuan tán gāngqín', '我喜欢弹钢琴'],
            },
          ),
          reply(
            '你的爱好是什么？',
            'Responde con tu pasatiempo (我的爱好是…).',
            'wǒ de àihào shì xiàqí',
            '我的爱好是下棋',
            ['zh-b1-aihao'],
            {
              id: 'zh.ex.cq65oizn4kaqxn',
              accepted: [
                'xiàqí',
                '下棋',
                'wǒ de àihào shì huàhuà',
                '我的爱好是画画',
                'wǒ de àihào shì tán gāngqín',
                '我的爱好是弹钢琴',
                'wǒ de àihào shì yóuyǒng',
                '我的爱好是游泳',
                'wǒ de àihào shì kàn diànyǐng',
                '我的爱好是看电影',
                'wǒ xǐhuan xiàqí',
                '我喜欢下棋',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: '对…感兴趣',
        objective: 'Decir qué te interesa y qué te aburre.',
        intro: {
          explanation:
            'Para decir que algo te interesa: 对 + algo + 感兴趣: 我对书法很感兴趣. La negación va antes de 感兴趣: 我对下棋不感兴趣. Pregunta: 你对什么感兴趣？ 对 también aparece en 对身体很好 (bueno para la salud). 无聊 es aburrido: 一个人在家太无聊了. 书法 es la caligrafía china y 太极拳 el taichí.',
          examples: [
            { target: '我对书法很感兴趣。', base: 'Me interesa mucho la caligrafía.' },
            { target: '他对下棋不感兴趣。', base: 'A él no le interesa el ajedrez.' },
          ],
        },
        takeaways: ['Dices qué te interesa con 对…感兴趣.', 'Dices que algo es aburrido con 无聊.'],
        exercises: [
          ex.translationChoice(
            '感兴趣',
            'interesarse',
            ['aburrido', 'relajarse', 'inscribirse'],
            ['zh-b1-gan-xingqu'],
            { id: 'zh.ex.tow9mnzos4a1mm' },
          ),
          ex.fillBlank(
            '我___书法很感兴趣。',
            'Me interesa mucho la caligrafía.',
            '对',
            ['在', '给', '从'],
            ['zh-b1-dui', 'zh-b1-shufa'],
            {
              id: 'zh.ex.og7eryje8gjo4b',
              explanation: 'Se dice 对 + algo + 感兴趣: 对书法感兴趣.',
            },
          ),
          ex.fillBlank(
            '他对下棋不___。',
            'A él no le interesa el ajedrez.',
            '感兴趣',
            ['无聊', '画画', '爱好'],
            ['zh-b1-gan-xingqu', 'zh-b1-xiaqi'],
            {
              id: 'zh.ex.j9kcdsgmid70sh',
              explanation: '对…不感兴趣: la negación va justo antes de 感兴趣.',
            },
          ),
          tone('书法', 'shūfǎ', ['shùfǎ', 'shūfā', 'shǔfà'], ['zh-b1-shufa'], {
            id: 'zh.ex.jwqbj2b7gnpam0',
          }),
          ex.listenChoice(
            '我对太极拳很感兴趣。',
            ['我对书法很感兴趣。', '我对太极拳不感兴趣。', '我觉得太极拳很无聊。'],
            ['zh-b1-taijiquan', 'zh-b1-gan-xingqu'],
            { id: 'zh.ex.p94wp1jstlcdea' },
          ),
          ex.translationChoice(
            '无聊',
            'aburrido',
            ['interesarse', 'pasatiempo, afición', 'relajarse'],
            ['zh-b1-wuliao'],
            { id: 'zh.ex.igo6oh2u7pxh6e' },
          ),
          ex.orderWords(
            '一个人 在 家 太 无聊 了。',
            'Estar solo en casa es demasiado aburrido.',
            ['zh-b1-wuliao'],
            { id: 'zh.ex.zgkq7pwmes783f' },
          ),
          write(
            'Me interesa la cultura china.',
            'wǒ duì Zhōngguó wénhuà hěn gǎn xìngqù',
            '我对中国文化很感兴趣',
            ['zh-b1-dui', 'zh-b1-gan-xingqu'],
            {
              id: 'zh.ex.1fcm9dbbv8hc24',
              accepted: [
                'wǒ duì Zhōngguó wénhuà gǎn xìngqù',
                '我对中国文化感兴趣',
                'wǒ duì Zhōngguó wénhuà fēicháng gǎn xìngqù',
                '我对中国文化非常感兴趣',
              ],
            },
          ),
          reply(
            '你对什么感兴趣？',
            'Di qué te interesa con 我对…感兴趣.',
            'wǒ duì shūfǎ hěn gǎn xìngqù',
            '我对书法很感兴趣',
            ['zh-b1-dui', 'zh-b1-gan-xingqu'],
            {
              id: 'zh.ex.pmbmv9dlkhc9bu',
              accepted: [
                'shūfǎ',
                '书法',
                'wǒ duì shūfǎ gǎn xìngqù',
                '我对书法感兴趣',
                'wǒ duì tàijíquán hěn gǎn xìngqù',
                '我对太极拳很感兴趣',
                'wǒ duì xiàqí hěn gǎn xìngqù',
                '我对下棋很感兴趣',
                'wǒ duì yīnyuè hěn gǎn xìngqù',
                '我对音乐很感兴趣',
                'wǒ duì Zhōngguó wénhuà hěn gǎn xìngqù',
                '我对中国文化很感兴趣',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: '听着音乐跑步',
        objective: 'Describir un estado y una acción que acompaña a otra con 着.',
        intro: {
          explanation:
            '着 (tono neutro) después del verbo tiene dos usos frecuentes: (1) un estado que sigue: 电脑开着 (la computadora está prendida); (2) una acción que acompaña a otra: verbo 1 + 着 + verbo 2, como 听着音乐跑步 (corre escuchando música) o 笑着说 (dice sonriendo). No es lo mismo que 在 / 正在, que dicen qué está pasando ahora. 放松 es relajarse y 广场舞 el baile en las plazas: grupos, muchas veces de señoras mayores, que bailan cada noche en plazas y parques.',
          examples: [
            { target: '我喜欢听着音乐跑步。', base: 'Me gusta correr escuchando música.' },
            { target: '她笑着说：“没关系！”', base: 'Dijo sonriendo: «¡No pasa nada!»' },
          ],
        },
        takeaways: [
          'Describes un estado con verbo + 着 (开着).',
          'Dices cómo haces algo con verbo + 着 + verbo (听着音乐跑步).',
        ],
        exercises: [
          ex.translationChoice(
            '放松',
            'relajarse',
            ['inscribirse', 'reír, sonreír', 'seguir con, perseverar'],
            ['zh-b1-fangsong'],
            { id: 'zh.ex.nm0ye7h3g4837k' },
          ),
          ex.fillBlank(
            '我喜欢听___音乐跑步。',
            'Me gusta correr escuchando música.',
            '着',
            ['过', '吗', '的'],
            ['zh-b1-zhe'],
            {
              id: 'zh.ex.pj25s32g40qa8e',
              explanation:
                'Verbo + 着 + otro verbo: la primera acción acompaña a la segunda (escuchando música mientras corro).',
            },
          ),
          ex.fillBlank(
            '她___着说：“没关系！”',
            'Dijo sonriendo: «¡No pasa nada!»',
            '笑',
            ['吃', '洗', '睡觉'],
            ['zh-b1-xiao', 'zh-b1-zhe'],
            {
              id: 'zh.ex.lwonszynby71fq',
              explanation: '笑着说 es «decir sonriendo».',
            },
          ),
          tone('放松', 'fàngsōng', ['fángsōng', 'fàngsòng', 'fǎngsōng'], ['zh-b1-fangsong'], {
            id: 'zh.ex.61xolkfls46jjo',
          }),
          ex.listenChoice(
            '电脑开着，你用吧。',
            ['电脑关着，你用吧。', '手机开着，你用吧。', '电脑开了，你用吧。'],
            ['zh-b1-zhe'],
            { id: 'zh.ex.6dimfgf3ykks61' },
          ),
          question(
            'zh.ex.jmexl7tvl0xjsl',
            ABUELA,
            '¿Desde hace cuánto baila la abuela en la plaza?',
            'Desde hace cinco años',
            ['Desde hace un año', 'Empezó esta semana', 'Desde hace siete años'],
            ['zh-b1-guangchangwu'],
            'Ella dice 我跳了五年了: hace cinco años que baila (y sigue). 七点 es la hora del baile.',
          ),
          question(
            'zh.ex.ftpngtce8zc1kp',
            ABUELA,
            '¿Por qué le gusta bailar en la plaza?',
            'Porque la relaja y conoce a mucha gente',
            [
              'Porque es barato',
              'Porque su hija es profesora de baile',
              'Porque no le gusta la música',
            ],
            ['zh-b1-fangsong'],
            'Ella explica 因为很放松，也可以认识很多朋友.',
          ),
          write(
            'Corro escuchando música.',
            'wǒ tīng zhe yīnyuè pǎobù',
            '我听着音乐跑步',
            ['zh-b1-zhe'],
            {
              id: 'zh.ex.m98781py3mbg79',
              accepted: ['wǒ cháng tīng zhe yīnyuè pǎobù'],
            },
          ),
          reply(
            '你怎么放松？',
            'Cuenta cómo te relajas (por ejemplo, escuchando música).',
            'wǒ tīng yīnyuè fàngsōng',
            '我听音乐放松',
            ['zh-b1-fangsong'],
            {
              id: 'zh.ex.q3fotft12je9pd',
              accepted: [
                'tīng yīnyuè',
                '听音乐',
                'wǒ tīng zhe yīnyuè fàngsōng',
                '我听着音乐放松',
                'wǒ kàn diànyǐng fàngsōng',
                '我看电影放松',
                'wǒ tiào guǎngchǎngwǔ',
                '我跳广场舞',
                'wǒ huàhuà',
                '我画画',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: '我锻炼了一年了',
        objective: 'Decir desde hace cuánto haces algo y que sigues haciéndolo.',
        intro: {
          explanation:
            'Para decir desde hace cuánto haces algo y que todavía lo haces: verbo + 了 + tiempo + 了: 我锻炼了一年了 (hace un año que hago ejercicio). Con objeto, el verbo se repite: 我学书法学了两年了, 我弹钢琴弹了三年了. Sin el 了 final, la acción ya terminó. 坚持 es seguir con algo aunque cueste; 一直 es «todo el tiempo, sin parar»; 每天都 es «todos los días».',
          examples: [
            { target: '我锻炼了一年了。', base: 'Hace un año que hago ejercicio.' },
            { target: '我学书法学了两年了。', base: 'Hace dos años que estudio caligrafía.' },
          ],
        },
        takeaways: [
          'Dices desde hace cuánto haces algo con 了…了.',
          'Cuentas que sigues con algo con 坚持 y 每天都.',
        ],
        exercises: [
          ex.translationChoice(
            '锻炼',
            'hacer ejercicio, entrenar',
            ['gimnasio', 'seguir con, perseverar', 'inscribirse'],
            ['zh-b1-duanlian'],
            { id: 'zh.ex.5cgjp4rxjjjltp' },
          ),
          ex.matchPairs(
            [
              ['锻炼', 'hacer ejercicio, entrenar'],
              ['健身房', 'gimnasio'],
              ['坚持', 'seguir con, perseverar'],
              ['报名', 'inscribirse'],
            ],
            ['zh-b1-duanlian', 'zh-b1-jianshenfang', 'zh-b1-jianchi', 'zh-b1-baoming'],
            { id: 'zh.ex.bmo822g0ek61m2' },
          ),
          ex.fillBlank(
            '我锻炼了一年___。',
            'Hace un año que hago ejercicio (y sigo).',
            '了',
            ['过', '着', '吗'],
            ['zh-b1-duanlian'],
            {
              id: 'zh.ex.ovjx71spmbmkb4',
              explanation:
                'El segundo 了, al final, dice que la acción sigue hasta hoy: 锻炼了一年了.',
            },
          ),
          ex.fillBlank(
            '我每天都去___锻炼。',
            'Voy al gimnasio a entrenar todos los días.',
            '健身房',
            ['书法', '太极拳', '广场舞'],
            ['zh-b1-jianshenfang'],
            {
              id: 'zh.ex.0cxorv170d53pw',
              skill: 'vocabulary',
              explanation: '去 + lugar: el gimnasio es 健身房.',
            },
          ),
          tone('锻炼', 'duànliàn', ['duānliàn', 'duànlián', 'duǎnliǎn'], ['zh-b1-duanlian'], {
            id: 'zh.ex.rvx744k90du1m2',
          }),
          ex.listenChoice(
            '我弹钢琴弹了两年了。',
            ['我弹钢琴弹了三年了。', '我下棋下了两年了。', '我弹钢琴弹了两个月了。'],
            ['zh-b1-tan-gangqin'],
            { id: 'zh.ex.jf2tvn1wgigfjv' },
          ),
          question(
            'zh.ex.o0rup5vyjh39so',
            GIMNASIO,
            '¿Desde hace cuánto entrena Liu Yang?',
            'Desde hace un año',
            ['Desde hace un mes', 'Desde hace cinco años', 'Empezó ayer'],
            ['zh-b1-duanlian'],
            'Liu Yang dice 我锻炼了一年了, y que siguió aunque al principio se cansaba (我一直坚持).',
          ),
          question(
            'zh.ex.a5odtwjtbpk780',
            CARTEL,
            '¿Hasta cuándo hay que inscribirse?',
            'Antes del viernes',
            ['El sábado a las dos', 'Antes de fin de mes', 'No hace falta inscribirse'],
            ['zh-b1-baoming'],
            'El cartel dice 请星期五以前报名. Las clases son los sábados de dos a cuatro.',
          ),
          write(
            'Hace tres años que hago taichí.',
            'wǒ dǎ tàijíquán dǎ le sān nián le',
            '我打太极拳打了三年了',
            ['zh-b1-taijiquan'],
            {
              id: 'zh.ex.y1yrpphep0pxww',
              accepted: ['wǒ dǎ le sān nián tàijíquán le', '我打了三年太极拳了'],
            },
          ),
          reply(
            '你坚持锻炼吗？',
            'Responde que sí, que haces ejercicio todos los días (每天都).',
            'wǒ měitiān dōu duànliàn',
            '我每天都锻炼',
            ['zh-b1-jianchi', 'zh-b1-duanlian'],
            {
              id: 'zh.ex.upwd3a2ttkjshm',
              accepted: [
                'jiānchí',
                '坚持',
                'wǒ jiānchí duànliàn',
                '我坚持锻炼',
                'wǒ měitiān dōu qù jiànshēnfáng',
                '我每天都去健身房',
                'duì, wǒ měitiān dōu duànliàn',
                '对，我每天都锻炼',
                'wǒ měitiān dōu jiānchí duànliàn',
                '我每天都坚持锻炼',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: '我的新爱好',
        objective: 'Contar un pasatiempo nuevo: cómo empezaste, desde cuándo y por qué te gusta.',
        intro: {
          explanation:
            'Para contar un pasatiempo nuevo une lo que aprendiste: 我报名学了… (me inscribí), …了…了 (desde hace cuánto), 我一直坚持 (sigo con eso) y 对…感兴趣 o 放松 (por qué te gusta). 每…都 da la frecuencia: 每个星期六都去.',
          examples: [
            {
              target: '我报名学了太极拳，每个星期六都去。',
              base: 'Me inscribí en taichí y voy todos los sábados.',
            },
            {
              target: '我学画画学了两年了，我一直坚持。',
              base: 'Hace dos años que aprendo a dibujar; nunca lo dejé.',
            },
          ],
        },
        takeaways: [
          'Cuentas cómo empezaste un pasatiempo con 报名.',
          'Unes 了…了, 坚持 y 每…都 en un relato corto.',
        ],
        exercises: [
          ex.translationChoice(
            '报名',
            'inscribirse',
            ['relajarse', 'seguir con, perseverar', 'aburrido'],
            ['zh-b1-baoming'],
            { id: 'zh.ex.dlan3mpexhbwa5' },
          ),
          ex.fillBlank(
            '我想___学太极拳。',
            'Quiero inscribirme para aprender taichí.',
            '报名',
            ['放松', '锻炼', '无聊'],
            ['zh-b1-baoming', 'zh-b1-taijiquan'],
            {
              id: 'zh.ex.b28mza63osnzdv',
              explanation: '报名 + 学… es inscribirse para aprender algo.',
            },
          ),
          ex.listenChoice(
            '我一直坚持画画。',
            ['我一直坚持下棋。', '我没坚持画画。', '我一直喜欢画画。'],
            ['zh-b1-jianchi', 'zh-b1-huahua'],
            { id: 'zh.ex.ezcfjmh23h2du8' },
          ),
          ex.orderWords(
            '奶奶 每天 晚上 都 跳 广场舞。',
            'La abuela baila en la plaza todas las noches.',
            ['zh-b1-guangchangwu'],
            { id: 'zh.ex.r2qqwgpdzgrcq1' },
          ),
          question(
            'zh.ex.00awgtyq1bbxbi',
            GIMNASIO,
            '¿Qué le recomienda Liu Yang a Wang Ming?',
            'Aprender taichí en el parque',
            ['Ir al gimnasio con él', 'Bailar en la plaza', 'Tocar el piano'],
            ['zh-b1-taijiquan'],
            'Wang Ming dice que el gimnasio le aburre, y Liu Yang le contesta 那你可以学太极拳。公园里每天早上都有人打太极拳.',
          ),
          question(
            'zh.ex.a0tjzq67pki0e9',
            FORO,
            '¿Qué empezó a estudiar Mark este año?',
            'Caligrafía',
            ['Piano', 'Taichí', 'Ajedrez'],
            ['zh-b1-shufa'],
            'Mark escribe 我今年开始学书法了.',
          ),
          question(
            'zh.ex.cphsc5z1rgf6j4',
            FORO,
            '¿Por qué Li Hua no tiene un pasatiempo nuevo?',
            'Porque después del trabajo está muy cansado',
            ['Porque no le interesa nada', 'Porque no tiene dinero', 'Porque ya tiene muchos'],
            ['zh-b1-aihao'],
            'Li Hua escribe 下班以后我太累了，就想在家睡觉.',
          ),
          question(
            'zh.ex.x9v94bu5nyl0fy',
            ABUELA,
            '¿Qué dice la familia de la abuela?',
            'Que bailar es bueno para la salud',
            ['Que bailar es aburrido', 'Que es muy caro', 'Que baila demasiado tarde'],
            ['zh-b1-dui'],
            'La abuela cuenta 他们都说跳舞对身体很好！',
          ),
          write(
            'Los fines de semana suelo dibujar en el parque.',
            'zhōumò wǒ chángcháng zài gōngyuán huàhuà',
            '周末我常常在公园画画',
            ['zh-b1-huahua'],
            {
              id: 'zh.ex.1svlhtrr5fcf9o',
              accepted: [
                'wǒ zhōumò chángcháng zài gōngyuán huàhuà',
                '我周末常常在公园画画',
                'zhōumò wǒ zài gōngyuán huàhuà',
                '周末我在公园画画',
              ],
            },
          ),
          reply(
            '你学中文学了多长时间了？',
            'Responde con 学了…了 (por ejemplo, un año).',
            'wǒ xué le yì nián le',
            '我学了一年了',
            ['zh-b1-jianchi'],
            {
              id: 'zh.ex.8ubklxh3cjtnky',
              accepted: [
                'yì nián',
                '一年',
                'xué le yì nián le',
                '学了一年了',
                'wǒ xué Zhōngwén xué le yì nián le',
                '我学中文学了一年了',
                'wǒ xué le liǎng nián le',
                '我学了两年了',
                'wǒ xué le sān nián le',
                '我学了三年了',
                'wǒ xué le bàn nián le',
                '我学了半年了',
              ],
            },
          ),
        ],
      },
    ],
  },
};

/** Tareas de escritura de la unidad (docs/ZH_B1.md). */
export const ZH_B1_U02_WRITING: readonly WritingTaskDef[] = [
  {
    ...b1,
    id: 'zh.b1.wt.aihao',
    kind: 'guided',
    codes: [],
    lesson: 'zh-b1-u02-l05',
    title: 'Mi pasatiempo',
    instructions: `Cuenta tu pasatiempo (real o inventado): qué es, desde hace cuánto lo haces (了…了), por qué te interesa y cómo lo haces (着). ${howTo}`,
    prompts: [
      '你的爱好是什么？ (Nǐ de àihào shì shénme?)',
      '你学了多长时间了？ (Nǐ xué le duō cháng shíjiān le?)',
    ],
    requirements: [
      pattern('hobby', 'Dices tu pasatiempo (爱好 o 对…感兴趣)', [
        ['爱好', 'àihào'],
        ['感兴趣', 'gǎn xìngqù'],
      ]),
      pattern('duration', 'Dices desde hace cuánto (…年了, …个月了)', [
        ['年了', 'nián le'],
        ['月了', 'yuè le'],
      ]),
      pattern('zhe', 'Usas 着 (听着, 笑着…)', [['着', 'zhe']]),
      ...common(4),
    ],
    model:
      '我的爱好是弹钢琴。我对音乐很感兴趣。我弹钢琴弹了三年了，每天晚上都弹。弹钢琴的时候，我很放松。有的时候我的猫在旁边听着。',
    modelReading:
      'Wǒ de àihào shì tán gāngqín. Wǒ duì yīnyuè hěn gǎn xìngqù. Wǒ tán gāngqín tán le sān nián le, měitiān wǎnshang dōu tán. Tán gāngqín de shíhou, wǒ hěn fàngsōng. Yǒu de shíhou wǒ de māo zài pángbiān tīng zhe.',
    checklist: [
      'Digo cuál es mi pasatiempo y por qué me interesa.',
      'Digo desde hace cuánto lo hago con 了…了.',
      'Uso 着 para describir cómo lo hago.',
    ],
  },
];
