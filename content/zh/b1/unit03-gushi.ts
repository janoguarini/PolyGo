import type { WritingTaskDef } from '../../../shared/writing';
import type { ZhUnitDef } from '../../zh-course';
import { dialogue, ex, question, reading, reply, tone, w, write, ZH_B1_RATE } from '../helpers';
import { b1, common, howTo, pattern } from './writing-helpers';

/**
 * Chino B1 U3 «Anécdotas» (docs/ZH_B1.md §3): contar en orden con …的时候, 突然, 后来, 终于, 结果 y 原来;
 * emociones del relato (害怕, 吓了一跳, 哭, 尴尬); 了 (lo que pasó), 过 (experiencia) y 着 (el fondo) juntos.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const METRO = dialogue(
  'zh.stim.b1-u3-ditie',
  'Mark le cuenta a Zhao Jing lo que le pasó en el metro de Pekín.',
  [
    ['赵静', '马克，你怎么了？'],
    ['马克', '今天早上发生了一件很尴尬的事。'],
    ['赵静', '什么事？'],
    ['马克', '我坐地铁去公司，在地铁上一直看着手机。突然，我发现我的包不在了！'],
    ['赵静', '你当时害怕吗？'],
    ['马克', '特别害怕！我问旁边的人：“你看到我的包了吗？”'],
    ['赵静', '后来呢？'],
    ['马克', '原来包在我的椅子下面！旁边的人都看着我笑。'],
    ['赵静', '太尴尬了！'],
  ],
  ZH_B1_RATE,
);

const MENSAJE = reading(
  'zh.stim.b1-u3-yaoshi',
  'message',
  'Lin Xiaoyu les escribe a sus amigos lo que le pasó ayer.',
  [
    '昨天的事太糟糕了！',
    '下午下雨了，可是我没带雨伞。',
    '我跑回家，到了门口，发现钥匙也不在包里。',
    '我在门口等了一个小时。',
    '结果邻居回来了。原来早上我把钥匙给他了，可是我忘了！',
    '下次我一定记得！',
  ],
  { from: '林小雨' },
);

const MILU = dialogue(
  'zh.stim.b1-u3-milu',
  'Anna y Wang Ming recuerdan la primera vez que ella fue a Pekín.',
  [
    ['安娜', '王明，你记得我第一次来北京的时候吗？'],
    ['王明', '记得！那天你迷路了。'],
    ['安娜', '对。我下了地铁，可是不知道往哪儿走。'],
    ['王明', '后来呢？'],
    ['安娜', '我问了很多人，走了两个小时。'],
    ['王明', '结果呢？'],
    ['安娜', '结果我终于到了你家，可是你不在家！'],
  ],
  ZH_B1_RATE,
);

const SUSTO = dialogue(
  'zh.stim.b1-u3-xia',
  'Dos colegas, Li Hua y Zhang Li, recuerdan un susto.',
  [
    ['李华', '张丽，你记得上个星期五晚上的事吗？'],
    ['张丽', '记得，我们在公司工作到十点。'],
    ['李华', '对。我一个人走路回家的时候，突然后面有人叫我的名字。'],
    ['张丽', '你害怕吗？'],
    ['李华', '特别害怕！我吓了一跳。'],
    ['张丽', '是谁？'],
    ['李华', '原来是我们的经理！他也走路回家。'],
    ['张丽', '太好笑了！'],
  ],
  ZH_B1_RATE,
);

const BODA = reading(
  'zh.stim.b1-u3-jiehun',
  'post',
  'Zhao Jing cuenta la boda de su hermana en el pueblo de la familia.',
  [
    '去年十月，我姐姐在老家结婚了。',
    '那天早上，大家都很忙。',
    '突然，我妈妈哭了。我当时很害怕，问她怎么了。',
    '原来她太高兴了！',
    '后来，我们一起吃饭，一起唱歌，一起跳舞。',
    '这个故事我一直记得。',
  ],
  { title: '我姐姐结婚了', from: '赵静' },
);

export const ZH_B1_U03: ZhUnitDef = {
  names: [],
  support: ['事', '带', '发现', '天', '下面'],
  unit: {
    position: 3,
    title: 'Anécdotas',
    titleEn: '故事 Stories',
    description:
      'Cuenta una anécdota en orden con 突然, 后来, 终于, 结果 y 原来, y di cómo te sentiste (害怕, 尴尬, 吓了一跳).',
    emoji: '😅',
    objective:
      'Puedes contar una anécdota en orden, describir la escena y lo que sentiste, y reaccionar a la historia de otra persona.',
    grammar: {
      title: '…的时候 · 突然 · 后来 · 终于 · 结果 · 原来',
      explanation:
        'Una anécdota suele empezar con la escena: 那天…, …的时候 o 正在…的时候 (estábamos haciendo algo cuando…). Lo inesperado entra con 突然 (de repente). Para seguir: 后来 (después, más tarde: sólo en relatos del pasado), 终于 (por fin, después de esperar o de esforzarse), 结果 (al final, como resultado, muchas veces inesperado). 原来 es «resulta que…»: cuando descubres lo que de verdad pasaba. En el relato conviven 了 (lo que pasó), 过 (una experiencia anterior) y 着 (el fondo: 他看着我笑).',
      examples: [
        {
          target: '我们正在吃饭的时候，突然下雨了。',
          base: 'Estábamos comiendo cuando de repente empezó a llover.',
        },
        {
          target: '我们等了两个小时，飞机终于来了。',
          base: 'Esperamos dos horas y por fin llegó el avión.',
        },
        {
          target: '我找了一个小时，原来钥匙在包里！',
          base: 'Busqué una hora y resulta que la llave estaba en la mochila.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U3), sin revisión nativa. Revisar: (1) 后来 (sólo pasado) frente a 然后 (A2); el ejercicio de escucha los contrasta; (2) 结果 como conector («al final, resultó que») y como sustantivo, que no se practica; (3) 原来 sólo como «resulta que»; el sentido «al principio, antes» se menciona; (4) 吓了我一跳 / 我吓了一跳 (一跳 con 一 en segundo tono); (5) apoyo: 事, 带, 发现, 天 (那天); (6) 尴尬 como adjetivo («太尴尬了»); (7) en METRO y BODA se usan 看着我笑 y 当时很害怕.',
    },
    words: [
      w(
        'zh-b1-gushi',
        '故事',
        'gùshi',
        'historia, cuento',
        '这个故事很有意思。',
        'Esta historia es muy interesante.',
        ['stories'],
        { acceptedTranslations: ['historia', 'cuento', 'anécdota'], emoji: '📖' },
      ),
      w(
        'zh-b1-turan',
        '突然',
        'tūrán',
        'de repente',
        '突然下雨了。',
        'De repente empezó a llover.',
        ['stories'],
        { acceptedTranslations: ['de pronto', 'repentinamente'] },
      ),
      w(
        'zh-b1-houlai',
        '后来',
        'hòulái',
        'después, más tarde',
        '我迷路了，后来问了一个人。',
        'Me perdí; después le pregunté a alguien.',
        ['stories', 'time'],
        { acceptedTranslations: ['después', 'más tarde', 'luego'] },
      ),
      w(
        'zh-b1-zhongyu',
        '终于',
        'zhōngyú',
        'por fin',
        '我们终于到了！',
        '¡Por fin llegamos!',
        ['stories'],
        { acceptedTranslations: ['finalmente', 'al fin'] },
      ),
      w(
        'zh-b1-jieguo',
        '结果',
        'jiéguǒ',
        'al final, como resultado',
        '我等了他两个小时，结果他没来。',
        'Lo esperé dos horas y al final no vino.',
        ['stories'],
        { acceptedTranslations: ['al final', 'resultado'] },
      ),
      w(
        'zh-b1-yuanlai',
        '原来',
        'yuánlái',
        'resulta que',
        '原来他是我的邻居！',
        '¡Resulta que es mi vecino!',
        ['stories'],
        { acceptedTranslations: ['así que', 'en realidad'] },
      ),
      w(
        'zh-b1-fasheng',
        '发生',
        'fāshēng',
        'pasar, ocurrir',
        '昨天发生了什么事？',
        '¿Qué pasó ayer?',
        ['stories'],
        { acceptedTranslations: ['pasar', 'ocurrir', 'suceder'] },
      ),
      w(
        'zh-b1-jide',
        '记得',
        'jìde',
        'recordar',
        '我记得那个故事。',
        'Recuerdo esa historia.',
        ['stories'],
        { acceptedTranslations: ['acordarse'] },
      ),
      w(
        'zh-b1-haipa',
        '害怕',
        'hàipà',
        'tener miedo',
        '我害怕狗。',
        'Les tengo miedo a los perros.',
        ['feelings'],
        { acceptedTranslations: ['miedo', 'temer'], emoji: '😨' },
      ),
      w('zh-b1-xia', '吓', 'xià', 'asustar', '你吓了我一跳！', '¡Me asustaste!', ['feelings'], {
        emoji: '😱',
      }),
      w(
        'zh-b1-ganga',
        '尴尬',
        'gāngà',
        'incómodo, vergonzoso',
        '大家都看着我，我觉得很尴尬。',
        'Todos me miraban; me sentí muy incómodo.',
        ['feelings'],
        { acceptedTranslations: ['incómodo', 'vergonzoso', 'violento'], emoji: '😬' },
      ),
      w('zh-b1-ku', '哭', 'kū', 'llorar', '孩子哭了。', 'El niño se puso a llorar.', ['feelings'], {
        emoji: '😢',
      }),
      w(
        'zh-b1-milu',
        '迷路',
        'mílù',
        'perderse',
        '我在北京迷路了。',
        'Me perdí en Pekín.',
        ['travel'],
        { acceptedTranslations: ['perderse en el camino'] },
      ),
      w(
        'zh-b1-yaoshi',
        '钥匙',
        'yàoshi',
        'llave',
        '我的钥匙在包里。',
        'Mi llave está en la mochila.',
        ['objects'],
        { acceptedTranslations: ['llaves'], emoji: '🔑' },
      ),
      w(
        'zh-b1-yusan',
        '雨伞',
        'yǔsǎn',
        'paraguas',
        '下雨了，你带雨伞了吗？',
        'Está lloviendo, ¿trajiste paraguas?',
        ['objects'],
        { emoji: '☂️' },
      ),
      w(
        'zh-b1-dangshi',
        '当时',
        'dāngshí',
        'en ese momento',
        '当时我很害怕。',
        'En ese momento tenía mucho miedo.',
        ['stories', 'time'],
        { acceptedTranslations: ['en aquel momento', 'entonces'] },
      ),
      w(
        'zh-b1-zaogao',
        '糟糕',
        'zāogāo',
        '¡qué mal!, terrible',
        '糟糕！我没带钥匙。',
        '¡Qué mal! No traje la llave.',
        ['feelings'],
        { acceptedTranslations: ['terrible', 'qué mal', 'qué desastre'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: '那天发生了什么？',
        objective: 'Empezar una anécdota: la escena y lo que pasó de repente.',
        intro: {
          explanation:
            'Una anécdota empieza con la escena: 那天…, …的时候, 正在…的时候. Lo inesperado entra con 突然 (de repente): 我们正在吃饭的时候，突然下雨了. 发生 es pasar, ocurrir: 发生了什么事？ 当时 es «en ese momento» (siempre en el pasado) y 记得 recordar: 我记得那天….',
          examples: [
            { target: '那天发生了一件很有意思的事。', base: 'Ese día pasó algo muy curioso.' },
            {
              target: '我们正在吃饭的时候，突然下雨了。',
              base: 'Estábamos comiendo cuando de repente empezó a llover.',
            },
          ],
        },
        takeaways: [
          'Presentas la escena con …的时候 y lo inesperado con 突然.',
          'Preguntas qué pasó con 发生了什么事？',
        ],
        exercises: [
          ex.translationChoice(
            '突然',
            'de repente',
            ['después, más tarde', 'por fin', 'en ese momento'],
            ['zh-b1-turan'],
            { id: 'zh.ex.o4dedp921hl7g4' },
          ),
          ex.matchPairs(
            [
              ['故事', 'historia, cuento'],
              ['发生', 'pasar, ocurrir'],
              ['当时', 'en ese momento'],
              ['记得', 'recordar'],
            ],
            ['zh-b1-gushi', 'zh-b1-fasheng', 'zh-b1-dangshi', 'zh-b1-jide'],
            { id: 'zh.ex.2vk1xvglp1i8k9' },
          ),
          ex.fillBlank(
            '昨天发生了什么___？',
            '¿Qué pasó ayer?',
            '事',
            ['人', '地方', '时间'],
            ['zh-b1-fasheng'],
            {
              id: 'zh.ex.azpezv8nfw4xqu',
              explanation: '发生了什么事？ es la pregunta de siempre: ¿qué pasó?',
            },
          ),
          ex.fillBlank(
            '我们正在吃饭的时候，___下雨了。',
            'Estábamos comiendo cuando de repente empezó a llover.',
            '突然',
            ['当时', '记得', '故事'],
            ['zh-b1-turan'],
            {
              id: 'zh.ex.mbxztmt3qfrvys',
              explanation: '突然 introduce lo inesperado que interrumpe la escena.',
            },
          ),
          tone('突然', 'tūrán', ['túrán', 'tūràn', 'tǔrán'], ['zh-b1-turan'], {
            id: 'zh.ex.ao1kb0vo2929lk',
          }),
          ex.listenChoice(
            '我记得那个故事。',
            ['我忘了那个故事。', '我记得那个地方。', '我喜欢那个故事。'],
            ['zh-b1-jide', 'zh-b1-gushi'],
            { id: 'zh.ex.tf1ea0lihtgg69' },
          ),
          ex.orderWords(
            '当时 我 很 高兴。',
            'En ese momento yo estaba muy contento.',
            ['zh-b1-dangshi'],
            { id: 'zh.ex.ijp7kgazs3w3vc' },
          ),
          write('¿Qué pasó?', 'fāshēng le shénme shì', '发生了什么事', ['zh-b1-fasheng'], {
            id: 'zh.ex.u7t0qhthd3t2w7',
            accepted: ['fāshēng shénme shì le', '发生什么事了'],
          }),
          reply(
            '你记得你的小学老师吗？',
            'Responde que sí, que lo recuerdas (记得).',
            'jìde',
            '记得',
            ['zh-b1-jide'],
            {
              id: 'zh.ex.u6o9strj3v23a2',
              accepted: [
                'wǒ jìde',
                '我记得',
                'jìde, wǒ jìde',
                '记得，我记得',
                'wǒ jìde tā',
                '我记得他',
                'wǒ jìde tā',
                '我记得她',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: '后来…终于…',
        objective: 'Seguir el relato en orden hasta el final.',
        intro: {
          explanation:
            'Para avanzar en el relato: 后来 (después, más tarde; sólo para el pasado, a diferencia de 然后), 终于 (por fin, después de esperar o de esforzarte) y 结果 (al final, como resultado; muchas veces algo inesperado). 迷路 es perderse: 我迷路了.',
          examples: [
            {
              target: '我迷路了，后来问了一个人。',
              base: 'Me perdí; después le pregunté a alguien.',
            },
            {
              target: '我们等了两个小时，飞机终于来了。',
              base: 'Esperamos dos horas y por fin llegó el avión.',
            },
          ],
        },
        takeaways: [
          'Ordenas el relato con 后来, 终于 y 结果.',
          'Cuentas que te perdiste con 迷路.',
        ],
        exercises: [
          ex.translationChoice(
            '终于',
            'por fin',
            ['de repente', 'al final, como resultado', 'después, más tarde'],
            ['zh-b1-zhongyu'],
            { id: 'zh.ex.3gki59y0g93eka' },
          ),
          ex.fillBlank(
            '我们等了两个小时，飞机___来了。',
            'Esperamos dos horas y por fin llegó el avión.',
            '终于',
            ['故事', '当时', '记得'],
            ['zh-b1-zhongyu'],
            {
              id: 'zh.ex.tw6983sdxq2j27',
              explanation: 'Después de esperar, 终于: por fin.',
            },
          ),
          ex.fillBlank(
            '我在北京___了，不知道往哪儿走。',
            'Me perdí en Pekín y no sabía hacia dónde ir.',
            '迷路',
            ['发生', '记得', '结果'],
            ['zh-b1-milu'],
            {
              id: 'zh.ex.7c2mdo39n624qu',
              skill: 'vocabulary',
              explanation: '迷路了: me perdí.',
            },
          ),
          tone('迷路', 'mílù', ['mìlù', 'mílú', 'mǐlū'], ['zh-b1-milu'], {
            id: 'zh.ex.igvid044dsworg',
          }),
          ex.listenChoice(
            '后来我们去吃饭了。',
            ['然后我们去吃饭了。', '后来我们去睡觉了。', '后来我们没去吃饭。'],
            ['zh-b1-houlai'],
            { id: 'zh.ex.gtkysq518hf6lx' },
          ),
          ex.matchPairs(
            [
              ['后来', 'después, más tarde'],
              ['终于', 'por fin'],
              ['结果', 'al final, como resultado'],
              ['迷路', 'perderse'],
            ],
            ['zh-b1-houlai', 'zh-b1-zhongyu', 'zh-b1-jieguo', 'zh-b1-milu'],
            { id: 'zh.ex.vnicdy53um9mjd' },
          ),
          question(
            'zh.ex.8ftekpvulliysz',
            MILU,
            '¿Qué le pasó a Anna la primera vez que fue a Pekín?',
            'Se perdió y caminó dos horas',
            ['Perdió el pasaporte', 'Llegó tarde al aeropuerto', 'Se quedó en el metro'],
            ['zh-b1-milu'],
            'Wang Ming recuerda 那天你迷路了, y Anna cuenta 我问了很多人，走了两个小时.',
          ),
          question(
            'zh.ex.liwqndxm54hovr',
            MILU,
            '¿Cómo terminó la historia?',
            'Por fin llegó a la casa de Wang Ming, pero él no estaba',
            [
              'Volvió al metro y se fue al hotel',
              'Wang Ming la fue a buscar',
              'Tomó un taxi al aeropuerto',
            ],
            ['zh-b1-jieguo'],
            'Anna dice 结果我终于到了你家，可是你不在家！',
          ),
          write('Por fin llegamos.', 'wǒmen zhōngyú dào le', '我们终于到了', ['zh-b1-zhongyu'], {
            id: 'zh.ex.lxx81t1mkxrgzb',
            accepted: ['zhōngyú dào le', '终于到了'],
          }),
          reply(
            '后来呢？',
            'Sigue la historia: di que después tomaste un taxi para volver a casa.',
            'hòulái wǒ zuò chūzūchē huí jiā le',
            '后来我坐出租车回家了',
            ['zh-b1-houlai'],
            {
              id: 'zh.ex.4okb3ubox5aosm',
              accepted: [
                'hòulái wǒ zuò chūzūchē huí jiā',
                '后来我坐出租车回家',
                'wǒ zuò chūzūchē huí jiā le',
                '我坐出租车回家了',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: '原来…',
        objective: 'Contar qué descubriste al final y reaccionar a un problema.',
        intro: {
          explanation:
            '原来 es «resulta que…, así que era eso»: lo dices cuando descubres lo que de verdad pasaba: 原来钥匙在包里！ (También significa «al principio, antes», pero eso lo verás más adelante.) 糟糕 es la reacción ante un problema: ¡qué mal!, ¡qué desastre!: 糟糕，我没带钥匙！ 带 es llevar algo contigo.',
          examples: [
            {
              target: '我找了一个小时，原来钥匙在包里！',
              base: 'Busqué una hora y resulta que la llave estaba en la mochila.',
            },
            { target: '糟糕！我没带雨伞。', base: '¡Qué mal! No traje paraguas.' },
          ],
        },
        takeaways: ['Cuentas lo que descubriste con 原来.', 'Reaccionas a un problema con 糟糕.'],
        exercises: [
          ex.translationChoice(
            '原来',
            'resulta que',
            ['por fin', 'de repente', 'en ese momento'],
            ['zh-b1-yuanlai'],
            { id: 'zh.ex.ckx1vmexlli4w1' },
          ),
          ex.matchPairs(
            [
              ['钥匙', 'llave'],
              ['雨伞', 'paraguas'],
              ['糟糕', '¡qué mal!, terrible'],
              ['原来', 'resulta que'],
            ],
            ['zh-b1-yaoshi', 'zh-b1-yusan', 'zh-b1-zaogao', 'zh-b1-yuanlai'],
            { id: 'zh.ex.gik8j05oji9yty' },
          ),
          ex.fillBlank(
            '我找了一个小时，___钥匙在包里！',
            'Busqué una hora y resulta que la llave estaba en la mochila.',
            '原来',
            ['终于', '突然', '当时'],
            ['zh-b1-yuanlai', 'zh-b1-yaoshi'],
            {
              id: 'zh.ex.zfg7it7ua8c5rn',
              explanation: '原来 presenta lo que descubres: resulta que estaba en la mochila.',
            },
          ),
          ex.fillBlank(
            '下雨了，可是我没带___。',
            'Está lloviendo y no traje paraguas.',
            '雨伞',
            ['钥匙', '故事', '当时'],
            ['zh-b1-yusan'],
            {
              id: 'zh.ex.o7pztidko58u04',
              skill: 'vocabulary',
              explanation: 'Con lluvia lo que te falta es el paraguas: 雨伞.',
            },
          ),
          tone('钥匙', 'yàoshi', ['yāoshi', 'yǎoshi', 'yáoshi'], ['zh-b1-yaoshi'], {
            id: 'zh.ex.k2b3pifj3bz5og',
          }),
          ex.listenChoice(
            '糟糕！我没带钥匙。',
            ['糟糕！我没带雨伞。', '太好了！我带钥匙了。', '糟糕！我没带手机。'],
            ['zh-b1-zaogao', 'zh-b1-yaoshi'],
            { id: 'zh.ex.yuqwa0fbfhyv8a' },
          ),
          question(
            'zh.ex.32ku15p7fbkpqf',
            MENSAJE,
            '¿Por qué no pudo entrar Xiaoyu a su casa?',
            'No tenía la llave',
            ['La puerta estaba rota', 'El vecino no la dejaba entrar', 'Llegó demasiado temprano'],
            ['zh-b1-yaoshi'],
            'Ella escribe 到了门口，发现钥匙也不在包里, y tuvo que esperar una hora en la puerta.',
          ),
          question(
            'zh.ex.hz9to48n1dn7sl',
            MENSAJE,
            '¿Dónde estaba la llave?',
            'En la casa del vecino: ella se la había dado y lo olvidó',
            ['En su mochila', 'Debajo del paraguas', 'En la oficina'],
            ['zh-b1-yuanlai'],
            'Ella cuenta 原来早上我把钥匙给他了，可是我忘了！',
          ),
          write(
            'Resulta que él es mi vecino.',
            'yuánlái tā shì wǒ de línjū',
            '原来他是我的邻居',
            ['zh-b1-yuanlai'],
            {
              id: 'zh.ex.iqimfcuaqso553',
              accepted: ['yuánlái tā shì wǒ línjū', '原来他是我邻居'],
            },
          ),
          reply(
            '下雨了！你带雨伞了吗？',
            'Responde que no trajiste paraguas.',
            'méi dài',
            '没带',
            ['zh-b1-yusan'],
            {
              id: 'zh.ex.yogpwca9she34g',
              accepted: [
                'wǒ méi dài',
                '我没带',
                'wǒ méi dài yǔsǎn',
                '我没带雨伞',
                'méiyǒu',
                '没有',
                'wǒ méiyǒu dài yǔsǎn',
                '我没有带雨伞',
                'zāogāo, wǒ méi dài',
                '糟糕，我没带',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: '你吓了我一跳！',
        objective: 'Decir qué sentiste: miedo, susto, vergüenza, ganas de llorar.',
        intro: {
          explanation:
            '害怕 es tener miedo: 我很害怕, 我害怕狗. 吓 es asustar: 你吓了我一跳！ (¡me asustaste!, literalmente «me hiciste dar un salto»); sin culpable: 我吓了一跳 (me asusté). 哭 es llorar y 笑 reír. 尴尬 es la incomodidad de una situación que da vergüenza: 太尴尬了！',
          examples: [
            { target: '你吓了我一跳！', base: '¡Me asustaste!' },
            {
              target: '大家都看着我，我觉得很尴尬。',
              base: 'Todos me miraban; me sentí muy incómodo.',
            },
          ],
        },
        takeaways: [
          'Dices que te asustaste con 吓了一跳 y que tienes miedo con 害怕.',
          'Describes una situación incómoda con 尴尬.',
        ],
        exercises: [
          ex.translationChoice(
            '尴尬',
            'incómodo, vergonzoso',
            ['tener miedo', 'llorar', 'asustar'],
            ['zh-b1-ganga'],
            { id: 'zh.ex.4hjwlqj0dpte10' },
          ),
          ex.matchPairs(
            [
              ['害怕', 'tener miedo'],
              ['吓', 'asustar'],
              ['哭', 'llorar'],
              ['尴尬', 'incómodo, vergonzoso'],
            ],
            ['zh-b1-haipa', 'zh-b1-xia', 'zh-b1-ku', 'zh-b1-ganga'],
            { id: 'zh.ex.4ysezhmo3k0vhj' },
          ),
          ex.fillBlank(
            '你___了我一跳！',
            '¡Me asustaste!',
            '吓',
            ['哭', '笑', '跳'],
            ['zh-b1-xia'],
            {
              id: 'zh.ex.bvsrgwl2dmw9ef',
              explanation: '吓了我一跳: me asustaste (me hiciste dar un salto).',
            },
          ),
          ex.fillBlank(
            '孩子没看到妈妈，就___了。',
            'El niño no veía a su mamá y se puso a llorar.',
            '哭',
            ['尴尬', '吓', '跳'],
            ['zh-b1-ku'],
            {
              id: 'zh.ex.wf1bkdvijpcloe',
              explanation: '哭了: se puso a llorar.',
            },
          ),
          tone('害怕', 'hàipà', ['háipà', 'hàipā', 'hǎipá'], ['zh-b1-haipa'], {
            id: 'zh.ex.ws1o6m65zw9f39',
          }),
          ex.listenChoice(
            '大家都看着我，我觉得很尴尬。',
            [
              '大家都看着我，我觉得很害怕。',
              '大家都笑着，我觉得很高兴。',
              '大家都看着我，我觉得很好。',
            ],
            ['zh-b1-ganga'],
            { id: 'zh.ex.iw9kxctq3ogf8a' },
          ),
          question(
            'zh.ex.awyawy6vligonr',
            SUSTO,
            '¿Por qué se asustó Li Hua?',
            'Alguien lo llamó por su nombre desde atrás en la calle',
            ['Vio un perro grande', 'Se perdió de noche', 'Perdió la llave de su casa'],
            ['zh-b1-xia'],
            'Li Hua cuenta 突然后面有人叫我的名字 y 我吓了一跳.',
          ),
          question(
            'zh.ex.enmorua6pbvbhi',
            SUSTO,
            '¿Quién lo había llamado?',
            'Su gerente, que también volvía caminando',
            ['Un policía', 'Zhang Li', 'Un vecino'],
            ['zh-b1-yuanlai'],
            'Li Hua dice 原来是我们的经理！他也走路回家.',
          ),
          write('¡Me asustaste!', 'nǐ xià le wǒ yí tiào', '你吓了我一跳', ['zh-b1-xia'], {
            id: 'zh.ex.cti23o6hfma1n3',
            accepted: ['nǐ xià wǒ yí tiào', '你吓我一跳'],
          }),
          reply(
            '你害怕什么？',
            'Di qué te da miedo (por ejemplo, los perros).',
            'wǒ hàipà gǒu',
            '我害怕狗',
            ['zh-b1-haipa'],
            {
              id: 'zh.ex.v7i51fwfdo40g8',
              accepted: [
                'gǒu',
                '狗',
                'wǒ hěn hàipà gǒu',
                '我很害怕狗',
                'wǒ hàipà māo',
                '我害怕猫',
                'wǒ hàipà kǎoshì',
                '我害怕考试',
                'wǒ hàipà fēijī',
                '我害怕飞机',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: '了、过、着',
        objective: 'Contar una anécdota completa mezclando 了, 过 y 着.',
        intro: {
          explanation:
            'En un relato conviven las tres partículas: 了 cuenta lo que pasó (我们吃了饭), 过 una experiencia anterior (我来过这儿) y 着 el fondo o el modo (他看着我笑). Con 后来, 终于, 结果 y 原来 ordenas todo y con 当时 dices cómo te sentías en ese momento.',
          examples: [
            {
              target: '我以前来过这儿，可是那天我迷路了。',
              base: 'Ya había venido aquí antes, pero ese día me perdí.',
            },
            {
              target: '他看着我笑了：“原来你也在这儿！”',
              base: 'Me miró y se rió: «¡Así que tú también estás aquí!»',
            },
          ],
        },
        takeaways: [
          'Mezclas 了, 过 y 着 en un relato.',
          'Cuentas una anécdota de principio a fin.',
        ],
        exercises: [
          ex.fillBlank(
            '我以前来___这儿，可是那天我迷路了。',
            'Ya había venido aquí antes, pero ese día me perdí.',
            '过',
            ['着', '的', '吗'],
            ['zh-b1-milu'],
            {
              id: 'zh.ex.qnaczt4nwj12n7',
              explanation: 'Una experiencia anterior se cuenta con 过: 我以前来过这儿.',
            },
          ),
          ex.fillBlank(
            '他看___我笑了。',
            'Me miró y se rió.',
            '着',
            ['过', '吗', '吧'],
            ['zh-b1-xiao'],
            {
              id: 'zh.ex.owisgnneh1p81a',
              explanation: '看着我笑: se reía mirándome. 着 describe el modo.',
            },
          ),
          tone('故事', 'gùshi', ['gūshi', 'gǔshi', 'gúshi'], ['zh-b1-gushi'], {
            id: 'zh.ex.mxlqxiso769lsc',
          }),
          ex.listenChoice(
            '那天发生了一件很尴尬的事。',
            ['那天发生了一件很难忘的事。', '那天发生了一件很糟糕的事。', '那天没发生什么事。'],
            ['zh-b1-fasheng', 'zh-b1-ganga'],
            { id: 'zh.ex.4zq2wv71x89z3l' },
          ),
          ex.orderWords(
            '后来 我们 终于 到 了。',
            'Después, por fin llegamos.',
            ['zh-b1-houlai', 'zh-b1-zhongyu'],
            { id: 'zh.ex.nr292cyadypn3d' },
          ),
          question(
            'zh.ex.nqddtnshk1qukw',
            METRO,
            '¿Dónde estaba la mochila de Mark?',
            'Debajo de su asiento',
            ['En la oficina', 'En la casa de Zhao Jing', 'Se la había robado alguien'],
            ['zh-b1-yuanlai'],
            'Mark cuenta 原来包在我的椅子下面！旁边的人都看着我笑.',
          ),
          question(
            'zh.ex.gesltenxizrrsi',
            BODA,
            '¿Por qué lloró la mamá de Zhao Jing?',
            'Porque estaba muy feliz',
            ['Porque estaba enferma', 'Porque llovía', 'Porque se perdió'],
            ['zh-b1-ku'],
            'Zhao Jing escribe 我妈妈哭了…原来她太高兴了！',
          ),
          question(
            'zh.ex.jilxg9tx1gb2fi',
            BODA,
            '¿Qué hicieron después?',
            'Comieron, cantaron y bailaron todos juntos',
            ['Se fueron a dormir', 'Volvieron a la ciudad', 'Fueron al hospital'],
            ['zh-b1-houlai'],
            'Ella cuenta 后来，我们一起吃饭，一起唱歌，一起跳舞.',
          ),
          write(
            'Ese día fue terrible.',
            'nà tiān tài zāogāo le',
            '那天太糟糕了',
            ['zh-b1-zaogao'],
            {
              id: 'zh.ex.gte3kyr43pncqp',
              accepted: [
                'nà tiān hěn zāogāo',
                '那天很糟糕',
                'nà tiān fēicháng zāogāo',
                '那天非常糟糕',
              ],
            },
          ),
          reply(
            '后来呢？结果怎么样？',
            'Termina la historia: di que al final todo salió bien (结果很好).',
            'jiéguǒ hěn hǎo',
            '结果很好',
            ['zh-b1-jieguo'],
            {
              id: 'zh.ex.9h0fov1dkw3gsy',
              accepted: [
                'jiéguǒ fēicháng hǎo',
                '结果非常好',
                'jiéguǒ tài hǎo le',
                '结果太好了',
                'hòulái jiéguǒ hěn hǎo',
                '后来结果很好',
              ],
            },
          ),
        ],
      },
    ],
  },
};

/** Tareas de escritura de la unidad (docs/ZH_B1.md). */
export const ZH_B1_U03_WRITING: readonly WritingTaskDef[] = [
  {
    ...b1,
    id: 'zh.b1.wt.gushi',
    kind: 'guided',
    codes: [],
    lesson: 'zh-b1-u03-l05',
    title: 'Una anécdota',
    instructions: `Cuenta una anécdota (real o inventada) en orden: dónde estabas, qué pasó de repente, qué hiciste después y cómo terminó. ${howTo}`,
    prompts: [
      '那天发生了什么事？ (Nà tiān fāshēng le shénme shì?)',
      '后来呢？结果怎么样？ (Hòulái ne? Jiéguǒ zěnmeyàng?)',
    ],
    requirements: [
      pattern('sequence', 'Ordenas el relato (突然, 后来, 终于, 结果)', [
        ['突然', 'tūrán'],
        ['后来', 'hòulái'],
        ['终于', 'zhōngyú'],
        ['结果', 'jiéguǒ'],
      ]),
      pattern('past', 'Cuentas lo que pasó con 了', [['了', 'le']]),
      ...common(5),
    ],
    model:
      '上个星期我去上海旅游。我到上海的时候迷路了，不知道往哪儿走。突然下雨了，可是我没带雨伞。后来我问了一个服务员，她带我回了宾馆。结果我终于到了，可是我太累了。那天很糟糕，可是很难忘。',
    modelReading:
      'Shàng ge xīngqī wǒ qù Shànghǎi lǚyóu. Wǒ dào Shànghǎi de shíhou mílù le, bù zhīdao wǎng nǎr zǒu. Tūrán xià yǔ le, kěshì wǒ méi dài yǔsǎn. Hòulái wǒ wèn le yí ge fúwùyuán, tā dài wǒ huí le bīnguǎn. Jiéguǒ wǒ zhōngyú dào le, kěshì wǒ tài lèi le. Nà tiān hěn zāogāo, kěshì hěn nánwàng.',
    checklist: [
      'Empiezo con la escena (那天, …的时候).',
      'Ordeno el relato con 突然, 后来, 终于 o 结果.',
      'Digo cómo me sentí o cómo terminó.',
    ],
  },
];
