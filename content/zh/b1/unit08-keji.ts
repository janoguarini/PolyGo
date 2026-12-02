import type { WritingTaskDef } from '../../../shared/writing';
import type { ZhUnitDef } from '../../zh-course';
import { dialogue, ex, question, reading, reply, tone, w, write, ZH_B1_RATE } from '../helpers';
import { b1, common, howTo, pattern } from './writing-helpers';

/**
 * Chino B1 U8 «Tecnología y comunicación» (docs/ZH_B1.md §3): complementos de resultado (修好, 找到, 打开,
 * 弄坏, 看见, 听见, 学会), complementos de dirección compuestos (拿出来, 放进去, 走过来, 发过去) y 把 con
 * complemento. Cultura: WeChat para todo, las redes sociales, las videollamadas.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const SOPORTE = dialogue(
  'zh.stim.b1-u8-diannao',
  'Mark llama a su amigo Liu Yang porque su computadora no funciona.',
  [
    ['马克', '喂，刘洋，我的电脑坏了，屏幕上什么都看不见！'],
    ['刘洋', '你别担心。你先把电脑打开，看看电池有没有电。'],
    ['马克', '电池有电，可是屏幕上还是什么都没有。'],
    ['刘洋', '你是不是把电脑弄坏了？'],
    ['马克', '没有！我就下载了一个新软件。'],
    ['刘洋', '可能是那个软件的问题。你把电脑拿过来，我帮你修好。'],
    ['马克', '太好了，谢谢你！'],
  ],
  ZH_B1_RATE,
);

const RESENA = reading(
  'zh.stim.b1-u8-ruanjian',
  'post',
  'Una reseña de una app para aprender chino.',
  [
    '我用这个软件学中文学了半年了。',
    '这个软件很好用，每天学十分钟就可以。',
    '我学会了很多新的字。',
    '你可以跟中国朋友聊天，也可以看很多视频。',
    '可是没有网络的时候，不能用。',
    '我已经把链接发给我的朋友了。',
  ],
  { title: '这个学中文的软件怎么样？' },
);

const HERMANOS = dialogue(
  'zh.stim.b1-u8-weixin',
  'Lin Xiaoyu y su hermano menor discuten sobre el celular.',
  [
    ['林小雨', '你怎么一直看手机？吃饭的时候别看了！'],
    ['弟弟', '我在跟朋友用微信聊天。'],
    ['林小雨', '你每天看社交媒体看几个小时？'],
    ['弟弟', '三四个小时吧。'],
    ['林小雨', '太多了！你都没有时间学习了。'],
    ['弟弟', '可是我的朋友都在微信上。不聊天，我就什么都不知道。'],
    ['林小雨', '那你学习以后再聊天吧。'],
  ],
  ZH_B1_RATE,
);

const INSTRUCCIONES = reading(
  'zh.stim.b1-u8-shipin',
  'post',
  'Instrucciones para hacer una videollamada por WeChat en la computadora.',
  [
    '一、先把电脑打开，看看网络有没有信号。',
    '二、打开微信，找到你朋友的名字。',
    '三、点一下“视频聊天”。',
    '四、要是看不见朋友，你可以把电脑关了，再打开。',
    '五、聊天的时候可以拍照片，照片会保存在电脑里。',
  ],
  { title: '怎么视频聊天？' },
);

export const ZH_B1_U08: ZhUnitDef = {
  names: [],
  support: ['见', '进去', '过来', '过去'],
  unit: {
    position: 8,
    title: 'Tecnología y comunicación',
    titleEn: '科技 Technology',
    description:
      'Habla de apps y aparatos con complementos de resultado (修好, 找到, 学会) y de dirección (拿出来, 发过去), pide ayuda técnica y habla de las redes sociales.',
    emoji: '📱',
    objective:
      'Puedes describir apps y aparatos, explicar un problema técnico y pedir ayuda, y hablar de cómo usas WeChat y las redes sociales.',
    grammar: {
      title: 'Complementos de resultado · complementos de dirección · 把',
      explanation:
        'El complemento de resultado dice cómo termina la acción: verbo + resultado. 修好 (arreglar y que quede bien), 找到 (buscar y encontrar), 打开 (abrir, prender), 学会 (aprender a hacer algo), 弄坏 (romper; 弄 es «hacer, manipular»), 看见 / 听见 (ver, oír: darse cuenta). Se niega con 没: 没找到. El complemento de dirección compuesto es verbo + 进 / 出 / 上 / 下 / 回 / 过 + 来 o 去: 来 si el movimiento viene hacia quien habla, 去 si se aleja. 拿出来 (sacar), 放进去 (meter), 走过来 (acercarse), 发过去 (mandar para allá). Con 把 todo se vuelve más claro: 请把手机拿出来, 我把文件保存在电脑里了.',
      examples: [
        { target: '我的手机修好了。', base: 'Ya arreglaron mi celular.' },
        { target: '请把手机拿出来。', base: 'Saquen el celular, por favor.' },
        { target: '我把文件保存在电脑里了。', base: 'Guardé el archivo en la computadora.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U8), sin revisión nativa. Revisar: (1) 看见 / 看到 (ambos correctos; por eso 到 no se usa como distractor de 看见); (2) 出来 como palabra con tono neutro en el 来 (chūlai); 进去, 过来 y 过去 como apoyo (jìnqu, guòlai, guòqu); (3) 打开 traducido «abrir» y usado también para prender la computadora; (4) «发过去» y «把链接发给你»; (5) 社交媒体 (redes sociales) y 微信 como nombre propio; (6) 见 suelto como apoyo para 看不见 / 听不见; (7) en INSTRUCCIONES, «点一下» (hacer clic).',
    },
    words: [
      w(
        'zh-b1-nong',
        '弄',
        'nòng',
        'hacer, manipular (弄坏: romper)',
        '你是不是把电脑弄坏了？',
        '¿No habrás roto la computadora?',
        ['verbs'],
        { acceptedTranslations: ['hacer', 'manipular'] },
      ),
      w(
        'zh-b1-zhaodao',
        '找到',
        'zhǎodào',
        'encontrar',
        '我找到我的钥匙了。',
        'Encontré mi llave.',
        ['verbs'],
        { acceptedTranslations: ['hallar'] },
      ),
      w(
        'zh-b1-dakai',
        '打开',
        'dǎkāi',
        'abrir',
        '请把电脑打开。',
        'Prende la computadora, por favor.',
        ['technology', 'verbs'],
        { acceptedTranslations: ['prender', 'encender'] },
      ),
      w(
        'zh-b1-kanjian',
        '看见',
        'kànjiàn',
        'ver',
        '我看了，可是没看见他。',
        'Miré, pero no lo vi.',
        ['verbs'],
        { acceptedTranslations: ['ver (darse cuenta)'], emoji: '👀' },
      ),
      w(
        'zh-b1-tingjian',
        '听见',
        'tīngjiàn',
        'oír',
        '我听见有人叫我的名字。',
        'Oí que alguien decía mi nombre.',
        ['verbs'],
        { emoji: '👂' },
      ),
      w(
        'zh-b1-xuehui',
        '学会',
        'xuéhuì',
        'aprender (a hacer)',
        '我学会了开车。',
        'Aprendí a manejar.',
        ['verbs'],
        { acceptedTranslations: ['aprender'] },
      ),
      w(
        'zh-b1-ruanjian',
        '软件',
        'ruǎnjiàn',
        'programa, app',
        '这个软件很好用。',
        'Esta app es muy práctica.',
        ['technology'],
        { acceptedTranslations: ['programa', 'app', 'aplicación'], emoji: '📲' },
      ),
      w(
        'zh-b1-pingmu',
        '屏幕',
        'píngmù',
        'pantalla',
        '屏幕上什么都没有。',
        'En la pantalla no hay nada.',
        ['technology'],
        { emoji: '🖥️' },
      ),
      w(
        'zh-b1-dianchi',
        '电池',
        'diànchí',
        'batería',
        '手机的电池没电了。',
        'El celular se quedó sin batería.',
        ['technology'],
        { acceptedTranslations: ['pila'], emoji: '🔋' },
      ),
      w(
        'zh-b1-wangluo',
        '网络',
        'wǎngluò',
        'red, internet',
        '这儿没有网络。',
        'Aquí no hay internet.',
        ['technology'],
        { acceptedTranslations: ['red', 'internet', 'wifi'], emoji: '🌐' },
      ),
      w(
        'zh-b1-xinhao',
        '信号',
        'xìnhào',
        'señal',
        '这儿没有信号。',
        'Aquí no hay señal.',
        ['technology'],
        { emoji: '📶' },
      ),
      w(
        'zh-b1-liaotian',
        '聊天',
        'liáotiān',
        'chatear, charlar',
        '我在跟朋友聊天。',
        'Estoy chateando con amigos.',
        ['technology', 'people'],
        { acceptedTranslations: ['chatear', 'charlar', 'conversar'], emoji: '💬' },
      ),
      w(
        'zh-b1-weixin',
        '微信',
        'Wēixìn',
        'WeChat',
        '你有微信吗？',
        '¿Tienes WeChat?',
        ['technology'],
        { emoji: '📱' },
      ),
      w(
        'zh-b1-shejiao-meiti',
        '社交媒体',
        'shèjiāo méitǐ',
        'redes sociales',
        '他每天看社交媒体看三个小时。',
        'Pasa tres horas por día en redes sociales.',
        ['technology'],
        { acceptedTranslations: ['redes'] },
      ),
      w(
        'zh-b1-shanchu',
        '删除',
        'shānchú',
        'borrar',
        '我把那张照片删除了。',
        'Borré esa foto.',
        ['technology'],
        { acceptedTranslations: ['eliminar'], emoji: '🗑️' },
      ),
      w(
        'zh-b1-baocun',
        '保存',
        'bǎocún',
        'guardar',
        '请把文件保存在电脑里。',
        'Guarda el archivo en la computadora, por favor.',
        ['technology'],
        { acceptedTranslations: ['guardar un archivo'], emoji: '💾' },
      ),
      w(
        'zh-b1-lianjie',
        '链接',
        'liànjiē',
        'enlace',
        '我把链接发给你了。',
        'Ya te mandé el enlace.',
        ['technology'],
        { acceptedTranslations: ['link', 'vínculo'], emoji: '🔗' },
      ),
      w(
        'zh-b1-chulai',
        '出来',
        'chūlai',
        '(salir) hacia afuera (complemento)',
        '请把手机拿出来。',
        'Saquen el celular, por favor.',
        ['grammar'],
        { acceptedTranslations: ['hacia afuera', 'salir'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: '修好了吗？',
        objective: 'Decir cómo terminó una acción: arreglado, encontrado, aprendido.',
        intro: {
          explanation:
            'El complemento de resultado (lo viste en A2: 做完, 听懂, 写错) dice cómo termina la acción: verbo + resultado. 修好 (arreglar y que quede bien), 找到 (buscar y encontrar), 打开 (abrir, prender), 学会 (aprender a hacer algo), 弄坏 (romper: 弄 es «hacer, manipular» en general). Se niega con 没: 没找到, 没修好.',
          examples: [
            { target: '我的手机修好了。', base: 'Ya arreglaron mi celular.' },
            {
              target: '我找了一个小时，还没找到。',
              base: 'Busqué una hora y todavía no lo encontré.',
            },
          ],
        },
        takeaways: [
          'Dices cómo terminó una acción con verbo + resultado (修好, 找到).',
          'Niegas el resultado con 没: 没找到.',
        ],
        exercises: [
          ex.translationChoice(
            '找到',
            'encontrar',
            ['abrir', 'aprender (a hacer)', 'hacer, manipular'],
            ['zh-b1-zhaodao'],
            { id: 'zh.ex.58qge2272zwheo' },
          ),
          ex.matchPairs(
            [
              ['找到', 'encontrar'],
              ['打开', 'abrir'],
              ['学会', 'aprender (a hacer)'],
              ['弄', 'hacer, manipular'],
            ],
            ['zh-b1-zhaodao', 'zh-b1-dakai', 'zh-b1-xuehui', 'zh-b1-nong'],
            { id: 'zh.ex.lo87ljl0pbq2xm' },
          ),
          ex.fillBlank(
            '我找了一个小时，终于找___了。',
            'Busqué una hora y por fin lo encontré.',
            '到',
            ['开', '会', '懂'],
            ['zh-b1-zhaodao'],
            {
              id: 'zh.ex.vo8wq139mcp1fi',
              explanation: '找到: buscar y encontrar. El resultado 到 dice que lo lograste.',
            },
          ),
          ex.fillBlank(
            '我学___了开车。',
            'Ya aprendí a manejar.',
            '会',
            ['到', '开', '懂'],
            ['zh-b1-xuehui'],
            {
              id: 'zh.ex.fl2dnjxd2r0z3p',
              explanation: '学会: aprender a hacer algo (ya lo sabes hacer).',
            },
          ),
          tone('打开', 'dǎkāi', ['dákāi', 'dǎkài', 'dàkǎi'], ['zh-b1-dakai'], {
            id: 'zh.ex.gcct5hbd2kdn2t',
          }),
          ex.listenChoice(
            '我还没找到我的钥匙。',
            ['我已经找到我的钥匙了。', '我还没找到我的雨伞。', '我不想找我的钥匙。'],
            ['zh-b1-zhaodao'],
            { id: 'zh.ex.cr47t5cft6xvsx' },
          ),
          ex.orderWords('请 把 电脑 打开。', 'Prende la computadora, por favor.', ['zh-b1-dakai'], {
            id: 'zh.ex.lho9y6mjr45xy1',
          }),
          ex.fillBlank(
            '你是不是把电脑___坏了？',
            '¿No habrás roto la computadora?',
            '弄',
            ['听', '学', '找'],
            ['zh-b1-nong'],
            {
              id: 'zh.ex.k3ajp0ziccchkt',
              explanation:
                '弄坏: romper (sin decir cómo). 弄 es un verbo comodín: hacer, manipular.',
            },
          ),
          write(
            'No encontré mi celular.',
            'wǒ méi zhǎodào wǒ de shǒujī',
            '我没找到我的手机',
            ['zh-b1-zhaodao'],
            {
              id: 'zh.ex.pfcav1xvbsl1k2',
              accepted: [
                'wǒ méiyǒu zhǎodào wǒ de shǒujī',
                '我没有找到我的手机',
                'wǒ méi zhǎodào shǒujī',
                '我没找到手机',
              ],
            },
          ),
          reply(
            '你学会开车了吗？',
            'Responde que sí, que ya aprendiste.',
            'xuéhuì le',
            '学会了',
            ['zh-b1-xuehui'],
            {
              id: 'zh.ex.1wvkxyq0buv50p',
              accepted: [
                'wǒ xuéhuì le',
                '我学会了',
                'wǒ yǐjīng xuéhuì le',
                '我已经学会了',
                'wǒ xuéhuì kāichē le',
                '我学会开车了',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: '看见 · 听见',
        objective:
          'Distinguir mirar de ver y escuchar de oír; hablar de la pantalla, la batería y la señal.',
        intro: {
          explanation:
            '看 es mirar y 看见 ver (darte cuenta con los ojos); 听 es escuchar y 听见 oír. Con el complemento potencial: 看不见 (no se ve), 听不见 (no se oye). 屏幕 es la pantalla, 电池 la batería y 信号 la señal del celular.',
          examples: [
            { target: '我看了，可是没看见他。', base: 'Miré, pero no lo vi.' },
            {
              target: '这儿没有信号，我听不见你说什么。',
              base: 'Aquí no hay señal; no oigo lo que dices.',
            },
          ],
        },
        takeaways: [
          'Distingues 看 / 看见 y 听 / 听见.',
          'Explicas problemas de pantalla, batería y señal.',
        ],
        exercises: [
          ex.translationChoice(
            '信号',
            'señal',
            ['pantalla', 'batería', 'red, internet'],
            ['zh-b1-xinhao'],
            { id: 'zh.ex.7hjtjcngmqau2g' },
          ),
          ex.matchPairs(
            [
              ['看见', 'ver'],
              ['听见', 'oír'],
              ['屏幕', 'pantalla'],
              ['电池', 'batería'],
            ],
            ['zh-b1-kanjian', 'zh-b1-tingjian', 'zh-b1-pingmu', 'zh-b1-dianchi'],
            { id: 'zh.ex.773imebifnnn8n' },
          ),
          ex.fillBlank(
            '我看了，可是没看___他。',
            'Miré, pero no lo vi.',
            '见',
            ['开', '会', '好'],
            ['zh-b1-kanjian'],
            {
              id: 'zh.ex.c5fn47fktxakeh',
              explanation: '看 es mirar; 看见 es ver. 没看见: no lo vi.',
            },
          ),
          ex.fillBlank(
            '这儿没有___，我听不见你说什么。',
            'Aquí no hay señal; no oigo lo que dices.',
            '信号',
            ['屏幕', '学会', '打开'],
            ['zh-b1-xinhao', 'zh-b1-tingjian'],
            {
              id: 'zh.ex.z8zzuhpqqf98fw',
              skill: 'vocabulary',
              explanation: 'Sin señal (信号) no se oye bien una llamada.',
            },
          ),
          tone('电池', 'diànchí', ['diánchí', 'diànchī', 'diǎnchǐ'], ['zh-b1-dianchi'], {
            id: 'zh.ex.91o7hzm0drun07',
          }),
          ex.listenChoice(
            '我听见有人叫我的名字。',
            ['我看见有人叫我的名字。', '我没听见有人叫我的名字。', '我听见有人叫你的名字。'],
            ['zh-b1-tingjian'],
            { id: 'zh.ex.y3arvis5vtwofv' },
          ),
          ex.orderWords(
            '手机 的 电池 没 电 了。',
            'El celular se quedó sin batería.',
            ['zh-b1-dianchi'],
            { id: 'zh.ex.ut3g65qcrjz1lj' },
          ),
          ex.translationChoice('屏幕', 'pantalla', ['señal', 'batería', 'ver'], ['zh-b1-pingmu'], {
            id: 'zh.ex.1sr08p7o2b7azl',
          }),
          write('No te oigo.', 'wǒ tīng bu jiàn nǐ', '我听不见你', ['zh-b1-tingjian'], {
            id: 'zh.ex.feu2bhk30q1pd6',
            accepted: ['wǒ tīng bu jiàn', '我听不见', 'tīng bu jiàn', '听不见'],
          }),
          reply(
            '你看见我的手机了吗？',
            'Responde que no lo viste.',
            'méi kànjiàn',
            '没看见',
            ['zh-b1-kanjian'],
            {
              id: 'zh.ex.9xh6y16a387yfd',
              accepted: [
                'wǒ méi kànjiàn',
                '我没看见',
                'méiyǒu',
                '没有',
                'wǒ méiyǒu kànjiàn',
                '我没有看见',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: '拿出来 · 发过去',
        objective: 'Decir hacia dónde va algo con los complementos de dirección.',
        intro: {
          explanation:
            'Complemento de dirección compuesto: verbo + 进 / 出 / 上 / 下 / 回 / 过 + 来 o 去. 来 si el movimiento viene hacia quien habla, 去 si se aleja: 拿出来 (sacar), 放进去 (meter), 走过来 (acercarse), 发过去 (mandar para allá). Con 把: 把手机拿出来. 来 y 去 suenan átonos (ná chulai). 软件 es la app o programa, 网络 la red o internet y 链接 el enlace.',
          examples: [
            { target: '请把手机拿出来。', base: 'Saquen el celular, por favor.' },
            { target: '把钥匙放进去吧。', base: 'Mete la llave.' },
          ],
        },
        takeaways: [
          'Usas verbo + 出来 / 进去 / 过来 / 过去.',
          'Hablas de apps, internet y enlaces.',
        ],
        exercises: [
          ex.translationChoice(
            '软件',
            'programa, app',
            ['red, internet', 'enlace', 'pantalla'],
            ['zh-b1-ruanjian'],
            { id: 'zh.ex.frd2dmd2ryb24a' },
          ),
          ex.fillBlank(
            '请把手机拿___。',
            'Saquen el celular, por favor.',
            '出来',
            ['会', '见', '懂'],
            ['zh-b1-chulai', 'zh-b1-na'],
            {
              id: 'zh.ex.2kdmxk5d52cpu3',
              explanation: '拿出来: sacar (hacia afuera y hacia quien habla).',
            },
          ),
          ex.fillBlank(
            '我把链接发___了，你看看。',
            'Ya te mandé el enlace; fíjate.',
            '过去',
            ['会', '懂', '开'],
            ['zh-b1-lianjie'],
            {
              id: 'zh.ex.ycfeuzooprooev',
              explanation: '发过去: mandar para allá (hacia la otra persona).',
            },
          ),
          ex.fillBlank(
            '这儿没有___，我打不开链接。',
            'Aquí no hay internet; no puedo abrir el enlace.',
            '网络',
            ['学会', '出来', '看见'],
            ['zh-b1-wangluo'],
            {
              id: 'zh.ex.b0wqcvxq3460jb',
              skill: 'vocabulary',
              explanation: 'Para abrir un enlace hace falta 网络 (internet).',
            },
          ),
          tone('软件', 'ruǎnjiàn', ['ruānjiàn', 'ruǎnjiān', 'ruànjiǎn'], ['zh-b1-ruanjian'], {
            id: 'zh.ex.z8rcpn5s6gfhkd',
          }),
          ex.listenChoice(
            '他走过来了。',
            ['他走过去了。', '他走出来了。', '他没走过来。'],
            ['zh-b1-chulai'],
            { id: 'zh.ex.1ads5z6ubu8w5w' },
          ),
          question(
            'zh.ex.582bkij2qfnrm3',
            SOPORTE,
            '¿Qué problema tiene la computadora de Mark?',
            'No se ve nada en la pantalla',
            ['No tiene batería', 'No tiene internet', 'No se oye nada'],
            ['zh-b1-pingmu'],
            'Mark dice 屏幕上什么都看不见, y que la batería sí tiene carga (电池有电).',
          ),
          question(
            'zh.ex.ehsi55ryd1jytg',
            SOPORTE,
            '¿Qué cree Liu Yang que causó el problema?',
            'Una app nueva que Mark descargó',
            ['Que Mark la golpeó', 'Que la batería está vieja', 'Que no hay señal'],
            ['zh-b1-ruanjian'],
            'Mark cuenta 我就下载了一个新软件, y Liu Yang responde 可能是那个软件的问题.',
          ),
          write(
            'Te mando el enlace.',
            'wǒ bǎ liànjiē fā gěi nǐ',
            '我把链接发给你',
            ['zh-b1-lianjie'],
            {
              id: 'zh.ex.r87n65py1c8ih5',
              accepted: [
                'wǒ gěi nǐ fā liànjiē',
                '我给你发链接',
                'wǒ bǎ liànjiē fā guòqu',
                '我把链接发过去',
              ],
            },
          ),
          reply(
            '你的手机能上网吗？',
            'Responde que no, que no hay internet (没有网络).',
            'méiyǒu wǎngluò',
            '没有网络',
            ['zh-b1-wangluo'],
            {
              id: 'zh.ex.9zwdk2rluj8he9',
              accepted: [
                'bù néng, méiyǒu wǎngluò',
                '不能，没有网络',
                'bù néng',
                '不能',
                'zhèr méiyǒu wǎngluò',
                '这儿没有网络',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: '微信和社交媒体',
        objective: 'Hablar de cómo usas WeChat y las redes sociales.',
        intro: {
          explanation:
            'En China casi todos usan 微信 (WeChat) para chatear, pagar y mandar fotos. 聊天 es charlar o chatear: 跟朋友聊天, 在微信上聊天. 社交媒体 son las redes sociales. Para contar cuánto tiempo pasas en algo: 看社交媒体看三个小时 (el verbo se repite, como en U2).',
          examples: [
            { target: '我在跟朋友用微信聊天。', base: 'Estoy chateando con amigos por WeChat.' },
            {
              target: '你每天看社交媒体看几个小时？',
              base: '¿Cuántas horas por día pasas en redes sociales?',
            },
          ],
        },
        takeaways: [
          'Cuentas con quién chateas y por dónde (用微信聊天).',
          'Dices cuánto tiempo pasas en redes sociales.',
        ],
        exercises: [
          ex.translationChoice(
            '聊天',
            'chatear, charlar',
            ['redes sociales', 'WeChat', 'enlace'],
            ['zh-b1-liaotian'],
            { id: 'zh.ex.mq66qrpjkzoj75' },
          ),
          ex.fillBlank(
            '我在跟朋友用___聊天。',
            'Estoy chateando con amigos por WeChat.',
            '微信',
            ['屏幕', '电池', '链接'],
            ['zh-b1-weixin'],
            {
              id: 'zh.ex.y7b0nxqczo1cb1',
              skill: 'vocabulary',
              explanation: '用微信聊天: chatear por WeChat.',
            },
          ),
          ex.fillBlank(
            '你每天看___看几个小时？',
            '¿Cuántas horas por día pasas en redes sociales?',
            '社交媒体',
            ['信号', '电池', '聊天'],
            ['zh-b1-shejiao-meiti'],
            {
              id: 'zh.ex.zlgby9z13oxxmx',
              skill: 'vocabulary',
              explanation: '看社交媒体: mirar las redes sociales.',
            },
          ),
          tone('聊天', 'liáotiān', ['liàotiān', 'liáotián', 'liǎotiàn'], ['zh-b1-liaotian'], {
            id: 'zh.ex.hso6ut69jfd5ca',
          }),
          ex.listenChoice(
            '你有微信吗？',
            ['你有手机吗？', '你没有微信吗？', '你用微信吗？'],
            ['zh-b1-weixin'],
            { id: 'zh.ex.pl41ai9ihyk4x8' },
          ),
          question(
            'zh.ex.z6tpa6opurekj3',
            RESENA,
            '¿Desde hace cuánto usa la app quien escribe la reseña?',
            'Desde hace medio año',
            ['Desde hace diez minutos', 'Desde hace un año', 'Recién empezó'],
            ['zh-b1-ruanjian'],
            'La reseña empieza con 我用这个软件学中文学了半年了.',
          ),
          question(
            'zh.ex.c6q537yud3c8bf',
            RESENA,
            '¿Cuál es el problema de la app?',
            'No funciona sin internet',
            ['Es muy cara', 'Sólo tiene videos', 'No tiene amigos chinos'],
            ['zh-b1-wangluo'],
            'La reseña dice 可是没有网络的时候，不能用.',
          ),
          ex.matchPairs(
            [
              ['微信', 'WeChat'],
              ['社交媒体', 'redes sociales'],
              ['聊天', 'chatear, charlar'],
              ['链接', 'enlace'],
            ],
            ['zh-b1-weixin', 'zh-b1-shejiao-meiti', 'zh-b1-liaotian', 'zh-b1-lianjie'],
            { id: 'zh.ex.d2emsj9v27n966' },
          ),
          write(
            'Chateo con mis amigos por WeChat.',
            'wǒ yòng Wēixìn gēn péngyou liáotiān',
            '我用微信跟朋友聊天',
            ['zh-b1-weixin', 'zh-b1-liaotian'],
            {
              id: 'zh.ex.sb3hyo9nnwtj5g',
              accepted: [
                'wǒ gēn péngyou yòng Wēixìn liáotiān',
                '我跟朋友用微信聊天',
                'wǒ zài Wēixìn shang gēn péngyou liáotiān',
                '我在微信上跟朋友聊天',
              ],
            },
          ),
          reply(
            '你每天看社交媒体吗？',
            'Responde que sí, una hora por día (每天一个小时).',
            'wǒ měitiān kàn yí ge xiǎoshí',
            '我每天看一个小时',
            ['zh-b1-shejiao-meiti'],
            {
              id: 'zh.ex.44xa0pgh38u2cd',
              accepted: [
                'měitiān yí ge xiǎoshí',
                '每天一个小时',
                'wǒ měitiān dōu kàn',
                '我每天都看',
                'wǒ měitiān kàn shèjiāo méitǐ',
                '我每天看社交媒体',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: '删除和保存',
        objective: 'Explicar qué hiciste con tus archivos y seguir instrucciones.',
        intro: {
          explanation:
            '删除 es borrar y 保存 guardar (un archivo, una foto). Con 把 dices qué hiciste con cada cosa: 我把那张照片删除了, 请把文件保存在电脑里. Recuerda el orden: 把 + objeto + verbo + resultado o lugar.',
          examples: [
            { target: '我把那张照片删除了。', base: 'Borré esa foto.' },
            {
              target: '请把文件保存在电脑里。',
              base: 'Guarda el archivo en la computadora, por favor.',
            },
          ],
        },
        takeaways: [
          'Dices qué borraste o guardaste con 把.',
          'Entiendes instrucciones para usar una app.',
        ],
        exercises: [
          ex.translationChoice(
            '删除',
            'borrar',
            ['guardar', 'abrir', 'encontrar'],
            ['zh-b1-shanchu'],
            { id: 'zh.ex.xeut46nyiveem2' },
          ),
          ex.fillBlank(
            '请把文件___在电脑里。',
            'Guarda el archivo en la computadora, por favor.',
            '保存',
            ['删除', '聊天', '打开'],
            ['zh-b1-baocun'],
            {
              id: 'zh.ex.pg9hrhoc0lrxeq',
              explanation: '保存在 + lugar: guardar algo en un lugar.',
            },
          ),
          tone('保存', 'bǎocún', ['bàocún', 'bǎocūn', 'báocǔn'], ['zh-b1-baocun'], {
            id: 'zh.ex.6b8evmfo8a6o4r',
          }),
          ex.listenChoice(
            '我把那张照片删除了。',
            ['我把那张照片保存了。', '我没把那张照片删除。', '我把那个视频删除了。'],
            ['zh-b1-shanchu'],
            { id: 'zh.ex.27fszysr4rscpd' },
          ),
          question(
            'zh.ex.uqv64fd9q47ln2',
            HERMANOS,
            '¿Qué hace el hermano de Xiaoyu mientras comen?',
            'Chatea con amigos por WeChat',
            ['Mira una película', 'Hace la tarea', 'Juega con la computadora'],
            ['zh-b1-weixin'],
            'Él dice 我在跟朋友用微信聊天.',
          ),
          question(
            'zh.ex.50ds4p1wcusiaz',
            HERMANOS,
            '¿Qué le propone Xiaoyu al final?',
            'Que chatee después de estudiar',
            ['Que borre WeChat', 'Que le preste el celular', 'Que no estudie hoy'],
            ['zh-b1-liaotian'],
            'Xiaoyu le dice 那你学习以后再聊天吧.',
          ),
          question(
            'zh.ex.jygfgucnim3yj2',
            INSTRUCCIONES,
            '¿Qué hay que hacer primero?',
            'Prender la computadora y ver si hay señal de internet',
            ['Sacar una foto', 'Buscar el nombre del amigo', 'Apagar la computadora'],
            ['zh-b1-xinhao'],
            'El primer paso es 先把电脑打开，看看网络有没有信号.',
          ),
          question(
            'zh.ex.tcyi05tpwql3m1',
            INSTRUCCIONES,
            '¿Dónde quedan las fotos que sacas en la videollamada?',
            'Se guardan en la computadora',
            ['Se borran solas', 'Se mandan al amigo', 'Quedan en el celular'],
            ['zh-b1-baocun'],
            'El último paso dice 照片会保存在电脑里.',
          ),
          write(
            'Borré esa foto.',
            'wǒ bǎ nà zhāng zhàopiàn shānchú le',
            '我把那张照片删除了',
            ['zh-b1-shanchu'],
            { id: 'zh.ex.299eg9mmc9umih' },
          ),
          reply(
            '你把照片保存了吗？',
            'Responde que sí, que ya la guardaste.',
            'bǎocún le',
            '保存了',
            ['zh-b1-baocun'],
            {
              id: 'zh.ex.qj17bqavv36mjd',
              accepted: [
                'wǒ bǎocún le',
                '我保存了',
                'wǒ yǐjīng bǎocún le',
                '我已经保存了',
                'wǒ bǎ zhàopiàn bǎocún le',
                '我把照片保存了',
              ],
            },
          ),
        ],
      },
    ],
  },
};

/** Tareas de escritura de la unidad (docs/ZH_B1.md): la guiada y la libre del final de U8. */
export const ZH_B1_U08_WRITING: readonly WritingTaskDef[] = [
  {
    ...b1,
    id: 'zh.b1.wt.ruanjian',
    kind: 'guided',
    codes: [],
    lesson: 'zh-b1-u08-l05',
    title: 'Recomienda una app',
    instructions: `Recomienda una app que uses: para qué sirve, cómo se usa, qué aprendiste o conseguiste con ella (学会, 找到…) y qué problema tiene. ${howTo}`,
    prompts: [
      '你常常用什么软件？ (Nǐ chángcháng yòng shénme ruǎnjiàn?)',
      '你学会了什么？ (Nǐ xuéhuì le shénme?)',
    ],
    requirements: [
      pattern('app', 'Hablas de la app (软件)', [['软件', 'ruǎnjiàn']]),
      pattern('result', 'Usas un complemento de resultado (学会, 找到, 打开, 修好…)', [
        ['学会', 'xuéhuì'],
        ['找到', 'zhǎodào'],
        ['打开', 'dǎkāi'],
        ['修好', 'xiū hǎo'],
      ]),
      ...common(4),
    ],
    model:
      '我觉得这个软件很好。我用这个软件学中文学了一年了。打开软件，每天学十分钟就可以。我学会了很多新的字，也可以跟中国朋友聊天。要是你也想学中文，我把链接发给你！',
    modelReading:
      'Wǒ juéde zhège ruǎnjiàn hěn hǎo. Wǒ yòng zhège ruǎnjiàn xué Zhōngwén xué le yì nián le. Dǎkāi ruǎnjiàn, měitiān xué shí fēnzhōng jiù kěyǐ. Wǒ xuéhuì le hěn duō xīn de zì, yě kěyǐ gēn Zhōngguó péngyou liáotiān. Yàoshi nǐ yě xiǎng xué Zhōngwén, wǒ bǎ liànjiē fā gěi nǐ!',
    checklist: [
      'Digo qué app es y para qué la uso.',
      'Uso un complemento de resultado (学会, 找到, 打开).',
      'Termino con una recomendación.',
    ],
  },
  {
    ...b1,
    id: 'zh.b1.wt.keji-shenghuo',
    kind: 'free',
    codes: [],
    lesson: 'zh-b1-u08-final',
    title: 'La tecnología en tu vida',
    instructions: `Cuenta cómo usas la tecnología en un día normal (celular, computadora, WeChat, redes sociales) y qué opinas: ¿te ayuda o la usas demasiado? ${howTo}`,
    prompts: ['你每天怎么用手机？', '你觉得怎么样？'],
    requirements: [
      pattern(
        'tech',
        'Pista: usa palabras de tecnología (手机, 微信, 软件, 网络)',
        [
          ['手机', 'shǒujī'],
          ['微信', 'Wēixìn'],
          ['软件', 'ruǎnjiàn'],
          ['网络', 'wǎngluò'],
        ],
        true,
      ),
      pattern(
        'opinion',
        'Pista: da tu opinión (我觉得, 但是)',
        [
          ['觉得', 'juéde'],
          ['但是', 'dànshì'],
        ],
        true,
      ),
      ...common(4, true),
    ],
    model:
      '我每天都用手机。早上我用微信跟家人聊天。上班的时候，我用电脑写报告，把文件发给同事。晚上我常常看社交媒体，有的时候看两个小时。我觉得手机很方便，但是用得太多，眼睛会很累。',
    modelReading:
      'Wǒ měitiān dōu yòng shǒujī. Zǎoshang wǒ yòng Wēixìn gēn jiārén liáotiān. Shàngbān de shíhou, wǒ yòng diànnǎo xiě bàogào, bǎ wénjiàn fā gěi tóngshì. Wǎnshang wǒ chángcháng kàn shèjiāo méitǐ, yǒu de shíhou kàn liǎng ge xiǎoshí. Wǒ juéde shǒujī hěn fāngbiàn, dànshì yòng de tài duō, yǎnjing huì hěn lèi.',
    checklist: [
      'Cuento cómo uso la tecnología durante el día.',
      'Doy mi opinión con 我觉得.',
      'Digo una ventaja y un problema.',
    ],
  },
];
