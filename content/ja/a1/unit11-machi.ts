import type { JaUnitDef } from '../../ja-course';
import { JA_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A1 U11 «Cómo es: describir» (docs/JA_A1_A2.md): describir una ciudad, una cosa o una
 * persona con adjetivos -i (あたらしい, ふるい, おもしろい…) y -na (きれい, しずか, にぎやか, ゆうめい),
 * con el negativo de cada grupo (たかくない です / しずか じゃ ありません), いい → よくない, とても y
 * あまり + negativo, y でも para oponer dos ideas. Trampa: きれい termina en い pero es -na
 * (きれいな まち, きれい じゃ ありません). やさしい es «amable» con personas y «fácil» con cosas.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const KYOUTO = dialogue(
  'ja.stim.a1-u11-kyouto',
  'Sofía le pregunta al señor Suzuki por Kioto y Tokio.',
  [
    ['ソフィア', '鈴木 さん、 京都 は しずか です か？'],
    ['鈴木', 'はい、 しずかな まち です。 とても きれい です。'],
    ['ソフィア', '東京 は？'],
    ['鈴木', '東京 は とても にぎやか です。'],
    ['ソフィア', 'わたし の まち も にぎやか です。'],
  ],
  JA_A1_RATE,
);

const YUI = reading(
  'ja.stim.a1-u11-yui',
  'post',
  'Yui escribe sobre su ciudad en una red social.',
  [
    'わたし の まち は 小さい です。',
    'あまり ゆうめい じゃ ありません。',
    'でも、 とても しずか です。',
    'まち の ひと は とても やさしい です。',
    'えき は ふるい です。 でも、 きれい です。',
  ],
  { from: 'ゆい' },
);

const NIHONGO = dialogue(
  'ja.stim.a1-u11-nihongo',
  'Yui le pregunta a Carlos por su clase de japonés.',
  [
    ['ゆい', 'カルロス さん、 日本語 の べんきょう は おもしろい です か？'],
    ['カルロス', 'はい、 とても おもしろい です。 でも、 かんじ は むずかしい です。'],
    ['ゆい', 'ひらがな は？'],
    ['カルロス', 'ひらがな は あまり むずかしくない です。'],
    ['ゆい', 'いい 先生 です か？'],
    ['カルロス', 'はい、 とても いい 先生 です。'],
  ],
  JA_A1_RATE,
);

export const JA_A1_U11: JaUnitDef = {
  names: ['鈴木', 'ゆい', 'ソフィア', 'カルロス', '田中', '東京', '京都'],
  support: ['かんじ', 'ひらがな'],
  readings: { 鈴木: 'Suzuki' },
  unit: {
    position: 11,
    title: 'Cómo es: describir',
    titleEn: 'どんな まち？',
    description:
      'Adjetivos -i y -na: きれいな まち, たかくない, しずか じゃ ありません; とても, あまり〜ない y でも.',
    emoji: '🏙️',
    objective:
      'Puedes describir tu ciudad, una cosa o una persona con adjetivos, decir lo que no es, matizar con «muy» y «no muy» y oponer dos ideas con «pero».',
    grammar: {
      title: 'Adjetivos -i y -na · negativo · とても / あまり〜ない',
      explanation:
        'En japonés hay dos grupos de adjetivos. Los -i terminan en い y van directo delante del sustantivo (あたらしい まち); su negativo cambia い por くない: あたらしくない です (no es nuevo). いい (bueno) es irregular: よくない. Los -na llevan な delante del sustantivo (しずかな まち) y su negativo es じゃ ありません, como un sustantivo: しずか じゃ ありません. Ojo: きれい termina en い pero es -na: きれいな まち. とても es «muy»; あまり + negativo es «no muy»: あまり たかくない です. でも (pero) va al principio de la frase.',
      examples: [
        { target: '京都 は きれいな まち です。', base: 'Kioto es una ciudad linda.' },
        { target: 'わたし の まち は あまり にぎやか じゃ ありません。', base: 'Mi ciudad no es muy animada.' },
        { target: 'かんじ は むずかしい です。 でも、 おもしろい です。', base: 'Los kanji son difíciles. Pero son interesantes.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U11). Revisar: el negativo cortés con くない です (también se acepta く ありません), よくない, あまり + negativo, でも al principio de la frase con coma, «ひらがな は？» como pregunta corta, やさしい con personas (amable) y con cosas (fácil), y la publicación de Yui. Sin revisión nativa.',
    },
    words: [
      w(
        'ja-atarashii',
        'あたらしい',
        'atarashii',
        'nuevo',
        'あたらしい けいたい です。',
        'Es un celular nuevo.',
        ['i-adjective'],
        { acceptedTranslations: ['nueva'] },
      ),
      w(
        'ja-furui',
        'ふるい',
        'furui',
        'viejo (cosas)',
        'この えき は ふるい です。',
        'Esta estación es vieja.',
        ['i-adjective'],
        { acceptedTranslations: ['viejo', 'antiguo'] },
      ),
      w(
        'ja-kirei',
        'きれい',
        'kirei',
        'lindo; limpio',
        'きれいな まち です。',
        'Es una ciudad linda.',
        ['na-adjective'],
        { acceptedTranslations: ['lindo', 'bonito', 'limpio'] },
      ),
      w(
        'ja-shizuka',
        'しずか',
        'shizuka',
        'tranquilo, silencioso',
        'この へや は しずか です。',
        'Esta habitación es tranquila.',
        ['na-adjective'],
        { acceptedTranslations: ['tranquilo', 'silencioso'] },
      ),
      w(
        'ja-nigiyaka',
        'にぎやか',
        'nigiyaka',
        'animado, con mucha gente',
        '東京 は にぎやかな まち です。',
        'Tokio es una ciudad animada.',
        ['na-adjective'],
        { acceptedTranslations: ['animado', 'bullicioso'] },
      ),
      w(
        'ja-yuumei',
        'ゆうめい',
        'yūmei',
        'famoso',
        '京都 は ゆうめい です。',
        'Kioto es famoso.',
        ['na-adjective'],
        { acceptedTranslations: ['famosa', 'conocido'] },
      ),
      w(
        'ja-ii',
        'いい',
        'ii',
        'bueno',
        'いい 先生 です。',
        'Es un buen profesor.',
        ['i-adjective'],
        { acceptedTranslations: ['buena', 'bien'] },
      ),
      w(
        'ja-warui',
        'わるい',
        'warui',
        'malo',
        'わるい ひと じゃ ありません。',
        'No es una mala persona.',
        ['i-adjective'],
        { acceptedTranslations: ['mala'] },
      ),
      w(
        'ja-omoshiroi',
        'おもしろい',
        'omoshiroi',
        'interesante, divertido',
        'この 本 は おもしろい です。',
        'Este libro es interesante.',
        ['i-adjective'],
        { acceptedTranslations: ['interesante', 'divertido', 'gracioso'] },
      ),
      w(
        'ja-muzukashii',
        'むずかしい',
        'muzukashii',
        'difícil',
        'かんじ は むずかしい です。',
        'Los kanji son difíciles.',
        ['i-adjective'],
      ),
      w(
        'ja-yasashii',
        'やさしい',
        'yasashii',
        'amable; fácil',
        'はは は やさしい です。',
        'Mi madre es amable.',
        ['i-adjective'],
        { acceptedTranslations: ['amable', 'fácil', 'simple'] },
      ),
      w('ja-totemo', 'とても', 'totemo', 'muy', 'とても おいしい です。', 'Es muy rico.', ['adverb']),
      w(
        'ja-amari',
        'あまり',
        'amari',
        'no muy (con negativo)',
        'あまり たかくない です。',
        'No es muy caro.',
        ['adverb'],
        { acceptedTranslations: ['no muy', 'no mucho'] },
      ),
      w(
        'ja-machi',
        'まち',
        'machi',
        'ciudad, barrio',
        'わたし の まち は 小さい です。',
        'Mi ciudad es pequeña.',
        ['places'],
        { emoji: '🏙️', acceptedTranslations: ['ciudad', 'barrio', 'pueblo'] },
      ),
      w(
        'ja-demo',
        'でも',
        'demo',
        'pero',
        'ふるい です。 でも、 きれい です。',
        'Es viejo. Pero está limpio.',
        ['connector'],
        { acceptedTranslations: ['sin embargo'] },
      ),
      w(
        'ja-hito',
        'ひと',
        'hito',
        'persona',
        'あの ひと は だれ です か？',
        '¿Quién es aquella persona?',
        ['people'],
        { acceptedTranslations: ['gente'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'あたらしい, ふるい, いい, わるい',
        objective: 'Decir si algo es nuevo o viejo, bueno o malo, y lo que no es.',
        intro: {
          explanation:
            'Los adjetivos -i terminan en い. El negativo cambia la い final por くない: あたらしい → あたらしくない です (no es nuevo), ふるい → ふるくない です. いい (bueno) es irregular: su negativo es よくない (no es bueno); nunca いくない. ふるい es viejo para cosas, no para personas.',
          examples: [
            { target: 'この とけい は あたらしい です。', base: 'Este reloj es nuevo.' },
            { target: 'この 本 は よくない です。', base: 'Este libro no es bueno.' },
          ],
        },
        takeaways: [
          'Puedes decir que algo no es con くない です: ふるくない です.',
          'Puedes usar いい y su negativo irregular よくない.',
        ],
        exercises: [
          ex.translationChoice(
            'あたらしい',
            'nuevo',
            ['viejo (cosas)', 'bueno', 'malo'],
            ['ja-atarashii'],
            { id: 'ja.ex.p0zp68x3zsbqa7' },
          ),
          ex.translationChoice(
            'ふるい',
            'viejo (cosas)',
            ['nuevo', 'barato', 'pequeño'],
            ['ja-furui'],
            {
              id: 'ja.ex.hwxy4xol0owxl2',
              explanation: 'ふるい es viejo para cosas (una casa, una estación); no se usa para personas.',
            },
          ),
          ex.matchPairs(
            [
              ['あたらしい', 'nuevo'],
              ['ふるい', 'viejo'],
              ['いい', 'bueno'],
              ['わるい', 'malo'],
            ],
            ['ja-atarashii', 'ja-furui', 'ja-ii', 'ja-warui'],
            { id: 'ja.ex.9hqc841s4obzw7' },
          ),
          ex.listenChoice(
            'この とけい は あたらしくない です。',
            [
              'この とけい は あたらしい です。',
              'この とけい は ふるくない です。',
              'この とけい は よくない です。',
            ],
            ['ja-atarashii'],
            { id: 'ja.ex.w1m44dfqvg4oqp' },
          ),
          ex.fillBlank(
            'この けいたい は ___ です。 あたらしい です。',
            'Este celular no es viejo. Es nuevo.',
            'ふるくない',
            ['ふるい', 'あたらしくない', 'わるい'],
            ['ja-furui', 'ja-atarashii'],
            {
              id: 'ja.ex.g82hb85azw8ctx',
              explanation: 'Negativo de un adjetivo -i: la い final cambia por くない. ふるい → ふるくない.',
            },
          ),
          ex.fillBlank(
            'この 本 は ___ です。',
            'Este libro no es bueno.',
            'よくない',
            ['いい', 'わるい', 'わるくない'],
            ['ja-ii'],
            {
              id: 'ja.ex.1s93xw5tgl132e',
              explanation: 'いい es irregular: su negativo es よくない.',
            },
          ),
          ex.orderWords(
            'わたし の いえ は ふるい です',
            'Mi casa es vieja.',
            ['ja-furui'],
            { id: 'ja.ex.f13hujdh0llktj' },
          ),
          ex.translateWrite(
            'Este reloj es nuevo.',
            'この とけい は あたらしい です。',
            ['ja-atarashii'],
            { id: 'ja.ex.evn8yjctuhxhyc' },
          ),
          ex.shortAnswer(
            'その かばん は あたらしい です か？',
            '¿Ese bolso es nuevo? (Responde que no, que no es nuevo.)',
            'いいえ、 あたらしくない です。',
            [
              'いいえ、 あたらしく ありません。',
              'いいえ、 この かばん は あたらしくない です。',
              'いいえ、 ふるい です。',
            ],
            ['ja-atarashii'],
            { id: 'ja.ex.oy4bewaeseq9re' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'きれいな まち',
        objective: 'Describir una ciudad con adjetivos -na.',
        intro: {
          explanation:
            'Los adjetivos -na llevan な cuando van delante del sustantivo: しずかな まち (una ciudad tranquila), ゆうめいな まち (una ciudad famosa). Al final de la frase van sin な: まち は しずか です. El negativo es como el de un sustantivo: しずか じゃ ありません. Atención: きれい (lindo, limpio) termina en い, pero es -na: きれいな まち, きれい じゃ ありません.',
          examples: [
            { target: '京都 は きれいな まち です。', base: 'Kioto es una ciudad linda.' },
            { target: 'この まち は しずか じゃ ありません。', base: 'Esta ciudad no es tranquila.' },
          ],
        },
        takeaways: [
          'Puedes poner un adjetivo -na delante del sustantivo con な: にぎやかな まち.',
          'Puedes decir lo que no es con じゃ ありません: ゆうめい じゃ ありません.',
        ],
        exercises: [
          ex.translationChoice('まち', 'ciudad, barrio', ['estación', 'escuela', 'tienda'], ['ja-machi'], {
            id: 'ja.ex.77egbo15wxy1g9',
          }),
          ex.matchPairs(
            [
              ['きれい', 'lindo; limpio'],
              ['しずか', 'tranquilo'],
              ['にぎやか', 'animado'],
              ['ゆうめい', 'famoso'],
            ],
            ['ja-kirei', 'ja-shizuka', 'ja-nigiyaka', 'ja-yuumei'],
            { id: 'ja.ex.bo866wufu5tcen' },
          ),
          ex.translationChoice(
            'きれい',
            'lindo; limpio',
            ['tranquilo, silencioso', 'famoso', 'nuevo'],
            ['ja-kirei'],
            {
              id: 'ja.ex.i35mpxdaz6kgjf',
              explanation: 'きれい termina en い, pero es un adjetivo -na: きれいな まち.',
            },
          ),
          ex.listenChoice(
            'しずかな まち です。',
            ['にぎやかな まち です。', 'きれいな まち です。', 'ゆうめいな まち です。'],
            ['ja-shizuka', 'ja-machi'],
            { id: 'ja.ex.mqcv2see8ccjps' },
          ),
          ex.fillBlank(
            '京都 は ___ まち です。',
            'Kioto es una ciudad famosa.',
            'ゆうめいな',
            ['ゆうめい', 'ゆうめいに', 'ゆうめいで'],
            ['ja-yuumei', 'ja-machi'],
            {
              id: 'ja.ex.mt9l9f6b995666',
              explanation: 'Un adjetivo -na delante del sustantivo lleva な: ゆうめいな まち.',
            },
          ),
          ex.fillBlank(
            'この まち は ___ じゃ ありません。',
            'Esta ciudad no es tranquila.',
            'しずか',
            ['しずかな', 'にぎやかな', 'きれいな'],
            ['ja-shizuka'],
            {
              id: 'ja.ex.1glhq92hcomk60',
              explanation: 'Con じゃ ありません el adjetivo -na va sin な: しずか じゃ ありません.',
            },
          ),
          ex.orderWords(
            '東京 は にぎやかな まち です',
            'Tokio es una ciudad animada.',
            ['ja-nigiyaka', 'ja-machi'],
            { id: 'ja.ex.n2kdzr5zb1ng72' },
          ),
          ex.translateWrite(
            'Mi ciudad no es famosa.',
            'わたし の まち は ゆうめい じゃ ありません。',
            ['ja-yuumei', 'ja-machi'],
            {
              id: 'ja.ex.534f6ck6kexf53',
              acceptedAnswers: ['わたし の まち は ゆうめい では ありません。', 'まち は ゆうめい じゃ ありません。'],
            },
          ),
          ex.shortAnswer(
            'この まち は しずか です か？',
            '¿Esta ciudad es tranquila? (Responde que sí, que es una ciudad tranquila.)',
            'はい、 しずかな まち です。',
            ['はい、 しずか です。', 'はい、 この まち は しずか です。'],
            ['ja-shizuka', 'ja-machi'],
            { id: 'ja.ex.m853ufnl2s3ozo' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'とても おもしろい',
        objective: 'Opinar sobre cosas y personas con «muy».',
        intro: {
          explanation:
            'とても es «muy» y va delante del adjetivo: とても おもしろい です (es muy interesante). やさしい tiene dos sentidos: con personas es «amable» (はは は やさしい です) y con cosas, «fácil» (ひらがな は やさしい です). むずかしい es «difícil». かんじ son los caracteres chinos del japonés; ひらがな, el silabario que ya conoces.',
          examples: [
            { target: '日本語 は とても おもしろい です。', base: 'El japonés es muy interesante.' },
            { target: 'かんじ は とても むずかしい です。', base: 'Los kanji son muy difíciles.' },
          ],
        },
        takeaways: [
          'Puedes decir «muy» con とても delante del adjetivo.',
          'Puedes usar やさしい para una persona amable y para algo fácil.',
        ],
        exercises: [
          ex.translationChoice(
            'おもしろい',
            'interesante, divertido',
            ['difícil', 'amable; fácil', 'famoso'],
            ['ja-omoshiroi'],
            { id: 'ja.ex.hmmz9lr285mhza' },
          ),
          ex.matchPairs(
            [
              ['おもしろい', 'interesante'],
              ['むずかしい', 'difícil'],
              ['やさしい', 'fácil; amable'],
              ['とても', 'muy'],
            ],
            ['ja-omoshiroi', 'ja-muzukashii', 'ja-yasashii', 'ja-totemo'],
            { id: 'ja.ex.9ysm16trtkq3gd' },
          ),
          ex.listenChoice(
            '日本語 は とても おもしろい です。',
            [
              '日本語 は とても むずかしい です。',
              '日本語 は とても やさしい です。',
              'スペイン語 は とても おもしろい です。',
            ],
            ['ja-omoshiroi', 'ja-totemo'],
            { id: 'ja.ex.zor6wysl7yra8i' },
          ),
          ex.fillBlank(
            'かんじ は とても ___ です。',
            'Los kanji son muy difíciles.',
            'むずかしい',
            ['やさしい', 'おもしろい', 'あたらしい'],
            ['ja-muzukashii', 'ja-totemo'],
            { id: 'ja.ex.pfuu7wvs859fvi', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            '田中 先生 は とても ___ です。',
            'El profesor Tanaka es muy amable.',
            'やさしい',
            ['むずかしい', 'ふるい', 'わるい'],
            ['ja-yasashii', 'ja-totemo'],
            {
              id: 'ja.ex.qbhg54wf3vlko6',
              skill: 'vocabulary',
              explanation: 'Con personas, やさしい es «amable». Con cosas, es «fácil».',
            },
          ),
          question(
            'ja.ex.66xd4z935xzmgl',
            KYOUTO,
            '¿Cómo es Kioto, según el señor Suzuki?',
            'Tranquila y muy linda.',
            ['Muy animada.', 'Famosa pero fea.', 'Nueva y grande.'],
            ['ja-shizuka', 'ja-kirei', 'ja-totemo'],
            'Suzuki dice «しずかな まち です。 とても きれい です».',
          ),
          question(
            'ja.ex.vv2u6fcwvozttz',
            KYOUTO,
            '¿Cómo es la ciudad de Sofía?',
            'Animada, como Tokio.',
            ['Tranquila, como Kioto.', 'Muy linda.', 'No lo dice.'],
            ['ja-nigiyaka', 'ja-machi'],
            'Sofía dice «わたし の まち も にぎやか です»: も es «también», como Tokio.',
          ),
          ex.orderWords(
            'ひらがな は とても やさしい です',
            'El hiragana es muy fácil.',
            ['ja-yasashii', 'ja-totemo'],
            { id: 'ja.ex.wirfmx7ml1q79h' },
          ),
          ex.translateWrite(
            'El japonés es muy interesante.',
            '日本語 は とても おもしろい です。',
            ['ja-omoshiroi', 'ja-totemo'],
            { id: 'ja.ex.46nrel7ch16pzc' },
          ),
          ex.shortAnswer(
            'スペイン語 は むずかしい です か？',
            '¿El español es difícil? (Responde que no, que es fácil.)',
            'いいえ、 やさしい です。',
            ['いいえ、 むずかしくない です。', 'いいえ、 スペイン語 は やさしい です。', 'いいえ、 とても やさしい です。'],
            ['ja-yasashii', 'ja-muzukashii'],
            { id: 'ja.ex.d6jc45bsozmany' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'あまり〜ない, でも',
        objective: 'Matizar con «no muy» y oponer dos ideas con «pero».',
        intro: {
          explanation:
            'あまり va siempre con un negativo y significa «no muy»: あまり たかくない です (no es muy caro), あまり しずか じゃ ありません (no es muy tranquilo). でも (pero) empieza una frase nueva: ふるい です。 でも、 きれい です (es viejo; pero está limpio). ひと es «persona» o «gente»: まち の ひと (la gente de la ciudad).',
          examples: [
            { target: 'この まち は あまり にぎやか じゃ ありません。', base: 'Esta ciudad no es muy animada.' },
            { target: 'えき は ふるい です。 でも、 きれい です。', base: 'La estación es vieja. Pero está limpia.' },
          ],
        },
        takeaways: [
          'Puedes decir «no muy» con あまり + negativo.',
          'Puedes oponer dos ideas con でも al principio de la segunda frase.',
        ],
        exercises: [
          ex.translationChoice(
            'あまり',
            'no muy (con negativo)',
            ['muy', 'también', 'pero'],
            ['ja-amari'],
            { id: 'ja.ex.xz36noi7metk1w', explanation: 'あまり siempre va con un verbo o adjetivo en negativo.' },
          ),
          ex.translationChoice('でも', 'pero', ['y', 'también', 'hasta'], ['ja-demo'], {
            id: 'ja.ex.tbgn7b4cjia8s9',
          }),
          ex.translationChoice('ひと', 'persona', ['ciudad, barrio', 'familia', 'tienda'], ['ja-hito'], {
            id: 'ja.ex.z30k1r02g84vl1',
          }),
          ex.listenChoice(
            'この まち は あまり にぎやか じゃ ありません。',
            [
              'この まち は とても にぎやか です。',
              'この まち は あまり きれい じゃ ありません。',
              'この まち は あまり しずか じゃ ありません。',
            ],
            ['ja-amari', 'ja-nigiyaka'],
            { id: 'ja.ex.1sna3qepaiva8r' },
          ),
          ex.fillBlank(
            'この ラーメン は ___ おいしくない です。',
            'Este ramen no es muy rico.',
            'あまり',
            ['とても', 'でも', 'も'],
            ['ja-amari'],
            {
              id: 'ja.ex.nsnhf5svu2ponv',
              explanation: 'Con un negativo (おいしくない), «no muy» es あまり. とても va con afirmativo.',
            },
          ),
          ex.fillBlank(
            'えき は ふるい です。 ___、 きれい です。',
            'La estación es vieja. Pero está limpia.',
            'でも',
            ['とても', 'あまり', 'と'],
            ['ja-demo'],
            { id: 'ja.ex.wbbmbzw7fs4wc5', explanation: 'でも (pero) empieza la segunda frase.' },
          ),
          question(
            'ja.ex.q17j85slt3yhum',
            YUI,
            '¿Es famosa la ciudad de Yui?',
            'No mucho.',
            ['Sí, muy famosa.', 'Sí, por su estación.', 'No lo dice.'],
            ['ja-amari', 'ja-yuumei'],
            'Yui escribe «あまり ゆうめい じゃ ありません»: no es muy famosa.',
          ),
          question(
            'ja.ex.vh6iychttsb30p',
            YUI,
            '¿Cómo es la gente de la ciudad de Yui?',
            'Muy amable.',
            ['Muy animada.', 'No muy amable.', 'Famosa.'],
            ['ja-hito', 'ja-yasashii'],
            'Yui escribe «まち の ひと は とても やさしい です».',
          ),
          ex.translateWrite(
            'Este libro no es muy interesante.',
            'この 本 は あまり おもしろくない です。',
            ['ja-amari', 'ja-omoshiroi'],
            { id: 'ja.ex.9v4johcm4xjqyv', acceptedAnswers: ['この 本 は あまり おもしろく ありません。'] },
          ),
          ex.shortAnswer(
            '東京 は しずか です か？',
            '¿Tokio es tranquilo? (Responde que no es muy tranquilo, pero que es interesante.)',
            'あまり しずか じゃ ありません。 でも、 おもしろい です。',
            [
              'いいえ、 あまり しずか じゃ ありません。 でも、 おもしろい です。',
              'あまり しずか では ありません。 でも、 おもしろい です。',
              'いいえ、 あまり しずか じゃ ありません。 でも、 とても おもしろい です。',
            ],
            ['ja-amari', 'ja-demo', 'ja-shizuka'],
            { id: 'ja.ex.rlpq35qvn1gkf6' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'わたし の まち',
        objective: 'Describir tu ciudad, tus clases o a una persona con todo lo de la unidad.',
        intro: {
          explanation:
            'Para describir algo combina los dos grupos: adjetivo -i directo (いい 先生, あたらしい えき) y adjetivo -na con な (ゆうめいな ひと). Para negar: くない です (-i) o じゃ ありません (-na). Y matiza: とても (muy), あまり + negativo (no muy), でも (pero).',
          examples: [
            { target: 'ゆうめいな ひと です。', base: 'Es una persona famosa.' },
            { target: 'かんじ は あまり やさしくない です。', base: 'Los kanji no son muy fáciles.' },
          ],
        },
        takeaways: [
          'Puedes describir tu ciudad con adjetivos -i y -na, en afirmativo y en negativo.',
          'Puedes dar una opinión matizada con とても, あまり y でも.',
        ],
        exercises: [
          question(
            'ja.ex.egtoet22n5p1ae',
            NIHONGO,
            '¿Qué le resulta difícil a Carlos?',
            'Los kanji.',
            ['El hiragana.', 'Todo el japonés.', 'Nada: todo es fácil.'],
            ['ja-muzukashii', 'ja-demo'],
            'Carlos dice «でも、 かんじ は むずかしい です»; el hiragana «あまり むずかしくない».',
          ),
          question(
            'ja.ex.2w3tm1q6bihw2f',
            NIHONGO,
            '¿Cómo es el profesor de Carlos?',
            'Muy bueno.',
            ['No muy bueno.', 'Muy difícil.', 'Famoso.'],
            ['ja-ii', 'ja-totemo'],
            'Carlos responde «はい、 とても いい 先生 です».',
          ),
          ex.listenChoice(
            'ゆうめいな ひと です。',
            ['きれいな ひと です。', 'やさしい ひと です。', 'おもしろい ひと です。'],
            ['ja-yuumei', 'ja-hito'],
            { id: 'ja.ex.w5k5ojupl1saqh' },
          ),
          ex.fillBlank(
            'この まち は ___ です。 ひと が いません。',
            'Esta ciudad es tranquila. No hay gente.',
            'しずか',
            ['にぎやか', 'ゆうめい', 'わるい'],
            ['ja-shizuka', 'ja-hito'],
            { id: 'ja.ex.edc9urc3tjl6k4', skill: 'vocabulary' },
          ),
          ex.translationChoice(
            'わるい',
            'malo',
            ['bueno', 'nuevo', 'viejo (cosas)'],
            ['ja-warui'],
            { id: 'ja.ex.ux4l8x9k4fr619' },
          ),
          ex.orderWords(
            'かんじ は あまり やさしくない です',
            'Los kanji no son muy fáciles.',
            ['ja-amari', 'ja-yasashii'],
            { id: 'ja.ex.lwlpnd9o57q0j4' },
          ),
          ex.translateWrite(
            'Kioto es una ciudad famosa.',
            '京都 は ゆうめいな まち です。',
            ['ja-yuumei', 'ja-machi'],
            { id: 'ja.ex.35nql3pk3d3ua3' },
          ),
          ex.shortAnswer(
            '日本語 は むずかしい です か？',
            '¿El japonés es difícil? (Responde que es difícil, pero interesante.)',
            'むずかしい です。 でも、 おもしろい です。',
            [
              'はい、 むずかしい です。 でも、 おもしろい です。',
              'はい、 むずかしい です。 でも、 とても おもしろい です。',
              'むずかしい です。 でも、 とても おもしろい です。',
            ],
            ['ja-muzukashii', 'ja-demo', 'ja-omoshiroi'],
            { id: 'ja.ex.0brddp5mvu0fdo' },
          ),
        ],
      },
    ],
  },
};
