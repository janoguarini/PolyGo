import type { WritingTaskDef } from '../../../shared/writing';
import type { ZhUnitDef } from '../../zh-course';
import { dialogue, ex, question, reading, reply, tone, w, write, ZH_B1_RATE } from '../helpers';
import { b1, common, howTo, pattern } from './writing-helpers';

/**
 * Chino B1 U12 «Problemas y soluciones» (docs/ZH_B1.md §3): la queja formal (我想投诉, 麻烦您, 非常抱歉,
 * 希望您尽快…), causa y consecuencia formales con 由于…因此, 否则 (de lo contrario), y 如果…就 de repaso.
 * Cultura: el servicio al cliente por teléfono, las compras en línea y los envíos, el ruido de los vecinos.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const LLAMADA = dialogue(
  'zh.stim.b1-u12-kefu',
  'Li Hua llama al servicio al cliente porque su lavadora nueva se rompió.',
  [
    ['客服', '您好，这里是客服。请问有什么问题？'],
    ['李华', '你好。我上个星期买了一个洗衣机，可是昨天坏了。'],
    ['客服', '非常抱歉。请问是什么问题？'],
    ['李华', '洗衣机不能开了。我觉得是质量问题。'],
    ['客服', '您的洗衣机还在保修。我们明天安排人去您家维修。'],
    ['李华', '如果修不好，可以退货吗？'],
    ['客服', '可以。如果修不好，我们就给您退款。'],
    ['李华', '好，麻烦你们尽快来。'],
  ],
  ZH_B1_RATE,
);

const TIENDA = reading(
  'zh.stim.b1-u12-tuikuan',
  'email',
  'La respuesta de una tienda en línea a Zhang Li, que devolvió una falda.',
  [
    '张丽，您好！',
    '非常抱歉，您买的裙子质量有问题。',
    '我们已经收到了您的快递。',
    '我们会尽快给您退款。',
    '如果您还有问题，请跟客服联系。',
    '谢谢您的理解！',
  ],
  { from: '客服', to: '张丽' },
);

const QUEJA = reading(
  'zh.stim.b1-u12-tousu',
  'email',
  'Mark le escribe un correo de queja al gerente de un hotel.',
  [
    '尊敬的经理：您好！',
    '我上个周末住在你们酒店。由于房间旁边的噪音很大，因此我两个晚上都没睡好。',
    '我给服务员打电话了，可是他们没有解决这个问题。',
    '我对这次住酒店很不满意。',
    '希望您尽快跟我联系，否则我会在网上投诉。',
  ],
  { from: '马克', to: '酒店经理' },
);

const VECINOS = dialogue(
  'zh.stim.b1-u12-zaoyin',
  'Zhao Jing habla con su vecino Wang Ming por el ruido de la noche.',
  [
    ['赵静', '王明，你好。麻烦你一下，可以吗？'],
    ['王明', '当然。怎么了？'],
    ['赵静', '你家晚上的噪音有点儿大。我的孩子十点就睡觉，可是常常听见你们唱歌。'],
    ['王明', '对不起，我不知道。十点以后我们就不唱歌了。'],
    ['赵静', '谢谢你的理解！'],
    ['王明', '不客气。要是还有问题，你就给我打电话。'],
  ],
  ZH_B1_RATE,
);

export const ZH_B1_U12: ZhUnitDef = {
  names: [],
  support: ['洗衣机', '收到'],
  unit: {
    position: 12,
    title: 'Problemas y soluciones',
    titleEn: '解决问题 Solving problems',
    description:
      'Explica un problema, presenta una queja formal (我想投诉, 麻烦您, 希望您尽快…) y negocia una solución con 由于…因此 y 否则.',
    emoji: '🛠️',
    objective:
      'Puedes explicar un problema con un producto o un servicio, presentar una queja formal y negociar una solución.',
    grammar: {
      title: 'La queja formal · 由于…因此 · 否则 · 麻烦您 / 希望您尽快',
      explanation:
        '由于…，因此… es «debido a…, por lo tanto…»: significa lo mismo que 因为…所以, pero suena formal y escrito; por eso aparece en correos y quejas. 否则 es «si no, de lo contrario»: 请尽快退款，否则我会投诉. Para pedir con cortesía: 麻烦您… (¿me haría el favor de…?), 希望您尽快… (espero que lo antes posible…). Para disculparse en un servicio: 非常抱歉 (más formal que 对不起). 如果…就 y 只要…就 siguen sirviendo para negociar: 如果修不好，我们就给您退款.',
      examples: [
        { target: '由于下雨，因此高铁推迟了。', base: 'Debido a la lluvia, el tren se retrasó.' },
        {
          target: '请尽快给我退款，否则我会投诉。',
          base: 'Devuélvanme el dinero lo antes posible; de lo contrario, voy a presentar una queja.',
        },
        { target: '麻烦您帮我看看。', base: '¿Me haría el favor de revisarlo?' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U12), sin revisión nativa. Revisar: (1) 由于…因此 frente a 因为…所以 (registro); en la respuesta corta se acepta 因为; (2) 否则 frente a 要不然 (no enseñado); (3) 抱歉 frente a 对不起; 麻烦您 / 麻烦你一下; (4) 维修 y 保修 («还在保修»: todavía en garantía; también se dice 在保修期内); (5) 退货 / 退款 y 收到 (apoyo); (6) 洗衣机 como apoyo; (7) «十点以后我们就不唱歌了».',
    },
    words: [
      w(
        'zh-b1-tousu',
        '投诉',
        'tóusù',
        'presentar una queja',
        '我想投诉，你们的快递太晚了。',
        'Quiero presentar una queja: su envío llegó demasiado tarde.',
        ['problems'],
        { acceptedTranslations: ['quejarse', 'reclamar', 'queja'] },
      ),
      w(
        'zh-b1-zhiliang',
        '质量',
        'zhìliàng',
        'calidad',
        '这个洗衣机的质量有问题。',
        'Esta lavadora tiene un problema de calidad.',
        ['problems', 'shopping'],
        {},
      ),
      w(
        'zh-b1-tuikuan',
        '退款',
        'tuìkuǎn',
        'reembolso, devolver el dinero',
        '请尽快给我退款。',
        'Devuélvanme el dinero lo antes posible, por favor.',
        ['problems', 'money'],
        { acceptedTranslations: ['reembolso', 'devolver el dinero'], emoji: '💸' },
      ),
      w(
        'zh-b1-tuihuo',
        '退货',
        'tuìhuò',
        'devolver un producto',
        '东西坏了，我想退货。',
        'La cosa se rompió; quiero devolverla.',
        ['problems', 'shopping'],
        { acceptedTranslations: ['devolución'] },
      ),
      w(
        'zh-b1-jiejue',
        '解决',
        'jiějué',
        'resolver',
        '我们一起想办法解决这个问题吧。',
        'Busquemos juntos una forma de resolver este problema.',
        ['problems'],
        { acceptedTranslations: ['solucionar'] },
      ),
      w(
        'zh-b1-baoqian',
        '抱歉',
        'bàoqiàn',
        'lo siento, disculpas',
        '非常抱歉，我们马上帮您看看。',
        'Lo sentimos mucho; enseguida lo revisamos.',
        ['problems', 'politeness'],
        { acceptedTranslations: ['lo siento', 'disculpas', 'perdón'] },
      ),
      w(
        'zh-b1-mafan',
        '麻烦',
        'máfan',
        'molestar, molestia',
        '麻烦您帮我看看。',
        '¿Me haría el favor de revisarlo?',
        ['politeness'],
        { acceptedTranslations: ['molestia', 'molestar', 'complicado'] },
      ),
      w(
        'zh-b1-youyu',
        '由于',
        'yóuyú',
        'debido a',
        '由于下雨，因此高铁推迟了。',
        'Debido a la lluvia, el tren se retrasó.',
        ['grammar'],
        { acceptedTranslations: ['a causa de', 'por'] },
      ),
      w(
        'zh-b1-yinci',
        '因此',
        'yīncǐ',
        'por lo tanto',
        '由于质量有问题，因此我们给您退款。',
        'Debido a un problema de calidad, le devolvemos el dinero.',
        ['grammar'],
        { acceptedTranslations: ['por eso', 'así que'] },
      ),
      w(
        'zh-b1-fouze',
        '否则',
        'fǒuzé',
        'de lo contrario',
        '请尽快给我退款，否则我会投诉。',
        'Devuélvanme el dinero pronto; de lo contrario, voy a presentar una queja.',
        ['grammar'],
        { acceptedTranslations: ['si no', 'de otro modo'] },
      ),
      w(
        'zh-b1-jinkuai',
        '尽快',
        'jǐnkuài',
        'lo antes posible',
        '希望您尽快跟我联系。',
        'Espero que se comunique conmigo lo antes posible.',
        ['problems', 'time'],
        { acceptedTranslations: ['cuanto antes', 'pronto'] },
      ),
      w(
        'zh-b1-manyi',
        '满意',
        'mǎnyì',
        'satisfecho',
        '我对这个裙子不满意。',
        'No estoy conforme con esta falda.',
        ['feelings'],
        { acceptedTranslations: ['conforme', 'contento'], emoji: '😊' },
      ),
      w(
        'zh-b1-weixiu',
        '维修',
        'wéixiū',
        'reparación',
        '我们明天去您家维修。',
        'Mañana vamos a su casa a hacer la reparación.',
        ['problems'],
        { acceptedTranslations: ['reparar', 'arreglo'], emoji: '🔧' },
      ),
      w(
        'zh-b1-baoxiu',
        '保修',
        'bǎoxiū',
        'garantía',
        '我的洗衣机还在保修。',
        'Mi lavadora todavía tiene garantía.',
        ['problems', 'shopping'],
        {},
      ),
      w(
        'zh-b1-kuaidi',
        '快递',
        'kuàidì',
        'envío, paquete (mensajería)',
        '我的快递到了。',
        'Llegó mi paquete.',
        ['shopping'],
        { acceptedTranslations: ['paquete', 'envío', 'mensajería'], emoji: '📦' },
      ),
      w(
        'zh-b1-sunhuai',
        '损坏',
        'sǔnhuài',
        'dañar(se), dañado',
        '快递里的东西损坏了。',
        'Lo que venía en el paquete llegó dañado.',
        ['problems'],
        { acceptedTranslations: ['dañado', 'dañar', 'estropeado'] },
      ),
      w(
        'zh-b1-kefu',
        '客服',
        'kèfú',
        'servicio al cliente',
        '我想给客服打电话。',
        'Quiero llamar al servicio al cliente.',
        ['problems', 'shopping'],
        { acceptedTranslations: ['atención al cliente'], emoji: '🎧' },
      ),
      w(
        'zh-b1-zaoyin',
        '噪音',
        'zàoyīn',
        'ruido',
        '晚上的噪音太大了。',
        'De noche hay demasiado ruido.',
        ['problems'],
        { emoji: '🔊' },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: '出问题了',
        objective: 'Explicar qué problema tiene un producto.',
        intro: {
          explanation:
            '质量 es la calidad: 质量很好, 质量有问题. 快递 es el envío a domicilio o el paquete: 我的快递到了. 损坏 es dañar(se) o dañado, más formal que 坏了. 维修 es la reparación (de técnicos) y 保修 la garantía: 还在保修 (todavía tiene garantía).',
          examples: [
            {
              target: '这个洗衣机的质量有问题。',
              base: 'Esta lavadora tiene un problema de calidad.',
            },
            {
              target: '我的快递到了，可是东西损坏了。',
              base: 'Llegó mi paquete, pero la cosa vino dañada.',
            },
          ],
        },
        takeaways: [
          'Explicas un problema de calidad o de un envío.',
          'Preguntas por la garantía y la reparación.',
        ],
        exercises: [
          ex.translationChoice(
            '质量',
            'calidad',
            ['envío, paquete (mensajería)', 'garantía', 'reparación'],
            ['zh-b1-zhiliang'],
            { id: 'zh.ex.keckne0fglqali' },
          ),
          ex.matchPairs(
            [
              ['快递', 'envío, paquete'],
              ['损坏', 'dañado'],
              ['维修', 'reparación'],
              ['保修', 'garantía'],
            ],
            ['zh-b1-kuaidi', 'zh-b1-sunhuai', 'zh-b1-weixiu', 'zh-b1-baoxiu'],
            { id: 'zh.ex.jx4f71e1eiozj6' },
          ),
          ex.fillBlank(
            '这个洗衣机的___有问题。',
            'Esta lavadora tiene un problema de calidad.',
            '质量',
            ['快递', '保修', '维修'],
            ['zh-b1-zhiliang'],
            {
              id: 'zh.ex.m1xsjw8ztk3oxj',
              skill: 'vocabulary',
              explanation: '质量有问题: hay un problema de calidad.',
            },
          ),
          ex.fillBlank(
            '我的___到了，可是东西损坏了。',
            'Llegó mi paquete, pero la cosa vino dañada.',
            '快递',
            ['质量', '保修', '维修'],
            ['zh-b1-kuaidi', 'zh-b1-sunhuai'],
            {
              id: 'zh.ex.h6swpx9rsim2xn',
              skill: 'vocabulary',
              explanation: 'Lo que llega es el paquete: 快递.',
            },
          ),
          tone('质量', 'zhìliàng', ['zhíliàng', 'zhìliáng', 'zhǐliǎng'], ['zh-b1-zhiliang'], {
            id: 'zh.ex.5klwpd93fxmwob',
          }),
          ex.listenChoice(
            '我的洗衣机还在保修。',
            ['我的洗衣机已经不保修了。', '我的手机还在保修。', '我的洗衣机在维修。'],
            ['zh-b1-baoxiu'],
            { id: 'zh.ex.7k97ez5jwqohpp' },
          ),
          ex.orderWords(
            '这个 东西 的 质量 很 好。',
            'La calidad de esto es muy buena.',
            ['zh-b1-zhiliang'],
            { id: 'zh.ex.1ph7m7kfcmfq3v' },
          ),
          ex.translationChoice(
            '维修',
            'reparación',
            ['garantía', 'calidad', 'dañar(se), dañado'],
            ['zh-b1-weixiu'],
            { id: 'zh.ex.vtk3v50ovz5vzp' },
          ),
          write('Llegó mi paquete.', 'wǒ de kuàidì dào le', '我的快递到了', ['zh-b1-kuaidi'], {
            id: 'zh.ex.spygjfftjdicd0',
          }),
          reply(
            '你的手机还在保修吗？',
            'Responde que sí, que todavía tiene garantía.',
            'hái zài bǎoxiū',
            '还在保修',
            ['zh-b1-baoxiu'],
            {
              id: 'zh.ex.7pqj54xmgbwzwg',
              accepted: ['zài bǎoxiū', '在保修', 'wǒ de shǒujī hái zài bǎoxiū', '我的手机还在保修'],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: '我想投诉',
        objective: 'Presentar una queja y pedir algo con cortesía.',
        intro: {
          explanation:
            '投诉 es presentar una queja formal: 我想投诉. 客服 es el servicio al cliente. 抱歉 es «lo siento, disculpas», más formal que 对不起: 非常抱歉. 麻烦 es molestia; 麻烦您… es la forma cortés de pedir un favor: 麻烦您帮我看看.',
          examples: [
            {
              target: '我想投诉，你们的快递太晚了。',
              base: 'Quiero presentar una queja: su envío llegó demasiado tarde.',
            },
            { target: '麻烦您帮我看看。', base: '¿Me haría el favor de revisarlo?' },
          ],
        },
        takeaways: [
          'Presentas una queja con 我想投诉.',
          'Pides con cortesía con 麻烦您 y te disculpas con 抱歉.',
        ],
        exercises: [
          ex.translationChoice(
            '抱歉',
            'lo siento, disculpas',
            ['presentar una queja', 'servicio al cliente', 'molestar, molestia'],
            ['zh-b1-baoqian'],
            { id: 'zh.ex.si5mfsigscy61y' },
          ),
          ex.fillBlank(
            '___您帮我看看。',
            '¿Me haría el favor de revisarlo?',
            '麻烦',
            ['抱歉', '投诉', '客服'],
            ['zh-b1-mafan'],
            {
              id: 'zh.ex.ik2jnzzko4mfny',
              explanation: '麻烦您 + verbo: la forma cortés de pedir un favor.',
            },
          ),
          ex.fillBlank(
            '非常___，我们马上帮您看看。',
            'Lo sentimos mucho; enseguida lo revisamos.',
            '抱歉',
            ['投诉', '客服', '快递'],
            ['zh-b1-baoqian'],
            {
              id: 'zh.ex.nwfeushvl7hk0b',
              explanation: '非常抱歉: lo sentimos mucho.',
            },
          ),
          ex.fillBlank(
            '我想给___打电话。',
            'Quiero llamar al servicio al cliente.',
            '客服',
            ['抱歉', '麻烦', '保修'],
            ['zh-b1-kefu'],
            {
              id: 'zh.ex.oimatkgm0ct9as',
              skill: 'vocabulary',
              explanation: '客服: servicio al cliente.',
            },
          ),
          tone('投诉', 'tóusù', ['tòusù', 'tóusū', 'tǒusú'], ['zh-b1-tousu'], {
            id: 'zh.ex.99y2u2v2do3qmk',
          }),
          ex.listenChoice(
            '我想投诉，你们的快递太晚了。',
            ['我想投诉，你们的东西太贵了。', '我不想投诉。', '他想投诉，你们的快递太晚了。'],
            ['zh-b1-tousu'],
            { id: 'zh.ex.x680somy783a27' },
          ),
          ex.orderWords(
            '麻烦 您 帮 我 看看。',
            '¿Me haría el favor de revisarlo?',
            ['zh-b1-mafan'],
            { id: 'zh.ex.bzkj90lizsxie8' },
          ),
          ex.matchPairs(
            [
              ['投诉', 'presentar una queja'],
              ['客服', 'servicio al cliente'],
              ['抱歉', 'lo siento, disculpas'],
              ['麻烦', 'molestar, molestia'],
            ],
            ['zh-b1-tousu', 'zh-b1-kefu', 'zh-b1-baoqian', 'zh-b1-mafan'],
            { id: 'zh.ex.u2lgjvunvqntl3' },
          ),
          write('Quiero presentar una queja.', 'wǒ xiǎng tóusù', '我想投诉', ['zh-b1-tousu'], {
            id: 'zh.ex.fbmqxka6tjcxbk',
            accepted: ['wǒ yào tóusù', '我要投诉'],
          }),
          reply(
            '您好，这里是客服。请问有什么问题？',
            'Responde que tu paquete todavía no llegó (我的快递还没到).',
            'wǒ de kuàidì hái méi dào',
            '我的快递还没到',
            ['zh-b1-kefu'],
            {
              id: 'zh.ex.77njp6krnrq8hv',
              accepted: [
                'kuàidì hái méi dào',
                '快递还没到',
                'wǒ de kuàidì hái méi dào ne',
                '我的快递还没到呢',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: '退货和退款',
        objective: 'Pedir que te cambien o te devuelvan el dinero.',
        intro: {
          explanation:
            '退货 es devolver un producto y 退款 devolver el dinero, el reembolso. 满意 es satisfecho o conforme: 我对…很满意 / 不满意 (fíjate en el 对 de U2). 尽快 es «lo antes posible»: 请尽快给我退款.',
          examples: [
            {
              target: '我对这个裙子不满意，我想退货。',
              base: 'No estoy conforme con esta falda; quiero devolverla.',
            },
            {
              target: '请尽快给我退款。',
              base: 'Devuélvanme el dinero lo antes posible, por favor.',
            },
          ],
        },
        takeaways: [
          'Pides devolver un producto (退货) o el dinero (退款).',
          'Dices si estás conforme con 满意 y pides rapidez con 尽快.',
        ],
        exercises: [
          ex.translationChoice(
            '退款',
            'reembolso, devolver el dinero',
            ['devolver un producto', 'satisfecho', 'lo antes posible'],
            ['zh-b1-tuikuan'],
            { id: 'zh.ex.4unfgrlrgbjucp' },
          ),
          ex.fillBlank(
            '我对这个裙子不___，我想退货。',
            'No estoy conforme con esta falda; quiero devolverla.',
            '满意',
            ['尽快', '退款', '抱歉'],
            ['zh-b1-manyi', 'zh-b1-tuihuo'],
            {
              id: 'zh.ex.bwvoisxbotujzp',
              explanation: '对…不满意: no estar conforme con algo.',
            },
          ),
          ex.fillBlank(
            '请___给我退款。',
            'Devuélvanme el dinero lo antes posible, por favor.',
            '尽快',
            ['满意', '质量', '快递'],
            ['zh-b1-jinkuai', 'zh-b1-tuikuan'],
            {
              id: 'zh.ex.3i45xcp6sud80x',
              explanation: '尽快 + verbo: lo antes posible.',
            },
          ),
          tone('满意', 'mǎnyì', ['mànyì', 'mǎnyí', 'mányǐ'], ['zh-b1-manyi'], {
            id: 'zh.ex.ia9wip09rcwl30',
          }),
          ex.listenChoice(
            '东西坏了，我想退货。',
            ['东西坏了，我想退款。', '东西很好，我不想退货。', '东西坏了，我想修。'],
            ['zh-b1-tuihuo'],
            { id: 'zh.ex.ssk83h0t7ve6os' },
          ),
          question(
            'zh.ex.er04b63pe039ya',
            LLAMADA,
            '¿Qué problema tiene Li Hua?',
            'Su lavadora nueva se rompió',
            ['Su paquete no llegó', 'Le cobraron de más', 'Le llegó una lavadora equivocada'],
            ['zh-b1-zhiliang'],
            'Li Hua dice 我上个星期买了一个洗衣机，可是昨天坏了, y cree que es un problema de calidad.',
          ),
          question(
            'zh.ex.ed1hdmp81zlpzq',
            LLAMADA,
            '¿Qué pasa si no pueden arreglar la lavadora?',
            'Le devuelven el dinero',
            ['Le dan otra lavadora usada', 'Tiene que pagar la reparación', 'No pueden hacer nada'],
            ['zh-b1-tuikuan'],
            'El servicio al cliente dice 如果修不好，我们就给您退款.',
          ),
          ex.matchPairs(
            [
              ['退货', 'devolver un producto'],
              ['退款', 'reembolso, devolver el dinero'],
              ['满意', 'satisfecho'],
              ['尽快', 'lo antes posible'],
            ],
            ['zh-b1-tuihuo', 'zh-b1-tuikuan', 'zh-b1-manyi', 'zh-b1-jinkuai'],
            { id: 'zh.ex.kk6eq9i7l8vpi0' },
          ),
          write(
            'No estoy conforme; quiero que me devuelvan el dinero.',
            'wǒ bù mǎnyì, wǒ xiǎng tuìkuǎn',
            '我不满意，我想退款',
            ['zh-b1-manyi', 'zh-b1-tuikuan'],
            { id: 'zh.ex.hl47iz7bbq75ql' },
          ),
          reply(
            '您对我们的东西满意吗？',
            'Responde que sí, que estás muy satisfecho.',
            'wǒ hěn mǎnyì',
            '我很满意',
            ['zh-b1-manyi'],
            {
              id: 'zh.ex.vzxdrm39giuru6',
              accepted: ['hěn mǎnyì', '很满意', 'mǎnyì', '满意', 'wǒ fēicháng mǎnyì', '我非常满意'],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: '由于…因此 · 否则',
        objective: 'Explicar causas y consecuencias con un registro formal.',
        intro: {
          explanation:
            '由于…，因此… es «debido a…, por lo tanto…»: significa lo mismo que 因为…所以, pero suena formal; se usa en correos, avisos y quejas. 否则 es «si no, de lo contrario»: 请尽快给我退款，否则我会投诉.',
          examples: [
            {
              target: '由于下雨，因此高铁推迟了。',
              base: 'Debido a la lluvia, el tren se retrasó.',
            },
            {
              target: '请尽快给我退款，否则我会投诉。',
              base: 'Devuélvanme el dinero lo antes posible; de lo contrario, voy a presentar una queja.',
            },
          ],
        },
        takeaways: [
          'Explicas causa y consecuencia con 由于…因此.',
          'Avisas qué pasará si no se cumple algo con 否则.',
        ],
        exercises: [
          ex.translationChoice(
            '否则',
            'de lo contrario',
            ['debido a', 'por lo tanto', 'lo antes posible'],
            ['zh-b1-fouze'],
            { id: 'zh.ex.ctnxi4z68p13yd' },
          ),
          ex.fillBlank(
            '___下雨，因此高铁推迟了。',
            'Debido a la lluvia, el tren se retrasó.',
            '由于',
            ['否则', '因此', '尽快'],
            ['zh-b1-youyu'],
            {
              id: 'zh.ex.qbmuzw0emzx9iw',
              explanation: '由于 va con 因此: debido a…, por lo tanto….',
            },
          ),
          ex.fillBlank(
            '由于质量有问题，___我们给您退款。',
            'Debido a un problema de calidad, le devolvemos el dinero.',
            '因此',
            ['否则', '由于', '麻烦'],
            ['zh-b1-yinci'],
            {
              id: 'zh.ex.m368a0nhcp86la',
              explanation: '由于…，因此…: la consecuencia va con 因此.',
            },
          ),
          ex.fillBlank(
            '请尽快给我退款，___我会投诉。',
            'Devuélvanme el dinero lo antes posible; de lo contrario, voy a presentar una queja.',
            '否则',
            ['因此', '由于', '满意'],
            ['zh-b1-fouze'],
            {
              id: 'zh.ex.nkmm47n7km2oeq',
              explanation: '否则: si no, de lo contrario.',
            },
          ),
          tone('因此', 'yīncǐ', ['yìncǐ', 'yīncí', 'yǐncì'], ['zh-b1-yinci'], {
            id: 'zh.ex.kbztp3h5epwkpt',
          }),
          ex.listenChoice(
            '由于下雨，因此高铁推迟了。',
            [
              '因为下雨，所以高铁推迟了。',
              '由于下雨，因此高铁取消了。',
              '虽然下雨，但是高铁没推迟。',
            ],
            ['zh-b1-youyu', 'zh-b1-yinci'],
            { id: 'zh.ex.hf5f5rifelr7zj' },
          ),
          question(
            'zh.ex.fthvmmpwsijcea',
            TIENDA,
            '¿Por qué le devuelven el dinero a Zhang Li?',
            'Porque la falda tenía un problema de calidad',
            [
              'Porque el envío llegó tarde',
              'Porque cambió de opinión',
              'Porque la falda era muy cara',
            ],
            ['zh-b1-zhiliang'],
            'La tienda escribe 非常抱歉，您买的裙子质量有问题.',
          ),
          question(
            'zh.ex.4n471i60ashbry',
            TIENDA,
            '¿Cuándo le devuelven el dinero?',
            'Lo antes posible',
            ['Dentro de un mes', 'Cuando compre otra falda', 'Nunca'],
            ['zh-b1-jinkuai'],
            'La tienda escribe 我们会尽快给您退款.',
          ),
          write(
            'Ven temprano; de lo contrario, no llegas a tiempo.',
            'zǎo yìdiǎnr lái, fǒuzé lái bu jí',
            '早一点儿来，否则来不及',
            ['zh-b1-fouze'],
            {
              id: 'zh.ex.llej2uqefw71m3',
              accepted: [
                'nǐ zǎo yìdiǎnr lái, fǒuzé lái bu jí',
                '你早一点儿来，否则来不及',
                'zǎo yìdiǎnr lái, fǒuzé lái bu jí le',
                '早一点儿来，否则来不及了',
              ],
            },
          ),
          reply(
            '为什么高铁推迟了？',
            'Responde de forma formal con 由于 (debido a la lluvia).',
            'yóuyú xià yǔ',
            '由于下雨',
            ['zh-b1-youyu'],
            {
              id: 'zh.ex.2k35bhs43wiam3',
              accepted: [
                'yóuyú xià yǔ, yīncǐ tuīchí le',
                '由于下雨，因此推迟了',
                'yīnwèi xià yǔ',
                '因为下雨',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: '解决问题',
        objective: 'Escribir una queja formal completa y negociar una solución.',
        intro: {
          explanation:
            '解决 es resolver: 解决问题. 噪音 es el ruido molesto: 噪音很大. Una queja formal junta todo lo que viste: 尊敬的… y 您好, el problema con 由于…因此, el pedido con 麻烦您 o 希望您尽快…, y, si hace falta, 否则. Con un vecino basta un tono amable: 麻烦你一下, 谢谢你的理解.',
          examples: [
            {
              target: '我们一起想办法解决这个问题吧。',
              base: 'Busquemos juntos una forma de resolver este problema.',
            },
            {
              target: '希望您尽快解决这个问题。',
              base: 'Espero que resuelva este problema lo antes posible.',
            },
          ],
        },
        takeaways: ['Escribes una queja formal completa.', 'Negocias una solución con amabilidad.'],
        exercises: [
          ex.translationChoice(
            '解决',
            'resolver',
            ['ruido', 'satisfecho', 'servicio al cliente'],
            ['zh-b1-jiejue'],
            { id: 'zh.ex.0q6cxapernk0at' },
          ),
          ex.fillBlank(
            '我们一起想办法___这个问题吧。',
            'Busquemos juntos una forma de resolver este problema.',
            '解决',
            ['噪音', '满意', '抱歉'],
            ['zh-b1-jiejue'],
            {
              id: 'zh.ex.t7hh6q1htl3den',
              explanation: '解决问题: resolver un problema.',
            },
          ),
          tone('噪音', 'zàoyīn', ['zāoyīn', 'zàoyín', 'zǎoyǐn'], ['zh-b1-zaoyin'], {
            id: 'zh.ex.nckbnhdk7tnick',
          }),
          ex.listenChoice(
            '晚上的噪音太大了。',
            ['早上的噪音太大了。', '晚上的噪音不大。', '晚上的音乐太大了。'],
            ['zh-b1-zaoyin'],
            { id: 'zh.ex.3o57aceu2z75fo' },
          ),
          question(
            'zh.ex.pgutm0ykmhd50p',
            QUEJA,
            '¿Por qué no durmió bien Mark?',
            'Porque había mucho ruido al lado de la habitación',
            ['Porque la cama era incómoda', 'Porque hacía mucho calor', 'Porque llegó muy tarde'],
            ['zh-b1-zaoyin'],
            'Mark escribe 由于房间旁边的噪音很大，因此我两个晚上都没睡好.',
          ),
          question(
            'zh.ex.vjx2poiwhfm0sx',
            QUEJA,
            '¿Qué va a hacer Mark si el hotel no se comunica con él?',
            'Presentar una queja en internet',
            ['Volver al hotel', 'Pedir otra habitación', 'Llamar a la policía'],
            ['zh-b1-fouze'],
            'Mark escribe 希望您尽快跟我联系，否则我会在网上投诉.',
          ),
          question(
            'zh.ex.jxis086n761t0v',
            VECINOS,
            '¿Qué le promete Wang Ming a Zhao Jing?',
            'Que después de las diez no van a cantar más',
            ['Que se van a mudar', 'Que van a cantar más bajo', 'Que van a dormir a las diez'],
            ['zh-b1-jiejue'],
            'Wang Ming dice 十点以后我们就不唱歌了.',
          ),
          ex.orderWords(
            '希望 您 尽快 解决 这个 问题。',
            'Espero que resuelva este problema lo antes posible.',
            ['zh-b1-jiejue', 'zh-b1-jinkuai'],
            { id: 'zh.ex.8bose6z30tjgj1' },
          ),
          write(
            'Espero que resuelvan el problema lo antes posible.',
            'xīwàng nǐmen jǐnkuài jiějué wèntí',
            '希望你们尽快解决问题',
            ['zh-b1-jiejue', 'zh-b1-jinkuai'],
            {
              id: 'zh.ex.6pw88dg34pusq4',
              accepted: [
                'xīwàng nín jǐnkuài jiějué zhège wèntí',
                '希望您尽快解决这个问题',
                'xīwàng nǐmen jǐnkuài jiějué zhège wèntí',
                '希望你们尽快解决这个问题',
              ],
            },
          ),
          reply(
            '问题解决了吗？',
            'Responde que sí, que ya se resolvió.',
            'jiějué le',
            '解决了',
            ['zh-b1-jiejue'],
            {
              id: 'zh.ex.jkoweojcx53w12',
              accepted: [
                'yǐjīng jiějué le',
                '已经解决了',
                'wèntí jiějué le',
                '问题解决了',
                'wèntí yǐjīng jiějué le',
                '问题已经解决了',
              ],
            },
          ),
        ],
      },
    ],
  },
};

/** Tareas de escritura de la unidad (docs/ZH_B1.md): la guiada y la libre del final del B1. */
export const ZH_B1_U12_WRITING: readonly WritingTaskDef[] = [
  {
    ...b1,
    id: 'zh.b1.wt.tousu',
    kind: 'guided',
    codes: [],
    lesson: 'zh-b1-u12-l05',
    title: 'Una queja formal',
    instructions: `Escribe una queja formal a una tienda o a un hotel: saluda (尊敬的…), explica el problema y su causa (由于…因此), di qué hiciste y pide una solución (希望您尽快…, 否则…). ${howTo}`,
    prompts: [
      '你买的东西有什么问题？ (Nǐ mǎi de dōngxi yǒu shénme wèntí?)',
      '你希望他们怎么解决？ (Nǐ xīwàng tāmen zěnme jiějué?)',
    ],
    requirements: [
      pattern('greeting', 'Empiezas con 尊敬的…', [['尊敬', 'zūnjìng']]),
      pattern('cause', 'Explicas la causa (由于…因此 o 因为…所以)', [
        ['由于', 'yóuyú'],
        ['因此', 'yīncǐ'],
        ['因为', 'yīnwèi'],
      ]),
      pattern('request', 'Pides una solución (希望, 麻烦您, 尽快)', [
        ['希望', 'xīwàng'],
        ['麻烦', 'máfan'],
        ['尽快', 'jǐnkuài'],
      ]),
      ...common(4),
    ],
    model:
      '尊敬的经理：您好！我上个星期在网上买了一个洗衣机。由于洗衣机的质量有问题，因此用了三天就坏了。我给客服打电话了，可是问题还没有解决。我对你们很不满意。希望您尽快给我退款，否则我会投诉。谢谢！',
    modelReading:
      'Zūnjìng de jīnglǐ: nín hǎo! Wǒ shàng ge xīngqī zài wǎngshang mǎi le yí ge xǐyījī. Yóuyú xǐyījī de zhìliàng yǒu wèntí, yīncǐ yòng le sān tiān jiù huài le. Wǒ gěi kèfú dǎ diànhuà le, kěshì wèntí hái méiyǒu jiějué. Wǒ duì nǐmen hěn bù mǎnyì. Xīwàng nín jǐnkuài gěi wǒ tuìkuǎn, fǒuzé wǒ huì tóusù. Xièxie!',
    checklist: [
      'Empiezo con 尊敬的… y 您好.',
      'Explico el problema con 由于…因此.',
      'Pido una solución con 希望您尽快… y, si hace falta, 否则.',
    ],
  },
  {
    ...b1,
    id: 'zh.b1.wt.jiejue',
    kind: 'free',
    codes: [],
    lesson: 'zh-b1-u12-final',
    title: 'Un problema que resolviste',
    instructions: `Terminaste el B1: cuenta un problema que tuviste (un producto, un servicio, un vecino…), qué hiciste y cómo se resolvió. ${howTo}`,
    prompts: ['你有过什么问题？', '后来怎么解决的？'],
    requirements: [
      pattern(
        'problem',
        'Pista: cuenta el problema (坏了, 损坏, 质量, 噪音)',
        [
          ['坏了', 'huài le'],
          ['损坏', 'sǔnhuài'],
          ['质量', 'zhìliàng'],
          ['噪音', 'zàoyīn'],
        ],
        true,
      ),
      pattern(
        'solution',
        'Pista: cuenta cómo se resolvió (解决, 退货, 维修)',
        [
          ['解决', 'jiějué'],
          ['退货', 'tuìhuò'],
          ['维修', 'wéixiū'],
        ],
        true,
      ),
      ...common(5, true),
    ],
    model:
      '去年我买了一个新手机。用了一个月，屏幕就坏了。我给客服打电话，他们说手机还在保修，可以维修。可是我等了两个星期，手机还没修好。我很不满意，就投诉了。后来他们给我换了一个新手机。问题终于解决了！',
    modelReading:
      'Qùnián wǒ mǎi le yí ge xīn shǒujī. Yòng le yí ge yuè, píngmù jiù huài le. Wǒ gěi kèfú dǎ diànhuà, tāmen shuō shǒujī hái zài bǎoxiū, kěyǐ wéixiū. Kěshì wǒ děng le liǎng ge xīngqī, shǒujī hái méi xiū hǎo. Wǒ hěn bù mǎnyì, jiù tóusù le. Hòulái tāmen gěi wǒ huàn le yí ge xīn shǒujī. Wèntí zhōngyú jiějué le!',
    checklist: [
      'Cuento qué problema tuve.',
      'Cuento qué hice (llamé, me quejé, devolví…).',
      'Cuento cómo terminó, con 后来, 终于 o 结果.',
    ],
  },
];
