import type { JaUnitDef } from '../../ja-course';
import { JA_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A1 U14 «El clima y las estaciones» (docs/JA_A1_A2.md): las cuatro estaciones (はる, なつ, あき,
 * ふゆ), los adjetivos de temperatura (あつい, さむい, あたたかい, すずしい), el tiempo (はれ, くもり,
 * あめ, ゆき, かぜ), あめ が ふります / ふって います, el pronóstico con でしょう y el pasado de los
 * adjetivos: -i → かった (あつかった, さむくなかった, いい → よかった); -na y sustantivos → でした.
 * Cultura: Japón está en el hemisferio norte: diciembre es invierno y julio, verano (al revés que en
 * Sudamérica); いい てんき です ね es la charla de todos los días.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const DENWA = dialogue(
  'ja.stim.a1-u14-denwa',
  'Es diciembre. María, en Argentina, habla por videollamada con Yui, que vive en Japón.',
  [
    ['ゆい', 'マリア さん、 アルゼンチン は いま あつい です か？'],
    ['マリア', 'はい、 とても あつい です よ。 12がつ は なつ です。'],
    ['ゆい', 'そう です か！ 日本 は いま ふゆ です。'],
    ['ゆい', 'きょう は ゆき が ふって います。'],
    ['マリア', 'いい です ね！ わたし は ゆき が すき です。'],
  ],
  JA_A1_RATE,
);

const YOHOU = reading(
  'ja.stim.a1-u14-yohou',
  'notice',
  'El pronóstico del tiempo para mañana en dos ciudades de Japón.',
  [
    '東京 は はれ でしょう。',
    'ひる は あたたかい でしょう。',
    'よる は くもり でしょう。',
    '札幌 は ゆき が ふる でしょう。',
    'とても さむい でしょう。',
  ],
  { title: 'あした の てんき' },
);

const HAGAKI = reading(
  'ja.stim.a1-u14-hagaki',
  'postcard',
  'Kenta le escribe una postal a María después de un viaje.',
  [
    'マリア さん、 こんにちは。',
    'せんしゅう 札幌 へ 行きました。',
    'とても さむかった です。',
    'まいにち ゆき が ふりました。',
    'ゆき は とても きれい でした よ。',
  ],
  { from: 'けんた', to: 'マリア' },
);

export const JA_A1_U14: JaUnitDef = {
  names: ['ゆい', 'マリア', 'けんた', '東京', '札幌'],
  support: ['12がつ', '7がつ'],
  readings: {
    東京: 'Tōkyō',
    札幌: 'Sapporo',
    '12がつ': 'jūnigatsu',
    '7がつ': 'shichigatsu',
  },
  unit: {
    position: 14,
    title: 'El clima y las estaciones',
    titleEn: 'いい てんき ですね',
    description:
      'Las cuatro estaciones (al revés que en Sudamérica), あつい y さむい, はれ, くもり, あめ y ゆき, ふります, でしょう y el pasado de los adjetivos: あつかった, きれい でした.',
    emoji: '🌸',
    objective:
      'Puedes hablar del tiempo de hoy, decir cómo es cada estación, entender un pronóstico simple y contar qué tiempo hizo ayer.',
    grammar: {
      title: 'あつかった · きれい でした · ふります · でしょう',
      explanation:
        'Los adjetivos -i forman el pasado ellos mismos: あつい → あつかった です (hizo calor), さむくない → さむくなかった です (no hizo frío), y いい → よかった. Nunca se dice あつい でした. Los adjetivos -na y los sustantivos llevan でした: きれい でした, あめ でした. Para la lluvia y la nieve se usa ふります (caer): あめ が ふります; ahora mismo, あめ が ふって います. でしょう después de un sustantivo, un adjetivo o un verbo de diccionario es «probablemente»: es la palabra de los pronósticos. Y ojo: Japón está en el hemisferio norte, así que 12がつ (diciembre) es invierno.',
      examples: [
        { target: 'きのう は とても あつかった です。', base: 'Ayer hizo mucho calor.' },
        {
          target: 'あした は あめ が ふる でしょう。',
          base: 'Mañana probablemente lloverá.',
        },
        { target: '日本 の 12がつ は ふゆ です。', base: 'En Japón, diciembre es invierno.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U14). Revisar «あさ の かぜ は すずしい です ね», el pronóstico con でしょう (はれ でしょう, ゆき が ふる でしょう), el uso de あつい / あたたかい / すずしい para clima, y que «いい てんき です ね» suene natural como charla. Meses (12がつ, 7がつ) van como apoyo con su lectura. Sin revisión nativa.',
    },
    words: [
      w(
        'ja-haru',
        'はる',
        'haru',
        'primavera',
        '日本 の はる は きれい です。',
        'La primavera de Japón es linda.',
        [],
        { emoji: '🌸' },
      ),
      w(
        'ja-natsu',
        'なつ',
        'natsu',
        'verano',
        'なつ は とても あつい です。',
        'En verano hace mucho calor.',
        [],
        { emoji: '🏖️' },
      ),
      w(
        'ja-aki',
        'あき',
        'aki',
        'otoño',
        'あき は すずしい です。',
        'En otoño está fresco.',
        [],
        { emoji: '🍁' },
      ),
      w(
        'ja-fuyu',
        'ふゆ',
        'fuyu',
        'invierno',
        'ふゆ は さむい です ね。',
        'En invierno hace frío, ¿no?',
        [],
        { emoji: '⛄' },
      ),
      w(
        'ja-tenki',
        'てんき',
        'tenki',
        'tiempo (clima)',
        'きょう は いい てんき です ね。',
        'Hoy hace buen tiempo, ¿no?',
        [],
        { acceptedTranslations: ['clima', 'el tiempo'] },
      ),
      w(
        'ja-ame',
        'あめ',
        'ame',
        'lluvia',
        'きのう は あめ でした。',
        'Ayer llovió.',
        [],
        { emoji: '🌧️' },
      ),
      w(
        'ja-yuki',
        'ゆき',
        'yuki',
        'nieve',
        'ふゆ に ゆき が ふります。',
        'En invierno nieva.',
        [],
        { emoji: '❄️' },
      ),
      w(
        'ja-hare',
        'はれ',
        'hare',
        'soleado',
        'あした は はれ でしょう。',
        'Mañana probablemente estará soleado.',
        [],
        { emoji: '☀️', acceptedTranslations: ['despejado', 'buen tiempo'] },
      ),
      w(
        'ja-kumori',
        'くもり',
        'kumori',
        'nublado',
        'きょう は くもり です。',
        'Hoy está nublado.',
        [],
        { emoji: '☁️' },
      ),
      w(
        'ja-atsui',
        'あつい',
        'atsui',
        'caluroso',
        'きのう は とても あつかった です。',
        'Ayer hizo mucho calor.',
        ['i-adjective'],
        { emoji: '🥵', acceptedTranslations: ['hace calor', 'calor'] },
      ),
      w(
        'ja-samui',
        'さむい',
        'samui',
        'frío (clima)',
        'きょう は さむい です ね。',
        'Hoy hace frío, ¿no?',
        ['i-adjective'],
        { emoji: '🥶', acceptedTranslations: ['frío', 'hace frío'] },
      ),
      w(
        'ja-atatakai',
        'あたたかい',
        'atatakai',
        'templado, cálido',
        'はる は あたたかい です。',
        'En primavera está templado.',
        ['i-adjective'],
        { acceptedTranslations: ['templado', 'cálido', 'agradable'] },
      ),
      w(
        'ja-suzushii',
        'すずしい',
        'suzushii',
        'fresco',
        'あさ は すずしい です ね。',
        'A la mañana está fresco, ¿no?',
        ['i-adjective'],
      ),
      w(
        'ja-kaze',
        'かぜ',
        'kaze',
        'viento',
        'あさ の かぜ は すずしい です。',
        'El viento de la mañana es fresco.',
        [],
        { emoji: '🌬️', acceptedTranslations: ['brisa'] },
      ),
      w(
        'ja-kisetsu',
        'きせつ',
        'kisetsu',
        'estación del año',
        'すきな きせつ は なん です か？',
        '¿Cuál es tu estación favorita?',
        [],
        { acceptedTranslations: ['estación'] },
      ),
      w(
        'ja-furimasu',
        'ふります',
        'furimasu',
        'caer (lluvia, nieve)',
        'きのう は ゆき が ふりました。',
        'Ayer nevó.',
        ['verb-godan'],
        { acceptedTranslations: ['llover', 'nevar'] },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: 'はる、なつ、あき、ふゆ',
        objective: 'Nombrar las estaciones y saber cuándo es cada una en Japón.',
        intro: {
          explanation:
            'Las cuatro estaciones (きせつ) son はる (primavera), なつ (verano), あき (otoño) y ふゆ (invierno). Japón está en el hemisferio norte: allí 12がつ (diciembre) es invierno y 7がつ (julio), verano, al revés que en Argentina o en Chile. En la primavera japonesa florecen los cerezos.',
          examples: [
            { target: '日本 の 12がつ は ふゆ です。', base: 'En Japón, diciembre es invierno.' },
            {
              target: 'すきな きせつ は なん です か？',
              base: '¿Cuál es tu estación favorita?',
            },
          ],
        },
        takeaways: [
          'Puedes nombrar las cuatro estaciones: はる, なつ, あき, ふゆ.',
          'Puedes explicar que en Japón diciembre es invierno y julio, verano.',
        ],
        exercises: [
          ex.translationChoice(
            'はる',
            'primavera',
            ['verano', 'otoño', 'invierno'],
            ['ja-haru'],
            { id: 'ja.ex.mdnzd4i2qgz64j' },
          ),
          ex.translationChoice(
            'ふゆ',
            'invierno',
            ['primavera', 'verano', 'otoño'],
            ['ja-fuyu'],
            { id: 'ja.ex.rhqgtxexv42vwk' },
          ),
          ex.matchPairs(
            [
              ['はる', 'primavera'],
              ['なつ', 'verano'],
              ['あき', 'otoño'],
              ['ふゆ', 'invierno'],
            ],
            ['ja-haru', 'ja-natsu', 'ja-aki', 'ja-fuyu'],
            { id: 'ja.ex.2jifr83xvg87fo' },
          ),
          ex.listenChoice(
            'いま は あき です。',
            ['いま は なつ です。', 'いま は はる です。', 'いま は ふゆ です。'],
            ['ja-aki'],
            { id: 'ja.ex.89pj2zojvp8qoe' },
          ),
          ex.fillBlank(
            'すきな ___ は なん です か？',
            '¿Cuál es tu estación favorita?',
            'きせつ',
            ['あさ', 'いま', 'ここ'],
            ['ja-kisetsu'],
            { id: 'ja.ex.z0x54o719poq1d', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            '日本 の 12がつ は ___ です。',
            'En Japón, diciembre es invierno.',
            'ふゆ',
            ['なつ', 'はる', 'あき'],
            ['ja-fuyu'],
            {
              id: 'ja.ex.i60lh9hjcmel2j',
              skill: 'vocabulary',
              explanation:
                'Japón está en el hemisferio norte: en diciembre es invierno, al revés que en Sudamérica.',
            },
          ),
          ex.orderWords(
            'アルゼンチン の 12がつ は なつ です',
            'En Argentina, diciembre es verano.',
            ['ja-natsu'],
            { id: 'ja.ex.a8j9679w7dxkso' },
          ),
          ex.translateWrite(
            'En Japón, julio es verano.',
            '日本 の 7がつ は なつ です。',
            ['ja-natsu'],
            { id: 'ja.ex.kx0mtqsamzpinf', acceptedAnswers: ['日本 で は 7がつ は なつ です。'] },
          ),
          ex.shortAnswer(
            'すきな きせつ は なん です か？',
            '¿Cuál es tu estación favorita? (Responde que te gusta la primavera.)',
            'はる が すき です。',
            ['はる です。', 'わたし は はる が すき です。', 'すきな きせつ は はる です。'],
            ['ja-haru', 'ja-kisetsu'],
            { id: 'ja.ex.463dfq644mr7ys' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'あつい、さむい',
        objective: 'Decir si hace calor, frío, fresco o templado.',
        intro: {
          explanation:
            'En japonés no se dice «hace calor»: se dice que el día o la estación es calurosa, con un adjetivo -i: あつい です (hace calor), さむい です (hace frío), あたたかい です (está templado), すずしい です (está fresco). En negativo, い cambia por くない: あつくない です. Con あまり: あまり さむくない です (no hace mucho frío).',
          examples: [
            { target: 'なつ は とても あつい です。', base: 'En verano hace mucho calor.' },
            { target: 'きょう は あまり さむくない です。', base: 'Hoy no hace mucho frío.' },
          ],
        },
        takeaways: [
          'Puedes decir qué temperatura hace con あつい, さむい, あたたかい y すずしい.',
          'Puedes decir que no hace calor con あつくない.',
        ],
        exercises: [
          ex.translationChoice(
            'あつい',
            'caluroso',
            ['frío (clima)', 'fresco', 'templado, cálido'],
            ['ja-atsui'],
            { id: 'ja.ex.v458bivxnhhsbu' },
          ),
          ex.translationChoice(
            'すずしい',
            'fresco',
            ['caluroso', 'templado, cálido', 'nublado'],
            ['ja-suzushii'],
            { id: 'ja.ex.bheyors8hzp8rs' },
          ),
          ex.matchPairs(
            [
              ['あつい', 'caluroso'],
              ['さむい', 'frío (clima)'],
              ['あたたかい', 'templado, cálido'],
              ['すずしい', 'fresco'],
            ],
            ['ja-atsui', 'ja-samui', 'ja-atatakai', 'ja-suzushii'],
            { id: 'ja.ex.z330qs4wtwv8na' },
          ),
          ex.listenChoice(
            'はる は あたたかい です。',
            ['はる は すずしい です。', 'なつ は あたたかい です。', 'はる は あつい です。'],
            ['ja-atatakai', 'ja-haru'],
            { id: 'ja.ex.fruhdv5uarc8c1' },
          ),
          ex.fillBlank(
            'ふゆ は ___ です ね。',
            'En invierno hace frío, ¿no?',
            'さむい',
            ['あつい', 'あたたかい', 'すずしい'],
            ['ja-samui', 'ja-fuyu'],
            { id: 'ja.ex.zwl16mwzfg6xu7', skill: 'vocabulary' },
          ),
          ex.fillBlank(
            'きょう は あまり ___ です。',
            'Hoy no hace mucho calor.',
            'あつくない',
            ['あつい', 'あつかった', 'あつくて'],
            ['ja-atsui'],
            {
              id: 'ja.ex.nlqfny6l77glhi',
              explanation: 'あまり va con negativo: あつい → あつくない.',
            },
          ),
          ex.orderWords('あき は すずしい です ね', 'En otoño está fresco, ¿no?', ['ja-suzushii', 'ja-aki'], {
            id: 'ja.ex.drko5iylrsuhpi',
          }),
          ex.translateWrite(
            'En verano hace mucho calor.',
            'なつ は とても あつい です。',
            ['ja-atsui', 'ja-natsu'],
            { id: 'ja.ex.cncpj5tkbtbbmn', acceptedAnswers: ['なつ は とても あつい です ね。'] },
          ),
          ex.shortAnswer(
            'きょう は さむい です か？',
            '¿Hace frío hoy? (Responde que no, que hoy está templado.)',
            'いいえ、 きょう は あたたかい です。',
            ['いいえ、 あたたかい です。', 'いいえ、 あたたかい です よ。', 'いいえ、 きょう は あたたかい です よ。'],
            ['ja-atatakai', 'ja-samui'],
            { id: 'ja.ex.qohjx7slja445z' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'いい てんき です ね',
        objective: 'Decir qué tiempo hace: soleado, nublado, lluvia y viento.',
        intro: {
          explanation:
            'てんき es el tiempo (el clima del día). En Japón, いい てんき です ね (¡qué buen tiempo!, ¿no?) es la charla de todos los días con vecinos y compañeros, y se responde そう です ね. El tiempo se dice con un sustantivo + です: はれ です (está soleado), くもり です (está nublado), あめ です (llueve). Para preguntar: どんな てんき です か？',
          examples: [
            { target: 'きょう は いい てんき です ね。', base: 'Hoy hace buen tiempo, ¿no?' },
            { target: 'そう です ね。 はれ です ね。', base: 'Sí, ¿verdad? Está soleado.' },
          ],
        },
        takeaways: [
          'Puedes comentar el tiempo con いい てんき です ね y responder そう です ね.',
          'Puedes decir si está soleado, nublado, si llueve o si hay viento.',
        ],
        exercises: [
          ex.translationChoice(
            'てんき',
            'tiempo (clima)',
            ['estación del año', 'lluvia', 'viento'],
            ['ja-tenki'],
            { id: 'ja.ex.ttu1j5q76uif6a' },
          ),
          ex.translationChoice(
            'くもり',
            'nublado',
            ['soleado', 'lluvia', 'fresco'],
            ['ja-kumori'],
            { id: 'ja.ex.hi9ply04kgqoqb' },
          ),
          ex.matchPairs(
            [
              ['はれ', 'soleado'],
              ['くもり', 'nublado'],
              ['あめ', 'lluvia'],
              ['かぜ', 'viento'],
            ],
            ['ja-hare', 'ja-kumori', 'ja-ame', 'ja-kaze'],
            { id: 'ja.ex.e0w43xbl5oep2o' },
          ),
          ex.listenChoice(
            'きょう は いい てんき です ね。',
            [
              'あした は いい てんき です ね。',
              'きょう は いい てんき です よ。',
              'きのう は いい てんき でした ね。',
            ],
            ['ja-tenki'],
            { id: 'ja.ex.uatugdslpc57ts' },
          ),
          ex.fillBlank(
            'きのう は ___ でした。',
            'Ayer llovió.',
            'あめ',
            ['はれ', 'くもり', 'かぜ'],
            ['ja-ame'],
            {
              id: 'ja.ex.d5s6c71xdyjubu',
              skill: 'vocabulary',
              explanation: 'あめ es lluvia; con でした se dice que ayer llovió.',
            },
          ),
          ex.fillBlank(
            'あさ の ___ は すずしい です ね。',
            'El viento de la mañana es fresco, ¿no?',
            'かぜ',
            ['あめ', 'くもり', 'はれ'],
            ['ja-kaze'],
            { id: 'ja.ex.wn8d7kk642t5t1', skill: 'vocabulary' },
          ),
          ex.orderWords('きょう は いい てんき です ね', 'Hoy hace buen tiempo, ¿no?', ['ja-tenki'], {
            id: 'ja.ex.7wpxbbb8zgork9',
          }),
          ex.translateWrite('Hoy está nublado.', 'きょう は くもり です。', ['ja-kumori'], {
            id: 'ja.ex.ab5zp95dnw118a',
            acceptedAnswers: ['きょう は くもり です ね。'],
          }),
          ex.shortAnswer(
            'きょう は どんな てんき です か？',
            '¿Qué tiempo hace hoy? (Responde que está soleado y hace mucho calor.)',
            'きょう は はれ です。 とても あつい です。',
            ['はれ です。 とても あつい です。', 'きょう は はれ です。 とても あつい です よ。'],
            ['ja-hare', 'ja-tenki'],
            { id: 'ja.ex.0jq3e3grpw7gj1' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'あめ が ふって います',
        objective: 'Decir que llueve o nieva y entender un pronóstico con でしょう.',
        intro: {
          explanation:
            'La lluvia y la nieve «caen»: あめ が ふります (llueve), ゆき が ふります (nieva). Ahora mismo, con て います: あめ が ふって います (está lloviendo). Para el pronóstico se usa でしょう (probablemente): あした は はれ でしょう; con un verbo, en forma de diccionario: ゆき が ふる でしょう.',
          examples: [
            { target: 'きょう は ゆき が ふって います。', base: 'Hoy está nevando.' },
            { target: 'あした は あめ が ふる でしょう。', base: 'Mañana probablemente lloverá.' },
          ],
        },
        takeaways: [
          'Puedes decir que llueve o nieva con ふります y ふって います.',
          'Puedes entender un pronóstico con でしょう.',
        ],
        exercises: [
          ex.translationChoice(
            'ゆき',
            'nieve',
            ['lluvia', 'viento', 'invierno'],
            ['ja-yuki'],
            { id: 'ja.ex.8k5qv2jnlr54rk' },
          ),
          ex.listenChoice(
            'あした は ゆき が ふる でしょう。',
            [
              'あした は あめ が ふる でしょう。',
              'きのう は ゆき が ふりました。',
              'あした は ゆき が ふりません。',
            ],
            ['ja-yuki', 'ja-furimasu'],
            { id: 'ja.ex.sud0e2l2c38oia' },
          ),
          ex.fillBlank(
            'あめ が ___ います。',
            'Está lloviendo.',
            'ふって',
            ['ふります', 'ふりました', 'ふる'],
            ['ja-furimasu', 'ja-ame'],
            {
              id: 'ja.ex.zw850b2s3yzfxw',
              explanation: 'Para lo que pasa ahora mismo: forma て + います (ふって います).',
            },
          ),
          ex.fillBlank(
            'あした は はれ ___。',
            'Mañana probablemente estará soleado.',
            'でしょう',
            ['でした', 'だった', 'か'],
            ['ja-hare'],
            {
              id: 'ja.ex.6g7tttkxkf1av8',
              explanation: 'でしょう es «probablemente»: la palabra del pronóstico.',
            },
          ),
          question(
            'ja.ex.c2imi9gz92cxeo',
            DENWA,
            '¿Qué estación es ahora en Argentina?',
            'Verano.',
            ['Invierno.', 'Otoño.', 'Primavera.'],
            ['ja-natsu', 'ja-atsui'],
            'María dice «12がつ は なつ です» y que hace mucho calor.',
          ),
          question(
            'ja.ex.tjzzz3i1w44sip',
            DENWA,
            '¿Qué tiempo hace hoy donde vive Yui?',
            'Está nevando.',
            ['Está lloviendo.', 'Hace mucho calor.', 'Está soleado.'],
            ['ja-yuki', 'ja-furimasu', 'ja-fuyu'],
            'Yui dice «きょう は ゆき が ふって います»: en Japón es invierno.',
          ),
          question(
            'ja.ex.0ijvuylf3jmuqt',
            YOHOU,
            '¿Qué tiempo hará mañana en Tokio al mediodía?',
            'Soleado y templado.',
            ['Nublado y fresco.', 'Lluvioso y frío.', 'Va a nevar.'],
            ['ja-hare', 'ja-atatakai'],
            'El pronóstico dice «東京 は はれ でしょう» y «ひる は あたたかい でしょう».',
          ),
          question(
            'ja.ex.jewm72q5q7z5wq',
            YOHOU,
            '¿Dónde va a nevar mañana?',
            'En Sapporo.',
            ['En Tokio.', 'En las dos ciudades.', 'En ninguna.'],
            ['ja-yuki', 'ja-samui'],
            'Dice «札幌 は ゆき が ふる でしょう»: allí va a hacer mucho frío.',
          ),
          ex.translateWrite('Ayer nevó.', 'きのう は ゆき が ふりました。', ['ja-yuki', 'ja-furimasu'], {
            id: 'ja.ex.xb10qt1x04jafv',
            acceptedAnswers: ['きのう ゆき が ふりました。'],
          }),
          ex.shortAnswer(
            'あした の てんき は？',
            '¿Qué tiempo hará mañana? (Responde que probablemente lloverá.)',
            'あした は あめ が ふる でしょう。',
            ['あめ が ふる でしょう。', 'あした は あめ でしょう。', 'あめ でしょう。'],
            ['ja-ame', 'ja-furimasu'],
            { id: 'ja.ex.cw1d42mf7hm16x' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'きのう は さむかった です',
        objective: 'Contar qué tiempo hizo con el pasado de los adjetivos.',
        intro: {
          explanation:
            'Los adjetivos -i hacen el pasado ellos mismos: い cambia por かった (あつい → あつかった です, hizo calor) y en negativo くなかった (さむくなかった です, no hizo frío). いい es irregular: よかった. Los adjetivos -na y los sustantivos llevan でした: きれい でした, あめ でした. Nunca digas あつい でした.',
          examples: [
            { target: 'きのう は とても さむかった です。', base: 'Ayer hizo mucho frío.' },
            { target: 'ゆき は とても きれい でした よ。', base: 'La nieve estaba muy linda.' },
          ],
        },
        takeaways: [
          'Puedes contar qué tiempo hizo con あつかった, さむかった o あめ でした.',
          'Puedes decir que algo no fue así con くなかった.',
        ],
        exercises: [
          question(
            'ja.ex.1cal692ckayfd7',
            HAGAKI,
            '¿Qué tiempo hizo en Sapporo?',
            'Mucho frío, y nevó todos los días.',
            ['Calor y sol.', 'Llovió un poco.', 'Estuvo templado.'],
            ['ja-samui', 'ja-yuki', 'ja-furimasu'],
            'Kenta escribe «とても さむかった です» y «まいにち ゆき が ふりました».',
          ),
          question(
            'ja.ex.0zwvz9rdtamszd',
            HAGAKI,
            '¿Qué le pareció la nieve a Kenta?',
            'Muy linda.',
            ['Fea.', 'Peligrosa.', 'No lo dice.'],
            ['ja-yuki'],
            'Escribe «ゆき は とても きれい でした よ».',
          ),
          ex.listenChoice(
            'きのう は とても さむかった です。',
            [
              'きのう は とても あつかった です。',
              'きょう は とても さむい です。',
              'きのう は あまり さむくなかった です。',
            ],
            ['ja-samui'],
            { id: 'ja.ex.0zm68ozzdz50ue' },
          ),
          ex.fillBlank(
            'せんしゅう は とても ___ です。',
            'La semana pasada hizo mucho calor.',
            'あつかった',
            ['あつい', 'あつくない', 'あつくて'],
            ['ja-atsui'],
            {
              id: 'ja.ex.r5xkivd8jh7jat',
              explanation: 'Pasado de un adjetivo -i: い → かった (あつかった です).',
            },
          ),
          ex.fillBlank(
            'きのう は いい てんき ___。',
            'Ayer hizo buen tiempo.',
            'でした',
            ['です', 'でしょう', 'か'],
            ['ja-tenki'],
            {
              id: 'ja.ex.qoqr23cw32fxmk',
              explanation: 'てんき es un sustantivo: en pasado lleva でした.',
            },
          ),
          ex.matchPairs(
            [
              ['あつかった', 'hizo calor'],
              ['さむかった', 'hizo frío'],
              ['すずしかった', 'estuvo fresco'],
              ['あたたかかった', 'estuvo templado'],
            ],
            ['ja-atsui', 'ja-samui', 'ja-suzushii', 'ja-atatakai'],
            { id: 'ja.ex.7tts15us02nco5' },
          ),
          ex.translationChoice(
            'きせつ',
            'estación del año',
            ['tiempo (clima)', 'fin de semana', 'viento'],
            ['ja-kisetsu'],
            { id: 'ja.ex.fmwf3j9i35reob' },
          ),
          ex.orderWords(
            'きのう の てんき は よかった です',
            'El tiempo de ayer estuvo bueno.',
            ['ja-tenki'],
            { id: 'ja.ex.h841chf8her3yr' },
          ),
          ex.translateWrite(
            'Ayer hizo mucho frío.',
            'きのう は とても さむかった です。',
            ['ja-samui'],
            { id: 'ja.ex.71arnr78hvszh7', acceptedAnswers: ['きのう は とても さむかった です ね。'] },
          ),
          ex.shortAnswer(
            'きのう の てんき は？',
            '¿Qué tiempo hizo ayer? (Responde que estuvo nublado y no hizo mucho calor.)',
            'くもり でした。 あまり あつくなかった です。',
            [
              'きのう は くもり でした。 あまり あつくなかった です。',
              'くもり でした。 あまり あつくなかった です よ。',
            ],
            ['ja-kumori', 'ja-atsui'],
            { id: 'ja.ex.yhfjqhi0cl1aaw' },
          ),
        ],
      },
    ],
  },
};
