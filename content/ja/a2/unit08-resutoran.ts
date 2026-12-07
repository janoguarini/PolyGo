import type { JaUnitDef } from '../../ja-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A2 U8 «En el restaurante» (docs/JA_A1_A2.md): pedir con 〜を おねがいします y 〜を ください,
 * contar cosas con ひとつ, ふたつ, みっつ (y no confundirlas con ひとり, ふたり), elegir con 〜に します
 * (ていしょく に します), picante y dulce, y pagar: おかいけい, カード で, げんきん で, べつべつに.
 * Cultura: las muestras de comida (サンプル) en la vidriera, comer con はし, いただきます y
 * ごちそうさま でした, en Japón no se deja propina y pagar por separado se pide con べつべつに.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const CHUUMON = dialogue(
  'ja.stim.a2-u8-chuumon',
  'Carlos y Yui entran a un restaurante en Osaka.',
  [
    ['てんいん', 'いらっしゃいませ。 なんめいさま です か？'],
    ['カルロス', 'ふたり です。'],
    ['てんいん', 'メニュー です。'],
    ['カルロス', 'すみません、 おすすめ は なん です か？'],
    ['てんいん', 'この ていしょく です。 ちょっと からい です よ。'],
    ['カルロス', 'じゃあ、 わたし は その ていしょく に します。'],
    ['ゆい', 'わたし は からい りょうり が きらい です。 すし に します。'],
    ['てんいん', 'のみもの は？'],
    ['カルロス', 'ビール を ひとつ と ジュース を ひとつ おねがいします。'],
    ['てんいん', 'かしこまりました。'],
  ],
);

const KAIKEI = dialogue(
  'ja.stim.a2-u8-kaikei',
  'Después de comer, Carlos y Yui van a pagar a la caja.',
  [
    ['ゆい', 'すみません、 おかいけい を おねがいします。'],
    ['てんいん', 'はい。 3200円 です。'],
    ['カルロス', 'べつべつに おねがいします。'],
    ['てんいん', 'はい。 ていしょく と ビール で 1800円 です。'],
    ['カルロス', 'カード で いい です か？'],
    ['てんいん', 'すみません、 げんきん だけ です。'],
    ['カルロス', 'じゃあ、 げんきん で おねがいします。'],
    ['ゆい', 'わたし は 1400円 です ね。 ごちそうさま でした。'],
  ],
);

const MISE = reading(
  'ja.stim.a2-u8-mise',
  'post',
  'María escribe en sus redes sobre los restaurantes que conoció en Japón.',
  [
    '日本 の レストラン は おもしろい です。',
    'みせ の まえ に りょうり の サンプル が あります。',
    'サンプル を 見て、 ちゅうもん します。',
    '日本人 は はし で ごはん を 食べます。',
    'それから、 日本 で は チップ は いりません。',
    'おかいけい は げんきん で も カード で も だいじょうぶ です。',
  ],
  { title: '日本 の レストラン', from: 'マリア' },
);

export const JA_A2_U08: JaUnitDef = {
  names: ['カルロス', 'ゆい', 'マリア', 'てんいん'],
  support: [
    'なんめいさま',
    'おすすめ',
    'かしこまりました',
    'のみもの',
    'だけ',
    'サンプル',
    'チップ',
    'いりません',
    'それから',
    'いくつ',
  ],
  readings: {
    '3200円': 'sanzennihyakuen',
    '1800円': 'senhappyakuen',
    '1400円': "sen'yonhyakuen",
    '1300円': 'sensanbyakuen',
    '1200円': 'sennihyakuen',
    '300円': 'sanbyakuen',
    '3000円': "sanzen'en",
  },
  unit: {
    position: 8,
    title: 'En el restaurante',
    titleEn: 'ごちゅうもんは？',
    description:
      'Pedir con 〜を おねがいします, contar cosas con ひとつ, ふたつ, みっつ, elegir con 〜に します, picante y dulce, y pagar en efectivo, con tarjeta o べつべつに. Sin propina.',
    emoji: '🍱',
    objective:
      'Puedes pedir la carta, ordenar comida y bebida con la cantidad (ビール を ふたつ ください), elegir un plato (ていしょく に します) y pagar la cuenta, juntos o por separado.',
    grammar: {
      title: 'ひとつ · ふたつ · みっつ · 〜に します · 〜を おねがいします',
      explanation:
        'Las cosas se cuentan con ひとつ (una), ふたつ (dos) y みっつ (tres); las personas, con ひとり y ふたり. La cantidad va después de la cosa y de を, justo antes del verbo: ビール を ふたつ ください. Para pedir algo con cortesía se usa 〜を おねがいします (o 〜を ください). Para decir lo que eliges se usa 〜に します: わたし は ていしょく に します (yo elijo el menú completo). Al pagar, べつべつに おねがいします es «por separado, por favor», y で marca cómo pagas: カード で, げんきん で.',
      examples: [
        { target: 'ビール を ふたつ ください。', base: 'Dos cervezas, por favor.' },
        { target: 'わたし は ていしょく に します。', base: 'Yo elijo el menú completo.' },
        {
          target: 'おかいけい は べつべつに おねがいします。',
          base: 'La cuenta por separado, por favor.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        "A2 nuevo (U8). Revisar: 「なんめいさま です か」 del empleado (más formal: なんめいさま でしょう か), 「のみもの は？」 (en la vida real: おのみもの は), 「ビール を ひとつ と ジュース を ひとつ おねがいします」 (también ビール ひとつ と ジュース ひとつ), 「ていしょく と ビール で 1800円 です」, 「カード で いい です か」 y la traducción de ていしょく como «menú completo». Las lecturas de los precios (sen'yonhyakuen, sanzen'en). Sin revisión nativa.",
    },
    words: [
      w(
        'ja-menyuu',
        'メニュー',
        'menyū',
        'menú',
        'メニュー を おねがいします。',
        'El menú, por favor.',
        ['restaurant'],
        {
          acceptedTranslations: ['carta', 'la carta', 'el menú'],
          emoji: '📋',
        },
      ),
      w(
        'ja-chuumon',
        'ちゅうもん',
        'chūmon',
        'pedido',
        'すみません、 ちゅうもん を おねがいします。',
        'Disculpe, quiero pedir.',
        ['restaurant'],
        { acceptedTranslations: ['el pedido', 'orden'] },
      ),
      w(
        'ja-hitotsu',
        'ひとつ',
        'hitotsu',
        'uno (cosa)',
        'コーヒー を ひとつ ください。',
        'Un café, por favor.',
        ['numbers', 'counter'],
        { acceptedTranslations: ['uno', 'una'] },
      ),
      w(
        'ja-futatsu',
        'ふたつ',
        'futatsu',
        'dos (cosas)',
        'ビール を ふたつ ください。',
        'Dos cervezas, por favor.',
        ['numbers', 'counter'],
        { acceptedTranslations: ['dos'] },
      ),
      w(
        'ja-mittsu',
        'みっつ',
        'mittsu',
        'tres (cosas)',
        'ジュース を みっつ おねがいします。',
        'Tres jugos, por favor.',
        ['numbers', 'counter'],
        { acceptedTranslations: ['tres'] },
      ),
      w(
        'ja-tenin',
        'てんいん',
        "ten'in",
        'empleado (de tienda o restaurante)',
        'あの てんいん さん は とても やさしい です。',
        'Ese empleado es muy amable.',
        ['restaurant', 'jobs'],
        { acceptedTranslations: ['empleado', 'empleada', 'mesero', 'mesera', 'vendedor'] },
      ),
      w(
        'ja-okaikei',
        'おかいけい',
        'okaikei',
        'la cuenta',
        'おかいけい を おねがいします。',
        'La cuenta, por favor.',
        ['restaurant'],
        { acceptedTranslations: ['cuenta', 'el pago'] },
      ),
      w(
        'ja-kaado',
        'カード',
        'kādo',
        'tarjeta',
        'カード で いい です か？',
        '¿Puedo pagar con tarjeta?',
        ['money'],
        {
          acceptedTranslations: ['la tarjeta'],
          emoji: '💳',
        },
      ),
      w(
        'ja-genkin',
        'げんきん',
        'genkin',
        'efectivo',
        'げんきん で おねがいします。',
        'En efectivo, por favor.',
        ['money'],
        {
          acceptedTranslations: ['el efectivo', 'dinero en efectivo'],
          emoji: '💴',
        },
      ),
      w(
        'ja-karai',
        'からい',
        'karai',
        'picante',
        'この ラーメン は からい です。',
        'Este ramen es picante.',
        ['food', 'i-adjective'],
        { emoji: '🌶️' },
      ),
      w(
        'ja-amai',
        'あまい',
        'amai',
        'dulce',
        'この デザート は あまい です。',
        'Este postre es dulce.',
        ['food', 'i-adjective'],
      ),
      w(
        'ja-juusu',
        'ジュース',
        'jūsu',
        'jugo',
        'こども は ジュース を 飲みます。',
        'Los niños toman jugo.',
        ['drinks'],
        {
          acceptedTranslations: ['zumo', 'el jugo'],
          emoji: '🧃',
        },
      ),
      w(
        'ja-biiru',
        'ビール',
        'bīru',
        'cerveza',
        'ちち は ビール が すき です。',
        'A mi papá le gusta la cerveza.',
        ['drinks'],
        { acceptedTranslations: ['la cerveza'], emoji: '🍺' },
      ),
      w(
        'ja-dezaato',
        'デザート',
        'dezāto',
        'postre',
        'デザート は どれ に します か？',
        '¿Qué eliges de postre?',
        ['food'],
        {
          acceptedTranslations: ['el postre'],
          emoji: '🍰',
        },
      ),
      w(
        'ja-teishoku',
        'ていしょく',
        'teishoku',
        'menú completo',
        'わたし は ていしょく に します。',
        'Yo elijo el menú completo.',
        ['food', 'restaurant'],
        { acceptedTranslations: ['menú del día', 'plato combinado', 'combo'], emoji: '🍱' },
      ),
      w(
        'ja-hashi',
        'はし',
        'hashi',
        'palillos',
        'はし で 食べます。',
        'Como con palillos.',
        ['restaurant'],
        {
          acceptedTranslations: ['los palillos', 'palitos'],
          emoji: '🥢',
        },
      ),
      w(
        'ja-betsubetsu',
        'べつべつ',
        'betsubetsu',
        'por separado',
        'べつべつに おねがいします。',
        'Por separado, por favor.',
        ['restaurant', 'na-adjective'],
        { acceptedTranslations: ['separado', 'cada uno lo suyo'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'メニュー を おねがいします',
        objective: 'Pedir la carta, los palillos o un plato con 〜を おねがいします.',
        intro: {
          explanation:
            'En un restaurante se llama al empleado (てんいん) con すみません. Para pedir algo con cortesía se dice la cosa + を おねがいします: メニュー を おねがいします (la carta, por favor). También sirve 〜を ください, que ya conoces. ていしょく es un plato completo (principal con arroz, sopa y algo más) y se come con はし (palillos).',
          examples: [
            {
              target: 'すみません、 メニュー を おねがいします。',
              base: 'Disculpe, la carta, por favor.',
            },
            {
              target: 'この ていしょく を おねがいします。',
              base: 'Este menú completo, por favor.',
            },
          ],
        },
        takeaways: [
          'Puedes llamar al empleado con すみません y pedir con 〜を おねがいします.',
          'Puedes nombrar メニュー, ていしょく, はし y てんいん.',
        ],
        exercises: [
          ex.translationChoice(
            'メニュー',
            'menú',
            ['cuenta', 'postre', 'palillos'],
            ['ja-menyuu'],
            {
              id: 'ja.ex.txelz7alkfv0y1',
            },
          ),
          ex.matchPairs(
            [
              ['メニュー', 'menú'],
              ['はし', 'palillos'],
              ['てんいん', 'empleado'],
              ['ていしょく', 'menú completo'],
            ],
            ['ja-menyuu', 'ja-hashi', 'ja-tenin', 'ja-teishoku'],
            { id: 'ja.ex.khsx3ec2ibiank' },
          ),
          ex.imageChoice('🥢', 'はし', ['メニュー', 'ていしょく', 'てんいん'], ['ja-hashi'], {
            id: 'ja.ex.8wro5fcj2q7hzj',
          }),
          ex.listenChoice(
            'メニュー を おねがいします。',
            [
              'はし を おねがいします。',
              '水 を おねがいします。',
              'ていしょく を おねがいします。',
            ],
            ['ja-menyuu'],
            { id: 'ja.ex.nbrry7bdy2c5ri' },
          ),
          ex.translationChoice(
            'てんいん',
            'empleado (de tienda o restaurante)',
            ['cliente', 'cocinero', 'médico'],
            ['ja-tenin'],
            { id: 'ja.ex.7e2amxu0ky6cu4' },
          ),
          ex.fillBlank(
            'すみません、 はし ___ おねがいします。',
            'Disculpe, unos palillos, por favor.',
            'を',
            ['が', 'に', 'で'],
            ['ja-hashi'],
            {
              id: 'ja.ex.st0knmkx9rnx8n',
              explanation: 'Lo que pides va con を: はし を おねがいします.',
            },
          ),
          ex.orderWords(
            'この ていしょく を おねがいします',
            'Este menú completo, por favor.',
            ['ja-teishoku'],
            {
              id: 'ja.ex.dgdvsixthg0sac',
            },
          ),
          ex.listenChoice(
            'てんいん さん、 すみません！',
            ['先生、 すみません！', 'てんいん さん、 ありがとう！', 'ゆい さん、 すみません！'],
            ['ja-tenin'],
            { id: 'ja.ex.uwd4uwlshi1jof' },
          ),
          ex.translateWrite('La carta, por favor.', 'メニュー を おねがいします。', ['ja-menyuu'], {
            id: 'ja.ex.wicn9cnasnrutm',
            acceptedAnswers: ['メニュー を ください。'],
          }),
          ex.translateWrite('Unos palillos, por favor.', 'はし を ください。', ['ja-hashi'], {
            id: 'ja.ex.kfyjidbxuo9pmu',
            acceptedAnswers: ['はし を おねがいします。'],
          }),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'ひとつ、 ふたつ、 みっつ',
        objective: 'Pedir cantidades de cosas con ひとつ, ふたつ y みっつ.',
        intro: {
          explanation:
            'Las cosas (platos, bebidas, objetos) se cuentan con ひとつ (una), ふたつ (dos) y みっつ (tres). Las personas tienen su propio contador: ひとり, ふたり. El orden es cosa + を + cantidad + verbo: ジュース を みっつ ください. Para preguntar cuántos: いくつ です か.',
          examples: [
            { target: 'ビール を ふたつ ください。', base: 'Dos cervezas, por favor.' },
            { target: 'ジュース を みっつ おねがいします。', base: 'Tres jugos, por favor.' },
          ],
        },
        takeaways: [
          'Puedes contar cosas con ひとつ, ふたつ, みっつ y personas con ひとり, ふたり.',
          'Puedes pedir una cantidad: ビール を ふたつ ください.',
        ],
        exercises: [
          ex.translationChoice(
            'ふたつ',
            'dos (cosas)',
            ['dos (personas)', 'tres (cosas)', 'uno (cosa)'],
            ['ja-futatsu'],
            { id: 'ja.ex.iwh86xe5dom4m5' },
          ),
          ex.matchPairs(
            [
              ['ひとつ', 'uno (cosa)'],
              ['ふたつ', 'dos (cosas)'],
              ['みっつ', 'tres (cosas)'],
              ['ふたり', 'dos personas'],
            ],
            ['ja-hitotsu', 'ja-futatsu', 'ja-mittsu', 'ja-futari'],
            { id: 'ja.ex.fqzcf87at45f2e' },
          ),
          ex.imageChoice('🍺', 'ビール', ['ジュース', 'コーヒー', '水'], ['ja-biiru'], {
            id: 'ja.ex.dpzur72w2r2xws',
          }),
          ex.imageChoice('🧃', 'ジュース', ['ビール', 'おちゃ', 'ラーメン'], ['ja-juusu'], {
            id: 'ja.ex.5h3wz6dw47dsse',
          }),
          ex.listenChoice(
            'ビール を ふたつ ください。',
            [
              'ビール を ひとつ ください。',
              'ジュース を ふたつ ください。',
              'ビール を みっつ ください。',
            ],
            ['ja-biiru', 'ja-futatsu'],
            { id: 'ja.ex.fprwodmdqyoqq0' },
          ),
          ex.fillBlank(
            'ジュース を ___ ください。',
            'Tres jugos, por favor.',
            'みっつ',
            ['ひとつ', 'ふたつ', 'ふたり'],
            ['ja-mittsu', 'ja-juusu'],
            {
              id: 'ja.ex.gav15js980vl8k',
              explanation: 'Tres cosas = みっつ. La cantidad va después de を, antes del verbo.',
            },
          ),
          ex.fillBlank(
            'こども が ___ います。',
            'Tengo dos hijos.',
            'ふたり',
            ['ふたつ', 'ひとつ', 'みっつ'],
            ['ja-futatsu', 'ja-futari'],
            {
              id: 'ja.ex.0ne4vxc1azex68',
              explanation: 'Las personas se cuentan con ふたり; ふたつ es para cosas.',
            },
          ),
          ex.listenChoice(
            'ていしょく を ひとつ おねがいします。',
            [
              'ていしょく を ふたつ おねがいします。',
              'ていしょく を みっつ おねがいします。',
              'ラーメン を ひとつ おねがいします。',
            ],
            ['ja-hitotsu', 'ja-teishoku'],
            { id: 'ja.ex.l97gu7possxzg3' },
          ),
          ex.translateWrite(
            'Dos cervezas, por favor.',
            'ビール を ふたつ ください。',
            ['ja-biiru', 'ja-futatsu'],
            {
              id: 'ja.ex.3v7wy3j01harjl',
              acceptedAnswers: ['ビール を ふたつ おねがいします。'],
            },
          ),
          ex.shortAnswer(
            'ジュース は いくつ です か？',
            '¿Cuántos jugos? (Responde: tres.)',
            'みっつ です。',
            ['みっつ。', 'みっつ おねがいします。', 'みっつ ください。'],
            ['ja-mittsu', 'ja-juusu'],
            { id: 'ja.ex.q2a6rwl8n1b6q4' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'ていしょく に します',
        objective: 'Elegir un plato con 〜に します y preguntar si es picante o dulce.',
        intro: {
          explanation:
            'Para decir lo que eliges se usa 〜に します: わたし は ていしょく に します (yo elijo el menú completo), デザート は どれ に します か (¿qué eliges de postre?). Para pedir, avisas con ちゅうもん を おねがいします (quiero pedir). からい es picante y あまい, dulce; son adjetivos -i: からくない です (no es picante).',
          examples: [
            { target: 'じゃあ、 わたし は すし に します。', base: 'Entonces yo elijo sushi.' },
            { target: 'この ラーメン は からい です か？', base: '¿Este ramen es picante?' },
          ],
        },
        takeaways: [
          'Puedes elegir con 〜に します: ビール に します.',
          'Puedes preguntar si un plato es からい o あまい y pedir la デザート.',
        ],
        exercises: [
          ex.translationChoice('からい', 'picante', ['dulce', 'caro', 'rico'], ['ja-karai'], {
            id: 'ja.ex.7k7onx5vki8f75',
          }),
          ex.translationChoice('あまい', 'dulce', ['picante', 'barato', 'frío'], ['ja-amai'], {
            id: 'ja.ex.2g57nmkfq5bl6d',
          }),
          ex.imageChoice('🍰', 'デザート', ['ビール', 'はし', 'メニュー'], ['ja-dezaato'], {
            id: 'ja.ex.1i2uy8enchye9z',
          }),
          ex.listenChoice(
            'わたし は ていしょく に します。',
            [
              'わたし は ていしょく が すき です。',
              'わたし は ていしょく を 食べました。',
              'わたし は ラーメン に します。',
            ],
            ['ja-teishoku', 'ja-shimasu'],
            { id: 'ja.ex.k9ynxse2jmwbe5' },
          ),
          ex.fillBlank(
            'のみもの は ジュース ___ します。',
            'De tomar, elijo jugo.',
            'に',
            ['を', 'が', 'で'],
            ['ja-juusu', 'ja-shimasu'],
            {
              id: 'ja.ex.vvt5nxvwql9orq',
              explanation: 'Para elegir se usa に します: ジュース に します (elijo jugo).',
            },
          ),
          question(
            'ja.ex.ot6rqgm9918jsn',
            CHUUMON,
            '¿Qué elige Carlos para comer?',
            'El menú completo que le recomiendan, un poco picante.',
            ['Sushi.', 'Ramen dulce.', 'Solo un postre.'],
            ['ja-teishoku', 'ja-karai', 'ja-menyuu', 'ja-tenin'],
            'El empleado recomienda 「この ていしょく です。 ちょっと からい です よ」 y Carlos dice 「その ていしょく に します」.',
          ),
          question(
            'ja.ex.m94y4pb2mc6bhe',
            CHUUMON,
            '¿Por qué Yui elige sushi?',
            'Porque no le gusta la comida picante.',
            [
              'Porque es más barato.',
              'Porque el empleado se lo recomienda.',
              'Porque no tiene hambre.',
            ],
            ['ja-karai', 'ja-hitotsu', 'ja-biiru', 'ja-juusu'],
            'Yui dice 「からい りょうり が きらい です。 すし に します」.',
          ),
          ex.orderWords(
            'すみません ちゅうもん を おねがいします',
            'Disculpe, quiero pedir.',
            ['ja-chuumon'],
            {
              id: 'ja.ex.450qjam3tzn3if',
            },
          ),
          ex.translateWrite(
            '¿Este ramen es picante?',
            'この ラーメン は からい です か？',
            ['ja-karai'],
            {
              id: 'ja.ex.0pqowsgx5kqlxz',
            },
          ),
          ex.shortAnswer(
            'デザート は どれ に します か？',
            '¿Qué eliges de postre? (Responde: elijo este.)',
            'これ に します。',
            ['これ に します よ。', 'この デザート に します。'],
            ['ja-dezaato', 'ja-shimasu'],
            { id: 'ja.ex.sf626s2eoed40g' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'べつべつに おねがいします',
        objective: 'Pedir la cuenta y pagar en efectivo, con tarjeta o por separado.',
        intro: {
          explanation:
            'Para pedir la cuenta: おかいけい を おねがいします. En Japón se paga muchas veces en la caja, a la salida. Para pagar cada uno lo suyo se dice べつべつに おねがいします (por separado, por favor). で marca cómo pagas: カード で (con tarjeta), げんきん で (en efectivo). Para preguntar si aceptan tarjeta: カード で いい です か. Algunos lugares chicos aceptan sólo efectivo.',
          examples: [
            { target: 'おかいけい を おねがいします。', base: 'La cuenta, por favor.' },
            { target: 'げんきん で おねがいします。', base: 'En efectivo, por favor.' },
          ],
        },
        takeaways: [
          'Puedes pedir おかいけい y pagar べつべつに.',
          'Puedes decir cómo pagas: カード で, げんきん で.',
        ],
        exercises: [
          ex.translationChoice(
            'おかいけい',
            'la cuenta',
            ['pedido', 'menú', 'postre'],
            ['ja-okaikei'],
            {
              id: 'ja.ex.0nxk50an204aho',
            },
          ),
          ex.matchPairs(
            [
              ['カード', 'tarjeta'],
              ['げんきん', 'efectivo'],
              ['べつべつ', 'por separado'],
              ['おかいけい', 'la cuenta'],
            ],
            ['ja-kaado', 'ja-genkin', 'ja-betsubetsu', 'ja-okaikei'],
            { id: 'ja.ex.yhjeoy3tjhpgy4' },
          ),
          ex.imageChoice('💳', 'カード', ['げんきん', 'メニュー', 'はし'], ['ja-kaado'], {
            id: 'ja.ex.a2i997pzah13sw',
          }),
          ex.listenChoice(
            'おかいけい を おねがいします。',
            [
              'ちゅうもん を おねがいします。',
              'メニュー を おねがいします。',
              'デザート を おねがいします。',
            ],
            ['ja-okaikei'],
            { id: 'ja.ex.rms8gi9ownvjvz' },
          ),
          ex.fillBlank(
            'カード ___ いい です か？',
            '¿Puedo pagar con tarjeta?',
            'で',
            ['を', 'へ', 'の'],
            ['ja-kaado'],
            {
              id: 'ja.ex.z5euv577cgfz4r',
              explanation:
                'で marca el medio de pago: カード で (con tarjeta), げんきん で (en efectivo).',
            },
          ),
          question(
            'ja.ex.ipemovsjpyxtce',
            KAIKEI,
            '¿Cómo pagan Carlos y Yui?',
            'Por separado y en efectivo.',
            ['Juntos y con tarjeta.', 'Por separado y con tarjeta.', 'Paga Yui todo en efectivo.'],
            ['ja-betsubetsu', 'ja-genkin', 'ja-kaado', 'ja-okaikei'],
            'Carlos pide 「べつべつに おねがいします」 y el empleado dice 「げんきん だけ です」 (sólo efectivo).',
          ),
          question(
            'ja.ex.a7qg9yw9o4hdhe',
            KAIKEI,
            '¿Cuánto paga Carlos?',
            '1800 yenes.',
            ['3200 yenes.', '1400 yenes.', '1300 yenes.'],
            ['ja-okaikei', 'ja-teishoku'],
            'El menú completo y la cerveza de Carlos cuestan 「1800円」; Yui paga 1400 yenes. En total, 3200.',
          ),
          ex.orderWords(
            'おかいけい は べつべつに おねがいします',
            'La cuenta por separado, por favor.',
            ['ja-betsubetsu', 'ja-okaikei'],
            { id: 'ja.ex.k3srdt4zgcp1py' },
          ),
          ex.translateWrite(
            'En efectivo, por favor.',
            'げんきん で おねがいします。',
            ['ja-genkin'],
            {
              id: 'ja.ex.x6n9f0zjy9olkt',
              acceptedAnswers: ['げんきん で。'],
            },
          ),
          ex.shortAnswer(
            'カード で いい です か？',
            '¿Puede ser con tarjeta? (Responde: sí, está bien.)',
            'はい、 だいじょうぶ です。',
            ['はい、 いい です よ。', 'はい、 いい です。', 'はい、 だいじょうぶ です よ。'],
            ['ja-kaado'],
            { id: 'ja.ex.1lfwt8zvp34itq' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'いただきます',
        objective: 'Usar todo lo de la unidad y conocer las costumbres del restaurante en Japón.',
        intro: {
          explanation:
            'En la vidriera de muchos restaurantes hay muestras de los platos (サンプル): puedes mirarlas y pedir señalando. Antes de comer se dice いただきます y al terminar, ごちそうさま でした. En Japón no se deja propina (チップ): el precio de la cuenta es lo que se paga. Se come con はし: はし で 食べます, con で como herramienta.',
          examples: [
            {
              target: '日本 で は チップ は いりません。',
              base: 'En Japón no hace falta propina.',
            },
            { target: 'はし で 食べます。', base: 'Como con palillos.' },
          ],
        },
        takeaways: [
          'Puedes pedir, elegir y pagar en un restaurante japonés.',
          'Sabes que en Japón no se deja propina y que se dice いただきます y ごちそうさま でした.',
        ],
        exercises: [
          question(
            'ja.ex.jsw1cq5sfv071l',
            MISE,
            '¿Qué hay delante de los restaurantes, según María?',
            'Muestras de los platos.',
            [
              'Un menú con fotos en la puerta.',
              'Palillos para llevar.',
              'Un cartel con los precios en efectivo.',
            ],
            ['ja-chuumon', 'ja-hashi'],
            'María escribe 「みせ の まえ に りょうり の サンプル が あります」: hay muestras de los platos.',
          ),
          question(
            'ja.ex.hlcl8sgoj44zrw',
            MISE,
            '¿Qué dice María de la propina?',
            'Que en Japón no hace falta.',
            ['Que es obligatoria.', 'Que se deja sólo con tarjeta.', 'Que se deja en efectivo.'],
            ['ja-okaikei', 'ja-genkin', 'ja-kaado'],
            'María escribe 「日本 で は チップ は いりません」: en Japón no hace falta propina.',
          ),
          ex.fillBlank(
            'はし ___ 食べます。',
            'Como con palillos.',
            'で',
            ['を', 'が', 'へ'],
            ['ja-hashi'],
            {
              id: 'ja.ex.1utiriqbqvpe99',
              explanation: 'で marca la herramienta: はし で 食べます (como con palillos).',
            },
          ),
          ex.matchPairs(
            [
              ['からい', 'picante'],
              ['あまい', 'dulce'],
              ['ひとつ', 'uno (cosa)'],
              ['べつべつ', 'por separado'],
            ],
            ['ja-karai', 'ja-amai', 'ja-hitotsu', 'ja-betsubetsu'],
            { id: 'ja.ex.fzec4lsqwzas5x' },
          ),
          ex.listenChoice(
            'おかいけい は 1300円 です。',
            [
              'おかいけい は 1200円 です。',
              'おかいけい は 300円 です。',
              'おかいけい は 3000円 です。',
            ],
            ['ja-okaikei'],
            { id: 'ja.ex.27h6imqj20uspm' },
          ),
          ex.orderWords(
            'デザート を ふたつ おねがいします',
            'Dos postres, por favor.',
            ['ja-dezaato', 'ja-futatsu'],
            {
              id: 'ja.ex.95o2plxrlig7tz',
            },
          ),
          ex.listenChoice(
            'ごちそうさま でした。 とても おいしかった です。',
            [
              'いただきます。 とても おいしい です。',
              'ごちそうさま でした。 とても からかった です。',
              'おかいけい を おねがいします。',
            ],
            ['ja-gochisousama-deshita', 'ja-karai'],
            { id: 'ja.ex.fbgg48w5ws4erx' },
          ),
          ex.translateWrite(
            'Este postre es dulce y rico.',
            'この デザート は あまくて おいしい です。',
            ['ja-dezaato', 'ja-amai'],
            { id: 'ja.ex.pvfzws3kfvgz6p' },
          ),
          ex.shortAnswer(
            'のみもの は どう します か？',
            '¿Qué vas a tomar? (Responde: elijo cerveza.)',
            'ビール に します。',
            ['ビール を おねがいします。', 'ビール を ください。', 'わたし は ビール に します。'],
            ['ja-biiru', 'ja-shimasu'],
            { id: 'ja.ex.an80jmt3cr3dbm' },
          ),
        ],
      },
    ],
  },
};
