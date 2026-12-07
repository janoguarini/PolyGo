import type { JaUnitDef } from '../../ja-course';
import { JA_A1_RATE, dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A1 U9 «Ir, venir y el transporte» (docs/JA_A1_A2.md): decir adónde vas, de dónde vienes y
 * cuándo vuelves con 行きます / 来ます / かえります + へ, el medio de transporte con で (あるいて va sin で),
 * de dónde a dónde con から〜まで y el pasado cortés ました / ませんでした con きのう, きょう, あした y
 * せんしゅう. Pronunciación: la partícula へ se escribe «he» y se lee «e». Cultura: かえります es volver a
 * tu casa o a tu país (al lugar al que perteneces), no a cualquier lugar.
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const SHUUMATSU = dialogue(
  'ja.stim.a1-u9-kyouto',
  'El lunes, el señor Tanaka le pregunta a María qué hizo ayer.',
  [
    ['田中', 'マリア さん、 きのう は どこ へ 行きました か？'],
    ['マリア', '京都 へ 行きました。'],
    ['田中', 'なに で 行きました か？'],
    ['マリア', 'でんしゃ で 行きました。 よる 9時 に いえ へ かえりました。'],
    ['田中', 'そう です か。 わたし は どこ へ も 行きませんでした。'],
  ],
  JA_A1_RATE,
);

const KENTA = reading(
  'ja.stim.a1-u9-kenta',
  'message',
  'Kenta le cuenta a Sakura cómo va al trabajo.',
  [
    'さくら さん、 こんにちは。',
    'わたし の しごと は 8時 から 6時 まで です。',
    'まいにち いえ から えき まで じてんしゃ で 行きます。',
    'えき から かいしゃ まで でんしゃ で 行きます。',
    'きょう は あるいて えき へ 行きました。',
    'じゃあ また。',
  ],
  { from: 'けんた', to: 'さくら' },
);

const CARLOS = dialogue(
  'ja.stim.a1-u9-carlos',
  'Sakura y Carlos trabajan juntos en Tokio. Hablan en la oficina.',
  [
    ['さくら', 'カルロス さん、 せんしゅう メキシコ へ かえりました か？'],
    ['カルロス', 'はい、 ひこうき で かえりました。 きのう 日本 へ 来ました。'],
    ['さくら', 'あした も しごと です か？'],
    ['カルロス', 'いいえ、 あした は しごと じゃ ありません。'],
  ],
  JA_A1_RATE,
);

export const JA_A1_U09: JaUnitDef = {
  names: ['田中', 'マリア', 'カルロス', 'けんた', 'さくら', '東京', '京都'],
  support: ['かいしゃ'],
  readings: {
    田中: 'Tanaka',
    東京: 'Tōkyō',
    京都: 'Kyōto',
    '5時': 'goji',
    '6時': 'rokuji',
    '7時': 'shichiji',
    '8時': 'hachiji',
    '9時': 'kuji',
    '10時': 'jūji',
  },
  unit: {
    position: 9,
    title: 'Ir, venir y el transporte',
    titleEn: 'どこへ 行きますか',
    description:
      'Adónde vas y cómo: 行きます, 来ます, かえります con へ, el transporte con で, から〜まで y el pasado en ました.',
    emoji: '🚃',
    objective:
      'Puedes decir adónde vas, de dónde vienes y cuándo vuelves, en qué medio de transporte y de dónde a dónde, y contar adónde fuiste ayer o la semana pasada.',
    grammar: {
      title: 'Lugar + へ + 行きます · transporte + で · ました / ませんでした',
      explanation:
        'El destino se marca con へ (se escribe «he» y se lee «e») o con に, y el verbo va al final: がっこう へ 行きます. 行きます es ir, 来ます es venir (hacia donde está quien habla) y かえります es volver a tu casa o a tu país. El medio de transporte va con で: でんしゃ で (en tren), バス で (en autobús); あるいて (a pie) va solo, sin で. De un lugar a otro: から (desde) … まで (hasta). El pasado cortés cambia ます por ました y el negativo, ません por ませんでした: 行きました (fui), 行きませんでした (no fui). El verbo no cambia según la persona: 行きます es voy, vas, va…',
      examples: [
        { target: 'わたし は バス で がっこう へ 行きます。', base: 'Voy a la escuela en autobús.' },
        {
          target: 'きのう 東京 から 京都 まで でんしゃ で 行きました。',
          base: 'Ayer fui de Tokio a Kioto en tren.',
        },
        { target: 'せんしゅう は しごと に 行きませんでした。', base: 'La semana pasada no fui al trabajo.' },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A1 nuevo (U9). Revisar: へ y に con 行きます (se aceptan las dos en las respuestas escritas), しごと に 行きます, なに で (medio de transporte) en vez de なんで, «どこ へ も 行きませんでした», nombres de ciudades en kanji (東京, 京都) como nombres propios, y la naturalidad de la conversación de la oficina. Sin revisión nativa.',
    },
    words: [
      w(
        'ja-ikimasu',
        '行きます',
        'ikimasu',
        'ir',
        'あした 東京 へ 行きます。',
        'Mañana voy a Tokio.',
        ['verb-irregular'],
        { acceptedTexts: ['いきます'], acceptedTranslations: ['voy', 'va'] },
      ),
      w(
        'ja-kimasu',
        '来ます',
        'kimasu',
        'venir',
        'マリア さん は メキシコ から 来ました。',
        'María vino de México.',
        ['verb-irregular'],
        { acceptedTexts: ['きます'], acceptedTranslations: ['vengo', 'viene'] },
      ),
      w(
        'ja-kaerimasu',
        'かえります',
        'kaerimasu',
        'volver (a casa, al país)',
        '6時 に いえ へ かえります。',
        'Vuelvo a casa a las 6.',
        ['verb-godan'],
        { acceptedTranslations: ['volver', 'regresar', 'vuelvo'] },
      ),
      w(
        'ja-densha',
        'でんしゃ',
        'densha',
        'tren',
        'でんしゃ で がっこう へ 行きます。',
        'Voy a la escuela en tren.',
        ['transport'],
        { emoji: '🚃' },
      ),
      w(
        'ja-basu',
        'バス',
        'basu',
        'autobús',
        'バス で えき まで 行きます。',
        'Voy hasta la estación en autobús.',
        ['transport'],
        { emoji: '🚌', acceptedTranslations: ['bus', 'camión'] },
      ),
      w(
        'ja-kuruma',
        'くるま',
        'kuruma',
        'auto',
        'ちち は くるま で しごと に 行きます。',
        'Mi padre va al trabajo en auto.',
        ['transport'],
        { emoji: '🚗', acceptedTranslations: ['carro', 'coche'] },
      ),
      w(
        'ja-jitensha',
        'じてんしゃ',
        'jitensha',
        'bicicleta',
        'じてんしゃ で コンビニ へ 行きました。',
        'Fui a la tienda de conveniencia en bicicleta.',
        ['transport'],
        { emoji: '🚲', acceptedTranslations: ['bici'] },
      ),
      w(
        'ja-hikouki',
        'ひこうき',
        'hikōki',
        'avión',
        'ひこうき で 日本 へ 来ました。',
        'Vine a Japón en avión.',
        ['transport'],
        { emoji: '✈️' },
      ),
      w(
        'ja-aruite',
        'あるいて',
        'aruite',
        'a pie, caminando',
        'えき まで あるいて 行きます。',
        'Voy caminando hasta la estación.',
        ['transport'],
        { emoji: '🚶', acceptedTranslations: ['a pie', 'caminando'] },
      ),
      w(
        'ja-p-e',
        'へ',
        'e',
        'a, hacia (dirección)',
        'がっこう へ 行きます。',
        'Voy a la escuela.',
        ['particle'],
      ),
      w(
        'ja-p-de',
        'で',
        'de',
        'en (medio de transporte; lugar de una acción)',
        'バス で 行きます。',
        'Voy en autobús.',
        ['particle'],
      ),
      w(
        'ja-p-made',
        'まで',
        'made',
        'hasta',
        '9時 から 5時 まで はたらきます。',
        'Trabajo de 9 a 5.',
        ['particle'],
      ),
      w('ja-kyou', 'きょう', 'kyō', 'hoy', 'きょう は しごと です。', 'Hoy tengo trabajo.', ['time']),
      w(
        'ja-ashita',
        'あした',
        'ashita',
        'mañana (el día)',
        'あした ともだち が 来ます。',
        'Mañana viene un amigo.',
        ['time'],
      ),
      w(
        'ja-kinou',
        'きのう',
        'kinō',
        'ayer',
        'きのう は どこ へ も 行きませんでした。',
        'Ayer no fui a ningún lado.',
        ['time'],
      ),
      w(
        'ja-shigoto',
        'しごと',
        'shigoto',
        'trabajo',
        'しごと は 9時 から です。',
        'El trabajo es desde las 9.',
        ['work'],
      ),
      w(
        'ja-senshuu',
        'せんしゅう',
        'senshū',
        'la semana pasada',
        'せんしゅう 京都 へ 行きました。',
        'La semana pasada fui a Kioto.',
        ['time'],
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: '行きます, 来ます, かえります',
        objective: 'Decir adónde vas, quién viene y cuándo vuelves a casa.',
        intro: {
          explanation:
            '行きます es ir; 来ます, venir (hacia donde está quien habla); かえります, volver a tu casa o a tu país. El destino va con へ, que se escribe «he» pero se lee «e», y el verbo siempre va al final: がっこう へ 行きます (voy a la escuela). En japonés el sujeto se omite cuando se entiende, y el verbo es igual para yo, tú o él.',
          examples: [
            { target: 'がっこう へ 行きます。', base: 'Voy a la escuela.' },
            { target: 'マリア さん は 日本 へ 来ます。', base: 'María viene a Japón.' },
          ],
        },
        takeaways: [
          'Puedes decir adónde vas con lugar + へ + 行きます.',
          'Puedes distinguir 行きます (ir), 来ます (venir) y かえります (volver a casa).',
        ],
        exercises: [
          ex.translationChoice('行きます', 'ir', ['venir', 'volver (a casa, al país)', 'comer'], ['ja-ikimasu'], {
            id: 'ja.ex.rly6joba55qj3d',
          }),
          ex.translationChoice(
            '来ます',
            'venir',
            ['ir', 'volver (a casa, al país)', 'dormir'],
            ['ja-kimasu'],
            {
              id: 'ja.ex.w2y05c2qc3jllg',
              explanation: '来ます es venir: moverse hacia donde está quien habla. Se lee «kimasu».',
            },
          ),
          ex.translationChoice(
            'かえります',
            'volver (a casa, al país)',
            ['ir', 'venir', 'levantarse'],
            ['ja-kaerimasu'],
            {
              id: 'ja.ex.nkc3sht5tvay7d',
              explanation: 'かえります es volver al lugar al que perteneces: tu casa o tu país.',
            },
          ),
          ex.matchPairs(
            [
              ['行きます', 'ir'],
              ['来ます', 'venir'],
              ['かえります', 'volver'],
              ['へ', 'a, hacia'],
            ],
            ['ja-ikimasu', 'ja-kimasu', 'ja-kaerimasu', 'ja-p-e'],
            { id: 'ja.ex.9nfc5hw6x7jop8' },
          ),
          ex.listenChoice(
            'わたし は がっこう へ 行きます。',
            [
              'わたし は がっこう へ 来ます。',
              'わたし は いえ へ かえります。',
              'わたし は えき へ 行きます。',
            ],
            ['ja-ikimasu', 'ja-p-e'],
            { id: 'ja.ex.viijrvgn889w2u' },
          ),
          ex.fillBlank(
            'マリア さん は 日本 ___ 来ます。',
            'María viene a Japón.',
            'へ',
            ['を', 'が', 'と'],
            ['ja-p-e', 'ja-kimasu'],
            {
              id: 'ja.ex.daxuhrzjcw3qfy',
              explanation: 'へ marca hacia dónde vas. Se escribe «he» y se lee «e».',
            },
          ),
          ex.fillBlank(
            'よる 10時 に いえ へ ___。',
            'A las 10 de la noche vuelvo a casa.',
            'かえります',
            ['食べます', '飲みます', 'おきます'],
            ['ja-kaerimasu'],
            {
              id: 'ja.ex.ff3l3cuwfpbbz0',
              skill: 'vocabulary',
              explanation: 'Volver a casa es いえ へ かえります.',
            },
          ),
          ex.orderWords(
            'けんた さん は コンビニ へ 行きます',
            'Kenta va a la tienda de conveniencia.',
            ['ja-ikimasu', 'ja-p-e'],
            { id: 'ja.ex.yl7dbjl09ibb37' },
          ),
          ex.translateWrite('Voy a la escuela.', 'がっこう へ 行きます。', ['ja-ikimasu', 'ja-p-e'], {
            id: 'ja.ex.0dsyjwblpgmijw',
            acceptedAnswers: [
              'わたし は がっこう へ 行きます。',
              'がっこう に 行きます。',
              'わたし は がっこう に 行きます。',
            ],
          }),
          ex.shortAnswer(
            'カルロス さん は どこ へ 行きます か？',
            '¿Adónde va Carlos? (Responde que va a la estación.)',
            'えき へ 行きます。',
            ['カルロス さん は えき へ 行きます。', 'えき に 行きます。', 'えき です。'],
            ['ja-ikimasu', 'ja-p-e'],
            { id: 'ja.ex.5cj5444922vmya' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'でんしゃ で 行きます',
        objective: 'Decir en qué medio de transporte vas.',
        intro: {
          explanation:
            'El medio de transporte va con で: でんしゃ で (en tren), バス で (en autobús), くるま で (en auto), じてんしゃ で (en bicicleta), ひこうき で (en avión). Ojo: あるいて (a pie, caminando) va solo, sin で. Para preguntar el medio: なに で 行きます か？ (¿en qué vas?).',
          examples: [
            { target: 'バス で がっこう へ 行きます。', base: 'Voy a la escuela en autobús.' },
            { target: 'あるいて えき へ 行きます。', base: 'Voy a la estación caminando.' },
          ],
        },
        takeaways: [
          'Puedes decir en qué vas con transporte + で: でんしゃ で, バス で.',
          'Puedes decir que vas a pie con あるいて, sin で.',
        ],
        exercises: [
          ex.imageChoice('🚃', 'でんしゃ', ['バス', 'くるま', 'ひこうき'], ['ja-densha'], {
            id: 'ja.ex.60w3koylnitq57',
          }),
          ex.imageChoice('🚲', 'じてんしゃ', ['でんしゃ', 'くるま', 'バス'], ['ja-jitensha'], {
            id: 'ja.ex.vn90ugsg69vp5t',
          }),
          ex.translationChoice('ひこうき', 'avión', ['tren', 'autobús', 'bicicleta'], ['ja-hikouki'], {
            id: 'ja.ex.offodwllofh0dr',
          }),
          ex.matchPairs(
            [
              ['でんしゃ', 'tren'],
              ['バス', 'autobús'],
              ['くるま', 'auto'],
              ['あるいて', 'a pie'],
            ],
            ['ja-densha', 'ja-basu', 'ja-kuruma', 'ja-aruite'],
            { id: 'ja.ex.d46gkczolm15i1' },
          ),
          ex.listenChoice(
            'わたし は バス で がっこう へ 行きます。',
            [
              'わたし は でんしゃ で がっこう へ 行きます。',
              'わたし は くるま で がっこう へ 行きます。',
              'わたし は あるいて がっこう へ 行きます。',
            ],
            ['ja-basu', 'ja-p-de'],
            { id: 'ja.ex.cfsibylrc7ckmb' },
          ),
          ex.fillBlank(
            'ちち は くるま ___ かいしゃ へ 行きます。',
            'Mi padre va a la empresa en auto.',
            'で',
            ['へ', 'を', 'は'],
            ['ja-p-de', 'ja-kuruma'],
            {
              id: 'ja.ex.wthau2nwuq9ngx',
              explanation: 'El medio de transporte va con で: くるま で (en auto).',
            },
          ),
          ex.fillBlank(
            '先生 は ___ がっこう へ 来ます。',
            'El profesor viene a la escuela a pie.',
            'あるいて',
            ['でんしゃ', 'バス', 'ひこうき'],
            ['ja-aruite', 'ja-kimasu'],
            {
              id: 'ja.ex.pbvpyuaxebtgfa',
              skill: 'vocabulary',
              explanation: 'A pie es あるいて, y va sin で. でんしゃ, バス o ひこうき necesitarían で.',
            },
          ),
          ex.orderWords(
            'マリア さん は ひこうき で 日本 へ 来ます',
            'María viene a Japón en avión.',
            ['ja-hikouki', 'ja-p-de', 'ja-kimasu'],
            { id: 'ja.ex.z94eaivhccocc6' },
          ),
          ex.translateWrite(
            'Voy a la estación en bicicleta.',
            'じてんしゃ で えき へ 行きます。',
            ['ja-jitensha', 'ja-p-de'],
            {
              id: 'ja.ex.acouhb4s4wtigi',
              acceptedAnswers: [
                'わたし は じてんしゃ で えき へ 行きます。',
                'じてんしゃ で えき に 行きます。',
                'えき へ じてんしゃ で 行きます。',
                'えき に じてんしゃ で 行きます。',
              ],
            },
          ),
          ex.shortAnswer(
            'なに で がっこう へ 行きます か？',
            '¿En qué vas a la escuela? (Responde que vas en autobús.)',
            'バス で 行きます。',
            ['バス で がっこう へ 行きます。', 'バス で がっこう に 行きます。', 'バス です。'],
            ['ja-basu', 'ja-p-de'],
            { id: 'ja.ex.t0u0ipb0le0a5j' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'きのう, きょう, あした',
        objective: 'Contar adónde fuiste y adónde vas, con el pasado ました / ませんでした.',
        intro: {
          explanation:
            'El pasado cortés se forma cambiando ます por ました: 行きます → 行きました (fui). El negativo pasado cambia ません por ませんでした: 行きませんでした (no fui). きのう (ayer), きょう (hoy), あした (mañana) y せんしゅう (la semana pasada) van sin partícula, casi siempre al principio. Con は se marca el tema: きのう は… (en cuanto a ayer…).',
          examples: [
            { target: 'きのう 京都 へ 行きました。', base: 'Ayer fui a Kioto.' },
            { target: 'きょう は がっこう へ 行きませんでした。', base: 'Hoy no fui a la escuela.' },
          ],
        },
        takeaways: [
          'Puedes contar lo que hiciste con ました y lo que no hiciste con ませんでした.',
          'Puedes ubicar una acción con きのう, きょう, あした y せんしゅう.',
        ],
        exercises: [
          ex.translationChoice(
            'きのう',
            'ayer',
            ['hoy', 'mañana (el día)', 'la semana pasada'],
            ['ja-kinou'],
            { id: 'ja.ex.f63d41tumpmqif' },
          ),
          ex.matchPairs(
            [
              ['きのう', 'ayer'],
              ['きょう', 'hoy'],
              ['あした', 'mañana (el día)'],
              ['せんしゅう', 'la semana pasada'],
            ],
            ['ja-kinou', 'ja-kyou', 'ja-ashita', 'ja-senshuu'],
            { id: 'ja.ex.s3i2m8g1qsmoav' },
          ),
          ex.listenChoice(
            'きのう でんしゃ で 東京 へ 行きました。',
            [
              'あした でんしゃ で 東京 へ 行きます。',
              'きのう バス で 東京 へ 行きました。',
              'きのう でんしゃ で 東京 へ 行きませんでした。',
            ],
            ['ja-kinou', 'ja-ikimasu'],
            { id: 'ja.ex.r23wy68hxgp7m4' },
          ),
          ex.fillBlank(
            'きのう は がっこう へ ___。',
            'Ayer no fui a la escuela.',
            '行きませんでした',
            ['行きません', '行きました', '行きます'],
            ['ja-kinou', 'ja-ikimasu'],
            {
              id: 'ja.ex.0xtwl8o0i0iba5',
              explanation: 'No fui (pasado negativo): ません → ませんでした.',
            },
          ),
          ex.fillBlank(
            'あした 日本 へ ___。',
            'Mañana voy a Japón.',
            '行きます',
            ['行きました', '行きませんでした', 'かえりました'],
            ['ja-ashita', 'ja-ikimasu'],
            {
              id: 'ja.ex.yixip4vicuajw5',
              explanation: 'あした es futuro: el japonés usa la forma ます también para el futuro.',
            },
          ),
          ex.translationChoice(
            'せんしゅう',
            'la semana pasada',
            ['ayer', 'mañana (el día)', 'todos los días'],
            ['ja-senshuu'],
            { id: 'ja.ex.1pqyk3s2x1ljpx' },
          ),
          question(
            'ja.ex.hmuhctva6za6le',
            SHUUMATSU,
            '¿Cómo fue María a Kioto?',
            'En tren.',
            ['En autobús.', 'En auto.', 'Caminando.'],
            ['ja-densha', 'ja-p-de', 'ja-kinou'],
            'María dice «でんしゃ で 行きました»: fue en tren.',
          ),
          question(
            'ja.ex.qranhm7iyku0i1',
            SHUUMATSU,
            '¿Qué hizo ayer el señor Tanaka?',
            'No fue a ningún lado.',
            ['Fue a Kioto con María.', 'Fue a Tokio en tren.', 'Volvió a casa a las 9.'],
            ['ja-ikimasu', 'ja-kinou'],
            'Él dice «どこ へ も 行きませんでした»: no fue a ninguna parte.',
          ),
          ex.translateWrite(
            'Ayer volví a casa a las 9.',
            'きのう 9時 に いえ へ かえりました。',
            ['ja-kinou', 'ja-kaerimasu'],
            {
              id: 'ja.ex.zvtc4sxl5jyy8e',
              acceptedAnswers: [
                'きのう は 9時 に いえ へ かえりました。',
                'きのう 9時 に いえ に かえりました。',
                'きのう いえ へ 9時 に かえりました。',
              ],
            },
          ),
          ex.shortAnswer(
            'きのう どこ へ 行きました か？',
            '¿Adónde fuiste ayer? (Responde que fuiste a la escuela.)',
            'がっこう へ 行きました。',
            ['きのう がっこう へ 行きました。', 'がっこう に 行きました。', 'きのう は がっこう へ 行きました。'],
            ['ja-kinou', 'ja-ikimasu'],
            { id: 'ja.ex.dtsivkrp1492rw' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'から〜まで',
        objective: 'Decir de dónde a dónde vas y de qué hora a qué hora trabajas.',
        intro: {
          explanation:
            'から es «desde» y まで, «hasta». Sirven para lugares (いえ から えき まで: de la casa a la estación) y para horas (9時 から 5時 まで: de 9 a 5). しごと es el trabajo: しごと に 行きます (voy al trabajo), きょう は しごと です (hoy tengo trabajo).',
          examples: [
            { target: 'いえ から えき まで あるいて 行きます。', base: 'Voy caminando de la casa a la estación.' },
            { target: 'しごと は 9時 から 5時 まで です。', base: 'El trabajo es de 9 a 5.' },
          ],
        },
        takeaways: [
          'Puedes decir de dónde a dónde vas con から… まで.',
          'Puedes contar tu horario de trabajo con 時 から… まで.',
        ],
        exercises: [
          ex.translationChoice('まで', 'hasta', ['de, desde', 'y', 'también'], ['ja-p-made'], {
            id: 'ja.ex.5eoap9kf1wes1p',
          }),
          ex.translationChoice('しごと', 'trabajo', ['escuela', 'casa', 'estación'], ['ja-shigoto'], {
            id: 'ja.ex.os5621e3cjfvec',
          }),
          ex.listenChoice(
            'しごと は 9時 から 5時 まで です。',
            [
              'しごと は 8時 から 5時 まで です。',
              'しごと は 9時 から 6時 まで です。',
              'がっこう は 9時 から 5時 まで です。',
            ],
            ['ja-shigoto', 'ja-p-made'],
            { id: 'ja.ex.qjv7oz2acgkexu' },
          ),
          ex.fillBlank(
            'いえ ___ えき まで あるいて 行きます。',
            'Voy caminando de la casa a la estación.',
            'から',
            ['まで', 'で', 'を'],
            ['ja-p-made', 'ja-aruite'],
            {
              id: 'ja.ex.1gqg8nksh1qweh',
              explanation: 'Desde es から y hasta es まで: いえ から えき まで.',
            },
          ),
          ex.fillBlank(
            'あさ 9時 から よる 7時 ___ はたらきます。',
            'Trabajo de 9 de la mañana a 7 de la noche.',
            'まで',
            ['から', 'へ', 'を'],
            ['ja-p-made'],
            { id: 'ja.ex.42re8mlgitrcwj', explanation: 'Hasta las 7 de la noche: よる 7時 まで.' },
          ),
          question(
            'ja.ex.wpdgvf8hl194pl',
            KENTA,
            '¿Cómo va Kenta de la estación a la empresa?',
            'En tren.',
            ['En bicicleta.', 'A pie.', 'En autobús.'],
            ['ja-densha', 'ja-p-made'],
            'Escribe «えき から かいしゃ まで でんしゃ で 行きます».',
          ),
          question(
            'ja.ex.mo1mo6dxkw1o9w',
            KENTA,
            '¿Qué hizo Kenta distinto hoy?',
            'Fue a la estación caminando.',
            ['Fue a la empresa en auto.', 'No fue al trabajo.', 'Fue en bicicleta hasta la empresa.'],
            ['ja-aruite', 'ja-kyou'],
            'Escribe «きょう は あるいて えき へ 行きました»: hoy fue caminando, no en bicicleta.',
          ),
          ex.orderWords(
            'いえ から えき まで バス で 行きます',
            'Voy de la casa a la estación en autobús.',
            ['ja-p-made', 'ja-basu'],
            { id: 'ja.ex.u8i0bf8jmxiryd' },
          ),
          ex.translateWrite('Mañana tengo trabajo.', 'あした は しごと です。', ['ja-ashita', 'ja-shigoto'], {
            id: 'ja.ex.ls6ezaut7ajmt7',
            acceptedAnswers: ['あした しごと です。', 'あした は しごと に 行きます。'],
          }),
          ex.shortAnswer(
            'しごと は なんじ から なんじ まで です か？',
            '¿De qué hora a qué hora es tu trabajo? (Responde que de 9 a 5.)',
            '9時 から 5時 まで です。',
            ['しごと は 9時 から 5時 まで です。', 'あさ 9時 から 5時 まで です。'],
            ['ja-shigoto', 'ja-p-made'],
            { id: 'ja.ex.5bkhhs2s7jui4m' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'Un viaje de ida y vuelta',
        objective: 'Contar un viaje: adónde, cómo, de dónde a dónde y cuándo volviste.',
        intro: {
          explanation:
            'Ya puedes contar un viaje entero: cuándo (せんしゅう), adónde (メキシコ へ), cómo (ひこうき で) y si volviste (かえりました). 来ます se usa cuando alguien viene hacia donde estás tú: si vives en Japón, un amigo «viene» a Japón. Recuerda: el «sí» japonés confirma lo que se dijo; si te preguntan «あした は しごと です か？» y no trabajas, respondes いいえ.',
          examples: [
            { target: 'せんしゅう ひこうき で メキシコ へ かえりました。', base: 'La semana pasada volví a México en avión.' },
            { target: 'アルゼンチン から 日本 まで ひこうき で 来ました。', base: 'Vine de Argentina a Japón en avión.' },
          ],
        },
        takeaways: [
          'Puedes contar un viaje con cuándo, adónde, cómo y de dónde a dónde.',
          'Puedes usar 来ます cuando alguien viene hacia donde estás.',
        ],
        exercises: [
          question(
            'ja.ex.iruzwb3wlotx44',
            CARLOS,
            '¿Cómo viajó Carlos a México?',
            'En avión.',
            ['En tren.', 'En auto.', 'No viajó a México.'],
            ['ja-hikouki', 'ja-kaerimasu', 'ja-senshuu'],
            'Carlos dice «ひこうき で かえりました»: volvió a México en avión.',
          ),
          question(
            'ja.ex.67y73lv9zmek34',
            CARLOS,
            '¿Trabaja Carlos mañana?',
            'No, mañana no tiene trabajo.',
            ['Sí, mañana también trabaja.', 'Sí, pero en México.', 'No lo dice.'],
            ['ja-ashita', 'ja-shigoto'],
            'Carlos responde «いいえ、 あした は しごと じゃ ありません».',
          ),
          ex.listenChoice(
            'ひこうき で メキシコ へ かえりました。',
            [
              'ひこうき で メキシコ へ 行きました。',
              'でんしゃ で メキシコ へ かえりました。',
              'ひこうき で メキシコ から 来ました。',
            ],
            ['ja-hikouki', 'ja-kaerimasu'],
            { id: 'ja.ex.vf6q4i3f5wgizg' },
          ),
          ex.fillBlank(
            'せんしゅう ともだち が わたし の いえ へ ___。',
            'La semana pasada un amigo vino a mi casa.',
            '来ました',
            ['来ます', 'かえりました', '来ませんでした'],
            ['ja-kimasu', 'ja-senshuu'],
            {
              id: 'ja.ex.wuzya44hhc4rkn',
              explanation: 'Vino (pasado) es 来ました; hacia donde estás tú se usa 来ます, no 行きます.',
            },
          ),
          ex.fillBlank(
            'アルゼンチン ___ 日本 まで ひこうき で 来ました。',
            'Vine de Argentina a Japón en avión.',
            'から',
            ['まで', 'へ', 'を'],
            ['ja-p-made', 'ja-hikouki'],
            { id: 'ja.ex.7zi7bdx75s0p2f', explanation: 'De (desde) Argentina: アルゼンチン から.' },
          ),
          ex.translationChoice(
            '行きませんでした',
            'no fui',
            ['fui', 'no voy', 'voy'],
            ['ja-ikimasu'],
            {
              id: 'ja.ex.1tgugyh8vlcdwo',
              explanation: 'ませんでした es el pasado negativo: no fui, no fuiste, no fue.',
            },
          ),
          ex.orderWords(
            'きょう は くるま で しごと に 行きます',
            'Hoy voy al trabajo en auto.',
            ['ja-kyou', 'ja-kuruma', 'ja-shigoto'],
            { id: 'ja.ex.39ivdkobl9m9j3' },
          ),
          ex.translateWrite(
            'La semana pasada no fui al trabajo.',
            'せんしゅう は しごと に 行きませんでした。',
            ['ja-senshuu', 'ja-shigoto', 'ja-ikimasu'],
            {
              id: 'ja.ex.an1nkd94wzpk65',
              acceptedAnswers: [
                'せんしゅう しごと に 行きませんでした。',
                'せんしゅう は しごと へ 行きませんでした。',
                'せんしゅう しごと へ 行きませんでした。',
              ],
            },
          ),
          ex.shortAnswer(
            'あした は なに で 京都 へ 行きます か？',
            '¿En qué vas a Kioto mañana? (Responde que vas en tren.)',
            'でんしゃ で 行きます。',
            [
              'でんしゃ で 京都 へ 行きます。',
              'あした は でんしゃ で 行きます。',
              'でんしゃ です。',
            ],
            ['ja-densha', 'ja-p-de', 'ja-ashita'],
            { id: 'ja.ex.3g69hmhcp6uriw' },
          ),
        ],
      },
    ],
  },
};
