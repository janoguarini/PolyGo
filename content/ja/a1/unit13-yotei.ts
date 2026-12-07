import type { JaUnitDef } from '../../ja-course';
import { JA_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A1 U13 «Días de la semana y planes» (docs/JA_A1_A2.md): los días de la semana (〜ようび) y
 * なんようび, el fin de semana, estar libre u ocupado (ひま / いそがしい), invitar con 〜ませんか y
 * aceptar con 〜ましょう, いっしょに, y las partículas finales ね (busca acuerdo) y よ (informa algo nuevo).
 * Cultura: para decir que no se usa una frase suave e incompleta (ちょっと…) en lugar de «no».
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const SASOI = dialogue(
  'ja.stim.a1-u13-sasoi',
  'Kenta invita a María a hacer algo el fin de semana.',
  [
    ['けんた', 'マリア さん、 どようび は ひま です か？'],
    ['マリア', 'どようび は ちょっと いそがしい です。'],
    ['けんた', 'そう です か。 じゃあ、 にちようび は？'],
    ['マリア', 'にちようび は ひま です よ。'],
    ['けんた', 'いっしょに えいが を 見ません か？'],
    ['マリア', 'いい です ね。 見ましょう！'],
  ],
  JA_A1_RATE,
);

const TANJOUBI = reading(
  'ja.stim.a1-u13-tanjoubi',
  'message',
  'Sakura les escribe un mensaje a sus amigos.',
  [
    'きんようび は わたし の たんじょうび です。',
    'どようび の よる、 わたし の いえ で パーティー を します。',
    '7時 から です。',
    'いっしょに 食べません か？',
  ],
  { from: 'さくら' },
);

const SCHEDULE = reading(
  'ja.stim.a1-u13-schedule',
  'schedule',
  'La semana del señor Tanaka, en su agenda.',
  [
    'げつようび から きんようび まで しごと です。',
    'すいようび の よる は 日本語 の べんきょう です。',
    'どようび は ともだち と サッカー を します。',
    'にちようび は ひま です。',
  ],
);

export const JA_A1_U13: JaUnitDef = {
  names: ['けんた', 'マリア', 'さくら', '田中'],
  support: [],
  readings: { 田中: 'Tanaka', '7時': 'shichiji' },
  unit: {
    position: 13,
    title: 'Días de la semana y planes',
    titleEn: 'いっしょに 行きませんか',
    description:
      'Los días de la semana, しゅうまつ, ひま y いそがしい, invitar con 〜ませんか, aceptar con 〜ましょう, y ね y よ al final de la frase.',
    emoji: '📅',
    objective:
      'Puedes decir qué día es, contar tus planes de la semana, decir si estás libre u ocupado, invitar a alguien a hacer algo juntos y aceptar o rechazar con cortesía.',
    grammar: {
      title: '〜ませんか · 〜ましょう · ね y よ',
      explanation:
        'Para invitar, el japonés pregunta en negativo: 見ません か？ (literalmente «¿no vemos?») suena amable y deja al otro libre de decir que no. Para aceptar o proponer con entusiasmo se usa ましょう: 見ましょう (¡veamos!). いっしょに significa juntos. Los días terminan todos en ようび y pueden llevar に: どようび に (el sábado). Al final de la frase, ね busca que el otro esté de acuerdo (como «¿no?») y よ avisa algo que el otro no sabe (como «te cuento»). Para decir que no, en Japón casi nunca se dice いいえ: se dice ちょっと… (es que…) y la otra persona entiende.',
      examples: [
        {
          target: 'どようび に いっしょに えいが を 見ません か？',
          base: '¿Vemos una película juntos el sábado?',
        },
        { target: 'いい です ね。 見ましょう！', base: '¡Buena idea! ¡Veámosla!' },
        { target: 'あした は にちようび です よ。', base: 'Mañana es domingo, te aviso.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U13). Revisar la naturalidad de las invitaciones con 〜ませんか y la respuesta いい です ね, el rechazo suave con ちょっと, el uso de ね y よ en cada frase, y «たんじょうび の パーティー» (más común sin の). Los días llevan に en algunas frases y は en otras (tema). Sin revisión nativa.',
    },
    words: [
      w(
        'ja-getsuyoubi',
        'げつようび',
        'getsuyōbi',
        'lunes',
        'げつようび に がっこう へ 行きます。',
        'El lunes voy a la escuela.',
        [],
        { emoji: '🌙' },
      ),
      w(
        'ja-kayoubi',
        'かようび',
        'kayōbi',
        'martes',
        'かようび は しごと です。',
        'El martes trabajo.',
        [],
        { emoji: '🔥' },
      ),
      w(
        'ja-suiyoubi',
        'すいようび',
        'suiyōbi',
        'miércoles',
        'すいようび に 日本語 を べんきょう します。',
        'El miércoles estudio japonés.',
        [],
        { emoji: '💧' },
      ),
      w(
        'ja-mokuyoubi',
        'もくようび',
        'mokuyōbi',
        'jueves',
        'もくようび は いそがしい です。',
        'El jueves estoy ocupado.',
        [],
        { emoji: '🌳' },
      ),
      w(
        'ja-kinyoubi',
        'きんようび',
        "kin'yōbi",
        'viernes',
        'きんようび に パーティー が あります',
        'El viernes hay una fiesta.',
        [],
        { emoji: '🪙' },
      ),
      w(
        'ja-doyoubi',
        'どようび',
        'doyōbi',
        'sábado',
        'どようび に えいが を 見ます。',
        'El sábado veo una película.',
        [],
      ),
      w(
        'ja-nichiyoubi',
        'にちようび',
        'nichiyōbi',
        'domingo',
        'にちようび は ひま です。',
        'El domingo estoy libre.',
        [],
        { emoji: '☀️' },
      ),
      w(
        'ja-nanyoubi',
        'なんようび',
        "nan'yōbi",
        '¿qué día de la semana?',
        'きょう は なんようび です か？',
        '¿Qué día es hoy?',
        [],
        { acceptedTranslations: ['¿qué día?'] },
      ),
      w(
        'ja-shuumatsu',
        'しゅうまつ',
        'shūmatsu',
        'fin de semana',
        'しゅうまつ に ともだち と サッカー を します。',
        'El fin de semana juego fútbol con mis amigos.',
        [],
      ),
      w(
        'ja-isshoni',
        'いっしょに',
        'isshoni',
        'juntos',
        'いっしょに 行きません か？',
        '¿Vamos juntos?',
        [],
        { acceptedTranslations: ['juntas', 'con alguien'] },
      ),
      w(
        'ja-tanjoubi',
        'たんじょうび',
        'tanjōbi',
        'cumpleaños',
        'あした は わたし の たんじょうび です。',
        'Mañana es mi cumpleaños.',
        [],
        { emoji: '🎂' },
      ),
      w(
        'ja-paatii',
        'パーティー',
        'pātī',
        'fiesta',
        'どようび に パーティー が あります よ。',
        'El sábado hay una fiesta, te aviso.',
        [],
        { emoji: '🎉' },
      ),
      w(
        'ja-p-ne',
        'ね',
        'ne',
        '¿no?, ¿verdad? (al final)',
        'この すし は おいしい です ね。',
        'Este sushi está rico, ¿no?',
        ['particle'],
      ),
      w(
        'ja-p-yo',
        'よ',
        'yo',
        '¡eh!, te aviso (al final)',
        'あした は にちようび です よ。',
        'Mañana es domingo, te aviso.',
        ['particle'],
      ),
      w(
        'ja-hima',
        'ひま',
        'hima',
        'libre, sin nada que hacer',
        'しゅうまつ は ひま です か',
        '¿Estás libre el fin de semana?',
        ['na-adjective'],
        { acceptedTranslations: ['libre', 'desocupado'] },
      ),
      w(
        'ja-isogashii',
        'いそがしい',
        'isogashii',
        'ocupado',
        'きょう は ちょっと いそがしい です。',
        'Hoy estoy un poco ocupado.',
        ['i-adjective'],
        { acceptedTranslations: ['ocupada'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'げつようび、かようび、すいようび',
        objective: 'Decir qué día es hoy y preguntar el día de la semana.',
        intro: {
          explanation:
            'Todos los días de la semana terminan en ようび (día). Cada uno lleva un elemento de la naturaleza: げつ es la luna (lunes, como en español), か el fuego, すい el agua. Para preguntar qué día es: なんようび です か？ Recuerda que きょう es hoy y あした, mañana.',
          examples: [
            { target: 'きょう は なんようび です か？', base: '¿Qué día es hoy?' },
            { target: 'きょう は げつようび です。', base: 'Hoy es lunes.' },
          ],
        },
        takeaways: [
          'Puedes decir lunes, martes y miércoles: げつようび, かようび, すいようび.',
          'Puedes preguntar qué día es con なんようび です か？',
        ],
        exercises: [
          ex.translationChoice(
            'げつようび',
            'lunes',
            ['martes', 'miércoles', 'domingo'],
            ['ja-getsuyoubi'],
            { id: 'ja.ex.xwow40ogn6jiqc' },
          ),
          ex.translationChoice(
            'かようび',
            'martes',
            ['lunes', 'jueves', 'sábado'],
            ['ja-kayoubi'],
            { id: 'ja.ex.7pbbrk1re3vjgw' },
          ),
          ex.translationChoice(
            'すいようび',
            'miércoles',
            ['viernes', 'martes', 'lunes'],
            ['ja-suiyoubi'],
            { id: 'ja.ex.d8g9rnhjozqjde', explanation: 'すい es el agua: el miércoles es el día del agua.' },
          ),
          ex.matchPairs(
            [
              ['げつようび', 'lunes'],
              ['かようび', 'martes'],
              ['すいようび', 'miércoles'],
              ['なんようび', '¿qué día de la semana?'],
            ],
            ['ja-getsuyoubi', 'ja-kayoubi', 'ja-suiyoubi', 'ja-nanyoubi'],
            { id: 'ja.ex.oar5alpdkjadwt' },
          ),
          ex.listenChoice(
            'きょう は かようび です。',
            ['きょう は すいようび です。', 'あした は かようび です。', 'きょう は げつようび です。'],
            ['ja-kayoubi'],
            { id: 'ja.ex.cpzqg8tet74bf2' },
          ),
          ex.fillBlank(
            'きょう は ___ です か？',
            '¿Qué día es hoy?',
            'なんようび',
            ['なんじ', 'なんさい', 'どこ'],
            ['ja-nanyoubi'],
            {
              id: 'ja.ex.7ykduh21ugl7rv',
              skill: 'vocabulary',
              explanation: 'なんようび pregunta el día de la semana; なんじ, la hora.',
            },
          ),
          ex.orderWords('あした は すいようび です', 'Mañana es miércoles.', ['ja-suiyoubi'], {
            id: 'ja.ex.uyzb814543y9mq',
          }),
          ex.translateWrite('Hoy es lunes.', 'きょう は げつようび です。', ['ja-getsuyoubi'], {
            id: 'ja.ex.b2p504eo5y46r8',
          }),
          ex.shortAnswer(
            'きょう は なんようび です か？',
            '¿Qué día es hoy? (Responde que hoy es martes.)',
            'きょう は かようび です。',
            ['かようび です。'],
            ['ja-kayoubi', 'ja-nanyoubi'],
            { id: 'ja.ex.fzix26bevfm5s6' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'もくようび から にちようび まで',
        objective: 'Nombrar el resto de los días y hablar del fin de semana.',
        intro: {
          explanation:
            'Siguen もく (el árbol, jueves), きん (el oro, viernes), ど (la tierra, sábado) y にち (el sol, domingo). El fin de semana es しゅうまつ. Con から y まで dices desde qué día y hasta qué día: げつようび から きんようび まで. Para decir qué haces un día, usa el día + に: どようび に えいが を 見ます.',
          examples: [
            {
              target: 'げつようび から きんようび まで しごと です。',
              base: 'Trabajo de lunes a viernes.',
            },
            { target: 'どようび に えいが を 見ます。', base: 'El sábado veo una película.' },
          ],
        },
        takeaways: [
          'Puedes nombrar los siete días de la semana.',
          'Puedes contar qué haces el fin de semana con しゅうまつ に.',
        ],
        exercises: [
          ex.translationChoice(
            'もくようび',
            'jueves',
            ['miércoles', 'viernes', 'domingo'],
            ['ja-mokuyoubi'],
            { id: 'ja.ex.qom79cngsojk8z' },
          ),
          ex.translationChoice(
            'きんようび',
            'viernes',
            ['sábado', 'jueves', 'martes'],
            ['ja-kinyoubi'],
            { id: 'ja.ex.vyc01zzm3j1ewj' },
          ),
          ex.matchPairs(
            [
              ['どようび', 'sábado'],
              ['にちようび', 'domingo'],
              ['きんようび', 'viernes'],
              ['しゅうまつ', 'fin de semana'],
            ],
            ['ja-doyoubi', 'ja-nichiyoubi', 'ja-kinyoubi', 'ja-shuumatsu'],
            { id: 'ja.ex.w8b5a867v2jgtq' },
          ),
          ex.listenChoice(
            'どようび に えいが を 見ます。',
            [
              'にちようび に えいが を 見ます。',
              'どようび に サッカー を します。',
              'きんようび に えいが を 見ます。',
            ],
            ['ja-doyoubi'],
            { id: 'ja.ex.rn2ebqkcmd17zj' },
          ),
          ex.fillBlank(
            '___ は どようび と にちようび です。',
            'El fin de semana es el sábado y el domingo.',
            'しゅうまつ',
            ['まいにち', 'きのう', 'あさ'],
            ['ja-shuumatsu', 'ja-doyoubi', 'ja-nichiyoubi'],
            { id: 'ja.ex.5oktcafdlja7yq', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'げつようび ___ きんようび まで しごと です。',
            'Trabajo de lunes a viernes.',
            'から',
            ['まで', 'を', 'の'],
            ['ja-getsuyoubi', 'ja-kinyoubi'],
            { id: 'ja.ex.5lq1fid7cg3mco', explanation: 'から marca el comienzo (desde) y まで, el final (hasta).' },
          ),
          question(
            'ja.ex.c6b61uqt8jo9h7',
            SCHEDULE,
            '¿Qué día está libre el señor Tanaka?',
            'El domingo.',
            ['El sábado.', 'El miércoles.', 'Ningún día.'],
            ['ja-nichiyoubi', 'ja-hima'],
            'La agenda dice «にちようび は ひま です»: el domingo está libre.',
          ),
          question(
            'ja.ex.asu4lxo6sol6lo',
            SCHEDULE,
            '¿Qué hace el señor Tanaka el sábado?',
            'Juega fútbol con sus amigos.',
            ['Trabaja.', 'Estudia japonés.', 'Ve una película.'],
            ['ja-doyoubi'],
            'La agenda dice «どようび は ともだち と サッカー を します».',
          ),
          ex.translateWrite(
            'El domingo veo una película.',
            'にちようび に えいが を 見ます。',
            ['ja-nichiyoubi'],
            { id: 'ja.ex.2bd9przmruhbpp', acceptedAnswers: ['にちようび は えいが を 見ます。'] },
          ),
          ex.translateWrite(
            'El fin de semana juego fútbol con mis amigos.',
            'しゅうまつ に ともだち と サッカー を します。',
            ['ja-shuumatsu'],
            {
              id: 'ja.ex.whnhuid6s6cwq0',
              acceptedAnswers: [
                'しゅうまつ は ともだち と サッカー を します。',
                'しゅうまつ ともだち と サッカー を します。',
              ],
            },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'ひま、いそがしい、ね、よ',
        objective: 'Decir si estás libre u ocupado y usar ね y よ al final.',
        intro: {
          explanation:
            'ひま (libre) es un adjetivo -na: ひま です, y en negativo ひま じゃ ありません. いそがしい (ocupado) es un adjetivo -i: いそがしい です, y en negativo いそがしくない です. Al final de la frase, ね busca que el otro esté de acuerdo, como «¿no?»; よ le cuenta al otro algo que no sabe, como «te aviso». Van separadas, después de です.',
          examples: [
            { target: 'しゅうまつ は ひま です か？', base: '¿Estás libre el fin de semana?' },
            {
              target: 'この ラーメン は おいしい です ね。',
              base: 'Este ramen está rico, ¿no?',
            },
          ],
        },
        takeaways: [
          'Puedes decir que estás libre (ひま) u ocupado (いそがしい).',
          'Puedes usar ね para buscar acuerdo y よ para avisar algo.',
        ],
        exercises: [
          ex.translationChoice(
            'ひま',
            'libre, sin nada que hacer',
            ['ocupado', 'juntos', 'fin de semana'],
            ['ja-hima'],
            { id: 'ja.ex.s3xjm2pr7hewq1' },
          ),
          ex.translationChoice(
            'いそがしい',
            'ocupado',
            ['libre, sin nada que hacer', 'cansado', 'cumpleaños'],
            ['ja-isogashii'],
            { id: 'ja.ex.uoniwwx0utgv3d' },
          ),
          ex.listenChoice(
            'きょう は ちょっと いそがしい です。',
            [
              'きょう は とても いそがしい です。',
              'きょう は ちょっと ひま です。',
              'あした は ちょっと いそがしい です。',
            ],
            ['ja-isogashii'],
            { id: 'ja.ex.eczan0i1y3os0d' },
          ),
          ex.fillBlank(
            'この ラーメン は おいしい です ___。',
            'Este ramen está rico, ¿no?',
            'ね',
            ['よ', 'か', 'を'],
            ['ja-p-ne'],
            {
              id: 'ja.ex.kjljdsomhyvrlf',
              explanation: 'ね busca que el otro esté de acuerdo: es el «¿no?» del español.',
            },
          ),
          ex.fillBlank(
            'あした は にちようび です ___。',
            'Mañana es domingo, te aviso.',
            'よ',
            ['ね', 'を', 'の'],
            ['ja-p-yo'],
            {
              id: 'ja.ex.0r4fnf8k2dfsqu',
              explanation: 'よ cuenta algo que el otro no sabe o olvidó: «te aviso».',
            },
          ),
          ex.fillBlank(
            'にちようび は ひま ___ ありません。',
            'El domingo no estoy libre.',
            'じゃ',
            ['か', 'の', 'を'],
            ['ja-hima'],
            {
              id: 'ja.ex.r8eccy43qodtgx',
              explanation: 'ひま es un adjetivo -na: el negativo es ひま じゃ ありません.',
            },
          ),
          ex.matchPairs(
            [
              ['ひま', 'libre, sin nada que hacer'],
              ['いそがしい', 'ocupado'],
              ['ね', '¿no?, ¿verdad? (al final)'],
              ['よ', '¡eh!, te aviso (al final)'],
            ],
            ['ja-hima', 'ja-isogashii', 'ja-p-ne', 'ja-p-yo'],
            { id: 'ja.ex.8pr6weq6ht61ij' },
          ),
          ex.orderWords(
            'しゅうまつ は ひま です か',
            '¿Estás libre el fin de semana?',
            ['ja-hima', 'ja-shuumatsu'],
            { id: 'ja.ex.s9u1rggy3wpahw' },
          ),
          ex.translateWrite(
            'Hoy estoy un poco ocupado.',
            'きょう は ちょっと いそがしい です。',
            ['ja-isogashii'],
            { id: 'ja.ex.zu6l647w59oxvx', acceptedAnswers: ['きょう は ちょっと いそがしい です よ。'] },
          ),
          ex.shortAnswer(
            'どようび は ひま です か？',
            '¿Estás libre el sábado? (Responde que sí, que estás libre, y avísale con よ.)',
            'はい、 ひま です よ。',
            ['はい、 ひま です。', 'はい、 どようび は ひま です よ。', 'はい、 どようび は ひま です。'],
            ['ja-hima', 'ja-p-yo'],
            { id: 'ja.ex.kwl1c90xwuu1ep' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'いっしょに 行きませんか',
        objective: 'Invitar con 〜ませんか y aceptar con 〜ましょう.',
        intro: {
          explanation:
            'Para invitar, se pone el verbo en negativo y se agrega か: 行きません か？ (¿vamos?). Suena más amable que una pregunta afirmativa, porque deja al otro decir que no. Para aceptar: いい です ね (¡buena idea!) y el verbo con ましょう: 行きましょう (¡vamos!). いっしょに (juntos) va antes del verbo.',
          examples: [
            { target: 'いっしょに ごはん を 食べません か？', base: '¿Comemos juntos?' },
            { target: 'いい です ね。 行きましょう！', base: '¡Buena idea! ¡Vamos!' },
          ],
        },
        takeaways: [
          'Puedes invitar a alguien con いっしょに + verbo en ませんか.',
          'Puedes aceptar con いい です ね y 〜ましょう.',
        ],
        exercises: [
          ex.translationChoice(
            'いっしょに',
            'juntos',
            ['fin de semana', 'fiesta', 'ocupado'],
            ['ja-isshoni'],
            { id: 'ja.ex.w2f85522jt7a6a' },
          ),
          ex.translationChoice(
            'たんじょうび',
            'cumpleaños',
            ['fiesta', 'domingo', 'fin de semana'],
            ['ja-tanjoubi'],
            { id: 'ja.ex.kk9eb1uucgv7iy' },
          ),
          ex.listenChoice(
            'いっしょに えいが を 見ません か？',
            [
              'いっしょに えいが を 見ましょう。',
              'いっしょに ごはん を 食べません か？',
              'どようび に えいが を 見ません か？',
            ],
            ['ja-isshoni'],
            { id: 'ja.ex.bdwyb2rojeib89' },
          ),
          ex.fillBlank(
            'いっしょに コーヒー を ___ か？',
            '¿Tomamos un café juntos?',
            '飲みません',
            ['飲みました', '飲みたい', '飲みませんでした'],
            ['ja-isshoni'],
            {
              id: 'ja.ex.e3jejzr85fpwll',
              explanation: 'Para invitar: verbo en ません + か (飲みません か？).',
            },
          ),
          ex.fillBlank(
            'いい です ね。 いっしょに ___。',
            '¡Buena idea! Vamos juntos.',
            '行きましょう',
            ['行きません', '行きました', '行きませんでした'],
            ['ja-isshoni', 'ja-p-ne'],
            {
              id: 'ja.ex.xhppx38k9pfi3u',
              explanation: 'Para aceptar con entusiasmo se usa ましょう: 行きましょう.',
            },
          ),
          ex.orderWords(
            'きんようび に パーティー が あります',
            'El viernes hay una fiesta.',
            ['ja-paatii', 'ja-kinyoubi'],
            { id: 'ja.ex.dmikyuj7bjbbh0' },
          ),
          question(
            'ja.ex.t1mruow8hjutkv',
            TANJOUBI,
            '¿Cuándo es la fiesta de Sakura?',
            'El sábado a la noche, desde las 7.',
            ['El viernes a la noche.', 'El sábado a la mañana.', 'El domingo, desde las 7.'],
            ['ja-paatii', 'ja-doyoubi'],
            'El mensaje dice «どようび の よる» y «7時 から です».',
          ),
          question(
            'ja.ex.48klmmw4w6u8pa',
            TANJOUBI,
            '¿Por qué hace una fiesta Sakura?',
            'Porque el viernes es su cumpleaños.',
            ['Porque tiene una casa nueva.', 'Porque termina el trabajo.', 'No lo dice.'],
            ['ja-tanjoubi', 'ja-kinyoubi'],
            'Escribe «きんようび は わたし の たんじょうび です»: su cumpleaños es el viernes.',
          ),
          ex.translateWrite(
            '¿Comemos juntos?',
            'いっしょに 食べません か？',
            ['ja-isshoni'],
            {
              id: 'ja.ex.pquq0d765l6sqj',
              acceptedAnswers: ['いっしょに ごはん を 食べません か？', 'いっしょに 食べましょう。'],
            },
          ),
          ex.shortAnswer(
            'いっしょに えいが を 見ません か？',
            '¿Vemos una película juntos? (Acepta: «¡Buena idea! ¡Veámosla!».)',
            'いい です ね。 見ましょう。',
            ['いい です ね。 見ましょう！', 'はい、 見ましょう。', 'いい です ね。 いっしょに 見ましょう。'],
            ['ja-p-ne', 'ja-isshoni'],
            { id: 'ja.ex.84m69b328mjwyg' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Planes para el fin de semana',
        objective: 'Invitar, aceptar y rechazar con cortesía en una conversación.',
        intro: {
          explanation:
            'Si no puedes, en japonés no se dice いいえ: se dice すみません y una frase a medias con ちょっと, como どようび は ちょっと…, y el otro entiende que no. Después puedes proponer otro día: にちようび は ひま です よ.',
          examples: [
            {
              target: 'すみません、 どようび は ちょっと いそがしい です。',
              base: 'Lo siento, el sábado estoy un poco ocupado.',
            },
            { target: 'にちようび は ひま です よ。', base: 'El domingo estoy libre, te aviso.' },
          ],
        },
        takeaways: [
          'Puedes rechazar una invitación con すみません y ちょっと.',
          'Puedes organizar un plan de fin de semana: el día, la invitación y la respuesta.',
        ],
        exercises: [
          question(
            'ja.ex.5zpe9hh9p3ysp4',
            SASOI,
            '¿Qué día van a ver la película?',
            'El domingo.',
            ['El sábado.', 'El viernes.', 'No van a ver ninguna película.'],
            ['ja-nichiyoubi', 'ja-isshoni'],
            'María dice «にちようび は ひま です よ» y acepta con «見ましょう».',
          ),
          question(
            'ja.ex.sbrpjyqsp51ck8',
            SASOI,
            '¿Por qué María no puede el sábado?',
            'Está un poco ocupada.',
            ['Es su cumpleaños.', 'Trabaja de noche.', 'No le gustan las películas.'],
            ['ja-isogashii', 'ja-doyoubi'],
            'Dice «どようび は ちょっと いそがしい です».',
          ),
          ex.listenChoice(
            'マリア さん の たんじょうび は もくようび です。',
            [
              'マリア さん の たんじょうび は すいようび です。',
              'けんた さん の たんじょうび は もくようび です。',
              'マリア さん の パーティー は もくようび です。',
            ],
            ['ja-tanjoubi', 'ja-mokuyoubi'],
            { id: 'ja.ex.gojhjgdedvf075' },
          ),
          ex.matchPairs(
            [
              ['いっしょに', 'juntos'],
              ['たんじょうび', 'cumpleaños'],
              ['パーティー', 'fiesta'],
              ['しゅうまつ', 'fin de semana'],
            ],
            ['ja-isshoni', 'ja-tanjoubi', 'ja-paatii', 'ja-shuumatsu'],
            { id: 'ja.ex.bvvv792mcw1hdu' },
          ),
          ex.fillBlank(
            'すみません、 どようび は ちょっと ___ です。',
            'Lo siento, el sábado estoy un poco ocupado.',
            'いそがしい',
            ['ひま', 'いっしょに', 'しゅうまつ'],
            ['ja-isogashii'],
            {
              id: 'ja.ex.s1bl21z0p0g2qb',
              skill: 'vocabulary',
              explanation: 'すみません + ちょっと es la forma suave de decir que no.',
            },
          ),
          ex.translationChoice(
            'なんようび',
            '¿qué día de la semana?',
            ['¿qué hora?', '¿cuántos años?', '¿dónde?'],
            ['ja-nanyoubi'],
            { id: 'ja.ex.j6ae89qrc62q7d' },
          ),
          ex.orderWords(
            'にちようび に いっしょに サッカー を しません か',
            '¿Jugamos fútbol juntos el domingo?',
            ['ja-nichiyoubi', 'ja-isshoni'],
            { id: 'ja.ex.6xxsc1yncojd31' },
          ),
          ex.translateWrite(
            'El sábado hay una fiesta. ¿Vamos juntos?',
            'どようび に パーティー が あります。 いっしょに 行きません か？',
            ['ja-doyoubi', 'ja-paatii', 'ja-isshoni'],
            {
              id: 'ja.ex.2y87vjcgloirov',
              acceptedAnswers: [
                'どようび に パーティー が あります よ。 いっしょに 行きません か？',
                'どようび は パーティー が あります。 いっしょに 行きません か？',
                'どようび に パーティー が あります。 いっしょに 行きましょう。',
              ],
            },
          ),
          ex.shortAnswer(
            'しゅうまつ は ひま です か',
            '¿Estás libre el fin de semana? (Responde que el sábado estás ocupado, pero el domingo estás libre.)',
            'どようび は いそがしい です。 でも、 にちようび は ひま です よ。',
            [
              'どようび は いそがしい です。 でも、 にちようび は ひま です。',
              'どようび は ちょっと いそがしい です。 でも、 にちようび は ひま です よ。',
              'どようび は いそがしい です が、 にちようび は ひま です。',
            ],
            ['ja-isogashii', 'ja-hima', 'ja-shuumatsu'],
            { id: 'ja.ex.2sqlyij66ykpzo' },
          ),
        ],
      },
    ],
  },
};
