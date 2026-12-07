import type { JaUnitDef } from '../../ja-course';
import { dialogue, ex, question, reading, w } from '../helpers';

/**
 * Japonés A2 U4 «Experiencias» (docs/JA_A1_A2.md): contar lo que uno ya hizo alguna vez con la forma
 * た + こと が あります (富士山 に のぼった こと が あります), y lo que nunca hizo con こと が ありません;
 * enumerar actividades con 〜たり 〜たり します; もう (ya) y まだ (todavía no); はじめて (por primera
 * vez); contar veces con 〜かい y sus cambios de sonido (いっかい, ろっかい, じゅっかい) y preguntar
 * なんかい. Contraste: el japonés distingue «alguna vez en la vida» (た こと が あります) de «lo hice»
 * (ました). Cultura: じんじゃ (sintoísta, con su portal rojo) y おてら (budista), おまつり de verano con
 * きもの, subir al 富士山 en julio y agosto, los castillos (しろ).
 *
 * ESTADO EDITORIAL: borrador, sin revisión de hablantes nativos. Se carga sin publicar.
 */

const OMATSURI = dialogue(
  'ja.stim.a2-u4-omatsuri',
  'El lunes, けんた le pregunta a マリア por su fin de semana.',
  [
    ['けんた', 'マリア さん、しゅうまつ は どう でした か？'],
    ['マリア', 'とても たのしかった です。はじめて おまつり に 行きました。'],
    ['けんた', 'いい です ね。おまつり で きもの を 見ました か？'],
    ['マリア', 'はい、きもの を 見たり すし を 食べたり しました。'],
    ['けんた', 'じんじゃ に も 行きました か？'],
    ['マリア', 'いいえ、じんじゃ に は 行きませんでした。'],
  ],
);

const BLOG = reading(
  'ja.stim.a2-u4-blog',
  'post',
  'マリア escribe en su red social durante su viaje por Japón.',
  [
    'はじめて 日本 に 来ました。',
    'きのう 富士山 を 見ました。とても きれい でした。',
    'でも まだ 富士山 に のぼって いません。',
    'あした ともだち と のぼります！',
    'おてら に は もう 行きました。',
  ],
  { from: 'マリア', title: '日本 の りょこう' },
);

const FUNE = dialogue(
  'ja.stim.a2-u4-fune',
  'En la oficina, 田中 さん le pregunta a カルロス por sus viajes en Japón.',
  [
    ['田中', 'カルロス さん は 日本 で ふね に のった こと が あります か？'],
    ['カルロス', 'はい、2かい あります。'],
    ['田中', 'どうぶつえん に は 行った こと が あります か？'],
    ['カルロス', 'いいえ、まだ ありません。でも しろ に は 3かい 行きました。'],
    ['田中', 'しろ が すき です ね。'],
  ],
);

export const JA_A2_U04: JaUnitDef = {
  names: ['田中', 'けんた', 'さくら', 'マリア', 'カルロス'],
  support: [],
  readings: {
    田中: 'Tanaka',
    '1かい': 'ikkai',
    '2かい': 'nikai',
    '3かい': 'sankai',
  },
  unit: {
    position: 4,
    title: 'Experiencias',
    titleEn: 'ふじさんに のぼった ことが ありますか',
    description:
      'た こと が あります para contar lo que hiciste alguna vez; 〜たり 〜たり します; もう y まだ; はじめて; 〜かい y なんかい. Santuarios, templos, festivales y el monte Fuji.',
    emoji: '⛩️',
    objective:
      'Puedes contar lo que hiciste alguna vez y lo que nunca hiciste, enumerar actividades de un viaje, decir si ya hiciste algo o todavía no, y cuántas veces.',
    grammar: {
      title: 'た こと が あります · 〜たり 〜たり します',
      explanation:
        'Para hablar de una experiencia («alguna vez en la vida») se usa la forma た del verbo + こと が あります: 富士山 に のぼった こと が あります (he subido al monte Fuji). Si nunca lo hiciste: こと が ありません. La forma た es la forma plana del pasado: のぼります → のぼった, 行きます → 行った, 食べます → 食べた. Para nombrar algunas actividades entre otras, se usa 〜たり 〜たり します: 見たり 食べたり しました (vi, comí y otras cosas). もう = ya; まだ = todavía (no). Para contar veces: número + かい (1かい いっかい, 3かい さんかい).',
      examples: [
        { target: '富士山 に のぼった こと が あります。', base: 'He subido al monte Fuji.' },
        {
          target: 'おてら を 見たり しゃしん を とったり しました。',
          base: 'Visité templos, saqué fotos y otras cosas.',
        },
        {
          target: 'まだ ふね に のった こと が ありません。',
          base: 'Nunca me he subido a un barco.',
        },
      ],
    },
    review: {
      status: 'draft',
      notes:
        'A2 nuevo (U4). Revisar la naturalidad de た こと が あります frente a ました en las respuestas cortas («はい、あります。»), el uso de まだ です / まだ 〜て いません, la lectura de 1かい (いっかい) y 3かい (さんかい), y que じんじゃ / おてら / しろ se entiendan como lugares de visita. Sin revisión nativa.',
    },
    words: [
      w(
        'ja-noborimasu',
        'のぼります',
        'noborimasu',
        'subir (una montaña)',
        'あした やま に のぼります。',
        'Mañana subo a la montaña.',
        ['verb-godan'],
        { acceptedTranslations: ['escalar', 'subir'], emoji: '🧗' },
      ),
      w(
        'ja-fujisan',
        '富士山',
        'Fujisan',
        'monte Fuji',
        '富士山 は とても 大きい です。',
        'El monte Fuji es muy grande.',
        [],
        { acceptedTexts: ['ふじさん'], acceptedTranslations: ['Fuji'], emoji: '🗻' },
      ),
      w(
        'ja-kimono',
        'きもの',
        'kimono',
        'kimono',
        'さくら さん は きれいな きもの を かいました。',
        'Sakura compró un kimono lindo.',
        [],
        { emoji: '👘' },
      ),
      w(
        'ja-omatsuri',
        'おまつり',
        'omatsuri',
        'festival',
        'なつ に おまつり に 行きました。',
        'En verano fui a un festival.',
        [],
        { acceptedTranslations: ['fiesta popular'], emoji: '🏮' },
      ),
      w(
        'ja-jinja',
        'じんじゃ',
        'jinja',
        'santuario sintoísta',
        'この じんじゃ は ゆうめい です。',
        'Este santuario es famoso.',
        [],
        { acceptedTranslations: ['santuario'], emoji: '⛩️' },
      ),
      w(
        'ja-otera',
        'おてら',
        'otera',
        'templo budista',
        'おてら で しゃしん を とりました。',
        'Saqué fotos en el templo.',
        [],
        { acceptedTranslations: ['templo'] },
      ),
      w(
        'ja-hajimete',
        'はじめて',
        'hajimete',
        'por primera vez',
        'はじめて 日本 に 来ました。',
        'Vine a Japón por primera vez.',
        [],
        { acceptedTranslations: ['primera vez'] },
      ),
      w(
        'ja-mada',
        'まだ',
        'mada',
        'todavía',
        'まだ 富士山 に のぼった こと が ありません。',
        'Todavía no he subido nunca al monte Fuji.',
        [],
        { acceptedTranslations: ['todavía no', 'aún'] },
      ),
      w('ja-mou', 'もう', 'mō', 'ya', 'もう 食べました か？', '¿Ya comiste?', []),
      w(
        'ja-kai',
        'かい',
        'kai',
        'vez, veces',
        '日本 に 2かい 行った こと が あります。',
        'He ido a Japón dos veces.',
        ['counter'],
      ),
      w(
        'ja-nankai',
        'なんかい',
        'nankai',
        '¿cuántas veces?',
        'おんせん に なんかい 行きました か？',
        '¿Cuántas veces fuiste a unas aguas termales?',
        [],
      ),
      w(
        'ja-shiro',
        'しろ',
        'shiro',
        'castillo',
        'あの しろ は とても ふるい です。',
        'Aquel castillo es muy antiguo.',
        [],
        { emoji: '🏯' },
      ),
      w(
        'ja-keshiki',
        'けしき',
        'keshiki',
        'paisaje',
        'やま の けしき は きれい です ね。',
        'El paisaje de la montaña es lindo, ¿no?',
        [],
        { acceptedTranslations: ['vista'], emoji: '🏞️' },
      ),
      w(
        'ja-fune',
        'ふね',
        'fune',
        'barco',
        'ふね に のった こと が あります か？',
        '¿Te has subido alguna vez a un barco?',
        [],
        { acceptedTranslations: ['barca'], emoji: '🚢' },
      ),
      w(
        'ja-norimasu',
        'のります',
        'norimasu',
        'subirse (a un vehículo)',
        'えき で でんしゃ に のります。',
        'Me subo al tren en la estación.',
        ['verb-godan'],
        { acceptedTranslations: ['tomar (un transporte)', 'viajar en'] },
      ),
      w(
        'ja-doubutsuen',
        'どうぶつえん',
        'dōbutsuen',
        'zoológico',
        'しゅうまつ に こども と どうぶつえん に 行きました。',
        'El fin de semana fui al zoológico con mis hijos.',
        [],
        { acceptedTranslations: ['zoo'], emoji: '🦁' },
      ),
    ],
    lessons: [
      // ------------------------------------------------------------------------------------ L1
      {
        title: '富士山 に のぼった こと が あります',
        objective: 'Contar una experiencia con た こと が あります.',
        intro: {
          explanation:
            'Para decir que hiciste algo alguna vez en la vida, se pone el verbo en forma た y se agrega こと が あります: のぼります → のぼった → のぼった こと が あります (he subido). La forma た se arma como la forma て, cambiando て por た: のぼって → のぼった, 見て → 見た, 行って → 行った. Para preguntar, か al final: 富士山 に のぼった こと が あります か？ Con «montaña» se usa に: やま に のぼります.',
          examples: [
            { target: '富士山 に のぼった こと が あります。', base: 'He subido al monte Fuji.' },
            {
              target: '日本 の けしき を 見た こと が あります か？',
              base: '¿Has visto paisajes de Japón?',
            },
          ],
        },
        takeaways: [
          'Puedes contar una experiencia con la forma た + こと が あります.',
          'Puedes preguntar si alguien hizo algo alguna vez: 〜た こと が あります か？',
        ],
        exercises: [
          ex.translationChoice(
            'のぼります',
            'subir (una montaña)',
            ['bajar', 'nadar', 'volver'],
            ['ja-noborimasu'],
            { id: 'ja.ex.vzqzf60vm2t5uc' },
          ),
          ex.translationChoice('けしき', 'paisaje', ['montaña', 'mar', 'foto'], ['ja-keshiki'], {
            id: 'ja.ex.86m5r3tdxoxqsd',
          }),
          ex.matchPairs(
            [
              ['富士山', 'monte Fuji'],
              ['やま', 'montaña'],
              ['けしき', 'paisaje'],
              ['のぼります', 'subir (una montaña)'],
            ],
            ['ja-fujisan', 'ja-keshiki', 'ja-noborimasu'],
            { id: 'ja.ex.ixmr0xtkkumvn4' },
          ),
          ex.fillBlank(
            '富士山 に ___ こと が あります。',
            'He subido al monte Fuji.',
            'のぼった',
            ['のぼります', 'のぼって', 'のぼりました'],
            ['ja-noborimasu', 'ja-fujisan'],
            {
              id: 'ja.ex.jebrgwfyuws6q1',
              explanation: 'Delante de こと が あります va la forma た: のぼります → のぼった.',
            },
          ),
          ex.listenChoice(
            '富士山 に のぼった こと が あります か？',
            [
              '富士山 に のぼった こと が あります。',
              'やま に のぼった こと が あります か？',
              '富士山 を 見た こと が あります か？',
            ],
            ['ja-fujisan', 'ja-noborimasu'],
            { id: 'ja.ex.xj3v69zz1e2bit' },
          ),
          ex.fillBlank(
            '日本 の けしき を 見た こと ___ あります。',
            'He visto paisajes de Japón.',
            'が',
            ['を', 'に', 'で'],
            ['ja-keshiki'],
            {
              id: 'ja.ex.qcwxf9ao556rtn',
              explanation: 'La estructura es fija: 〜た こと が あります (こと con が).',
            },
          ),
          ex.orderWords(
            'わたし は 富士山 に のぼった こと が あります',
            'He subido al monte Fuji.',
            ['ja-fujisan', 'ja-noborimasu'],
            { id: 'ja.ex.ghhxmyyu3lyg4x' },
          ),
          ex.listenChoice(
            'きれいな けしき です ね。',
            ['きれいな やま です ね。', 'きれいな うみ です ね。', 'しずかな まち です ね。'],
            ['ja-keshiki'],
            { id: 'ja.ex.ibrg8y7idh1zzv' },
          ),
          ex.translateWrite(
            'He visto el monte Fuji.',
            '富士山 を 見た こと が あります。',
            ['ja-fujisan'],
            {
              id: 'ja.ex.hctkmhcqgybgql',
              acceptedAnswers: ['わたし は 富士山 を 見た こと が あります。'],
            },
          ),
          ex.shortAnswer(
            'やま に のぼった こと が あります か？',
            '¿Has subido a una montaña? (Responde que sí.)',
            'はい、のぼった こと が あります。',
            ['はい、あります。', 'はい、やま に のぼった こと が あります。'],
            ['ja-noborimasu'],
            { id: 'ja.ex.8eezkm2qx3469y' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L2
      {
        title: 'じんじゃ と おてら',
        objective:
          'Nombrar lugares y costumbres de Japón y enumerar actividades con 〜たり 〜たり.',
        intro: {
          explanation:
            'じんじゃ es un santuario sintoísta (con su portal rojo, el torii) y おてら, un templo budista. En verano hay おまつり, festivales a los que mucha gente va con きもの o yukata. Para contar algunas cosas que hiciste, entre otras, se usa la forma た + り, dos veces, y el verbo します al final: 見たり 食べたり しました (vi, comí y otras cosas). El tiempo lo marca します: しました para el pasado.',
          examples: [
            {
              target: 'おてら で しゃしん を とったり おみやげ を かったり しました。',
              base: 'En el templo saqué fotos, compré recuerdos y otras cosas.',
            },
            { target: 'おまつり で きもの を 見ました。', base: 'En el festival vi kimonos.' },
          ],
        },
        takeaways: [
          'Puedes nombrar じんじゃ, おてら, おまつり y きもの.',
          'Puedes enumerar actividades con 〜たり 〜たり しました.',
        ],
        exercises: [
          ex.imageChoice('⛩️', 'じんじゃ', ['おてら', 'えき', 'がっこう'], ['ja-jinja'], {
            id: 'ja.ex.a5weq536nai2qg',
          }),
          ex.imageChoice('👘', 'きもの', ['くつ', 'シャツ', 'ぼうし'], ['ja-kimono'], {
            id: 'ja.ex.rmlpelel9t3mxq',
          }),
          ex.matchPairs(
            [
              ['じんじゃ', 'santuario sintoísta'],
              ['おてら', 'templo budista'],
              ['おまつり', 'festival'],
              ['きもの', 'kimono'],
            ],
            ['ja-jinja', 'ja-otera', 'ja-omatsuri', 'ja-kimono'],
            { id: 'ja.ex.6mnc7g1hao36h9' },
          ),
          ex.listenChoice(
            'おてら で しゃしん を とったり おみやげ を かったり しました。',
            [
              'じんじゃ で しゃしん を とったり おみやげ を かったり しました。',
              'おてら で しゃしん を とりました。',
              'おてら で ごはん を 食べたり おみやげ を かったり しました。',
            ],
            ['ja-otera', 'ja-jinja'],
            { id: 'ja.ex.w76d93gnfcsjgv' },
          ),
          ex.fillBlank(
            'おまつり で すし を 食べたり おちゃ を ___ しました。',
            'En el festival comí sushi, tomé té y otras cosas.',
            '飲んだり',
            ['飲みます', '飲んで', '飲みました'],
            ['ja-omatsuri'],
            {
              id: 'ja.ex.t6d57xeqfnwop7',
              explanation:
                'Con 〜たり 〜たり los dos verbos van en forma た + り: 食べたり, 飲んだり; el tiempo lo da しました.',
            },
          ),
          question(
            'ja.ex.2bja9qca7jr7uc',
            OMATSURI,
            '¿Qué tal fue el fin de semana de María?',
            'Muy divertido: fue a un festival por primera vez.',
            [
              'Aburrido: se quedó en casa.',
              'Muy divertido: fue a un santuario.',
              'Cansador: trabajó todo el fin de semana.',
            ],
            ['ja-omatsuri', 'ja-hajimete'],
            'María dice «とても たのしかった です。はじめて おまつり に 行きました。»; al santuario no fue.',
          ),
          question(
            'ja.ex.evxvxdtsg5e8h4',
            OMATSURI,
            '¿Qué hizo María en el festival?',
            'Vio kimonos y comió sushi, entre otras cosas.',
            [
              'Se puso un kimono y bailó.',
              'Sacó fotos y compró recuerdos.',
              'Comió ramen y tomó té.',
            ],
            ['ja-kimono'],
            'María cuenta «はい、きもの を 見たり すし を 食べたり しました。».',
          ),
          ex.orderWords(
            'きもの を 見たり じんじゃ に 行ったり しました',
            'Vi kimonos, fui a santuarios y otras cosas.',
            ['ja-kimono', 'ja-jinja'],
            { id: 'ja.ex.4v7qz48puez394' },
          ),
          ex.translateWrite('Fui a un festival.', 'おまつり に 行きました。', ['ja-omatsuri'], {
            id: 'ja.ex.m7imk0a3nrnhiq',
            acceptedAnswers: ['わたし は おまつり に 行きました。', 'おまつり へ 行きました。'],
          }),
          ex.shortAnswer(
            'おてら で しゃしん を とりました か？',
            '¿Sacaste fotos en el templo? (Responde que sí: sacaste fotos, compraste recuerdos y otras cosas.)',
            'はい、しゃしん を とったり おみやげ を かったり しました。',
            [
              'しゃしん を とったり おみやげ を かったり しました。',
              'はい、おみやげ を かったり しゃしん を とったり しました。',
            ],
            ['ja-otera'],
            { id: 'ja.ex.mp2ta90usf7ipn' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L3
      {
        title: 'ふね に のった こと が あります か',
        objective: 'Hablar de transportes y paseos con のります y た こと が あります.',
        intro: {
          explanation:
            'のります (subirse, viajar en un transporte) va con に: ふね に のります, でんしゃ に のります. No hay que confundirlo con のぼります (subir una montaña): やま に のぼります. Para decir que nunca hiciste algo, こと が ありません: ふね に のった こと が ありません. Lugares para visitar: しろ (castillo) y どうぶつえん (zoológico).',
          examples: [
            {
              target: 'ふね に のった こと が あります か？',
              base: '¿Te has subido alguna vez a un barco?',
            },
            {
              target: 'どうぶつえん に 行った こと が ありません。',
              base: 'Nunca he ido al zoológico.',
            },
          ],
        },
        takeaways: [
          'Puedes decir que viajaste en un transporte con に のります.',
          'Puedes decir que nunca hiciste algo con 〜た こと が ありません.',
        ],
        exercises: [
          ex.translationChoice(
            'のります',
            'subirse (a un vehículo)',
            ['subir (una montaña)', 'bajar', 'manejar'],
            ['ja-norimasu'],
            { id: 'ja.ex.20gaslhnjyr3ui' },
          ),
          ex.imageChoice('🚢', 'ふね', ['でんしゃ', 'ひこうき', 'くるま'], ['ja-fune'], {
            id: 'ja.ex.gw3e7qzcinh4bf',
          }),
          ex.imageChoice('🏯', 'しろ', ['おてら', 'じんじゃ', 'えき'], ['ja-shiro'], {
            id: 'ja.ex.6kx8naim4i46w7',
          }),
          ex.matchPairs(
            [
              ['ふね', 'barco'],
              ['しろ', 'castillo'],
              ['どうぶつえん', 'zoológico'],
              ['のります', 'subirse (a un vehículo)'],
            ],
            ['ja-fune', 'ja-shiro', 'ja-doubutsuen', 'ja-norimasu'],
            { id: 'ja.ex.a7fkr65v798fsr' },
          ),
          ex.fillBlank(
            'ふね ___ のった こと が あります か？',
            '¿Te has subido alguna vez a un barco?',
            'に',
            ['を', 'で', 'が'],
            ['ja-fune', 'ja-norimasu'],
            {
              id: 'ja.ex.gc8cglk19s9u25',
              explanation: 'のります va con に: ふね に のります, でんしゃ に のります.',
            },
          ),
          ex.listenChoice(
            'どうぶつえん に 行った こと が ありません。',
            [
              'どうぶつえん に 行った こと が あります。',
              'どうぶつえん に 行きませんでした。',
              'しろ に 行った こと が ありません。',
            ],
            ['ja-doubutsuen'],
            { id: 'ja.ex.3faxuws4e0k5qx' },
          ),
          ex.fillBlank(
            'しゅうまつ は しろ を 見たり ふね に ___ しました。',
            'El fin de semana vi un castillo, me subí a un barco y otras cosas.',
            'のったり',
            ['のぼったり', 'のって', 'のります'],
            ['ja-shiro', 'ja-norimasu'],
            {
              id: 'ja.ex.81eyt9lmujvxmy',
              skill: 'vocabulary',
              explanation:
                'Al barco uno se sube con のります (のったり); のぼります es subir una montaña.',
            },
          ),
          ex.orderWords(
            'こども と どうぶつえん に 行った こと が あります',
            'He ido al zoológico con mis hijos.',
            ['ja-doubutsuen'],
            { id: 'ja.ex.tybj3zudlpzaf5' },
          ),
          ex.translateWrite(
            'Nunca me he subido a un barco.',
            'ふね に のった こと が ありません。',
            ['ja-fune', 'ja-norimasu'],
            {
              id: 'ja.ex.59kr056utywioe',
              acceptedAnswers: ['わたし は ふね に のった こと が ありません。'],
            },
          ),
          ex.shortAnswer(
            'しろ を 見た こと が あります か？',
            '¿Has visto un castillo? (Responde que no, nunca.)',
            'いいえ、見た こと が ありません。',
            ['いいえ、ありません。', 'いいえ、しろ を 見た こと が ありません。'],
            ['ja-shiro'],
            { id: 'ja.ex.2thmse34u5xpss' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L4
      {
        title: 'もう と まだ',
        objective: 'Decir si ya hiciste algo o todavía no, y que algo es la primera vez.',
        intro: {
          explanation:
            'もう + pasado = ya: もう 食べました (ya comí). Para responder «todavía no» se dice いいえ、まだ です, o まだ + て いません: まだ 見て いません (todavía no lo vi). Ojo: «todavía no» no usa ませんでした. はじめて = por primera vez: はじめて 日本 に 来ました; 日本 は はじめて です = es mi primera vez en Japón.',
          examples: [
            { target: 'もう おみやげ を かいました か？', base: '¿Ya compraste los recuerdos?' },
            { target: 'いいえ、まだ です。', base: 'No, todavía no.' },
          ],
        },
        takeaways: [
          'Puedes decir que ya hiciste algo con もう 〜ました.',
          'Puedes decir que todavía no con まだ です o まだ 〜て いません.',
        ],
        exercises: [
          ex.translationChoice('まだ', 'todavía', ['ya', 'siempre', 'a veces'], ['ja-mada'], {
            id: 'ja.ex.9ts0ezmheejmpa',
          }),
          ex.fillBlank(
            'もう 富士山 に のぼりました か？ — いいえ、___ です。',
            '¿Ya subiste al monte Fuji? — No, todavía no.',
            'まだ',
            ['もう', 'いつも', 'よく'],
            ['ja-mada', 'ja-mou'],
            {
              id: 'ja.ex.m2cmnjy5npf98a',
              explanation: 'A una pregunta con もう (ya) se responde «todavía no» con まだ です.',
            },
          ),
          ex.listenChoice(
            'もう おみやげ を かいました か？',
            [
              'もう おみやげ を かいます か？',
              'まだ おみやげ を かって いません。',
              'もう しゃしん を とりました か？',
            ],
            ['ja-mou'],
            { id: 'ja.ex.juq4sammomot8z' },
          ),
          ex.fillBlank(
            '日本 は ___ です。とても たのしい です。',
            'Es mi primera vez en Japón. Es muy divertido.',
            'はじめて',
            ['まだ', 'もう', 'いつも'],
            ['ja-hajimete'],
            {
              id: 'ja.ex.njqlycauzgxpgs',
              skill: 'vocabulary',
              explanation: '〜は はじめて です = es la primera vez que vengo, que lo hago.',
            },
          ),
          question(
            'ja.ex.l340typzulw0ud',
            BLOG,
            '¿Ya subió María al monte Fuji?',
            'No, todavía no: sube mañana con un amigo.',
            ['Sí, subió ayer.', 'Sí, ya subió dos veces.', 'No, y no va a subir.'],
            ['ja-mada', 'ja-fujisan', 'ja-noborimasu'],
            'María escribe «まだ 富士山 に のぼって いません» y «あした ともだち と のぼります».',
          ),
          question(
            'ja.ex.se166pqi3vyp43',
            BLOG,
            '¿Qué dice María sobre su viaje?',
            'Es su primera vez en Japón y ya fue a un templo.',
            [
              'Ya vino a Japón muchas veces.',
              'Todavía no fue a ningún templo.',
              'Ayer no pudo ver el monte Fuji.',
            ],
            ['ja-hajimete', 'ja-mou', 'ja-otera'],
            'Escribe «はじめて 日本 に 来ました» y «おてら に は もう 行きました».',
          ),
          ex.orderWords(
            'まだ しろ を 見て いません',
            'Todavía no he visto el castillo.',
            ['ja-mada', 'ja-shiro'],
            { id: 'ja.ex.l4m3psv70i3p8q' },
          ),
          ex.listenChoice(
            'はじめて きもの を 見ました。',
            [
              'はじめて ふね に のりました。',
              'はじめて おてら を 見ました。',
              'もう きもの を 見ました。',
            ],
            ['ja-hajimete', 'ja-kimono'],
            { id: 'ja.ex.0oa0usje9dr0fw' },
          ),
          ex.translateWrite('Ya comí.', 'もう 食べました。', ['ja-mou'], {
            id: 'ja.ex.47zykshvhl3ypa',
            acceptedAnswers: ['わたし は もう 食べました。'],
          }),
          ex.shortAnswer(
            'もう おてら に 行きました か？',
            '¿Ya fuiste al templo? (Responde que todavía no.)',
            'いいえ、まだ です。',
            ['まだ です。', 'いいえ、まだ 行って いません。', 'まだ 行って いません。'],
            ['ja-mada', 'ja-otera'],
            { id: 'ja.ex.55qv20thc5lnxb' },
          ),
        ],
      },

      // ------------------------------------------------------------------------------------ L5
      {
        title: 'なんかい 行きました か',
        objective: 'Contar y preguntar cuántas veces hiciste algo con 〜かい y なんかい.',
        intro: {
          explanation:
            'Para contar veces se pega かい al número: 1かい (いっかい), 2かい (にかい), 3かい (さんかい), 4かい (よんかい), 6かい (ろっかい), 10かい (じゅっかい). Fíjate en los cambios de sonido de 1, 6 y 10. Para preguntar: なんかい (¿cuántas veces?). El número va antes del verbo: 日本 に 2かい 行きました.',
          examples: [
            {
              target: '日本 に 2かい 行った こと が あります。',
              base: 'He ido a Japón dos veces.',
            },
            {
              target: 'ふね に なんかい のりました か？',
              base: '¿Cuántas veces te subiste a un barco?',
            },
          ],
        },
        takeaways: [
          'Puedes contar veces con número + かい (いっかい, さんかい).',
          'Puedes preguntar cuántas veces con なんかい.',
        ],
        exercises: [
          ex.translationChoice(
            'なんかい',
            '¿cuántas veces?',
            ['¿cuántas personas?', '¿cuántos años?', '¿qué hora?'],
            ['ja-nankai'],
            { id: 'ja.ex.7yyyxn2qcy7rz6' },
          ),
          ex.matchPairs(
            [
              ['1かい', 'una vez'],
              ['2かい', 'dos veces'],
              ['3かい', 'tres veces'],
              ['なんかい', '¿cuántas veces?'],
            ],
            ['ja-kai', 'ja-nankai'],
            { id: 'ja.ex.biofck4md3yslw' },
          ),
          ex.listenChoice(
            '日本 に 3かい 行った こと が あります。',
            [
              '日本 に 1かい 行った こと が あります。',
              '日本 に 2かい 行った こと が あります。',
              'メキシコ に 3かい 行った こと が あります。',
            ],
            ['ja-kai'],
            { id: 'ja.ex.uzdm3kehcb5zwr' },
          ),
          ex.fillBlank(
            '富士山 に ___ のぼりました か？',
            '¿Cuántas veces subiste al monte Fuji?',
            'なんかい',
            ['なんさい', 'なんにん', 'なんじ'],
            ['ja-nankai', 'ja-fujisan'],
            {
              id: 'ja.ex.ok6f180xb1iary',
              skill: 'vocabulary',
              explanation:
                'なんかい pregunta cuántas veces; なんさい, la edad; なんにん, cuántas personas.',
            },
          ),
          question(
            'ja.ex.ywvieaz6culpzs',
            FUNE,
            '¿Cuántas veces se subió Carlos a un barco en Japón?',
            'Dos veces.',
            ['Una vez.', 'Tres veces.', 'Nunca.'],
            ['ja-fune', 'ja-kai'],
            'Carlos responde «はい、2かい あります。»; las 3 veces son del castillo.',
          ),
          question(
            'ja.ex.bonxkm7vf0ye9n',
            FUNE,
            '¿Qué dice Carlos del zoológico?',
            'Todavía no fue nunca.',
            ['Fue dos veces.', 'Fue tres veces.', 'Le gusta mucho.'],
            ['ja-doubutsuen', 'ja-mada', 'ja-shiro'],
            'Carlos dice «いいえ、まだ ありません。»; al castillo sí fue tres veces.',
          ),
          ex.orderWords(
            'おてら に 2かい 行きました',
            'Fui dos veces al templo.',
            ['ja-kai', 'ja-otera'],
            { id: 'ja.ex.i4ruoy63o54jx8' },
          ),
          ex.listenChoice(
            'ふね に なんかい のりました か？',
            [
              'でんしゃ に なんかい のりました か？',
              'ふね に 2かい のりました。',
              'ふね に のった こと が あります か？',
            ],
            ['ja-nankai', 'ja-fune', 'ja-norimasu'],
            { id: 'ja.ex.k41rgl2l71k8ii' },
          ),
          ex.translateWrite(
            'He ido dos veces al zoológico.',
            'どうぶつえん に 2かい 行った こと が あります。',
            ['ja-kai', 'ja-doubutsuen'],
            {
              id: 'ja.ex.rzgx4v8ivmu340',
              acceptedAnswers: [
                'どうぶつえん に にかい 行った こと が あります。',
                'わたし は どうぶつえん に 2かい 行った こと が あります。',
              ],
            },
          ),
          ex.shortAnswer(
            'おんせん に なんかい 行った こと が あります か？',
            '¿Cuántas veces has ido a unas aguas termales? (Responde que una vez.)',
            '1かい 行った こと が あります。',
            [
              'いっかい 行った こと が あります。',
              '1かい あります。',
              'いっかい あります。',
              '1かい です。',
              'いっかい です。',
            ],
            ['ja-kai', 'ja-nankai'],
            { id: 'ja.ex.ipv4kujso8ykh8' },
          ),
        ],
      },
    ],
  },
};
