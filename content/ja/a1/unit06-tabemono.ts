import type { JaUnitDef } from '../../ja-course';
import { JA_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A1 U6 «Comida y bebida» (docs/JA_A1_A2.md): decir qué comes y qué tomas con を y los verbos
 * en ます / ません, preguntar con なに, decir que algo está rico (おいしい) y las frases de la mesa.
 * Puntos propios del japonés: el verbo va al final; を se escribe «wo» y se lee «o»; no hay plural
 * (やさい = verdura o verduras); なに antes de を y なん antes de です. Cultura: いただきます antes de
 * comer y ごちそうさま でした al terminar, siempre, también en casa; las palabras extranjeras van en
 * katakana (コーヒー, パン, ラーメン).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const UCHI = dialogue(
  'ja.stim.a1-u6-uchi',
  'María cena en la casa de la familia Tanaka.',
  [
    ['田中', 'マリア さん、さかな を 食べます か？'],
    ['マリア', 'はい、食べます。にく は 食べません。'],
    ['田中', 'じゃあ、すし を どうぞ。'],
    ['マリア', 'いただきます！ この すし は おいしい です！'],
    ['田中', 'おちゃ も どうぞ。'],
    ['マリア', 'ありがとう ございます。ごちそうさま でした。'],
  ],
  JA_A1_RATE,
);

const POST = reading(
  'ja.stim.a1-u6-post',
  'post',
  'Kenta cuenta en una red social qué come y qué toma.',
  [
    'わたし は にく を 食べません。',
    'さかな と やさい を 食べます。',
    'コーヒー は 飲みません。おちゃ を 飲みます。',
    'すし は おいしい です！',
  ],
  { from: 'けんた' },
);

export const JA_A1_U06: JaUnitDef = {
  names: ['田中', 'マリア', 'けんた'],
  support: ['なに', 'どうぞ'],
  readings: { 田中: 'Tanaka' },
  unit: {
    position: 6,
    title: 'Comida y bebida',
    titleEn: 'たべもの',
    description:
      'Qué comes y qué tomas: を, 食べます / 飲みます y su negativo ません, おいしい, いただきます y ごちそうさま でした.',
    emoji: '🍙',
    objective:
      'Puedes decir qué comes y qué tomas (y qué no), preguntar qué come alguien, decir que algo está rico y usar las frases de la mesa.',
    grammar: {
      title: 'X を 食べます / 飲みます · ません',
      explanation:
        'El verbo va siempre al final y no cambia con la persona: 食べます es «como», «comes», «come»… Lo que se come o se toma va con を (se escribe «wo» y se lee «o»): 水 を 飲みます. Para el negativo, ます pasa a ません: 食べません. La forma en ます sirve para el presente, los hábitos y el futuro. Para preguntar qué: なに を 食べます か？ No hay artículos ni plural: さかな es «pescado», «el pescado» o «los pescados».',
      examples: [
        { target: '水 を 飲みます。', base: 'Tomo agua.' },
        { target: 'にく を 食べません。', base: 'No como carne.' },
        { target: 'なに を 食べます か？ — すし を 食べます。', base: '¿Qué comes? — Como sushi.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U6). Revisar la naturalidad del diálogo en la mesa (すし を どうぞ, おちゃ も どうぞ), el uso de は en las negativas (にく は 食べません) y si la traducción «¡a comer! (antes de comer)» de いただきます es aceptable. Sin revisión nativa.',
    },
    words: [
      w(
        'ja-tabemasu',
        '食べます',
        'tabemasu',
        'comer',
        'わたし は パン を 食べます。',
        'Como pan.',
        ['verb-ichidan'],
        {
          acceptedTexts: ['たべます'],
          emoji: '🍽️',
        },
      ),
      w(
        'ja-nomimasu',
        '飲みます',
        'nomimasu',
        'beber, tomar',
        '田中 さん は コーヒー を 飲みます。',
        'Tanaka toma café.',
        ['verb-godan'],
        { acceptedTexts: ['のみます'], emoji: '🥤' },
      ),
      w('ja-mizu', '水', 'mizu', 'agua', '水 を 飲みます。', 'Tomo agua.', [], {
        acceptedTexts: ['みず'],
        emoji: '💧',
      }),
      w('ja-ocha', 'おちゃ', 'ocha', 'té', 'おちゃ を 飲みます か？', '¿Tomas té?', [], {
        emoji: '🍵',
        acceptedTranslations: ['té verde'],
      }),
      w('ja-kouhii', 'コーヒー', 'kōhī', 'café', 'コーヒー は 飲みません。', 'No tomo café.', [], {
        emoji: '☕',
      }),
      w('ja-gohan', 'ごはん', 'gohan', 'arroz, comida', 'ごはん を 食べます。', 'Como arroz.', [], {
        emoji: '🍚',
      }),
      w('ja-pan', 'パン', 'pan', 'pan', 'パン を 食べません。', 'No como pan.', [], {
        emoji: '🍞',
      }),
      w('ja-sushi', 'すし', 'sushi', 'sushi', 'すし は おいしい です。', 'El sushi es rico.', [], {
        emoji: '🍣',
      }),
      w('ja-raamen', 'ラーメン', 'rāmen', 'ramen', 'ラーメン を 食べます。', 'Como ramen.', [], {
        emoji: '🍜',
      }),
      w('ja-yasai', 'やさい', 'yasai', 'verduras', 'やさい を 食べます。', 'Como verduras.', [], {
        emoji: '🥦',
        acceptedTranslations: ['verdura', 'vegetales'],
      }),
      w(
        'ja-kudamono',
        'くだもの',
        'kudamono',
        'fruta',
        'くだもの は おいしい です。',
        'La fruta es rica.',
        [],
        { emoji: '🍎', acceptedTranslations: ['frutas'] },
      ),
      w('ja-niku', 'にく', 'niku', 'carne', 'にく を 食べません。', 'No como carne.', [], {
        emoji: '🥩',
      }),
      w(
        'ja-sakana',
        'さかな',
        'sakana',
        'pescado',
        'さかな を 食べます か？',
        '¿Comes pescado?',
        [],
        {
          emoji: '🐟',
          acceptedTranslations: ['pez'],
        },
      ),
      w('ja-p-o', 'を', 'o', 'partícula de objeto', 'おちゃ を 飲みます。', 'Tomo té.', [
        'particle',
      ]),
      w(
        'ja-oishii',
        'おいしい',
        'oishii',
        'rico, sabroso',
        'この ラーメン は おいしい です。',
        'Este ramen es rico.',
        ['i-adjective'],
        { emoji: '😋', acceptedTranslations: ['delicioso'] },
      ),
      w(
        'ja-itadakimasu',
        'いただきます',
        'itadakimasu',
        '¡a comer! (antes de comer)',
        'いただきます！',
        '¡A comer!',
        ['expression'],
        { acceptedTranslations: ['buen provecho'] },
      ),
      w(
        'ja-gochisousama-deshita',
        'ごちそうさま でした',
        'gochisōsama deshita',
        'gracias por la comida (al terminar)',
        'ごちそうさま でした。おいしかった です。',
        'Gracias por la comida. Estuvo rico.',
        ['expression'],
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: '食べます、飲みます',
        objective: 'Decir qué tomas y qué comes con を.',
        intro: {
          explanation:
            'En japonés el verbo va al final: 水 を 飲みます (agua · を · tomo). を marca lo que comes o tomas; se escribe «wo», pero se lee «o». 食べます es comer y 飲みます es beber o tomar. La forma en ます es cortés y no cambia con la persona.',
          examples: [
            { target: '水 を 飲みます。', base: 'Tomo agua.' },
            { target: 'わたし は コーヒー を 飲みます。', base: 'Yo tomo café.' },
          ],
        },
        takeaways: [
          'Puedes decir qué tomas con を 飲みます.',
          'Sabes que el verbo va al final de la frase.',
        ],
        exercises: [
          ex.translationChoice(
            '食べます',
            'comer',
            ['beber, tomar', 'hay, estar (personas y animales)', 'ser (es, soy)'],
            ['ja-tabemasu'],
            { id: 'ja.ex.9148e0172e2m88' },
          ),
          ex.translationChoice('水', 'agua', ['té', 'café', 'arroz, comida'], ['ja-mizu'], {
            id: 'ja.ex.9zmm71id84x0ai',
          }),
          ex.matchPairs(
            [
              ['飲みます', 'beber, tomar'],
              ['おちゃ', 'té'],
              ['コーヒー', 'café'],
              ['水', 'agua'],
            ],
            ['ja-nomimasu', 'ja-ocha', 'ja-kouhii', 'ja-mizu'],
            { id: 'ja.ex.ocvy0zcmlqhfhy' },
          ),
          ex.fillBlank('おちゃ ___ 飲みます。', 'Tomo té.', 'を', ['が', 'と', 'の'], ['ja-p-o'], {
            id: 'ja.ex.r7z6zkx41uz10v',
            explanation: 'Lo que comes o tomas va con を (se lee «o»).',
          }),
          ex.listenChoice(
            'コーヒー を 飲みます。',
            ['おちゃ を 飲みます。', '水 を 飲みます。', 'コーヒー を 飲みません。'],
            ['ja-kouhii', 'ja-nomimasu'],
            { id: 'ja.ex.1bxjrd5p5oyotp' },
          ),
          ex.fillBlank(
            '水 を ___。',
            'Tomo agua.',
            '飲みます',
            ['食べます', 'います', 'です'],
            ['ja-nomimasu', 'ja-mizu'],
            { id: 'ja.ex.cnquh05hnf2po6', skill: 'vocabulary' },
          ),
          ex.orderWords('わたし は おちゃ を 飲みます', 'Yo tomo té.', ['ja-ocha', 'ja-p-o'], {
            id: 'ja.ex.uzsyeu4l1387ic',
          }),
          ex.listenChoice(
            'けんた さん は 水 を 飲みます か？',
            [
              'けんた さん は おちゃ を 飲みます か？',
              'けんた さん は コーヒー を 飲みます か？',
              'けんた さん は 水 を 食べます か？',
            ],
            ['ja-mizu', 'ja-nomimasu'],
            { id: 'ja.ex.okkt6jae8uer1q' },
          ),
          ex.translateWrite('Tomo café.', 'コーヒー を 飲みます。', ['ja-kouhii', 'ja-p-o'], {
            id: 'ja.ex.5zpu4nd8ougny0',
            acceptedAnswers: ['わたし は コーヒー を 飲みます。'],
          }),
          ex.translateWrite('¿Tomas té?', 'おちゃ を 飲みます か？', ['ja-ocha', 'ja-nomimasu'], {
            id: 'ja.ex.micl12c6d355mg',
          }),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'ごはん と パン',
        objective: 'Decir qué comes y qué no comes.',
        intro: {
          explanation:
            'Para el negativo, ます pasa a ません: 食べます → 食べません, 飲みます → 飲みません. ごはん es el arroz cocido y también «la comida». En japonés no hay plural: やさい es «verdura» o «verduras». と une las comidas: ごはん と さかな.',
          examples: [
            { target: 'にく を 食べません。', base: 'No como carne.' },
            { target: 'ごはん と さかな を 食べます。', base: 'Como arroz y pescado.' },
          ],
        },
        takeaways: [
          'Puedes decir qué comes: ごはん, パン, やさい, くだもの, にく, さかな.',
          'Puedes decir qué no comes con ません.',
        ],
        exercises: [
          ex.translationChoice('さかな', 'pescado', ['carne', 'verduras', 'fruta'], ['ja-sakana'], {
            id: 'ja.ex.9qo9rst0d43row',
          }),
          ex.translationChoice('ごはん', 'arroz, comida', ['pan', 'fruta', 'té'], ['ja-gohan'], {
            id: 'ja.ex.jt1x7b011n1pfy',
          }),
          ex.matchPairs(
            [
              ['パン', 'pan'],
              ['やさい', 'verduras'],
              ['くだもの', 'fruta'],
              ['にく', 'carne'],
            ],
            ['ja-pan', 'ja-yasai', 'ja-kudamono', 'ja-niku'],
            { id: 'ja.ex.rbpx1r8giaqh0c' },
          ),
          ex.fillBlank(
            'にく を ___。',
            'No como carne.',
            '食べません',
            ['食べます', '飲みません', 'いません'],
            ['ja-niku', 'ja-tabemasu'],
            { id: 'ja.ex.prmu92wmb6p1by', explanation: 'El negativo de 食べます es 食べません.' },
          ),
          ex.listenChoice(
            'ごはん と さかな を 食べます。',
            [
              'ごはん と にく を 食べます。',
              'パン と さかな を 食べます。',
              'ごはん と さかな を 食べません。',
            ],
            ['ja-gohan', 'ja-sakana'],
            { id: 'ja.ex.xqwfmiohbf93r8' },
          ),
          ex.fillBlank(
            'マリア さん は ___ を 食べません。',
            'María no come carne.',
            'にく',
            ['さかな', 'やさい', 'くだもの'],
            ['ja-niku'],
            { id: 'ja.ex.eq47o0gntnw8a1', skill: 'vocabulary' },
          ),
          ex.orderWords(
            'わたし は パン を 食べません',
            'Yo no como pan.',
            ['ja-pan', 'ja-tabemasu'],
            {
              id: 'ja.ex.gxjbs2i7aaxdeg',
            },
          ),
          ex.listenChoice(
            'やさい と くだもの を 食べます。',
            [
              'やさい と にく を 食べます。',
              'さかな と くだもの を 食べます。',
              'やさい と くだもの を 食べません。',
            ],
            ['ja-yasai', 'ja-kudamono'],
            { id: 'ja.ex.daz9hlyuovtyes' },
          ),
          ex.translateWrite(
            'No como pescado.',
            'さかな を 食べません。',
            ['ja-sakana', 'ja-tabemasu'],
            {
              id: 'ja.ex.cyc8amwn1chj1d',
              acceptedAnswers: ['さかな は 食べません。', 'わたし は さかな を 食べません。'],
            },
          ),
          ex.shortAnswer(
            'やさい を 食べます か？',
            '¿Comes verduras? (Responde que sí.)',
            'はい、食べます。',
            ['はい、やさい を 食べます。', 'はい。食べます。'],
            ['ja-yasai', 'ja-tabemasu'],
            { id: 'ja.ex.3bjxgve7fct45d' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'すし は おいしい です',
        objective: 'Decir que algo está rico y preguntar qué come alguien.',
        intro: {
          explanation:
            'おいしい es «rico, sabroso»: すし は おいしい です. Delante de una comida también funciona: おいしい すし. Para preguntar «qué» antes de を se dice なに: なに を 食べます か？ (antes de です se dice なん: なん です か). Las palabras que vienen de otros idiomas se escriben en katakana: ラーメン, コーヒー, パン.',
          examples: [
            { target: 'この ラーメン は おいしい です。', base: 'Este ramen es rico.' },
            {
              target: 'なに を 食べます か？ — すし を 食べます。',
              base: '¿Qué comes? — Como sushi.',
            },
          ],
        },
        takeaways: [
          'Puedes decir que una comida está rica con おいしい です.',
          'Puedes preguntar qué come alguien con なに を 食べます か？',
        ],
        exercises: [
          ex.translationChoice(
            'おいしい',
            'rico, sabroso',
            ['pescado', 'comer', 'té'],
            ['ja-oishii'],
            { id: 'ja.ex.143zhx33mt3hvi' },
          ),
          ex.listenChoice(
            'すし は おいしい です。',
            ['すし を 食べます。', 'ラーメン は おいしい です。', 'すし は おいしい です か？'],
            ['ja-sushi', 'ja-oishii'],
            { id: 'ja.ex.q51vtv7odoknmm' },
          ),
          ex.fillBlank(
            '___ を 食べます か？',
            '¿Qué comes?',
            'なに',
            ['なん', 'だれ', 'どこ'],
            ['ja-tabemasu'],
            {
              id: 'ja.ex.gsivr9arkyn5cq',
              explanation: 'Antes de を se dice なに; なん va antes de です (なん です か).',
            },
          ),
          ex.translationChoice('ラーメン', 'ramen', ['sushi', 'pan', 'café'], ['ja-raamen'], {
            id: 'ja.ex.e77t9y1clivmky',
          }),
          ex.matchPairs(
            [
              ['すし', 'sushi'],
              ['ラーメン', 'ramen'],
              ['おいしい', 'rico, sabroso'],
              ['くだもの', 'fruta'],
            ],
            ['ja-sushi', 'ja-raamen', 'ja-oishii', 'ja-kudamono'],
            { id: 'ja.ex.86ngdm159jbbpx' },
          ),
          ex.fillBlank(
            'この コーヒー は ___ です。',
            'Este café es rico.',
            'おいしい',
            ['さかな', '飲みます', 'なに'],
            ['ja-oishii'],
            { id: 'ja.ex.jvqjw0ggxt8s8t', skill: 'vocabulary' },
          ),
          ex.orderWords(
            'この すし は おいしい です',
            'Este sushi es rico.',
            ['ja-sushi', 'ja-oishii'],
            {
              id: 'ja.ex.w2tpp3tvc8uxn6',
            },
          ),
          ex.translateWrite(
            'El ramen es rico.',
            'ラーメン は おいしい です。',
            ['ja-raamen', 'ja-oishii'],
            {
              id: 'ja.ex.4vkl43ktmqt73q',
            },
          ),
          ex.shortAnswer(
            'なに を 食べます か？',
            '¿Qué comes? (Responde que comes sushi.)',
            'すし を 食べます。',
            ['すし です。', 'わたし は すし を 食べます。'],
            ['ja-sushi', 'ja-tabemasu'],
            { id: 'ja.ex.xvrme4c2nqct22' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'いただきます',
        objective: 'Usar las frases de antes y después de comer.',
        intro: {
          explanation:
            'Antes de comer se dice いただきます (literalmente «recibo»): es un agradecimiento por la comida. Al terminar se dice ごちそうさま でした. Se dicen siempre, también en casa y aunque comas solo. Si alguien te ofrece algo, dice どうぞ («adelante, sírvete»). Después de comer puedes decir おいしかった です (estuvo rico): es el pasado de おいしい です.',
          examples: [
            { target: 'いただきます！', base: '¡A comer!' },
            {
              target: 'ごちそうさま でした。おいしかった です。',
              base: 'Gracias por la comida. Estuvo rico.',
            },
          ],
        },
        takeaways: [
          'Puedes decir いただきます antes de comer y ごちそうさま でした al terminar.',
          'Puedes decir que la comida estuvo rica con おいしかった です.',
        ],
        exercises: [
          ex.translationChoice(
            'いただきます',
            '¡a comer! (antes de comer)',
            ['gracias por la comida (al terminar)', 'muchas gracias', 'disculpe'],
            ['ja-itadakimasu'],
            { id: 'ja.ex.cpm5edc7i4mpo5' },
          ),
          ex.translationChoice(
            'ごちそうさま でした',
            'gracias por la comida (al terminar)',
            ['¡a comer! (antes de comer)', 'mucho gusto', 'que descanses'],
            ['ja-gochisousama-deshita'],
            { id: 'ja.ex.oro2g4xvcz7094' },
          ),
          question(
            'ja.ex.3jjtcnbzt01wmp',
            UCHI,
            '¿Qué no come María?',
            'Carne.',
            ['Pescado.', 'Sushi.', 'Arroz.'],
            ['ja-niku', 'ja-tabemasu'],
            'María dice «にく は 食べません».',
          ),
          question(
            'ja.ex.nwc1k0pddk0mvn',
            UCHI,
            '¿Qué le parece el sushi a María?',
            'Le parece rico.',
            ['No le gusta.', 'No lo come.', 'No lo dice.'],
            ['ja-oishii', 'ja-itadakimasu'],
            'Después de decir «いただきます», María dice «この すし は おいしい です».',
          ),
          ex.listenChoice(
            'ごちそうさま でした。おいしかった です。',
            [
              'いただきます。おいしい です。',
              'ごちそうさま でした。',
              'ありがとう ございます。おいしかった です。',
            ],
            ['ja-gochisousama-deshita', 'ja-oishii'],
            { id: 'ja.ex.ocvs5x2sqslth1' },
          ),
          ex.fillBlank(
            'おいしかった です。___。',
            'Estuvo rico. Gracias por la comida.',
            'ごちそうさま でした',
            ['いただきます', 'はじめまして', 'おやすみなさい'],
            ['ja-gochisousama-deshita'],
            {
              id: 'ja.ex.lepsj2qewkzc8r',
              skill: 'vocabulary',
              explanation: 'Al terminar de comer se dice ごちそうさま でした.',
            },
          ),
          ex.matchPairs(
            [
              ['いただきます', '¡a comer! (antes de comer)'],
              ['ごちそうさま でした', 'gracias por la comida (al terminar)'],
              ['おいしい', 'rico, sabroso'],
              ['食べます', 'comer'],
            ],
            ['ja-itadakimasu', 'ja-gochisousama-deshita', 'ja-oishii', 'ja-tabemasu'],
            { id: 'ja.ex.8vgiad2da3klwh' },
          ),
          ex.translateWrite(
            'Gracias por la comida. Estuvo rico.',
            'ごちそうさま でした。おいしかった です。',
            ['ja-gochisousama-deshita', 'ja-oishii'],
            { id: 'ja.ex.6voxzvo3amcyvv' },
          ),
          ex.shortAnswer(
            'すし です。どうぞ。',
            'Es sushi. Sírvete. (Responde lo que se dice antes de comer.)',
            'いただきます。',
            ['いただきます！', 'ありがとう ございます。いただきます。'],
            ['ja-itadakimasu'],
            { id: 'ja.ex.rbjiiqqcnwwi6d' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'なに を 食べます か',
        objective: 'Contar qué comes y qué tomas, y entender a otros.',
        intro: {
          explanation:
            'Con lo que ya sabes puedes contar tus costumbres en la mesa: qué comes (を 食べます), qué no (を 食べません) y qué tomas. Para lo que no comes o no tomas se suele usar は en lugar de を: コーヒー は 飲みません (café, no tomo).',
          examples: [
            { target: 'さかな と やさい を 食べます。', base: 'Como pescado y verduras.' },
            { target: 'コーヒー は 飲みません。', base: 'No tomo café.' },
          ],
        },
        takeaways: [
          'Puedes contar qué comes y qué tomas, y qué no.',
          'Puedes entender un texto corto sobre las comidas de otra persona.',
        ],
        exercises: [
          question(
            'ja.ex.2aabvecbbe4c5f',
            POST,
            '¿Qué toma Kenta?',
            'Té.',
            ['Café.', 'Agua.', 'Café y té.'],
            ['ja-ocha', 'ja-nomimasu'],
            'Kenta escribe «コーヒー は 飲みません。おちゃ を 飲みます».',
          ),
          question(
            'ja.ex.nyd93riw3nmxep',
            POST,
            '¿Qué come Kenta?',
            'Pescado y verduras.',
            ['Carne y verduras.', 'Pan y fruta.', 'Carne y pescado.'],
            ['ja-sakana', 'ja-yasai'],
            'Escribe «さかな と やさい を 食べます»; carne no come.',
          ),
          ex.listenChoice(
            '水 を 飲みません。',
            ['水 を 飲みます。', 'おちゃ を 飲みません。', 'コーヒー を 飲みません。'],
            ['ja-mizu', 'ja-nomimasu'],
            { id: 'ja.ex.2clmvb9rfe0sqj' },
          ),
          ex.imageChoice('🍣', 'すし', ['ラーメン', 'パン', 'にく'], ['ja-sushi'], {
            id: 'ja.ex.guyod5g0tbxtuu',
          }),
          ex.imageChoice('🍞', 'パン', ['ごはん', 'にく', 'くだもの'], ['ja-pan'], {
            id: 'ja.ex.m9bfmsfe0j9paj',
          }),
          ex.fillBlank(
            'くだもの ___ 食べます。',
            'Como fruta.',
            'を',
            ['が', 'と', 'の'],
            ['ja-p-o', 'ja-kudamono'],
            { id: 'ja.ex.r3hnw65l3jovoh' },
          ),
          ex.orderWords(
            'ごはん と やさい を 食べます',
            'Como arroz y verduras.',
            ['ja-gohan', 'ja-yasai'],
            {
              id: 'ja.ex.vhbq9oveetbqgw',
            },
          ),
          ex.translateWrite(
            'No tomo café. Tomo agua.',
            'コーヒー は 飲みません。水 を 飲みます。',
            ['ja-kouhii', 'ja-mizu', 'ja-nomimasu'],
            { id: 'ja.ex.tu8j49819qi35q', acceptedAnswers: ['コーヒー を 飲みません。水 を 飲みます。'] },
          ),
          ex.translateWrite('¿Comes carne?', 'にく を 食べます か？', ['ja-niku', 'ja-tabemasu'], {
            id: 'ja.ex.zjzog8fw4z2ulw',
          }),
        ],
      },
    ],
  },
};
