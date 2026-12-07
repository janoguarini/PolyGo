import type { JaUnitDef } from '../../ja-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A2 U6 «Cómo es una persona» (docs/JA_A1_A2.md): describir a alguien con X は Y が +
 * adjetivo (マリア さん は かみ が ながい です; せ が たかい = es alto), las partes del cuerpo y la
 * cara, la ropa con て います para el estado (めがね を かけて います = lleva anteojos) y los verbos de
 * ponerse según la prenda: 着ます (arriba o el cuerpo entero), はきます (pantalón, falda, zapatos),
 * かけます (anteojos), かぶります (sombrero). Describir con una frase delante del sustantivo:
 * かみ が ながい ひと, めがね を かけて いる ひと. やせて います (es delgado) como estado.
 * Contraste: en español «tiene el pelo largo»; en japonés «el pelo es largo» (かみ が ながい).
 * Ojo: 着ます (kimasu, ponerse) suena igual que 来ます (venir); no se ponen juntos en una escucha.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const PARTY = dialogue(
  'ja.stim.a2-u6-party',
  'En una fiesta, ソフィア le pregunta a はると quién es cada persona.',
  [
    ['ソフィア', 'はると さん、あの ひと は だれ です か？'],
    ['はると', 'あの あかい セーター を 着て いる ひと です か？'],
    ['ソフィア', 'いいえ、ズボン を はいて、せ が たかい ひと です。'],
    ['はると', 'あの ひと は ゆい さん です。わたし の ともだち です。'],
    ['ソフィア', 'じゃあ、あかい セーター を 着て いる ひと は だれ です か？'],
    ['はると', 'あやか さん です。ゆい さん の いもうと です よ。'],
  ],
);

const MESSAGE = reading(
  'ja.stim.a2-u6-message',
  'message',
  'あやか va a buscar a ソフィア a la estación y le cuenta cómo reconocerla.',
  [
    'ソフィア さん、あした えき で まって います。',
    'わたし は せ が たかくて、かみ が みじかい です。',
    'くろい めがね を かけて います。',
    'あおい ぼうし を かぶって、しろい セーター を 着て います。',
    'よろしく おねがいします。',
  ],
  { from: 'あやか', to: 'ソフィア' },
);

const SHASHIN = dialogue(
  'ja.stim.a2-u6-shashin',
  'ディエゴ mira una foto de la familia de 中村 さん.',
  [
    ['ディエゴ', '中村 さん、この しゃしん の ひと は だれ です か？'],
    ['中村', 'せ が たかい ひと です か？ あに です。'],
    ['ディエゴ', 'いいえ、めがね を かけて いる ひと です。'],
    ['中村', 'その ひと は ちち です。'],
    ['ディエゴ', 'わかい です ね！'],
    ['中村', 'はい。ちち は まえ より やせました。'],
  ],
);

export const JA_A2_U06: JaUnitDef = {
  names: [
    '山田',
    '中村',
    'けんた',
    'さくら',
    'はると',
    'あやか',
    'ゆい',
    'マリア',
    'ソフィア',
    'ディエゴ',
  ],
  support: ['ひくい'],
  readings: {
    山田: 'Yamada',
    中村: 'Nakamura',
  },
  unit: {
    position: 6,
    title: 'Cómo es una persona',
    titleEn: 'かみが ながい ひと',
    description:
      'X は Y が + adjetivo (かみ が ながい, せ が たかい); la cara y el cuerpo; la ropa con て います y los verbos de ponerse: 着ます, はきます, かけます, かぶります; かみ が ながい ひと.',
    emoji: '🧑',
    objective:
      'Puedes describir cómo es una persona (pelo, ojos, estatura, edad), decir qué ropa lleva puesta y reconocer a alguien por su descripción.',
    grammar: {
      title: 'X は Y が + adjetivo · て います (estado)',
      explanation:
        'Para describir a alguien se dice de quién se habla con は y la parte del cuerpo con が: マリア さん は かみ が ながい です (María tiene el pelo largo; literalmente «en cuanto a María, el pelo es largo»). La ropa que alguien lleva puesta es un estado: forma て + います (めがね を かけて います = lleva anteojos). Cada prenda tiene su verbo: 着ます (camisa, suéter, kimono), はきます (pantalón, falda, zapatos), かけます (anteojos), かぶります (sombrero). Una frase delante de ひと la describe: かみ が ながい ひと (la persona de pelo largo), めがね を かけて いる ひと (la persona que lleva anteojos).',
      examples: [
        { target: 'マリア さん は かみ が ながい です。', base: 'María tiene el pelo largo.' },
        { target: 'ちち は めがね を かけて います。', base: 'Mi papá lleva anteojos.' },
        {
          target: 'かみ が ながい ひと は わたし の あね です。',
          base: 'La persona de pelo largo es mi hermana mayor.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A2 nuevo (U6). Revisar la naturalidad de «あたま が いい» (inteligente), «かお が 小さい», «て が 大きい», el uso de 着ます / はきます / かけます / かぶります con cada prenda, «まえ より やせました» y «ズボン を はいて、せ が たかい ひと». Comprobar que la voz lee 着て como «kite» y que ninguna escucha mezcla 着ます con 来ます. Sin revisión nativa.',
    },
    words: [
      w(
        'ja-kami',
        'かみ',
        'kami',
        'pelo',
        'マリア さん は かみ が ながい です。',
        'María tiene el pelo largo.',
        [],
        { acceptedTranslations: ['cabello'] },
      ),
      w(
        'ja-me',
        'め',
        'me',
        'ojo',
        'さくら さん は め が 大きい です。',
        'Sakura tiene los ojos grandes.',
        [],
        { acceptedTranslations: ['ojos'], emoji: '👁️' },
      ),
      w(
        'ja-se',
        'せ',
        'se',
        'estatura',
        'あに は せ が たかい です。',
        'Mi hermano mayor es alto.',
        [],
        { acceptedTranslations: ['altura'] },
      ),
      w(
        'ja-kao',
        'かお',
        'kao',
        'cara',
        'あの こども は かお が 小さい です ね。',
        'Aquel niño tiene la cara pequeña, ¿no?',
        [],
        { acceptedTranslations: ['rostro'] },
      ),
      w(
        'ja-atama',
        'あたま',
        'atama',
        'cabeza',
        'けんた さん は あたま が いい です。',
        'Kenta es inteligente.',
        [],
      ),
      w(
        'ja-te',
        'て',
        'te',
        'mano',
        'ちち は て が 大きい です。',
        'Mi papá tiene las manos grandes.',
        [],
        { acceptedTranslations: ['manos'], emoji: '✋' },
      ),
      w(
        'ja-ashi',
        'あし',
        'ashi',
        'pie, pierna',
        'はると さん は あし が ながい です。',
        'Haruto tiene las piernas largas.',
        [],
        { acceptedTranslations: ['pierna', 'pie'], emoji: '🦵' },
      ),
      w(
        'ja-kimasu-ropa',
        '着ます',
        'kimasu',
        'vestirse con, llevar puesto',
        'きょう は セーター を 着て います。',
        'Hoy llevo un suéter.',
        ['verb-ichidan'],
        { acceptedTexts: ['きます'], acceptedTranslations: ['vestir'] },
      ),
      w(
        'ja-hakimasu',
        'はきます',
        'hakimasu',
        'calzarse, ponerse pantalón',
        'くろい ズボン を はいて います。',
        'Llevo un pantalón negro.',
        ['verb-godan'],
        { acceptedTranslations: ['llevar puesto pantalón'] },
      ),
      w(
        'ja-kakemasu',
        'かけます',
        'kakemasu',
        'ponerse los anteojos',
        'ちち は めがね を かけて います。',
        'Mi papá lleva anteojos.',
        ['verb-ichidan'],
        { acceptedTranslations: ['llevar anteojos'] },
      ),
      w(
        'ja-kaburimasu',
        'かぶります',
        'kaburimasu',
        'ponerse un sombrero',
        'こども は ぼうし を かぶって います。',
        'El niño lleva una gorra.',
        ['verb-godan'],
        { acceptedTranslations: ['ponerse una gorra', 'llevar sombrero'] },
      ),
      w(
        'ja-sukaato',
        'スカート',
        'sukāto',
        'falda',
        'あね は ながい スカート を はいて います。',
        'Mi hermana mayor lleva una falda larga.',
        [],
        { acceptedTranslations: ['pollera'] },
      ),
      w(
        'ja-zubon',
        'ズボン',
        'zubon',
        'pantalón',
        'この ズボン は ちょっと みじかい です。',
        'Este pantalón es un poco corto.',
        [],
        { acceptedTranslations: ['pantalones'], emoji: '👖' },
      ),
      w(
        'ja-seetaa',
        'セーター',
        'sētā',
        'suéter',
        'ふゆ は セーター を 着ます。',
        'En invierno me pongo suéter.',
        [],
        { acceptedTranslations: ['jersey', 'chompa'] },
      ),
      w('ja-wakai', 'わかい', 'wakai', 'joven', 'はは は わかい です。', 'Mi mamá es joven.', [
        'i-adjective',
      ]),
      w(
        'ja-yasemasu',
        'やせます',
        'yasemasu',
        'adelgazar',
        'あに は せ が たかくて やせて います。',
        'Mi hermano mayor es alto y delgado.',
        ['verb-ichidan'],
        { acceptedTranslations: ['bajar de peso'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'かみ が ながい です',
        objective: 'Describir la cara y el pelo con X は Y が + adjetivo.',
        intro: {
          explanation:
            'Para describir a alguien: persona + は, parte del cuerpo + が, adjetivo + です. マリア さん は かみ が ながい です = María tiene el pelo largo (literalmente, «el pelo es largo»). No se usa «tener». Partes: かみ (pelo), め (ojos), かお (cara), あたま (cabeza). Ojo: あたま が いい = es inteligente.',
          examples: [
            { target: 'マリア さん は かみ が ながい です。', base: 'María tiene el pelo largo.' },
            {
              target: 'さくら さん は め が 大きい です。',
              base: 'Sakura tiene los ojos grandes.',
            },
          ],
        },
        takeaways: [
          'Puedes describir el pelo, los ojos y la cara con 〜は 〜が + adjetivo.',
          'Puedes decir que alguien es inteligente con あたま が いい.',
        ],
        exercises: [
          ex.imageChoice('👁️', 'め', ['かみ', 'かお', 'あたま'], ['ja-me'], { id: 'ja.ex.ebw17213gzqzbn' }),
          ex.translationChoice('かみ', 'pelo', ['ojo', 'cara', 'cabeza'], ['ja-kami'], {
            id: 'ja.ex.btu14v6xsmu0h7',
          }),
          ex.matchPairs(
            [
              ['かみ', 'pelo'],
              ['め', 'ojo'],
              ['かお', 'cara'],
              ['あたま', 'cabeza'],
            ],
            ['ja-kami', 'ja-me', 'ja-kao', 'ja-atama'],
            { id: 'ja.ex.uqfreirfaj6pss' },
          ),
          ex.fillBlank(
            'マリア さん は かみ ___ ながい です。',
            'María tiene el pelo largo.',
            'が',
            ['を', 'で', 'に'],
            ['ja-kami'],
            {
              id: 'ja.ex.qt966n0o3hbzhs',
              explanation: 'La persona va con は y la parte del cuerpo con が: かみ が ながい.',
            },
          ),
          ex.listenChoice(
            'さくら さん は め が 大きい です。',
            [
              'さくら さん は め が 小さい です。',
              'さくら さん は かお が 大きい です。',
              'さくら さん は かみ が ながい です。',
            ],
            ['ja-me', 'ja-kao'],
            { id: 'ja.ex.keqbgmvi5tclzv' },
          ),
          ex.fillBlank(
            'けんた さん は ___ が いい です。',
            'Kenta es inteligente.',
            'あたま',
            ['め', 'かお', 'かみ'],
            ['ja-atama'],
            {
              id: 'ja.ex.s21bkpefnbgg2z',
              skill: 'vocabulary',
              explanation: 'あたま が いい (literalmente, «la cabeza es buena») = ser inteligente.',
            },
          ),
          ex.orderWords(
            'あやか さん は かみ が みじかい です',
            'Ayaka tiene el pelo corto.',
            ['ja-kami'],
            { id: 'ja.ex.7kklbt1qbsxflw' },
          ),
          ex.listenChoice(
            'かお が 小さい です ね。',
            ['め が 小さい です ね。', 'かお が 大きい です ね。', 'かみ が みじかい です ね。'],
            ['ja-kao'],
            { id: 'ja.ex.yr9xw69hx993h1' },
          ),
          ex.translateWrite(
            'Sakura tiene los ojos grandes.',
            'さくら さん は め が 大きい です。',
            ['ja-me'],
            { id: 'ja.ex.jb9rctkyhodxuj' },
          ),
          ex.shortAnswer(
            'けんた さん は かみ が ながい です か？',
            '¿Kenta tiene el pelo largo? (Responde que no, que lo tiene corto.)',
            'いいえ、みじかい です。',
            ['いいえ、かみ が みじかい です。', 'いいえ、けんた さん は かみ が みじかい です。'],
            ['ja-kami'],
            { id: 'ja.ex.rx2gqec2e7qzm4' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'せ が たかい ひと',
        objective: 'Describir la estatura, el cuerpo y la edad.',
        intro: {
          explanation:
            'La estatura se dice con せ: せ が たかい (es alto), せ が ひくい (es bajo). No se dice たかい ひと sin せ. Otras partes: て (mano), あし (pie, pierna). わかい = joven. Dos adjetivos se unen con la forma くて: せ が たかくて わかい です (es alto y joven).',
          examples: [
            { target: 'あに は せ が たかい です。', base: 'Mi hermano mayor es alto.' },
            {
              target: 'はると さん は あし が ながい です。',
              base: 'Haruto tiene las piernas largas.',
            },
          ],
        },
        takeaways: [
          'Puedes decir si alguien es alto o bajo con せ が たかい / ひくい.',
          'Puedes describir las manos, las piernas y la edad con て, あし y わかい.',
        ],
        exercises: [
          ex.translationChoice('わかい', 'joven', ['viejo', 'alto', 'delgado'], ['ja-wakai'], {
            id: 'ja.ex.fth22tqng397g3',
          }),
          ex.matchPairs(
            [
              ['せ', 'estatura'],
              ['て', 'mano'],
              ['あし', 'pie, pierna'],
              ['わかい', 'joven'],
            ],
            ['ja-se', 'ja-te', 'ja-ashi', 'ja-wakai'],
            { id: 'ja.ex.2ritoxdowfoa3u' },
          ),
          ex.fillBlank(
            'あに は ___ が たかい です。',
            'Mi hermano mayor es alto.',
            'せ',
            ['て', 'あし', 'め'],
            ['ja-se'],
            {
              id: 'ja.ex.7zrro5qdzw4wdq',
              skill: 'vocabulary',
              explanation: 'La estatura se dice con せ: せ が たかい = es alto.',
            },
          ),
          ex.listenChoice(
            'ディエゴ さん は せ が たかい です。',
            [
              'ディエゴ さん は せ が ひくい です。',
              'ディエゴ さん は あし が ながい です。',
              'ディエゴ さん は わかい です。',
            ],
            ['ja-se', 'ja-ashi'],
            { id: 'ja.ex.aik358ggvj3y6j' },
          ),
          ex.fillBlank(
            'はると さん は あし が ___ です。',
            'Haruto tiene las piernas largas.',
            'ながい',
            ['わかい', 'ひろい', 'おもい'],
            ['ja-ashi'],
            {
              id: 'ja.ex.l2z72ybi7qexz4',
              skill: 'vocabulary',
              explanation: 'あし が ながい = tener las piernas largas.',
            },
          ),
          ex.imageChoice('✋', 'て', ['あし', 'め', 'あたま'], ['ja-te'], { id: 'ja.ex.kbfwahl18vg218' }),
          ex.orderWords(
            'あね は わかくて せ が たかい です',
            'Mi hermana mayor es joven y alta.',
            ['ja-wakai', 'ja-se'],
            { id: 'ja.ex.frvrhhzk0ptrgz' },
          ),
          ex.listenChoice(
            'て が 大きい です ね。',
            ['あし が 大きい です ね。', 'め が 大きい です ね。', 'て が 小さい です ね。'],
            ['ja-te', 'ja-ashi'],
            { id: 'ja.ex.ms2kitl5urpxxa' },
          ),
          ex.translateWrite('Mi mamá es joven.', 'はは は わかい です。', ['ja-wakai'], {
            id: 'ja.ex.lpyflfgracxmw7',
          }),
          ex.shortAnswer(
            'おとうさん は せ が たかい です か？',
            '¿Tu papá es alto? (Responde que sí.)',
            'はい、ちち は せ が たかい です。',
            ['はい、たかい です。', 'はい、せ が たかい です。'],
            ['ja-se'],
            { id: 'ja.ex.g75ef0q1he29fw' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'セーター を 着て います',
        objective: 'Decir qué ropa lleva alguien con 着ます, はきます y て います.',
        intro: {
          explanation:
            'Lo que alguien lleva puesto es un estado: forma て + います. El verbo depende de la prenda: 着ます para la parte de arriba o el cuerpo entero (シャツ, セーター, きもの) y はきます para lo que va de la cintura para abajo (ズボン, スカート, くつ). セーター を 着て います = lleva un suéter; ズボン を はいて います = lleva pantalón. 着ます se lee きます, igual que 来ます (venir): el kanji los distingue.',
          examples: [
            {
              target: 'マリア さん は あかい セーター を 着て います。',
              base: 'María lleva un suéter rojo.',
            },
            {
              target: 'けんた さん は くろい ズボン を はいて います。',
              base: 'Kenta lleva un pantalón negro.',
            },
          ],
        },
        takeaways: [
          'Puedes decir qué ropa lleva alguien con 〜て います.',
          'Puedes elegir 着ます (arriba) o はきます (abajo y pies).',
        ],
        exercises: [
          ex.imageChoice('👖', 'ズボン', ['スカート', 'セーター', 'シャツ'], ['ja-zubon'], {
            id: 'ja.ex.dsrwudpgxxv1aa',
          }),
          ex.matchPairs(
            [
              ['セーター', 'suéter'],
              ['スカート', 'falda'],
              ['ズボン', 'pantalón'],
              ['はきます', 'ponerse (pantalón, zapatos)'],
            ],
            ['ja-seetaa', 'ja-sukaato', 'ja-zubon', 'ja-hakimasu'],
            { id: 'ja.ex.9vk5uhtspu4a68' },
          ),
          ex.fillBlank(
            'マリア さん は あかい セーター を ___ います。',
            'María lleva un suéter rojo.',
            '着て',
            ['はいて', '着ます', '着た'],
            ['ja-kimasu-ropa', 'ja-seetaa'],
            {
              id: 'ja.ex.o84pnbkz25zu6e',
              explanation:
                'Un suéter se lleva con 着ます, y el estado se dice con la forma て + います: 着て います.',
            },
          ),
          ex.fillBlank(
            'けんた さん は くろい ズボン を ___ います。',
            'Kenta lleva un pantalón negro.',
            'はいて',
            ['着て', 'はきます', 'はいた'],
            ['ja-hakimasu', 'ja-zubon'],
            {
              id: 'ja.ex.u08eixfa9oqst5',
              explanation: 'El pantalón se lleva con はきます: ズボン を はいて います.',
            },
          ),
          question(
            'ja.ex.2zu6lvx670pngg',
            PARTY,
            '¿Quién es la persona alta que lleva pantalón?',
            'Yui, una amiga de Haruto.',
            ['Ayaka, la hermana de Yui.', 'La hermana menor de Haruto.', 'Una profesora.'],
            ['ja-zubon', 'ja-hakimasu', 'ja-se'],
            'Haruto dice «あの ひと は ゆい さん です。わたし の ともだち です。».',
          ),
          question(
            'ja.ex.77qejbz89c98jk',
            PARTY,
            '¿Qué lleva puesto Ayaka?',
            'Un suéter rojo.',
            ['Un pantalón rojo.', 'Una falda roja.', 'Un suéter azul.'],
            ['ja-seetaa', 'ja-kimasu-ropa'],
            'Sofía pregunta por «あかい セーター を 着て いる ひと» y Haruto responde que es Ayaka.',
          ),
          ex.orderWords(
            'はると さん は しろい シャツ を 着て います',
            'Haruto lleva una camisa blanca.',
            ['ja-kimasu-ropa'],
            { id: 'ja.ex.fet4nfwyezs454' },
          ),
          ex.listenChoice(
            'あね は スカート を はいて います。',
            [
              'あね は ズボン を はいて います。',
              'あね は セーター を 着て います。',
              'あね は スカート を かいました。',
            ],
            ['ja-sukaato', 'ja-hakimasu'],
            { id: 'ja.ex.ft1gm5mr5s43vc' },
          ),
          ex.translateWrite(
            'Llevo un suéter azul.',
            'あおい セーター を 着て います。',
            ['ja-seetaa', 'ja-kimasu-ropa'],
            {
              id: 'ja.ex.ho41vbw7hk4jvb',
              acceptedAnswers: ['わたし は あおい セーター を 着て います。'],
            },
          ),
          ex.shortAnswer(
            'きょう は ズボン を はいて います か？',
            '¿Hoy llevas pantalón? (Responde que no, que llevas falda.)',
            'いいえ、スカート を はいて います。',
            ['いいえ、きょう は スカート を はいて います。', 'スカート を はいて います。'],
            ['ja-hakimasu', 'ja-sukaato'],
            { id: 'ja.ex.kyn0uqx4jt1ofo' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'めがね を かけて いる ひと',
        objective: 'Hablar de anteojos y sombreros, y reconocer a alguien por lo que lleva.',
        intro: {
          explanation:
            'Los anteojos se «cuelgan»: めがね を かけます; el sombrero o la gorra se «cubren»: ぼうし を かぶります. Como con la ropa, el estado es て います: めがね を かけて います. Para señalar a alguien, la frase va delante de ひと, con いる en lugar de います: めがね を かけて いる ひと = la persona que lleva anteojos.',
          examples: [
            {
              target: '山田 さん は めがね を かけて います。',
              base: 'El señor Yamada lleva anteojos.',
            },
            {
              target: 'ぼうし を かぶって いる ひと は あに です。',
              base: 'La persona que lleva sombrero es mi hermano mayor.',
            },
          ],
        },
        takeaways: [
          'Puedes decir que alguien lleva anteojos o sombrero con かけて / かぶって います.',
          'Puedes señalar a alguien con 〜て いる ひと.',
        ],
        exercises: [
          ex.translationChoice(
            'かぶります',
            'ponerse un sombrero',
            ['ponerse los anteojos', 'calzarse', 'adelgazar'],
            ['ja-kaburimasu'],
            { id: 'ja.ex.mahvr15hvx83bi' },
          ),
          ex.fillBlank(
            '山田 さん は めがね を ___ います。',
            'El señor Yamada lleva anteojos.',
            'かけて',
            ['かぶって', 'はいて', '着て'],
            ['ja-kakemasu'],
            {
              id: 'ja.ex.w3bgsxyho64ejk',
              skill: 'vocabulary',
              explanation: 'Los anteojos van con かけます: めがね を かけて います.',
            },
          ),
          ex.fillBlank(
            'こども は ぼうし を ___ います。',
            'El niño lleva una gorra.',
            'かぶって',
            ['かけて', 'はいて', '着て'],
            ['ja-kaburimasu'],
            {
              id: 'ja.ex.o9xliicwhmqc8b',
              skill: 'vocabulary',
              explanation: 'El sombrero o la gorra van con かぶります: ぼうし を かぶって います.',
            },
          ),
          ex.listenChoice(
            'めがね を かけて いる ひと は だれ です か？',
            [
              'ぼうし を かぶって いる ひと は だれ です か？',
              'めがね を かけて いる ひと は 山田 さん です。',
              'セーター を 着て いる ひと は だれ です か？',
            ],
            ['ja-kakemasu'],
            { id: 'ja.ex.m094rxkau2i90l' },
          ),
          ex.matchPairs(
            [
              ['めがね を かけます', 'ponerse los anteojos'],
              ['ぼうし を かぶります', 'ponerse un sombrero'],
              ['ズボン を はきます', 'ponerse un pantalón'],
              ['シャツ を 着ます', 'ponerse una camisa'],
            ],
            ['ja-kakemasu', 'ja-kaburimasu', 'ja-hakimasu', 'ja-kimasu-ropa'],
            { id: 'ja.ex.7ggxoiuwro5033' },
          ),
          question(
            'ja.ex.nual9c6tkcwz9s',
            MESSAGE,
            '¿Cómo es Ayaka?',
            'Alta y con el pelo corto.',
            ['Baja y con el pelo largo.', 'Alta y con el pelo largo.', 'Baja y con el pelo corto.'],
            ['ja-se', 'ja-kami'],
            'Ayaka escribe «せ が たかくて、かみ が みじかい です。».',
          ),
          question(
            'ja.ex.04lfd0z45ouwu8',
            MESSAGE,
            '¿Qué va a llevar puesto Ayaka?',
            'Un sombrero azul, un suéter blanco y anteojos negros.',
            [
              'Un sombrero blanco, un suéter azul y anteojos negros.',
              'Un sombrero negro, un suéter blanco y anteojos azules.',
              'Un kimono y un sombrero azul.',
            ],
            ['ja-kaburimasu', 'ja-kakemasu', 'ja-seetaa', 'ja-kimasu-ropa'],
            'Escribe «くろい めがね を かけて います» y «あおい ぼうし を かぶって、しろい セーター を 着て います».',
          ),
          ex.orderWords(
            'ぼうし を かぶって いる ひと が あに です',
            'La persona que lleva sombrero es mi hermano mayor.',
            ['ja-kaburimasu'],
            { id: 'ja.ex.e9pqcugkxtamgz' },
          ),
          ex.translateWrite('Llevo anteojos.', 'めがね を かけて います。', ['ja-kakemasu'], {
            id: 'ja.ex.s6il4752cayrzh',
            acceptedAnswers: ['わたし は めがね を かけて います。'],
          }),
          ex.shortAnswer(
            'めがね を かけて いる ひと は だれ です か？',
            '¿Quién es la persona que lleva anteojos? (Responde que es el señor Yamada.)',
            '山田 さん です。',
            ['めがね を かけて いる ひと は 山田 さん です。'],
            ['ja-kakemasu'],
            { id: 'ja.ex.224n2dpgh47vbj' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'かみ が ながい ひと',
        objective: 'Describir y reconocer a una persona combinando todo lo de la unidad.',
        intro: {
          explanation:
            'やせます es «adelgazar»; como estado, やせて います = es delgado (やせました = adelgazó). Para identificar a alguien, cualquier descripción puede ir delante de ひと: かみ が ながい ひと (la persona de pelo largo), せ が たかい ひと (la persona alta). Así se pregunta: かみ が ながい ひと は だれ です か？',
          examples: [
            {
              target: 'かみ が ながい ひと は わたし の あね です。',
              base: 'La persona de pelo largo es mi hermana mayor.',
            },
            {
              target: 'あに は せ が たかくて やせて います。',
              base: 'Mi hermano mayor es alto y delgado.',
            },
          ],
        },
        takeaways: [
          'Puedes decir que alguien es delgado con やせて います.',
          'Puedes identificar a alguien con una descripción delante de ひと.',
        ],
        exercises: [
          ex.translationChoice(
            'やせます',
            'adelgazar',
            ['engordar', 'cansarse', 'dormir'],
            ['ja-yasemasu'],
            { id: 'ja.ex.lb3zc0iwlboyx0' },
          ),
          ex.fillBlank(
            'あに は せ が たかくて ___ います。',
            'Mi hermano mayor es alto y delgado.',
            'やせて',
            ['やせます', 'やせた', 'わかくて'],
            ['ja-yasemasu'],
            {
              id: 'ja.ex.kchunvr1ya9r2b',
              explanation: '«Es delgado» es un estado: やせて います (forma て + います).',
            },
          ),
          ex.listenChoice(
            'かみ が ながい ひと は わたし の あね です。',
            [
              'かみ が みじかい ひと は わたし の あね です。',
              'かみ が ながい ひと は わたし の はは です。',
              'め が 大きい ひと は わたし の あね です。',
            ],
            ['ja-kami', 'ja-me'],
            { id: 'ja.ex.n09d2kvxjlyx06' },
          ),
          question(
            'ja.ex.4h8tsgrwu2yq46',
            SHASHIN,
            '¿Quién es la persona de la foto que lleva anteojos?',
            'El papá de Nakamura.',
            ['El hermano mayor de Nakamura.', 'Nakamura.', 'Un amigo de Nakamura.'],
            ['ja-kakemasu'],
            'Diego pregunta por «めがね を かけて いる ひと» y Nakamura responde «その ひと は ちち です».',
          ),
          question(
            'ja.ex.gf9ygxgjaj8ipc',
            SHASHIN,
            '¿Qué dice Nakamura de su papá?',
            'Que adelgazó: está más delgado que antes.',
            ['Que es más alto que antes.', 'Que es muy viejo.', 'Que engordó.'],
            ['ja-yasemasu', 'ja-wakai'],
            'Nakamura dice «ちち は まえ より やせました»; Diego comenta que se ve joven (わかい).',
          ),
          ex.orderWords(
            'かみ が ながい ひと は だれ です か',
            '¿Quién es la persona de pelo largo?',
            ['ja-kami'],
            { id: 'ja.ex.d632cotaa047ll' },
          ),
          ex.fillBlank(
            'ゆい さん は ___ が 大きくて、かみ が ながい です。',
            'Yui tiene los ojos grandes y el pelo largo.',
            'め',
            ['て', 'せ', 'あし'],
            ['ja-me', 'ja-kami'],
            {
              id: 'ja.ex.n9n0ih8bnvireb',
              skill: 'vocabulary',
              explanation: 'め = ojos; て = mano; あし = pie, pierna; せ = estatura.',
            },
          ),
          ex.listenChoice(
            'ちち は まえ より やせました。',
            [
              'ちち は まえ より わかい です。',
              'はは は まえ より やせました。',
              'ちち は とても やせて います。',
            ],
            ['ja-yasemasu'],
            { id: 'ja.ex.yuubliohsixpkv' },
          ),
          ex.translateWrite(
            'La persona que lleva sombrero es mi papá.',
            'ぼうし を かぶって いる ひと は ちち です。',
            ['ja-kaburimasu'],
            { id: 'ja.ex.u0qpgzv7xygrzu' },
          ),
          ex.shortAnswer(
            'ともだち は どんな ひと です か？',
            '¿Cómo es tu amigo? (Responde que es alto y tiene el pelo corto.)',
            'せ が たかくて、かみ が みじかい です。',
            [
              'せ が たかくて かみ が みじかい ひと です。',
              'ともだち は せ が たかくて、かみ が みじかい です。',
            ],
            ['ja-se', 'ja-kami'],
            { id: 'ja.ex.gbhjp0pln8r2l2' },
          ),
        ],
      },
    ],
  },
};
