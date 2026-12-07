import type { JaUnitDef } from '../../ja-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A2 U11 «Regalos y favores» (docs/JA_A1_A2.md): dar y recibir con あげます (yo u otro → otra
 * persona), もらいます (recibir: persona + に) y くれます (alguien → a mí o a los míos); los mismos
 * verbos con la forma て para los favores (おしえて あげます, とって もらいます, つくって くれます);
 * prestar, pedir prestado y devolver (かします, かります, かえします). Cultura: おめでとう, おれい,
 * おみやげ y おかえし (el regalo de vuelta), decir que no con cortesía (ちょっと…).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const TANJOUBI = dialogue(
  'ja.stim.a2-u11-tanjoubi',
  'Sakura le da un regalo de cumpleaños a María.',
  [
    ['さくら', 'マリア さん、 たんじょうび おめでとう！ これ、 プレゼント です。'],
    ['マリア', 'ありがとう ございます！ とても うれしい です。 あけて も いい です か？'],
    ['さくら', 'はい、 あけて ください。 ケーキ と はな です。 ケーキ は わたし が つくりました。'],
    ['マリア', 'ほんとう です か？ いっしょに 食べましょう！'],
    ['さくら', 'はな は けんた さん が かって くれました。'],
    ['マリア', 'そう です か。 けんた さん に も おれい の メール を おくります。'],
  ],
);

const OMIYAGE = reading(
  'ja.stim.a2-u11-omiyage',
  'description',
  'Un texto breve sobre los regalos en Japón.',
  [
    '日本 で は りょこう に 行ったら、 おみやげ を かいます。',
    'しごと の ひと と ともだち に おかし を あげます。',
    'プレゼント を もらったら、 おかえし を します。',
    'おかえし に は、 たかくない おかし を あげます。',
    'クリスマス に は、 かぞく で ケーキ を 食べます。',
  ],
  { title: 'おみやげ と おかえし' },
);

const KASA = dialogue('ja.stim.a2-u11-kasa', 'Llueve y Kenta no tiene paraguas.', [
  ['けんた', 'あめ が ふって います ね。 かさ が ありません。'],
  ['ゆい', 'わたし の かさ を かしましょう か？ ふたつ あります から。'],
  ['けんた', 'いい です か？ ありがとう ございます。 あした かえします。'],
  ['ゆい', 'はい。 あした は いそがしい ので、 らいしゅう で いい です よ。'],
  ['けんた', 'じゃあ、 らいしゅう かえします。 ほんとうに ありがとう ございます。'],
]);

export const JA_A2_U11: JaUnitDef = {
  names: ['さくら', 'マリア', 'けんた', 'ゆい'],
  support: ['おかえし', 'ほんとうに'],
  readings: {},
  unit: {
    position: 11,
    title: 'Regalos y favores',
    titleEn: 'プレゼントを もらいました',
    description:
      'Dar, recibir y regalar (あげます, もらいます, くれます), hacer y pedir favores con la forma て, prestar y devolver cosas, y felicitar y agradecer como en Japón.',
    emoji: '🎁',
    objective:
      'Puedes contar quién le dio qué a quién, agradecer un favor, pedir algo prestado y felicitar a alguien.',
    grammar: {
      title: 'あげます · もらいます · くれます (y con la forma て)',
      explanation:
        'Los tres significan «dar / recibir», pero cambian según la dirección. あげます: yo (u otra persona) le doy algo a otro: わたし は さくら さん に はな を あげました. もらいます: el que recibe es el sujeto y quien da lleva に: さくら さん に ケーキ を もらいました. くれます: alguien me da a mí (o a alguien de mi familia o grupo): さくら さん が ケーキ を くれました. Nunca se usa あげます hacia mí. Con la forma て hablan de favores: おしえて あげます (le enseño), おしえて もらいます (alguien me enseña, porque se lo pedí), おしえて くれます (alguien me enseña).',
      examples: [
        { target: 'わたし は さくら さん に はな を あげました。', base: 'Le regalé flores a Sakura.' },
        { target: 'さくら さん に ケーキ を もらいました。', base: 'Recibí una torta de Sakura.' },
        { target: 'さくら さん が ケーキ を つくって くれました。', base: 'Sakura me hizo una torta.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A2 nuevo (U11). Sin revisión nativa: revisar la explicación de la dirección de あげます / もらいます / くれます y de て あげます (decírselo a la cara puede sonar a «te hice un favor»), «はな は けんた さん が かって くれました» dicho por Sakura, «おれい に おかし を あげます» entre amigos, el texto sobre おみやげ y おかえし (おかえし no muy cara) y el rechazo cortés «あした は ちょっと…». «クリスマス» con ケーキ en familia como costumbre japonesa.',
    },
    words: [
      w(
        'ja-agemasu',
        'あげます',
        'agemasu',
        'dar, regalar',
        'わたし は ともだち に はな を あげました。',
        'Le regalé flores a mi amigo.',
        ['verb-ichidan'],
        { acceptedTranslations: ['regalar', 'dar'] },
      ),
      w(
        'ja-moraimasu',
        'もらいます',
        'moraimasu',
        'recibir',
        'ちち に とけい を もらいました。',
        'Recibí un reloj de mi padre.',
        ['verb-godan'],
      ),
      w(
        'ja-kuremasu',
        'くれます',
        'kuremasu',
        'darme',
        'ともだち が わたし に おかし を くれました。',
        'Un amigo me regaló dulces.',
        ['verb-ichidan'],
        { acceptedTranslations: ['regalarme'] },
      ),
      w(
        'ja-purezento',
        'プレゼント',
        'purezento',
        'regalo',
        'たんじょうび に プレゼント を もらいました。',
        'Recibí un regalo de cumpleaños.',
        [],
        { emoji: '🎁', acceptedTranslations: ['presente'] },
      ),
      w(
        'ja-hana',
        'はな',
        'hana',
        'flor',
        'はは に はな を あげます。',
        'Le regalo flores a mi madre.',
        [],
        { emoji: '🌸', acceptedTranslations: ['flores'] },
      ),
      w(
        'ja-okashi',
        'おかし',
        'okashi',
        'dulces, golosinas',
        'こども は おかし が すき です。',
        'A los niños les gustan los dulces.',
        [],
        { emoji: '🍬', acceptedTranslations: ['dulces', 'golosinas'] },
      ),
      w(
        'ja-keeki',
        'ケーキ',
        'kēki',
        'torta',
        'たんじょうび に ケーキ を 食べました。',
        'Comí torta en mi cumpleaños.',
        [],
        { emoji: '🎂', acceptedTranslations: ['pastel', 'tarta', 'pastel (torta)'] },
      ),
      w(
        'ja-kashimasu',
        'かします',
        'kashimasu',
        'prestar',
        'ともだち に 本 を かしました。',
        'Le presté un libro a un amigo.',
        ['verb-godan'],
      ),
      w(
        'ja-karimasu',
        'かります',
        'karimasu',
        'pedir prestado',
        'としょかん で 本 を かりました。',
        'Saqué un libro prestado de la biblioteca.',
        ['verb-ichidan'],
        { acceptedTranslations: ['tomar prestado'] },
      ),
      w(
        'ja-kaeshimasu',
        'かえします',
        'kaeshimasu',
        'devolver',
        'あした 本 を かえします。',
        'Mañana devuelvo el libro.',
        ['verb-godan'],
      ),
      w(
        'ja-okurimasu',
        'おくります',
        'okurimasu',
        'enviar',
        'はは に メール を おくりました。',
        'Le envié un mail a mi madre.',
        ['verb-godan'],
        { emoji: '📨', acceptedTranslations: ['mandar'] },
      ),
      w(
        'ja-ureshii',
        'うれしい',
        'ureshii',
        'contento, feliz',
        'プレゼント を もらって、 とても うれしい です。',
        'Recibí un regalo y estoy muy contento.',
        ['i-adjective'],
        { emoji: '😊', acceptedTranslations: ['contento', 'feliz', 'alegre'] },
      ),
      w(
        'ja-orei',
        'おれい',
        'orei',
        'agradecimiento',
        'おれい の てがみ を かきました。',
        'Escribí una carta de agradecimiento.',
        [],
        { acceptedTranslations: ['agradecimientos'] },
      ),
      w(
        'ja-kurisumasu',
        'クリスマス',
        'kurisumasu',
        'Navidad',
        '日本 で は クリスマス に ケーキ を 食べます。',
        'En Japón se come torta en Navidad.',
        [],
        { emoji: '🎄' },
      ),
      w(
        'ja-omedetou',
        'おめでとう',
        'omedetō',
        '¡felicidades!',
        'たんじょうび おめでとう！',
        '¡Feliz cumpleaños!',
        ['expression'],
        { emoji: '🎉', acceptedTranslations: ['¡felicitaciones!'] },
      ),
      w(
        'ja-dareka',
        'だれか',
        'dareka',
        'alguien',
        'だれか ペン を かして ください。',
        'Que alguien me preste un bolígrafo, por favor.',
        [],
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'あげます',
        objective: 'Decir qué le regalas a alguien con あげます.',
        intro: {
          explanation:
            'あげます es «dar, regalar» hacia otra persona: el que da lleva は (o が), el que recibe lleva に y la cosa, を: わたし は はは に はな を あげます. Sirve para «yo le doy» y para «alguien le da a otro», pero nunca para «me dan a mí» (eso es くれます, en la próxima lección).',
          examples: [
            { target: 'わたし は はは に はな を あげます。', base: 'Le regalo flores a mi madre.' },
            {
              target: 'けんた さん は ゆい さん に おかし を あげました。',
              base: 'Kenta le regaló dulces a Yui.',
            },
          ],
        },
        takeaways: [
          'Puedes decir qué le regalas a alguien con に y あげます.',
          'Puedes nombrar regalos: プレゼント, はな, おかし.',
        ],
        exercises: [
          ex.imageChoice('🎁', 'プレゼント', ['はな', 'おかし', 'とけい'], ['ja-purezento'], {
            id: 'ja.ex.pc65qcaaemop6y',
          }),
          ex.imageChoice('🌸', 'はな', ['おかし', 'かさ', 'ねこ'], ['ja-hana'], { id: 'ja.ex.87i887et74smta' }),
          ex.translationChoice(
            'あげます',
            'dar, regalar',
            ['recibir', 'prestar', 'enviar'],
            ['ja-agemasu'],
            { id: 'ja.ex.rx8a9v477llw2j' },
          ),
          ex.listenChoice(
            'わたし は はは に はな を あげました。',
            [
              'わたし は ちち に はな を あげました。',
              'わたし は はは に おかし を あげました。',
              'わたし は はは に はな を かいました。',
            ],
            ['ja-agemasu', 'ja-hana'],
            { id: 'ja.ex.y9bqj5z35jx9jn' },
          ),
          ex.fillBlank(
            'わたし は ともだち ___ おかし を あげました。',
            'Le regalé dulces a mi amigo.',
            'に',
            ['を', 'で', 'が'],
            ['ja-agemasu', 'ja-okashi'],
            {
              id: 'ja.ex.6rkw6jhujftw7u',
              explanation: 'La persona que recibe lleva に: ともだち に あげます.',
            },
          ),
          ex.matchPairs(
            [
              ['あげます', 'dar, regalar'],
              ['プレゼント', 'regalo'],
              ['はな', 'flor'],
              ['おかし', 'dulces, golosinas'],
            ],
            ['ja-agemasu', 'ja-purezento', 'ja-hana', 'ja-okashi'],
            { id: 'ja.ex.poi29m5nkj082j' },
          ),
          ex.fillBlank(
            'こども は あまい ___ が すき です。',
            'A los niños les gustan los dulces.',
            'おかし',
            ['はな', 'プレゼント', 'やさい'],
            ['ja-okashi'],
            { id: 'ja.ex.xcpioq62v18zod', skill: 'vocabulary' },
          ),
          ex.orderWords(
            'けんた さん は ゆい さん に はな を あげました',
            'Kenta le regaló flores a Yui.',
            ['ja-agemasu', 'ja-hana'],
            { id: 'ja.ex.lcbkm3cwihfesi' },
          ),
          ex.translateWrite(
            'Le regalé un libro a mi amigo.',
            'わたし は ともだち に 本 を あげました。',
            ['ja-agemasu'],
            { id: 'ja.ex.1e9jdjd0ke1l0i', acceptedAnswers: ['ともだち に 本 を あげました。'] },
          ),
          ex.shortAnswer(
            'おかあさん の たんじょうび に はな を あげます か？',
            '¿Le vas a regalar flores a tu madre por su cumpleaños? (Responde que sí, que le regalas flores.)',
            'はい、 はは に はな を あげます。',
            ['はい、 あげます。', 'はい、 はな を あげます。'],
            ['ja-agemasu', 'ja-hana'],
            { id: 'ja.ex.owhb7m4twteaf9' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'もらいます y くれます',
        objective: 'Contar qué recibiste y quién te lo dio.',
        intro: {
          explanation:
            'もらいます es «recibir»: el que recibe es el sujeto y quien da lleva に (o から): ちち に とけい を もらいました. くれます es «darme»: alguien me da algo a mí (o a alguien de mi familia): ちち が とけい を くれました. Las dos frases cuentan lo mismo desde dos lados. Hacia mí nunca se usa あげます.',
          examples: [
            { target: 'ちち に とけい を もらいました。', base: 'Recibí un reloj de mi padre.' },
            { target: 'ちち が とけい を くれました。', base: 'Mi padre me regaló un reloj.' },
          ],
        },
        takeaways: [
          'Puedes decir qué recibiste con もらいます.',
          'Puedes decir quién te dio algo con くれます.',
        ],
        exercises: [
          ex.translationChoice(
            'もらいます',
            'recibir',
            ['dar, regalar', 'prestar', 'devolver'],
            ['ja-moraimasu'],
            { id: 'ja.ex.uex39pp6zad1gw' },
          ),
          ex.translationChoice(
            'くれます',
            'darme',
            ['recibir', 'pedir prestado', 'enviar'],
            ['ja-kuremasu'],
            { id: 'ja.ex.93g9hk8fi5cssy' },
          ),
          ex.imageChoice('🎄', 'クリスマス', ['たんじょうび', 'パーティー', 'おまつり'], ['ja-kurisumasu'], {
            id: 'ja.ex.ge3ous11cy6pig',
          }),
          ex.listenChoice(
            'クリスマス に ちち が とけい を くれました。',
            [
              'クリスマス に ちち に とけい を もらいました。',
              'たんじょうび に ちち が とけい を くれました。',
              'クリスマス に ちち が かばん を くれました。',
            ],
            ['ja-kuremasu', 'ja-kurisumasu'],
            { id: 'ja.ex.60j27mqdbj6dk4' },
          ),
          ex.fillBlank(
            'ともだち が わたし に おかし を ___。',
            'Un amigo me regaló dulces.',
            'くれました',
            ['あげました', 'もらいました', 'かいました'],
            ['ja-kuremasu'],
            {
              id: 'ja.ex.gie9wxyqllw6gp',
              explanation:
                'Cuando alguien me da algo a mí, se usa くれます: ともだち が くれました. あげます va hacia otra persona y もらいます se dice desde el que recibe.',
            },
          ),
          ex.fillBlank(
            'わたし は さくら さん ___ プレゼント を もらいました。',
            'Recibí un regalo de Sakura.',
            'に',
            ['を', 'へ', 'で'],
            ['ja-moraimasu'],
            {
              id: 'ja.ex.njug4o7zmmje0z',
              explanation: 'Con もらいます, la persona que da lleva に (o から): さくら さん に もらいました.',
            },
          ),
          ex.fillBlank(
            'プレゼント を もらって、 とても ___ です。',
            'Recibí un regalo y estoy muy contento.',
            'うれしい',
            ['いたい', 'さむい', 'むずかしい'],
            ['ja-ureshii'],
            { id: 'ja.ex.j0yyhz43as8d8r', skill: 'vocabulary' },
          ),
          ex.matchPairs(
            [
              ['もらいます', 'recibir'],
              ['くれます', 'darme'],
              ['うれしい', 'contento, feliz'],
              ['クリスマス', 'Navidad'],
            ],
            ['ja-moraimasu', 'ja-kuremasu', 'ja-ureshii', 'ja-kurisumasu'],
            { id: 'ja.ex.rha26b0nmqmuce' },
          ),
          ex.translateWrite(
            'Recibí flores de mi madre.',
            'はは に はな を もらいました。',
            ['ja-moraimasu', 'ja-hana'],
            {
              id: 'ja.ex.cylc8hh2n59skn',
              acceptedAnswers: ['はは から はな を もらいました。', 'わたし は はは に はな を もらいました。'],
            },
          ),
          ex.shortAnswer(
            'クリスマス に プレゼント を もらいました か？',
            '¿Recibiste regalos en Navidad? (Responde que sí, que tu padre te regaló un reloj.)',
            'はい、 ちち が とけい を くれました。',
            [
              'ちち が とけい を くれました。',
              'はい、 ちち に とけい を もらいました。',
              'ちち に とけい を もらいました。',
            ],
            ['ja-kuremasu', 'ja-moraimasu'],
            { id: 'ja.ex.hmvd2qo55ppuoz' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'つくって くれました',
        objective: 'Hablar de favores con て あげます, て もらいます y て くれます.',
        intro: {
          explanation:
            'Con la forma て, あげます, もらいます y くれます hablan de favores, con la misma dirección: いもうと に 日本語 を おしえて あげました (le enseñé japonés a mi hermana); ともだち に しゃしん を とって もらいました (le pedí a un amigo que me sacara una foto); はは が ケーキ を つくって くれました (mi madre me hizo una torta). Ojo: decirle a alguien «て あげます» a la cara puede sonar a «te hago el favor»; con くれます y もらいます, en cambio, muestras agradecimiento.',
          examples: [
            {
              target: 'さくら さん が ケーキ を つくって くれました。',
              base: 'Sakura me hizo una torta.',
            },
            {
              target: 'ともだち に しゃしん を とって もらいました。',
              base: 'Un amigo me sacó una foto (se lo pedí).',
            },
          ],
        },
        takeaways: [
          'Puedes agradecer un favor con forma て + くれました.',
          'Puedes contar favores con て あげます y て もらいます.',
        ],
        exercises: [
          ex.imageChoice('🎂', 'ケーキ', ['おかし', 'パン', 'はな'], ['ja-keeki'], { id: 'ja.ex.kd92cg1vdhhdn9' }),
          ex.translationChoice(
            'おくります',
            'enviar',
            ['recibir', 'devolver', 'regalar'],
            ['ja-okurimasu'],
            { id: 'ja.ex.qj7u4y0es31xm9' },
          ),
          ex.listenChoice(
            'さくら さん が ケーキ を つくって くれました。',
            [
              'さくら さん に ケーキ を つくって あげました。',
              'さくら さん が ケーキ を かって くれました。',
              'さくら さん が パン を つくって くれました。',
            ],
            ['ja-kuremasu', 'ja-keeki'],
            { id: 'ja.ex.y1ql0xj167d7uk' },
          ),
          ex.fillBlank(
            'はは が ケーキ を つくって ___。',
            'Mi madre me hizo una torta.',
            'くれました',
            ['あげました', 'もらいました', 'おくりました'],
            ['ja-kuremasu', 'ja-keeki'],
            {
              id: 'ja.ex.2y3ce3ztkdcted',
              explanation: 'Alguien hace algo por mí: forma て + くれます (つくって くれました).',
            },
          ),
          ex.fillBlank(
            'ともだち に しゃしん を とって ___。',
            'Le pedí a un amigo que me sacara una foto (y me la sacó).',
            'もらいました',
            ['くれました', 'あげました', 'ききました'],
            ['ja-moraimasu'],
            {
              id: 'ja.ex.i5k8oozka6f66t',
              explanation:
                'Persona + に + forma て + もらいます: recibo el favor de esa persona (ともだち に とって もらいました).',
            },
          ),
          ex.fillBlank(
            'わたし は いもうと に 日本語 を おしえて ___。',
            'Le enseñé japonés a mi hermana menor.',
            'あげました',
            ['くれました', 'もらいました', 'ききました'],
            ['ja-agemasu'],
            {
              id: 'ja.ex.toie4af81q8sxz',
              explanation: 'Yo hago el favor a otra persona: forma て + あげます.',
            },
          ),
          ex.matchPairs(
            [
              ['つくって くれました', 'me lo hizo'],
              ['おしえて あげました', 'le enseñé'],
              ['とって もらいました', 'me la sacó (se lo pedí)'],
              ['おくります', 'enviar'],
            ],
            ['ja-kuremasu', 'ja-agemasu', 'ja-moraimasu', 'ja-okurimasu'],
            { id: 'ja.ex.5bodc8p2p3v6vp' },
          ),
          ex.orderWords('はは に メール を おくりました', 'Le envié un mail a mi madre.', ['ja-okurimasu'], {
            id: 'ja.ex.ljmsvepofvz3y4',
          }),
          ex.translateWrite(
            'Mi amigo me enseñó japonés.',
            'ともだち が 日本語 を おしえて くれました。',
            ['ja-kuremasu'],
            {
              id: 'ja.ex.6z0cwfzx5nwtyf',
              acceptedAnswers: [
                'ともだち は 日本語 を おしえて くれました。',
                'ともだち に 日本語 を おしえて もらいました。',
              ],
            },
          ),
          ex.shortAnswer(
            'たんじょうび に だれ が ケーキ を つくって くれました か？',
            '¿Quién te hizo la torta de cumpleaños? (Responde: me la hizo mi madre.)',
            'はは が つくって くれました。',
            ['はは が ケーキ を つくって くれました。', 'はは です。', 'はは に つくって もらいました。'],
            ['ja-kuremasu', 'ja-keeki'],
            { id: 'ja.ex.5hylg8ldciz9u2' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'かして ください',
        objective: 'Prestar, pedir prestado y devolver.',
        intro: {
          explanation:
            'かします es «prestar» (lo doy por un tiempo): ともだち に 本 を かします. かります es «pedir prestado, tomar prestado»: ともだち に 本 を かります, としょかん で 本 を かります. かえします es «devolver». Para pedir algo: かして ください (préstame, por favor). だれか es «alguien»: だれか かさ を かして ください.',
          examples: [
            { target: 'ペン を かして ください。', base: 'Préstame un bolígrafo, por favor.' },
            { target: 'としょかん で 本 を かりました。', base: 'Saqué un libro prestado de la biblioteca.' },
          ],
        },
        takeaways: [
          'Puedes pedir algo prestado con かして ください.',
          'Puedes decir cuándo devuelves algo con かえします.',
        ],
        exercises: [
          ex.translationChoice(
            'かします',
            'prestar',
            ['pedir prestado', 'devolver', 'enviar'],
            ['ja-kashimasu'],
            { id: 'ja.ex.coddwn2gd5mb1g' },
          ),
          ex.translationChoice(
            'かります',
            'pedir prestado',
            ['prestar', 'devolver', 'recibir'],
            ['ja-karimasu'],
            { id: 'ja.ex.99q2gd7obv4yx7' },
          ),
          ex.matchPairs(
            [
              ['かします', 'prestar'],
              ['かります', 'pedir prestado'],
              ['かえします', 'devolver'],
              ['だれか', 'alguien'],
            ],
            ['ja-kashimasu', 'ja-karimasu', 'ja-kaeshimasu', 'ja-dareka'],
            { id: 'ja.ex.frbv3ytjoqugrf' },
          ),
          ex.listenChoice(
            'あした 本 を かえします。',
            ['きのう 本 を かえしました。', 'あした 本 を かります。', 'あした 本 を かします。'],
            ['ja-kaeshimasu', 'ja-karimasu', 'ja-kashimasu'],
            { id: 'ja.ex.cq14jb06apj77m' },
          ),
          ex.fillBlank(
            'すみません、 ペン を ___ ください。',
            'Disculpa, préstame un bolígrafo, por favor.',
            'かして',
            ['かりて', 'かえして', 'かします'],
            ['ja-kashimasu'],
            {
              id: 'ja.ex.qtu9ze147tkh5z',
              explanation:
                'Para pedir que te presten algo: かして ください (forma て de かします). かりて ください sería «pídelo prestado».',
            },
          ),
          ex.fillBlank(
            'としょかん で 本 を ___。',
            'Saqué un libro prestado de la biblioteca.',
            'かりました',
            ['かしました', 'おくりました', 'あげました'],
            ['ja-karimasu'],
            {
              id: 'ja.ex.bcskqt0tcdl09i',
              explanation: 'En la biblioteca tú tomas el libro prestado: かります.',
            },
          ),
          question(
            'ja.ex.13596ul2fp8lxa',
            KASA,
            '¿Qué le presta Yui a Kenta?',
            'Un paraguas.',
            ['Un libro.', 'Un celular.', 'Dinero.'],
            ['ja-kashimasu'],
            'Kenta no tiene paraguas y Yui le ofrece el suyo: «わたし の かさ を かしましょう か？».',
          ),
          question(
            'ja.ex.xfszdy6m7m3q6g',
            KASA,
            '¿Cuándo va a devolverlo Kenta?',
            'La semana que viene.',
            ['Mañana.', 'Hoy a la noche.', 'El fin de semana.'],
            ['ja-kaeshimasu'],
            'Kenta quería devolverlo mañana, pero Yui está ocupada y le dice «らいしゅう で いい です よ»; él responde «らいしゅう かえします».',
          ),
          ex.translateWrite(
            'Que alguien me preste un paraguas, por favor.',
            'だれか かさ を かして ください。',
            ['ja-dareka', 'ja-kashimasu'],
            { id: 'ja.ex.7rfl4dnzvokkbu' },
          ),
          ex.shortAnswer(
            'この 本 を あした かえします か？',
            '¿Devuelves este libro mañana? (Responde que sí, que lo devuelves mañana.)',
            'はい、 あした かえします。',
            ['はい、 かえします。', 'あした かえします。'],
            ['ja-kaeshimasu'],
            { id: 'ja.ex.mjmzjw05j57196' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'おめでとう！',
        objective: 'Felicitar, agradecer y entender cómo se regala en Japón.',
        intro: {
          explanation:
            'Para felicitar: おめでとう (con ございます, más cortés): たんじょうび おめでとう ございます. Al recibir un regalo, en Japón es común dar una おかえし (un regalo de vuelta, más sencillo) o hacer una おれい (un agradecimiento: unas palabras, un mensaje o un detalle). Al volver de un viaje se llevan おみやげ, casi siempre dulces, para la familia y los compañeros. Y para decir que no con cortesía, no se dice いいえ de golpe: se deja la frase sin terminar, すみません、 あした は ちょっと…',
          examples: [
            { target: 'たんじょうび おめでとう ございます！', base: '¡Feliz cumpleaños!' },
            { target: 'おれい に おかし を あげました。', base: 'Le di dulces para agradecerle.' },
          ],
        },
        takeaways: [
          'Puedes felicitar a alguien con おめでとう.',
          'Puedes agradecer un regalo y decir que no con cortesía.',
        ],
        exercises: [
          ex.translationChoice(
            'おめでとう',
            '¡felicidades!',
            ['¡gracias!', '¡disculpe!', '¡hasta luego!'],
            ['ja-omedetou'],
            { id: 'ja.ex.55nnyroe3n9wkz' },
          ),
          question(
            'ja.ex.d8r3g8p84uzzy3',
            TANJOUBI,
            '¿Quién hizo la torta?',
            'Sakura.',
            ['María.', 'Kenta.', 'La compraron en una tienda.'],
            ['ja-keeki'],
            'Sakura dice «ケーキ は わたし が つくりました».',
          ),
          question(
            'ja.ex.jnt3vwxeox9ljh',
            TANJOUBI,
            '¿Qué va a hacer María?',
            'Mandarle a Kenta un mensaje para agradecerle.',
            ['Comprarle flores a Kenta.', 'Devolverle el regalo a Sakura.', 'Hacerle una torta a Kenta.'],
            ['ja-orei', 'ja-okurimasu'],
            'Kenta compró las flores, y María dice «けんた さん に も おれい の メール を おくります».',
          ),
          ex.listenChoice(
            'たんじょうび おめでとう ございます！',
            ['けっこん おめでとう ございます！', 'たんじょうび に ケーキ を もらいました。', 'ありがとう ございます！'],
            ['ja-omedetou'],
            { id: 'ja.ex.0aw243509fdru8' },
          ),
          question(
            'ja.ex.xs9f8n64vepl1p',
            OMIYAGE,
            'Según el texto, ¿qué hacen en Japón al ir de viaje?',
            'Compran recuerdos y les regalan dulces a los compañeros y amigos.',
            [
              'Les mandan fotos a sus amigos.',
              'Les piden dinero prestado a sus amigos.',
              'Les regalan flores a sus padres.',
            ],
            ['ja-agemasu', 'ja-okashi'],
            'El texto dice que al viajar compran おみやげ y les dan おかし a los compañeros de trabajo y a los amigos.',
          ),
          question(
            'ja.ex.9timfrowncku3h',
            OMIYAGE,
            '¿Qué se hace al recibir un regalo?',
            'Se da un regalo de vuelta que no sea caro.',
            ['Se devuelve el regalo.', 'Se come una torta en familia.', 'Se manda una carta larga.'],
            ['ja-moraimasu'],
            'Dice «プレゼント を もらったら、 おかえし を します» y que la おかえし son dulces no muy caros (たかくない おかし). La torta en familia es en Navidad.',
          ),
          ex.fillBlank(
            'いっしょに 行きません か？ — すみません、 あした は ___…',
            '¿Vamos juntos? — Lo siento, mañana es un poco…',
            'ちょっと',
            ['とても', 'よく', 'いつも'],
            ['ja-chotto'],
            {
              id: 'ja.ex.78rm7cdu41j83c',
              explanation:
                'Para decir que no con cortesía, se deja la frase sin terminar: あした は ちょっと… (mañana es un poco…). El otro entiende que no puedes.',
            },
          ),
          ex.fillBlank(
            'おれい ___ おかし を あげました。',
            'Le di dulces como agradecimiento.',
            'に',
            ['を', 'が', 'で'],
            ['ja-orei'],
            {
              id: 'ja.ex.x4ong2pe1766fl',
              explanation: 'おれい に = «como agradecimiento, para agradecer».',
            },
          ),
          ex.translateWrite('¡Feliz cumpleaños!', 'たんじょうび おめでとう ございます！', ['ja-omedetou'], {
            id: 'ja.ex.d3pq25l2ams6zz',
            acceptedAnswers: ['たんじょうび おめでとう！'],
          }),
          ex.shortAnswer(
            'これ、 プレゼント です。',
            'Toma, es un regalo. (Responde: ¡Muchas gracias! Estoy muy contento.)',
            'ありがとう ございます！ とても うれしい です。',
            ['ありがとう ございます。 うれしい です。', 'ありがとう ございます！ うれしい です。'],
            ['ja-ureshii'],
            { id: 'ja.ex.cxb9d2exf2sqvd' },
          ),
        ],
      },
    ],
  },
};
