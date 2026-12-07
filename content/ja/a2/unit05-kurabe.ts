import type { JaUnitDef } from '../../ja-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A2 U5 «Comparar» (docs/JA_A1_A2.md): comparar dos cosas con A は B より + adjetivo
 * (でんしゃ は バス より はやい です), preguntar con A と B と どちら が 〜 です か y responder con
 * B の ほう が 〜 です; el superlativo con 〜の なか で X が いちばん 〜 (y どれ / だれ para preguntar);
 * ずっと (mucho más); おなじ (igual, el mismo, sin の delante del sustantivo) y ちがいます (es distinto;
 * «no, no es así»). Adjetivos opuestos: ながい / みじかい, おもい / かるい, はやい / おそい,
 * ひろい / せまい. Contraste: el adjetivo no cambia (no hay «más»): la comparación la hace より; どちら
 * para dos cosas, どれ para tres o más.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const KABAN = dialogue(
  'ja.stim.a2-u5-kaban',
  'En una tienda, アナ y ゆい eligen una mochila para un viaje.',
  [
    ['アナ', 'ゆい さん、この かばん と あの かばん と どちら が いい です か？'],
    ['ゆい', 'この かばん は 大きい です が、おもい です よ。'],
    ['アナ', 'あの かばん は どう です か？'],
    ['ゆい', 'あの かばん の ほう が かるい です。でも ちょっと たかい です。'],
    ['アナ', 'かるい ほう が いい です。あの かばん を ください。'],
  ],
);

const HEYA = reading(
  'ja.stim.a2-u5-heya',
  'message',
  'ルイス busca dónde vivir y le escribe a アナ sobre los cuartos que vio.',
  [
    'アナ さん、きょう へや を 見ました。',
    'えき の ちかく の へや は せまい です。',
    'こうえん の となり の へや は ひろくて しずか です。でも えき から とおい です。',
    'まち の なか の へや が いちばん たかい です。',
    'わたし は こうえん の となり の へや が いちばん すき です。',
  ],
  { from: 'ルイス', to: 'アナ' },
);

const RYOKOU = dialogue(
  'ja.stim.a2-u5-ryokou',
  'ルイス le pregunta a 佐藤 さん cómo ir al monte Fuji.',
  [
    ['ルイス', '佐藤 さん、富士山 まで でんしゃ と バス と どちら が はやい です か？'],
    ['佐藤', 'バス の ほう が はやい です よ。でんしゃ より やすい です。'],
    ['ルイス', 'そう です か。じゃあ、バス に のります。'],
    ['佐藤', 'でも、しゅうまつ の バス は ちょっと おそい です。'],
    ['ルイス', 'じゃあ、きんようび に 行きます。'],
  ],
);

export const JA_A2_U05: JaUnitDef = {
  names: ['鈴木', '佐藤', 'ゆい', 'アナ', 'ルイス', 'マリア'],
  support: [],
  readings: {
    鈴木: 'Suzuki',
    佐藤: 'Satō',
  },
  unit: {
    position: 5,
    title: 'Comparar',
    titleEn: 'どちらが すきですか',
    description:
      'A は B より 〜; A と B と どちら が 〜; B の ほう が 〜; 〜の なか で いちばん; ずっと, おなじ y ちがいます. Largo y corto, pesado y liviano, rápido y lento, amplio y estrecho.',
    emoji: '⚖️',
    objective:
      'Puedes comparar dos cosas, preguntar cuál de las dos prefieres, decir cuál es la más de un grupo, y si dos cosas son iguales o distintas.',
    grammar: {
      title: 'より · どちら · ほう · いちばん',
      explanation:
        'El adjetivo japonés no cambia al comparar: la comparación la hace より (que). A は B より はやい です = A es más rápido que B. Para preguntar entre dos cosas: A と B と どちら が 〜 です か？ y se responde con B の ほう が 〜 です (B es más…). Para el superlativo: 〜の なか で X が いちばん 〜 です (de todos, X es el más…); para preguntar entre tres o más se usa どれ (cosas), だれ (personas) o どこ (lugares). ずっと refuerza la diferencia: ずっと はやい = mucho más rápido.',
      examples: [
        {
          target: 'でんしゃ は バス より はやい です。',
          base: 'El tren es más rápido que el autobús.',
        },
        {
          target: 'いぬ と ねこ と どちら が すき です か？ — ねこ の ほう が すき です。',
          base: '¿Qué te gusta más, los perros o los gatos? — Me gustan más los gatos.',
        },
        {
          target: 'スポーツ の なか で サッカー が いちばん すき です。',
          base: 'De todos los deportes, el que más me gusta es el fútbol.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A2 nuevo (U5). Revisar la naturalidad de «きせつ の なか で どれ が いちばん すき です か» (quizá いつ es más natural), «かるい ほう が いい です», ひろい para hablar del tamaño de un país, y que ちがいます se entienda en sus dos usos (ser distinto / «no, no es así»). Sin revisión nativa.',
    },
    words: [
      w(
        'ja-p-yori',
        'より',
        'yori',
        'que (al comparar)',
        'でんしゃ は バス より はやい です。',
        'El tren es más rápido que el autobús.',
        ['particle'],
        { acceptedTranslations: ['más que'] },
      ),
      w(
        'ja-hou',
        'ほう',
        'hō',
        'lado (al comparar)',
        'なつ より ふゆ の ほう が すき です。',
        'Me gusta más el invierno que el verano.',
        [],
        { acceptedTranslations: ['parte (al comparar)'] },
      ),
      w(
        'ja-ichiban',
        'いちばん',
        'ichiban',
        'el más, número uno',
        'かぞく の なか で あに が いちばん はやい です。',
        'En mi familia, mi hermano mayor es el más rápido.',
        [],
        { acceptedTranslations: ['el más', 'número uno', 'el mejor'], emoji: '🥇' },
      ),
      w(
        'ja-dochira',
        'どちら',
        'dochira',
        'cuál de los dos',
        'いぬ と ねこ と どちら が すき です か？',
        '¿Qué te gusta más, los perros o los gatos?',
        [],
        { acceptedTranslations: ['cuál'] },
      ),
      w(
        'ja-dore',
        'どれ',
        'dore',
        'cuál de todos',
        'どれ が いちばん やすい です か？',
        '¿Cuál es el más barato?',
        [],
      ),
      w(
        'ja-onaji',
        'おなじ',
        'onaji',
        'igual, el mismo',
        'この 本 と その 本 は おなじ です。',
        'Este libro y ese libro son iguales.',
        [],
        { acceptedTranslations: ['igual', 'el mismo', 'la misma'] },
      ),
      w(
        'ja-chigaimasu',
        'ちがいます',
        'chigaimasu',
        'ser distinto; no es así',
        'あの ひと は 鈴木 さん です か？ — いいえ、ちがいます。',
        '¿Aquella persona es el señor Suzuki? — No, no es él.',
        ['verb-godan'],
        { acceptedTranslations: ['es distinto', 'no es así', 'ser diferente'] },
      ),
      w(
        'ja-nagai',
        'ながい',
        'nagai',
        'largo',
        'この えいが は ながい です。',
        'Esta película es larga.',
        ['i-adjective'],
        { emoji: '📏' },
      ),
      w(
        'ja-mijikai',
        'みじかい',
        'mijikai',
        'corto',
        'この シャツ は ちょっと みじかい です。',
        'Esta camisa es un poco corta.',
        ['i-adjective'],
      ),
      w(
        'ja-omoi',
        'おもい',
        'omoi',
        'pesado',
        'この かばん は とても おもい です。',
        'Este bolso es muy pesado.',
        ['i-adjective'],
        { emoji: '🏋️' },
      ),
      w(
        'ja-karui',
        'かるい',
        'karui',
        'liviano',
        'この かさ は 小さくて かるい です。',
        'Este paraguas es pequeño y liviano.',
        ['i-adjective'],
        { acceptedTranslations: ['ligero'], emoji: '🪶' },
      ),
      w(
        'ja-hayai',
        'はやい',
        'hayai',
        'rápido',
        'ひこうき は とても はやい です。',
        'El avión es muy rápido.',
        ['i-adjective'],
        { acceptedTranslations: ['temprano'], emoji: '🚄' },
      ),
      w(
        'ja-osoi',
        'おそい',
        'osoi',
        'lento',
        'この バス は おそい です ね。',
        'Este autobús es lento, ¿no?',
        ['i-adjective'],
        { acceptedTranslations: ['tarde'], emoji: '🐢' },
      ),
      w(
        'ja-hiroi',
        'ひろい',
        'hiroi',
        'amplio',
        'わたし の へや は ひろい です。',
        'Mi cuarto es amplio.',
        ['i-adjective'],
        { acceptedTranslations: ['espacioso', 'grande (un lugar)'] },
      ),
      w(
        'ja-semai',
        'せまい',
        'semai',
        'estrecho',
        'あの みせ は ちょっと せまい です。',
        'Aquella tienda es un poco estrecha.',
        ['i-adjective'],
        { acceptedTranslations: ['chico (un lugar)', 'pequeño (un lugar)'] },
      ),
      w(
        'ja-zutto',
        'ずっと',
        'zutto',
        'mucho más',
        'ひこうき は でんしゃ より ずっと はやい です。',
        'El avión es mucho más rápido que el tren.',
        [],
        { acceptedTranslations: ['todo el tiempo'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'バス より はやい',
        objective: 'Comparar dos cosas con A は B より + adjetivo.',
        intro: {
          explanation:
            'Para comparar, el japonés no cambia el adjetivo: pone より (que) después de lo que se compara. A は B より はやい です = A es más rápido que B. El orden es: lo que se describe + は, lo otro + より, el adjetivo y です. Opuestos útiles: はやい (rápido) / おそい (lento), ながい (largo) / みじかい (corto).',
          examples: [
            {
              target: 'でんしゃ は バス より はやい です。',
              base: 'El tren es más rápido que el autobús.',
            },
            {
              target: 'この えいが は あの えいが より ながい です。',
              base: 'Esta película es más larga que aquella.',
            },
          ],
        },
        takeaways: [
          'Puedes comparar dos cosas con A は B より + adjetivo.',
          'Puedes usar はやい, おそい, ながい y みじかい.',
        ],
        exercises: [
          ex.translationChoice('はやい', 'rápido', ['lento', 'largo', 'corto'], ['ja-hayai'], {
            id: 'ja.ex.9dzjmsslznai6d',
          }),
          ex.matchPairs(
            [
              ['ながい', 'largo'],
              ['みじかい', 'corto'],
              ['はやい', 'rápido'],
              ['おそい', 'lento'],
            ],
            ['ja-nagai', 'ja-mijikai', 'ja-hayai', 'ja-osoi'],
            { id: 'ja.ex.qjlti5fh8m572l' },
          ),
          ex.fillBlank(
            'でんしゃ は バス ___ はやい です。',
            'El tren es más rápido que el autobús.',
            'より',
            ['から', 'まで', 'と'],
            ['ja-p-yori', 'ja-hayai'],
            {
              id: 'ja.ex.eo2ercnrryb61m',
              explanation: 'より marca aquello con lo que se compara: バス より = que el autobús.',
            },
          ),
          ex.listenChoice(
            'ひこうき は でんしゃ より はやい です。',
            [
              'でんしゃ は ひこうき より はやい です。',
              'ひこうき は でんしゃ より おそい です。',
              'ひこうき は バス より はやい です。',
            ],
            ['ja-p-yori', 'ja-hayai'],
            { id: 'ja.ex.flrzg9nvgw68k4' },
          ),
          ex.fillBlank(
            'じてんしゃ は くるま より ___ です。',
            'La bicicleta es más lenta que el auto.',
            'おそい',
            ['はやい', 'ながい', 'みじかい'],
            ['ja-osoi'],
            {
              id: 'ja.ex.grwtf3mnqqhpg0',
              skill: 'vocabulary',
              explanation: 'おそい = lento; はやい = rápido.',
            },
          ),
          ex.translationChoice('みじかい', 'corto', ['largo', 'pequeño', 'nuevo'], ['ja-mijikai'], {
            id: 'ja.ex.kgbb5vh4uhap9e',
          }),
          ex.orderWords(
            'この えいが は あの えいが より ながい です',
            'Esta película es más larga que aquella.',
            ['ja-nagai', 'ja-p-yori'],
            { id: 'ja.ex.2bjd1li2pzxz4o' },
          ),
          ex.listenChoice(
            'この えいが は みじかい です ね。',
            [
              'この えいが は ながい です ね。',
              'この えいが は おもしろい です ね。',
              'この えいが は むずかしい です ね。',
            ],
            ['ja-mijikai', 'ja-nagai'],
            { id: 'ja.ex.kqppkj17ych8mn' },
          ),
          ex.translateWrite(
            'El avión es más rápido que el tren.',
            'ひこうき は でんしゃ より はやい です。',
            ['ja-p-yori', 'ja-hayai'],
            { id: 'ja.ex.63rz87wy4idvsx' },
          ),
          ex.shortAnswer(
            'バス は でんしゃ より はやい です か？',
            '¿El autobús es más rápido que el tren? (Responde que no, que es más lento.)',
            'いいえ、バス は でんしゃ より おそい です。',
            ['いいえ、おそい です。', 'いいえ、でんしゃ より おそい です。'],
            ['ja-osoi', 'ja-p-yori'],
            { id: 'ja.ex.ftp77mcwgonxet' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'どちら が かるい です か',
        objective: 'Preguntar cuál de dos cosas es más… y responder con の ほう が.',
        intro: {
          explanation:
            'Para preguntar entre dos cosas: A と B と どちら が + adjetivo + です か？ Se responde con B の ほう が + adjetivo: あの かばん の ほう が かるい です (aquel bolso es más liviano). ほう es «el lado»: «el lado de B es más…». También con すき: ねこ の ほう が すき です. Opuestos: おもい (pesado) / かるい (liviano).',
          examples: [
            {
              target: 'この かばん と あの かばん と どちら が かるい です か？',
              base: '¿Cuál es más liviano, este bolso o aquel?',
            },
            { target: 'あの かばん の ほう が かるい です。', base: 'Aquel bolso es más liviano.' },
          ],
        },
        takeaways: [
          'Puedes preguntar entre dos cosas con A と B と どちら が 〜 です か？',
          'Puedes responder con B の ほう が 〜 です.',
        ],
        exercises: [
          ex.translationChoice('おもい', 'pesado', ['liviano', 'grande', 'caro'], ['ja-omoi'], {
            id: 'ja.ex.egzwoj7ri9h4if',
          }),
          ex.translationChoice(
            'どちら',
            'cuál de los dos',
            ['dónde', 'quién', 'cuándo'],
            ['ja-dochira'],
            { id: 'ja.ex.w2v2awqx5ke5kf' },
          ),
          ex.fillBlank(
            'この かばん と あの かばん と ___ が かるい です か？',
            '¿Cuál es más liviano, este bolso o aquel?',
            'どちら',
            ['どこ', 'だれ', 'いくら'],
            ['ja-dochira', 'ja-karui'],
            {
              id: 'ja.ex.vhkh7j9p6k5jik',
              explanation: 'Para elegir entre dos cosas se pregunta con どちら.',
            },
          ),
          ex.listenChoice(
            'あの かばん の ほう が かるい です。',
            [
              'この かばん の ほう が かるい です。',
              'あの かばん の ほう が おもい です。',
              'あの かさ の ほう が かるい です。',
            ],
            ['ja-hou', 'ja-karui', 'ja-omoi'],
            { id: 'ja.ex.dgdbpy9xupqg1n' },
          ),
          ex.fillBlank(
            'いぬ より ねこ ___ ほう が すき です。',
            'Me gustan más los gatos que los perros.',
            'の',
            ['が', 'を', 'に'],
            ['ja-hou'],
            {
              id: 'ja.ex.y5ra16ra9uh3r9',
              explanation: 'La forma es B の ほう が: ねこ の ほう が すき です.',
            },
          ),
          question(
            'ja.ex.h0czsvlyxmva7x',
            KABAN,
            '¿Qué problema tiene la primera mochila?',
            'Es pesada.',
            ['Es cara.', 'Es pequeña.', 'Es vieja.'],
            ['ja-omoi'],
            'Yui dice «この かばん は 大きい です が、おもい です よ。».',
          ),
          question(
            'ja.ex.ljudo86li8n42z',
            KABAN,
            '¿Qué mochila compra Ana y por qué?',
            'Aquella, porque es más liviana.',
            [
              'Esta, porque es más grande.',
              'Aquella, porque es más barata.',
              'Ninguna: las dos son caras.',
            ],
            ['ja-karui', 'ja-hou', 'ja-dochira'],
            'Yui dice «あの かばん の ほう が かるい です»; es más cara, pero Ana prefiere la liviana: «あの かばん を ください。».',
          ),
          ex.orderWords(
            'いぬ と ねこ と どちら が すき です か',
            '¿Qué te gusta más, los perros o los gatos?',
            ['ja-dochira'],
            { id: 'ja.ex.a23uyp8by9db8z' },
          ),
          ex.translateWrite(
            'Este paraguas es más liviano.',
            'この かさ の ほう が かるい です。',
            ['ja-hou', 'ja-karui'],
            { id: 'ja.ex.l0sfi3iqrvm7di' },
          ),
          ex.shortAnswer(
            'すし と ラーメン と どちら が すき です か？',
            '¿Qué te gusta más, el sushi o el ramen? (Responde que el ramen.)',
            'ラーメン の ほう が すき です。',
            ['ラーメン が すき です。', 'わたし は ラーメン の ほう が すき です。'],
            ['ja-dochira', 'ja-hou'],
            { id: 'ja.ex.eq3lzpvj3e74z0' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'いちばん すき です',
        objective: 'Decir cuál es el más… de un grupo con いちばん.',
        intro: {
          explanation:
            'Para el superlativo: grupo + の なか で + X が いちばん + adjetivo. スポーツ の なか で サッカー が いちばん すき です (de los deportes, el fútbol es el que más me gusta). Para preguntar entre tres o más cosas se usa どれ (no どちら): どれ が いちばん やすい です か？ Con personas, だれ. Opuestos: ひろい (amplio) / せまい (estrecho), para lugares.',
          examples: [
            {
              target: 'かぞく の なか で あに が いちばん はやい です。',
              base: 'En mi familia, mi hermano mayor es el más rápido.',
            },
            { target: 'どれ が いちばん やすい です か？', base: '¿Cuál es el más barato?' },
          ],
        },
        takeaways: [
          'Puedes decir cuál es el más de un grupo con 〜の なか で 〜が いちばん.',
          'Puedes preguntar entre tres o más cosas con どれ.',
        ],
        exercises: [
          ex.translationChoice(
            'いちばん',
            'el más, número uno',
            ['más que', 'muy', 'un poco'],
            ['ja-ichiban'],
            { id: 'ja.ex.easnai5y8j2dw8' },
          ),
          ex.matchPairs(
            [
              ['ひろい', 'amplio'],
              ['せまい', 'estrecho'],
              ['いちばん', 'el más'],
              ['どれ', 'cuál de todos'],
            ],
            ['ja-hiroi', 'ja-semai', 'ja-ichiban', 'ja-dore'],
            { id: 'ja.ex.ru6hs7lxafuem0' },
          ),
          ex.fillBlank(
            'かぞく の なか で あに が ___ はやい です。',
            'En mi familia, mi hermano mayor es el más rápido.',
            'いちばん',
            ['より', 'ほう', 'どれ'],
            ['ja-ichiban'],
            {
              id: 'ja.ex.t7yz3gzfuwl3e7',
              explanation: 'El superlativo se arma con いちばん delante del adjetivo.',
            },
          ),
          ex.listenChoice(
            'この へや は ひろい です ね。',
            [
              'この へや は せまい です ね。',
              'この いえ は ひろい です ね。',
              'この へや は しずか です ね。',
            ],
            ['ja-hiroi', 'ja-semai'],
            { id: 'ja.ex.xwrigxcvlwa0ro' },
          ),
          ex.fillBlank(
            '___ が いちばん やすい です か？',
            '¿Cuál es el más barato?',
            'どれ',
            ['どう', 'いくら', 'どんな'],
            ['ja-dore', 'ja-ichiban'],
            {
              id: 'ja.ex.g7gqs5f4txud99',
              explanation: 'Para elegir entre tres o más cosas se pregunta con どれ.',
            },
          ),
          question(
            'ja.ex.fuvxb3pe3jrmph',
            HEYA,
            '¿Cómo es el cuarto cerca de la estación?',
            'Es estrecho.',
            ['Es amplio y tranquilo.', 'Es el más caro.', 'Está lejos de la estación.'],
            ['ja-semai'],
            'Luis escribe «えき の ちかく の へや は せまい です。».',
          ),
          question(
            'ja.ex.9ei0cloo2pauat',
            HEYA,
            '¿Qué cuarto le gusta más a Luis?',
            'El que está al lado del parque.',
            ['El que está cerca de la estación.', 'El del centro de la ciudad.', 'Ninguno.'],
            ['ja-ichiban', 'ja-hiroi'],
            'Escribe «こうえん の となり の へや が いちばん すき です»; el del centro es el más caro.',
          ),
          ex.orderWords(
            'スポーツ の なか で サッカー が いちばん すき です',
            'De todos los deportes, el que más me gusta es el fútbol.',
            ['ja-ichiban'],
            { id: 'ja.ex.qkan0eoq5wckgw' },
          ),
          ex.translateWrite(
            'Mi cuarto es estrecho.',
            'わたし の へや は せまい です。',
            ['ja-semai'],
            {
              id: 'ja.ex.k7v943n4gepqta',
            },
          ),
          ex.shortAnswer(
            'きせつ の なか で どれ が いちばん すき です か？',
            '¿Qué estación te gusta más? (Responde que el verano.)',
            'なつ が いちばん すき です。',
            ['なつ です。', 'わたし は なつ が いちばん すき です。'],
            ['ja-ichiban', 'ja-dore'],
            { id: 'ja.ex.bs9yb6bajipuo5' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'おなじ です か、ちがいます か',
        objective:
          'Decir si dos cosas son iguales o distintas, y marcar una gran diferencia con ずっと.',
        intro: {
          explanation:
            'おなじ (igual, el mismo) va pegado al sustantivo, sin な ni の: おなじ かばん (el mismo bolso). A と B は おなじ です = A y B son iguales. ちがいます es lo contrario: A と B は ちがいます (son distintos); y sirve para corregir con cortesía: «¿Es el señor Suzuki? — いいえ、ちがいます» (no, no es él). ずっと + comparación = mucho más: ずっと はやい.',
          examples: [
            {
              target: 'この 本 と その 本 は おなじ です。',
              base: 'Este libro y ese libro son iguales.',
            },
            { target: '日本 と メキシコ は ちがいます。', base: 'Japón y México son distintos.' },
          ],
        },
        takeaways: [
          'Puedes decir que algo es igual con おなじ, y distinto con ちがいます.',
          'Puedes decir «mucho más» con ずっと.',
        ],
        exercises: [
          ex.translationChoice(
            'おなじ',
            'igual, el mismo',
            ['distinto', 'nuevo', 'otro'],
            ['ja-onaji'],
            { id: 'ja.ex.l01ld14bkigwgr' },
          ),
          ex.fillBlank(
            'わたし と マリア さん は ___ かばん を かいました。',
            'María y yo compramos el mismo bolso.',
            'おなじ',
            ['どちら', 'いちばん', 'どれ'],
            ['ja-onaji'],
            {
              id: 'ja.ex.qxr94b0zkysce5',
              skill: 'vocabulary',
              explanation: 'おなじ va directo delante del sustantivo: おなじ かばん.',
            },
          ),
          ex.listenChoice(
            'いいえ、ちがいます。',
            ['はい、そう です。', 'いいえ、まだ です。', 'はい、おなじ です。'],
            ['ja-chigaimasu'],
            { id: 'ja.ex.8352fe05rdlr6b' },
          ),
          ex.fillBlank(
            'あの ひと は 鈴木 さん です か？ — いいえ、___。',
            '¿Aquella persona es el señor Suzuki? — No, no es él.',
            'ちがいます',
            ['おなじ です', 'そう です', 'いちばん です'],
            ['ja-chigaimasu'],
            {
              id: 'ja.ex.k9z61b13gp83c3',
              explanation: 'いいえ、ちがいます es la forma cortés de decir «no, no es así».',
            },
          ),
          ex.fillBlank(
            'ひこうき は ふね より ___ はやい です。',
            'El avión es mucho más rápido que el barco.',
            'ずっと',
            ['いちばん', 'どちら', 'ほう'],
            ['ja-zutto', 'ja-hayai'],
            {
              id: 'ja.ex.6eej31forbck2b',
              explanation: 'ずっと refuerza la comparación: ずっと はやい = mucho más rápido.',
            },
          ),
          ex.listenChoice(
            'でんしゃ は バス より ずっと はやい です。',
            [
              'でんしゃ は バス より ちょっと はやい です。',
              'バス は でんしゃ より ずっと はやい です。',
              'でんしゃ は バス より ずっと おそい です。',
            ],
            ['ja-zutto'],
            { id: 'ja.ex.tn8i2xx1xpy9cf' },
          ),
          ex.matchPairs(
            [
              ['おなじ', 'igual'],
              ['ちがいます', 'es distinto'],
              ['ずっと', 'mucho más'],
              ['より', 'que (al comparar)'],
            ],
            ['ja-onaji', 'ja-chigaimasu', 'ja-zutto', 'ja-p-yori'],
            { id: 'ja.ex.i36jiwxi0x9scb' },
          ),
          ex.orderWords(
            'この 本 と その 本 は おなじ です',
            'Este libro y ese libro son iguales.',
            ['ja-onaji'],
            { id: 'ja.ex.xe6az4hnliegd9' },
          ),
          ex.translateWrite(
            'Japón y México son distintos.',
            '日本 と メキシコ は ちがいます。',
            ['ja-chigaimasu'],
            { id: 'ja.ex.xn7vnptxhm03gw' },
          ),
          ex.shortAnswer(
            'ひこうき と でんしゃ と どちら が はやい です か？',
            '¿Qué es más rápido, el avión o el tren? (Responde que el avión es mucho más rápido.)',
            'ひこうき の ほう が ずっと はやい です。',
            [
              'ひこうき の ほう が はやい です。',
              'ひこうき が ずっと はやい です。',
              'ひこうき は でんしゃ より ずっと はやい です。',
            ],
            ['ja-zutto', 'ja-dochira'],
            { id: 'ja.ex.3lxesf9hbreso2' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'でんしゃ と バス と どちら が はやい',
        objective: 'Comparar opciones para un viaje y elegir la mejor.',
        intro: {
          explanation:
            'Para elegir cómo viajar se combinan todas las formas: A と B と どちら が はやい です か？ — B の ほう が はやい です. Si son tres o más: どれ が いちばん 〜 です か？ Recuerda: どちら para dos cosas, どれ para tres o más. Con い〜くて se unen dos adjetivos: 小さくて かるい (pequeño y liviano).',
          examples: [
            {
              target: 'バス より でんしゃ の ほう が はやい です。',
              base: 'El tren es más rápido que el autobús.',
            },
            { target: 'どれ が いちばん おもい です か？', base: '¿Cuál es el más pesado?' },
          ],
        },
        takeaways: [
          'Puedes comparar transportes y elegir con の ほう が.',
          'Puedes elegir entre どちら (dos) y どれ (tres o más).',
        ],
        exercises: [
          ex.listenChoice(
            'バス より でんしゃ の ほう が はやい です。',
            [
              'でんしゃ より バス の ほう が はやい です。',
              'バス より でんしゃ の ほう が おそい です。',
              'バス より でんしゃ の ほう が やすい です。',
            ],
            ['ja-hou', 'ja-p-yori', 'ja-hayai'],
            { id: 'ja.ex.tfwv99hsq6l1sg' },
          ),
          ex.fillBlank(
            'この かさ は 小さくて ___ です。',
            'Este paraguas es pequeño y liviano.',
            'かるい',
            ['おもい', 'ながい', 'ひろい'],
            ['ja-karui'],
            {
              id: 'ja.ex.vp0llsjy4ijivt',
              skill: 'vocabulary',
              explanation: 'かるい = liviano; おもい = pesado.',
            },
          ),
          question(
            'ja.ex.oftt4pjng6i7gz',
            RYOKOU,
            'Según la señora Satō, ¿qué es más rápido para ir al monte Fuji?',
            'El autobús.',
            ['El tren.', 'El auto.', 'Son iguales.'],
            ['ja-dochira', 'ja-hou', 'ja-hayai'],
            '佐藤 さん dice «バス の ほう が はやい です よ。».',
          ),
          question(
            'ja.ex.rqyo9tixns6iwg',
            RYOKOU,
            '¿Por qué Luis decide ir el viernes?',
            'Porque el fin de semana el autobús es un poco lento.',
            [
              'Porque el viernes el tren es más barato.',
              'Porque el fin de semana trabaja.',
              'Porque el viernes el autobús es más barato.',
            ],
            ['ja-osoi'],
            '佐藤 さん avisa «しゅうまつ の バス は ちょっと おそい です», y Luis responde «じゃあ、きんようび に 行きます».',
          ),
          ex.fillBlank(
            'くるま と じてんしゃ と ___ が はやい です か？',
            '¿Qué es más rápido, el auto o la bicicleta?',
            'どちら',
            ['どれ', 'どこ', 'だれ'],
            ['ja-dochira', 'ja-dore'],
            {
              id: 'ja.ex.kehbkjs7emitje',
              explanation: 'Entre dos cosas se pregunta con どちら; どれ es para tres o más.',
            },
          ),
          ex.orderWords(
            'メキシコ は 日本 より ずっと ひろい です',
            'México es mucho más grande que Japón.',
            ['ja-zutto', 'ja-hiroi'],
            { id: 'ja.ex.bfhagjhovigzgn' },
          ),
          ex.listenChoice(
            'どれ が いちばん おもい です か？',
            [
              'どれ が いちばん かるい です か？',
              'どちら が おもい です か？',
              'だれ が いちばん はやい です か？',
            ],
            ['ja-dore', 'ja-ichiban', 'ja-omoi'],
            { id: 'ja.ex.ew773zbj8z0nqa' },
          ),
          ex.translateWrite(
            '¿Cuál es el más largo?',
            'どれ が いちばん ながい です か？',
            ['ja-dore', 'ja-ichiban', 'ja-nagai'],
            { id: 'ja.ex.l0xfbfdiu608ll' },
          ),
          ex.shortAnswer(
            'かぞく の なか で だれ が いちばん はやい です か？',
            '¿Quién es el más rápido de tu familia? (Responde que tu hermano menor.)',
            'おとうと が いちばん はやい です。',
            ['おとうと です。', 'かぞく の なか で おとうと が いちばん はやい です。'],
            ['ja-ichiban', 'ja-hayai'],
            { id: 'ja.ex.72cjfx2f15mmzc' },
          ),
        ],
      },
    ],
  },
};
