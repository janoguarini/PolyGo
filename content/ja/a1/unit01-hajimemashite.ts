import type { JaUnitDef } from '../../ja-course';
import { JA_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A1 U1 «Saludos y presentaciones» (docs/JA_A1_A2.md): saludar según la hora del día
 * (おはよう ございます, こんにちは, こんばんは), agradecer y disculparse, decir sí y no, presentarse con
 * はじめまして / X です / よろしく おねがいします y despedirse.
 * Lectura del romaji: la partícula は se escribe con la letra «ha» y se lee wa (también en こんにちは y
 * こんばんは); las vocales largas llevan rayita (ohayō, arigatō). Cultura: さん va después del apellido o
 * del nombre de otra persona, nunca con el nombre propio; いいえ responde con modestia a un «gracias».
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const ASA = dialogue(
  'ja.stim.a1-u1-asa',
  'Por la mañana, la señora Suzuki busca a su vecino, el señor Yamada, para agradecerle un favor.',
  [
    ['鈴木', 'すみません。山田 さん？'],
    ['山田', 'はい。'],
    ['鈴木', 'おはよう ございます。どうも ありがとう ございます。'],
    ['山田', 'いいえ。'],
  ],
  JA_A1_RATE,
);

const HAJIMETE = dialogue(
  'ja.stim.a1-u1-hajimete',
  'Dos personas se conocen en una reunión de trabajo.',
  [
    ['田中', 'はじめまして。田中 です。'],
    ['マリア', 'はじめまして。わたし は マリア です。'],
    ['田中', 'マリア さん、よろしく おねがいします。'],
    ['マリア', 'よろしく おねがいします。'],
  ],
  JA_A1_RATE,
);

const MESSEJI = reading(
  'ja.stim.a1-u1-messeji',
  'message',
  'Un mensaje de Yui a su amiga Sakura.',
  ['さくら さん、こんばんは。', 'どうも ありがとう ございます！', 'じゃあ また。', 'おやすみなさい。', 'ゆい'],
  { from: 'ゆい', to: 'さくら' },
);

export const JA_A1_U01: JaUnitDef = {
  names: ['田中', '鈴木', '佐藤', '山田', 'けんた', 'さくら', 'ゆい', 'マリア', 'カルロス', 'アナ'],
  support: ['おなまえ', 'どうも'],
  readings: { 田中: 'Tanaka', 鈴木: 'Suzuki', 佐藤: 'Satō', 山田: 'Yamada' },
  unit: {
    position: 1,
    title: 'Saludos y presentaciones',
    titleEn: 'はじめまして',
    description:
      'Saludar según la hora, agradecer y disculparse, presentarse con はじめまして y X は Y です. Cómo se lee el romaji: は suena wa.',
    emoji: '👋',
    objective:
      'Puedes saludar según la hora del día, agradecer, disculparte, presentarte con tu nombre y despedirte.',
    grammar: {
      title: 'X は Y です · さん',
      explanation:
        'Para decir quién eres: わたし は + nombre + です («yo soy…»). は marca el tema de la frase y, aunque se escribe con la letra ha, se lee wa. です va siempre al final. Si ya se entiende de quién hablas, わたし se omite: 田中 です. さん va después del apellido o del nombre de otra persona (田中 さん: señor o señora Tanaka), nunca con tu propio nombre. En este curso el japonés se escribe con un espacio entre cada palabra para que puedas leer el romaji de cada una.',
      examples: [
        { target: 'わたし は マリア です。', base: 'Yo soy María.' },
        { target: 'はじめまして。田中 です。', base: 'Mucho gusto. Soy Tanaka.' },
        { target: 'こんにちは、鈴木 さん。', base: 'Hola, señora Suzuki.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U1). Sin revisión nativa: revisar la naturalidad de «すみません。山田 さん？» para llamar a un vecino, «いいえ» como respuesta a «ありがとう ございます» (equivale a «de nada») y «おやすみなさい» al final de un mensaje de la noche. «さん» se traduce como «señor / señora» según el contexto; «こんばんは» va traducido «buenas noches (al llegar)» para distinguirlo de «おやすみなさい».',
    },
    words: [
      w(
        'ja-konnichiwa',
        'こんにちは',
        'konnichiwa',
        'hola',
        'こんにちは、田中 さん。',
        'Hola, señor Tanaka.',
        ['expression'],
        { emoji: '👋', acceptedTranslations: ['buenas tardes', 'buen día'] },
      ),
      w(
        'ja-ohayou-gozaimasu',
        'おはよう ございます',
        'ohayō gozaimasu',
        'buenos días',
        'おはよう ございます、鈴木 さん。',
        'Buenos días, señora Suzuki.',
        ['expression'],
        { emoji: '🌅' },
      ),
      w(
        'ja-konbanwa',
        'こんばんは',
        'konbanwa',
        'buenas noches (al llegar)',
        'こんばんは、山田 さん。',
        'Buenas noches, señor Yamada.',
        ['expression'],
        { emoji: '🌙' },
      ),
      w(
        'ja-sayounara',
        'さようなら',
        'sayōnara',
        'adiós',
        'さようなら、佐藤 さん。',
        'Adiós, señora Satō.',
        ['expression'],
      ),
      w(
        'ja-arigatou-gozaimasu',
        'ありがとう ございます',
        'arigatō gozaimasu',
        'muchas gracias',
        'どうも ありがとう ございます。',
        'Muchísimas gracias.',
        ['expression'],
        { emoji: '🙏', acceptedTranslations: ['gracias'] },
      ),
      w(
        'ja-sumimasen',
        'すみません',
        'sumimasen',
        'disculpe',
        'すみません、田中 さん。',
        'Disculpe, señor Tanaka.',
        ['expression'],
        { acceptedTranslations: ['perdón', 'disculpa', 'con permiso'] },
      ),
      w('ja-hai', 'はい', 'hai', 'sí', 'はい、ありがとう ございます。', 'Sí, muchas gracias.', []),
      w('ja-iie', 'いいえ', 'iie', 'no', 'ありがとう ございます。— いいえ。', '—Muchas gracias. —De nada.', [], {
        acceptedTranslations: ['de nada'],
      }),
      w('ja-watashi', 'わたし', 'watashi', 'yo', 'わたし は マリア です。', 'Yo soy María.', []),
      w('ja-namae', 'なまえ', 'namae', 'nombre', 'なまえ は けんた です。', 'Me llamo Kenta.', []),
      w(
        'ja-hajimemashite',
        'はじめまして',
        'hajimemashite',
        'mucho gusto',
        'はじめまして、カルロス です。',
        'Mucho gusto, soy Carlos.',
        ['expression'],
        { acceptedTranslations: ['encantado', 'encantada'] },
      ),
      w(
        'ja-yoroshiku-onegaishimasu',
        'よろしく おねがいします',
        'yoroshiku onegaishimasu',
        'encantado de conocerte',
        'はじめまして。よろしく おねがいします。',
        'Mucho gusto. Encantado de conocerte.',
        ['expression'],
        { acceptedTranslations: ['encantada de conocerte', 'un placer'] },
      ),
      w(
        'ja-san',
        'さん',
        'san',
        'señor, señora (después del nombre)',
        'こんにちは、さくら さん。',
        'Hola, Sakura.',
        [],
      ),
      w('ja-desu', 'です', 'desu', 'ser (es, soy)', 'わたし は アナ です。', 'Yo soy Ana.', []),
      w(
        'ja-jaa-mata',
        'じゃあ また',
        'jā mata',
        'hasta luego',
        'じゃあ また、ゆい さん。',
        'Hasta luego, Yui.',
        ['expression'],
        { acceptedTranslations: ['nos vemos', 'chao'] },
      ),
      w(
        'ja-oyasuminasai',
        'おやすみなさい',
        'oyasuminasai',
        'que descanses',
        'おやすみなさい、けんた さん。',
        'Que descanses, Kenta.',
        ['expression'],
        { emoji: '😴', acceptedTranslations: ['que duermas bien', 'hasta mañana'] },
      ),
      w('ja-p-wa', 'は', 'wa', 'partícula de tema', 'わたし は 佐藤 です。', 'Yo soy Satō.', [
        'particle',
      ]),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'こんにちは: saludar según la hora',
        objective: 'Saludar por la mañana, durante el día y por la noche.',
        intro: {
          explanation:
            'おはよう ございます es «buenos días» (hasta media mañana); こんにちは, «hola», durante el día; こんばんは, «buenas noches» al llegar o al encontrarte con alguien de noche. En こんにちは y こんばんは la última letra es は y se lee wa. Entre amigos, おはよう solo, sin ございます. Para nombrar a otra persona se agrega さん después del apellido: 田中 さん (señor o señora Tanaka).',
          examples: [
            { target: 'おはよう ございます、鈴木 さん。', base: 'Buenos días, señora Suzuki.' },
            { target: 'こんばんは、山田 さん。', base: 'Buenas noches, señor Yamada.' },
          ],
        },
        takeaways: [
          'Puedes saludar con おはよう ございます, こんにちは o こんばんは según la hora.',
          'Puedes nombrar a otra persona con su apellido y さん.',
        ],
        exercises: [
          ex.translationChoice(
            'こんにちは',
            'hola',
            ['adiós', 'muchas gracias', 'buenas noches (al llegar)'],
            ['ja-konnichiwa'],
            { id: 'ja.ex.aix54c57glbwt7' },
          ),
          ex.translationChoice(
            'おはよう ございます',
            'buenos días',
            ['hola', 'buenas noches (al llegar)', 'adiós'],
            ['ja-ohayou-gozaimasu'],
            { id: 'ja.ex.zfbznsnvvohjcy' },
          ),
          ex.imageChoice('🌙', 'こんばんは', ['おはよう ございます', 'こんにちは'], ['ja-konbanwa'], {
            id: 'ja.ex.h1qv6s9o1lsd64',
          }),
          ex.matchPairs(
            [
              ['こんにちは', 'hola'],
              ['おはよう ございます', 'buenos días'],
              ['こんばんは', 'buenas noches (al llegar)'],
              ['さん', 'señor, señora'],
            ],
            ['ja-konnichiwa', 'ja-ohayou-gozaimasu', 'ja-konbanwa', 'ja-san'],
            { id: 'ja.ex.q7ykt0d7zhiq6d' },
          ),
          ex.listenChoice(
            'こんにちは、田中 さん。',
            ['こんばんは、田中 さん。', 'おはよう ございます、田中 さん。'],
            ['ja-konnichiwa', 'ja-san'],
            { id: 'ja.ex.qxkgnfxjrikieg' },
          ),
          ex.fillBlank(
            '___、鈴木 さん。',
            'Buenos días, señora Suzuki.',
            'おはよう ございます',
            ['こんばんは', 'こんにちは'],
            ['ja-ohayou-gozaimasu'],
            {
              id: 'ja.ex.grk7jgz44iwu8v',
              skill: 'vocabulary',
              explanation: 'Por la mañana se saluda con おはよう ございます.',
            },
          ),
          ex.fillBlank(
            'こんばんは、山田 ___。',
            'Buenas noches, señor Yamada.',
            'さん',
            ['こんにちは', 'おはよう'],
            ['ja-san'],
            {
              id: 'ja.ex.0s82t9nhhbmog0',
              explanation: 'さん va después del apellido, separado: 山田 さん.',
            },
          ),
          ex.listenChoice(
            'おはよう ございます、さくら さん。',
            ['おはよう、さくら さん。', 'こんばんは、さくら さん。'],
            ['ja-ohayou-gozaimasu'],
            { id: 'ja.ex.gikr19d4w5yhe8' },
          ),
          ex.translateWrite(
            'Hola, señor Tanaka.',
            'こんにちは、田中 さん。',
            ['ja-konnichiwa', 'ja-san'],
            { id: 'ja.ex.di9vw6rufb5fmh' },
          ),
          ex.translateWrite(
            'Buenas noches, señora Suzuki. (Al llegar.)',
            'こんばんは、鈴木 さん。',
            ['ja-konbanwa', 'ja-san'],
            { id: 'ja.ex.0qxjew74cxhlbi' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'ありがとう ございます, すみません',
        objective: 'Agradecer, disculparse y responder sí o no.',
        intro: {
          explanation:
            'ありがとう ございます es «muchas gracias»; con どうも delante, どうも ありがとう ございます, es todavía más amable. Entre amigos alcanza con ありがとう. すみません sirve para llamar a alguien («disculpe»), para pedir perdón y hasta para agradecer una molestia. はい es «sí» y いいえ, «no»; いいえ también es la respuesta modesta a un «gracias», como nuestro «de nada».',
          examples: [
            { target: 'どうも ありがとう ございます。— いいえ。', base: '—Muchísimas gracias. —De nada.' },
            { target: 'すみません、田中 さん。', base: 'Disculpe, señor Tanaka.' },
          ],
        },
        takeaways: [
          'Puedes agradecer con ありがとう ございます y responder いいえ.',
          'Puedes llamar a alguien o disculparte con すみません, y decir はい o いいえ.',
        ],
        exercises: [
          ex.translationChoice(
            'ありがとう ございます',
            'muchas gracias',
            ['disculpe', 'sí', 'buenos días'],
            ['ja-arigatou-gozaimasu'],
            { id: 'ja.ex.n9g9sjulc2l48u' },
          ),
          ex.translationChoice(
            'すみません',
            'disculpe',
            ['muchas gracias', 'no', 'hola'],
            ['ja-sumimasen'],
            {
              id: 'ja.ex.hze6ei3i7b6gw1',
              explanation:
                'すみません sirve para llamar la atención, pedir perdón y también agradecer una molestia.',
            },
          ),
          ex.matchPairs(
            [
              ['ありがとう ございます', 'muchas gracias'],
              ['すみません', 'disculpe'],
              ['はい', 'sí'],
              ['いいえ', 'no'],
            ],
            ['ja-arigatou-gozaimasu', 'ja-sumimasen', 'ja-hai', 'ja-iie'],
            { id: 'ja.ex.t216df1xkbfmnj' },
          ),
          ex.listenChoice(
            'すみません、田中 さん。',
            ['ありがとう ございます、田中 さん。', 'こんにちは、田中 さん。'],
            ['ja-sumimasen'],
            { id: 'ja.ex.rflcn6dhq7ljsw' },
          ),
          ex.fillBlank(
            '___、ありがとう ございます。',
            'Sí, muchas gracias.',
            'はい',
            ['さん', 'こんばんは'],
            ['ja-hai'],
            { id: 'ja.ex.w59bynlsns9cp7', skill: 'vocabulary' },
          ),
          question(
            'ja.ex.53vh32ybkdpkr5',
            ASA,
            '¿En qué momento del día hablan?',
            'Por la mañana.',
            ['Por la noche.', 'Por la tarde.', 'No se sabe.'],
            ['ja-ohayou-gozaimasu'],
            'La señora Suzuki saluda con «おはよう ございます», que se dice por la mañana.',
          ),
          question(
            'ja.ex.0szh5uulozzzcs',
            ASA,
            '¿Qué le responde el señor Yamada al «gracias»?',
            'Que no es nada.',
            ['Que sí, gracias.', 'Que se va a dormir.', 'Que lo disculpe.'],
            ['ja-iie', 'ja-arigatou-gozaimasu'],
            'Responde «いいえ»: después de un «gracias» equivale a «de nada».',
          ),
          ex.listenChoice(
            'どうも ありがとう ございます。',
            ['はい、ありがとう ございます。', 'いいえ、すみません。'],
            ['ja-arigatou-gozaimasu'],
            { id: 'ja.ex.3d6af2a9ym4oib' },
          ),
          ex.translateWrite(
            'Sí, muchas gracias.',
            'はい、ありがとう ございます。',
            ['ja-hai', 'ja-arigatou-gozaimasu'],
            { id: 'ja.ex.ctoo9leoi34boi' },
          ),
          ex.shortAnswer(
            'ありがとう ございます。',
            'Muchas gracias. (Responde con modestia: «no es nada».)',
            'いいえ。',
            [],
            ['ja-iie'],
            { id: 'ja.ex.l4vq80b8efvo2m' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'わたし は マリア です',
        objective: 'Decir tu nombre con X は Y です.',
        intro: {
          explanation:
            'わたし は + nombre + です = «yo soy…». La partícula は se escribe con la letra ha pero se lee wa: watashi wa Maria desu. です va al final y en la conversación su u casi no se oye («des»). También puedes decir なまえ は + nombre + です («mi nombre es…»). Para preguntar el nombre con cortesía: おなまえ は？ (la お de adelante es de respeto). Con tu propio nombre nunca va さん.',
          examples: [
            { target: 'わたし は マリア です。', base: 'Yo soy María.' },
            { target: 'おなまえ は？ — けんた です。', base: '¿Cómo te llamas? —Soy Kenta.' },
          ],
        },
        takeaways: [
          'Puedes decir tu nombre con わたし は … です.',
          'Puedes preguntar el nombre con おなまえ は？ y sabes que は se lee wa.',
        ],
        exercises: [
          ex.translationChoice('わたし', 'yo', ['nombre', 'sí', 'no'], ['ja-watashi'], {
            id: 'ja.ex.hs697ab90jb9o0',
          }),
          ex.translationChoice('なまえ', 'nombre', ['yo', 'disculpe', 'sí'], ['ja-namae'], {
            id: 'ja.ex.t4g4mt7240p0ei',
          }),
          ex.listenChoice(
            'わたし は マリア です。',
            ['わたし は アナ です。', 'わたし は カルロス です。'],
            ['ja-watashi', 'ja-p-wa', 'ja-desu'],
            { id: 'ja.ex.shw8556mgl2w2i' },
          ),
          ex.fillBlank(
            'わたし ___ けんた です。',
            'Yo soy Kenta.',
            'は',
            ['さん', 'です'],
            ['ja-p-wa'],
            {
              id: 'ja.ex.h82n7nrxajhz81',
              explanation: 'は marca el tema y se lee wa, aunque se escribe con la letra ha.',
            },
          ),
          ex.fillBlank(
            'わたし は 佐藤 ___。',
            'Yo soy Satō.',
            'です',
            ['さん', 'は'],
            ['ja-desu'],
            {
              id: 'ja.ex.hheso4bj5sjk9e',
              explanation: 'です va al final. Con tu propio nombre nunca se dice さん.',
            },
          ),
          ex.orderWords('わたし は カルロス です', 'Yo soy Carlos.', ['ja-watashi', 'ja-p-wa', 'ja-desu'], {
            id: 'ja.ex.e2xq0jky94rkar',
          }),
          ex.listenChoice(
            'なまえ は ゆい です。',
            ['なまえ は さくら です。', 'わたし は ゆい です。'],
            ['ja-namae', 'ja-p-wa'],
            { id: 'ja.ex.x5uqkscr7ak9d8' },
          ),
          ex.shortAnswer(
            'おなまえ は？',
            '¿Cómo te llamas? (Responde que te llamas Ana.)',
            'わたし は アナ です。',
            ['アナ です。', 'なまえ は アナ です。'],
            ['ja-watashi', 'ja-p-wa', 'ja-desu'],
            { id: 'ja.ex.uhyzkpj1bh1be6' },
          ),
          ex.translateWrite('Yo soy Yamada.', 'わたし は 山田 です。', ['ja-watashi', 'ja-p-wa', 'ja-desu'], {
            id: 'ja.ex.oumb90tt7xefio',
            acceptedAnswers: ['山田 です。'],
          }),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'はじめまして',
        objective: 'Presentarse al conocer a alguien.',
        intro: {
          explanation:
            'Una presentación japonesa tiene tres partes: はじめまして (literalmente «por primera vez»: mucho gusto), el nombre (わたし は … です o solo … です) y よろしく おねがいします, que cierra la presentación: «encantado de conocerte, cuento contigo». La otra persona responde lo mismo. Al presentarse se suele hacer una pequeña reverencia.',
          examples: [
            { target: 'はじめまして。田中 です。', base: 'Mucho gusto. Soy Tanaka.' },
            {
              target: 'はじめまして。わたし は アナ です。よろしく おねがいします。',
              base: 'Mucho gusto. Soy Ana. Encantada de conocerte.',
            },
          ],
        },
        takeaways: [
          'Puedes presentarte con はじめまして, tu nombre y よろしく おねがいします.',
          'Puedes responder a una presentación con よろしく おねがいします.',
        ],
        exercises: [
          ex.translationChoice(
            'はじめまして',
            'mucho gusto',
            ['hasta luego', 'muchas gracias', 'disculpe'],
            ['ja-hajimemashite'],
            { id: 'ja.ex.julhhl2d20u16i' },
          ),
          ex.translationChoice(
            'よろしく おねがいします',
            'encantado de conocerte',
            ['disculpe', 'hola', 'adiós'],
            ['ja-yoroshiku-onegaishimasu'],
            {
              id: 'ja.ex.69yeckpdot8leh',
              explanation:
                'Literalmente «te pido que me trates bien»; se dice al final de una presentación.',
            },
          ),
          ex.listenChoice(
            'はじめまして。田中 です。',
            ['はじめまして。山田 です。', 'こんにちは、田中 さん。'],
            ['ja-hajimemashite', 'ja-desu'],
            { id: 'ja.ex.g9urmo61fd0xw2' },
          ),
          ex.fillBlank(
            'はじめまして。わたし は マリア です。よろしく ___。',
            'Mucho gusto. Soy María. Encantada de conocerte.',
            'おねがいします',
            ['ございます', 'さん'],
            ['ja-yoroshiku-onegaishimasu'],
            { id: 'ja.ex.iarqsm3795wruo', skill: 'vocabulary' },
          ),
          ex.orderWords('なまえ は さくら です', 'Me llamo Sakura.', ['ja-namae', 'ja-p-wa', 'ja-desu'], {
            id: 'ja.ex.mtb8ez8wa9tel0',
          }),
          question(
            'ja.ex.8b8iazemnykdi9',
            HAJIMETE,
            '¿Cómo se llama la mujer?',
            'María.',
            ['Tanaka.', 'Sakura.', 'No lo dice.'],
            ['ja-watashi', 'ja-desu'],
            'Ella dice «わたし は マリア です».',
          ),
          question(
            'ja.ex.joc8t951fnyg4a',
            HAJIMETE,
            '¿Qué se dicen los dos al final?',
            'Que están encantados de conocerse.',
            ['Que ya se conocen.', 'Que se van a dormir.', 'Que se piden perdón.'],
            ['ja-yoroshiku-onegaishimasu'],
            'Los dos dicen «よろしく おねがいします», la frase que cierra una presentación.',
          ),
          ex.translateWrite(
            'Mucho gusto. Soy Ana. Encantada de conocerte.',
            'はじめまして。わたし は アナ です。よろしく おねがいします。',
            ['ja-hajimemashite', 'ja-yoroshiku-onegaishimasu'],
            {
              id: 'ja.ex.cpqknqc5oorcx3',
              acceptedAnswers: ['はじめまして。アナ です。よろしく おねがいします。'],
            },
          ),
          ex.shortAnswer(
            'はじめまして。山田 です。',
            'Mucho gusto. Soy Yamada. (Preséntate: eres Carlos.)',
            'はじめまして。わたし は カルロス です。よろしく おねがいします。',
            [
              'はじめまして。カルロス です。よろしく おねがいします。',
              'はじめまして。わたし は カルロス です。',
              'はじめまして。カルロス です。',
            ],
            ['ja-hajimemashite', 'ja-yoroshiku-onegaishimasu'],
            { id: 'ja.ex.f9ysksb8v1r7hc' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'じゃあ また: despedirse',
        objective: 'Despedirse según la situación.',
        intro: {
          explanation:
            'さようなら es «adiós», pero suena formal o definitivo: se usa con un profesor o con alguien que no vas a ver por un tiempo. Con amigos y compañeros es más común じゃあ また («hasta luego», «nos vemos»). おやすみなさい se dice de noche, antes de ir a dormir o al despedirse muy tarde: «que descanses». Para saludar de noche, en cambio, こんばんは.',
          examples: [
            { target: 'じゃあ また、ゆい さん。', base: 'Hasta luego, Yui.' },
            { target: 'おやすみなさい、けんた さん。', base: 'Que descanses, Kenta.' },
          ],
        },
        takeaways: [
          'Puedes despedirte con さようなら, じゃあ また u おやすみなさい.',
          'Puedes elegir entre こんばんは y おやすみなさい según llegues o te vayas.',
        ],
        exercises: [
          ex.translationChoice(
            'さようなら',
            'adiós',
            ['hasta luego', 'que descanses', 'hola'],
            ['ja-sayounara'],
            {
              id: 'ja.ex.ogeha1tr4xlxkv',
              explanation: 'さようなら suena formal o definitivo; entre amigos se dice じゃあ また.',
            },
          ),
          ex.translationChoice(
            'じゃあ また',
            'hasta luego',
            ['adiós', 'mucho gusto', 'buenos días'],
            ['ja-jaa-mata'],
            { id: 'ja.ex.aaa1q8r3kwxw60' },
          ),
          ex.matchPairs(
            [
              ['さようなら', 'adiós'],
              ['じゃあ また', 'hasta luego'],
              ['おやすみなさい', 'que descanses'],
              ['こんばんは', 'buenas noches (al llegar)'],
            ],
            ['ja-sayounara', 'ja-jaa-mata', 'ja-oyasuminasai', 'ja-konbanwa'],
            { id: 'ja.ex.xwx8aj9renfu8a' },
          ),
          ex.listenChoice(
            'おやすみなさい、けんた さん。',
            ['こんばんは、けんた さん。', 'じゃあ また、けんた さん。'],
            ['ja-oyasuminasai'],
            { id: 'ja.ex.hw461bg6n37y8e' },
          ),
          question(
            'ja.ex.7dvz2ksuykarva',
            MESSEJI,
            '¿Qué hace Yui en el mensaje?',
            'Le da las gracias a Sakura.',
            ['Le pide perdón a Sakura.', 'Se presenta por primera vez.', 'Le pregunta el nombre.'],
            ['ja-arigatou-gozaimasu'],
            'Escribe «どうも ありがとう ございます».',
          ),
          question(
            'ja.ex.mi3x9c8xm13hu1',
            MESSEJI,
            '¿En qué momento del día escribe Yui?',
            'De noche.',
            ['De mañana.', 'Al mediodía.', 'No se sabe.'],
            ['ja-konbanwa', 'ja-oyasuminasai'],
            'Saluda con «こんばんは» y se despide con «おやすみなさい».',
          ),
          ex.fillBlank('じゃあ ___。', 'Hasta luego.', 'また', ['さん', 'です'], ['ja-jaa-mata'], {
            id: 'ja.ex.f48rt33iguu7hd',
            skill: 'vocabulary',
          }),
          ex.translateWrite(
            'Adiós, señor Tanaka.',
            'さようなら、田中 さん。',
            ['ja-sayounara', 'ja-san'],
            { id: 'ja.ex.l2vf62ubqmbic1' },
          ),
          ex.shortAnswer(
            'おやすみなさい。',
            'Que descanses. (Responde lo mismo.)',
            'おやすみなさい。',
            [],
            ['ja-oyasuminasai'],
            { id: 'ja.ex.hxfreuheevlkxk' },
          ),
        ],
      },
    ],
  },
};
