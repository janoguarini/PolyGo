import type { WritingTaskDef } from '../../../shared/writing';
import type { ZhUnitDef } from '../../zh-course';
import { dialogue, ex, question, reading, reply, tone, w, write, ZH_B1_RATE } from '../helpers';
import { b1, common, howTo, pattern } from './writing-helpers';

/**
 * Chino B1 U5 «Trabajo y estudios» (docs/ZH_B1.md §3): oraciones con 把 (把 + objeto + verbo + resultado o
 * destino: 把报告写完, 把文件发给经理, 把简历放在桌子上), 您 en el trabajo y el correo formal (尊敬的…,
 * 您好, 关于…, 请您…, 谢谢您). Cultura: postularse en una empresa de Cantón, becas para estudiar en China.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const ANUNCIO = reading(
  'zh.stim.b1-u5-zhaopin',
  'ad',
  'Un aviso de trabajo de una agencia de viajes de Cantón.',
  [
    '广州一家旅游公司在找新同事。',
    '你的专业是西班牙语，也会说英语。',
    '你有两年工作经验。',
    '你要负责公司的西班牙语文件。',
    '工资很好，周末不加班。',
    '想申请的人，请把简历发给我们。',
  ],
  { title: '我们在找新同事！' },
);

const ENTREVISTA = dialogue(
  'zh.stim.b1-u5-mianshi',
  'Zhao Jing tiene una entrevista de trabajo con el gerente de la agencia.',
  [
    ['经理', '赵静，你好。请坐。'],
    ['赵静', '您好！谢谢您给我这个面试的机会。'],
    ['经理', '你为什么想申请这个工作？'],
    ['赵静', '我的专业是西班牙语，我对旅游也很感兴趣。'],
    ['经理', '你有工作经验吗？'],
    ['赵静', '有。我在一家公司工作过两年，负责跟客户联系。'],
    ['经理', '我们有的时候要加班，你可以吗？'],
    ['赵静', '没问题。'],
  ],
  ZH_B1_RATE,
);

const CORREO = reading(
  'zh.stim.b1-u5-anpai',
  'email',
  'La gerente Zhang le escribe a su equipo sobre la semana que viene.',
  [
    '大家好！',
    '关于下个星期的工作，我是这样安排的：',
    '星期一上午九点开会，请大家把报告写完。',
    '星期三王明去广州，跟客户见面。',
    '星期五以前，请把文件发给我。',
    '这个星期大家可能要加班，谢谢大家！',
  ],
  { from: '张经理', to: '大家' },
);

const BECA = dialogue(
  'zh.stim.b1-u5-jiangxuejin',
  'Mark y Lin Xiaoyu, dos estudiantes, hablan de una beca.',
  [
    ['马克', '小雨，你申请奖学金了吗？'],
    ['林小雨', '申请了。我昨天把简历发给学校了。'],
    ['马克', '我也想申请，可是我不知道怎么写。'],
    ['林小雨', '你可以跟陈老师联系，他负责这个奖学金。'],
    ['马克', '如果有奖学金，我就不用在咖啡馆工作了。'],
    ['林小雨', '对！你一定要试试。'],
  ],
  ZH_B1_RATE,
);

export const ZH_B1_U05: ZhUnitDef = {
  names: ['广州'],
  support: ['放', '上午'],
  unit: {
    position: 5,
    title: 'Trabajo y estudios',
    titleEn: '工作和学习 Work and studies',
    description:
      'Postúlate a un puesto, preséntate en una entrevista, organiza el trabajo con 把 (把报告写完) y escribe un correo formal.',
    emoji: '💼',
    objective:
      'Puedes postularte a un puesto, presentarte en una entrevista, decir qué hiciste con las cosas en el trabajo (把…) y escribir un correo formal.',
    grammar: {
      title: '把 + objeto + verbo + resultado · el correo formal',
      explanation:
        'Con 把 el objeto va antes del verbo para decir qué haces con él y cómo termina: sujeto + 把 + objeto + verbo + algo más. El verbo nunca va solo: lleva un resultado (写完, 做好), un destinatario (发给经理) o un lugar (放在桌子上). 请把报告写完 (termina el informe, por favor). En el trabajo se usa 您 con el jefe, los clientes y los desconocidos. Un correo formal empieza con 尊敬的 + nombre o cargo (尊敬的张经理：), saluda con 您好！, presenta el tema con 关于…, pide con 请您… y se despide con 谢谢您 (y en papel, con la fórmula 此致敬礼).',
      examples: [
        { target: '请把报告写完。', base: 'Termina de escribir el informe, por favor.' },
        { target: '我把文件发给经理了。', base: 'Le mandé el documento al gerente.' },
        { target: '尊敬的张经理：您好！', base: 'Estimada gerente Zhang: ¡Buenos días!' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U5), sin revisión nativa. Revisar: (1) 把 con resultado (写完), destinatario (发给) y lugar (放在); (2) 经验 (experiencia práctica) frente a 经历 (U1): «两年工作经历» también se dice, por eso no se usa como distractor; (3) 老板 (dueño o jefe, coloquial) frente a 经理 (gerente); (4) el correo formal: 尊敬的…, 您好, 关于…, 请您跟我联系, 谢谢您; 此致敬礼 sólo se menciona; (5) 专业 traducido como «carrera, especialidad»; (6) 放 como apoyo; (7) en la escritura «你们公司» en lugar de 贵公司 (más formal, no enseñado).',
    },
    words: [
      w(
        'zh-b1-shenqing',
        '申请',
        'shēnqǐng',
        'solicitar, postularse',
        '我想申请这个工作。',
        'Quiero postularme a este trabajo.',
        ['work'],
        { acceptedTranslations: ['solicitar', 'postularse', 'aplicar'] },
      ),
      w(
        'zh-b1-mianshi',
        '面试',
        'miànshì',
        'entrevista de trabajo',
        '明天上午我去面试。',
        'Mañana por la mañana tengo una entrevista de trabajo.',
        ['work'],
        { acceptedTranslations: ['entrevista'], emoji: '🤝' },
      ),
      w(
        'zh-b1-jingyan',
        '经验',
        'jīngyàn',
        'experiencia (práctica)',
        '我有两年工作经验。',
        'Tengo dos años de experiencia laboral.',
        ['work'],
        { acceptedTranslations: ['experiencia laboral'] },
      ),
      w(
        'zh-b1-jianli',
        '简历',
        'jiǎnlì',
        'currículum',
        '请把简历发给我们。',
        'Envíennos su currículum, por favor.',
        ['work'],
        { acceptedTranslations: ['CV', 'curriculum'], emoji: '📄' },
      ),
      w(
        'zh-b1-fuze',
        '负责',
        'fùzé',
        'encargarse de',
        '我负责写报告。',
        'Me encargo de escribir los informes.',
        ['work'],
        { acceptedTranslations: ['ser responsable de', 'estar a cargo de'] },
      ),
      w(
        'zh-b1-gongzi',
        '工资',
        'gōngzī',
        'sueldo',
        '这个工作工资很高。',
        'Este trabajo tiene un sueldo alto.',
        ['work', 'money'],
        { acceptedTranslations: ['salario'], emoji: '💰' },
      ),
      w(
        'zh-b1-baogao',
        '报告',
        'bàogào',
        'informe',
        '请把报告写完。',
        'Termina de escribir el informe, por favor.',
        ['work'],
        { acceptedTranslations: ['reporte'] },
      ),
      w(
        'zh-b1-wenjian',
        '文件',
        'wénjiàn',
        'documento, archivo',
        '我把文件发给经理了。',
        'Le mandé el documento al gerente.',
        ['work'],
        { acceptedTranslations: ['documento', 'archivo'], emoji: '🗂️' },
      ),
      w(
        'zh-b1-laoban',
        '老板',
        'lǎobǎn',
        'jefe, dueño',
        '我们老板人很好。',
        'Nuestro jefe es muy buena persona.',
        ['work', 'people'],
        { acceptedTranslations: ['jefe', 'dueño', 'patrón'] },
      ),
      w(
        'zh-b1-zunjing',
        '尊敬',
        'zūnjìng',
        'estimado, respetar',
        '尊敬的张经理：您好！',
        'Estimada gerente Zhang: ¡Buenos días!',
        ['work', 'writing'],
        { acceptedTranslations: ['estimado', 'respetar'] },
      ),
      w(
        'zh-b1-guanyu',
        '关于',
        'guānyú',
        'sobre, acerca de',
        '关于这个问题，我想跟您联系。',
        'Sobre este tema, quería ponerme en contacto con usted.',
        ['grammar', 'writing'],
        { acceptedTranslations: ['sobre', 'acerca de', 'con respecto a'] },
      ),
      w(
        'zh-b1-jiaban',
        '加班',
        'jiābān',
        'hacer horas extra',
        '我们公司常常加班。',
        'En nuestra empresa a menudo hacemos horas extra.',
        ['work'],
        { acceptedTranslations: ['horas extra', 'trabajar horas extra'] },
      ),
      w(
        'zh-b1-cizhi',
        '辞职',
        'cízhí',
        'renunciar',
        '他上个月辞职了。',
        'Renunció el mes pasado.',
        ['work'],
        { acceptedTranslations: ['dimitir', 'renunciar al trabajo'] },
      ),
      w(
        'zh-b1-zhuanye',
        '专业',
        'zhuānyè',
        'carrera, especialidad',
        '我的专业是西班牙语。',
        'Mi carrera es Lengua Española.',
        ['studies'],
        { acceptedTranslations: ['carrera', 'especialidad', 'profesional'] },
      ),
      w(
        'zh-b1-jiangxuejin',
        '奖学金',
        'jiǎngxuéjīn',
        'beca',
        '我想申请奖学金。',
        'Quiero solicitar una beca.',
        ['studies'],
        { emoji: '🎓' },
      ),
      w(
        'zh-b1-kehu',
        '客户',
        'kèhù',
        'cliente',
        '我的客户很多。',
        'Tengo muchos clientes.',
        ['work', 'people'],
        { acceptedTranslations: ['clientes'] },
      ),
      w(
        'zh-b1-lianxi',
        '联系',
        'liánxì',
        'contactar',
        '如果有问题，请跟我联系。',
        'Si hay algún problema, comuníquese conmigo.',
        ['work'],
        { acceptedTranslations: ['ponerse en contacto', 'comunicarse', 'contacto'] },
      ),
      w(
        'zh-b1-anpai',
        '安排',
        'ānpái',
        'organizar',
        '下个星期的工作我是这样安排的。',
        'Así organicé el trabajo de la semana que viene.',
        ['work'],
        { acceptedTranslations: ['planificar', 'arreglar', 'organización'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: '申请工作',
        objective: 'Postularte a un puesto y hablar de tu carrera y tu experiencia.',
        intro: {
          explanation:
            '申请 es solicitar o postularse: 申请工作, 申请奖学金. 简历 es el currículum. 经验 es la experiencia práctica, la de trabajo (工作经验), distinta de 经历, que es algo que viviste. 专业 es la carrera o especialidad: 你的专业是什么？',
          examples: [
            { target: '我想申请这个工作。', base: 'Quiero postularme a este trabajo.' },
            { target: '我有两年工作经验。', base: 'Tengo dos años de experiencia laboral.' },
          ],
        },
        takeaways: [
          'Dices a qué te postulas con 申请.',
          'Hablas de tu carrera (专业) y tu experiencia (经验).',
        ],
        exercises: [
          ex.translationChoice(
            '经验',
            'experiencia (práctica)',
            ['experiencia (vivida)', 'currículum', 'carrera, especialidad'],
            ['zh-b1-jingyan'],
            {
              id: 'zh.ex.794rn2j3m1jqwr',
              explanation: '经验 es la experiencia práctica; 经历 (U1) es una experiencia vivida.',
            },
          ),
          ex.matchPairs(
            [
              ['申请', 'solicitar, postularse'],
              ['简历', 'currículum'],
              ['经验', 'experiencia (práctica)'],
              ['专业', 'carrera, especialidad'],
            ],
            ['zh-b1-shenqing', 'zh-b1-jianli', 'zh-b1-jingyan', 'zh-b1-zhuanye'],
            { id: 'zh.ex.238k4w7u661n3o' },
          ),
          ex.fillBlank(
            '我想___这个工作。',
            'Quiero postularme a este trabajo.',
            '申请',
            ['简历', '专业', '经验'],
            ['zh-b1-shenqing'],
            {
              id: 'zh.ex.699kzot296l3ap',
              explanation: '申请 + lo que pides: 申请工作.',
            },
          ),
          ex.fillBlank(
            '我有两年工作___。',
            'Tengo dos años de experiencia laboral.',
            '经验',
            ['申请', '简历', '专业'],
            ['zh-b1-jingyan'],
            {
              id: 'zh.ex.wf9zjht68hhjwb',
              skill: 'vocabulary',
              explanation: '工作经验: experiencia laboral.',
            },
          ),
          tone('简历', 'jiǎnlì', ['jiānlì', 'jiǎnlí', 'jiànlǐ'], ['zh-b1-jianli'], {
            id: 'zh.ex.pt2x54xrv4oj4r',
          }),
          ex.listenChoice(
            '你的专业是什么？',
            ['你的工作是什么？', '你的简历在哪儿？', '你的爱好是什么？'],
            ['zh-b1-zhuanye'],
            { id: 'zh.ex.rlqqrpwr16ee7m' },
          ),
          ex.orderWords(
            '我的 专业 是 西班牙语。',
            'Mi carrera es Lengua Española.',
            ['zh-b1-zhuanye'],
            { id: 'zh.ex.yds1wb12qqqbk8' },
          ),
          write(
            'Tengo tres años de experiencia laboral.',
            'wǒ yǒu sān nián gōngzuò jīngyàn',
            '我有三年工作经验',
            ['zh-b1-jingyan'],
            {
              id: 'zh.ex.1g86kq9p5lwkj6',
              accepted: ['wǒ yǒu sān nián de gōngzuò jīngyàn', '我有三年的工作经验'],
            },
          ),
          reply(
            '你的专业是什么？',
            'Di qué estudias o estudiaste (por ejemplo, inglés).',
            'wǒ de zhuānyè shì Yīngyǔ',
            '我的专业是英语',
            ['zh-b1-zhuanye'],
            {
              id: 'zh.ex.gvgjs2ux0uum5c',
              accepted: [
                'Yīngyǔ',
                '英语',
                'wǒ de zhuānyè shì Xībānyáyǔ',
                '我的专业是西班牙语',
                'wǒ de zhuānyè shì Zhōngwén',
                '我的专业是中文',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: '面试',
        objective: 'Hablar de una entrevista, del sueldo y de las condiciones del trabajo.',
        intro: {
          explanation:
            '面试 es la entrevista de trabajo: 我去面试. En el trabajo se usa 您 con el jefe, los clientes y los desconocidos. 老板 es el jefe o el dueño de un negocio (más coloquial que 经理, gerente). 工资 es el sueldo, 加班 hacer horas extra y 辞职 renunciar.',
          examples: [
            {
              target: '明天上午我去面试。',
              base: 'Mañana por la mañana tengo una entrevista de trabajo.',
            },
            {
              target: '我们公司常常加班。',
              base: 'En nuestra empresa a menudo hacemos horas extra.',
            },
          ],
        },
        takeaways: [
          'Hablas de la entrevista, el sueldo y el jefe.',
          'Cuentas que alguien renunció o hace horas extra.',
        ],
        exercises: [
          ex.translationChoice(
            '面试',
            'entrevista de trabajo',
            ['sueldo', 'hacer horas extra', 'renunciar'],
            ['zh-b1-mianshi'],
            { id: 'zh.ex.ovkinx0oe3x7pw' },
          ),
          ex.matchPairs(
            [
              ['工资', 'sueldo'],
              ['老板', 'jefe, dueño'],
              ['加班', 'hacer horas extra'],
              ['辞职', 'renunciar'],
            ],
            ['zh-b1-gongzi', 'zh-b1-laoban', 'zh-b1-jiaban', 'zh-b1-cizhi'],
            { id: 'zh.ex.pkuoxxh7dt7yvq' },
          ),
          ex.fillBlank(
            '明天上午我去___。',
            'Mañana por la mañana tengo una entrevista de trabajo.',
            '面试',
            ['工资', '老板', '简历'],
            ['zh-b1-mianshi'],
            {
              id: 'zh.ex.wdjhj0kq3kcb64',
              skill: 'vocabulary',
              explanation: '去面试: ir a una entrevista de trabajo.',
            },
          ),
          ex.fillBlank(
            '这个工作___很高，可是常常加班。',
            'Este trabajo tiene un sueldo alto, pero a menudo hay que hacer horas extra.',
            '工资',
            ['老板', '面试', '专业'],
            ['zh-b1-gongzi', 'zh-b1-jiaban'],
            {
              id: 'zh.ex.1a9rhf8ruoox4e',
              skill: 'vocabulary',
              explanation: '工资很高: el sueldo es alto.',
            },
          ),
          tone('工资', 'gōngzī', ['gòngzī', 'gōngzǐ', 'gǒngzí'], ['zh-b1-gongzi'], {
            id: 'zh.ex.wnxtoq052p7mp6',
          }),
          ex.listenChoice(
            '他上个月辞职了。',
            ['他上个月加班了。', '他下个月辞职。', '他上个月面试了。'],
            ['zh-b1-cizhi'],
            { id: 'zh.ex.szexme7lmf78un' },
          ),
          ex.orderWords(
            '我们 公司 常常 加班。',
            'En nuestra empresa a menudo hacemos horas extra.',
            ['zh-b1-jiaban'],
            { id: 'zh.ex.adfgzk1p06wc0a' },
          ),
          ex.translationChoice(
            '老板',
            'jefe, dueño',
            ['sueldo', 'entrevista de trabajo', 'carrera, especialidad'],
            ['zh-b1-laoban'],
            { id: 'zh.ex.gqzsx3brzm0x6i' },
          ),
          write('¿Por qué renunciaste?', 'nǐ wèishénme cízhí', '你为什么辞职', ['zh-b1-cizhi'], {
            id: 'zh.ex.4fe8zzdj10penh',
            accepted: ['nǐ wèishénme cízhí le', '你为什么辞职了'],
          }),
          reply(
            '你喜欢加班吗？',
            'Responde que no te gusta hacer horas extra.',
            'wǒ bù xǐhuan jiābān',
            '我不喜欢加班',
            ['zh-b1-jiaban'],
            {
              id: 'zh.ex.qma5cm1gcoxdhu',
              accepted: [
                'bù xǐhuan',
                '不喜欢',
                'wǒ bú tài xǐhuan jiābān',
                '我不太喜欢加班',
                'bú tài xǐhuan',
                '不太喜欢',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: '把报告写完',
        objective: 'Decir qué haces con las cosas en el trabajo con 把.',
        intro: {
          explanation:
            'Con 把 (lo viste en A2) pones el objeto antes del verbo para decir qué haces con él y cómo termina: 把 + objeto + verbo + resultado o destino. 把报告写完 (terminar de escribir el informe), 把文件发给经理 (mandarle el documento al gerente), 把简历放在桌子上 (dejar el currículum sobre la mesa). El verbo nunca va solo: lleva 完, 好, 给…, 在…. 负责 es encargarse de algo y 安排 organizar.',
          examples: [
            { target: '请把报告写完。', base: 'Termina de escribir el informe, por favor.' },
            { target: '我把文件发给经理了。', base: 'Le mandé el documento al gerente.' },
          ],
        },
        takeaways: [
          'Usas 把 + objeto + verbo + 完 / 给 / 在.',
          'Dices de qué te encargas con 负责.',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['报告', 'informe'],
              ['文件', 'documento, archivo'],
              ['负责', 'encargarse de'],
              ['安排', 'organizar'],
            ],
            ['zh-b1-baogao', 'zh-b1-wenjian', 'zh-b1-fuze', 'zh-b1-anpai'],
            { id: 'zh.ex.a7a8m2x9s5umqo' },
          ),
          ex.fillBlank(
            '请___报告写完。',
            'Termina de escribir el informe, por favor.',
            '把',
            ['被', '给', '跟'],
            ['zh-b1-baogao'],
            {
              id: 'zh.ex.x0yo8q7o017qdd',
              explanation: '把 + objeto + verbo + resultado: 把报告写完.',
            },
          ),
          ex.fillBlank(
            '我把文件发___经理了。',
            'Le mandé el documento al gerente.',
            '给',
            ['在', '到', '对'],
            ['zh-b1-wenjian'],
            {
              id: 'zh.ex.pdzmb4w7xjnvrx',
              explanation: '发给 + persona: mandarle algo a alguien.',
            },
          ),
          ex.fillBlank(
            '请把简历放___桌子上。',
            'Deja el currículum sobre la mesa, por favor.',
            '在',
            ['给', '完', '好'],
            ['zh-b1-jianli'],
            {
              id: 'zh.ex.zzjrtr24hhcf7o',
              explanation: '放在 + lugar: dejar algo en un lugar.',
            },
          ),
          tone('文件', 'wénjiàn', ['wènjiàn', 'wénjiān', 'wěnjián'], ['zh-b1-wenjian'], {
            id: 'zh.ex.swsymz2wdtahch',
          }),
          ex.listenChoice(
            '我把报告写完了。',
            ['我把报告写好了。', '我没把报告写完。', '我把文件写完了。'],
            ['zh-b1-baogao'],
            { id: 'zh.ex.27gytlv6a6y5e8' },
          ),
          question(
            'zh.ex.ik0jv8gh6acpsu',
            ANUNCIO,
            '¿A quién busca la agencia?',
            'A alguien que estudió español, habla inglés y tiene dos años de experiencia',
            [
              'A un estudiante sin experiencia',
              'A un guía que hable japonés',
              'A alguien para trabajar los fines de semana',
            ],
            ['zh-b1-jingyan'],
            'El aviso dice 你的专业是西班牙语，也会说英语 y 你有两年工作经验.',
          ),
          question(
            'zh.ex.iz97na4vayrejy',
            ANUNCIO,
            '¿Qué hay que hacer para postularse?',
            'Mandar el currículum',
            ['Llamar por teléfono al jefe', 'Ir a la oficina el lunes', 'Escribir un informe'],
            ['zh-b1-jianli'],
            'El aviso termina con 想申请的人，请把简历发给我们.',
          ),
          write(
            'Le mandé el documento al gerente.',
            'wǒ bǎ wénjiàn fā gěi jīnglǐ le',
            '我把文件发给经理了',
            ['zh-b1-wenjian'],
            { id: 'zh.ex.vpn1q1s0w95caa' },
          ),
          reply(
            '你负责什么工作？',
            'Di de qué te encargas en el trabajo (por ejemplo, de escribir los informes).',
            'wǒ fùzé xiě bàogào',
            '我负责写报告',
            ['zh-b1-fuze', 'zh-b1-baogao'],
            {
              id: 'zh.ex.0dzgbo9a16b49o',
              accepted: [
                'xiě bàogào',
                '写报告',
                'wǒ fùzé ānpái kāihuì',
                '我负责安排开会',
                'wǒ fùzé wénjiàn',
                '我负责文件',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: '正式的邮件',
        objective: 'Escribir y entender un correo formal.',
        intro: {
          explanation:
            'Un correo formal empieza con 尊敬的 + nombre o cargo (尊敬的张经理：), saluda con 您好！, presenta el tema con 关于… (sobre…), pide con 请您… y se despide con 谢谢您. En papel se cierra con la fórmula 此致敬礼 (saludos cordiales). 联系 es contactar (跟…联系) y 客户 el cliente de una empresa.',
          examples: [
            { target: '尊敬的张经理：您好！', base: 'Estimada gerente Zhang: ¡Buenos días!' },
            {
              target: '关于这个问题，请您跟我联系。',
              base: 'Sobre este tema, comuníquese conmigo, por favor.',
            },
          ],
        },
        takeaways: [
          'Empiezas un correo formal con 尊敬的… y 您好.',
          'Presentas el tema con 关于 y pides contacto con 请您跟我联系.',
        ],
        exercises: [
          ex.translationChoice(
            '关于',
            'sobre, acerca de',
            ['estimado, respetar', 'contactar', 'cliente'],
            ['zh-b1-guanyu'],
            { id: 'zh.ex.cjvybsfyx6io3d' },
          ),
          ex.matchPairs(
            [
              ['尊敬', 'estimado, respetar'],
              ['关于', 'sobre, acerca de'],
              ['联系', 'contactar'],
              ['客户', 'cliente'],
            ],
            ['zh-b1-zunjing', 'zh-b1-guanyu', 'zh-b1-lianxi', 'zh-b1-kehu'],
            { id: 'zh.ex.3tn2zuzd253yin' },
          ),
          ex.fillBlank(
            '___的张经理：您好！',
            'Estimada gerente Zhang: ¡Buenos días!',
            '尊敬',
            ['关于', '联系', '客户'],
            ['zh-b1-zunjing'],
            {
              id: 'zh.ex.ztszgq9543lf87',
              explanation: '尊敬的 + cargo o nombre abre un correo formal.',
            },
          ),
          ex.fillBlank(
            '如果有问题，请跟我___。',
            'Si hay algún problema, comuníquese conmigo.',
            '联系',
            ['关于', '尊敬', '客户'],
            ['zh-b1-lianxi'],
            {
              id: 'zh.ex.pxdhy3tnl4dcqq',
              explanation: '跟 + persona + 联系: ponerse en contacto con alguien.',
            },
          ),
          tone('客户', 'kèhù', ['kēhù', 'kèhú', 'kěhǔ'], ['zh-b1-kehu'], {
            id: 'zh.ex.ezexqd19oemmpe',
          }),
          ex.listenChoice(
            '关于这个问题，我想跟您联系。',
            [
              '关于这个工作，我想跟您联系。',
              '关于这个问题，我想跟您见面。',
              '我没有问题，谢谢您。',
            ],
            ['zh-b1-guanyu', 'zh-b1-lianxi'],
            { id: 'zh.ex.miqo3wihc8thpd' },
          ),
          question(
            'zh.ex.5f2yzh8xgep2p1',
            ENTREVISTA,
            '¿Por qué quiere Zhao Jing ese trabajo?',
            'Estudió español y le interesa el turismo',
            [
              'Porque el sueldo es alto',
              'Porque vive cerca de la oficina',
              'Porque no tiene trabajo',
            ],
            ['zh-b1-zhuanye'],
            'Ella responde 我的专业是西班牙语，我对旅游也很感兴趣.',
          ),
          question(
            'zh.ex.ihfw8e5mlzphxo',
            ENTREVISTA,
            '¿De qué se encargaba en su trabajo anterior?',
            'De contactar a los clientes',
            ['De escribir informes', 'De organizar viajes', 'De enseñar inglés'],
            ['zh-b1-kehu'],
            'Ella dice 我在一家公司工作过两年，负责跟客户联系.',
          ),
          write(
            'Por favor, comuníquese conmigo.',
            'qǐng nín gēn wǒ liánxì',
            '请您跟我联系',
            ['zh-b1-lianxi'],
            {
              id: 'zh.ex.0wy70hghhac6q2',
              accepted: [
                'qǐng gēn wǒ liánxì',
                '请跟我联系',
                'qǐng nín hé wǒ liánxì',
                '请您和我联系',
              ],
            },
          ),
          reply(
            '你的客户多吗？',
            'Responde que tienes muchos clientes.',
            'wǒ de kèhù hěn duō',
            '我的客户很多',
            ['zh-b1-kehu'],
            {
              id: 'zh.ex.5behtj17n71ivn',
              accepted: ['hěn duō', '很多', 'wǒ yǒu hěn duō kèhù', '我有很多客户'],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: '工作和学习',
        objective: 'Organizar la semana de trabajo y hablar de becas.',
        intro: {
          explanation:
            'En la oficina y en la universidad se combinan 把 y el registro formal: 请大家把报告写完, 我已经把简历发给学校了. 奖学金 es la beca: 申请奖学金. 安排 es organizar: 我是这样安排的 (lo organicé así).',
          examples: [
            {
              target: '我已经把简历发给学校了。',
              base: 'Ya le mandé el currículum a la universidad.',
            },
            {
              target: '我想申请奖学金，去中国留学。',
              base: 'Quiero solicitar una beca para estudiar en China.',
            },
          ],
        },
        takeaways: ['Entiendes un correo que organiza la semana.', 'Hablas de solicitar una beca.'],
        exercises: [
          ex.translationChoice(
            '奖学金',
            'beca',
            ['sueldo', 'carrera, especialidad', 'currículum'],
            ['zh-b1-jiangxuejin'],
            { id: 'zh.ex.7ta0vubehr01ui' },
          ),
          ex.fillBlank(
            '我想申请___，去中国留学。',
            'Quiero solicitar una beca para estudiar en China.',
            '奖学金',
            ['工资', '报告', '老板'],
            ['zh-b1-jiangxuejin', 'zh-b1-shenqing'],
            {
              id: 'zh.ex.erzrtu5x73ikya',
              skill: 'vocabulary',
              explanation: 'Para estudiar se solicita una beca: 申请奖学金.',
            },
          ),
          tone(
            '奖学金',
            'jiǎngxuéjīn',
            ['jiāngxuéjīn', 'jiǎngxuéjìn', 'jiǎngxuějīn'],
            ['zh-b1-jiangxuejin'],
            { id: 'zh.ex.bwam2kabq4gokw' },
          ),
          ex.listenChoice(
            '我已经把简历发给学校了。',
            ['我已经把简历发给公司了。', '我还没把简历发给学校。', '我已经把报告发给学校了。'],
            ['zh-b1-jianli'],
            { id: 'zh.ex.j9y60lwr6v6gjl' },
          ),
          question(
            'zh.ex.sgs9594dhnqimq',
            CORREO,
            '¿Qué tiene que hacer el equipo antes del viernes?',
            'Mandarle los documentos a la gerente',
            ['Terminar los informes', 'Ir a Cantón', 'Llamar a los clientes'],
            ['zh-b1-wenjian'],
            'El correo dice 星期五以前，请把文件发给我. Los informes son para la reunión del lunes.',
          ),
          question(
            'zh.ex.el1e3hz1242o5z',
            CORREO,
            '¿Qué va a hacer Wang Ming el miércoles?',
            'Ir a Cantón a reunirse con clientes',
            ['Escribir el informe', 'Hacer una entrevista', 'Organizar la reunión'],
            ['zh-b1-kehu'],
            'El correo dice 星期三王明去广州，跟客户见面.',
          ),
          question(
            'zh.ex.guwitc6woztkzt',
            BECA,
            '¿Quién se encarga de la beca?',
            'El profesor Chen',
            ['Lin Xiaoyu', 'El gerente de una empresa', 'Mark'],
            ['zh-b1-fuze'],
            'Xiaoyu dice 你可以跟陈老师联系，他负责这个奖学金.',
          ),
          question(
            'zh.ex.ggbxohyzawjyui',
            BECA,
            '¿Qué cambiaría para Mark si consigue la beca?',
            'Ya no tendría que trabajar en la cafetería',
            [
              'Podría mudarse a Cantón',
              'Tendría que hacer horas extra',
              'Dejaría de estudiar chino',
            ],
            ['zh-b1-jiangxuejin'],
            'Mark dice 如果有奖学金，我就不用在咖啡馆工作了.',
          ),
          write(
            'Gracias por darme esta oportunidad.',
            'xièxie nín gěi wǒ zhège jīhuì',
            '谢谢您给我这个机会',
            ['zh-b1-jihui'],
            {
              id: 'zh.ex.ift0wf8l5tat0p',
              accepted: [
                'xièxie nǐ gěi wǒ zhège jīhuì',
                '谢谢你给我这个机会',
                'xièxie nín gěi wǒ zhège miànshì de jīhuì',
                '谢谢您给我这个面试的机会',
              ],
            },
          ),
          reply(
            '你申请奖学金了吗？',
            'Responde que sí, que ya la solicitaste.',
            'shēnqǐng le',
            '申请了',
            ['zh-b1-shenqing', 'zh-b1-jiangxuejin'],
            {
              id: 'zh.ex.c2nrn0x8tw6gwg',
              accepted: [
                'wǒ shēnqǐng le',
                '我申请了',
                'wǒ yǐjīng shēnqǐng le',
                '我已经申请了',
                'yǐjīng shēnqǐng le',
                '已经申请了',
              ],
            },
          ),
        ],
      },
    ],
  },
};

/** Tarea de escritura de la unidad (docs/ZH_B1.md). */
export const ZH_B1_U05_WRITING: readonly WritingTaskDef[] = [
  {
    ...b1,
    id: 'zh.b1.wt.qiuzhi',
    kind: 'guided',
    codes: [],
    lesson: 'zh-b1-u05-l05',
    title: 'Un correo formal para postularte a un puesto',
    instructions: `Escribe un correo formal para postularte a un puesto: saluda (尊敬的…, 您好), di a qué te postulas, cuenta tu carrera y tu experiencia, di qué enviaste (把…发给您) y despídete. ${howTo}`,
    prompts: [
      '你想申请什么工作？ (Nǐ xiǎng shēnqǐng shénme gōngzuò?)',
      '你有什么经验？ (Nǐ yǒu shénme jīngyàn?)',
    ],
    requirements: [
      pattern('greeting', 'Empiezas con 尊敬的…', [['尊敬', 'zūnjìng']]),
      pattern('apply', 'Dices a qué te postulas (申请)', [['申请', 'shēnqǐng']]),
      pattern('ba', 'Usas 把 (把简历发给…)', [['把', 'bǎ']]),
      pattern('formal', 'Tratas de 您 a quien lee', [['您', 'nín']]),
      ...common(4),
    ],
    model:
      '尊敬的张经理：您好！我叫马克，我想申请你们公司的工作。我的专业是中文，有两年工作经验。我已经把简历发给您了。如果有问题，请跟我联系。谢谢您！',
    modelReading:
      'Zūnjìng de Zhāng jīnglǐ: nín hǎo! Wǒ jiào Mǎkè, wǒ xiǎng shēnqǐng nǐmen gōngsī de gōngzuò. Wǒ de zhuānyè shì Zhōngwén, yǒu liǎng nián gōngzuò jīngyàn. Wǒ yǐjīng bǎ jiǎnlì fā gěi nín le. Rúguǒ yǒu wèntí, qǐng gēn wǒ liánxì. Xièxie nín!',
    checklist: [
      'Empiezo con 尊敬的… y 您好.',
      'Digo a qué me postulo y cuento mi carrera y mi experiencia.',
      'Uso 把 y trato de 您; termino con 谢谢您.',
    ],
  },
];
