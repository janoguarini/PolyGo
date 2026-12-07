import type { JaUnitDef } from '../../ja-course';
import { dialogue, ex, JA_B1_RATE, question, reading, w } from '../helpers';

/**
 * Japonés B1 U11 «Dar y defender una opinión» (docs/JA_B1.md): preguntar y explicar el significado
 * (どんな いみ, 「X」 と いう いみ), hablar sobre un tema con 〜に ついて, dar varias razones con
 * 〜し、〜し, decir lo esperable con 〜はず です y lo que se debe hacer con 〜べき です, y comparar
 * resultados y causas (ちがい, くらべます, けっか, げんいん).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const KOTOBA = dialogue(
  'ja.stim.b1-u11-kotoba',
  'María le hace una pregunta a su profesor de japonés.',
  [
    ['マリア', '先生、 ちょっと いい です か？ ぎもん が あります。'],
    ['先生', 'はい、 なん です か？'],
    ['マリア', '「いただきます」 は どんな いみ です か？ スペイン語 に は おなじ ことば が ありません。'],
    ['先生', 'いい ぎもん です ね。 ごはん を 食べる まえ に いう ことば です。'],
    ['先生', 'りょうり を つくった ひと に 「ありがとう」 と いう きもち も あります。'],
    ['マリア', 'そう です か。 せつめい、 ありがとう ございます。 よく わかりました。'],
  ],
  JA_B1_RATE,
);

const CHIKOKU = dialogue(
  'ja.stim.b1-u11-chikoku',
  'En la oficina, Suzuki y Yamada esperan a Tanaka para una reunión.',
  [
    ['鈴木', '田中 さん、 まだ 来ません ね。'],
    ['山田', '9時 の 会議 に は 来る はず です。'],
    ['鈴木', 'きのう の メール に 「あした は 8時 に 来ます」 と ありました よ。'],
    ['山田', 'じゃあ、 もう つく はず です ね。 でんしゃ が おくれて いる かもしれません。'],
    ['鈴木', '田中 さん から メール が 来ました。 でんしゃ を まちがえて しまった そう です。'],
    ['山田', 'それ なら、 田中 さん を まって から、 会議 を はじめましょう。'],
  ],
  JA_B1_RATE,
);

const SUMAHO = dialogue(
  'ja.stim.b1-u11-sumaho',
  'Dos amigos, Kenta y Haruto, discuten en estilo llano.',
  [
    ['けんた', 'しょうがっこう の こども が スマホ を つかう の、 どう おもう？'],
    ['はると', 'はんたい だ よ。 め に わるい し、 べんきょう の じかん も へる し。'],
    ['けんた', 'でも、 おや と れんらく できる から、 あんしん だ よ。'],
    ['はると', 'それ は そう だ ね。 じゃあ、 ルール を きめる べき だ と おもう。'],
    ['けんた', 'どんな ルール？'],
    ['はると', 'よる 9時 から は つかわない。 それ が じょうしき だ よ。'],
    ['けんた', 'そう だ ね。 いい かんがえ だ ね。'],
  ],
  JA_B1_RATE,
);

const CHOUSA = reading(
  'ja.stim.b1-u11-chousa',
  'description',
  'Un artículo compara a los estudiantes de bachillerato de Japón y de México.',
  [
    '日本 と メキシコ の こうこう の せいと の べんきょう じかん を くらべました。',
    'けっか、 日本 の せいと の ほう が ながく べんきょう して いました。',
    'いちばん 大きい ちがい は じゅく です。',
    '日本 で は、 がっこう の あと で じゅく に かよう せいと が たくさん います。',
    'でも、 メキシコ の せいと は かぞく と いっしょに いる じかん が ながかった です。',
    'どちら が いい か は、 ひと に よって かんがえ が ちがう と おもいます。',
  ],
);

export const JA_B1_U11: JaUnitDef = {
  names: ['マリア', '鈴木', '山田', '田中', 'けんた', 'はると'],
  support: ['いう', 'よって'],
  readings: { 鈴木: 'Suzuki', 山田: 'Yamada', 田中: 'Tanaka' },
  unit: {
    position: 11,
    title: 'Dar y defender una opinión',
    titleEn: 'わたしは そう おもいません',
    description:
      'Preguntar y explicar significados, hablar sobre un tema con に ついて, dar varias razones con し, decir lo que debería pasar (はず) y lo que se debe hacer (べき), y comparar resultados y causas.',
    emoji: '🗣️',
    objective:
      'Puedes explicar qué significa algo, dar tu opinión con varias razones, decir lo que es lógico esperar y lo que se debe hacer, y comparar resultados.',
    grammar: {
      title: 'に ついて · 〜し、〜し · はず です · べき です · と いう',
      explanation:
        'X に ついて es «sobre X»: 日本 の おまつり に ついて せつめい します. Para citar y explicar un significado: 「X」 は 「Y」 と いう いみ です. し, después de la forma llana, suma razones (y además…): やすい し、 おいしい し (con adjetivos -na y sustantivos, だ し: しずか だ し). はず です dice lo que es lógico esperar según lo que sabes: もう つく はず です (ya debería llegar). べき です es lo que se debe hacer por moral o por sentido común: やくそく は まもる べき です. はず habla de lo esperable; べき, de lo correcto.',
      examples: [
        { target: 'この まち は しずか だ し、 べんり だ し、 すき です。', base: 'Esta ciudad me gusta: es tranquila y, además, práctica.' },
        { target: 'けんた さん は もう つく はず です。', base: 'Kenta ya debería llegar.' },
        { target: 'やくそく は まもる べき です。', base: 'Las promesas se deben cumplir.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'B1 nuevo (U11). Sin revisión nativa: revisar 「さびしい」 は 「ひとり で かなしい」 と いう いみ です como definición simplificada, «ぎもん が あります» dicho por una alumna (quizás しつもん es más natural; しつもん no está en el vocabulario), «メール に 「…」 と ありました», «9時 の 会議 に は 来る はず です», «会議 は 3時 から の はず です», «よる 9時 から は つかわない» como regla en estilo llano, «ひと に よって かんがえ が ちがう» (よって como apoyo), «どちら が いい か は» y el uso de べき en estilo llano (きめる べき だ と おもう).',
    },
    words: [
      w(
        'ja-riyuu',
        'りゆう',
        'riyū',
        'razón, motivo',
        'はんたい の りゆう を おしえて ください。',
        'Dime la razón por la que estás en contra.',
        [],
        { acceptedTranslations: ['razón', 'motivo'] },
      ),
      w(
        'ja-tadashii',
        'ただしい',
        'tadashii',
        'correcto',
        'この 日本語 は ただしい です か？',
        '¿Este japonés es correcto?',
        ['i-adjective'],
        { emoji: '✅', acceptedTranslations: ['acertado'] },
      ),
      w(
        'ja-machigaemasu',
        'まちがえます',
        'machigaemasu',
        'equivocarse',
        'かんじ を まちがえて しまいました。',
        'Me equivoqué con el kanji.',
        ['verb-ichidan'],
        { acceptedTranslations: ['cometer un error', 'confundir'] },
      ),
      w(
        'ja-hazu',
        'はず',
        'hazu',
        'debería (lo esperable)',
        'けんた さん は もう つく はず です。',
        'Kenta ya debería llegar.',
        [],
      ),
      w(
        'ja-beki',
        'べき',
        'beki',
        'deber (moralmente)',
        'やくそく は まもる べき です。',
        'Las promesas se deben cumplir.',
        [],
        { acceptedTranslations: ['hay que'] },
      ),
      w(
        'ja-chigai',
        'ちがい',
        'chigai',
        'diferencia',
        'この ふたつ の ことば の ちがい は なん です か？',
        '¿Cuál es la diferencia entre estas dos palabras?',
        [],
      ),
      w(
        'ja-imi',
        'いみ',
        'imi',
        'significado',
        'この ことば の いみ が わかりません。',
        'No entiendo el significado de esta palabra.',
        [],
        { acceptedTranslations: ['sentido'] },
      ),
      w(
        'ja-setsumei',
        'せつめい',
        'setsumei',
        'explicación',
        '先生 が もう いちど せつめい して くれました。',
        'El profesor me lo explicó otra vez.',
        [],
        { acceptedTranslations: ['explicar'] },
      ),
      w(
        'ja-kurabemasu',
        'くらべます',
        'kurabemasu',
        'comparar',
        'ふたつ の みせ を くらべて、 やすい ほう で かいました。',
        'Comparé las dos tiendas y compré en la más barata.',
        ['verb-ichidan'],
      ),
      w(
        'ja-kekka',
        'けっか',
        'kekka',
        'resultado',
        'しけん の けっか は あした わかります。',
        'El resultado del examen se sabe mañana.',
        [],
        { emoji: '📊' },
      ),
      w(
        'ja-genin',
        'げんいん',
        "gen'in",
        'causa',
        'けんか の げんいん は なん です か？',
        '¿Cuál es la causa de la pelea?',
        [],
        { acceptedTranslations: ['origen'] },
      ),
      w(
        'ja-kangae',
        'かんがえ',
        'kangae',
        'idea, forma de pensar',
        'それ は いい かんがえ です ね。',
        'Esa es una buena idea.',
        [],
        { emoji: '💡', acceptedTranslations: ['idea'] },
      ),
      w(
        'ja-kangaemasu',
        'かんがえます',
        'kangaemasu',
        'pensar, reflexionar',
        'よく かんがえて から、 きめます。',
        'Lo pienso bien y después decido.',
        ['verb-ichidan'],
        { acceptedTranslations: ['pensar', 'reflexionar'] },
      ),
      w(
        'ja-gimon',
        'ぎもん',
        'gimon',
        'duda',
        'ぎもん が あったら、 きいて ください。',
        'Si tienes alguna duda, pregunta.',
        [],
        { emoji: '❓', acceptedTranslations: ['pregunta'] },
      ),
      w(
        'ja-joushiki',
        'じょうしき',
        'jōshiki',
        'sentido común',
        '日本 で は、 でんしゃ で でんわ しない の が じょうしき です。',
        'En Japón, lo normal es no hablar por teléfono en el tren.',
        [],
        { acceptedTranslations: ['lo normal'] },
      ),
      w(
        'ja-p-shi',
        'し',
        'shi',
        'y además (〜し、〜し)',
        'この まち は しずか だ し、 べんり だ し、 すき です。',
        'Esta ciudad me gusta: es tranquila y, además, práctica.',
        ['particle'],
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'どんな いみ です か？',
        objective: 'Preguntar y explicar qué significa algo y hablar sobre un tema con に ついて.',
        intro: {
          explanation:
            'Para preguntar el significado: X は どんな いみ です か？ Para explicarlo se cita con と いう: 「さびしい」 は 「ひとり で かなしい」 と いう いみ です. いう es la forma de diccionario de «decir». X に ついて es «sobre X»: 日本 の おまつり に ついて せつめい します. ぎもん es una duda (algo que no entiendes o que no te convence).',
          examples: [
            { target: 'この ことば の いみ が わかりません。', base: 'No entiendo el significado de esta palabra.' },
            { target: '日本 の おまつり に ついて せつめい します。', base: 'Voy a explicar sobre los festivales de Japón.' },
          ],
        },
        takeaways: [
          'Puedes preguntar qué significa una palabra y explicarlo con と いう いみ.',
          'Puedes decir de qué tema hablas con に ついて.',
        ],
        exercises: [
          ex.translationChoice(
            'いみ',
            'significado',
            ['diferencia', 'resultado', 'costumbre'],
            ['ja-imi'],
            { id: 'ja.ex.22hxz2q9nhl2zx' },
          ),
          ex.translationChoice(
            'せつめい',
            'explicación',
            ['opinión', 'causa', 'promesa'],
            ['ja-setsumei'],
            { id: 'ja.ex.qo6lnh0ut8hrvy' },
          ),
          ex.listenChoice(
            'この ことば の いみ を せつめい して ください。',
            [
              'この ことば の いみ を おしえて ください。',
              'あの ことば の いみ を せつめい して ください。',
              'この ことば の いみ が わかりません。',
            ],
            ['ja-imi', 'ja-setsumei'],
            { id: 'ja.ex.toln8397ptewtv' },
          ),
          ex.fillBlank(
            '「さびしい」 は 「ひとり で かなしい」 ___ いみ です。',
            '«さびしい» significa «triste por estar solo».',
            'と いう',
            ['の', 'を', 'から'],
            ['ja-imi'],
            {
              id: 'ja.ex.w9jeb3gzuorp7a',
              explanation: 'Para citar un significado: 「X」 と いう いみ です (que significa X).',
            },
          ),
          ex.fillBlank(
            '日本 の おまつり ___ せつめい します。',
            'Voy a explicar sobre los festivales de Japón.',
            'に ついて',
            ['に', 'から', 'と いう'],
            ['ja-setsumei'],
            {
              id: 'ja.ex.mto1h7pqfdujad',
              explanation: 'X に ついて es «sobre X», el tema del que se habla o se explica.',
            },
          ),
          ex.translationChoice(
            'ぎもん',
            'duda',
            ['respuesta', 'idea', 'regla'],
            ['ja-gimon'],
            { id: 'ja.ex.1ll7ppd3vocmfa' },
          ),
          question(
            'ja.ex.kg4xwrbcl4qsdx',
            KOTOBA,
            '¿Qué le pregunta María al profesor?',
            'Qué significa «いただきます».',
            [
              'Cómo se escribe «いただきます».',
              'Qué hay de comer hoy.',
              'Cómo se dice «gracias» en español.',
            ],
            ['ja-imi', 'ja-gimon'],
            'María pregunta «「いただきます」 は どんな いみ です か？»: quiere saber qué significa.',
          ),
          question(
            'ja.ex.u8cz002sjajwd5',
            KOTOBA,
            '¿Qué le explica el profesor?',
            'Que se dice antes de comer y que también expresa agradecimiento a quien cocinó.',
            [
              'Que se dice después de comer.',
              'Que es una palabra que se usa sólo en los restaurantes.',
              'Que es igual a una palabra del español.',
            ],
            ['ja-setsumei'],
            'El profesor dice «ごはん を 食べる まえ に いう ことば です» y que lleva el sentimiento de «ありがとう» a quien hizo la comida.',
          ),
          ex.translateWrite(
            'No entiendo el significado de esta palabra.',
            'この ことば の いみ が わかりません。',
            ['ja-imi'],
            { id: 'ja.ex.4p5lxu6cu2ms3w' },
          ),
          ex.shortAnswer(
            '「いただきます」 は どんな とき に いう ことば です か？',
            '¿Cuándo se dice «いただきます»? (Responde: es una palabra que se dice antes de comer.)',
            '食べる まえ に いう ことば です。',
            ['ごはん を 食べる まえ に いう ことば です。', '食べる まえ です。'],
            ['ja-imi'],
            { id: 'ja.ex.vlt2vyeh5mkh4m' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: '〜し、〜し',
        objective: 'Dar varias razones con し y decir que vas a pensar algo con かんがえます.',
        intro: {
          explanation:
            'し, después de la forma llana, suma razones: «es barato y, además, rico». Puedes poner una o dos: やすい し、 おいしい し、 よく 来ます. Con adjetivos -na y sustantivos va だ: しずか だ し, あめ だ し. りゆう es «razón, motivo». かんがえます es «pensar, reflexionar» y かんがえ, «idea, forma de pensar»: いい かんがえ です ね.',
          examples: [
            { target: 'この レストラン は やすい し、 おいしい し、 よく 来ます。', base: 'Este restaurante es barato y además rico, así que vengo seguido.' },
            { target: 'よく かんがえて から、 きめます。', base: 'Lo pienso bien y después decido.' },
          ],
        },
        takeaways: [
          'Puedes dar varias razones con し.',
          'Puedes decir que algo es una buena idea o que lo vas a pensar.',
        ],
        exercises: [
          ex.translationChoice(
            'りゆう',
            'razón, motivo',
            ['significado', 'idea, forma de pensar', 'diferencia'],
            ['ja-riyuu'],
            { id: 'ja.ex.f2aefxm5j65b6s' },
          ),
          ex.fillBlank(
            'この レストラン は やすい し、 おいしい ___、 よく 来ます。',
            'Este restaurante es barato y además rico, así que vengo seguido.',
            'し',
            ['のに', 'まで', 'より'],
            ['ja-p-shi'],
            {
              id: 'ja.ex.gaamub8l6zc4x9',
              explanation: 'し suma razones, una detrás de otra: やすい し、 おいしい し.',
            },
          ),
          ex.fillBlank(
            'この まち は ___ し、 べんり だ し、 すき です。',
            'Esta ciudad me gusta: es tranquila y, además, práctica.',
            'しずか だ',
            ['しずかな', 'しずかに', 'しずかで'],
            ['ja-p-shi'],
            {
              id: 'ja.ex.de7510gzsknm1p',
              explanation: 'Con adjetivos -na y sustantivos, antes de し va だ: しずか だ し.',
            },
          ),
          ex.listenChoice(
            'あめ だ し、 さむい し、 きょう は 行きません。',
            [
              'あめ だ し、 あつい し、 きょう は 行きません。',
              'ゆき だ し、 さむい し、 きょう は 行きません。',
              'あめ だ から、 きょう は 行きません。',
            ],
            ['ja-p-shi', 'ja-riyuu'],
            { id: 'ja.ex.i4lshh78l5mo0p' },
          ),
          ex.translationChoice(
            'かんがえ',
            'idea, forma de pensar',
            ['duda', 'explicación', 'diferencia'],
            ['ja-kangae'],
            { id: 'ja.ex.ozwax73faqulhr' },
          ),
          ex.fillBlank(
            'よく ___ から、 きめます。',
            'Lo pienso bien y después decido.',
            'かんがえて',
            ['かんがえる', 'かんがえた', 'かんがえ'],
            ['ja-kangaemasu'],
            {
              id: 'ja.ex.o35464a3a6nf6b',
              explanation: 'て から es «después de»: かんがえて から (después de pensarlo).',
            },
          ),
          ex.matchPairs(
            [
              ['りゆう', 'razón, motivo'],
              ['かんがえ', 'idea'],
              ['かんがえます', 'pensar, reflexionar'],
              ['し', 'y además'],
            ],
            ['ja-riyuu', 'ja-kangae', 'ja-kangaemasu', 'ja-p-shi'],
            { id: 'ja.ex.jmd9ewb33lzl4c' },
          ),
          ex.orderWords(
            'それ は いい かんがえ です ね',
            'Esa es una buena idea.',
            ['ja-kangae'],
            { id: 'ja.ex.7roroy8vdrb9bl' },
          ),
          ex.translateWrite('Lo voy a pensar bien.', 'よく かんがえます。', ['ja-kangaemasu'], {
            id: 'ja.ex.8c5ww9aur1b87n',
            acceptedAnswers: ['よく かんがえて から、 きめます。'],
          }),
          ex.shortAnswer(
            'どうして この まち が すき です か？',
            '¿Por qué te gusta esta ciudad? (Responde con dos razones: es tranquila y práctica.)',
            'しずか だ し、 べんり だ から です。',
            ['しずか だ し、 べんり だ し、 すき です。', 'しずか だ し、 べんり です から。', 'しずか だ し、 べんり だ から。'],
            ['ja-p-shi', 'ja-riyuu'],
            { id: 'ja.ex.1afgf58yjhwt58' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'はず です',
        objective: 'Decir lo que es lógico esperar con はず です y hablar de errores.',
        intro: {
          explanation:
            'はず です dice lo que es lógico esperar según lo que sabes: 8時 に でた から、 もう つく はず です (salió a las 8, ya debería llegar). Va después de la forma llana; con sustantivos, の はず: 3時 から の はず です. ただしい es «correcto» y まちがえます, «equivocarse»: でんしゃ を まちがえました (me equivoqué de tren).',
          examples: [
            { target: 'けんた さん は もう つく はず です。', base: 'Kenta ya debería llegar.' },
            { target: 'すみません、 かんじ を まちがえて しまいました。', base: 'Perdón, me equivoqué con el kanji.' },
          ],
        },
        takeaways: [
          'Puedes decir lo que debería pasar según lo que sabes con はず です.',
          'Puedes decir si algo es correcto o si te equivocaste.',
        ],
        exercises: [
          ex.translationChoice(
            'はず',
            'debería (lo esperable)',
            ['quizás, puede que', 'por eso', 'todavía'],
            ['ja-hazu'],
            { id: 'ja.ex.kiaebz0n80j640' },
          ),
          ex.fillBlank(
            'けんた さん は 7時 に でた ので、 もう つく ___ です。',
            'Kenta salió a las 7, así que ya debería llegar.',
            'はず',
            ['つもり', 'ほう', 'し'],
            ['ja-hazu'],
            {
              id: 'ja.ex.15xn3ybvai5foy',
              explanation:
                'はず です es lo que esperas porque tienes información (salió a las 7). つもり es la intención de uno mismo.',
            },
          ),
          ex.listenChoice(
            '会議 は 3時 から の はず です。',
            [
              '会議 は 2時 から の はず です。',
              '会議 は 3時 まで の はず です。',
              'しけん は 3時 から の はず です。',
            ],
            ['ja-hazu'],
            { id: 'ja.ex.qo5q7pm3tbkabx' },
          ),
          ex.translationChoice(
            'ただしい',
            'correcto',
            ['fácil', 'nuevo', 'largo'],
            ['ja-tadashii'],
            { id: 'ja.ex.ommgxh7f5ejacr' },
          ),
          ex.fillBlank(
            'すみません、 かんじ を ___ しまいました。',
            'Perdón, me equivoqué con el kanji.',
            'まちがえて',
            ['まちがえた', 'まちがえる', 'まちがえ'],
            ['ja-machigaemasu'],
            {
              id: 'ja.ex.95dc90y9i55w6k',
              explanation: 'Antes de しまいました va la forma て: まちがえて しまいました.',
            },
          ),
          question(
            'ja.ex.dahq4gu59qqy3i',
            CHIKOKU,
            '¿Por qué Suzuki y Yamada creen que Tanaka ya debería estar?',
            'Porque en su correo decía que llegaba a las 8.',
            [
              'Porque siempre llega temprano.',
              'Porque la reunión empezaba a las 8.',
              'Porque lo vieron en la estación.',
            ],
            ['ja-hazu'],
            'Suzuki cuenta que el correo decía «あした は 8時 に 来ます», y Yamada concluye «もう つく はず です».',
          ),
          question(
            'ja.ex.cmuwdkhmpwuxe6',
            CHIKOKU,
            '¿Por qué se retrasa Tanaka?',
            'Porque se equivocó de tren.',
            [
              'Porque el tren se retrasó.',
              'Porque se quedó dormido.',
              'Porque olvidó la reunión.',
            ],
            ['ja-machigaemasu'],
            'Llega un correo de Tanaka: «でんしゃ を まちがえて しまった そう です» (dice que se equivocó de tren). Que el tren se retrasara era sólo una idea de Yamada.',
          ),
          ex.orderWords(
            'この 日本語 は ただしい です か',
            '¿Este japonés es correcto?',
            ['ja-tadashii'],
            { id: 'ja.ex.mrwaj88qq9nqiv' },
          ),
          ex.translateWrite(
            'Me equivoqué de tren.',
            'でんしゃ を まちがえました。',
            ['ja-machigaemasu'],
            { id: 'ja.ex.csm9vcwj53ceqy', acceptedAnswers: ['でんしゃ を まちがえて しまいました。'] },
          ),
          ex.shortAnswer(
            '会議 は なんじ から です か？',
            '¿A qué hora empieza la reunión? (Responde: debería ser desde las 3.)',
            '3時 から の はず です。',
            ['たぶん 3時 から の はず です。', '3時 の はず です。'],
            ['ja-hazu'],
            { id: 'ja.ex.d16lqxgor75e55' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'べき です',
        objective: 'Decir lo que se debe hacer con べき です y hablar del sentido común.',
        intro: {
          explanation:
            'Forma de diccionario + べき です es «se debe, hay que» por moral o por lo que te parece correcto: やくそく は まもる べき です. Es una opinión fuerte; para un consejo suave se usa た ほう が いい. No confundas: はず es lo que esperas que pase; べき, lo que está bien hacer. じょうしき es el sentido común, lo que todos consideran normal: でんしゃ で でんわ しない の が じょうしき です.',
          examples: [
            { target: 'やくそく は まもる べき です。', base: 'Las promesas se deben cumplir.' },
            { target: '日本 で は、 でんしゃ で でんわ しない の が じょうしき です。', base: 'En Japón, lo normal es no hablar por teléfono en el tren.' },
          ],
        },
        takeaways: [
          'Puedes decir lo que se debe hacer con べき です.',
          'Puedes hablar de lo que es normal o de sentido común.',
        ],
        exercises: [
          ex.translationChoice(
            'べき',
            'deber (moralmente)',
            ['debería (lo esperable)', 'quizás, puede que', 'y además'],
            ['ja-beki'],
            { id: 'ja.ex.5r5jpdf2baoqpe' },
          ),
          ex.fillBlank(
            'やくそく は まもる ___ です。',
            'Las promesas se deben cumplir.',
            'べき',
            ['はず', 'し', 'のに'],
            ['ja-beki'],
            {
              id: 'ja.ex.i00wujzx3zxhbd',
              explanation: 'べき です es lo que está bien hacer (moral). はず です sería «se supone que…».',
            },
          ),
          ex.listenChoice(
            'こども は はやく ねる べき です。',
            [
              'こども は はやく おきる べき です。',
              'こども は はやく ねる はず です。',
              'こども は はやく ねる ほう が いい です。',
            ],
            ['ja-beki'],
            { id: 'ja.ex.lc8ogelt3byqwn' },
          ),
          ex.translationChoice(
            'じょうしき',
            'sentido común',
            ['opinión', 'causa', 'regla'],
            ['ja-joushiki'],
            { id: 'ja.ex.au4js3vcccqf5t' },
          ),
          ex.fillBlank(
            '日本 で は、 でんしゃ の なか で でんわ しない の が ___ です。',
            'En Japón, lo normal es no hablar por teléfono dentro del tren.',
            'じょうしき',
            ['ぎもん', 'りゆう', 'いみ'],
            ['ja-joushiki'],
            { id: 'ja.ex.rwv327syxrlp6k', skill: 'vocabulary' },
          ),
          question(
            'ja.ex.sk0bpr7t7padnw',
            SUMAHO,
            '¿Por qué Haruto está en contra de que los niños de primaria usen celular?',
            'Porque es malo para la vista y además reduce el tiempo de estudio.',
            [
              'Porque los celulares son caros.',
              'Porque los niños no saben usarlos.',
              'Porque los padres no quieren.',
            ],
            ['ja-p-shi', 'ja-riyuu'],
            'Haruto da dos razones con し: «め に わるい し、 べんきょう の じかん も へる し».',
          ),
          question(
            'ja.ex.y0k8zi494xgrco',
            SUMAHO,
            '¿Qué ventaja ve Kenta?',
            'Que los niños pueden comunicarse con sus padres y eso da tranquilidad.',
            [
              'Que pueden estudiar con el celular.',
              'Que pueden jugar con sus amigos.',
              'Que pueden ver videos de noche.',
            ],
            ['ja-kangae'],
            'Kenta dice «おや と れんらく できる から、 あんしん だ よ».',
          ),
          question(
            'ja.ex.1rf1d1n86gg70x',
            SUMAHO,
            '¿Qué propone Haruto al final?',
            'Que se pongan reglas, como no usarlo desde las 9 de la noche.',
            [
              'Que los niños no tengan celular.',
              'Que los padres decidan todo.',
              'Que lo usen sólo los fines de semana.',
            ],
            ['ja-beki', 'ja-joushiki'],
            'Haruto dice «ルール を きめる べき だ と おもう» y propone «よる 9時 から は つかわない».',
          ),
          ex.translateWrite('Debes pedir perdón.', 'あやまる べき です。', ['ja-beki'], {
            id: 'ja.ex.kpk94kmx0501n2',
            acceptedAnswers: ['すぐ あやまる べき です。', 'あやまる べき だ。'],
          }),
          ex.shortAnswer(
            'こども は なんじ に ねる べき です か？',
            '¿A qué hora deberían dormirse los niños? (Responde: deberían dormirse a las 9.)',
            '9時 に ねる べき です。',
            ['9時 です。', '9時 に ねる べき だ と おもいます。'],
            ['ja-beki'],
            { id: 'ja.ex.85jl911tju7sdb' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'くらべる・けっか・げんいん',
        objective: 'Comparar, contar resultados y explicar causas.',
        intro: {
          explanation:
            'X と Y を くらべます es «comparar X e Y», y X と Y の ちがい, «la diferencia entre X e Y». けっか es el resultado (けっか、… al empezar una frase: «como resultado…») y げんいん, la causa: けんか の げんいん は なん です か？ Así puedes presentar datos y dar tu opinión sobre ellos.',
          examples: [
            { target: 'ふたつ の みせ を くらべて、 やすい ほう で かいました。', base: 'Comparé las dos tiendas y compré en la más barata.' },
            { target: 'けんか の げんいん は なん です か？', base: '¿Cuál es la causa de la pelea?' },
          ],
        },
        takeaways: [
          'Puedes comparar dos cosas y decir la diferencia.',
          'Puedes contar un resultado y explicar su causa.',
        ],
        exercises: [
          ex.matchPairs(
            [
              ['ちがい', 'diferencia'],
              ['くらべます', 'comparar'],
              ['けっか', 'resultado'],
              ['げんいん', 'causa'],
            ],
            ['ja-chigai', 'ja-kurabemasu', 'ja-kekka', 'ja-genin'],
            { id: 'ja.ex.k5ftvsb6qzj5tq' },
          ),
          ex.fillBlank(
            'ふたつ の みせ を ___、 やすい ほう で かいました。',
            'Comparé las dos tiendas y compré en la más barata.',
            'くらべて',
            ['くらべる', 'くらべた', 'くらべ'],
            ['ja-kurabemasu'],
            {
              id: 'ja.ex.0vga4to5lkv2jd',
              explanation: 'La forma て une dos acciones seguidas: くらべて、 かいました.',
            },
          ),
          ex.listenChoice(
            'しけん の けっか は あした わかります。',
            [
              'しけん の けっか は きょう わかります。',
              'しごと の けっか は あした わかります。',
              'しけん の けっか は あした わかりません。',
            ],
            ['ja-kekka'],
            { id: 'ja.ex.famw4w5cdwakxl' },
          ),
          ex.fillBlank(
            'けんか の ___ は なん です か？',
            '¿Cuál es la causa de la pelea?',
            'げんいん',
            ['けっか', 'じょうしき', 'ぎもん'],
            ['ja-genin'],
            { id: 'ja.ex.13uzsvg1dght4i', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'スペイン語 と 日本語 の いちばん 大きい ___ は なん です か？',
            '¿Cuál es la mayor diferencia entre el español y el japonés?',
            'ちがい',
            ['けっか', 'げんいん', 'りゆう'],
            ['ja-chigai'],
            { id: 'ja.ex.chysmzqxd41kkt', skill: 'vocabulary' },
          ),
          question(
            'ja.ex.3puvf2lzooyshm',
            CHOUSA,
            '¿Qué se comparó en el artículo?',
            'El tiempo de estudio de estudiantes de bachillerato de Japón y de México.',
            [
              'Los resultados de un examen de japonés.',
              'Las escuelas de primaria de los dos países.',
              'Las comidas de los estudiantes.',
            ],
            ['ja-kurabemasu'],
            'El texto empieza: «日本 と メキシコ の こうこう の せいと の べんきょう じかん を くらべました».',
          ),
          question(
            'ja.ex.j2pcubr2y1y50z',
            CHOUSA,
            'Según el artículo, ¿cuál es la mayor diferencia?',
            'Las academias (juku) a las que van muchos estudiantes japoneses después de la escuela.',
            [
              'Las horas de sueño.',
              'Los deportes que practican.',
              'El precio de las escuelas.',
            ],
            ['ja-chigai', 'ja-kekka'],
            'Dice «いちばん 大きい ちがい は じゅく です» y que en Japón muchos van a la じゅく después de clases.',
          ),
          question(
            'ja.ex.dnothilxrkt3lx',
            CHOUSA,
            '¿Qué hacen más los estudiantes mexicanos?',
            'Pasan más tiempo con su familia.',
            [
              'Estudian más horas.',
              'Van más a academias.',
              'Trabajan después de la escuela.',
            ],
            ['ja-chigai'],
            'El texto dice «メキシコ の せいと は かぞく と いっしょに いる じかん が ながかった です».',
          ),
          ex.translateWrite(
            'Comparé Japón y México.',
            '日本 と メキシコ を くらべました。',
            ['ja-kurabemasu'],
            { id: 'ja.ex.ok47oaytoqlpbg' },
          ),
          ex.shortAnswer(
            'けんか の げんいん は なん でした か？',
            '¿Cuál fue la causa de la pelea? (Responde: la causa fue el celular.)',
            'げんいん は スマホ でした。',
            ['スマホ でした。', 'スマホ が げんいん でした。', 'げんいん は スマホ です。'],
            ['ja-genin'],
            { id: 'ja.ex.wy088dik2bgnfy' },
          ),
        ],
      },
    ],
  },
};
