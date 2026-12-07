import type { JaUnitDef } from '../../ja-course';
import { JA_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A1 U2 «Países, idiomas y profesiones» (docs/JA_A1_A2.md): decir de dónde eres
 * (X から です), preguntar con か al final, negar con じゃ ありません, agregar «también» con も,
 * nacionalidades con 〜人 e idiomas con 〜語, y la profesión (学生, 先生, かいしゃいん).
 * Lectura: los países extranjeros se escriben en katakana (メキシコ, アルゼンチン); 日本 se lee Nihon.
 * Cultura: 先生 es un título de respeto para otros (中村 先生), no se usa para hablar de uno mismo;
 * そう です か es el «¿ah, sí?» que acompaña la conversación.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const PARTY = dialogue(
  'ja.stim.a1-u2-party',
  'En una reunión, el señor Tanaka conversa con María.',
  [
    ['田中', 'マリア さん は どこ から です か。'],
    ['マリア', 'メキシコ から です。'],
    ['田中', 'そう です か。学生 です か。'],
    ['マリア', 'いいえ、学生 じゃ ありません。かいしゃいん です。'],
  ],
  JA_A1_RATE,
);

const JIKOSHOUKAI = reading(
  'ja.stim.a1-u2-jikoshoukai',
  'post',
  'Luis se presenta en el grupo de su clase de japonés.',
  [
    'はじめまして。',
    'わたし は ルイス です。',
    'アルゼンチン人 です。',
    '学生 です。',
    '先生 は 中村 さん です。',
    '中村 さん は 日本人 です。',
    'よろしく おねがいします。',
  ],
  { from: 'ルイス' },
);

export const JA_A1_U02: JaUnitDef = {
  names: ['中村', 'ルイス', 'ソフィア', 'ディエゴ'],
  support: [
    'おくに',
    'おしごと',
    'スペイン',
    'スペイン人',
    'メキシコ人',
    'アルゼンチン人',
    'ペルー',
    'コロンビア',
    'チリ',
    'えいご',
  ],
  readings: {
    中村: 'Nakamura',
    スペイン人: 'Supeinjin',
    メキシコ人: 'Mekishikojin',
    アルゼンチン人: 'Aruzenchinjin',
  },
  unit: {
    position: 2,
    title: 'Países, idiomas y profesiones',
    titleEn: 'どこから？',
    description:
      'De dónde eres (X から です), preguntas con か, じゃ ありません, も, 〜人 y 〜語, y profesiones.',
    emoji: '🌏',
    objective:
      'Puedes decir y preguntar de dónde es alguien, su nacionalidad y a qué se dedica, y negar o decir «también».',
    grammar: {
      title: 'X は Y じゃ ありません · か · も',
      explanation:
        'Para preguntar, agrega か al final de la frase: 学生 です か («¿eres estudiante?»); el orden de las palabras no cambia. Para negar, です se cambia por じゃ ありません: 学生 じゃ ありません. Para decir «también», も reemplaza a は: わたし も 学生 です. El origen va con から («desde»): メキシコ から です. Con un país + 人 (jin) dices la nacionalidad (日本人, メキシコ人) y con + 語 (go), el idioma (日本語, スペイン語).',
      examples: [
        { target: 'マリア さん は どこ から です か。', base: '¿De dónde es María?' },
        { target: 'わたし は 学生 じゃ ありません。', base: 'No soy estudiante.' },
        { target: '田中 さん も 日本人 です。', base: 'El señor Tanaka también es japonés.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U2). Sin revisión nativa: revisar «X から です» para el origen, «おくに は どこ です か», «おしごと は なん です か», el uso de «スペイン語 です か» para identificar un idioma (sin verbos todavía) y «先生 は 中村 さん です» en la presentación de un alumno (se evitó «わたし は 先生 です»).',
    },
    words: [
      w(
        'ja-nihon',
        '日本',
        'Nihon',
        'Japón',
        'わたし は 日本 から です。',
        'Soy de Japón.',
        [],
        { emoji: '🇯🇵', acceptedTexts: ['にほん'] },
      ),
      w(
        'ja-nihonjin',
        '日本人',
        'Nihonjin',
        'japonés, japonesa (persona)',
        '田中 さん は 日本人 です。',
        'El señor Tanaka es japonés.',
        [],
        { acceptedTexts: ['にほんじん'] },
      ),
      w(
        'ja-nihongo',
        '日本語',
        'Nihongo',
        'japonés (idioma)',
        'スペイン語 です か。— いいえ、日本語 です。',
        '¿Es español? —No, es japonés.',
        [],
        { acceptedTexts: ['にほんご'] },
      ),
      w(
        'ja-supeingo',
        'スペイン語',
        'Supeingo',
        'español (idioma)',
        'えいご じゃ ありません。スペイン語 です。',
        'No es inglés. Es español.',
        [],
        { acceptedTexts: ['スペインご'], acceptedTranslations: ['castellano'] },
      ),
      w(
        'ja-mekishiko',
        'メキシコ',
        'Mekishiko',
        'México',
        'マリア さん は メキシコ から です。',
        'María es de México.',
        [],
        { emoji: '🇲🇽' },
      ),
      w(
        'ja-aruzenchin',
        'アルゼンチン',
        'Aruzenchin',
        'Argentina',
        'カルロス さん は アルゼンチン から です。',
        'Carlos es de Argentina.',
        [],
        { emoji: '🇦🇷' },
      ),
      w('ja-doko', 'どこ', 'doko', 'dónde', 'おくに は どこ です か。', '¿De qué país eres?', []),
      w(
        'ja-p-kara',
        'から',
        'kara',
        'de, desde',
        'ルイス さん は どこ から です か。',
        '¿De dónde es Luis?',
        ['particle'],
      ),
      w(
        'ja-gakusei',
        '学生',
        'gakusei',
        'estudiante',
        'わたし は 学生 です。',
        'Soy estudiante.',
        [],
        { emoji: '🧑‍🎓', acceptedTexts: ['がくせい'] },
      ),
      w(
        'ja-sensei',
        '先生',
        'sensei',
        'profesor, profesora',
        '中村 さん は 先生 です。',
        'El señor Nakamura es profesor.',
        [],
        { emoji: '🧑‍🏫', acceptedTexts: ['せんせい'], acceptedTranslations: ['maestro', 'maestra'] },
      ),
      w(
        'ja-kaishain',
        'かいしゃいん',
        'kaishain',
        'empleado de empresa',
        '田中 さん は かいしゃいん です。',
        'El señor Tanaka es empleado de una empresa.',
        [],
        { acceptedTranslations: ['empleada de empresa', 'oficinista'] },
      ),
      w('ja-nan', 'なん', 'nan', 'qué', 'おしごと は なん です か。', '¿A qué te dedicas?', []),
      w('ja-p-ka', 'か', 'ka', 'partícula de pregunta', '学生 です か。', '¿Eres estudiante?', [
        'particle',
      ]),
      w('ja-p-mo', 'も', 'mo', 'también', 'わたし も 学生 です。', 'Yo también soy estudiante.', [
        'particle',
      ]),
      w(
        'ja-ja-arimasen',
        'じゃ ありません',
        'ja arimasen',
        'no es, no soy',
        'わたし は 先生 じゃ ありません。',
        'No soy profesor.',
        [],
      ),
      w('ja-sou', 'そう', 'sō', 'así', 'そう です か。', '¿Ah, sí?', [], {
        acceptedTranslations: ['así es'],
      }),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'どこ から です か',
        objective: 'Decir y preguntar de dónde es alguien.',
        intro: {
          explanation:
            'X から です = «soy de X» (から es «desde»). Para preguntar se agrega か al final: どこ から です か («¿de dónde eres?»). En japonés no hace falta el signo de pregunta: か ya lo indica. Los países extranjeros se escriben en katakana, la escritura de las palabras de afuera: メキシコ, アルゼンチン, ペルー, コロンビア, チリ, スペイン. Japón es 日本 (Nihon). Otra pregunta cortés: おくに は どこ です か («¿de qué país eres?»).',
          examples: [
            { target: 'どこ から です か。— メキシコ から です。', base: '¿De dónde eres? —Soy de México.' },
            { target: 'おくに は どこ です か。', base: '¿De qué país eres?' },
          ],
        },
        takeaways: [
          'Puedes decir de dónde eres con X から です.',
          'Puedes preguntar con か al final y con どこ («dónde»).',
        ],
        exercises: [
          ex.translationChoice('どこ', 'dónde', ['qué', 'también', 'así'], ['ja-doko'], {
            id: 'ja.ex.ceq28qp8ih2pht',
          }),
          ex.imageChoice('🇯🇵', '日本', ['メキシコ', 'アルゼンチン'], ['ja-nihon'], {
            id: 'ja.ex.uiuh6li819i215',
          }),
          ex.imageChoice('🇦🇷', 'アルゼンチン', ['日本', 'メキシコ'], ['ja-aruzenchin'], {
            id: 'ja.ex.z2itpptuom8n6z',
          }),
          ex.listenChoice(
            'マリア さん は どこ から です か。',
            ['マリア さん は メキシコ から です。', 'わたし は スペイン から です。'],
            ['ja-doko', 'ja-p-kara', 'ja-p-ka'],
            { id: 'ja.ex.hiumhaao3xu3c1' },
          ),
          ex.fillBlank(
            'カルロス さん は アルゼンチン ___ です。',
            'Carlos es de Argentina.',
            'から',
            ['か', 'は'],
            ['ja-p-kara', 'ja-aruzenchin'],
            { id: 'ja.ex.f1s9ryjkoaseuo', explanation: 'から marca el origen: «desde Argentina».' },
          ),
          ex.fillBlank(
            'おくに は ___ です か。',
            '¿De qué país eres?',
            'どこ',
            ['から', 'さん'],
            ['ja-doko', 'ja-p-ka'],
            {
              id: 'ja.ex.htdrrmqtd8dvuw',
              skill: 'vocabulary',
              explanation: 'おくに es «tu país», con お de cortesía; どこ es «dónde».',
            },
          ),
          ex.listenChoice(
            'ディエゴ さん は ペルー から です。',
            ['ディエゴ さん は チリ から です。', 'ディエゴ さん は コロンビア から です。'],
            ['ja-p-kara'],
            { id: 'ja.ex.rpapzp2yaj41s3' },
          ),
          ex.orderWords('わたし は 日本 から です', 'Soy de Japón.', ['ja-nihon', 'ja-p-kara'], {
            id: 'ja.ex.zezewnt7189u52',
          }),
          ex.translateWrite('Soy de México.', 'メキシコ から です。', ['ja-mekishiko', 'ja-p-kara'], {
            id: 'ja.ex.03vjrhg4dj0334',
            acceptedAnswers: ['わたし は メキシコ から です。'],
          }),
          ex.shortAnswer(
            'どこ から です か。',
            '¿De dónde eres? (Responde que eres de Argentina.)',
            'アルゼンチン から です。',
            ['わたし は アルゼンチン から です。'],
            ['ja-aruzenchin', 'ja-p-kara'],
            { id: 'ja.ex.n38m9ju7gfjtqp' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: '学生 です: profesiones y も',
        objective: 'Decir a qué te dedicas y usar «también».',
        intro: {
          explanation:
            '学生 (gakusei) es estudiante; かいしゃいん, empleado de una empresa; 先生 (sensei), profesor. 先生 es también un título de respeto: se usa para otros (中村 先生), no para hablar de uno mismo. Para preguntar la profesión con cortesía: おしごと は なん です か («¿a qué te dedicas?»; なん es «qué»). Para decir «también», も reemplaza a は: わたし も 学生 です.',
          examples: [
            { target: 'おしごと は なん です か。— 学生 です。', base: '¿A qué te dedicas? —Soy estudiante.' },
            { target: 'わたし も かいしゃいん です。', base: 'Yo también soy empleado de una empresa.' },
          ],
        },
        takeaways: [
          'Puedes decir y preguntar a qué se dedica alguien.',
          'Puedes decir «también» con も en lugar de は.',
        ],
        exercises: [
          ex.translationChoice(
            '学生',
            'estudiante',
            ['profesor, profesora', 'empleado de empresa', 'Japón'],
            ['ja-gakusei'],
            { id: 'ja.ex.0oxo59q5fnqawz' },
          ),
          ex.translationChoice(
            'かいしゃいん',
            'empleado de empresa',
            ['estudiante', 'profesor, profesora', 'dónde'],
            ['ja-kaishain'],
            { id: 'ja.ex.wr5q5zb633x114' },
          ),
          ex.imageChoice('🧑‍🏫', '先生', ['学生', 'かいしゃいん'], ['ja-sensei'], {
            id: 'ja.ex.ls8ebj6i8toek2',
          }),
          ex.listenChoice(
            'わたし も 学生 です。',
            ['わたし は 学生 です。', 'わたし も 先生 です。'],
            ['ja-p-mo', 'ja-gakusei'],
            { id: 'ja.ex.ff5dnjr9o4rx5o' },
          ),
          ex.fillBlank(
            'けんた さん は 学生 です。さくら さん ___ 学生 です。',
            'Kenta es estudiante. Sakura también es estudiante.',
            'も',
            ['か', 'から'],
            ['ja-p-mo'],
            { id: 'ja.ex.c6udfxlv00j79j', explanation: 'も reemplaza a は y significa «también».' },
          ),
          ex.fillBlank(
            'おしごと は ___ です か。',
            '¿A qué te dedicas?',
            'なん',
            ['どこ', 'から'],
            ['ja-nan'],
            { id: 'ja.ex.3vro1sshiiqfb8', explanation: 'なん es «qué»: «¿qué es tu trabajo?».' },
          ),
          ex.orderWords('田中 さん は 先生 です か', '¿El señor Tanaka es profesor?', ['ja-sensei', 'ja-p-ka'], {
            id: 'ja.ex.kzwf3na5o6uioq',
          }),
          ex.translateWrite(
            'Yo también soy empleado de una empresa.',
            'わたし も かいしゃいん です。',
            ['ja-p-mo', 'ja-kaishain'],
            { id: 'ja.ex.041ddsayach0r6' },
          ),
          ex.shortAnswer(
            'おしごと は なん です か。',
            '¿A qué te dedicas? (Responde que eres estudiante.)',
            '学生 です。',
            ['わたし は 学生 です。'],
            ['ja-nan', 'ja-gakusei'],
            { id: 'ja.ex.iddbji9exnhcwf' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'じゃ ありません',
        objective: 'Negar y reaccionar con そう です か.',
        intro: {
          explanation:
            'Para negar, です se cambia por じゃ ありません: 学生 じゃ ありません («no soy estudiante»). Para responder que no, también se dice いいえ、そう じゃ ありません («no, no es así»). そう です か, con la entonación que baja, es el «¿ah, sí?» o «ya veo» que muestra que escuchas; en japonés se usa todo el tiempo.',
          examples: [
            { target: 'いいえ、学生 じゃ ありません。', base: 'No, no soy estudiante.' },
            { target: 'メキシコ から です。— そう です か。', base: 'Soy de México. —¿Ah, sí?' },
          ],
        },
        takeaways: [
          'Puedes negar con じゃ ありません.',
          'Puedes reaccionar con そう です か cuando alguien te cuenta algo.',
        ],
        exercises: [
          ex.translationChoice(
            'じゃ ありません',
            'no es, no soy',
            ['también', 'así', 'dónde'],
            ['ja-ja-arimasen'],
            { id: 'ja.ex.txq1y9w7v5j3oz' },
          ),
          ex.translationChoice('そう', 'así', ['qué', 'dónde', 'también'], ['ja-sou'], {
            id: 'ja.ex.jkdj0rhc0i70c3',
            explanation: 'そう です か = «¿ah, sí?»; そう です = «así es».',
          }),
          ex.listenChoice(
            'いいえ、学生 じゃ ありません。',
            ['はい、学生 です。', 'いいえ、先生 じゃ ありません。'],
            ['ja-ja-arimasen', 'ja-iie'],
            { id: 'ja.ex.av38bqnkib5loi' },
          ),
          ex.fillBlank(
            'わたし は 先生 ___。',
            'No soy profesor.',
            'じゃ ありません',
            ['です', 'か'],
            ['ja-ja-arimasen'],
            { id: 'ja.ex.glh3ea097mgrk2', explanation: 'La negación de です es じゃ ありません.' },
          ),
          ex.fillBlank(
            'メキシコ から です。— ___ です か。',
            'Soy de México. —¿Ah, sí?',
            'そう',
            ['なん', 'どこ'],
            ['ja-sou'],
            { id: 'ja.ex.14f78knjpwjg4y', skill: 'vocabulary' },
          ),
          question(
            'ja.ex.dt34t7ihm4qgic',
            PARTY,
            '¿De dónde es María?',
            'De México.',
            ['De Argentina.', 'De Japón.', 'De España.'],
            ['ja-mekishiko', 'ja-p-kara'],
            'María responde «メキシコ から です».',
          ),
          question(
            'ja.ex.fesy2g4ryppg9e',
            PARTY,
            '¿A qué se dedica María?',
            'Es empleada de una empresa.',
            ['Es estudiante.', 'Es profesora.', 'No lo dice.'],
            ['ja-ja-arimasen', 'ja-kaishain'],
            'Dice «学生 じゃ ありません。かいしゃいん です»: no es estudiante, trabaja en una empresa.',
          ),
          ex.orderWords(
            'わたし は かいしゃいん じゃ ありません',
            'No soy empleado de una empresa.',
            ['ja-ja-arimasen', 'ja-kaishain'],
            { id: 'ja.ex.l9f9182nvx91uz' },
          ),
          ex.translateWrite(
            'Carlos no es estudiante.',
            'カルロス さん は 学生 じゃ ありません。',
            ['ja-ja-arimasen', 'ja-gakusei'],
            { id: 'ja.ex.gdwt0cgv8h169m' },
          ),
          ex.shortAnswer(
            'マリア さん は 先生 です か。',
            '¿María es profesora? (Responde que no, que es empleada de una empresa.)',
            'いいえ、先生 じゃ ありません。かいしゃいん です。',
            ['いいえ、かいしゃいん です。', 'いいえ、そう じゃ ありません。かいしゃいん です。'],
            ['ja-ja-arimasen', 'ja-kaishain'],
            { id: 'ja.ex.slwza59sq81hj6' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: '日本人 y 日本語',
        objective: 'Decir nacionalidades e idiomas con 〜人 y 〜語.',
        intro: {
          explanation:
            'País + 人 (jin, «persona») = nacionalidad: 日本人 (japonés, japonesa), メキシコ人, アルゼンチン人, スペイン人. País + 語 (go, «idioma») = idioma: 日本語 (japonés), スペイン語 (español). El inglés es えいご. Como en japonés no hay masculino ni femenino, 日本人 sirve para un hombre y para una mujer.',
          examples: [
            { target: '田中 さん は 日本人 です。', base: 'El señor Tanaka es japonés.' },
            { target: 'スペイン語 です か。— いいえ、日本語 です。', base: '¿Es español? —No, es japonés.' },
          ],
        },
        takeaways: [
          'Puedes decir la nacionalidad con país + 人.',
          'Puedes nombrar idiomas con país + 語.',
        ],
        exercises: [
          ex.translationChoice(
            '日本語',
            'japonés (idioma)',
            ['japonés, japonesa (persona)', 'Japón', 'español (idioma)'],
            ['ja-nihongo'],
            { id: 'ja.ex.q3wwkyzduw9ex8' },
          ),
          ex.translationChoice(
            '日本人',
            'japonés, japonesa (persona)',
            ['japonés (idioma)', 'Japón', 'estudiante'],
            ['ja-nihonjin'],
            { id: 'ja.ex.tuh6wdfhhut9el' },
          ),
          ex.matchPairs(
            [
              ['日本', 'Japón'],
              ['日本人', 'japonés, japonesa (persona)'],
              ['日本語', 'japonés (idioma)'],
              ['スペイン語', 'español (idioma)'],
            ],
            ['ja-nihon', 'ja-nihonjin', 'ja-nihongo', 'ja-supeingo'],
            { id: 'ja.ex.ywr3t4qmgkoyld' },
          ),
          ex.listenChoice(
            'ルイス さん は アルゼンチン人 です。',
            ['ルイス さん は メキシコ人 です。', 'ルイス さん は スペイン人 です。'],
            ['ja-nihonjin', 'ja-aruzenchin'],
            { id: 'ja.ex.9fexd5abkxywz9' },
          ),
          ex.fillBlank(
            '田中 さん は ___ です。',
            'El señor Tanaka es japonés.',
            '日本人',
            ['日本語', '日本'],
            ['ja-nihonjin'],
            { id: 'ja.ex.yagsaynb4ug5ty', explanation: 'Para una persona: 日本 + 人.' },
          ),
          ex.fillBlank(
            'スペイン語 です か。— いいえ、___ です。',
            '¿Es español? —No, es japonés. (Hablan de una canción.)',
            '日本語',
            ['日本人', 'えいご'],
            ['ja-nihongo', 'ja-supeingo'],
            { id: 'ja.ex.jkka1g457wwr5r', explanation: 'Para el idioma: 日本 + 語.' },
          ),
          question(
            'ja.ex.52n4fp5q3sx0b8',
            JIKOSHOUKAI,
            '¿De dónde es Luis?',
            'De Argentina.',
            ['De México.', 'De Japón.', 'De España.'],
            ['ja-nihonjin', 'ja-aruzenchin'],
            'Escribe «アルゼンチン人 です»: es argentino.',
          ),
          question(
            'ja.ex.ambpsc8udl4ybn',
            JIKOSHOUKAI,
            '¿Quién es Nakamura?',
            'El profesor de la clase; es japonés.',
            ['Un estudiante argentino.', 'Un compañero mexicano.', 'Un empleado de empresa.'],
            ['ja-sensei', 'ja-nihonjin'],
            'Luis escribe «先生 は 中村 さん です» y «中村 さん は 日本人 です».',
          ),
          ex.translateWrite(
            'Sofía es mexicana.',
            'ソフィア さん は メキシコ人 です。',
            ['ja-nihonjin', 'ja-mekishiko'],
            { id: 'ja.ex.drol1h1kglxm4e' },
          ),
          ex.translateWrite(
            'El señor Tanaka también es japonés.',
            '田中 さん も 日本人 です。',
            ['ja-p-mo', 'ja-nihonjin'],
            { id: 'ja.ex.4wtyeux5xapfzy' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Me presento',
        objective: 'Presentarse con nombre, país y profesión.',
        intro: {
          explanation:
            'Una presentación completa junta todo: はじめまして, el nombre, de dónde eres, a qué te dedicas y よろしく おねがいします. Cada frase termina en です y no hace falta repetir わたし は: ya se entiende de quién hablas. Para preguntar, か al final.',
          examples: [
            {
              target: 'はじめまして。カルロス です。アルゼンチン から です。',
              base: 'Mucho gusto. Soy Carlos. Soy de Argentina.',
            },
            { target: 'アナ さん も スペイン人 です か。', base: '¿Ana también es española?' },
          ],
        },
        takeaways: [
          'Puedes presentarte con tu nombre, tu país y tu profesión.',
          'Puedes hacer preguntas sobre otra persona con か.',
        ],
        exercises: [
          ex.listenChoice(
            'はじめまして。ディエゴ です。ペルー から です。',
            ['はじめまして。ディエゴ です。チリ から です。', 'はじめまして。ディエゴ です。コロンビア から です。'],
            ['ja-p-kara'],
            { id: 'ja.ex.yieocm30nd3nkc' },
          ),
          ex.translationChoice('も', 'también', ['dónde', 'qué', 'de, desde'], ['ja-p-mo'], {
            id: 'ja.ex.4up3jhh6fzqvus',
          }),
          ex.translationChoice('なん', 'qué', ['dónde', 'así', 'también'], ['ja-nan'], {
            id: 'ja.ex.suq542rnnms8lt',
          }),
          ex.fillBlank(
            'マリア さん は 学生 です ___。',
            '¿María es estudiante?',
            'か',
            ['も', 'から'],
            ['ja-p-ka'],
            {
              id: 'ja.ex.r2k26qf9i5t0vc',
              explanation: 'か al final convierte la frase en pregunta.',
            },
          ),
          ex.orderWords('アナ さん も スペイン人 です か', '¿Ana también es española?', ['ja-p-mo', 'ja-p-ka'], {
            id: 'ja.ex.hg9joirx2e8b43',
          }),
          ex.matchPairs(
            [
              ['学生', 'estudiante'],
              ['先生', 'profesor, profesora'],
              ['かいしゃいん', 'empleado de empresa'],
              ['どこ', 'dónde'],
            ],
            ['ja-gakusei', 'ja-sensei', 'ja-kaishain', 'ja-doko'],
            { id: 'ja.ex.ptrfnwyfa9xwb9' },
          ),
          ex.translateWrite(
            'Mucho gusto. Soy Carlos. Soy de Argentina. Soy estudiante.',
            'はじめまして。カルロス です。アルゼンチン から です。学生 です。',
            ['ja-aruzenchin', 'ja-p-kara', 'ja-gakusei'],
            {
              id: 'ja.ex.9gt7szhlxjy9q4',
              acceptedAnswers: [
                'はじめまして。わたし は カルロス です。アルゼンチン から です。学生 です。',
              ],
            },
          ),
          ex.shortAnswer(
            'おくに は どこ です か。',
            '¿De qué país eres? (Responde que eres de México.)',
            'メキシコ です。',
            ['メキシコ から です。', 'わたし は メキシコ人 です。', 'メキシコ人 です。'],
            ['ja-mekishiko', 'ja-doko'],
            { id: 'ja.ex.fq23nneiprmt1s' },
          ),
        ],
      },
    ],
  },
};
