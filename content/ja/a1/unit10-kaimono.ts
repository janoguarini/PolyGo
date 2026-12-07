import type { JaUnitDef } from '../../ja-course';
import { JA_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A1 U10 «De compras» (docs/JA_A1_A2.md): preguntar el precio con いくら です か, entender
 * precios en 円 (con los cambios de sonido de los cientos y los miles: さんびゃく, ろっぴゃく, はっぴゃく,
 * さんぜん, はっせん), pedir algo con 〜を ください y describir la ropa con adjetivos -i delante del
 * sustantivo (あかい くつ) y después (この くつ は たかい です). Colores あかい, あおい, しろい, くろい.
 * Cultura: el vendedor saluda con いらっしゃいませ (no se responde igual) y en Japón no se deja propina.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const KUTSU = dialogue(
  'ja.stim.a1-u10-kutsu',
  'Ana busca zapatos en una tienda de Tokio. La atiende el señor Yamada.',
  [
    ['山田', 'いらっしゃいませ。'],
    ['アナ', 'すみません、 この くつ は いくら です か？'],
    ['山田', '8000円 です。'],
    ['アナ', 'たかい です。 やすい くつ は ありません か？'],
    ['山田', 'この くつ は 3000円 です。'],
    ['アナ', 'じゃあ、 これ を ください。'],
  ],
  JA_A1_RATE,
);

const SEERU = reading(
  'ja.stim.a1-u10-seeru',
  'notice',
  'Un cartel en la puerta de una tienda de ropa.',
  [
    'きょう は セール です！',
    'あかい シャツ 1500円',
    'しろい シャツ 1000円',
    'くろい くつ 5000円',
    'あおい ぼうし 800円',
  ],
);

const BOUSHI = dialogue(
  'ja.stim.a1-u10-boushi',
  'Carlos compra en una tienda de ropa. Lo atiende el señor Yamada.',
  [
    ['山田', 'いらっしゃいませ。'],
    ['カルロス', 'すみません、 あの 大きい ぼうし は いくら です か？'],
    ['山田', '2000円 です。'],
    ['カルロス', 'じゃあ、 あの ぼうし と この 小さい シャツ を ください。'],
    ['山田', 'シャツ は 1500円 です。 ぜんぶ で 3500円 です。'],
    ['カルロス', 'はい。 ありがとう ございます。'],
  ],
  JA_A1_RATE,
);

export const JA_A1_U10: JaUnitDef = {
  names: ['山田', 'アナ', 'カルロス'],
  support: ['ぜんぶ', 'セール'],
  readings: {
    山田: 'Yamada',
    '100円': 'hyakuen',
    '300円': 'sanbyakuen',
    '500円': 'gohyakuen',
    '600円': 'roppyakuen',
    '800円': 'happyakuen',
    '1000円': "sen'en",
    '1500円': 'sengohyakuen',
    '2000円': "nisen'en",
    '3000円': "sanzen'en",
    '3500円': 'sanzengohyakuen',
    '5000円': "gosen'en",
    '8000円': "hassen'en",
  },
  unit: {
    position: 10,
    title: 'De compras',
    titleEn: 'いくらですか',
    description:
      'Precios con いくら です か y 円, pedir con を ください, ropa, colores y adjetivos -i: たかい, やすい, 大きい, 小さい.',
    emoji: '🛍️',
    objective:
      'Puedes preguntar cuánto cuesta algo, entender precios en yenes, pedir lo que quieres en una tienda y describir ropa por su tamaño, su precio y su color.',
    grammar: {
      title: 'いくら です か · 〜を ください · adjetivo -i + sustantivo',
      explanation:
        'Para preguntar el precio: この くつ は いくら です か？ El precio se dice con 円 (yen), que se lee «en»: 500円. Ojo con los sonidos: 300 es さんびゃく, 600 ろっぴゃく, 800 はっぴゃく, 3000 さんぜん y 8000 はっせん. Para pedir algo: これ を ください (deme esto, por favor). Los adjetivos -i, como たかい (caro), やすい (barato) o あかい (rojo), terminan en い y van delante del sustantivo sin nada en medio (あかい くつ: zapatos rojos) o al final con です (この くつ は たかい です).',
      examples: [
        { target: 'この ぼうし は いくら です か？', base: '¿Cuánto cuesta este sombrero?' },
        { target: 'あかい シャツ を ください。', base: 'Deme la camisa roja, por favor.' },
        { target: 'この くつ は 3000円 です。 やすい です。', base: 'Estos zapatos cuestan 3000 yenes. Son baratos.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U10). Revisar: lecturas de los precios (sen\'en, sanzen\'en, hassen\'en, sanbyakuen, roppyakuen, happyakuen), la naturalidad de «やすい くつ は ありません か？», «ぜんぶ で», el cartel de セール sin verbos, y que ください se traduzca «deme, por favor». Sin revisión nativa.',
    },
    words: [
      w(
        'ja-ikura',
        'いくら',
        'ikura',
        '¿cuánto? (precio)',
        'この かさ は いくら です か？',
        '¿Cuánto cuesta este paraguas?',
        ['shopping', 'questions'],
        { acceptedTranslations: ['¿cuánto cuesta?', 'cuánto'] },
      ),
      w(
        'ja-en',
        '円',
        'en',
        'yen',
        'この 本 は 800円 です。',
        'Este libro cuesta 800 yenes.',
        ['counter'],
        { acceptedTexts: ['えん'], acceptedTranslations: ['yenes'] },
      ),
      w(
        'ja-takai',
        'たかい',
        'takai',
        'caro; alto',
        'この とけい は たかい です。',
        'Este reloj es caro.',
        ['i-adjective'],
        { acceptedTranslations: ['caro', 'alto'] },
      ),
      w(
        'ja-yasui',
        'やすい',
        'yasui',
        'barato',
        'この みせ は やすい です。',
        'Esta tienda es barata.',
        ['i-adjective'],
      ),
      w(
        'ja-kudasai',
        'ください',
        'kudasai',
        'deme, por favor',
        'これ を ください。',
        'Deme esto, por favor.',
        ['expression'],
        { acceptedTranslations: ['por favor', 'deme'] },
      ),
      w(
        'ja-mise',
        'みせ',
        'mise',
        'tienda',
        'あの みせ は たかい です。',
        'Aquella tienda es cara.',
        ['shopping'],
        { emoji: '🏪', acceptedTranslations: ['negocio'] },
      ),
      w(
        'ja-kutsu',
        'くつ',
        'kutsu',
        'zapatos',
        'この くつ は 5000円 です。',
        'Estos zapatos cuestan 5000 yenes.',
        ['clothes'],
        { emoji: '👟', acceptedTranslations: ['zapato', 'calzado'] },
      ),
      w(
        'ja-shatsu',
        'シャツ',
        'shatsu',
        'camisa',
        'しろい シャツ を ください。',
        'Deme la camisa blanca, por favor.',
        ['clothes'],
        { emoji: '👕', acceptedTranslations: ['camiseta', 'playera'] },
      ),
      w(
        'ja-boushi',
        'ぼうし',
        'bōshi',
        'sombrero, gorra',
        'あの ぼうし は いくら です か？',
        '¿Cuánto cuesta aquel sombrero?',
        ['clothes'],
        { emoji: '🧢', acceptedTranslations: ['sombrero', 'gorra', 'gorro'] },
      ),
      w(
        'ja-oukii',
        '大きい',
        'ōkii',
        'grande',
        '大きい かばん を ください。',
        'Deme un bolso grande, por favor.',
        ['i-adjective'],
        { acceptedTexts: ['おおきい'] },
      ),
      w(
        'ja-chiisai',
        '小さい',
        'chiisai',
        'pequeño',
        'この ぼうし は 小さい です。',
        'Este sombrero es pequeño.',
        ['i-adjective'],
        { acceptedTexts: ['ちいさい'], acceptedTranslations: ['chico'] },
      ),
      w(
        'ja-akai',
        'あかい',
        'akai',
        'rojo',
        'あかい かさ は 600円 です。',
        'El paraguas rojo cuesta 600 yenes.',
        ['i-adjective', 'colors'],
        { emoji: '🔴', acceptedTranslations: ['roja'] },
      ),
      w(
        'ja-aoi',
        'あおい',
        'aoi',
        'azul',
        'あおい くるま が あります。',
        'Hay un auto azul.',
        ['i-adjective', 'colors'],
        { emoji: '🔵' },
      ),
      w(
        'ja-shiroi',
        'しろい',
        'shiroi',
        'blanco',
        'しろい ねこ が います。',
        'Hay un gato blanco.',
        ['i-adjective', 'colors'],
        { emoji: '⚪', acceptedTranslations: ['blanca'] },
      ),
      w(
        'ja-kuroi',
        'くろい',
        'kuroi',
        'negro',
        'くろい くつ を ください。',
        'Deme los zapatos negros, por favor.',
        ['i-adjective', 'colors'],
        { emoji: '⚫', acceptedTranslations: ['negra'] },
      ),
      w(
        'ja-irasshaimase',
        'いらっしゃいませ',
        'irasshaimase',
        'bienvenido (en una tienda)',
        'いらっしゃいませ！',
        '¡Bienvenido!',
        ['expression', 'shopping'],
        { acceptedTranslations: ['bienvenido', 'bienvenida'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'いくら です か',
        objective: 'Preguntar cuánto cuesta algo y entender precios en yenes.',
        intro: {
          explanation:
            'Al entrar a una みせ (tienda), el vendedor dice いらっしゃいませ (bienvenido); no se responde igual, basta con una inclinación de cabeza. Para preguntar el precio: これ は いくら です か？ (¿cuánto cuesta esto?). El precio va con 円, que se lee «en»: 100円 (hyakuen). Ojo: 300 es さんびゃく, 600 es ろっぴゃく y 800 es はっぴゃく.',
          examples: [
            { target: 'すみません、 これ は いくら です か？', base: 'Disculpe, ¿cuánto cuesta esto?' },
            { target: 'この 本 は 300円 です。', base: 'Este libro cuesta 300 yenes.' },
          ],
        },
        takeaways: [
          'Puedes preguntar un precio con いくら です か.',
          'Puedes entender precios en 円, como 300円 (さんびゃくえん) y 800円 (はっぴゃくえん).',
        ],
        exercises: [
          ex.translationChoice(
            'いくら',
            '¿cuánto? (precio)',
            ['¿qué hora es?', '¿dónde?', '¿quién?'],
            ['ja-ikura'],
            { id: 'ja.ex.swpd2at2rj7uhl' },
          ),
          ex.translationChoice(
            'いらっしゃいませ',
            'bienvenido (en una tienda)',
            ['gracias por la comida (al terminar)', 'disculpe', 'buenos días'],
            ['ja-irasshaimase'],
            {
              id: 'ja.ex.knl0e8d0ddv5ti',
              explanation:
                'Lo dice el vendedor cuando entras. El cliente no responde いらっしゃいませ: alcanza con una inclinación de cabeza.',
            },
          ),
          ex.matchPairs(
            [
              ['いくら', '¿cuánto?'],
              ['円', 'yen'],
              ['みせ', 'tienda'],
              ['いらっしゃいませ', 'bienvenido'],
            ],
            ['ja-ikura', 'ja-en', 'ja-mise', 'ja-irasshaimase'],
            { id: 'ja.ex.73ledc4kf2pnvn' },
          ),
          ex.listenChoice(
            'この 本 は 300円 です。',
            ['この 本 は 800円 です。', 'この 本 は 600円 です。', 'この 本 は 100円 です。'],
            ['ja-en'],
            {
              id: 'ja.ex.jem6pv3w1tjvn8',
              explanation: '300 se dice さんびゃく; 600, ろっぴゃく; 800, はっぴゃく.',
            },
          ),
          ex.listenChoice(
            'すみません、 これ は いくら です か？',
            [
              'すみません、 これ は なん です か？',
              'すみません、 それ は いくら です か？',
              'すみません、 これ は だれ の です か？',
            ],
            ['ja-ikura'],
            { id: 'ja.ex.47bjv39pkw75gp' },
          ),
          ex.fillBlank(
            'この かさ は ___ です か？',
            '¿Cuánto cuesta este paraguas?',
            'いくら',
            ['なん', 'だれ', 'どこ'],
            ['ja-ikura'],
            { id: 'ja.ex.6gn3wriyp6wmzh', skill: 'vocabulary', explanation: 'El precio se pregunta con いくら.' },
          ),
          ex.fillBlank(
            'コーヒー は 500___ です。',
            'El café cuesta 500 yenes.',
            '円',
            ['さい', '時', '分'],
            ['ja-en'],
            {
              id: 'ja.ex.n5q5kggvc6cz3p',
              skill: 'vocabulary',
              explanation: '円 (yen) va pegado al número y se lee «en»: 500円, gohyakuen.',
            },
          ),
          ex.translationChoice('みせ', 'tienda', ['estación', 'escuela', 'casa'], ['ja-mise'], {
            id: 'ja.ex.4e2htbrnt7dyq8',
          }),
          ex.translateWrite(
            '¿Cuánto cuesta este libro?',
            'この 本 は いくら です か？',
            ['ja-ikura'],
            { id: 'ja.ex.6lchd08kq7xv1f', acceptedAnswers: ['すみません、 この 本 は いくら です か？'] },
          ),
          ex.shortAnswer(
            'この ペン は いくら です か？',
            '¿Cuánto cuesta este bolígrafo? (Responde que cuesta 100 yenes.)',
            '100円 です。',
            ['この ペン は 100円 です。', 'それ は 100円 です。', 'その ペン は 100円 です。'],
            ['ja-en', 'ja-ikura'],
            { id: 'ja.ex.vstglqqgso8qf7' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'これ を ください',
        objective: 'Pedir lo que quieres comprar.',
        intro: {
          explanation:
            'Para pedir algo en una tienda: objeto + を + ください (deme…, por favor). Con これ / それ / あれ señalas sin nombrar (これ を ください); con この / その / あの + sustantivo nombras la cosa (この くつ を ください). En japonés no hay plural: くつ es zapato o zapatos.',
          examples: [
            { target: 'これ を ください。', base: 'Deme esto, por favor.' },
            { target: 'その シャツ を ください。', base: 'Deme esa camisa, por favor.' },
          ],
        },
        takeaways: [
          'Puedes pedir algo con 〜を ください.',
          'Puedes nombrar zapatos, camisas y sombreros: くつ, シャツ, ぼうし.',
        ],
        exercises: [
          ex.imageChoice('👟', 'くつ', ['シャツ', 'ぼうし', 'かばん'], ['ja-kutsu'], {
            id: 'ja.ex.4kvyoittzcazbb',
          }),
          ex.imageChoice('👕', 'シャツ', ['くつ', 'ぼうし', 'めがね'], ['ja-shatsu'], {
            id: 'ja.ex.1x0s4jvivipokp',
          }),
          ex.imageChoice('🧢', 'ぼうし', ['かさ', 'くつ', 'シャツ'], ['ja-boushi'], {
            id: 'ja.ex.yuj8s6rg5fx7x0',
          }),
          ex.translationChoice(
            'ください',
            'deme, por favor',
            ['gracias', 'disculpe', 'bienvenido (en una tienda)'],
            ['ja-kudasai'],
            { id: 'ja.ex.kxo1ziy8d5c9nz' },
          ),
          ex.listenChoice(
            'この くつ を ください。',
            ['この シャツ を ください。', 'その くつ を ください。', 'この くつ は いくら です か？'],
            ['ja-kutsu', 'ja-kudasai'],
            { id: 'ja.ex.uw013jpgukokgq' },
          ),
          ex.fillBlank(
            'すみません、 これ ___ ください。',
            'Disculpe, deme esto, por favor.',
            'を',
            ['は', 'が', 'の'],
            ['ja-kudasai'],
            {
              id: 'ja.ex.m67vvwgeohlk4a',
              explanation: 'Lo que pides es el objeto: va con を. これ を ください.',
            },
          ),
          ex.fillBlank(
            'この シャツ は ___ です か？ — 2000円 です。',
            '¿Cuánto cuesta esta camisa? — 2000 yenes.',
            'いくら',
            ['なん', 'どこ', 'だれ'],
            ['ja-shatsu', 'ja-ikura'],
            { id: 'ja.ex.pqxkufkh9ayw3m', skill: 'vocabulary' },
          ),
          ex.orderWords(
            'あの ぼうし を ください',
            'Deme aquel sombrero, por favor.',
            ['ja-boushi', 'ja-kudasai'],
            { id: 'ja.ex.wt554or5j3g564' },
          ),
          ex.translateWrite(
            'Deme esos zapatos, por favor.',
            'その くつ を ください。',
            ['ja-kutsu', 'ja-kudasai'],
            { id: 'ja.ex.y28b8yjt7aky4f', acceptedAnswers: ['すみません、 その くつ を ください。'] },
          ),
          ex.shortAnswer(
            'いらっしゃいませ。',
            '¡Bienvenido! (Pide la camisa que tienes en la mano: «esta camisa».)',
            'この シャツ を ください。',
            ['すみません、 この シャツ を ください。', 'これ を ください。'],
            ['ja-shatsu', 'ja-kudasai', 'ja-irasshaimase'],
            { id: 'ja.ex.yli6mh1iw68guh' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'たかい, やすい, 大きい, 小さい',
        objective: 'Decir si algo es caro o barato, grande o pequeño.',
        intro: {
          explanation:
            'たかい (caro; también alto), やすい (barato), 大きい (grande) y 小さい (pequeño) son adjetivos -i: terminan en い. Van delante del sustantivo, sin nada en medio (やすい くつ: zapatos baratos), o al final con です (この くつ は たかい です: estos zapatos son caros). 大きい se lee おおきい y 小さい, ちいさい.',
          examples: [
            { target: 'この くつ は たかい です。', base: 'Estos zapatos son caros.' },
            { target: 'やすい くつ は ありません か？', base: '¿No hay zapatos baratos?' },
          ],
        },
        takeaways: [
          'Puedes poner un adjetivo -i delante del sustantivo: 大きい かばん.',
          'Puedes decir cómo es algo con adjetivo + です: たかい です.',
        ],
        exercises: [
          ex.translationChoice(
            'たかい',
            'caro; alto',
            ['barato', 'grande', 'pequeño'],
            ['ja-takai'],
            { id: 'ja.ex.iet5ta876nz6ep' },
          ),
          ex.matchPairs(
            [
              ['たかい', 'caro'],
              ['やすい', 'barato'],
              ['大きい', 'grande'],
              ['小さい', 'pequeño'],
            ],
            ['ja-takai', 'ja-yasui', 'ja-oukii', 'ja-chiisai'],
            { id: 'ja.ex.h5cg0j41xloli9' },
          ),
          ex.listenChoice(
            'この かばん は 大きい です。',
            ['この かばん は 小さい です。', 'この かばん は たかい です。', 'この かばん は やすい です。'],
            ['ja-oukii'],
            { id: 'ja.ex.jh78u7f9e6ejzv' },
          ),
          ex.fillBlank(
            'この シャツ は 500円 です。 ___ です。',
            'Esta camisa cuesta 500 yenes. Es barata.',
            'やすい',
            ['たかい', '大きい', '小さい'],
            ['ja-yasui'],
            { id: 'ja.ex.e3kxj26mj5e3td', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            '___ くつ は ありません か？',
            '¿No hay zapatos pequeños?',
            '小さい',
            ['大きい', 'たかい', 'やすい'],
            ['ja-chiisai', 'ja-kutsu'],
            {
              id: 'ja.ex.es25v1438vm3sx',
              skill: 'vocabulary',
              explanation: 'El adjetivo -i va delante del sustantivo sin nada en medio: 小さい くつ.',
            },
          ),
          question(
            'ja.ex.u1dl69frkqb92a',
            KUTSU,
            '¿Cuánto cuestan los primeros zapatos que mira Ana?',
            '8000 yenes.',
            ['3000 yenes.', '800 yenes.', '300 yenes.'],
            ['ja-en', 'ja-ikura'],
            'El señor Yamada dice «8000円 です» (はっせんえん).',
          ),
          question(
            'ja.ex.6l5nsf463zleib',
            KUTSU,
            '¿Qué compra Ana al final?',
            'Unos zapatos más baratos, de 3000 yenes.',
            ['Los zapatos de 8000 yenes.', 'Nada: todo es caro.', 'Un sombrero.'],
            ['ja-yasui', 'ja-takai', 'ja-kudasai'],
            'Ana dice «たかい です» y pide zapatos baratos; luego dice «これ を ください» por los de 3000円.',
          ),
          ex.orderWords(
            '小さい ぼうし を ください',
            'Deme un sombrero pequeño, por favor.',
            ['ja-chiisai', 'ja-kudasai'],
            { id: 'ja.ex.6m012qh08noywn' },
          ),
          ex.translateWrite(
            'Estos zapatos son caros.',
            'この くつ は たかい です。',
            ['ja-takai', 'ja-kutsu'],
            { id: 'ja.ex.r8nvr27groisd4' },
          ),
          ex.shortAnswer(
            'その かばん は 大きい です か？',
            '¿Ese bolso es grande? (Responde que sí, que es grande.)',
            'はい、 大きい です。',
            ['はい、 この かばん は 大きい です。', 'はい、 大きい かばん です。'],
            ['ja-oukii'],
            { id: 'ja.ex.w7ic08bkdq7ku0' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'あかい, あおい, しろい, くろい',
        objective: 'Elegir ropa por su color.',
        intro: {
          explanation:
            'Los colores básicos también son adjetivos -i: あかい (rojo), あおい (azul), しろい (blanco) y くろい (negro). Funcionan igual que たかい: delante del sustantivo (あかい シャツ: camisa roja) o con です (この シャツ は あかい です). En japonés el color no cambia con el género ni con el número.',
          examples: [
            { target: 'あかい シャツ を ください。', base: 'Deme la camisa roja, por favor.' },
            { target: 'この ぼうし は くろい です。', base: 'Este sombrero es negro.' },
          ],
        },
        takeaways: [
          'Puedes nombrar los colores あかい, あおい, しろい y くろい.',
          'Puedes pedir algo por su color: しろい くつ を ください.',
        ],
        exercises: [
          ex.imageChoice('🔴', 'あかい', ['あおい', 'しろい', 'くろい'], ['ja-akai'], {
            id: 'ja.ex.n6d0fg0movbzk5',
          }),
          ex.imageChoice('🔵', 'あおい', ['あかい', 'くろい', 'しろい'], ['ja-aoi'], {
            id: 'ja.ex.2h06kwj611ivls',
          }),
          ex.matchPairs(
            [
              ['あかい', 'rojo'],
              ['あおい', 'azul'],
              ['しろい', 'blanco'],
              ['くろい', 'negro'],
            ],
            ['ja-akai', 'ja-aoi', 'ja-shiroi', 'ja-kuroi'],
            { id: 'ja.ex.x7v8ad2b0lpvs0' },
          ),
          ex.listenChoice(
            'しろい シャツ を ください。',
            ['くろい シャツ を ください。', 'しろい くつ を ください。', 'あおい シャツ を ください。'],
            ['ja-shiroi', 'ja-shatsu'],
            { id: 'ja.ex.00kjtzrz38jg6y' },
          ),
          ex.fillBlank(
            '___ ぼうし は いくら です か？',
            '¿Cuánto cuesta el sombrero negro?',
            'くろい',
            ['しろい', 'あかい', 'あおい'],
            ['ja-kuroi', 'ja-boushi'],
            { id: 'ja.ex.r5tcr5xc35glh2', skill: 'vocabulary' },
          ),
          question(
            'ja.ex.nk3r2ess3wn4uw',
            SEERU,
            '¿Cuánto cuesta la camisa blanca?',
            '1000 yenes.',
            ['1500 yenes.', '800 yenes.', '5000 yenes.'],
            ['ja-shiroi', 'ja-shatsu', 'ja-en'],
            'El cartel dice «しろい シャツ 1000円»: せんえん.',
          ),
          question(
            'ja.ex.pkresol1f0mj15',
            SEERU,
            '¿Qué cuesta 800 yenes?',
            'La gorra azul.',
            ['La camisa roja.', 'Los zapatos negros.', 'La camisa blanca.'],
            ['ja-aoi', 'ja-boushi'],
            'El cartel dice «あおい ぼうし 800円».',
          ),
          ex.orderWords(
            'あの あかい くつ は 3000円 です',
            'Aquellos zapatos rojos cuestan 3000 yenes.',
            ['ja-akai', 'ja-kutsu', 'ja-en'],
            { id: 'ja.ex.h593qvk4evzl9n' },
          ),
          ex.translateWrite(
            'Deme la camisa azul, por favor.',
            'あおい シャツ を ください。',
            ['ja-aoi', 'ja-shatsu', 'ja-kudasai'],
            {
              id: 'ja.ex.53jxp4d6ljfqyh',
              acceptedAnswers: ['その あおい シャツ を ください。', 'この あおい シャツ を ください。'],
            },
          ),
          ex.shortAnswer(
            'いらっしゃいませ。',
            '¡Bienvenido! (Pide unos zapatos blancos.)',
            'しろい くつ を ください。',
            ['すみません、 しろい くつ を ください。'],
            ['ja-shiroi', 'ja-kutsu', 'ja-kudasai'],
            { id: 'ja.ex.05e9he0bs8c6nv' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'ぜんぶ で いくら です か',
        objective: 'Comprar varias cosas, entender precios en miles y pagar el total.',
        intro: {
          explanation:
            'Los miles se dicen con せん: 1000円 es せんえん, 2000円 にせんえん, 5000円 ごせんえん. Ojo: 3000 es さんぜん y 8000 es はっせん. ぜんぶ で es «en total»: ぜんぶ で 3500円 です. En Japón no se deja propina: pagas lo que dice el precio, y dejar dinero de más puede incomodar.',
          examples: [
            { target: 'ぜんぶ で いくら です か？', base: '¿Cuánto es en total?' },
            { target: 'ぜんぶ で 3000円 です。', base: 'Son 3000 yenes en total.' },
          ],
        },
        takeaways: [
          'Puedes entender precios en miles, como 3000円 (さんぜんえん) y 8000円 (はっせんえん).',
          'Puedes preguntar el total con ぜんぶ で いくら です か.',
        ],
        exercises: [
          question(
            'ja.ex.gkldz3gga6006p',
            BOUSHI,
            '¿Cuánto paga Carlos en total?',
            '3500 yenes.',
            ['2000 yenes.', '1500 yenes.', '5000 yenes.'],
            ['ja-en', 'ja-ikura'],
            'El señor Yamada dice «ぜんぶ で 3500円 です».',
          ),
          question(
            'ja.ex.yojfrcljccruq2',
            BOUSHI,
            '¿Qué compra Carlos?',
            'Un sombrero grande y una camisa pequeña.',
            ['Un sombrero pequeño y una camisa grande.', 'Sólo un sombrero.', 'Unos zapatos y una camisa.'],
            ['ja-oukii', 'ja-chiisai', 'ja-boushi', 'ja-shatsu'],
            'Carlos pide «あの ぼうし と この 小さい シャツ», y el sombrero era «あの 大きい ぼうし».',
          ),
          ex.listenChoice(
            'ぜんぶ で 3000円 です。',
            ['ぜんぶ で 8000円 です。', 'ぜんぶ で 3500円 です。', 'ぜんぶ で 1000円 です。'],
            ['ja-en'],
            {
              id: 'ja.ex.0ni5nj22i909hr',
              explanation: '3000 se dice さんぜん y 8000, はっせん.',
            },
          ),
          ex.fillBlank(
            'この シャツ ___ 1500円 です。',
            'Esta camisa cuesta 1500 yenes.',
            'は',
            ['を', 'で', 'へ'],
            ['ja-shatsu', 'ja-en'],
            { id: 'ja.ex.tpvf0cp4kj4a9m', explanation: 'De qué se habla (el tema) va con は: この シャツ は….' },
          ),
          ex.translationChoice(
            '小さい',
            'pequeño',
            ['grande', 'barato', 'caro; alto'],
            ['ja-chiisai'],
            { id: 'ja.ex.hq45gwe1rvd1wx' },
          ),
          ex.orderWords(
            'この しろい シャツ は 2000円 です',
            'Esta camisa blanca cuesta 2000 yenes.',
            ['ja-shiroi', 'ja-shatsu', 'ja-en'],
            { id: 'ja.ex.tamg3b7rm7h0d2' },
          ),
          ex.translateWrite(
            '¿Cuánto cuesta ese sombrero rojo?',
            'その あかい ぼうし は いくら です か？',
            ['ja-akai', 'ja-boushi', 'ja-ikura'],
            { id: 'ja.ex.uc6utct43mugau', acceptedAnswers: ['すみません、 その あかい ぼうし は いくら です か？'] },
          ),
          ex.shortAnswer(
            'ぜんぶ で いくら です か？',
            '¿Cuánto es en total? (Responde que son 8000 yenes.)',
            '8000円 です。',
            ['ぜんぶ で 8000円 です。'],
            ['ja-en', 'ja-ikura'],
            { id: 'ja.ex.kxn2bhlwdw2xdj' },
          ),
        ],
      },
    ],
  },
};
