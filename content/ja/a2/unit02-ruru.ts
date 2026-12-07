import type { JaUnitDef } from '../../ja-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A2 U2 «Permisos y reglas» (docs/JA_A1_A2.md): pedir permiso con forma て + も いい です か
 * (しゃしん を とって も いい です か), responder (はい、 どうぞ / いいえ、 だめ です) y decir lo que está
 * prohibido con forma て + は いけません (たばこ を すって は いけません). Reglas de lugares: museo,
 * biblioteca, estacionamiento. Contraste: «¿puedo…?» no se dice con できます sino con て も いい; el は de
 * て は se lee «wa». Cultura: sacarse los zapatos al entrar a una casa (くつ を ぬいで ください).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const BIJUTSUKAN = dialogue(
  'ja.stim.a2-u2-bijutsukan',
  'Ana visita un museo de arte en Japón y habla con la señora Yamada, que trabaja ahí.',
  [
    ['アナ', 'すみません、 ここ で しゃしん を とって も いい です か？'],
    ['山田', 'いいえ、 びじゅつかん の なか で しゃしん を とって は いけません。'],
    ['アナ', 'そう です か。 じゃあ、 この いす に すわって も いい です か？'],
    ['山田', 'はい、 どうぞ。'],
  ],
);

const TOSHOKAN = reading(
  'ja.stim.a2-u2-toshokan',
  'notice',
  'Un aviso en la puerta de una biblioteca.',
  [
    'としょかん の なか で は しずかに して ください。',
    '大きい こえ で はなして は いけません。',
    'たばこ を すって は いけません。',
    'じしょ は つかって も いい です。',
    'よる 8時 に でんき を けします。',
  ],
);

const CHUUSHAJOU = dialogue(
  'ja.stim.a2-u2-chuushajou',
  'Luis llega en auto a una calle de Tokio y le pregunta algo a la señora Sato.',
  [
    ['ルイス', 'すみません、 ここ に くるま を とめて も いい です か？'],
    ['佐藤', 'いいえ、 ここ は だめ です。'],
    ['ルイス', 'ちゅうしゃじょう は どこ です か？'],
    ['佐藤', 'えき の となり に あります よ。'],
    ['ルイス', 'ありがとう ございます。'],
  ],
);

export const JA_A2_U02: JaUnitDef = {
  names: ['佐藤', '山田', 'アナ', 'ルイス'],
  support: ['ぬいで'],
  readings: { 佐藤: 'Satō', 山田: 'Yamada', '8時': 'hachiji' },
  unit: {
    position: 2,
    title: 'Permisos y reglas',
    titleEn: 'ここで しゃしんを とっても いいですか',
    description:
      'Pedir permiso con て も いい です か, responder con どうぞ o だめ です y entender las prohibiciones con て は いけません en museos, bibliotecas y estacionamientos.',
    emoji: '🚭',
    objective:
      'Puedes pedir permiso para hacer algo (sacar una foto, sentarte, entrar), responder si se puede o no, y entender las reglas de un lugar.',
    grammar: {
      title: 'て も いい です か · て は いけません · だめ',
      explanation:
        'Para pedir permiso, usa la forma て + も いい です か: しゃしん を とって も いい です か？ (¿puedo sacar una foto?). Literalmente es «¿está bien aunque saque una foto?». Para responder que sí: はい、 どうぞ o はい、 いい です よ. Para prohibir algo, usa la forma て + は いけません: たばこ を すって は いけません (no se puede fumar). Ese は se lee «wa». Es una regla fuerte, típica de carteles y avisos; en una respuesta corta se dice いいえ、 だめ です (no, no se puede). Repaso de la forma て: すいます → すって, すわります → すわって, たちます → たって, けします → けして, つけます → つけて, とめます → とめて.',
      examples: [
        {
          target: 'ここ で しゃしん を とって も いい です か？',
          base: '¿Puedo sacar fotos aquí?',
        },
        {
          target: 'びじゅつかん で たばこ を すって は いけません。',
          base: 'En el museo de arte no se puede fumar.',
        },
        { target: 'いいえ、 だめ です。', base: 'No, no se puede.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A2 nuevo (U2). Revisar la naturalidad de «ここ で たばこ は だめ です», «としょかん の なか で は しずかに して ください» y el aviso de la biblioteca (¿estilo de cartel real?), la respuesta «はい、 どうぞ» a «て も いい です か», y «ここ は だめ です» para estacionar. Traducciones: とめます «estacionar; parar», つけます «encender (la luz)», いけません «no se debe». Apoyo: ぬいで (くつ を ぬいで ください); どうぞ viene del apoyo de A1 U6. Sin revisión nativa.',
    },
    words: [
      w(
        'ja-suimasu',
        'すいます',
        'suimasu',
        'fumar',
        'ここ で たばこ を すって は いけません。',
        'Aquí no se puede fumar.',
        ['verb-godan'],
      ),
      w(
        'ja-hairimasu',
        'はいります',
        'hairimasu',
        'entrar',
        'へや に はいって も いい です か？',
        '¿Puedo entrar al cuarto?',
        ['verb-godan'],
        { emoji: '🚶' },
      ),
      w(
        'ja-suwarimasu',
        'すわります',
        'suwarimasu',
        'sentarse',
        'ここ に すわって も いい です か？',
        '¿Puedo sentarme aquí?',
        ['verb-godan'],
        { emoji: '🪑' },
      ),
      w(
        'ja-tachimasu',
        'たちます',
        'tachimasu',
        'ponerse de pie',
        'ちょっと たって ください。',
        'Ponte de pie un momento, por favor.',
        ['verb-godan'],
        { acceptedTranslations: ['pararse'] },
      ),
      w(
        'ja-tomemasu',
        'とめます',
        'tomemasu',
        'estacionar; parar',
        'ここ に くるま を とめて は いけません。',
        'Aquí no se puede estacionar el auto.',
        ['verb-ichidan'],
        { acceptedTranslations: ['estacionar', 'parar'] },
      ),
      w(
        'ja-tabako',
        'たばこ',
        'tabako',
        'cigarrillo',
        'ちち は たばこ を すいません。',
        'Mi papá no fuma.',
        [],
        { emoji: '🚬', acceptedTranslations: ['tabaco'] },
      ),
      w(
        'ja-dame',
        'だめ',
        'dame',
        'no se puede, prohibido',
        'ここ で しゃしん は だめ です。',
        'Aquí no se permiten fotos.',
        ['na-adjective'],
        { emoji: '🙅', acceptedTranslations: ['prohibido'] },
      ),
      w(
        'ja-bijutsukan',
        'びじゅつかん',
        'bijutsukan',
        'museo de arte',
        'きのう びじゅつかん に 行きました。',
        'Ayer fui al museo de arte.',
        [],
        { emoji: '🖼️', acceptedTranslations: ['museo'] },
      ),
      w(
        'ja-toshokan',
        'としょかん',
        'toshokan',
        'biblioteca',
        'としょかん で 本 を よんで います。',
        'Estoy leyendo un libro en la biblioteca.',
        [],
        { emoji: '📚' },
      ),
      w(
        'ja-jisho',
        'じしょ',
        'jisho',
        'diccionario',
        'じしょ を つかって も いい です か？',
        '¿Puedo usar el diccionario?',
        [],
        { emoji: '📕' },
      ),
      w(
        'ja-koe',
        'こえ',
        'koe',
        'voz',
        '大きい こえ で はなして は いけません。',
        'No se debe hablar en voz alta.',
        [],
      ),
      w(
        'ja-denki',
        'でんき',
        'denki',
        'luz (eléctrica)',
        'へや の でんき を けして ください。',
        'Apaga la luz del cuarto, por favor.',
        [],
        { emoji: '💡', acceptedTranslations: ['luz'] },
      ),
      w(
        'ja-tsukemasu',
        'つけます',
        'tsukemasu',
        'encender (la luz)',
        'でんき を つけて も いい です か？',
        '¿Puedo encender la luz?',
        ['verb-ichidan'],
        { acceptedTranslations: ['encender', 'prender'] },
      ),
      w(
        'ja-keshimasu',
        'けします',
        'keshimasu',
        'apagar',
        'でんき を けして ください。',
        'Apaga la luz, por favor.',
        ['verb-godan'],
      ),
      w(
        'ja-ikemasen',
        'いけません',
        'ikemasen',
        'no se debe',
        'ここ で 食べて は いけません。',
        'Aquí no se debe comer.',
        ['expression'],
        { acceptedTranslations: ['no hay que'] },
      ),
      w(
        'ja-chuushajou',
        'ちゅうしゃじょう',
        'chūshajō',
        'estacionamiento',
        'ちゅうしゃじょう は えき の となり に あります。',
        'El estacionamiento está al lado de la estación.',
        [],
        { emoji: '🅿️', acceptedTranslations: ['parqueadero', 'aparcamiento'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'すわって も いい です か',
        objective: 'Pedir permiso con て も いい です か y responder que sí.',
        intro: {
          explanation:
            'Para pedir permiso, pon el verbo en forma て y agrega も いい です か: すわります → すわって も いい です か？ (¿puedo sentarme?). Para decir que sí: はい、 どうぞ (sí, adelante) o はい、 いい です よ. すわります y はいります son del grupo 1 con り: すわって, はいって.',
          examples: [
            { target: 'ここ に すわって も いい です か？', base: '¿Puedo sentarme aquí?' },
            { target: 'はい、 どうぞ。', base: 'Sí, adelante.' },
          ],
        },
        takeaways: [
          'Puedes pedir permiso con て も いい です か: すわって も いい です か？',
          'Puedes dar permiso con はい、 どうぞ o はい、 いい です よ.',
        ],
        exercises: [
          ex.translationChoice(
            'すわります',
            'sentarse',
            ['entrar', 'ponerse de pie', 'fumar'],
            ['ja-suwarimasu'],
            { id: 'ja.ex.tq6bvj7ensbknk' },
          ),
          ex.translationChoice(
            'じしょ',
            'diccionario',
            ['biblioteca', 'periódico', 'carta'],
            ['ja-jisho'],
            { id: 'ja.ex.tmauojo3twjjjx' },
          ),
          ex.matchPairs(
            [
              ['すわります', 'sentarse'],
              ['はいります', 'entrar'],
              ['じしょ', 'diccionario'],
              ['としょかん', 'biblioteca'],
            ],
            ['ja-suwarimasu', 'ja-hairimasu', 'ja-jisho', 'ja-toshokan'],
            { id: 'ja.ex.lcbtrkfm06tvc5' },
          ),
          ex.fillBlank(
            'ここ に ___ も いい です か？',
            '¿Puedo sentarme aquí?',
            'すわって',
            ['すわります', 'すわった', 'すわらない'],
            ['ja-suwarimasu'],
            {
              id: 'ja.ex.4r2h3z5q7nga02',
              explanation:
                'Para pedir permiso va la forma て: すわります tiene り antes de ます → すわって も いい です か.',
            },
          ),
          ex.fillBlank(
            'じしょ を つかって ___ いい です か？',
            '¿Puedo usar el diccionario?',
            'も',
            ['は', 'を', 'が'],
            ['ja-jisho'],
            {
              id: 'ja.ex.nqy35ab27blzhk',
              explanation: 'El permiso se pide con て + も いい です か.',
            },
          ),
          ex.listenChoice(
            'へや に はいって も いい です か？',
            [
              'へや に はいって ください。',
              'へや に はいります か？',
              'へや に すわって も いい です か？',
            ],
            ['ja-hairimasu'],
            { id: 'ja.ex.cva321kzpeo4ww' },
          ),
          ex.orderWords(
            'としょかん に はいって も いい です か',
            '¿Puedo entrar a la biblioteca?',
            ['ja-hairimasu', 'ja-toshokan'],
            { id: 'ja.ex.byvw71nzqhugps' },
          ),
          ex.translateWrite(
            '¿Puedo entrar?',
            'はいって も いい です か？',
            ['ja-hairimasu'],
            { id: 'ja.ex.26zpx12ffcjt8y' },
          ),
          ex.shortAnswer(
            'この じしょ を つかって も いい です か？',
            '¿Puedo usar este diccionario? (Responde que sí, que adelante.)',
            'はい、 どうぞ。',
            [
              'はい、 いい です よ。',
              'はい、 いい です。',
              'どうぞ。',
              'はい、 つかって も いい です。',
              'はい、 つかって も いい です よ。',
            ],
            ['ja-jisho'],
            { id: 'ja.ex.6zy3xjxdwfw516' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'すって は いけません',
        objective: 'Entender y decir prohibiciones con て は いけません.',
        intro: {
          explanation:
            'Para decir que algo está prohibido, usa la forma て + は いけません: たばこ を すって は いけません (no se puede fumar). Ese は es la partícula de siempre y se lee «wa». Es una regla fuerte, como la de un cartel. すいます (fumar) tiene い antes de ます: すって.',
          examples: [
            {
              target: 'ここ で たばこ を すって は いけません。',
              base: 'Aquí no se puede fumar.',
            },
            {
              target: 'びじゅつかん で しゃしん を とって は いけません。',
              base: 'En el museo de arte no se pueden sacar fotos.',
            },
          ],
        },
        takeaways: [
          'Puedes decir que algo está prohibido con て は いけません.',
          'Puedes responder a un pedido de permiso con いいえ、 〜て は いけません.',
        ],
        exercises: [
          ex.translationChoice(
            'たばこ',
            'cigarrillo',
            ['diccionario', 'voz', 'biblioteca'],
            ['ja-tabako'],
            { id: 'ja.ex.kdscghnvtjr1rr' },
          ),
          ex.translationChoice(
            'びじゅつかん',
            'museo de arte',
            ['biblioteca', 'hospital', 'escuela'],
            ['ja-bijutsukan'],
            { id: 'ja.ex.dquxhx7pw9zm7p' },
          ),
          ex.matchPairs(
            [
              ['すいます', 'fumar'],
              ['たばこ', 'cigarrillo'],
              ['こえ', 'voz'],
              ['いけません', 'no se debe'],
            ],
            ['ja-suimasu', 'ja-tabako', 'ja-koe', 'ja-ikemasen'],
            { id: 'ja.ex.4w0u8yk8d1pp30' },
          ),
          ex.fillBlank(
            'ここ で たばこ を ___ は いけません。',
            'Aquí no se puede fumar.',
            'すって',
            ['すいます', 'すった', 'すわない'],
            ['ja-suimasu', 'ja-tabako', 'ja-ikemasen'],
            {
              id: 'ja.ex.uvbcp3yqpdwuby',
              explanation: 'Antes de は いけません va la forma て: すいます (い antes de ます) → すって.',
            },
          ),
          ex.fillBlank(
            'びじゅつかん で しゃしん を とって ___ いけません。',
            'En el museo de arte no se pueden sacar fotos.',
            'は',
            ['も', 'を', 'に'],
            ['ja-bijutsukan', 'ja-ikemasen'],
            {
              id: 'ja.ex.oiwa1qr5r0zu6v',
              explanation: 'La prohibición es て + は いけません; て + も いい es el permiso.',
            },
          ),
          ex.listenChoice(
            '大きい こえ で はなして は いけません。',
            [
              '大きい こえ で はなして ください。',
              '小さい こえ で はなして ください。',
              '大きい こえ で はなして も いい です。',
            ],
            ['ja-koe', 'ja-ikemasen'],
            { id: 'ja.ex.id7dqnsmwudm34' },
          ),
          question(
            'ja.ex.h4jn6x5sdsp91e',
            BIJUTSUKAN,
            '¿Puede Ana sacar fotos en el museo?',
            'No, adentro del museo no se puede.',
            [
              'Sí, en todo el museo.',
              'Sí, pero sin hablar.',
              'Sólo si está sentada.',
            ],
            ['ja-bijutsukan', 'ja-ikemasen'],
            'La señora Yamada dice «びじゅつかん の なか で しゃしん を とって は いけません».',
          ),
          question(
            'ja.ex.7p2iwtu13xyzq5',
            BIJUTSUKAN,
            '¿Qué le permite hacer la señora Yamada?',
            'Sentarse en la silla.',
            ['Sacar una foto.', 'Fumar afuera.', 'Entrar a otra sala.'],
            ['ja-suwarimasu'],
            'Ana pregunta «この いす に すわって も いい です か？» y la respuesta es «はい、 どうぞ».',
          ),
          ex.translateWrite(
            'Aquí no se puede fumar.',
            'ここ で たばこ を すって は いけません。',
            ['ja-suimasu', 'ja-ikemasen'],
            { id: 'ja.ex.c0b6ufc65ykl29', acceptedAnswers: ['ここ で すって は いけません。'] },
          ),
          ex.shortAnswer(
            'びじゅつかん で しゃしん を とって も いい です か？',
            '¿Se pueden sacar fotos en el museo de arte? (Responde que no, que no se debe.)',
            'いいえ、 とって は いけません。',
            [
              'いいえ、 しゃしん を とって は いけません。',
              'いいえ、 いけません。',
              'とって は いけません。',
            ],
            ['ja-bijutsukan', 'ja-ikemasen'],
            { id: 'ja.ex.wqi0oe8l5u301j' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'でんき を けして ください',
        objective: 'Pedir que enciendan o apaguen la luz y negar un permiso con だめ.',
        intro: {
          explanation:
            'でんき es la luz eléctrica: でんき を つけます (encender) y でんき を けします (apagar). つけます es del grupo 2 (つけて) y けします del grupo 1 con し (けして). Para negar un permiso de forma corta: いいえ、 だめ です (no, no se puede). だめ es más directo que いけません.',
          examples: [
            { target: 'でんき を けして ください。', base: 'Apaga la luz, por favor.' },
            { target: 'でんき を つけて も いい です か？', base: '¿Puedo encender la luz?' },
          ],
        },
        takeaways: [
          'Puedes pedir que enciendan o apaguen la luz: でんき を つけて / けして ください.',
          'Puedes negar un permiso con いいえ、 だめ です.',
        ],
        exercises: [
          ex.translationChoice(
            'けします',
            'apagar',
            ['encender (la luz)', 'cerrar', 'ponerse de pie'],
            ['ja-keshimasu'],
            { id: 'ja.ex.ecnwc8l6cxvw1q' },
          ),
          ex.matchPairs(
            [
              ['でんき', 'luz (eléctrica)'],
              ['つけます', 'encender (la luz)'],
              ['けします', 'apagar'],
              ['たちます', 'ponerse de pie'],
            ],
            ['ja-denki', 'ja-tsukemasu', 'ja-keshimasu', 'ja-tachimasu'],
            { id: 'ja.ex.rxpj4efmwoivg3' },
          ),
          ex.fillBlank(
            'でんき を ___ ください。',
            'Apaga la luz, por favor.',
            'けして',
            ['けします', 'けした', 'けさない'],
            ['ja-keshimasu', 'ja-denki'],
            {
              id: 'ja.ex.5u9ju60dl4f5om',
              explanation: 'けします tiene し antes de ます: la forma て es けして.',
            },
          ),
          ex.fillBlank(
            'でんき を ___ も いい です か？',
            '¿Puedo encender la luz?',
            'つけて',
            ['つけます', 'つけた', 'つけない'],
            ['ja-tsukemasu', 'ja-denki'],
            {
              id: 'ja.ex.6v33k819i5af5r',
              explanation: 'つけます es del grupo 2: se quita ます y se agrega て → つけて.',
            },
          ),
          ex.listenChoice(
            'ここ で たって は いけません。',
            [
              'ここ に すわって は いけません。',
              'ここ で たって ください。',
              'ここ で まって は いけません。',
            ],
            ['ja-tachimasu'],
            { id: 'ja.ex.ew6u5mhyyz5oyq' },
          ),
          ex.translationChoice(
            'だめ',
            'no se puede, prohibido',
            ['otra vez', 'despacio', 'apagar'],
            ['ja-dame'],
            { id: 'ja.ex.xkafxqfdh27wfl' },
          ),
          ex.fillBlank(
            'ここ で たばこ は ___ です。',
            'Aquí no se permiten cigarrillos.',
            'だめ',
            ['すき', 'しずか', 'ゆうめい'],
            ['ja-dame'],
            {
              id: 'ja.ex.lncjyucpdp48wk',
              skill: 'vocabulary',
              explanation: 'だめ です = no se puede, está prohibido.',
            },
          ),
          ex.orderWords(
            'へや の でんき を つけて も いい です か',
            '¿Puedo encender la luz del cuarto?',
            ['ja-tsukemasu', 'ja-denki'],
            { id: 'ja.ex.i97kgmqkywezmo' },
          ),
          ex.translateWrite(
            'Ponte de pie, por favor.',
            'たって ください。',
            ['ja-tachimasu'],
            { id: 'ja.ex.3ci6i0zuic8s2l', acceptedAnswers: ['ちょっと たって ください。'] },
          ),
          ex.shortAnswer(
            'まど を あけて も いい です か？',
            '¿Puedo abrir la ventana? (Responde que no, con だめ.)',
            'いいえ、 だめ です。',
            ['だめ です。', 'すみません、 だめ です。'],
            ['ja-dame'],
            { id: 'ja.ex.1qd3tg4u0ghlxn' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'としょかん で は しずかに',
        objective: 'Entender las reglas de una biblioteca: qué se puede y qué no.',
        intro: {
          explanation:
            'Los avisos de los lugares mezclan las dos formas: て も いい です (se puede) y て は いけません (no se puede). Para «en este lugar», el japonés dice で は: としょかん で は (en la biblioteca). しずか es un adjetivo -na; delante de un verbo va con に: しずかに して ください (guarda silencio, por favor).',
          examples: [
            {
              target: 'としょかん で は しずかに して ください。',
              base: 'En la biblioteca, guarda silencio, por favor.',
            },
            { target: 'じしょ は つかって も いい です。', base: 'Los diccionarios se pueden usar.' },
          ],
        },
        takeaways: [
          'Puedes entender un aviso con て も いい です y て は いけません.',
          'Puedes pedir silencio con しずかに して ください.',
        ],
        exercises: [
          ex.translationChoice(
            'としょかん',
            'biblioteca',
            ['museo de arte', 'escuela', 'estación'],
            ['ja-toshokan'],
            { id: 'ja.ex.giuwad7fjxq0o8' },
          ),
          ex.translationChoice(
            'こえ',
            'voz',
            ['luz (eléctrica)', 'puerta', 'carta'],
            ['ja-koe'],
            { id: 'ja.ex.136umho5vx2ed0' },
          ),
          ex.fillBlank(
            'としょかん で は ___ して ください。',
            'En la biblioteca, guarda silencio, por favor.',
            'しずかに',
            ['しずか', 'しずかな', 'しずかで'],
            ['ja-toshokan'],
            {
              id: 'ja.ex.u3r355m3a8vqud',
              explanation: 'Un adjetivo -na delante de un verbo va con に: しずかに して ください.',
            },
          ),
          ex.listenChoice(
            'じしょ を つかって も いい です よ。',
            [
              'じしょ を つかって は いけません。',
              'じしょ を つかって ください。',
              '本 を つかって も いい です よ。',
            ],
            ['ja-jisho'],
            { id: 'ja.ex.fgiyfsbqy974wp' },
          ),
          question(
            'ja.ex.m1f23h474e2j1h',
            TOSHOKAN,
            '¿Qué se puede hacer en la biblioteca?',
            'Usar los diccionarios.',
            ['Fumar.', 'Hablar en voz alta.', 'Quedarse después de las 8.'],
            ['ja-jisho', 'ja-toshokan'],
            'El aviso dice «じしょ は つかって も いい です».',
          ),
          question(
            'ja.ex.y6krgbfnflvcn0',
            TOSHOKAN,
            '¿A qué hora apagan la luz?',
            'A las 8 de la noche.',
            ['A las 8 de la mañana.', 'A las 9 de la noche.', 'No la apagan.'],
            ['ja-denki', 'ja-keshimasu'],
            'La última línea dice «よる 8時 に でんき を けします»: a las 8 de la noche.',
          ),
          ex.matchPairs(
            [
              ['すって は いけません', 'no se puede fumar'],
              ['はいって も いい です か', '¿puedo entrar?'],
              ['すわって ください', 'siéntate, por favor'],
              ['でんき を けして ください', 'apaga la luz, por favor'],
            ],
            ['ja-suimasu', 'ja-hairimasu', 'ja-suwarimasu', 'ja-keshimasu'],
            { id: 'ja.ex.fb6l5fvuqq19pu' },
          ),
          ex.orderWords(
            'としょかん で 大きい こえ で はなして は いけません',
            'En la biblioteca no se debe hablar en voz alta.',
            ['ja-toshokan', 'ja-koe', 'ja-ikemasen'],
            { id: 'ja.ex.i37pp8y525gnzb' },
          ),
          ex.translateWrite(
            'En la biblioteca no se puede comer.',
            'としょかん で 食べて は いけません。',
            ['ja-toshokan', 'ja-ikemasen'],
            {
              id: 'ja.ex.gm5r6u4gton985',
              acceptedAnswers: [
                'としょかん で は 食べて は いけません。',
                'としょかん の なか で 食べて は いけません。',
              ],
            },
          ),
          ex.shortAnswer(
            'としょかん で じしょ を つかって も いい です か？',
            '¿Puedo usar el diccionario en la biblioteca? (Responde que sí, que puedes usarlo.)',
            'はい、 つかって も いい です。',
            ['はい、 つかって も いい です よ。', 'はい、 いい です よ。', 'はい、 いい です。', 'はい、 どうぞ。'],
            ['ja-jisho', 'ja-toshokan'],
            { id: 'ja.ex.bwtrltua3z7da9' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'くるま を とめて も いい です か',
        objective: 'Preguntar dónde se puede estacionar y seguir las reglas de una casa japonesa.',
        intro: {
          explanation:
            'とめます es estacionar (un auto, una bicicleta) y también parar. Es del grupo 2: とめて. El lugar donde se estaciona es ちゅうしゃじょう. En una casa japonesa te van a pedir que te saques los zapatos en la entrada: くつ を ぬいで ください (ぬいで = sácate).',
          examples: [
            {
              target: 'ここ に くるま を とめて も いい です か？',
              base: '¿Puedo estacionar el auto aquí?',
            },
            { target: 'ここ で くつ を ぬいで ください。', base: 'Sácate los zapatos aquí, por favor.' },
          ],
        },
        takeaways: [
          'Puedes preguntar si se puede estacionar: くるま を とめて も いい です か？',
          'Puedes entender las reglas de una casa: くつ を ぬいで ください.',
        ],
        exercises: [
          ex.translationChoice(
            'ちゅうしゃじょう',
            'estacionamiento',
            ['biblioteca', 'museo de arte', 'estación'],
            ['ja-chuushajou'],
            { id: 'ja.ex.rzvqee8jc40kr0' },
          ),
          ex.translationChoice(
            'とめます',
            'estacionar; parar',
            ['entrar', 'fumar', 'apagar'],
            ['ja-tomemasu'],
            { id: 'ja.ex.n3fe4wm65z8xeg' },
          ),
          ex.fillBlank(
            'ここ に くるま を ___ は いけません。',
            'Aquí no se puede estacionar el auto.',
            'とめて',
            ['とめます', 'とめた', 'とめない'],
            ['ja-tomemasu', 'ja-ikemasen'],
            {
              id: 'ja.ex.e72gticgaug0w9',
              explanation: 'とめます es del grupo 2: とめて は いけません.',
            },
          ),
          ex.listenChoice(
            'ここ で くつ を ぬいで ください。',
            [
              'ここ で くつ を かって ください。',
              'ここ で くつ を ぬいで は いけません。',
              'そこ で くつ を ぬいで ください。',
            ],
            ['ja-tomemasu'],
            { id: 'ja.ex.pp4gh1qir3i63r' },
          ),
          question(
            'ja.ex.zop6m8qbfyk60j',
            CHUUSHAJOU,
            '¿Puede Luis estacionar el auto donde está?',
            'No, ahí no se puede.',
            ['Sí, sin problema.', 'Sí, pero sólo un momento.', 'No lo dice.'],
            ['ja-tomemasu', 'ja-dame'],
            'La señora Sato responde «いいえ、 ここ は だめ です».',
          ),
          question(
            'ja.ex.ao18g1vr8rcibc',
            CHUUSHAJOU,
            '¿Dónde está el estacionamiento?',
            'Al lado de la estación.',
            ['Delante de la biblioteca.', 'Detrás del museo.', 'Al lado del banco.'],
            ['ja-chuushajou'],
            'Dice «えき の となり に あります よ»: al lado de la estación.',
          ),
          ex.orderWords(
            'ちゅうしゃじょう は えき の となり に あります',
            'El estacionamiento está al lado de la estación.',
            ['ja-chuushajou'],
            { id: 'ja.ex.f6vcka8iv54nkk' },
          ),
          ex.translateWrite(
            '¿Puedo estacionar el auto aquí?',
            'ここ に くるま を とめて も いい です か？',
            ['ja-tomemasu'],
            { id: 'ja.ex.orqumrssu54vsn', acceptedAnswers: ['くるま を ここ に とめて も いい です か？'] },
          ),
          ex.shortAnswer(
            'ここ に くるま を とめて も いい です か？',
            '¿Puedo estacionar el auto aquí? (Responde que no, que no se debe.)',
            'いいえ、 とめて は いけません。',
            [
              'いいえ、 いけません。',
              'いいえ、 だめ です。',
              'いいえ、 ここ に とめて は いけません。',
            ],
            ['ja-tomemasu', 'ja-ikemasen'],
            { id: 'ja.ex.lu7b09k8fhu81u' },
          ),
        ],
      },
    ],
  },
};
